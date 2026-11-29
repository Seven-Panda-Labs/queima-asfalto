import { describe, expect, it } from 'vitest'
import type { Event } from '../types/Event'
import { raceWeatherQuery } from './raceWeather'

function raceRun(overrides: Partial<Event> = {}): Event {
  return {
    date: new Date(2026, 3, 12),
    locationLat: 38.72,
    locationLng: -9.14,
    status: 'completed',
    ...overrides,
  } as Event
}

describe('raceWeatherQuery', () => {
  it('reads a race already run, on its own day and place', () => {
    expect(raceWeatherQuery(raceRun())).toEqual({ day: '2026-04-12', latitude: 38.72, longitude: -9.14 })
    expect(raceWeatherQuery(raceRun({ parkrunEventSlug: 'lisboa' }))?.startTime).toBe('09:00')
  })

  it('reads nothing for a race not run, still ahead or without a place', () => {
    expect(raceWeatherQuery(raceRun({ status: 'missed' }))).toBeNull()
    expect(raceWeatherQuery(raceRun({ date: new Date(2099, 0, 1) }))).toBeNull()
    expect(raceWeatherQuery(raceRun({ locationLat: undefined }))).toBeNull()
  })
})
