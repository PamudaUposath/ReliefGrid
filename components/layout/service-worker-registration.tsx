'use client'

import { useEffect } from 'react'

export function ServiceWorkerRegistration() {
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => {
            // Service worker registered
          })
          .catch((error) => {
            // Registration failed — app still works, just without offline support
            console.warn('Service worker registration failed:', error)
          })
      })
    }
  }, [])

  return null
}
