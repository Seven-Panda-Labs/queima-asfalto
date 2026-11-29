import { useCallback, useEffect, useState } from 'react'
import type { Event } from '../types/Event'
import type { SharePermissions } from '../types/Share'
import { fetchSharedSnapshot } from '../services/shares'
import { getSharedEventsCache, setSharedEventsCache } from '../utils/sharedDataCache'
import { reportLoadError } from '../utils/loadError'

export function useSharedEvents(ownerId: string | null) {
  const [events, setEvents] = useState<Event[]>([])
  const [ownerDisplayName, setOwnerDisplayName] = useState('')
  const [permissions, setPermissions] = useState<SharePermissions | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const applyCache = useCallback((owner: string) => {
    const cached = getSharedEventsCache(owner)
    if (!cached) return false
    setEvents(cached.events)
    setOwnerDisplayName(cached.ownerDisplayName)
    setPermissions(cached.permissions)
    return true
  }, [])

  const load = useCallback((owner: string) => {
    const hasCache = getSharedEventsCache(owner) !== undefined
    return fetchSharedSnapshot(owner, ['events'])
      .then((snapshot) => {
        const entry = {
          events: snapshot.events,
          ownerDisplayName: snapshot.ownerDisplayName,
          permissions: snapshot.permissions,
        }
        setSharedEventsCache(owner, entry)
        setEvents(entry.events)
        setOwnerDisplayName(entry.ownerDisplayName)
        setPermissions(entry.permissions)
      })
      .catch((loadError) => {
        setError(reportLoadError(loadError, 'shares.loadError', 'useSharedEvents'))
        if (!hasCache) setEvents([])
      })
      .finally(() => setLoading(false))
  }, [])

  // Adjusted while rendering, not in the effect, so a cached owner shows at once.
  // Starts at null because the initial state is the no-owner one.
  const [watching, setWatching] = useState<string | null>(null)
  if (watching !== ownerId) {
    setWatching(ownerId)
    if (!ownerId) {
      setEvents([])
      setOwnerDisplayName('')
      setPermissions(null)
      setLoading(false)
    } else {
      if (!applyCache(ownerId)) setLoading(true)
      setError(null)
    }
  }

  useEffect(() => {
    if (ownerId) void load(ownerId)
  }, [ownerId, load])

  const refresh = useCallback(async () => {
    if (!ownerId) return
    if (!applyCache(ownerId)) setLoading(true)
    setError(null)
    await load(ownerId)
  }, [ownerId, applyCache, load])

  return {
    events,
    ownerDisplayName,
    permissions,
    loading,
    error,
    refresh,
  }
}
