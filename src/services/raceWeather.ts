import { doc, updateDoc } from 'firebase/firestore'
import type { Event } from '../types/Event'
import { isKnownParkrun } from '../domain/parkrunEvent'
import { isPastDate, toDateInputValue } from '../utils/date'
import { db } from './firebase'
import { eventHasCoordinates } from './eventGeocoding'
import {
  PARKRUN_START,
  type RaceWeather,
  type RaceWeatherQuery,
} from '../../shared/weather/raceWeather'

/** What to read for a race already run, or null while there is nothing to read. */
export function raceWeatherQuery(
  event: Pick<
    Event,
    'date' | 'status' | 'locationLat' | 'locationLng' | 'parkrunEventSlug' | 'resultsPlatform'
  >,
): RaceWeatherQuery | null {
  if (event.status !== 'completed' || !isPastDate(event.date)) return null
  if (!eventHasCoordinates(event)) return null
  return {
    day: toDateInputValue(event.date),
    latitude: event.locationLat!,
    longitude: event.locationLng!,
    ...(isKnownParkrun(event) ? { startTime: PARKRUN_START } : {}),
  }
}

/** Not an edit by the runner, so `updatedAt` stays as it was. */
export async function saveRaceWeather(eventId: string, weather: RaceWeather): Promise<void> {
  await updateDoc(doc(db, 'events', eventId), { weather })
}
