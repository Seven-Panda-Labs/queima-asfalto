import { useCallback, useEffect, useState } from 'react'
import i18n from '../i18n'
import type { BucketListItem, BucketListItemCreate } from '../types/BucketListItem'
import {
  createSharedBucketListItem,
  deleteSharedBucketListItem,
  fetchSharedSnapshot,
  updateSharedBucketListItem,
} from '../services/shares'
import { getSharedBucketListCache, setSharedBucketListCache } from '../utils/sharedDataCache'
import { reportLoadError } from '../utils/loadError'

export function useSharedBucketList(ownerId: string | null) {
  const [items, setItems] = useState<BucketListItem[]>([])
  const [ownerDisplayName, setOwnerDisplayName] = useState('')
  const [canWrite, setCanWrite] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const applyCache = useCallback((owner: string) => {
    const cached = getSharedBucketListCache(owner)
    if (!cached) return false
    setItems(cached.items)
    setOwnerDisplayName(cached.ownerDisplayName)
    setCanWrite(cached.canWrite)
    return true
  }, [])

  const load = useCallback((owner: string) => {
    const hasCache = getSharedBucketListCache(owner) !== undefined
    return fetchSharedSnapshot(owner, ['bucketList'])
      .then((snapshot) => {
        const entry = {
          items: snapshot.bucketList,
          ownerDisplayName: snapshot.ownerDisplayName,
          canWrite: snapshot.permissions.bucketList === 'write',
        }
        setSharedBucketListCache(owner, entry)
        setItems(entry.items)
        setOwnerDisplayName(entry.ownerDisplayName)
        setCanWrite(entry.canWrite)
      })
      .catch((loadError) => {
        setError(reportLoadError(loadError, 'shares.loadError', 'useSharedBucketList'))
        if (!hasCache) setItems([])
      })
      .finally(() => setLoading(false))
  }, [])

  // Adjusted while rendering, not in the effect, so a cached owner shows at once.
  // Starts at null because the initial state is the no-owner one.
  const [watching, setWatching] = useState<string | null>(null)
  if (watching !== ownerId) {
    setWatching(ownerId)
    if (!ownerId) {
      setItems([])
      setOwnerDisplayName('')
      setCanWrite(false)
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

  const addItem = useCallback(
    async (data: BucketListItemCreate) => {
      if (!ownerId) throw new Error(i18n.t('errors.notAuthenticated'))
      await createSharedBucketListItem(ownerId, data)
      await refresh()
    },
    [ownerId, refresh],
  )

  const editItem = useCallback(
    async (itemId: string, data: Partial<BucketListItemCreate>) => {
      if (!ownerId) throw new Error(i18n.t('errors.notAuthenticated'))
      await updateSharedBucketListItem(ownerId, itemId, data)
      await refresh()
    },
    [ownerId, refresh],
  )

  const removeItem = useCallback(
    async (itemId: string) => {
      if (!ownerId) throw new Error(i18n.t('errors.notAuthenticated'))
      await deleteSharedBucketListItem(ownerId, itemId)
      await refresh()
    },
    [ownerId, refresh],
  )

  return {
    items,
    ownerDisplayName,
    canWrite,
    loading,
    error,
    refresh,
    addItem,
    editItem,
    removeItem,
  }
}
