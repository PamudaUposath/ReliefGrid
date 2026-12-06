/**
 * ReliefGrid — Amplify Gen 3 Backend Client
 *
 * Wraps @aws-amplifygen3/backend-client-js for use in both browser and server contexts.
 * The publishable key is safe to use in the browser — it only grants anon or authenticated
 * role access, with RLS policies controlling what each role can see.
 *
 * Security: Never put the publishable key or backend URL in NEXT_PUBLIC_ variables
 * that could expose server-side-only information. These are specifically designed to
 * be used client-side per Amplify Gen 3 architecture.
 */

let _client: ReturnType<typeof createAmplifyClient> | null = null

function createAmplifyClient() {
  // In a real deployment, AMPLIFY_BACKEND_URL and AMPLIFY_BACKEND_PUBLISHABLE_KEY
  // are injected by the Amplify build system.
  // For local development with 'aws amplifygen3 local run', use the local stack values.
  const url = process.env.AMPLIFY_BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL
  const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_BACKEND_KEY

  if (!url || !key) {
    // In demo mode, return a mock client that always returns empty data
    return createMockClient()
  }

  try {
    // Dynamic import to avoid issues when the package is not configured
    const { createClient } = require('@aws-amplifygen3/backend-client-js')
    return createClient(url, key)
  } catch {
    return createMockClient()
  }
}

function createMockClient() {
  return {
    from: (_table: string) => ({
      select: (_columns?: string) => ({
        data: [],
        error: null,
        eq: () => ({ data: null, error: null, single: () => ({ data: null, error: null }) }),
        in: () => ({ data: [], error: null }),
        order: () => ({ data: [], error: null }),
        limit: () => ({ data: [], error: null }),
        single: () => ({ data: null, error: null }),
        maybeSingle: () => ({ data: null, error: null }),
      }),
      insert: (_data: unknown) => ({
        select: () => ({ data: null, error: { message: 'Demo mode: backend not connected' } }),
      }),
      update: (_data: unknown) => ({
        eq: () => ({
          select: () => ({ data: null, error: { message: 'Demo mode: backend not connected' } }),
        }),
      }),
      delete: () => ({
        eq: () => ({ data: null, error: { message: 'Demo mode: backend not connected' } }),
      }),
    }),
    auth: {
      signUp: () => Promise.resolve({ data: null, error: { message: 'Demo mode' } }),
      signIn: () => Promise.resolve({ data: null, error: { message: 'Demo mode' } }),
      signOut: () => Promise.resolve({ error: null }),
      getSession: () => Promise.resolve({ data: null, error: null }),
      getUser: () => Promise.resolve({ data: null, error: null }),
    },
    rpc: (_fn: string, _args?: unknown) => Promise.resolve({ data: null, error: null }),
  }
}

export function getBackendClient() {
  if (!_client) {
    _client = createAmplifyClient()
  }
  return _client
}

export function resetBackendClient() {
  _client = null
}

// Server-side admin client (bypasses RLS — only for server-side logic)
// NEVER use this in browser code
export function getServerAdminClient() {
  if (typeof window !== 'undefined') {
    throw new Error('getServerAdminClient must only be called server-side')
  }
  try {
    const { createClientFromEnv } = require('@aws-amplifygen3/backend-client-js')
    return createClientFromEnv()
  } catch {
    return createMockClient()
  }
}
