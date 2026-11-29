import type { Event } from '../types/Event'
import { isKnownParkrun } from '../domain/parkrunEvent'
import { toDateInputValue } from '../utils/date'
import { daysUntilEvent } from '../utils/nextEvent'
import { eventHasCoordinates } from './eventGeocoding'

/**
 * Called from the browser, not a Cloud Function: Open-Meteo limits by IP, and
 * the Functions egress IP is shared with other Google Cloud tenants.
 */
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

/** Open-Meteo forecasts today and the fifteen days after it, and refuses later dates. */
const FORECAST_HORIZON_DAYS = 15

/** Every parkrun is read at this local time; other races carry no start time. */
const PARKRUN_START = '09:00'

export type WeatherCondition =
  | 'clear'
  | 'partlyCloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm'

export type WeatherForecast = {
  /** Local time the numbers are for, or absent for the whole day. */
  startTime?: string
  condition: WeatherCondition
  /** °C, over the hours read: the same value twice for a single hour. */
  temperatureLow: number
  temperatureHigh: number
  /** Percent. Null where Open-Meteo's models give none. */
  precipitationProbability: number | null
  /** km/h, the strongest over the hours read. */
  windSpeed: number
}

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

export function forecastAvailable(
  event: Pick<Event, 'date' | 'status' | 'locationLat' | 'locationLng'>,
  today: Date = new Date(),
): boolean {
  if (event.status !== 'planned' && event.status !== 'confirmed') return false
  if (!eventHasCoordinates(event)) return false
  const days = daysUntilEvent(event.date, today)
  return days >= 0 && days <= FORECAST_HORIZON_DAYS
}

type OpenMeteoResponse = {
  daily: {
    weather_code: number[]
    temperature_2m_min: number[]
    temperature_2m_max: number[]
    precipitation_probability_max: (number | null)[]
    wind_speed_10m_max: number[]
  }
  hourly: {
    weather_code: number[]
    temperature_2m: number[]
    precipitation_probability: (number | null)[]
    wind_speed_10m: number[]
  }
}

export async function fetchWeatherForecast(
  event: Pick<Event, 'date' | 'locationLat' | 'locationLng' | 'parkrunEventSlug' | 'resultsPlatform'>,
): Promise<WeatherForecast> {
  const day = toDateInputValue(event.date)
  const startTime = isKnownParkrun(event) ? PARKRUN_START : undefined

  const url = new URL(FORECAST_URL)
  url.searchParams.set('latitude', String(event.locationLat))
  url.searchParams.set('longitude', String(event.locationLng))
  url.searchParams.set('timezone', 'auto')
  if (startTime === undefined) {
    url.searchParams.set('start_date', day)
    url.searchParams.set('end_date', day)
    url.searchParams.set(
      'daily',
      'weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max,wind_speed_10m_max',
    )
  } else {
    url.searchParams.set('start_hour', `${day}T${startTime}`)
    url.searchParams.set('end_hour', `${day}T${startTime}`)
    url.searchParams.set(
      'hourly',
      'weather_code,temperature_2m,precipitation_probability,wind_speed_10m',
    )
  }

  const response = await fetch(url.toString())
  if (!response.ok) throw new Error(`Weather forecast request failed: ${response.status}`)
  const data = (await response.json()) as OpenMeteoResponse

  if (startTime === undefined) {
    const { daily } = data
    return {
      condition: weatherCondition(daily.weather_code[0]),
      temperatureLow: daily.temperature_2m_min[0],
      temperatureHigh: daily.temperature_2m_max[0],
      precipitationProbability: daily.precipitation_probability_max[0],
      windSpeed: daily.wind_speed_10m_max[0],
    }
  }

  const { hourly } = data
  return {
    startTime,
    condition: weatherCondition(hourly.weather_code[0]),
    temperatureLow: hourly.temperature_2m[0],
    temperatureHigh: hourly.temperature_2m[0],
    precipitationProbability: hourly.precipitation_probability[0],
    windSpeed: hourly.wind_speed_10m[0],
  }
}
