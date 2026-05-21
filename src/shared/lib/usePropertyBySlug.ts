import { useQuery } from '@tanstack/react-query'

import { propertyDetailQueryOptions } from '@/shared/api/query/property-queries'
import { getErrorMessage } from '@/shared/lib/errors'

export function usePropertyBySlug(slug: string | undefined) {
  const trimmed = slug?.trim() ?? ''
  const query = useQuery(propertyDetailQueryOptions(trimmed))

  const data = query.data
  const errorMessage =
    data?.loadWarning ??
    (query.isError ? getErrorMessage(query.error, 'Failed to load property.') : null)

  return {
    property: data?.property ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isPending: query.isPending,
    isRefetching: query.isRefetching,
    isStale: query.isStale,
    isError: query.isError,
    error: errorMessage,
    loadWarning: data?.loadWarning ?? null,
    refetch: query.refetch,
    status: query.status,
    fetchStatus: query.fetchStatus,
  }
}
