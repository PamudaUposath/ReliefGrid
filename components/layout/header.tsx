'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Activity, Globe, Sun, Moon, Wifi, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SUPPORTED_LOCALES, getLocaleFromStorage, setLocaleInStorage } from '@/lib/i18n'
import type { Locale } from '@/types'

interface PublicHeaderProps {
  transparent?: boolean
}

export function PublicHeader({ transparent = false }: PublicHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [locale, setLocale] = useState<Locale>('en')
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    setLocale(getLocaleFromStorage())
    setIsOnline(navigator.onLine)

    const handleScroll = () => setScrolled(window.scrollY > 20)
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const handleLocaleChange = (l: Locale) => {
    setLocale(l)
    setLocaleInStorage(l)
    setMenuOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled || !transparent || menuOpen
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      )}
    >
      {/* Offline banner */}
      {!isOnline && (
        <div className="bg-amber-500 text-white text-xs text-center py-1 px-4 flex items-center justify-center gap-2">
          <WifiOff className="h-3 w-3" />
          <span>You are offline. Changes will sync when connection returns.</span>
        </div>
      )}

      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-primary">ReliefGrid</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            How It Works
          </Link>
          <Link
            href="/#impact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Impact
          </Link>
          <Link
            href="/demo"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Live Demo
          </Link>
          <Link
            href="/#faq"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            FAQ
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language selector */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground px-2 py-1 rounded-md transition-colors">
              <Globe className="h-4 w-4" />
              <span className="uppercase">{locale}</span>
            </button>
            <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-background border border-border rounded-lg shadow-lg py-1 min-w-[120px]">
              {SUPPORTED_LOCALES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleLocaleChange(l.code)}
                  className={cn(
                    'flex w-full items-center gap-2 px-3 py-1.5 text-sm hover:bg-accent transition-colors',
                    locale === l.code && 'text-primary font-medium'
                  )}
                >
                  <span>{l.nativeName}</span>
                </button>
              ))}
            </div>
          </div>

          {!isOnline ? (
            <span className="flex items-center gap-1 text-xs text-amber-600">
              <WifiOff className="h-3 w-3" />
              Offline
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-emerald-600">
              <Wifi className="h-3 w-3" />
            </span>
          )}

          <Button variant="outline" size="sm" asChild>
            <Link href="/auth/signin">Sign In</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/auth/signup">Get Started</Link>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4">
          <nav className="flex flex-col gap-2 pt-4">
            {[
              { href: '/#how-it-works', label: 'How It Works' },
              { href: '/#impact', label: 'Impact' },
              { href: '/demo', label: 'Live Demo' },
              { href: '/#faq', label: 'FAQ' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium py-2 text-muted-foreground hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="flex gap-2 pt-2">
              {SUPPORTED_LOCALES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleLocaleChange(l.code)}
                  className={cn(
                    'px-2 py-1 text-xs rounded-md border',
                    locale === l.code
                      ? 'border-primary text-primary'
                      : 'border-border text-muted-foreground'
                  )}
                >
                  {l.nativeName}
                </button>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1" asChild>
                <Link href="/auth/signin">Sign In</Link>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <Link href="/auth/signup">Get Started</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
