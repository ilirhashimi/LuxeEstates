import type { Property, PropertySortOption } from '@/entities/property/model/types'

export function sortProperties(properties: Property[], sortBy: PropertySortOption) {
  return [...properties].sort((left, right) => {
    if (left.computed.sortWeight !== right.computed.sortWeight) {
      return left.computed.sortWeight - right.computed.sortWeight
    }

    if (sortBy === 'price-asc') {
      return left.computed.priceTotal - right.computed.priceTotal
    }

    if (sortBy === 'price-desc') {
      return right.computed.priceTotal - left.computed.priceTotal
    }

    return new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime()
  })
}
