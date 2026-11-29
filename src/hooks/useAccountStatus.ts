import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import {
  canAccessAppData,
  resolveEffectiveAccountStatus,
  type AccountStatus,
} from '../../shared/account/types'
import { isAccountApprovalEnabled } from '../config/accountApproval'
import { db } from '../services/firebase'

type AccountStatusState = {
  loading: boolean
  status: AccountStatus
  canAccessApp: boolean
}

const approvedState: AccountStatusState = {
  loading: false,
  status: 'approved',
  canAccessApp: true,
}

const loadingState: AccountStatusState = {
  loading: true,
  status: 'approved',
  canAccessApp: false,
}

export function useAccountStatus(userId: string | undefined): AccountStatusState {
  const approvalEnabled = isAccountApprovalEnabled()
  const watchedId = approvalEnabled ? userId : undefined
  const [state, setState] = useState(watchedId ? loadingState : approvedState)

  const [watching, setWatching] = useState(watchedId)
  if (watching !== watchedId) {
    setWatching(watchedId)
    setState(watchedId ? loadingState : approvedState)
  }

  useEffect(() => {
    if (!approvalEnabled || !userId) return

    return onSnapshot(
      doc(db, 'users', userId),
      (snapshot) => {
        const status = resolveEffectiveAccountStatus(snapshot.data())
        setState({
          loading: false,
          status,
          canAccessApp: canAccessAppData(status),
        })
      },
      () => {
        setState(loadingState)
      },
    )
  }, [approvalEnabled, userId])

  return state
}
