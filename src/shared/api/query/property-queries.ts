import { queryOptions, type QueryClient } from '@tanstack/react-query'

import type { Property } from '@/entities/property/model/types'
import { filterProperties } from '@/features/property-filters/model/selectors'
import type { PropertyFilters } from '@/features/property-filters/model/types'
import { normalizeListingFiltersForQuery } from '@/features/property-filters/model/types'
import { getProperties, getPropertyBySlug, propertiesAreRemote } from '@/shared/api/supabase/propertyService'
import { getErrorMessage } from '@/shared/lib/errors'
import { mockProperties } from '@/shared/mocks/properties'

/** Matches previous client cache cadence (~5 minutes). */
export const PROPERTY_QUERY_STALE_MS = 5 * 60 * 1000

function propertyListSegment(filters?: PropertyFilters): string | 'full' {
  const normalized = normalizeListingFiltersForQuery(filters)
  return normalized === undefined ? 'full' : JSON.stringify(normalized)
}

export const propertyQueryKeys = {
  all: ['properties'] as const,
  /** Optional filters; defaults collapse to `'full'` (same payload as unrestricted catalog fetch). */
  list: (filters?: PropertyFilters) => [...propertyQueryKeys.all, 'list', propertyListSegment(filters)] as const,
  detail: (slug: string) => [...propertyQueryKeys.all, 'detail', slug] as const,
}

export type PropertyListQueryData = {
  properties: Property[]
  /** Set when Supabase failed and bundled mocks are shown instead (remote mode only). */
  loadWarning: string | null
}

export async function fetchPropertyList(filters?: PropertyFilters): Promise<PropertyListQueryData> {
  const normalized = normalizeListingFiltersForQuery(filters)

  try {
    const properties = await getProperties(normalized)
    return { properties, loadWarning: null }
  } catch (err) {
    if (!propertiesAreRemote()) throw err

    const message = getErrorMessage(err, 'Unable to load properties from Supabase.')
    console.warn('[property-queries] Falling back to mock listings.', message)
    let properties = mockProperties
    if (normalized) {
      properties = filterProperties(properties, normalized)
    }
    return { properties, loadWarning: message }
  }
}

export type PropertyDetailQueryData = {
  property: Property | null
  loadWarning: string | null
}

export async function fetchPropertyDetail(slug: string): Promise<PropertyDetailQueryData> {
  try {
    const property = await getPropertyBySlug(slug)
    return { property, loadWarning: null }
  } catch (err) {
    if (!propertiesAreRemote()) throw err

    const message = getErrorMessage(err, 'Failed to load property.')
    console.warn('[property-queries] Falling back to mock listing if slug matches.', message)
    const fallback = mockProperties.find((p) => p.slug === slug) ?? null
    return {
      property: fallback,
      loadWarning: fallback ? null : message,
    }
  }
}

export function propertyListQueryOptions(filters?: PropertyFilters) {
  return queryOptions({
    queryKey: propertyQueryKeys.list(filters),
    queryFn: () => fetchPropertyList(filters),
    staleTime: PROPERTY_QUERY_STALE_MS,
    retry: 2,
  })
}

export function propertyDetailQueryOptions(slug: string) {
  const trimmed = slug.trim()

  return queryOptions({
    queryKey: propertyQueryKeys.detail(trimmed),
    queryFn: () => fetchPropertyDetail(trimmed),
    staleTime: PROPERTY_QUERY_STALE_MS,
    retry: 2,
    enabled: trimmed.length > 0,
  })
}

export function invalidatePropertyListQueries(queryClient: QueryClient) {
  return queryClient.invalidateQueries({ queryKey: propertyQueryKeys.all })
}
