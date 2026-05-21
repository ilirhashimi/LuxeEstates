import type { PropsWithChildren } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'

import { QueryProvider } from '@/providers/query-provider'
import { ThemeModeProvider } from '@/providers/theme-provider'
import { AdminSessionProvider } from '@/shared/lib/useAdminSession'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <HelmetProvider>
      <QueryProvider>
        <ThemeModeProvider>
          <BrowserRouter>
            <AdminSessionProvider>{children}</AdminSessionProvider>
          </BrowserRouter>
        </ThemeModeProvider>
      </QueryProvider>
    </HelmetProvider>
  )
}
