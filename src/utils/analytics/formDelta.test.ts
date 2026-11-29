import { describe, expect, it } from 'vitest'
import { buildFormDeltas, standouts } from './formDelta'
import { toAnalysableResults } from './results'
import { makeEvent } from './testFixtures'

describe('buildFormDeltas', () => {
  it('compares a race with the median of the others half a year either side', () => {
    const results = toAnalysableResults([
      makeEvent({ id: '1', date: new Date(2025, 0, 5), eventType: 'km_10', time: '00:50:00' }),
      makeEvent({ id: '2', date: new Date(2025, 1, 5), eventType: 'km_10', time: '00:50:00' }),
      makeEvent({ id: '3', date: new Date(2025, 2, 5), eventType: 'km_10', time: '00:48:00' }),
      makeEvent({ id: '4', date: new Date(2025, 3, 5), eventType: 'km_10', time: '00:50:00' }),
      // Eight months after the others: nothing to compare it with.
      makeEvent({ id: '5', date: new Date(2025, 11, 5), eventType: 'km_10', time: '00:50:00' }),
    ])

    const deltas = buildFormDeltas(results, 10)

    expect(deltas.map(({ point }) => point.result.event.id)).toEqual(['1', '2', '3', '4'])
    expect(deltas[2]!.delta).toBeCloseTo(4)
    expect(deltas[0]!.delta).toBeCloseTo(0)
  })
})

describe('standouts', () => {
  const bucket = (races: number, averageDelta: number | null) => ({ races, averageDelta })

  it('names the best and the worst when they stand a point clear', () => {
    const buckets = [bucket(3, 1.5), bucket(4, 0.2), bucket(2, -2)]

    expect(standouts(buckets)).toEqual({ best: buckets[0], worst: buckets[2] })
  })

  it('names nothing within a point, or from a single race', () => {
    expect(standouts([bucket(3, 0.5), bucket(3, 0), bucket(3, -0.4)])).toEqual({
      best: null,
      worst: null,
    })
    expect(standouts([bucket(1, 5), bucket(3, 0), bucket(3, -0.5), bucket(0, null)])).toEqual({
      best: null,
      worst: null,
    })
  })
})
