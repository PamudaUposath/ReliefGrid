/**
 * ReliefGrid Offline Storage (IndexedDB)
 * Uses the idb library for a clean Promise-based API.
 *
 * Security note: only draft request data is cached locally.
 * Sensitive auth tokens are NOT stored in IndexedDB.
 * Cache is cleared on logout.
 */

import { openDB, type IDBPDatabase } from 'idb'

export interface OfflineDraft {
  id: string
  type: 'resource_request' | 'donation_offer'
  data: Record<string, unknown>
  created_at: string
  updated_at: string
  idempotency_key: string
}

export interface PendingSync {
  id: string
  type: string
  payload: Record<string, unknown>
  created_at: string
  attempts: number
  last_error?: string
  idempotency_key: string
}

const DB_NAME = 'reliefgrid-offline'
const DB_VERSION = 1

async function getDB(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Store for offline drafts
      if (!db.objectStoreNames.contains('drafts')) {
        const draftsStore = db.createObjectStore('drafts', { keyPath: 'id' })
        draftsStore.createIndex('type', 'type')
        draftsStore.createIndex('updated_at', 'updated_at')
      }

      // Store for pending synchronisation queue
      if (!db.objectStoreNames.contains('pending_sync')) {
        const syncStore = db.createObjectStore('pending_sync', { keyPath: 'id' })
        syncStore.createIndex('type', 'type')
        syncStore.createIndex('created_at', 'created_at')
      }

      // Store for cached public data (resource directory)
      if (!db.objectStoreNames.contains('cache')) {
        const cacheStore = db.createObjectStore('cache', { keyPath: 'key' })
        cacheStore.createIndex('expires_at', 'expires_at')
      }
    },
  })
}

// ---- Drafts ----

export async function saveDraft(draft: OfflineDraft): Promise<void> {
  const db = await getDB()
  await db.put('drafts', draft)
}

export async function getDraft(id: string): Promise<OfflineDraft | undefined> {
  const db = await getDB()
  return db.get('drafts', id)
}

export async function getAllDrafts(): Promise<OfflineDraft[]> {
  const db = await getDB()
  return db.getAll('drafts')
}

export async function deleteDraft(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('drafts', id)
}

// ---- Pending Sync Queue ----

export async function queueSync(item: PendingSync): Promise<void> {
  const db = await getDB()
  await db.put('pending_sync', item)
}

export async function getPendingSync(): Promise<PendingSync[]> {
  const db = await getDB()
  return db.getAll('pending_sync')
}

export async function removeSyncItem(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('pending_sync', id)
}

export async function updateSyncItemAttempt(id: string, error?: string): Promise<void> {
  const db = await getDB()
  const item = await db.get('pending_sync', id)
  if (item) {
    item.attempts = (item.attempts || 0) + 1
    item.last_error = error
    await db.put('pending_sync', item)
  }
}

// ---- Cache ----

export async function cacheData(
  key: string,
  data: unknown,
  ttlSeconds = 3600
): Promise<void> {
  const db = await getDB()
  await db.put('cache', {
    key,
    data,
    cached_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + ttlSeconds * 1000).toISOString(),
  })
}

export async function getCachedData<T>(key: string): Promise<T | null> {
  const db = await getDB()
  const item = await db.get('cache', key)
  if (!item) return null
  if (new Date(item.expires_at) < new Date()) {
    await db.delete('cache', key)
    return null
  }
  return item.data as T
}

// ---- Cleanup on logout ----

export async function clearOfflineData(): Promise<void> {
  const db = await getDB()
  await db.clear('drafts')
  await db.clear('pending_sync')
  await db.clear('cache')
}

// ---- Conflict detection ----

export function detectConflict(
  localDraft: OfflineDraft,
  serverData: Record<string, unknown>
): boolean {
  const localUpdated = new Date(localDraft.updated_at)
  const serverUpdated = serverData.updated_at
    ? new Date(serverData.updated_at as string)
    : null

  if (!serverUpdated) return false
  return serverUpdated > localUpdated
}
