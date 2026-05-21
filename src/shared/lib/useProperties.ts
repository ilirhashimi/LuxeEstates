import { type QueryClient, keepPreviousData, useQuery, type UseQueryResult } from '@tanstack/react-query'

import type { PropertyFilters } from '@/features/property-filters/model/types'
import { normalizeListingFiltersForQuery } from '@/features/property-filters/model/types'
import {
  invalidatePropertyListQueries,
  type PropertyListQueryData,
  propertyListQueryOptions,
} from '@/shared/api/query/property-queries'
import { propertiesAreRemote } from '@/shared/api/supabase/propertyService'
import { getErrorMessage } from '@/shared/lib/errors'

/** @deprecated Prefer `invalidatePropertyListQueries(useQueryClient())`. */
export function invalidatePropertiesCache(queryClient: QueryClient) {
  return invalidatePropertyListQueries(queryClient)
}

function mapPropertyListQuery(query: UseQueryResult<PropertyListQueryData>) {
  const data = query.data
  const errorMessage =
    data?.loadWarning ?? (query.isError ? getErrorMessage(query.error, 'Unable to load properties.') : null)

  const isMockData = !propertiesAreRemote() || Boolean(data?.loadWarning)

  return {
    properties: data?.properties ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isPending: query.isPending,
    isRefetching: query.isRefetching,
    isStale: query.isStale,
    isError: query.isError,
    error: errorMessage,
    loadWarning: data?.loadWarning ?? null,
    isMockData,
    refetch: query.refetch,
    status: query.status,
    fetchStatus: query.fetchStatus,
  }
}

/** Full catalog (facet bounds, hero search, home). Uses the `'full'` list cache. */
export function useProperties() {
  const query = useQuery(propertyListQueryOptions(undefined))
  return mapPropertyListQuery(query)
}

/** Listing grid: keyed by filters so constrained Supabase selects stay in sync with the sidebar (with full client refinement for rooms / amenities). */
export function useListingProperties(filters: PropertyFilters) {
  const constrained = normalizeListingFiltersForQuery(filters)
  const query = useQuery({
    ...propertyListQueryOptions(filters),
    placeholderData: constrained !== undefined ? keepPreviousData : undefined,
  })
  return mapPropertyListQuery(query)
}
