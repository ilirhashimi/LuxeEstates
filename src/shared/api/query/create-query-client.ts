import { QueryClient } from '@tanstack/react-query'

function defaultRetryDelay(attemptIndex: number): number {
  return Math.min(750 * 2 ** attemptIndex, 12_000)
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 45 * 60 * 1000,
        retry: 2,
        retryDelay: defaultRetryDelay,
        refetchOnWindowFocus: () => Boolean(import.meta.env.PROD),
      },
    },
  })
}
