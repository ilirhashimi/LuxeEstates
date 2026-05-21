export const propertyTypes = ['apartment', 'house', 'land', 'office', 'commercial', 'garage'] as const
export const dealTypes = ['sale', 'rent'] as const
export const pricingBases = ['total', 'per_m2', 'on_request'] as const
export const pricePeriods = ['night', 'month', 'year'] as const
export const propertyBadges = [
  'NEW',
  'FEATURED',
  'PREMIUM',
  'PRICE_REDUCED',
  'SOLD',
  'RENTED',
] as const

export type PropertyType = (typeof propertyTypes)[number]
export type DealType = (typeof dealTypes)[number]
export type PricingBasis = (typeof pricingBases)[number]
export type PricePeriod = (typeof pricePeriods)[number]
export type PropertyBadge = (typeof propertyBadges)[number]

export type PropertyLocation = {
  city: string
  address: string
  latitude?: number
  longitude?: number
}

export type PropertyPricing = {
  priceTotal?: number
  pricePerM2?: number
  areaM2: number
  oldPrice?: number
  currency: string
  pricingBasis: PricingBasis
  pricePeriod?: PricePeriod
}

export type PropertyDetails = {
  rooms?: number
  bedrooms?: number
  bathrooms?: number
  floor?: number
  totalFloors?: number
  yearBuilt?: number
  parking?: boolean
  furnished?: boolean
  heatingType?: string
  energyClass?: string
}

export type PropertyMedia = {
  gallery: string[]
  thumbnail: string
  videoUrl?: string
}

export type PropertySeo = {
  metaTitle: string
  metaDescription: string
  shareImage?: string
}

export type PropertyBase = {
  id: string
  title: string
  slug: string
  propertyType: PropertyType
  dealType: DealType
  location: PropertyLocation
  pricing: PropertyPricing
  badges: PropertyBadge[]
  details: PropertyDetails
  media: PropertyMedia
  description: string
  seo: PropertySeo
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export type PropertyComputedFields = {
  priceTotal: number
  pricePerM2: number
  areaM2: number
  discountPercentage?: number
  displayBadges: PropertyBadge[]
  sortWeight: number
  status: 'available' | 'sold' | 'rented'
  isReduced: boolean
}

export type Property = PropertyBase & {
  computed: PropertyComputedFields
}

export type PropertySortOption = 'newest' | 'price-asc' | 'price-desc'
