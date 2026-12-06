import React from 'react'
import Link from 'next/link'
import { Activity } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-brand text-white flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-teal-400 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-blue-300 blur-2xl" />
        </div>

        <div className="relative z-10 max-w-sm text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm mx-auto mb-6">
            <Activity className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-4">ReliefGrid</h1>
          <p className="text-white/80 text-lg mb-8">
            Connecting community needs with available resources.
          </p>

          <div className="space-y-4 text-left">
            {[
              { icon: '✓', text: 'Verified resource requests' },
              { icon: '✓', text: 'Transparent matching engine' },
              { icon: '✓', text: 'Real-time delivery tracking' },
              { icon: '✓', text: 'Offline-first Progressive Web App' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                  {item.icon}
                </span>
                <span className="text-white/90">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right auth form */}
      <div className="flex-1 flex flex-col">
        <header className="flex h-16 items-center px-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold text-primary">ReliefGrid</span>
          </Link>
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-sm">
            {children}
          </div>
        </main>

        <footer className="p-4 text-center text-xs text-muted-foreground">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          {' · '}
          <Link href="/terms" className="hover:underline">Terms of Use</Link>
        </footer>
      </div>
    </div>
  )
}
