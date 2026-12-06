'use client'

import React, { useEffect, useState } from 'react'
import { WifiOff, Wifi, RefreshCw, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getPendingSync } from '@/lib/offline-db'

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingCount, setPendingCount] = useState(0)
  const [isSyncing, setIsSyncing] = useState(false)
  const [justSynced, setJustSynced] = useState(false)

  useEffect(() => {
    setIsOnline(navigator.onLine)

    const handleOnline = async () => {
      setIsOnline(true)
      await checkPending()
      await triggerSync()
    }
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    checkPending()

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const checkPending = async () => {
    try {
      const pending = await getPendingSync()
      setPendingCount(pending.length)
    } catch {
      setPendingCount(0)
    }
  }

  const triggerSync = async () => {
    if (pendingCount === 0) return
    setIsSyncing(true)
    // In production, this would process the sync queue
    await new Promise((r) => setTimeout(r, 1500))
    setPendingCount(0)
    setIsSyncing(false)
    setJustSynced(true)
    setTimeout(() => setJustSynced(false), 3000)
  }

  if (isOnline && pendingCount === 0 && !justSynced) return null

  return (
    <div
      className={cn(
        'fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium shadow-lg transition-all',
        !isOnline
          ? 'bg-amber-50 border-amber-200 text-amber-800'
          : justSynced
          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
          : 'bg-blue-50 border-blue-200 text-blue-800'
      )}
    >
      {!isOnline ? (
        <>
          <WifiOff className="h-3.5 w-3.5" />
          <span>Offline{pendingCount > 0 ? ` · ${pendingCount} pending` : ''}</span>
        </>
      ) : justSynced ? (
        <>
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>All changes synced</span>
        </>
      ) : isSyncing ? (
        <>
          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          <span>Syncing…</span>
        </>
      ) : (
        <>
          <Wifi className="h-3.5 w-3.5" />
          <span>{pendingCount} pending sync</span>
          <button
            onClick={triggerSync}
            className="ml-1 underline hover:no-underline"
          >
            Sync now
          </button>
        </>
      )}
    </div>
  )
}
