import type { Property } from '@/entities/property/model/types'
import { env } from '@/shared/config/env'

export function getRealEstateListingStructuredData(property: Property) {
  const offers =
    property.pricing.pricingBasis === 'on_request'
      ? undefined
      : {
          '@type': 'Offer',
          priceCurrency: property.pricing.currency,
          price: property.computed.priceTotal,
          availability:
            property.computed.status === 'available'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/SoldOut',
        }

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.seo.metaDescription,
    image: property.seo.shareImage || property.media.thumbnail,
    url: `${env.siteUrl}/properties/${property.slug}`,
    datePosted: property.publishedAt,
    category: property.propertyType,
    offers,
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location.city,
      streetAddress: property.location.address,
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.computed.areaM2,
      unitCode: 'MTK',
    },
    numberOfRooms: property.details.rooms,
    numberOfBedrooms: property.details.bedrooms,
    numberOfBathroomsTotal: property.details.bathrooms,
  }
}
