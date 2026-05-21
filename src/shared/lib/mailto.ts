import type { Property } from '@/entities/property/model/types'
import { env } from '@/shared/config/env'

export function createPropertyInquiryMailto(property: Property) {
  const subject = `Inquiry about ${property.title}`
  const body = `Hello,

I am interested in this property:

${env.siteUrl}/properties/${property.slug}

Property ID: ${property.slug}`

  return `mailto:hello@luxe-estates.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
