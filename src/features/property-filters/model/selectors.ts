import type { Property, PropertySortOption } from '@/entities/property/model/types'
import type { PropertyFilters } from '@/features/property-filters/model/types'
import { sortProperties } from '@/features/property-sorting/model/sortProperties'

function matchesRange(value: number, [min, max]: [number | null, number | null]) {
  if (min !== null && value < min) {
    return false
  }

  if (max !== null && value > max) {
    return false
  }

  return true
}

export function filterProperties(properties: Property[], filters: PropertyFilters) {
  return properties.filter((property) => {
    const hasPriceFilter =
      filters.priceTotalRange.some((bound) => bound !== null) ||
      filters.pricePerM2Range.some((bound) => bound !== null)

    if (filters.city !== 'all' && property.location.city !== filters.city) {
      return false
    }

    if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
      return false
    }

    if (filters.dealType !== 'all' && property.dealType !== filters.dealType) {
      return false
    }

    if (hasPriceFilter && property.pricing.pricingBasis === 'on_request') {
      return false
    }

    if (!matchesRange(property.computed.priceTotal, filters.priceTotalRange)) {
      return false
    }

    if (!matchesRange(property.computed.pricePerM2, filters.pricePerM2Range)) {
      return false
    }

    if (!matchesRange(property.computed.areaM2, filters.areaRange)) {
      return false
    }

    if (filters.rooms !== null && (property.details.rooms || 0) < filters.rooms) {
      return false
    }

    if (filters.bedrooms !== null && (property.details.bedrooms || 0) < filters.bedrooms) {
      return false
    }

    if (filters.bathrooms !== null && (property.details.bathrooms || 0) < filters.bathrooms) {
      return false
    }

    if (filters.furnished !== null && Boolean(property.details.furnished) !== filters.furnished) {
      return false
    }

    if (filters.parking !== null && Boolean(property.details.parking) !== filters.parking) {
      return false
    }

    return true
  })
}

export function selectVisibleProperties(
  properties: Property[],
  filters: PropertyFilters,
  sortBy: PropertySortOption,
) {
  return sortProperties(filterProperties(properties, filters), sortBy)
}

export function getFilterOptions(properties: Property[]) {
  const cities = [...new Set(properties.map((property) => property.location.city))].sort()
  const priceTotals = properties.map((property) => property.computed.priceTotal)
  const pricesPerM2 = properties.map((property) => property.computed.pricePerM2)
  const areas = properties.map((property) => property.computed.areaM2)

  return {
    cities,
    maxPriceTotal: priceTotals.length > 0 ? Math.max(...priceTotals) : 0,
    maxPricePerM2: pricesPerM2.length > 0 ? Math.max(...pricesPerM2) : 0,
    maxArea: areas.length > 0 ? Math.max(...areas) : 0,
  }
}
