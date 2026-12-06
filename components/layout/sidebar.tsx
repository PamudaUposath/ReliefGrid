'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ClipboardList,
  Heart,
  Zap,
  Map,
  Users,
  Shield,
  ChevronLeft,
  ChevronRight,
  Activity,
  LogOut,
  User,
  Bell,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  roles: UserRole[]
  badge?: number
}

const NAV_ITEMS: NavItem[] = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: ['donor', 'community_rep', 'volunteer', 'coordinator', 'admin'],
  },
  {
    href: '/requests',
    label: 'Requests',
    icon: ClipboardList,
    roles: ['community_rep', 'coordinator', 'admin', 'donor', 'volunteer'],
  },
  {
    href: '/donations',
    label: 'Donations',
    icon: Heart,
    roles: ['donor', 'coordinator', 'admin'],
  },
  {
    href: '/matching',
    label: 'Matching',
    icon: Zap,
    roles: ['coordinator', 'admin'],
  },
  {
    href: '/map',
    label: 'Resource Map',
    icon: Map,
    roles: ['donor', 'community_rep', 'volunteer', 'coordinator', 'admin'],
  },
  {
    href: '/volunteers',
    label: 'Volunteers',
    icon: Users,
    roles: ['volunteer', 'coordinator', 'admin'],
  },
  {
    href: '/admin',
    label: 'Admin',
    icon: Shield,
    roles: ['admin'],
  },
]

interface SidebarProps {
  userRole: UserRole
  userName?: string
  onSignOut?: () => void
}

export default function Sidebar({ userRole, userName, onSignOut }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(userRole))

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-border bg-card transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-border px-4">
        <Link href="/dashboard" className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="font-bold text-primary truncate">ReliefGrid</span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href))
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                  {!collapsed && item.badge ? (
                    <span className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User + Collapse */}
      <div className="border-t border-border p-2">
        {!collapsed && userName && (
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 mb-1">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary">
              <User className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{userName}</p>
              <p className="truncate text-[10px] text-muted-foreground capitalize">
                {userRole.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1">
          {!collapsed && (
            <>
              <Link
                href="/notifications"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                title="Notifications"
              >
                <Bell className="h-4 w-4" />
              </Link>
              <Link
                href="/settings"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
              </Link>
              {onSignOut && (
                <button
                  onClick={onSignOut}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}
            </>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  )
}
