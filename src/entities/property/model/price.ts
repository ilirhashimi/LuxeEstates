import type { DealType, PricePeriod, PropertyPricing } from '@/entities/property/model/types'

function getPositiveNumber(value: number | undefined) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : undefined
}

export function getComputedPriceTotal(pricing: PropertyPricing) {
  if (pricing.pricingBasis === 'on_request') {
    return 0
  }

  const priceTotal = getPositiveNumber(pricing.priceTotal)
  if (priceTotal !== undefined) {
    return priceTotal
  }

  const pricePerM2 = getPositiveNumber(pricing.pricePerM2)
  const areaM2 = getPositiveNumber(pricing.areaM2)
  if (pricePerM2 !== undefined && areaM2 !== undefined) {
    return Math.round(pricePerM2 * areaM2)
  }

  return 0
}

export function getComputedPricePerM2(pricing: PropertyPricing) {
  if (pricing.pricingBasis === 'on_request') {
    return 0
  }

  const pricePerM2 = getPositiveNumber(pricing.pricePerM2)
  if (pricePerM2 !== undefined) {
    return pricePerM2
  }

  const total = getComputedPriceTotal(pricing)
  const areaM2 = getPositiveNumber(pricing.areaM2)

  return areaM2 !== undefined ? Math.round(total / areaM2) : 0
}

export function getDiscountPercentage(pricing: PropertyPricing) {
  const oldPrice = getPositiveNumber(pricing.oldPrice)
  if (oldPrice === undefined) {
    return undefined
  }

  const currentTotal = getComputedPriceTotal(pricing)

  if (currentTotal <= 0 || oldPrice <= currentTotal) {
    return undefined
  }

  return Math.round(((oldPrice - currentTotal) / oldPrice) * 100)
}

function formatPricePeriod(period: PricePeriod | undefined) {
  return period ?? 'month'
}

export function getPricePeriodLabel(dealType: DealType, period?: PricePeriod) {
  return dealType === 'rent' ? ` / ${formatPricePeriod(period)}` : ''
}

export function getPricePerM2Label(dealType: DealType, period?: PricePeriod) {
  return dealType === 'rent' ? ` / m² / ${formatPricePeriod(period)}` : ' / m²'
}

export function getPriceDisplayLabel(pricing: PropertyPricing) {
  return pricing.pricingBasis === 'on_request' ? 'Price on request' : null
}
