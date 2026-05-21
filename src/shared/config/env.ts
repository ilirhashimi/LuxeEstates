const FALLBACK_SITE_URL = 'https://luxestate.example'

export const env = {
  appName: 'Luxe Estates',
  siteUrl: import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL,
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  /** When true, property hooks use local mock data instead of Supabase. */
  useMockData: import.meta.env.VITE_USE_MOCK_DATA !== 'false',
}

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey)
