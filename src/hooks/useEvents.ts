import { useCallback, useEffect, useMemo, useState } from 'react'
import { onSnapshot } from 'firebase/firestore'
import { useAuth } from '../contexts/AuthContext'
import i18n from '../i18n'
import type { Event, EventCreate, EventFilters } from '../types/Event'
import {
  createEvent,
  deleteEvent,
  docToEvent,
  eventsCollectionQuery,
  updateEvent,
} from '../services/events'
import { useAutoTransitions } from './useAutoTransitions'
import { reportLoadError } from '../utils/loadError'

type UseEventsOptions = EventFilters

export function useEvents(options: UseEventsOptions = {}) {
  const { user } = useAuth()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(Boolean(user))
  const [error, setError] = useState<string | null>(null)

  const [watching, setWatching] = useState(user?.uid)
  if (watching !== user?.uid) {
    setWatching(user?.uid)
    setEvents([])
    setLoading(Boolean(user))
    setError(null)
  }

  const statusFilter = options.status ?? 'all'
  const yearFilter = options.year ?? 'all'

  useEffect(() => {
    if (!user) return

    const unsubscribe = onSnapshot(
      eventsCollectionQuery(user.uid),
      (snapshot) => {
        const nextEvents = snapshot.docs.map((document) =>
          docToEvent(document.id, document.data()),
        )
        setEvents(nextEvents)
        setLoading(false)
      },
      (snapshotError) => {
        setError(reportLoadError(snapshotError, 'errors.eventsLoadError', 'useEvents'))
        setLoading(false)
      },
    )

    return unsubscribe
  }, [user])

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (statusFilter !== 'all' && event.status !== statusFilter) return false
      if (yearFilter !== 'all' && event.date.getFullYear() !== yearFilter) return false
      return true
    })
  }, [events, statusFilter, yearFilter])

  const transitionedEvents = useAutoTransitions(events)

  const addEvent = useCallback(
    async (data: EventCreate) => {
      if (!user) throw new Error(i18n.t('errors.notAuthenticated'))
      return createEvent(user.uid, data)
    },
    [user],
  )

  const editEvent = useCallback(
    async (eventId: string, data: Partial<Omit<Event, 'id' | 'userId' | 'createdAt'>>) => {
      await updateEvent(eventId, data)
    },
    [],
  )

  const removeEvent = useCallback(async (eventId: string) => {
    await deleteEvent(eventId)
  }, [])

  const refetch = useCallback(() => {
    // onSnapshot keeps data fresh; exposed for API compatibility
  }, [])

  return {
    events: filteredEvents,
    allEvents: events,
    loading,
    error,
    refetch,
    addEvent,
    editEvent,
    removeEvent,
    transitionedEvents,
  }
}
