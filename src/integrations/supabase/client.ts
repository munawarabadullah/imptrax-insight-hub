import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isConfigured) {
  // Do not throw here. Throwing at module scope blanks the entire site, which
  // is what happened in production when the env vars were missing. Public
  // pages must render; only authenticated/admin surfaces are unavailable.
  console.warn(
    'Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY missing). ' +
      'Public pages render normally; auth and admin features are disabled.'
  )
}

const NOT_CONFIGURED = { message: 'Supabase is not configured' }

// Chainable query stub so `.from(x).select(...).eq(...).single()` resolves to a
// clean error instead of throwing. Any awaited query yields { data: null, error }.
const makeQuery = () => {
  const result = { data: null, error: NOT_CONFIGURED, count: null, status: 0, statusText: 'Not Configured' }
  const query: Record<string, unknown> = {}
  const methods = [
    'select', 'insert', 'update', 'upsert', 'delete',
    'eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like', 'ilike', 'is', 'in',
    'contains', 'containedBy', 'overlaps', 'range', 'order', 'limit',
    'single', 'maybeSingle', 'match', 'filter', 'not', 'or', 'textSearch',
    'returns', 'abortSignal',
  ]
  for (const method of methods) query[method] = () => query
  query.then = (onFulfilled: (value: typeof result) => unknown) =>
    Promise.resolve(result).then(onFulfilled)
  query.catch = (onRejected: (reason: unknown) => unknown) =>
    Promise.resolve(result).catch(onRejected)
  query.finally = (onFinally: () => void) => Promise.resolve(result).finally(onFinally)
  return query
}

const unconfiguredClient: any = {
  from: () => makeQuery(),
  rpc: () => makeQuery(),
  channel: () => ({ on: () => ({ subscribe: () => ({}) }), subscribe: () => ({}) }),
  removeChannel: () => {},
  removeAllChannels: () => {},
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({
      data: { subscription: { id: 'unconfigured', unsubscribe() {}, callback() {} } },
    }),
    signInWithPassword: async () => ({ data: null, error: NOT_CONFIGURED }),
    signUp: async () => ({ data: null, error: NOT_CONFIGURED }),
    signOut: async () => ({ error: null }),
    resetPasswordForEmail: async () => ({ data: null, error: NOT_CONFIGURED }),
    updateUser: async () => ({ data: null, error: NOT_CONFIGURED }),
    setSession: async () => ({ data: null, error: NOT_CONFIGURED }),
  },
  storage: {
    from: () => ({
      upload: async () => ({ data: null, error: NOT_CONFIGURED }),
      download: async () => ({ data: null, error: NOT_CONFIGURED }),
      remove: async () => ({ data: null, error: NOT_CONFIGURED }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
}

const client: any = isConfigured ? createClient(supabaseUrl, supabaseAnonKey) : unconfiguredClient

// Expose URL/key on the exported object for modules that read them directly.
// Also relax typing to "any" to prevent TS errors on protected fields in legacy
// code paths (e.g., Leads.tsx).
client.supabaseUrl = supabaseUrl ?? ''
client.supabaseKey = supabaseAnonKey ?? ''
client.isConfigured = isConfigured

export const supabase: any = client
