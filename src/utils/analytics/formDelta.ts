import { buildEquivalentSeries, type EquivalentPoint } from './equivalence'
import { median } from './pacing'
import type { AnalysableResult } from './results'

/** Form at the time: the median index of the runner's other races half a year either side. */
const FORM_WINDOW_MS = 182 * 24 * 3_600_000
const MIN_FORM_RACES = 3

/** A bucket read from one race is that race, not a pattern. */
const MIN_RANKED_RACES = 2

/** Closer than a point, two buckets are the same within race-to-race noise. */
const MIN_LEAD = 1

export type FormDelta = {
  point: EquivalentPoint
  /** Index points above (+) or below (-) the runner's form at the time. */
  delta: number
}

/**
 * Each race against the runner's form at the time. The raw index grouped by
 * month or temperature mostly shows where a good year happened to fall.
 * Races with too few others around them are left out.
 */
export function buildFormDeltas(results: AnalysableResult[], referenceKm: number): FormDelta[] {
  const series = buildEquivalentSeries(results, referenceKm)
  return series.flatMap((point) => {
    const time = point.result.date.getTime()
    const around = series.filter(
      (other) => other !== point && Math.abs(other.result.date.getTime() - time) <= FORM_WINDOW_MS,
    )
    if (around.length < MIN_FORM_RACES) return []
    return [{ point, delta: point.index - median(around.map((other) => other.index)) }]
  })
}

type Bucket = { races: number; averageDelta: number | null }

/** The best and the worst bucket, each named only when it stands clear of the next one. */
export function standouts<T extends Bucket>(buckets: T[]): { best: T | null; worst: T | null } {
  const ranked = buckets
    .filter(
      (bucket): bucket is T & { averageDelta: number } =>
        bucket.averageDelta !== null && bucket.races >= MIN_RANKED_RACES,
    )
    .sort((left, right) => right.averageDelta - left.averageDelta)

  const clear = (first: (typeof ranked)[number] | undefined, second: typeof first) =>
    first && second && Math.abs(first.averageDelta - second.averageDelta) >= MIN_LEAD
      ? first
      : null

  return {
    best: clear(ranked[0], ranked[1]),
    worst: clear(ranked.at(-1), ranked.at(-2)),
  }
}
