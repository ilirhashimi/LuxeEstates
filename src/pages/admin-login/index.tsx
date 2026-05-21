import { Alert, Button, TextField } from '@mui/material'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'

import { useAdminSession } from '@/shared/lib/useAdminSession'
import { SeoHead } from '@/shared/seo/SeoHead'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { isAdmin, isConfigured, isLoading, signIn } = useAdminSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const redirectTo = searchParams.get('redirect') || '/admin/properties'

  if (!isLoading && isAdmin) {
    return <Navigate replace to={redirectTo} />
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await signIn(email, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageTransition>
      <SeoHead
        title="Admin Login | Luxe Estates"
        description="Secure administrator access for managing Luxe Estates properties."
        pathname="/admin/login"
      />

      <section className="mx-auto max-w-xl">
        <div className="surface-card rounded-[32px] p-8">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">Admin</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Sign in to manage properties</h1>
          <p className="mt-4 text-[var(--color-text-secondary)]">
            Access is restricted to the configured Supabase admin account.
          </p>

          {!isConfigured ? (
            <Alert className="!mt-6" severity="warning">
              Admin auth is not configured. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
            </Alert>
          ) : null}

          {error ? (
            <Alert className="!mt-6" severity="error">
              {error}
            </Alert>
          ) : null}

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <TextField
              required
              autoComplete="email"
              disabled={!isConfigured || isSubmitting}
              label="Admin email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <TextField
              required
              autoComplete="current-password"
              disabled={!isConfigured || isSubmitting}
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <Button disabled={!isConfigured || isSubmitting} size="large" type="submit" variant="contained">
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </div>
      </section>
    </PageTransition>
  )
}
