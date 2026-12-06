// ReliefGrid Service Worker
// Implements offline-first caching strategy.
// Security note: sensitive auth tokens are NOT cached.

const CACHE_VERSION = 'v1'
const STATIC_CACHE = `reliefgrid-static-${CACHE_VERSION}`
const RUNTIME_CACHE = `reliefgrid-runtime-${CACHE_VERSION}`

const STATIC_ASSETS = [
  '/',
  '/demo',
  '/manifest.json',
  '/offline.html',
]

// Install: cache static shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      cache.addAll(STATIC_ASSETS).catch(() => {
        // Silently fail if any asset is unavailable
      })
    )
  )
  self.skipWaiting()
})

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== STATIC_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  )
  self.clients.claim()
})

// Fetch: network-first for API, cache-first for static
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)

  // Never cache auth or API requests
  if (url.pathname.startsWith('/api/') ||
      url.pathname.startsWith('/auth/') ||
      url.hostname.includes('amplify.aws') ||
      url.hostname.includes('amazonaws.com')) {
    return // Let browser handle normally
  }

  // Map tiles: cache-first with network fallback
  if (url.hostname === 'tile.openstreetmap.org') {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request)
        if (cached) return cached
        try {
          const response = await fetch(event.request)
          if (response.ok) cache.put(event.request, response.clone())
          return response
        } catch {
          return new Response('', { status: 503 })
        }
      })
    )
    return
  }

  // Navigation: network-first, fallback to cached page or offline shell
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(async () => {
        const cache = await caches.open(STATIC_CACHE)
        const cached = await cache.match(event.request)
        if (cached) return cached
        return cache.match('/offline.html') ||
          new Response('<h1>ReliefGrid — Offline</h1><p>Please reconnect to continue.</p>', {
            headers: { 'Content-Type': 'text/html' },
          })
      })
    )
    return
  }

  // Static assets: cache-first
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached
      return fetch(event.request).then((response) => {
        if (response.ok && event.request.method === 'GET') {
          caches.open(RUNTIME_CACHE).then((cache) =>
            cache.put(event.request, response.clone())
          )
        }
        return response
      })
    })
  )
})
