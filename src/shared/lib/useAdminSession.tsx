import type { Session } from '@supabase/supabase-js'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { PropsWithChildren } from 'react'

import { supabaseClient } from '@/shared/api/supabase/client'

type AdminSessionContextValue = {
  session: Session | null
  user: Session['user'] | null
  isAdmin: boolean
  isConfigured: boolean
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<Session | null>
  signOut: () => Promise<void>
}

const AdminSessionContext = createContext<AdminSessionContextValue | null>(null)

// Module-level promise deduplication: if signIn() and onAuthStateChange both call
// checkIsAdmin() at the same time, they share one in-flight RPC instead of two.
let pendingAdminCheck: Promise<boolean> | null = null

async function checkIsAdmin(): Promise<boolean> {
  if (!supabaseClient) return false
  if (pendingAdminCheck) return pendingAdminCheck
  pendingAdminCheck = supabaseClient
    .rpc('is_admin')
    .then(({ data }) => Boolean(data))
    .finally(() => {
      pendingAdminCheck = null
    })
  return pendingAdminCheck
}

export function AdminSessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(supabaseClient))
  const [isAdmin, setIsAdmin] = useState(false)
  const isConfigured = Boolean(supabaseClient)

  useEffect(() => {
    if (!supabaseClient) return

    let mounted = true

    void supabaseClient.auth.getSession().then(async ({ data }) => {
      if (!mounted) return
      setSession(data.session)
      if (data.session) {
        const adminStatus = await checkIsAdmin()
        if (mounted) {
          setIsAdmin(adminStatus)
          setIsLoading(false)
        }
      } else {
        setIsLoading(false)
      }
    })

    const {
      data: { subscription },
    } = supabaseClient.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession(nextSession)
      if (nextSession) {
        setIsLoading(true)
        void checkIsAdmin().then((adminStatus) => {
          if (mounted) {
            setIsAdmin(adminStatus)
            setIsLoading(false)
          }
        })
      } else {
        setIsAdmin(false)
        setIsLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabaseClient) throw new Error('Admin authentication is not configured.')

    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)

    // The SIGNED_IN event fires onAuthStateChange concurrently with this call.
    // pendingAdminCheck dedup ensures only one RPC goes out.
    const adminStatus = await checkIsAdmin()
    if (!adminStatus) {
      await supabaseClient.auth.signOut()
      throw new Error('This account is not allowed to access the admin panel.')
    }

    return data.session
  }, [])

  const signOut = useCallback(async () => {
    if (!supabaseClient) return
    const { error } = await supabaseClient.auth.signOut()
    if (error) throw new Error(error.message)
  }, [])

  const value: AdminSessionContextValue = {
    session,
    user: session?.user ?? null,
    isAdmin,
    isConfigured,
    isLoading,
    signIn,
    signOut,
  }

  return <AdminSessionContext.Provider value={value}>{children}</AdminSessionContext.Provider>
}

export function useAdminSession(): AdminSessionContextValue {
  const ctx = useContext(AdminSessionContext)
  if (!ctx) throw new Error('useAdminSession must be used within AdminSessionProvider')
  return ctx
}
