import { describe, expect, it } from 'vitest'
import type { RaceWeather } from '../../../shared/weather/raceWeather'
import { toAnalysableResults } from './results'
import { computeTemperatureForm } from './temperature'
import { makeEvent } from './testFixtures'

/** A 10 km race on `day`, run at a steady `temperature`. */
function race(day: string, time: string, temperature: number) {
  const weather: RaceWeather = {
    latitude: 52.52,
    longitude: 13.4,
    day,
    condition: 'clear',
    temperatureLow: temperature - 2,
    temperatureHigh: temperature + 2,
    dewPoint: 8,
    precipitation: 0,
    windSpeed: 10,
  }
  return makeEvent({ id: day, date: new Date(`${day}T09:00:00`), eventType: 'km_10', time, weather })
}

describe('computeTemperatureForm', () => {
  // A fast year raced in the cool and a slow one in the mild, each with one hot race 5% off.
  const results = toAnalysableResults([
    race('2022-03-01', '00:45:00', 12),
    race('2022-04-01', '00:45:00', 12),
    race('2022-05-01', '00:45:00', 12),
    race('2022-06-01', '00:47:15', 27),
    race('2025-03-01', '00:50:00', 18),
    race('2025-04-01', '00:50:00', 18),
    race('2025-05-01', '00:50:00', 18),
    race('2025-06-01', '00:52:30', 27),
    // No other race within half a year to say what form it was run in.
    race('2019-06-01', '00:40:00', 22),
  ])

  it('folds races into 5 °C bands, trimming empty ends', () => {
    const form = computeTemperatureForm(results, 10)

    expect(form.bands.map((band) => [band.from, band.to, band.races])).toEqual([
      [10, 15, 3],
      [15, 20, 3],
      [20, 25, 0],
      [25, null, 2],
    ])
    expect(form.bands[2]!.averageDelta).toBeNull()
    expect(form.races).toBe(8)
  })

  it('measures each race against the form of its own year', () => {
    const form = computeTemperatureForm(results, 10)

    expect(form.bands[0]!.averageDelta).toBeCloseTo(0)
    expect(form.bands[1]!.averageDelta).toBeCloseTo(0)
    expect(form.bands[3]!.averageDelta).toBeCloseTo(-4.5, 0)
    // The fast year's band is no better than the slow year's.
    expect(form.bestBand).toBeNull()
    expect(form.worstBand!.from).toBe(25)
  })

  it('keeps frost apart from a cold day', () => {
    const cold = toAnalysableResults([
      race('2026-01-03', '00:50:00', -3),
      race('2026-01-17', '00:50:00', -2),
      race('2026-01-31', '00:50:00', 3),
      race('2026-02-14', '00:50:00', 4),
    ])

    expect(computeTemperatureForm(cold, 10).bands.map((band) => [band.from, band.to])).toEqual([
      [null, 0],
      [0, 5],
    ])
  })
})
