import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Event } from '../types/Event'
import { fetchWeatherForecast, forecastAvailable, weatherCondition } from './weatherForecast'

const today = new Date(2026, 10, 29)

function upcoming(overrides: Partial<Event> = {}): Event {
  return {
    id: 'e1',
    userId: 'u1',
    name: 'Corrida do Tejo',
    date: new Date(2026, 11, 2),
    realDistance: 10,
    eventType: 'km_10',
    location: 'Lisboa',
    locationLat: 38.72,
    locationLng: -9.14,
    status: 'confirmed',
    createdAt: today,
    updatedAt: today,
    ...overrides,
  }
}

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

describe('forecastAvailable', () => {
  it('covers race day today through fifteen days ahead', () => {
    expect(forecastAvailable(upcoming({ date: today }), today)).toBe(true)
    expect(forecastAvailable(upcoming({ date: new Date(2026, 11, 14) }), today)).toBe(true)
    expect(forecastAvailable(upcoming({ date: new Date(2026, 11, 15) }), today)).toBe(false)
    expect(forecastAvailable(upcoming({ date: new Date(2026, 10, 28) }), today)).toBe(false)
  })

  it('needs coordinates and a race still to be run', () => {
    expect(forecastAvailable(upcoming({ locationLat: undefined }), today)).toBe(false)
    expect(forecastAvailable(upcoming({ status: 'cancelled' }), today)).toBe(false)
    expect(forecastAvailable(upcoming({ status: 'planned' }), today)).toBe(true)
  })
})

describe('fetchWeatherForecast', () => {
  it('reads the whole day when the race has no start hour', async () => {
    const params = respondWith({
      daily: {
        weather_code: [61],
        temperature_2m_min: [9.8],
        temperature_2m_max: [14.3],
        precipitation_probability_max: [70],
        wind_speed_10m_max: [22.4],
      },
    })

    expect(await fetchWeatherForecast(upcoming())).toEqual({
      condition: 'rain',
      temperatureLow: 9.8,
      temperatureHigh: 14.3,
      precipitationProbability: 70,
      windSpeed: 22.4,
    })
    expect(params().get('start_date')).toBe('2026-12-02')
    expect(params().get('end_date')).toBe('2026-12-02')
  })

  it('reads a parkrun at 9:00 local time', async () => {
    const params = respondWith({
      hourly: {
        weather_code: [0],
        temperature_2m: [8.4],
        precipitation_probability: [null],
        wind_speed_10m: [6.2],
      },
    })

    const forecast = await fetchWeatherForecast(
      upcoming({ date: new Date(2026, 11, 5), parkrunEventSlug: 'lisboa' }),
    )

    expect(forecast).toEqual({
      startTime: '09:00',
      condition: 'clear',
      temperatureLow: 8.4,
      temperatureHigh: 8.4,
      precipitationProbability: null,
      windSpeed: 6.2,
    })
    expect(params().get('start_hour')).toBe('2026-12-05T09:00')
    expect(params().get('end_hour')).toBe('2026-12-05T09:00')
  })

  it('fails loudly on an error response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 400 }))
    await expect(fetchWeatherForecast(upcoming())).rejects.toThrow('400')
  })
})
