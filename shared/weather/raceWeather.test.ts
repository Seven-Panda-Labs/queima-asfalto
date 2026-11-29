import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchRaceWeather, raceWeatherAnswers, weatherCondition } from './raceWeather'

const lisbon = { day: '2026-04-12', latitude: 38.72, longitude: -9.14 }

function respondWith(body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => body })
  vi.stubGlobal('fetch', fetchMock)
  return () => new URL(fetchMock.mock.calls[0][0] as string).searchParams
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('weatherCondition', () => {
  it('folds WMO codes into what a runner plans for', () => {
    expect(weatherCondition(0)).toBe('clear')
    expect(weatherCondition(2)).toBe('partlyCloudy')
    expect(weatherCondition(45)).toBe('fog')
    expect(weatherCondition(53)).toBe('drizzle')
    expect(weatherCondition(81)).toBe('rain')
    expect(weatherCondition(86)).toBe('snow')
    expect(weatherCondition(95)).toBe('thunderstorm')
  })
})

describe('fetchRaceWeather', () => {
  it('reads the whole day, and leaves out a start time it does not have', async () => {
    const params = respondWith({
      daily: {
        weather_code: [61],
        temperature_2m_min: [12.9],
        temperature_2m_max: [17.6],
        dew_point_2m_mean: [11],
        precipitation_sum: [7.8],
        wind_speed_10m_max: [21.4],
      },
    })

    const weather = await fetchRaceWeather(lisbon)

    expect(weather).toEqual({
      ...lisbon,
      condition: 'rain',
      temperatureLow: 12.9,
      temperatureHigh: 17.6,
      dewPoint: 11,
      precipitation: 7.8,
      windSpeed: 21.4,
    })
    expect(weather).not.toHaveProperty('startTime')
    expect(params().get('start_date')).toBe('2026-04-12')
  })

  it('reads a parkrun at its start time', async () => {
    const params = respondWith({
      hourly: {
        weather_code: [0],
        temperature_2m: [1.8],
        dew_point_2m: [0.9],
        precipitation: [0],
        wind_speed_10m: [14.1],
      },
    })

    const weather = await fetchRaceWeather({ ...lisbon, startTime: '09:00' })

    expect(weather).toMatchObject({ startTime: '09:00', temperatureLow: 1.8, temperatureHigh: 1.8 })
    expect(params().get('start_hour')).toBe('2026-04-12T09:00')
  })

  it('returns nothing while the archive has not caught up with the day', async () => {
    respondWith({
      daily: {
        weather_code: [null],
        temperature_2m_min: [null],
        temperature_2m_max: [null],
        dew_point_2m_mean: [null],
        precipitation_sum: [null],
        wind_speed_10m_max: [null],
      },
    })

    expect(await fetchRaceWeather(lisbon)).toBeNull()
  })
})

describe('raceWeatherAnswers', () => {
  const stored = {
    ...lisbon,
    condition: 'clear' as const,
    temperatureLow: 10,
    temperatureHigh: 18,
    dewPoint: 8,
    precipitation: 0,
    windSpeed: 12,
  }

  it('holds while the day and the place are the ones it was read for', () => {
    expect(raceWeatherAnswers(stored, lisbon)).toBe(true)
    expect(raceWeatherAnswers(stored, { ...lisbon, day: '2026-04-13' })).toBe(false)
    expect(raceWeatherAnswers(stored, { ...lisbon, latitude: 41.15 })).toBe(false)
    expect(raceWeatherAnswers(stored, { ...lisbon, startTime: '09:00' })).toBe(false)
  })
})
