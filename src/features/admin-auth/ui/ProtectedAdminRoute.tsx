import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAdminSession } from '@/shared/lib/useAdminSession'

type ProtectedAdminRouteProps = {
  children: ReactNode
}

export function ProtectedAdminRoute({ children }: ProtectedAdminRouteProps) {
  const location = useLocation()
  const { isAdmin, isLoading } = useAdminSession()

  if (isLoading) {
    return (
      <div className="surface-card rounded-[28px] p-8 text-[var(--color-text-secondary)]">
        Checking admin session…
      </div>
    )
  }

  if (!isAdmin) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate replace to={`/admin/login?redirect=${redirect}`} />
  }

  return children
}
