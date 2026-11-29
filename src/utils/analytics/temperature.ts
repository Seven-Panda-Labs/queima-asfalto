import { buildFormDeltas, standouts } from './formDelta'
import type { AnalysableResult } from './results'

/** Lower edges of the bands after the first, in °C. */
const BAND_EDGES = [0, 5, 10, 15, 20, 25]

export type TemperatureBand = {
  /** Null for the open band below the first edge. */
  from: number | null
  /** Null for the open band above the last edge. */
  to: number | null
  races: number
  /** Mean index points above (+) or below (-) the runner's form at the time. */
  averageDelta: number | null
}

export type TemperatureForm = {
  bands: TemperatureBand[]
  bestBand: TemperatureBand | null
  worstBand: TemperatureBand | null
  /** Races with stored conditions and a form to compare them with. */
  races: number
}

export function formatTemperatureBand(band: TemperatureBand): string {
  if (band.from === null) return `< ${band.to} °C`
  if (band.to === null) return `≥ ${band.from} °C`
  return `${band.from}–${band.to} °C`
}

/**
 * A race read for its own hours spans them; one read for the whole day spans
 * the day, whose midpoint is the nearest stand-in.
 */
export function computeTemperatureForm(
  results: AnalysableResult[],
  referenceKm: number,
): TemperatureForm {
  const buckets = [null, ...BAND_EDGES].map((from, band) => ({
    from,
    to: BAND_EDGES[band] ?? null,
    races: 0,
    deltaSum: 0,
  }))

  let races = 0
  for (const { point, delta } of buildFormDeltas(results, referenceKm)) {
    const weather = point.result.event.weather
    if (!weather) continue
    const temperature = (weather.temperatureLow + weather.temperatureHigh) / 2
    const bucket = buckets[BAND_EDGES.filter((edge) => temperature >= edge).length]!
    bucket.races += 1
    bucket.deltaSum += delta
    races += 1
  }

  // Empty bands at either end go, so the frost band shows only to those who raced in it.
  const first = buckets.findIndex((bucket) => bucket.races > 0)
  const last = buckets.findLastIndex((bucket) => bucket.races > 0)
  const bands: TemperatureBand[] = buckets.slice(first, last + 1).map(({ deltaSum, ...bucket }) => ({
    ...bucket,
    averageDelta: bucket.races > 0 ? deltaSum / bucket.races : null,
  }))
  const { best, worst } = standouts(bands)

  return { bands, bestBand: best, worstBand: worst, races }
}
