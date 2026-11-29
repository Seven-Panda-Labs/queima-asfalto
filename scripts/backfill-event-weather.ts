#!/usr/bin/env npx tsx
/**
 * Fills in `weather` on races already run that have a place and no conditions.
 *
 * The app reads the conditions when the owner opens a race; this covers the
 * races nobody has opened since. A race with a track is read over the hours it
 * covers, like in the app. One Open-Meteo archive request per race. A dry run
 * lists the races and makes no request.
 *
 * Scoped to one account. Pass --all-users to sweep every account on the
 * instance, which is a deliberate choice rather than the default: an admin
 * script reaching other people's documents should have to say so.
 *
 * Against the emulator:
 *   FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 GCLOUD_PROJECT=demo-queima-asfalto \
 *     npm run backfill:event-weather -- --confirm --user-id <uid>
 *
 * Against production, with Application Default Credentials:
 *   npm run backfill:event-weather -- --dry-run --user-id <uid>
 *   npm run backfill:event-weather -- --confirm --user-id <uid>
 */
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { normalizeEventStatus } from '../shared/domain/eventCodes.js'
import { isKnownParkrun } from '../shared/officialResults/parkrunEvent.js'
import {
  fetchRaceWeather,
  raceWeatherAnswers,
  raceWeatherQueryFor,
} from '../shared/weather/raceWeather.js'

const require = createRequire(resolve(import.meta.dirname, '../functions/package.json'))
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

const PROJECT_ID =
  process.env.GCLOUD_PROJECT ?? process.env.GOOGLE_CLOUD_PROJECT ?? 'queima-asfalto'

/** Keeps the sweep under Open-Meteo's free limit of 5,000 requests an hour. */
const PAUSE_MS = 750

const dryRun = process.argv.includes('--dry-run')
const confirm = process.argv.includes('--confirm')
const allUsers = process.argv.includes('--all-users')
const userIdIndex = process.argv.indexOf('--user-id')
const userId = userIdIndex === -1 ? null : process.argv[userIdIndex + 1]

if (!dryRun && !confirm) {
  console.error('Refusing to run. Pass --dry-run to preview, or --confirm to write.')
  process.exit(1)
}

if (!userId && !allUsers) {
  console.error('Refusing to run. Pass --user-id <uid>, or --all-users to sweep the instance.')
  process.exit(1)
}

/**
 * The app stores a race day as midnight where the runner was, so thirteen hours
 * later it is still that day in UTC for any zone from UTC-10 to UTC+13.
 */
function raceDay(date: Date): string {
  return new Date(date.getTime() + 13 * 3_600_000).toISOString().slice(0, 10)
}

initializeApp({ projectId: PROJECT_ID })
const db = getFirestore()

console.log(`Target project: ${PROJECT_ID}`)
console.log(`Target user: ${userId ?? 'every account on this instance'}`)
console.log(`Mode: ${dryRun ? 'dry run' : 'write'}`)

const today = new Date().toISOString().slice(0, 10)
const query = userId
  ? db.collection('events').where('userId', '==', userId)
  : db.collection('events')
const events = await query.get()
let examined = 0
let written = 0
let alreadySet = 0
let notRun = 0
let noPlace = 0
let notInArchive = 0
let failed = 0

for (const event of events.docs) {
  examined += 1
  const data = event.data()
  const day = raceDay(data.date.toDate())
  if (normalizeEventStatus(data.status) !== 'completed' || day >= today) {
    notRun += 1
    continue
  }
  const track = (await event.ref.collection('track').doc('current').get()).data()
  const located = typeof data.locationLat === 'number' && typeof data.locationLng === 'number'
  const raceQuery = raceWeatherQueryFor({
    day,
    latitude: located ? data.locationLat : undefined,
    longitude: located ? data.locationLng : undefined,
    parkrun: isKnownParkrun(data),
    track: track && {
      startedAt: track.startedAt.toDate(),
      elapsedSeconds: track.elapsedSeconds,
      route: track.route,
    },
  })
  if (!raceQuery) {
    noPlace += 1
    continue
  }
  if (data.weather && raceWeatherAnswers(data.weather, raceQuery)) {
    alreadySet += 1
    continue
  }

  if (dryRun) {
    const hours = raceQuery.startedAt
      ? `${raceQuery.startedAt} to ${raceQuery.finishedAt}`
      : `${day}${raceQuery.startTime ? ` ${raceQuery.startTime}` : ''}`
    console.log(`  would read ${event.id}: ${hours}`)
    written += 1
    continue
  }

  try {
    const weather = await fetchRaceWeather(raceQuery)
    if (weather) {
      await event.ref.update({ weather })
      written += 1
    } else {
      notInArchive += 1
    }
  } catch (error) {
    failed += 1
    const message = (error as Error).message
    console.error(`  ${event.id}: ${message}`)
    // Past the daily limit every request fails until tomorrow. What is written
    // stays written, so a later run picks up where this one stopped.
    if (message.endsWith(': 429')) {
      console.error('  Open-Meteo rate limit reached; run again later.')
      break
    }
  }
  await new Promise((resolve) => setTimeout(resolve, PAUSE_MS))
}

console.log(
  `\nevents examined: ${examined}\n` +
    `  ${dryRun ? 'would read' : 'written'}: ${written}\n` +
    `  already set:     ${alreadySet}\n` +
    `  not run (yet):   ${notRun}\n` +
    `  no place:        ${noPlace}\n` +
    `  not in archive:  ${notInArchive}\n` +
    `  failed:          ${failed}`,
)
