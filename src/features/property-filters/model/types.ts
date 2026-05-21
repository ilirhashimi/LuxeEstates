import type { DealType, PropertyType } from '@/entities/property/model/types'

export type RangeValue = [number | null, number | null]

export type PropertyFilters = {
  city: string
  propertyType: PropertyType | 'all'
  dealType: DealType | 'all'
  priceTotalRange: RangeValue
  pricePerM2Range: RangeValue
  areaRange: RangeValue
  rooms: number | null
  bedrooms: number | null
  bathrooms: number | null
  furnished: boolean | null
  parking: boolean | null
}

export const defaultPropertyFilters: PropertyFilters = {
  city: 'all',
  propertyType: 'all',
  dealType: 'all',
  priceTotalRange: [null, null],
  pricePerM2Range: [null, null],
  areaRange: [null, null],
  rooms: null,
  bedrooms: null,
  bathrooms: null,
  furnished: null,
  parking: null,
}

export function isDefaultPropertyFilters(filters: PropertyFilters): boolean {
  return (
    filters.city === 'all' &&
    filters.propertyType === 'all' &&
    filters.dealType === 'all' &&
    filters.priceTotalRange.every((bound) => bound === null) &&
    filters.pricePerM2Range.every((bound) => bound === null) &&
    filters.areaRange.every((bound) => bound === null) &&
    filters.rooms === null &&
    filters.bedrooms === null &&
    filters.bathrooms === null &&
    filters.furnished === null &&
    filters.parking === null
  )
}

/** Coalesce client state + URL-derived filters into an optional constrained fetch (omit when equal to defaults). */
export function normalizeListingFiltersForQuery(filters: PropertyFilters | undefined): PropertyFilters | undefined {
  if (filters === undefined) return undefined
  return isDefaultPropertyFilters(filters) ? undefined : filters
}
