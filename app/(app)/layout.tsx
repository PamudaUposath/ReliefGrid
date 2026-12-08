'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar from '@/components/layout/sidebar'
import { Bell, Search, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { UserRole } from '@/types'

// In a real deployment, this would come from the authenticated session.
// For the demo, we read from localStorage (set by demo mode).
function useCurrentUser() {
  const [role, setRole] = React.useState<UserRole>('coordinator')
  const [name, setName] = React.useState('Demo User')

  React.useEffect(() => {
    const stored = localStorage.getItem('reliefgrid_demo_role') as UserRole
    if (stored) setRole(stored)
    const storedName = localStorage.getItem('reliefgrid_demo_name')
    if (storedName) setName(storedName)
  }, [])

  return { role, name }
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { role, name } = useCurrentUser()
  const pathname = usePathname()
  const [isDemoMode, setIsDemoMode] = useState(false)

  React.useEffect(() => {
    setIsDemoMode(localStorage.getItem('reliefgrid_demo_mode') === 'true')
  }, [])

  const pageTitle = getPageTitle(pathname)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar userRole={role} userName={name} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-4 gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold truncate">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block relative max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input className="pl-8 h-7 text-xs" placeholder="Search…" />
            </div>
            <Button variant="ghost" size="icon-sm" className="relative">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Demo banner */}
        {isDemoMode && (
          <div className="shrink-0 flex items-center gap-2 bg-amber-50 border-b border-amber-200 px-4 py-1.5 text-xs text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium">DEMO MODE</span>
            <span className="text-amber-700">— Synthetic data only. No real resources or personal information.</span>
            <div className="ml-auto flex items-center gap-1">
              <span className="font-medium capitalize">{role.replace('_', ' ')} view</span>
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-6 max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

function getPageTitle(pathname: string): string {
  const titles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/requests': 'Resource Requests',
    '/donations': 'Donations',
    '/matching': 'Intelligent Matching',
    '/map': 'Resource Map',
    '/volunteers': 'Volunteer Management',
    '/admin': 'Administration',
    '/settings': 'Settings',
    '/notifications': 'Notifications',
  }
  for (const [path, title] of Object.entries(titles)) {
    if (pathname === path || pathname.startsWith(path + '/')) return title
  }
  return 'ReliefGrid'
}
