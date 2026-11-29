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
  /** ISO day, `YYYY-MM-DD`, in the race's own calendar. */
  day: string
  latitude: number
  longitude: number
  /** Local `HH:MM` for a parkrun, absent to read the whole day. */
  startTime?: string
}

/**
 * The conditions a race was run in, stored on the event.
 *
 * Carries the query it answers, so an edit to the day or the place is noticed
 * and the conditions are read again.
 */
export type RaceWeather = RaceWeatherQuery & {
  condition: WeatherCondition
  /** °C, over the hours read: the same value twice for a single hour. */
  temperatureLow: number
  temperatureHigh: number
  /** °C. How hot a run feels tracks the dew point more closely than the temperature. */
  dewPoint: number
  /** mm */
  precipitation: number
  /** km/h, the strongest over the hours read. */
  windSpeed: number
}

export function raceWeatherAnswers(weather: RaceWeather, query: RaceWeatherQuery): boolean {
  return (
    weather.day === query.day &&
    weather.latitude === query.latitude &&
    weather.longitude === query.longitude &&
    weather.startTime === query.startTime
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
  url.searchParams.set('timezone', 'auto')
  if (query.startTime === undefined) {
    url.searchParams.set('start_date', query.day)
    url.searchParams.set('end_date', query.day)
    url.searchParams.set(
      'daily',
      'weather_code,temperature_2m_min,temperature_2m_max,dew_point_2m_mean,precipitation_sum,wind_speed_10m_max',
    )
  } else {
    url.searchParams.set('start_hour', `${query.day}T${query.startTime}`)
    url.searchParams.set('end_hour', `${query.day}T${query.startTime}`)
    url.searchParams.set(
      'hourly',
      'weather_code,temperature_2m,dew_point_2m,precipitation,wind_speed_10m',
    )
  }

  const response = await fetch(url.toString())
  if (!response.ok) throw new Error(`Weather archive request failed: ${response.status}`)
  const data = (await response.json()) as ArchiveResponse

  const values =
    query.startTime === undefined
      ? [
          data.daily.weather_code[0],
          data.daily.temperature_2m_min[0],
          data.daily.temperature_2m_max[0],
          data.daily.dew_point_2m_mean[0],
          data.daily.precipitation_sum[0],
          data.daily.wind_speed_10m_max[0],
        ]
      : [
          data.hourly.weather_code[0],
          data.hourly.temperature_2m[0],
          data.hourly.temperature_2m[0],
          data.hourly.dew_point_2m[0],
          data.hourly.precipitation[0],
          data.hourly.wind_speed_10m[0],
        ]
  if (values.some((value) => value === null)) return null
  const [code, low, high, dewPoint, precipitation, windSpeed] = values as number[]

  // Firestore refuses an undefined field, so a day read leaves startTime out.
  return {
    day: query.day,
    latitude: query.latitude,
    longitude: query.longitude,
    ...(query.startTime === undefined ? {} : { startTime: query.startTime }),
    condition: weatherCondition(code),
    temperatureLow: low,
    temperatureHigh: high,
    dewPoint,
    precipitation,
    windSpeed,
  }
}
