import { getBadgeSortWeight, getDisplayBadges } from '@/entities/property/model/badges'
import { getComputedPricePerM2, getComputedPriceTotal, getDiscountPercentage } from '@/entities/property/model/price'
import type { Property, PropertyBase } from '@/entities/property/model/types'

export function normalizeProperty(property: PropertyBase): Property {
  const priceTotal = getComputedPriceTotal(property.pricing)
  const pricePerM2 = getComputedPricePerM2(property.pricing)
  const discountPercentage = getDiscountPercentage(property.pricing)
  const displayBadges = getDisplayBadges(property.badges, discountPercentage !== undefined)

  return {
    ...property,
    computed: {
      areaM2: property.pricing.areaM2,
      priceTotal,
      pricePerM2,
      discountPercentage,
      displayBadges,
      sortWeight: getBadgeSortWeight(displayBadges),
      status: displayBadges.includes('SOLD')
        ? 'sold'
        : displayBadges.includes('RENTED')
          ? 'rented'
          : 'available',
      isReduced: displayBadges.includes('PRICE_REDUCED'),
    },
  }
}
