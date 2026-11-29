import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import firebase from 'firebase/compat/app'
import 'firebase/compat/firestore'
import { Timestamp } from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'
import { RESULTS_PLATFORMS } from './shared/officialResults/types.js'
import { DEFAULT_SHARE_PERMISSIONS } from './shared/shares/types.js'

const PROJECT_ID = 'queima-asfalto-rules-test'
const RULES_PATH = resolve(import.meta.dirname, 'firestore.rules')

function firestoreRulesConfig() {
  const hostEnv = process.env.FIRESTORE_EMULATOR_HOST
  const [host, port] = hostEnv?.split(':') ?? ['127.0.0.1', '8080']

  return {
    rules: readFileSync(RULES_PATH, 'utf8'),
    host,
    port: Number(port),
  }
}

let testEnv: RulesTestEnvironment

function mediaStoragePath(
  userId: string,
  eventId: string,
  mediaId: string,
  extension = 'jpg',
): string {
  return `users/${userId}/events/${eventId}/media/${mediaId}.${extension}`
}

function mediaDownloadUrl(
  userId: string,
  eventId: string,
  mediaId: string,
  extension = 'jpg',
): string {
  const encoded = `users%2F${userId}%2Fevents%2F${eventId}%2Fmedia%2F${mediaId}.${extension}`
  return `https://firebasestorage.googleapis.com/v0/b/demo-test.appspot.com/o/${encoded}?alt=media&token=test-token`
}

function trackStoragePath(
  userId: string,
  eventId: string,
  trackId: string,
  extension = 'gpx',
): string {
  return `users/${userId}/events/${eventId}/track/${trackId}.${extension}`
}

function trackDownloadUrl(
  userId: string,
  eventId: string,
  trackId: string,
  extension = 'gpx',
): string {
  const encoded = `users%2F${userId}%2Fevents%2F${eventId}%2Ftrack%2F${trackId}.${extension}`
  return `https://firebasestorage.googleapis.com/v0/b/demo-test.appspot.com/o/${encoded}?alt=media&token=test-token`
}

function validTrackPayload(
  userId: string,
  eventId: string,
  trackId: string,
  overrides: Record<string, unknown> = {},
) {
  return {
    userId,
    format: 'gpx',
    storagePath: trackStoragePath(userId, eventId, trackId),
    downloadUrl: trackDownloadUrl(userId, eventId, trackId),
    sizeBytes: 160734,
    fileName: 'sample-parkrun.GPX',
    startedAt: Timestamp.fromDate(new Date('2026-08-29T07:03:42.086Z')),
    elapsedSeconds: 1580,
    movingSeconds: 1579,
    distanceMeters: 4954,
    distanceSource: 'computed',
    averagePaceSecondsPerKm: 318.9,
    elevationGainMeters: 93,
    elevationLossMeters: 93,
    splits: [{ index: 1, distanceMeters: 1000, durationSeconds: 307, paceSecondsPerKm: 307, partial: false }],
    heartRate: null,
    route: [{ lat: 52.34235667, lon: 12.99992 }],
    profile: [{ distanceMeters: 101, elevationMeters: 40.2, paceSecondsPerKm: 307 }],
    ...overrides,
  }
}

function validMediaPayload(
  userId: string,
  eventId: string,
  mediaId: string,
  overrides: Record<string, unknown> = {},
) {
  return {
    userId,
    type: 'photo',
    storagePath: mediaStoragePath(userId, eventId, mediaId),
    downloadUrl: mediaDownloadUrl(userId, eventId, mediaId),
    mimeType: 'image/jpeg',
    sizeBytes: 1024,
    ...overrides,
  }
}

function validEventPayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    name: 'Test Event',
    date: Timestamp.fromDate(new Date('2026-06-01T09:00:00Z')),
    realDistance: 10,
    eventType: 'km_10',
    location: 'Lisbon',
    status: 'planned',
    ...overrides,
  }
}

function validGoalPayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    eventType: 'km_10',
    targetCount: 3,
    year: 2026,
    ...overrides,
  }
}

function validWeightEntryPayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    date: '2026-09-27',
    weightKg: 94.1,
    ...overrides,
  }
}

function validPerformanceGoalPayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    type: 'pace_target',
    eventType: 'km_10',
    year: 2026,
    targetPace: '5:00',
    ...overrides,
  }
}

function validRacePayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    name: 'Maratona do Porto',
    location: 'Porto',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }
}

function validBucketListPayload(userId: string, overrides: Record<string, unknown> = {}) {
  return {
    userId,
    name: 'Bucket item',
    location: 'Porto',
    realDistance: 21.1,
    disciplines: ['km_21_1'],
    ...overrides,
  }
}

function validSharePayload(overrides: Record<string, unknown> = {}) {
  const now = Timestamp.fromDate(new Date('2026-06-01T12:00:00Z'))
  return {
    ownerId: 'user-alice',
    granteeEmail: 'bob@example.com',
    status: 'active',
    granteeId: 'user-bob',
    permissions: DEFAULT_SHARE_PERMISSIONS,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

async function seedEvent(userId: string, eventId: string, data: Record<string, unknown> = {}): Promise<void> {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await context
      .firestore()
      .collection('events')
      .doc(eventId)
      .set(validEventPayload(userId, data))
  })
}

async function seedDocument(path: string, data: Record<string, unknown>): Promise<void> {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await context.firestore().doc(path).set(data)
  })
}

describe('firestore.rules', () => {
  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: firestoreRulesConfig(),
    })
  })

  afterAll(async () => {
    await testEnv.cleanup()
  })

  beforeEach(async () => {
    await testEnv.clearFirestore()
  })

  describe('authentication', () => {
    it('denies unauthenticated reads on events', async () => {
      await seedEvent('user-alice', 'event-1')
      const db = testEnv.unauthenticatedContext().firestore()
      await assertFails(db.collection('events').doc('event-1').get())
    })
  })

  describe('users', () => {
    it('allows owners to read and write their profile', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db.doc(`users/${userId}`).set({
          displayName: 'Alice',
        }),
      )
      await assertSucceeds(db.doc(`users/${userId}`).get())
    })

    it('denies access to another user profile', async () => {
      await seedDocument('users/user-alice', { displayName: 'Alice' })
      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.doc('users/user-alice').get())
      await assertFails(db.doc('users/user-alice').set({ displayName: 'Hacked' }))
    })

    it('denies a client from making itself an admin, on create or on update', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(db.doc(`users/${userId}`).set({ name: 'Alice', admin: true }))

      await assertSucceeds(db.doc(`users/${userId}`).set({ name: 'Alice' }))
      await assertFails(db.doc(`users/${userId}`).update({ admin: true }))
    })

    it('lets an admin keep its flag while editing its own profile', async () => {
      await seedDocument('users/user-admin', { name: 'Admin', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()

      await assertSucceeds(db.doc('users/user-admin').update({ name: 'Operator' }))
      // Taking the flag off is a write to it, and the client cannot make one.
      await assertFails(db.doc('users/user-admin').update({ admin: false }))
    })

    it('denies clients from setting accountStatus on create', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.doc(`users/${userId}`).set({
          name: 'Alice',
          accountStatus: 'approved',
        }),
      )
    })
  })

  describe('account approval', () => {
    it('denies pending users from creating events', async () => {
      const userId = 'user-pending'
      await seedDocument(`users/${userId}`, {
        name: 'Pending',
        accountStatus: 'pending',
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(db.collection('events').doc('event-1').set(validEventPayload(userId)))
    })

    it('allows approved users to create events', async () => {
      const userId = 'user-approved'
      await seedDocument(`users/${userId}`, {
        name: 'Approved',
        accountStatus: 'approved',
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(db.collection('events').doc('event-1').set(validEventPayload(userId)))
    })

    it('allows pending users to update their profile without accountStatus', async () => {
      const userId = 'user-pending'
      await seedDocument(`users/${userId}`, {
        name: 'Pending',
        accountStatus: 'pending',
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.doc(`users/${userId}`).update({
          appLanguage: 'pt',
        }),
      )
    })

    it('denies stripping accountStatus with a full profile overwrite', async () => {
      const userId = 'user-pending'
      await seedDocument(`users/${userId}`, {
        name: 'Pending',
        email: 'pending@example.com',
        accountStatus: 'pending',
      })

      const db = testEnv.authenticatedContext(userId).firestore()

      // A set() without merge simply omits accountStatus. Allowing it would let
      // the user inherit the "approved" default in userAccountStatus().
      await assertFails(db.doc(`users/${userId}`).set({ name: 'Pending' }))
      await assertFails(db.doc(`users/${userId}`).update({ accountStatus: null }))
      await assertFails(db.collection('events').doc('event-1').set(validEventPayload(userId)))
    })

    it('denies a rejected user from clearing their rejection', async () => {
      const userId = 'user-rejected'
      await seedDocument(`users/${userId}`, {
        name: 'Rejected',
        accountStatus: 'rejected',
        rejectedAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
      })

      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(db.doc(`users/${userId}`).set({ name: 'Rejected' }))
      await assertFails(db.doc(`users/${userId}`).update({ rejectedAt: null }))
      await assertFails(
        db.doc(`users/${userId}`).update({ accountStatus: 'approved' }),
      )
      await assertFails(db.collection('events').doc('event-1').set(validEventPayload(userId)))
    })

    it('allows profile updates once the server has written the approval fields', async () => {
      const userId = 'user-approved'
      await seedDocument(`users/${userId}`, {
        name: 'Approved',
        accountStatus: 'approved',
        approvedAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
        approvedBy: 'admin@example.com',
      })

      const db = testEnv.authenticatedContext(userId).firestore()

      // On an update request.resource.data is the post-merge document, so a
      // presence check on approvedAt would deny every one of these.
      await assertSucceeds(db.doc(`users/${userId}`).set({ appLanguage: 'pt' }, { merge: true }))
      await assertSucceeds(
        db.doc(`users/${userId}`).set(
          { notificationsEnabled: true, reminderDaysBefore: 3, reminderTime: '08:00' },
          { merge: true },
        ),
      )
      await assertSucceeds(
        db.doc(`users/${userId}`).set({ resultFirstName: 'Zé' }, { merge: true }),
      )
      await assertSucceeds(db.doc(`users/${userId}`).update({ appLanguage: 'en' }))
    })

    it('denies changing or forging the approval fields on an approved profile', async () => {
      const userId = 'user-approved'
      await seedDocument(`users/${userId}`, {
        name: 'Approved',
        accountStatus: 'approved',
        approvedAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
        approvedBy: 'admin@example.com',
      })

      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.doc(`users/${userId}`).update({
          approvedAt: Timestamp.fromDate(new Date('2026-02-02T00:00:00Z')),
        }),
      )
      await assertFails(db.doc(`users/${userId}`).update({ approvedBy: 'me@example.com' }))
      await assertFails(db.doc(`users/${userId}`).update({ approvedAt: null }))
      await assertFails(db.doc(`users/${userId}`).set({ name: 'Approved' }))
    })

    it('denies adding approval fields to a profile that has none', async () => {
      const userId = 'user-plain'
      await seedDocument(`users/${userId}`, { name: 'Plain' })

      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(db.doc(`users/${userId}`).set({ appLanguage: 'pt' }, { merge: true }))
      await assertFails(db.doc(`users/${userId}`).update({ accountStatus: 'approved' }))
      await assertFails(
        db.doc(`users/${userId}`).update({
          approvedAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
        }),
      )
      await assertFails(db.doc(`users/${userId}`).update({ approvedBy: 'me@example.com' }))
    })
  })

  describe('events', () => {
    it('allows owners to create valid events', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db.collection('events').doc('event-1').set(validEventPayload(userId)),
      )
    })

    it('accepts an outcome reason from the list and rejects one outside it', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-dnf')
          .set(validEventPayload(userId, { status: 'completed', outcomeReason: 'dnf' })),
      )
      await assertFails(
        db
          .collection('events')
          .doc('event-bad-reason')
          .set(validEventPayload(userId, { outcomeReason: 'bad_weather' })),
      )
    })

    it('lets the owner store race conditions as a map, and nothing else', async () => {
      const ownerId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)
      const db = testEnv.authenticatedContext(ownerId).firestore()

      await assertSucceeds(
        db.collection('events').doc(eventId).update({
          weather: { day: '2026-06-01', condition: 'clear', temperatureLow: 14, temperatureHigh: 22 },
        }),
      )
      await assertFails(db.collection('events').doc(eventId).update({ weather: 'sunny' }))
    })

    it('rejects create when userId does not match auth', async () => {
      const db = testEnv.authenticatedContext('user-alice').firestore()
      await assertFails(
        db.collection('events').doc('event-1').set(validEventPayload('user-bob')),
      )
    })

    it('rejects create with invalid resultsPlatform', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db
          .collection('events')
          .doc('event-1')
          .set(validEventPayload(userId, { resultsPlatform: 'unknown-platform' })),
      )
    })

    for (const platform of RESULTS_PLATFORMS) {
      it(`allows create with resultsPlatform ${platform}`, async () => {
        const userId = 'user-alice'
        const db = testEnv.authenticatedContext(userId).firestore()
        await assertSucceeds(
          db.collection('events').doc('event-1').set(
            validEventPayload(userId, { resultsPlatform: platform, resultsUrl: 'https://example.com/results' }),
          ),
        )
      })
    }

    it('denies other users from reading, updating, or deleting events', async () => {
      const ownerId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)

      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.collection('events').doc(eventId).get())
      await assertFails(
        db.collection('events').doc(eventId).update({
          name: 'Stolen',
          date: Timestamp.fromDate(new Date('2026-06-01T09:00:00Z')),
          realDistance: 10,
          eventType: 'km_10',
          location: 'Lisbon',
          status: 'planned',
          userId: ownerId,
        }),
      )
      await assertFails(db.collection('events').doc(eventId).delete())
    })

    it('rejects update that changes userId', async () => {
      const ownerId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)

      const db = testEnv.authenticatedContext(ownerId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).update({
          userId: 'user-bob',
          name: 'Test Event',
          date: Timestamp.fromDate(new Date('2026-06-01T09:00:00Z')),
          realDistance: 10,
          eventType: 'km_10',
          location: 'Lisbon',
          status: 'planned',
        }),
      )
    })

    it('allows owners to update results fields', async () => {
      const ownerId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)

      const db = testEnv.authenticatedContext(ownerId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).update({
          userId: ownerId,
          name: 'Test Event',
          date: Timestamp.fromDate(new Date('2026-06-01T09:00:00Z')),
          realDistance: 10,
          eventType: 'km_10',
          location: 'Lisbon',
          status: 'completed',
          time: '00:52:30',
          resultsVerified: true,
        }),
      )
    })
  })

  describe('goals', () => {
    it('allows owners to create and read goals', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(db.collection('goals').doc('goal-1').set(validGoalPayload(userId)))
      await assertSucceeds(db.collection('goals').doc('goal-1').get())
    })

    it('denies other users from reading goals', async () => {
      await seedDocument('goals/goal-1', validGoalPayload('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.collection('goals').doc('goal-1').get())
    })
  })

  describe('weightEntries', () => {
    it('allows owners to log, correct, read and delete a weigh-in', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const entry = db.collection('weightEntries').doc('weight-1')

      await assertSucceeds(entry.set(validWeightEntryPayload(userId)))
      await assertSucceeds(entry.update({ weightKg: 93.8 }))
      await assertSucceeds(entry.get())
      await assertSucceeds(entry.delete())
    })

    it('denies other users from reading or writing a weigh-in', async () => {
      await seedDocument('weightEntries/weight-1', validWeightEntryPayload('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()

      await assertFails(db.collection('weightEntries').doc('weight-1').get())
      await assertFails(db.collection('weightEntries').doc('weight-1').update({ weightKg: 50 }))
      await assertFails(db.collection('weightEntries').doc('weight-1').delete())
      await assertFails(
        db.collection('weightEntries').doc('weight-2').set(validWeightEntryPayload('user-alice')),
      )
    })

    it('refuses a malformed day, an implausible weight or an extra field', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const entry = db.collection('weightEntries').doc('weight-1')

      await assertFails(entry.set(validWeightEntryPayload(userId, { date: '27/09/2026' })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { weightKg: '94.1' })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { weightKg: 19 })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { weightKg: 401 })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { eventId: 'event-1' })))
    })

    it('allows a day with only a note, and a note added to a weigh-in or removed from it', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db.collection('weightEntries').doc('note-only').set({ userId, date: '2026-10-01', note: 'Início do plano' }),
      )
      const entry = db.collection('weightEntries').doc('weight-1')
      await assertSucceeds(entry.set(validWeightEntryPayload(userId)))
      await assertSucceeds(entry.update({ note: 'Pausa por lesão' }))
      await assertSucceeds(entry.update({ note: firebase.firestore.FieldValue.delete() }))
    })

    it('refuses a day with neither weight nor note, or a note empty or too long', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const entry = db.collection('weightEntries').doc('weight-1')

      await assertFails(entry.set({ userId, date: '2026-10-01' }))
      await assertFails(entry.set(validWeightEntryPayload(userId, { note: '' })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { note: 'x'.repeat(81) })))
      await assertFails(entry.set(validWeightEntryPayload(userId, { note: 42 })))

      await assertSucceeds(entry.set(validWeightEntryPayload(userId)))
      await assertFails(entry.update({ weightKg: firebase.firestore.FieldValue.delete() }))
    })
  })

  describe('performanceGoals', () => {
    it('allows owners to create a valid pace target goal', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('performanceGoals').doc('pg-1').set(validPerformanceGoalPayload(userId)),
      )
    })

    it('rejects pace_target create without targetPace', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const { targetPace: _targetPace, ...payload } = validPerformanceGoalPayload(userId)
      await assertFails(db.collection('performanceGoals').doc('pg-1').set(payload))
    })

    it('denies other users from reading performance goals', async () => {
      await seedDocument('performanceGoals/pg-1', validPerformanceGoalPayload('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.collection('performanceGoals').doc('pg-1').get())
    })
  })

  describe('bucketListItems', () => {
    it('accepts a bucket list item with six disciplines and rejects seven', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('bucketListItems')
          .doc('item-six')
          .set(
            validBucketListPayload(userId, {
              disciplines: ['m_1500', 'm_3000', 'km_5', 'km_10', 'km_15', 'mi_10'],
            }),
          ),
      )

      await assertFails(
        db
          .collection('bucketListItems')
          .doc('item-seven')
          .set(
            validBucketListPayload(userId, {
              disciplines: ['m_1500', 'm_3000', 'km_5', 'km_10', 'km_15', 'mi_10', 'km_21_1'],
            }),
          ),
      )
    })

    it('accepts a raceId on an item and rejects one that is not a string', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('bucketListItems')
          .doc('item-linked')
          .set(validBucketListPayload(userId, { raceId: 'race-1' })),
      )
      await assertFails(
        db
          .collection('bucketListItems')
          .doc('item-bad-race')
          .set(validBucketListPayload(userId, { raceId: 42 })),
      )
    })

    it('accepts the season fields and rejects a role outside the list', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('bucketListItems')
          .doc('item-tune-up')
          .set(
            validBucketListPayload(userId, {
              role: 'test',
              servesRaceId: 'race-anchor',
              isAnchor: false,
              targetYear: 2027,
            }),
          ),
      )
      await assertFails(
        db
          .collection('bucketListItems')
          .doc('item-bad-role')
          .set(validBucketListPayload(userId, { role: 'coach' })),
      )
      await assertFails(
        db
          .collection('bucketListItems')
          .doc('item-bad-serves')
          .set(validBucketListPayload(userId, { servesRaceId: 7 })),
      )
    })

    it('accepts a wish that only marks a race, and an edit to its note', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const wish = db.collection('bucketListItems').doc('item-marker')

      // What createBucketListItem writes for a race from the catalog.
      await assertSucceeds(wish.set({ userId, raceId: 'race-1', notes: null, recurring: false }))
      await assertSucceeds(wish.update({ notes: 'Para o outono' }))
    })

    it('rejects a wish with neither a race nor a name', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db
          .collection('bucketListItems')
          .doc('item-empty')
          .set({ userId, notes: null, recurring: false }),
      )
    })

    it('allows owners to create bucket list items', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('bucketListItems').doc('item-1').set(validBucketListPayload(userId)),
      )
    })

    it('denies other users from reading bucket list items', async () => {
      await seedDocument('bucketListItems/item-1', validBucketListPayload('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.collection('bucketListItems').doc('item-1').get())
    })
  })

  describe('raceEntries', () => {
    function validEntry(userId: string, overrides: Record<string, unknown> = {}) {
      return {
        userId,
        raceId: 'race-berlin',
        year: 2027,
        entryMethod: 'lottery',
        entryStatus: 'watching',
        raceDateConfirmed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...overrides,
      }
    }

    it('allows an owner to create, update and delete an entry', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const ref = db.collection('raceEntries').doc('entry-1')

      await assertSucceeds(ref.set(validEntry(userId)))
      await assertSucceeds(ref.set(validEntry(userId, { entryStatus: 'applied' })))
      await assertSucceeds(ref.delete())
    })

    it('accepts the whole set of dates, including the one to secure a place', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('raceEntries')
          .doc('entry-dates')
          .set(
            validEntry(userId, {
              raceDate: new Date('2027-04-24'),
              registrationOpensAt: new Date('2026-04-24'),
              registrationClosesAt: new Date('2026-05-01'),
              lotteryDrawAt: new Date('2026-07-09'),
              placeConfirmByAt: new Date('2026-07-31'),
              discipline: 'km_42_2',
              fee: 89,
              bucketListItemId: 'item-1',
              eventId: 'event-1',
            }),
          ),
      )
    })

    it('refuses an unknown status or method', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.collection('raceEntries').doc('bad-status').set(
          validEntry(userId, { entryStatus: 'maybe' }),
        ),
      )
      await assertFails(
        db.collection('raceEntries').doc('bad-method').set(
          validEntry(userId, { entryMethod: 'auction' }),
        ),
      )
    })

    it('refuses an entry with no race behind it', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.collection('raceEntries').doc('no-race').set(validEntry(userId, { raceId: '' })),
      )
    })

    it('refuses a date that is not a timestamp', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db
          .collection('raceEntries')
          .doc('bad-date')
          .set(validEntry(userId, { registrationClosesAt: '2026-05-01' })),
      )
    })

    it('keeps one account out of another account entries', async () => {
      await seedDocument('raceEntries/entry-1', validEntry('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()

      await assertFails(db.collection('raceEntries').doc('entry-1').get())
      await assertFails(
        db.collection('raceEntries').doc('entry-2').set(validEntry('user-alice')),
      )
    })

    it('denies a pending account', async () => {
      await seedDocument('users/user-pending', { accountStatus: 'pending' })
      const db = testEnv.authenticatedContext('user-pending').firestore()

      await assertFails(
        db.collection('raceEntries').doc('entry-pending').set(validEntry('user-pending')),
      )
    })
  })

  describe('races', () => {
    it('allows owners to create, update and delete a race', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      const ref = db.collection('races').doc('race-1')

      await assertSucceeds(ref.set(validRacePayload(userId)))
      await assertSucceeds(
        ref.set(validRacePayload(userId, { name: 'Maratona do Porto EDP' })),
      )
      await assertSucceeds(ref.delete())
    })

    it('accepts the seasons a race was an anchor, and refuses junk in them', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('races')
          .doc('race-anchor')
          .set(validRacePayload(userId, { anchorYears: [2026, 2027] })),
      )
      await assertFails(
        db
          .collection('races')
          .doc('race-bad-year')
          .set(validRacePayload(userId, { anchorYears: ['2026'] })),
      )
      // The cap is what lets the rule check the list at all.
      await assertFails(
        db
          .collection('races')
          .doc('race-too-many')
          .set(
            validRacePayload(userId, {
              anchorYears: [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028],
            }),
          ),
      )
    })

    it('accepts what a race is for, and refuses a role outside the list', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('races')
          .doc('race-build-up')
          .set(validRacePayload(userId, { role: 'test', servesRaceId: 'race-anchor' })),
      )
      await assertFails(
        db
          .collection('races')
          .doc('race-bad-role')
          .set(validRacePayload(userId, { role: 'pacer' })),
      )
    })

    it('accepts the optional catalog pointer and official url', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('races')
          .doc('race-catalog')
          .set(
            validRacePayload(userId, {
              catalogRaceId: 'berlin-marathon',
              officialUrl: 'https://example.test/berlin',
              locationLat: 52.5,
              locationLng: 13.4,
            }),
          ),
      )
    })

    it('rejects a race with no name', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.collection('races').doc('race-empty').set(validRacePayload(userId, { name: '' })),
      )
    })

    it('rejects a race written for another user', async () => {
      const db = testEnv.authenticatedContext('user-bob').firestore()

      await assertFails(
        db.collection('races').doc('race-foreign').set(validRacePayload('user-alice')),
      )
    })

    it('denies other users from reading a race', async () => {
      await seedDocument('races/race-1', validRacePayload('user-alice'))
      const db = testEnv.authenticatedContext('user-bob').firestore()

      await assertFails(db.collection('races').doc('race-1').get())
    })

    it('denies a pending account', async () => {
      await seedDocument('users/user-pending', { accountStatus: 'pending' })
      const db = testEnv.authenticatedContext('user-pending').firestore()

      await assertFails(
        db.collection('races').doc('race-pending').set(validRacePayload('user-pending')),
      )
    })
  })

  describe('shares', () => {
    it('allows the owner to read a share document', async () => {
      await seedDocument('shares/share-1', validSharePayload())
      const db = testEnv.authenticatedContext('user-alice').firestore()
      await assertSucceeds(db.collection('shares').doc('share-1').get())
    })

    it('allows the grantee to read an active share', async () => {
      await seedDocument('shares/share-1', validSharePayload())
      const db = testEnv.authenticatedContext('user-bob', { email: 'bob@example.com' }).firestore()
      await assertSucceeds(db.collection('shares').doc('share-1').get())
    })

    it('allows a pending invitee to read when granteeEmail matches auth email', async () => {
      const { granteeId: _granteeId, ...pendingShare } = validSharePayload({
        status: 'pending',
      })
      await seedDocument('shares/share-1', pendingShare)
      const db = testEnv.authenticatedContext('user-bob', { email: 'bob@example.com' }).firestore()
      await assertSucceeds(db.collection('shares').doc('share-1').get())
    })

    it('denies unrelated users from reading shares', async () => {
      await seedDocument('shares/share-1', validSharePayload())
      const db = testEnv.authenticatedContext('user-carol', { email: 'carol@example.com' }).firestore()
      await assertFails(db.collection('shares').doc('share-1').get())
    })

    it('denies client create, update, and delete on shares', async () => {
      const db = testEnv.authenticatedContext('user-alice').firestore()
      await assertFails(db.collection('shares').doc('share-1').set(validSharePayload()))
      await seedDocument('shares/share-1', validSharePayload())
      await assertFails(db.collection('shares').doc('share-1').update({ status: 'revoked' }))
      await assertFails(db.collection('shares').doc('share-1').delete())
    })
  })

  // Cada página da app lê estas coleções com uma query por userId. Só as
  // regras de `shares` tinham cobertura de `list`; as restantes eram testadas
  // apenas com `.doc().get()`, que percorre um caminho diferente das regras.
  describe('list queries the app actually issues', () => {
    const owner = 'user-alice'
    const stranger = 'user-bob'

    const COLLECTIONS: Array<{
      name: string
      payload: (userId: string) => Record<string, unknown>
    }> = [
      { name: 'events', payload: validEventPayload },
      { name: 'goals', payload: validGoalPayload },
      { name: 'performanceGoals', payload: validPerformanceGoalPayload },
      { name: 'bucketListItems', payload: validBucketListPayload },
    ]

    for (const { name, payload } of COLLECTIONS) {
      describe(name, () => {
        it('allows the owner to list their own documents', async () => {
          await seedDocument(`${name}/doc-1`, payload(owner))
          const db = testEnv.authenticatedContext(owner).firestore()

          await assertSucceeds(db.collection(name).where('userId', '==', owner).get())
        })

        it('allows the same query when the collection is empty', async () => {
          const db = testEnv.authenticatedContext(owner).firestore()

          await assertSucceeds(db.collection(name).where('userId', '==', owner).get())
        })

        it('denies an unfiltered listing', async () => {
          await seedDocument(`${name}/doc-1`, payload(owner))
          const db = testEnv.authenticatedContext(owner).firestore()

          await assertFails(db.collection(name).get())
        })

        it('denies listing another user documents', async () => {
          await seedDocument(`${name}/doc-1`, payload(owner))
          const db = testEnv.authenticatedContext(stranger).firestore()

          await assertFails(db.collection(name).where('userId', '==', owner).get())
        })

        it('denies an anonymous listing', async () => {
          const db = testEnv.unauthenticatedContext().firestore()

          await assertFails(db.collection(name).where('userId', '==', owner).get())
        })
      })
    }
  })

  describe('raceCatalogHarvest', () => {
    it('lets a signed-in reader see how stale the catalog is', async () => {
      await seedDocument('raceCatalogHarvest/status', { harvested: 92, written: 90 })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc('raceCatalogHarvest/status').get(),
      )
    })

    it('is not writable from a browser, admin included', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })

      await assertFails(
        testEnv.authenticatedContext('user-admin').firestore()
          .doc('raceCatalogHarvest/status').set({ harvested: 0 }),
      )
    })
  })

  describe('raceCatalog', () => {
    const race = { id: 'berlin-marathon', name: 'Berlin Marathon', country: 'DE', city: 'Berlin' }

    it('accepts the pointer at the race a copy turned out to be', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()

      await assertSucceeds(
        db
          .collection('raceCatalog')
          .doc('de-berlin-bmw-berlin-marathon')
          .set({ ...race, duplicateOfCatalogRaceId: 'berlin-marathon' }),
      )
      await assertFails(
        db
          .collection('raceCatalog')
          .doc('de-berlin-bad-pointer')
          .set({ ...race, duplicateOfCatalogRaceId: 42 }),
      )
    })

    it('takes one of the three reasons an entry is out, and nothing else', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()

      for (const reason of ['over', 'other_sport', 'not_a_race', 'parkrun']) {
        await assertSucceeds(
          db.collection('raceCatalog').doc(`de-berlin-out-${reason}`).set({
            ...race,
            retired: true,
            retiredReason: reason,
          }),
        )
      }
      // A free string would make the count per source meaningless.
      await assertFails(
        db
          .collection('raceCatalog')
          .doc('de-berlin-out-other')
          .set({ ...race, retired: true, retiredReason: 'nao gosto' }),
      )
    })

    it('takes the undo of a sweep: the reason goes away, it does not turn null', async () => {
      // A null is a value the field holds, and the rule asks for one of the
      // four words. Written as null, every undo of a retire sweep was refused.
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()
      const entry = db.collection('raceCatalog').doc('de-berlin-swept')

      await assertSucceeds(entry.set({ ...race, retired: true, retiredReason: 'over' }))
      await assertFails(entry.set({ retired: false, retiredReason: null }, { merge: true }))
      await assertSucceeds(
        entry.set(
          { retired: false, retiredReason: firebase.firestore.FieldValue.delete() },
          { merge: true },
        ),
      )
    })

    it('takes a race put off until later, as a day', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()
      const entry = db.collection('raceCatalog').doc('de-berlin-not-yet-announced')

      await assertSucceeds(entry.set({ ...race, reviewDueDate: '2026-12-01' }))
      // A timestamp would sort before every day in the queue's range, so the
      // entry would come back on the next visit and never leave.
      await assertFails(entry.set({ ...race, reviewDueDate: Timestamp.now() }))
    })

    it('takes an operator saying a name that reads as a walk is a race', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()

      await assertSucceeds(
        db.collection('raceCatalog').doc('de-freiburg-charity-walk-run').set({
          ...race,
          notAnotherSport: true,
        }),
      )
      await assertFails(
        db
          .collection('raceCatalog')
          .doc('de-freiburg-charity-walk-run')
          .set({ ...race, notAnotherSport: 'sim' }),
      )
    })

    it('takes an operator saying two entries are different races', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      const db = testEnv.authenticatedContext('user-admin').firestore()

      await assertSucceeds(
        db
          .collection('raceCatalog')
          .doc('de-berlin-r5k-tour-finale')
          .set({ ...race, notDuplicateOf: ['de-berlin-generali-5k'] }),
      )
      // The app writes it as an arrayUnion, and rules see the value the
      // transform produces rather than the transform.
      await assertSucceeds(
        db
          .collection('raceCatalog')
          .doc('de-berlin-r5k-tour-finale')
          .set({ notDuplicateOf: firebase.firestore.FieldValue.arrayUnion('de-berlin-another-5k') }, { merge: true }),
      )
      await assertFails(
        db
          .collection('raceCatalog')
          .doc('de-berlin-bad-list')
          .set({ ...race, notDuplicateOf: 'de-berlin-generali-5k' }),
      )
    })

    it('lets any signed-in account read it, pending included', async () => {
      await seedDocument('raceCatalog/berlin-marathon', race)
      await seedDocument('users/user-pending', { accountStatus: 'pending' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc('raceCatalog/berlin-marathon').get(),
      )
      // A pending account cannot see its own races yet, and can still see the
      // catalog: it is the same public list on every instance.
      await assertSucceeds(
        testEnv.authenticatedContext('user-pending').firestore()
          .doc('raceCatalog/berlin-marathon').get(),
      )
    })

    it('denies a signed-out reader', async () => {
      await seedDocument('raceCatalog/berlin-marathon', race)
      await assertFails(
        testEnv.unauthenticatedContext().firestore()
          .doc('raceCatalog/berlin-marathon').get(),
      )
    })

    it('lets an admin write and refuses everyone else', async () => {
      await seedDocument('users/user-admin', { name: 'Operator', admin: true })
      await seedDocument('users/user-alice', { name: 'Alice' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-admin').firestore()
          .doc('raceCatalog/berlin-marathon').set(race),
      )
      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc('raceCatalog/london-marathon').set({ ...race, id: 'london-marathon' }),
      )
    })

    it('refuses an entry with no name, even from an admin', async () => {
      await seedDocument('users/user-admin', { name: 'Operator', admin: true })

      await assertFails(
        testEnv.authenticatedContext('user-admin').firestore()
          .doc('raceCatalog/nameless').set({ ...race, name: '' }),
      )
    })

    it('never deletes, so nothing points at a hole', async () => {
      await seedDocument('users/user-admin', { name: 'Operator', admin: true })
      await seedDocument('raceCatalog/berlin-marathon', race)

      await assertFails(
        testEnv.authenticatedContext('user-admin').firestore()
          .doc('raceCatalog/berlin-marathon').delete(),
      )
    })
  })

  describe('raceCatalogProposals', () => {
    const proposal = {
      name: 'Teltowkanal Halbmarathon',
      city: 'Teltow',
      country: 'DE',
      raceDate: '2026-05-10',
      disciplines: ['km_21_1'],
      proposedAt: '2026-09-09',
    }

    it('takes a proposal from an approved runner', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore()
          .collection('raceCatalogProposals').add({ ...proposal, uid: 'user-alice' }),
      )
    })

    it('refuses one filed under somebody else', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore()
          .collection('raceCatalogProposals').add({ ...proposal, uid: 'user-bob' }),
      )
    })

    it('refuses a runner claiming their own proposal was applied', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      // The job's answer, and a runner who could write it could point their
      // race at any entry, or mark a proposal as refused.
      await assertFails(
        db.collection('raceCatalogProposals')
          .add({ ...proposal, uid: 'user-alice', catalogRaceId: 'de-berlin-berlin-marathon' }),
      )
      await assertFails(
        db.collection('raceCatalogProposals')
          .add({ ...proposal, uid: 'user-alice', refusedReason: 'not_enough' }),
      )
    })

    it('refuses a proposal missing what the catalog needs', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()
      const uid = 'user-alice'

      await assertFails(db.collection('raceCatalogProposals').add({ ...proposal, uid, name: '' }))
      await assertFails(db.collection('raceCatalogProposals').add({ ...proposal, uid, city: '' }))
      // The catalog stores XX for a missing country and dedup compares it first.
      await assertFails(
        db.collection('raceCatalogProposals').add({ ...proposal, uid, country: 'Alemanha' }),
      )
      await assertFails(
        db.collection('raceCatalogProposals').add({ ...proposal, uid, raceDate: '2026-05' }),
      )
    })

    it('takes the race and the results page the job needs to link back', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      await assertSucceeds(
        db.collection('raceCatalogProposals').add({
          ...proposal,
          uid: 'user-alice',
          raceId: 'race-1',
          resultsUrl: 'https://my.raceresult.com/301234/results',
        }),
      )
      // And nothing that is not a link to open.
      await assertFails(
        db.collection('raceCatalogProposals')
          .add({ ...proposal, uid: 'user-alice', resultsUrl: 'resultados.pdf' }),
      )
    })

    it('never lets a browser edit or delete one, its own included', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      await seedDocument('raceCatalogProposals/p1', { ...proposal, uid: 'user-alice' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      await assertFails(db.doc('raceCatalogProposals/p1').set({ ...proposal, uid: 'user-alice', name: 'Other' }))
      await assertFails(db.doc('raceCatalogProposals/p1').delete())
    })

    it('lets a runner read their own and the admin read them all', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      await seedDocument('raceCatalogProposals/p1', { ...proposal, uid: 'user-alice' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore().doc('raceCatalogProposals/p1').get(),
      )
      await assertFails(
        testEnv.authenticatedContext('user-bob').firestore().doc('raceCatalogProposals/p1').get(),
      )
      await assertSucceeds(
        testEnv.authenticatedContext('user-admin').firestore()
          .collection('raceCatalogProposals').get(),
      )
    })
  })

  describe('raceCatalogEditionReports', () => {
    const raceId = 'pt-lisboa-maratona-de-lisboa'
    const path = (uid: string, year = 2026) =>
      `raceCatalogEditionReports/${raceId}__${year}__${uid}`
    const report = { catalogRaceId: raceId, year: 2026, raceDate: '2026-10-11', reportedAt: '2026-10-12' }

    it('takes an approved runner s report about a day they ran', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc(path('user-alice')).set({ ...report, uid: 'user-alice' }),
      )
    })

    it('takes one report per year from the same runner', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      await assertSucceeds(db.doc(path('user-alice', 2026)).set({ ...report, uid: 'user-alice' }))
      await assertSucceeds(
        db.doc(path('user-alice', 2027))
          .set({ ...report, uid: 'user-alice', year: 2027, raceDate: '2027-10-10' }),
      )
    })

    it('refuses a report filed under somebody else or at another id', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      await assertFails(db.doc(path('user-bob')).set({ ...report, uid: 'user-bob' }))
      // The id has to be the race, the year and the writer, so one runner
      // cannot spread many answers about one edition over many documents.
      await assertFails(
        db.doc('raceCatalogEditionReports/anything').set({ ...report, uid: 'user-alice' }),
      )
      await assertFails(
        db.doc(path('user-alice', 2027)).set({ ...report, uid: 'user-alice' }),
      )
    })

    it('takes a fee with no day yet, because registering comes first', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore().doc(path('user-alice')).set({
          catalogRaceId: raceId,
          year: 2026,
          uid: 'user-alice',
          fee: 45,
          feeCurrency: 'EUR',
          reportedAt: '2026-01-20',
        }),
      )
    })

    it('takes a results page for the edition, with or without a day', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore().doc(path('user-alice')).set({
          catalogRaceId: raceId,
          year: 2026,
          uid: 'user-alice',
          resultsUrl: 'https://my.raceresult.com/301234/results',
          reportedAt: '2026-10-12',
        }),
      )
    })

    it('refuses a results page that is not a link to open', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()
      const base = { catalogRaceId: raceId, year: 2026, uid: 'user-alice', reportedAt: '2026-10-12' }

      await assertFails(db.doc(path('user-alice')).set({ ...base, resultsUrl: 'resultados.pdf' }))
      await assertFails(
        db.doc(path('user-alice')).set({ ...base, resultsUrl: 'javascript:alert(1)' }),
      )
    })

    it('refuses a report that says nothing at all', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore().doc(path('user-alice')).set({
          catalogRaceId: raceId,
          year: 2026,
          uid: 'user-alice',
          reportedAt: '2026-01-20',
        }),
      )
    })

    it('refuses a fee without a currency, and one that is not money', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()
      const base = { catalogRaceId: raceId, year: 2026, uid: 'user-alice', reportedAt: '2026-01-20' }

      await assertFails(db.doc(path('user-alice')).set({ ...base, fee: 45 }))
      await assertFails(
        db.doc(path('user-alice')).set({ ...base, fee: 45, feeCurrency: 'EUROS' }),
      )
      await assertFails(
        db.doc(path('user-alice')).set({ ...base, fee: 0, feeCurrency: 'EUR' }),
      )
      await assertFails(
        db.doc(path('user-alice')).set({ ...base, fee: '45', feeCurrency: 'EUR' }),
      )
    })

    it('refuses a day that is not a day, and a year that is not one', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      await assertFails(
        db.doc(path('user-alice')).set({ ...report, uid: 'user-alice', raceDate: '2026-10' }),
      )
      await assertFails(
        db.doc(`raceCatalogEditionReports/${raceId}__1980__user-alice`)
          .set({ ...report, uid: 'user-alice', year: 1980 }),
      )
    })

    it('refuses a pending account and a signed-out one', async () => {
      await seedDocument('users/user-pending', { accountStatus: 'pending' })

      await assertFails(
        testEnv.authenticatedContext('user-pending').firestore()
          .doc(path('user-pending')).set({ ...report, uid: 'user-pending' }),
      )
      await assertFails(
        testEnv.unauthenticatedContext().firestore()
          .doc(path('nobody')).set({ ...report, uid: 'nobody' }),
      )
    })

    it('lets a runner read their own reports and nobody else s', async () => {
      await seedDocument(path('user-alice'), { ...report, uid: 'user-alice' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore().doc(path('user-alice')).get(),
      )
      await assertFails(
        testEnv.authenticatedContext('user-bob').firestore().doc(path('user-alice')).get(),
      )
    })

    it('never deletes a report', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      await seedDocument(path('user-alice'), { ...report, uid: 'user-alice' })

      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore().doc(path('user-alice')).delete(),
      )
    })
  })

  describe('raceCatalogDuplicateVotes', () => {
    const pair = { aId: 'de-berlin-generali-5k', bId: 'de-berlin-r5k-tour-finale' }
    const voteId = (uid: string) => `raceCatalogDuplicateVotes/${pair.aId}__${pair.bId}__${uid}`
    const vote = { ...pair, same: true, votedAt: '2026-09-09T10:00:00.000Z' }

    it('takes an approved runner s answer about a pair', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc(voteId('user-alice')).set({ ...vote, uid: 'user-alice' }),
      )
    })

    it('refuses a vote filed under somebody else', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()

      // The uid in the document has to be the writer.
      await assertFails(db.doc(voteId('user-bob')).set({ ...vote, uid: 'user-bob' }))
      // And the document id has to be the pair plus that uid, so one runner
      // cannot spread many answers to one question over many documents.
      await assertFails(
        db.doc('raceCatalogDuplicateVotes/anything-else').set({ ...vote, uid: 'user-alice' }),
      )
    })

    it('refuses a pair written the other way round', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })

      // Sorted ids are what make a pair one document rather than two.
      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc(`raceCatalogDuplicateVotes/${pair.bId}__${pair.aId}__user-alice`)
          .set({ aId: pair.bId, bId: pair.aId, uid: 'user-alice', same: true, votedAt: vote.votedAt }),
      )
    })

    it('refuses a pending account and a signed-out one', async () => {
      await seedDocument('users/user-pending', { accountStatus: 'pending' })

      await assertFails(
        testEnv.authenticatedContext('user-pending').firestore()
          .doc(voteId('user-pending')).set({ ...vote, uid: 'user-pending' }),
      )
      await assertFails(
        testEnv.unauthenticatedContext().firestore()
          .doc(voteId('nobody')).set({ ...vote, uid: 'nobody' }),
      )
    })

    it('lets a runner read their own answers and nobody else s', async () => {
      await seedDocument(voteId('user-alice'), { ...vote, uid: 'user-alice' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-alice').firestore().doc(voteId('user-alice')).get(),
      )
      await assertFails(
        testEnv.authenticatedContext('user-bob').firestore().doc(voteId('user-alice')).get(),
      )
    })

    it('lets the admin read every answer, which is what sorts the queue', async () => {
      await seedDocument('users/user-admin', { accountStatus: 'approved', admin: true })
      await seedDocument(voteId('user-alice'), { ...vote, uid: 'user-alice' })

      await assertSucceeds(
        testEnv.authenticatedContext('user-admin').firestore()
          .collection('raceCatalogDuplicateVotes').get(),
      )
    })

    it('never deletes a vote', async () => {
      await seedDocument('users/user-alice', { accountStatus: 'approved' })
      await seedDocument(voteId('user-alice'), { ...vote, uid: 'user-alice' })

      await assertFails(
        testEnv.authenticatedContext('user-alice').firestore()
          .doc(voteId('user-alice')).delete(),
      )
    })
  })

  describe('parkrunCatalog', () => {
    const catalogPayload = {
      syncedAt: '2026-08-29',
      eventCount: 1,
      events: [{ id: 1, slug: 'bushy', longName: 'Bushy Park parkrun' }],
    }

    it('allows any signed-in user to read the catalog', async () => {
      await seedDocument('parkrunCatalog/global', catalogPayload)
      const db = testEnv.authenticatedContext('user-alice').firestore()
      await assertSucceeds(db.collection('parkrunCatalog').doc('global').get())
    })

    it('allows a pending user to read the catalog, so the picker still works', async () => {
      await seedDocument('users/user-pending', { name: 'Pending', accountStatus: 'pending' })
      await seedDocument('parkrunCatalog/global', catalogPayload)
      const db = testEnv.authenticatedContext('user-pending').firestore()
      await assertSucceeds(db.collection('parkrunCatalog').doc('global').get())
    })

    it('denies anonymous reads', async () => {
      await seedDocument('parkrunCatalog/global', catalogPayload)
      const db = testEnv.unauthenticatedContext().firestore()
      await assertFails(db.collection('parkrunCatalog').doc('global').get())
    })

    it('denies every client write, including from an approved user', async () => {
      await seedDocument('users/user-alice', { name: 'Alice', accountStatus: 'approved' })
      const db = testEnv.authenticatedContext('user-alice').firestore()
      await assertFails(db.collection('parkrunCatalog').doc('global').set(catalogPayload))

      await seedDocument('parkrunCatalog/global', catalogPayload)
      await assertFails(db.collection('parkrunCatalog').doc('global').update({ eventCount: 0 }))
      await assertFails(db.collection('parkrunCatalog').doc('global').delete())
    })
  })

  describe('reminderDispatches', () => {
    it('allows users to read their own reminder dispatch documents', async () => {
      const userId = 'user-alice'
      await seedDocument(`users/${userId}/reminderDispatches/rem-1`, {
        sentAt: Timestamp.fromDate(new Date('2026-06-01T08:00:00Z')),
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(db.doc(`users/${userId}/reminderDispatches/rem-1`).get())
    })

    it('denies client writes to reminder dispatch documents', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.doc(`users/${userId}/reminderDispatches/rem-1`).set({
          sentAt: Timestamp.fromDate(new Date('2026-06-01T08:00:00Z')),
        }),
      )
    })

    it('denies other users from reading reminder dispatch documents', async () => {
      const userId = 'user-alice'
      await seedDocument(`users/${userId}/reminderDispatches/rem-1`, {
        sentAt: Timestamp.fromDate(new Date('2026-06-01T08:00:00Z')),
      })

      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.doc(`users/${userId}/reminderDispatches/rem-1`).get())
    })
  })

  describe('event media', () => {
    it('allows create when storagePath and downloadUrl match the Firebase Storage prefix', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, eventId, mediaId),
        ),
      )
    })

    it('rejects create when downloadUrl points outside Firebase Storage', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, eventId, mediaId, {
            downloadUrl: 'https://evil.example/photo.jpg',
          }),
        ),
      )
    })

    it('rejects create when storagePath does not match user, event, and media id', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, eventId, mediaId, {
            storagePath: mediaStoragePath('other-user', eventId, mediaId),
            downloadUrl: mediaDownloadUrl('other-user', eventId, mediaId),
          }),
        ),
      )
    })

    it('rejects create when storagePath uses a different event id', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, 'event-other', mediaId),
        ),
      )
    })

    it('rejects create when storagePath media id does not match document id', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, eventId, 'media-other'),
        ),
      )
    })

    it('rejects create for an event owned by another user', async () => {
      const ownerId = 'user-alice'
      const attackerId = 'user-bob'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(ownerId, eventId)

      const db = testEnv.authenticatedContext(attackerId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(attackerId, eventId, mediaId),
        ),
      )
    })

    it('accepts firebasestorage.app download URLs', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      const encoded = `users%2F${userId}%2Fevents%2F${eventId}%2Fmedia%2F${mediaId}.jpg`
      const downloadUrl = `https://demo-test.firebasestorage.app/o/${encoded}?alt=media&token=test-token`

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).set(
          validMediaPayload(userId, eventId, mediaId, { downloadUrl }),
        ),
      )
    })

    it('denies media updates', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      const mediaId = 'media-1'
      await seedEvent(userId, eventId)

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context
          .firestore()
          .collection('events')
          .doc(eventId)
          .collection('media')
          .doc(mediaId)
          .set(validMediaPayload(userId, eventId, mediaId))
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('media').doc(mediaId).update({
          sizeBytes: 2048,
        }),
      )
    })
  })

  describe('event track', () => {
    const trackId = 'current'

    it('allows create when storagePath and downloadUrl match the owner and event', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId),
        ),
      )
    })

    it('allows replacing the track in place, since there is only ever one', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId),
        ),
      )
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, {
            format: 'tcx',
            storagePath: trackStoragePath(userId, eventId, trackId, 'tcx'),
            downloadUrl: trackDownloadUrl(userId, eventId, trackId, 'tcx'),
            distanceSource: 'device',
          }),
        ),
      )
    })

    it('accepts a FIT track', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, {
            format: 'fit',
            storagePath: trackStoragePath(userId, eventId, trackId, 'fit'),
            downloadUrl: trackDownloadUrl(userId, eventId, trackId, 'fit'),
            fileName: 'race.FIT',
            distanceSource: 'device',
          }),
        ),
      )
    })

    it('rejects a second track document under another id', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc('second').set(
          validTrackPayload(userId, eventId, 'second'),
        ),
      )
    })

    it('rejects create when downloadUrl points outside Firebase Storage', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, {
            downloadUrl: 'https://evil.example/run.gpx',
          }),
        ),
      )
    })

    it('rejects create when storagePath belongs to another user', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, {
            storagePath: trackStoragePath('other-user', eventId, trackId),
            downloadUrl: trackDownloadUrl('other-user', eventId, trackId),
          }),
        ),
      )
    })

    it('rejects a format the parser does not support', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, {
            format: 'kml',
            storagePath: `users/${userId}/events/${eventId}/track/${trackId}.kml`,
          }),
        ),
      )
    })

    it('rejects a file larger than the upload limit', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, { sizeBytes: 20 * 1024 * 1024 + 1 }),
        ),
      )
    })

    it('rejects an unbounded route, which is the only field that can grow without limit', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const route = Array.from({ length: 201 }, () => ({ lat: 52.3, lon: 13 }))
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, { route }),
        ),
      )
    })

    it('rejects an unbounded chart profile', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      const profile = Array.from({ length: 201 }, (_unused, index) => ({
        distanceMeters: index * 100,
        paceSecondsPerKm: 307,
      }))
      const db = testEnv.authenticatedContext(userId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(userId, eventId, trackId, { profile }),
        ),
      )
    })

    it('rejects create for an event owned by another user', async () => {
      const ownerId = 'user-alice'
      const attackerId = 'user-bob'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)

      const db = testEnv.authenticatedContext(attackerId).firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).set(
          validTrackPayload(attackerId, eventId, trackId),
        ),
      )
    })

    it('denies another user from reading the track', async () => {
      const ownerId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(ownerId, eventId)

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context
          .firestore()
          .collection('events')
          .doc(eventId)
          .collection('track')
          .doc(trackId)
          .set(validTrackPayload(ownerId, eventId, trackId))
      })

      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(
        db.collection('events').doc(eventId).collection('track').doc(trackId).get(),
      )
    })

    it('lets the owner delete the track', async () => {
      const userId = 'user-alice'
      const eventId = 'event-1'
      await seedEvent(userId, eventId)

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context
          .firestore()
          .collection('events')
          .doc(eventId)
          .collection('track')
          .doc(trackId)
          .set(validTrackPayload(userId, eventId, trackId))
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(
        db.collection('events').doc(eventId).collection('track').doc(trackId).delete(),
      )
    })
  })

  describe('official results lookup rate limits', () => {
    it('allows users to read their own rate limit document', async () => {
      const userId = 'user-alice'

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context
          .firestore()
          .doc(`users/${userId}/rateLimits/officialResults`)
          .set({ lastLookupAt: new Date() })
      })

      const db = testEnv.authenticatedContext(userId).firestore()
      await assertSucceeds(db.doc(`users/${userId}/rateLimits/officialResults`).get())
    })

    it('denies client writes to rate limit documents', async () => {
      const userId = 'user-alice'
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.doc(`users/${userId}/rateLimits/officialResults`).set({
          lastLookupAt: new Date(),
        }),
      )
    })

    it('denies other users from reading rate limit documents', async () => {
      const userId = 'user-alice'
      await seedDocument(`users/${userId}/rateLimits/officialResults`, {
        lastLookupAt: Timestamp.fromDate(new Date('2026-06-01T08:00:00Z')),
      })

      const db = testEnv.authenticatedContext('user-bob').firestore()
      await assertFails(db.doc(`users/${userId}/rateLimits/officialResults`).get())
    })
  })

  describe('backup restore', () => {
    const userId = 'user-alice'

    async function seedApproved(): Promise<void> {
      await seedDocument(`users/${userId}`, { name: 'Alice', accountStatus: 'approved' })
    }

    it('allows restoring every collection at explicit document ids', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(db.collection('goals').doc('goal-1').set(validGoalPayload(userId)))
      await assertSucceeds(
        db.collection('performanceGoals').doc('pg-1').set(validPerformanceGoalPayload(userId)),
      )
      await assertSucceeds(
        db.collection('bucketListItems').doc('bucket-1').set(validBucketListPayload(userId)),
      )
    })

    it('accepts a raceId and rejects one that is not a string', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-linked')
          .set(validEventPayload(userId, { raceId: 'race-1' })),
      )
      await assertSucceeds(
        db
          .collection('events')
          .doc('event-unlinked')
          .set(validEventPayload(userId, { raceId: null })),
      )
      await assertFails(
        db
          .collection('events')
          .doc('event-bad-race')
          .set(validEventPayload(userId, { raceId: 42 })),
      )
    })

    it('accepts a discipline beyond the original four', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-ultra')
          .set(validEventPayload(userId, { eventType: 'km_100', realDistance: 100 })),
      )
    })

    it('still rejects a discipline that is not in the catalogue', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db
          .collection('events')
          .doc('event-backyard')
          .set(validEventPayload(userId, { eventType: 'backyard' })),
      )
    })

    it('allows restoring an event that kept its legacy portuguese encodings', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-legacy')
          .set(validEventPayload(userId, { status: 'Concluído', eventType: '21.1Km' })),
      )
    })

    it('allows restoring an event with its original createdAt and updatedAt', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-1')
          .set(
            validEventPayload(userId, {
              createdAt: Timestamp.fromDate(new Date('2024-01-15T10:00:00Z')),
              updatedAt: Timestamp.fromDate(new Date('2024-02-20T11:30:00Z')),
            }),
          ),
      )
    })

    it('allows restoring media metadata verbatim at preserved ids', async () => {
      await seedApproved()
      await seedEvent(userId, 'event-1')
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db
          .collection('events')
          .doc('event-1')
          .collection('media')
          .doc('media-1')
          .set(validMediaPayload(userId, 'event-1', 'media-1')),
      )
    })

    it('denies re-restoring a media document that already exists', async () => {
      await seedApproved()
      await seedEvent(userId, 'event-1')
      await seedDocument(
        'events/event-1/media/media-1',
        validMediaPayload(userId, 'event-1', 'media-1'),
      )
      const db = testEnv.authenticatedContext(userId).firestore()

      // media is `allow update: if false`, so a merge-mode restore must pre-read
      // existing ids and skip them rather than overwriting.
      await assertFails(
        db
          .collection('events')
          .doc('event-1')
          .collection('media')
          .doc('media-1')
          .set(validMediaPayload(userId, 'event-1', 'media-1')),
      )
    })

    it('allows a 500 document batch of explicit-id event creates', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      // Each create costs one get(users/{uid}) for isApprovedUser(). Repeated
      // access calls to the *same* document are counted once, so the batched
      // write stays inside the 20 access call budget at any chunk size.
      const batch = db.batch()
      for (let index = 0; index < 500; index += 1) {
        batch.set(db.collection('events').doc(`event-${index}`), validEventPayload(userId))
      }

      await assertSucceeds(batch.commit())
    })

    it('allows a media batch spanning 19 distinct events but denies 20', async () => {
      await seedApproved()
      for (let index = 0; index < 20; index += 1) {
        await seedEvent(userId, `event-${index}`)
      }
      const db = testEnv.authenticatedContext(userId).firestore()

      function mediaBatch(distinctEvents: number, mediaSuffix: string) {
        const batch = db.batch()
        for (let index = 0; index < distinctEvents; index += 1) {
          const eventId = `event-${index}`
          const mediaId = `media-${mediaSuffix}-${index}`
          batch.set(
            db.collection('events').doc(eventId).collection('media').doc(mediaId),
            validMediaPayload(userId, eventId, mediaId),
          )
        }
        return batch
      }

      // validEventMediaWrite costs get(users/{uid}) plus get(events/{eventId}),
      // and each distinct event is a distinct access call: 1 + 19 = 20 is the
      // ceiling, 1 + 20 exceeds it and rejects the whole batch. This is why
      // media writes are grouped by parent event and chunked.
      await assertSucceeds(mediaBatch(19, 'ok').commit())
      await assertFails(mediaBatch(20, 'over').commit())
    })

    it('allows many media documents in one batch when they share a parent event', async () => {
      await seedApproved()
      await seedEvent(userId, 'event-1')
      const db = testEnv.authenticatedContext(userId).firestore()

      const batch = db.batch()
      for (let index = 0; index < 100; index += 1) {
        const mediaId = `media-${index}`
        batch.set(
          db.collection('events').doc('event-1').collection('media').doc(mediaId),
          validMediaPayload(userId, 'event-1', mediaId),
        )
      }

      await assertSucceeds(batch.commit())
    })

    it('denies a restored profile that carries the server owned approval fields', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertFails(
        db.doc(`users/${userId}`).set(
          { appLanguage: 'pt', accountStatus: 'approved', approvedAt: Timestamp.now() },
          { merge: true },
        ),
      )
    })

    it('allows a profile restore that only carries client owned fields', async () => {
      await seedApproved()
      const db = testEnv.authenticatedContext(userId).firestore()

      await assertSucceeds(
        db.doc(`users/${userId}`).set(
          {
            appLanguage: 'pt',
            notificationsEnabled: true,
            reminderDaysBefore: 3,
            reminderTime: '08:00',
            resultFirstName: 'Zé',
            resultLastName: 'Ninguém',
          },
          { merge: true },
        ),
      )
    })

    it('allows a profile restore on an account the server already approved', async () => {
      await seedDocument(`users/${userId}`, {
        name: 'Alice',
        email: 'alice@example.com',
        accountStatus: 'approved',
        approvedAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
        approvedBy: 'admin@example.com',
      })
      const db = testEnv.authenticatedContext(userId).firestore()

      // The exact payload sanitizeProfileForRestore() produces: approval fields
      // and fcmTokens stripped, everything else restored verbatim.
      await assertSucceeds(
        db.doc(`users/${userId}`).set(
          {
            name: 'Zé Ninguém',
            email: 'ze@example.test',
            appLanguage: 'pt',
            notificationsEnabled: true,
            reminderDaysBefore: 3,
            reminderTime: '08:30',
            resultFirstName: 'Zé',
            resultNameAliases: ['Ze Ninguem'],
            createdAt: Timestamp.fromDate(new Date('2025-10-01T10:00:00Z')),
            updatedAt: Timestamp.fromDate(new Date('2026-08-01T10:00:00Z')),
          },
          { merge: true },
        ),
      )
    })

    it('allows exporting shares by ownerId and by granteeId but not unfiltered', async () => {
      await seedDocument(
        'shares/share-revoked',
        validSharePayload({ ownerId: userId, status: 'revoked' }),
      )
      const db = testEnv.authenticatedContext(userId).firestore()

      // The backup reads shares directly rather than through the listShares
      // callable, which filters out revoked and declined invites.
      await assertSucceeds(db.collection('shares').where('ownerId', '==', userId).get())
      await assertSucceeds(db.collection('shares').where('granteeId', '==', userId).get())
      await assertFails(db.collection('shares').get())
    })
  })
})
