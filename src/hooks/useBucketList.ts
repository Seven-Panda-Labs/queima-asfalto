import { useCallback, useEffect, useState } from 'react'
import { onSnapshot } from 'firebase/firestore'
import { useAuth } from '../contexts/AuthContext'
import i18n from '../i18n'
import type { BucketListItem, BucketListItemCreate } from '../types/BucketListItem'
import {
  bucketListCollectionQuery,
  createBucketListItem,
  deleteBucketListItem,
  docToBucketListItem,
  updateBucketListItem,
} from '../services/bucketList'
import { reportLoadError } from '../utils/loadError'

export function useBucketList() {
  const { user } = useAuth()
  const [items, setItems] = useState<BucketListItem[]>([])
  const [loading, setLoading] = useState(Boolean(user))
  const [error, setError] = useState<string | null>(null)

  const [watching, setWatching] = useState(user?.uid)
  if (watching !== user?.uid) {
    setWatching(user?.uid)
    setItems([])
    setLoading(Boolean(user))
    setError(null)
  }

  useEffect(() => {
    if (!user) return

    const unsubscribe = onSnapshot(
      bucketListCollectionQuery(user.uid),
      (snapshot) => {
        const nextItems = snapshot.docs.map((document) =>
          docToBucketListItem(document.id, document.data()),
        )
        setItems(nextItems)
        setLoading(false)
      },
      (snapshotError) => {
        setError(reportLoadError(snapshotError, 'errors.bucketListLoadError', 'useBucketList'))
        setLoading(false)
      },
    )

    return unsubscribe
  }, [user])

  const addItem = useCallback(
    async (data: BucketListItemCreate) => {
      if (!user) throw new Error(i18n.t('errors.notAuthenticated'))
      return createBucketListItem(user.uid, data)
    },
    [user],
  )

  const editItem = useCallback(
    async (itemId: string, data: Parameters<typeof updateBucketListItem>[1]) => {
      await updateBucketListItem(itemId, data)
    },
    [],
  )

  const removeItem = useCallback(async (itemId: string) => {
    await deleteBucketListItem(itemId)
  }, [])

  return {
    items,
    loading,
    error,
    addItem,
    editItem,
    removeItem,
  }
}
