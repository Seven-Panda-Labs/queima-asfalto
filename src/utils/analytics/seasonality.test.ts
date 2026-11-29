import { describe, expect, it } from 'vitest'
import { toAnalysableResults } from './results'
import { makeEvent } from './testFixtures'
import { computeSeasonality } from './seasonality'

describe('computeSeasonality', () => {
  // A fast year and a slow one, each with a July race about 3% off its spring.
  const results = toAnalysableResults([
    makeEvent({ id: '1', date: new Date(2022, 2, 5), eventType: 'km_10', time: '00:45:00' }),
    makeEvent({ id: '2', date: new Date(2022, 3, 5), eventType: 'km_10', time: '00:45:00' }),
    makeEvent({ id: '3', date: new Date(2022, 4, 5), eventType: 'km_10', time: '00:45:00' }),
    makeEvent({ id: '4', date: new Date(2022, 6, 5), eventType: 'km_10', time: '00:46:30' }),
    makeEvent({ id: '5', date: new Date(2025, 2, 5), eventType: 'km_10', time: '00:50:00' }),
    makeEvent({ id: '6', date: new Date(2025, 3, 5), eventType: 'km_10', time: '00:50:00' }),
    makeEvent({ id: '7', date: new Date(2025, 4, 5), eventType: 'km_10', time: '00:50:00' }),
    makeEvent({ id: '8', date: new Date(2025, 6, 5), eventType: 'km_10', time: '00:51:40' }),
  ])

  it('always returns twelve months, empty ones included', () => {
    const seasonality = computeSeasonality(results, 10)

    expect(seasonality.months).toHaveLength(12)
    expect(seasonality.months[0]!.races).toBe(0)
    expect(seasonality.months[0]!.averageDelta).toBeNull()
    expect(seasonality.coveredMonths).toBe(4)
  })

  it('measures each month against the form of its own year', () => {
    const seasonality = computeSeasonality(results, 10)

    expect(seasonality.months[2]!.averageDelta).toBeCloseTo(0)
    expect(seasonality.months[6]!.averageDelta).toBeCloseTo(-3, 0)
    // Spring holds both years, so no spring month stands clear of another.
    expect(seasonality.bestMonth).toBeNull()
    expect(seasonality.worstMonth!.month).toBe(6)
  })

  it('has no ranking without results', () => {
    const seasonality = computeSeasonality([], 10)

    expect(seasonality.bestMonth).toBeNull()
    expect(seasonality.coveredMonths).toBe(0)
  })
})
