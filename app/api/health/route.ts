import { NextResponse } from 'next/server'

export async function GET() {
  const health = {
    status: 'ok',
    service: 'reliefgrid',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    // Do not expose sensitive env vars
  }

  return NextResponse.json(health, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  })
}
