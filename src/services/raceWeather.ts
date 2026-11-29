import { doc, updateDoc } from 'firebase/firestore'
import type { Event } from '../types/Event'
import type { EventTrack } from '../types/EventTrack'
import { isKnownParkrun } from '../domain/parkrunEvent'
import { isPastDate, toDateInputValue } from '../utils/date'
import { db } from './firebase'
import { eventHasCoordinates } from './eventGeocoding'
import {
  raceWeatherQueryFor,
  type RaceWeather,
  type RaceWeatherQuery,
} from '../../shared/weather/raceWeather'

/** What to read for a race already run, or null while there is nothing to read. */
export function raceWeatherQuery(
  event: Pick<
    Event,
    'date' | 'status' | 'locationLat' | 'locationLng' | 'parkrunEventSlug' | 'resultsPlatform'
  >,
  track?: Pick<EventTrack, 'startedAt' | 'elapsedSeconds' | 'route'> | null,
): RaceWeatherQuery | null {
  if (event.status !== 'completed' || !isPastDate(event.date)) return null
  const located = eventHasCoordinates(event)
  return raceWeatherQueryFor({
    day: toDateInputValue(event.date),
    latitude: located ? event.locationLat : undefined,
    longitude: located ? event.locationLng : undefined,
    parkrun: isKnownParkrun(event),
    track,
  })
}

/** Not an edit by the runner, so `updatedAt` stays as it was. */
export async function saveRaceWeather(eventId: string, weather: RaceWeather): Promise<void> {
  await updateDoc(doc(db, 'events', eventId), { weather })
}
