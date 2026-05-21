import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'
import { useState } from 'react'

import { createQueryClient } from '@/shared/api/query/create-query-client'

export function QueryProvider({ children }: PropsWithChildren) {
  const [client] = useState(() => createQueryClient())

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
