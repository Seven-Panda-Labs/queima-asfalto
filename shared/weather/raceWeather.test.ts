import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  fetchRaceWeather,
  raceWeatherAnswers,
  raceWeatherQueryFor,
  weatherCondition,
} from './raceWeather'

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

  it('reads a parkrun at its start time, and the rain of the hour after it', async () => {
    const params = respondWith({
      hourly: {
        weather_code: [0, 3],
        temperature_2m: [1.8, 2.5],
        dew_point_2m: [0.9, 1.2],
        precipitation: [0, 0.4],
        wind_speed_10m: [14.1, 16],
      },
    })

    const weather = await fetchRaceWeather({ ...lisbon, startTime: '09:00' })

    expect(weather).toMatchObject({
      startTime: '09:00',
      condition: 'clear',
      temperatureLow: 1.8,
      temperatureHigh: 1.8,
      precipitation: 0.4,
      windSpeed: 14.1,
    })
    expect(params().get('start_hour')).toBe('2026-04-12T09:00')
    expect(params().get('end_hour')).toBe('2026-04-12T10:00')
  })

  it('folds the hours a track covers the way a day is folded', async () => {
    // 08:00 to 11:00: the last hour only counts for the rain that fell before it,
    // and the first hour's rain fell before the start.
    const params = respondWith({
      hourly: {
        weather_code: [1, 61, 3, 95],
        temperature_2m: [13, 14.2, 15.6, 30],
        dew_point_2m: [4.4, 3.8, 5.9, 20],
        precipitation: [5, 0.3, 0.1, 0.2],
        wind_speed_10m: [23.8, 30.5, 25.8, 99],
      },
    })

    const weather = await fetchRaceWeather({
      latitude: 38.69,
      longitude: -9.21,
      startedAt: '2026-04-12T08:37:12.000Z',
      finishedAt: '2026-04-12T10:17:12.000Z',
    })

    expect(weather).toMatchObject({
      condition: 'rain',
      temperatureLow: 13,
      temperatureHigh: 15.6,
      dewPoint: 4.7,
      precipitation: 0.6,
      windSpeed: 30.5,
    })
    expect(params().get('timezone')).toBe('GMT')
    expect(params().get('start_hour')).toBe('2026-04-12T08:00')
    expect(params().get('end_hour')).toBe('2026-04-12T11:00')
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

describe('raceWeatherQueryFor', () => {
  const race = { day: '2026-04-12', latitude: 38.72, longitude: -9.14, parkrun: false }
  const track = {
    startedAt: new Date('2026-04-12T08:37:12Z'),
    elapsedSeconds: 6000,
    route: [{ lat: 38.69, lon: -9.21 }],
  }

  it('reads the hours a track covers, from where it started', () => {
    expect(raceWeatherQueryFor({ ...race, parkrun: true, track })).toEqual({
      latitude: 38.69,
      longitude: -9.21,
      startedAt: '2026-04-12T08:37:12.000Z',
      finishedAt: '2026-04-12T10:17:12.000Z',
    })
  })

  it('falls back to the place for a track with no route', () => {
    expect(raceWeatherQueryFor({ ...race, track: { ...track, route: [] } })?.latitude).toBe(38.72)
  })

  it('reads nothing with no place and no route', () => {
    const placeless = { ...race, latitude: undefined, longitude: undefined }
    expect(raceWeatherQueryFor({ ...placeless, track: { ...track, route: [] } })).toBeNull()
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
    expect(raceWeatherAnswers(stored, { ...lisbon, startedAt: '2026-04-12T08:37:12.000Z' })).toBe(false)
  })
})
