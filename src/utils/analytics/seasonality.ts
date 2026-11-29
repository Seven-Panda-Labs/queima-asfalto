import { buildFormDeltas, standouts } from './formDelta'
import type { AnalysableResult } from './results'

export type SeasonalityMonth = {
  /** 0 is January. */
  month: number
  races: number
  /** Mean index points above (+) or below (-) the runner's form at the time, across every year. */
  averageDelta: number | null
}

export type Seasonality = {
  months: SeasonalityMonth[]
  bestMonth: SeasonalityMonth | null
  worstMonth: SeasonalityMonth | null
  /** Distinct months with races. Below 8 the reading is worthless. */
  coveredMonths: number
}

/** Patterns a chronological line hides: summer, the weeks after a marathon, the autumn peak. Uses the index because months mix distances. */
export function computeSeasonality(
  results: AnalysableResult[],
  referenceKm: number,
): Seasonality {
  const buckets = Array.from({ length: 12 }, (_, month) => ({
    month,
    races: 0,
    deltaSum: 0,
  }))

  for (const { point, delta } of buildFormDeltas(results, referenceKm)) {
    const bucket = buckets[point.result.date.getMonth()]!
    bucket.races += 1
    bucket.deltaSum += delta
  }

  const months: SeasonalityMonth[] = buckets.map((bucket) => ({
    month: bucket.month,
    races: bucket.races,
    averageDelta: bucket.races > 0 ? bucket.deltaSum / bucket.races : null,
  }))
  const { best, worst } = standouts(months)

  return {
    months,
    bestMonth: best,
    worstMonth: worst,
    coveredMonths: months.filter((month) => month.races > 0).length,
  }
}
