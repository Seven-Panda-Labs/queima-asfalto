/** Every parkrun is read at this local time; other races carry no start time. */
export const PARKRUN_START = '09:00'

export type WeatherCondition =
  | 'clear'
  | 'partlyCloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm'

/** WMO weather interpretation codes, folded into what a runner would plan for. */
export function weatherCondition(code: number): WeatherCondition {
  if (code === 0) return 'clear'
  if (code <= 2) return 'partlyCloudy'
  if (code === 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if (code >= 51 && code <= 57) return 'drizzle'
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'thunderstorm'
  return 'cloudy'
}

export type RaceWeatherQuery = {
  latitude: number
  longitude: number
  /** ISO day, `YYYY-MM-DD`, in the race's own calendar. Absent when a track gives the hours. */
  day?: string
  /** Local `HH:MM` for a parkrun with no track. */
  startTime?: string
  /** The UTC instants an uploaded track starts and finishes at. */
  startedAt?: string
  finishedAt?: string
}

/**
 * What to read for a race already run, or null when there is no place to read it at.
 *
 * A track gives the hours the race was run and where it started, which beats
 * the day and the geocoded place.
 */
export function raceWeatherQueryFor(race: {
  day: string
  latitude?: number
  longitude?: number
  parkrun: boolean
  track?: { startedAt: Date; elapsedSeconds: number; route: { lat: number; lon: number }[] } | null
}): RaceWeatherQuery | null {
  const { track } = race
  const start = track?.route[0]
  const latitude = start?.lat ?? race.latitude
  const longitude = start?.lon ?? race.longitude
  if (latitude === undefined || longitude === undefined) return null

  if (track) {
    const finishedAt = new Date(track.startedAt.getTime() + track.elapsedSeconds * 1000)
    return {
      latitude,
      longitude,
      startedAt: track.startedAt.toISOString(),
      finishedAt: finishedAt.toISOString(),
    }
  }
  return {
    day: race.day,
    latitude,
    longitude,
    // Left out rather than undefined: Firestore refuses an undefined field.
    ...(race.parkrun ? { startTime: PARKRUN_START } : {}),
  }
}

/**
 * The conditions a race was run in, stored on the event.
 *
 * Carries the query it answers, so an edit to the day or the place, or a track
 * uploaded later, is noticed and the conditions are read again.
 */
export type RaceWeather = RaceWeatherQuery & {
  condition: WeatherCondition
  /** °C, over the hours read: the same value twice for a single hour. */
  temperatureLow: number
  temperatureHigh: number
  /** °C, the mean. How hot a run feels tracks the dew point more closely than the temperature. */
  dewPoint: number
  /** mm, the total. */
  precipitation: number
  /** km/h, the strongest over the hours read. */
  windSpeed: number
}

export function raceWeatherAnswers(weather: RaceWeather, query: RaceWeatherQuery): boolean {
  return (
    weather.day === query.day &&
    weather.latitude === query.latitude &&
    weather.longitude === query.longitude &&
    weather.startTime === query.startTime &&
    weather.startedAt === query.startedAt &&
    weather.finishedAt === query.finishedAt
  )
}

const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive'

type Values = (number | null)[]

type ArchiveResponse = {
  daily: {
    weather_code: Values
    temperature_2m_min: Values
    temperature_2m_max: Values
    dew_point_2m_mean: Values
    precipitation_sum: Values
    wind_speed_10m_max: Values
  }
  hourly: {
    weather_code: Values
    temperature_2m: Values
    dew_point_2m: Values
    precipitation: Values
    wind_speed_10m: Values
  }
}

type Reading = Omit<RaceWeather, keyof RaceWeatherQuery>

function readDay(daily: ArchiveResponse['daily']): Reading | null {
  const values = [
    daily.weather_code[0],
    daily.temperature_2m_min[0],
    daily.temperature_2m_max[0],
    daily.dew_point_2m_mean[0],
    daily.precipitation_sum[0],
    daily.wind_speed_10m_max[0],
  ]
  if (values.some((value) => value === null)) return null
  const [code, low, high, dewPoint, precipitation, windSpeed] = values as number[]
  return {
    condition: weatherCondition(code),
    temperatureLow: low,
    temperatureHigh: high,
    dewPoint,
    precipitation,
    windSpeed,
  }
}

const oneDecimal = (value: number) => Math.round(value * 10) / 10

/**
 * Folds the hours read the way Open-Meteo folds a day.
 *
 * An hour's precipitation is what fell in the hour before it, so the request
 * runs an hour past the race: the rain comes from every hour but the first, the
 * rest from every hour but the last.
 */
function readHours(hourly: ArchiveResponse['hourly']): Reading | null {
  const series = Object.values(hourly)
  if (series.some((values) => values.length < 2 || values.includes(null))) return null
  const during = (values: Values) => values.slice(0, -1) as number[]
  const temperatures = during(hourly.temperature_2m)
  const dewPoints = during(hourly.dew_point_2m)
  const precipitation = hourly.precipitation.slice(1) as number[]
  return {
    // WMO codes rise with severity, and the daily code is the day's worst too.
    condition: weatherCondition(Math.max(...during(hourly.weather_code))),
    temperatureLow: Math.min(...temperatures),
    temperatureHigh: Math.max(...temperatures),
    dewPoint: oneDecimal(dewPoints.reduce((sum, value) => sum + value, 0) / dewPoints.length),
    precipitation: oneDecimal(precipitation.reduce((sum, value) => sum + value, 0)),
    windSpeed: Math.max(...during(hourly.wind_speed_10m)),
  }
}

/** The UTC hour an instant falls in, as Open-Meteo takes it: `2026-04-12T08:00`. */
const utcHour = (ms: number) => `${new Date(ms).toISOString().slice(0, 13)}:00`

/** `09:00` to `10:00`. */
const hourLater = (time: string) => `${String(Number(time.slice(0, 2)) + 1).padStart(2, '0')}${time.slice(2)}`

/**
 * Reads the Open-Meteo archive (ERA5 reanalysis, from 1940).
 *
 * Null when the archive has not caught up with the day yet, which it does
 * within a couple of days of the race.
 */
export async function fetchRaceWeather(query: RaceWeatherQuery): Promise<RaceWeather | null> {
  const url = new URL(ARCHIVE_URL)
  url.searchParams.set('latitude', String(query.latitude))
  url.searchParams.set('longitude', String(query.longitude))
  const hourly = 'weather_code,temperature_2m,dew_point_2m,precipitation,wind_speed_10m'
  if (query.startedAt !== undefined && query.finishedAt !== undefined) {
    url.searchParams.set('timezone', 'GMT')
    url.searchParams.set('start_hour', utcHour(Date.parse(query.startedAt)))
    url.searchParams.set('end_hour', utcHour(Date.parse(query.finishedAt) + 3_600_000))
    url.searchParams.set('hourly', hourly)
  } else if (query.startTime !== undefined) {
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('start_hour', `${query.day}T${query.startTime}`)
    url.searchParams.set('end_hour', `${query.day}T${hourLater(query.startTime)}`)
    url.searchParams.set('hourly', hourly)
  } else {
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('start_date', query.day!)
    url.searchParams.set('end_date', query.day!)
    url.searchParams.set(
      'daily',
      'weather_code,temperature_2m_min,temperature_2m_max,dew_point_2m_mean,precipitation_sum,wind_speed_10m_max',
    )
  }

  const response = await fetch(url.toString())
  if (!response.ok) throw new Error(`Weather archive request failed: ${response.status}`)
  const data = (await response.json()) as ArchiveResponse

  const reading = url.searchParams.has('daily') ? readDay(data.daily) : readHours(data.hourly)
  if (!reading) return null

  return { ...query, ...reading }
}
