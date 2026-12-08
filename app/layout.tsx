import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'ReliefGrid — Connecting Community Needs With Available Resources',
    template: '%s | ReliefGrid',
  },
  description:
    'ReliefGrid is an intelligent community relief coordination platform that connects donors, volunteers and communities. Transparent resource matching for disaster relief.',
  keywords: [
    'disaster relief',
    'community resources',
    'donation matching',
    'volunteer coordination',
    'humanitarian technology',
    'Sri Lanka',
    'flood relief',
  ],
  authors: [{ name: 'ReliefGrid Team' }],
  creator: 'ReliefGrid',
  publisher: 'ReliefGrid',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'ReliefGrid — Connecting Community Needs With Available Resources',
    description:
      'Intelligent community relief coordination platform. Transparent resource matching for disaster relief.',
    type: 'website',
    locale: 'en_US',
    siteName: 'ReliefGrid',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReliefGrid',
    description: 'Connecting community needs with available resources.',
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ReliefGrid',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0f172a' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
