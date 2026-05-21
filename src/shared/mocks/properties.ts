import { normalizeProperty } from '@/entities/property/model/normalizeProperty'
import type { Property, PropertyBase } from '@/entities/property/model/types'

function createMarkdown(paragraphs: string[]) {
  return paragraphs.join('\n\n')
}

const propertySeed: PropertyBase[] = [
  {
    id: 'prop-001',
    title: 'Skyline Penthouse With Panoramic Terrace',
    slug: 'skyline-penthouse-panoramic-terrace',
    propertyType: 'apartment',
    dealType: 'sale',
    location: {
      city: 'Tirana',
      address: 'Rruga Ibrahim Rugova, Blloku',
    },
    pricing: {
      priceTotal: 780000,
      areaM2: 245,
      oldPrice: 840000,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['PREMIUM', 'FEATURED'],
    details: {
      rooms: 6,
      bedrooms: 4,
      bathrooms: 4,
      floor: 11,
      totalFloors: 12,
      yearBuilt: 2023,
      parking: true,
      furnished: true,
      heatingType: 'Underfloor',
      energyClass: 'A+',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=80',
      ],
      videoUrl: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
    },
    description: createMarkdown([
      'A statement penthouse curated for buyers who value skyline views, hotel-style finishes, and effortless entertaining.',
      'The residence opens to a dramatic living salon, custom kitchen, and expansive terrace framed by floor-to-ceiling glazing.',
    ]),
    seo: {
      metaTitle: 'Skyline Penthouse With Panoramic Terrace | Luxe Estates',
      metaDescription:
        'Explore a premium penthouse in Tirana with private terrace, bespoke interiors, and panoramic city views.',
      shareImage:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-01-12T09:30:00.000Z',
    updatedAt: '2026-03-01T09:30:00.000Z',
    publishedAt: '2026-03-01T09:30:00.000Z',
  },
  {
    id: 'prop-002',
    title: 'Garden Residence In Embassy District',
    slug: 'garden-residence-embassy-district',
    propertyType: 'house',
    dealType: 'sale',
    location: {
      city: 'Tirana',
      address: 'Embassy District, Sauk',
    },
    pricing: {
      pricePerM2: 2540,
      areaM2: 360,
      currency: 'EUR',
      pricingBasis: 'per_m2',
    },
    badges: ['NEW', 'FEATURED'],
    details: {
      rooms: 8,
      bedrooms: 5,
      bathrooms: 5,
      totalFloors: 2,
      yearBuilt: 2024,
      parking: true,
      furnished: false,
      heatingType: 'Heat pump',
      energyClass: 'A',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'A detached villa positioned in one of the city\'s most prestigious residential pockets, designed around privacy and landscaped outdoor living.',
      'Double-height interiors, flexible guest suites, and a curated garden pavilion make the property ideal for diplomatic or executive buyers.',
    ]),
    seo: {
      metaTitle: 'Garden Residence In Embassy District | Luxe Estates',
      metaDescription:
        'Luxury house for sale in Tirana embassy district with landscaped garden, grand interiors, and private parking.',
      shareImage:
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-02-18T11:00:00.000Z',
    updatedAt: '2026-03-08T11:00:00.000Z',
    publishedAt: '2026-03-08T11:00:00.000Z',
  },
  {
    id: 'prop-003',
    title: 'Business Loft Offices Near City Core',
    slug: 'business-loft-offices-city-core',
    propertyType: 'office',
    dealType: 'rent',
    location: {
      city: 'Durres',
      address: 'Port Boulevard, Tower One',
    },
    pricing: {
      priceTotal: 3200,
      areaM2: 180,
      currency: 'EUR',
      pricingBasis: 'total',
      pricePeriod: 'month',
    },
    badges: ['FEATURED'],
    details: {
      rooms: 4,
      bathrooms: 2,
      floor: 7,
      totalFloors: 14,
      yearBuilt: 2022,
      parking: true,
      furnished: true,
      heatingType: 'VRF',
      energyClass: 'A',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'A refined office floorplate with premium finishes, excellent daylight, and immediate access to the business and port corridor.',
      'Configured with boardroom capacity, executive suites, and client-facing lounge zones for premium brands and agencies.',
    ]),
    seo: {
      metaTitle: 'Business Loft Offices Near City Core | Luxe Estates',
      metaDescription:
        'Premium office space for rent with flexible workspace layout, parking, and city-core access.',
      shareImage:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-02-02T14:00:00.000Z',
    updatedAt: '2026-03-10T14:00:00.000Z',
    publishedAt: '2026-03-10T14:00:00.000Z',
  },
  {
    id: 'prop-004',
    title: 'Seafront Duplex With Private Mooring',
    slug: 'seafront-duplex-private-mooring',
    propertyType: 'house',
    dealType: 'sale',
    location: {
      city: 'Vlore',
      address: 'Marina Residences, Lungomare',
    },
    pricing: {
      priceTotal: 640000,
      areaM2: 210,
      oldPrice: 700000,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['PREMIUM'],
    details: {
      rooms: 5,
      bedrooms: 3,
      bathrooms: 3,
      totalFloors: 2,
      yearBuilt: 2021,
      parking: true,
      furnished: true,
      heatingType: 'Central',
      energyClass: 'A',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'An elegant duplex residence overlooking the marina, pairing sunlit interiors with resort-grade amenities and direct promenade access.',
      'The property balances relaxed coastal living with architectural precision, making it ideal as a signature holiday or primary residence.',
    ]),
    seo: {
      metaTitle: 'Seafront Duplex With Private Mooring | Luxe Estates',
      metaDescription:
        'Discover a marina-facing duplex with spacious interiors, premium finishes, and luxury coastal positioning.',
      shareImage:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-01-20T15:45:00.000Z',
    updatedAt: '2026-03-05T15:45:00.000Z',
    publishedAt: '2026-03-05T15:45:00.000Z',
  },
  {
    id: 'prop-005',
    title: 'Retail Corner Unit On Prime Avenue',
    slug: 'retail-corner-unit-prime-avenue',
    propertyType: 'commercial',
    dealType: 'rent',
    location: {
      city: 'Tirana',
      address: 'Myslym Shyri Avenue',
    },
    pricing: {
      pricePerM2: 42,
      areaM2: 96,
      currency: 'EUR',
      pricingBasis: 'per_m2',
      pricePeriod: 'month',
    },
    badges: ['RENTED'],
    details: {
      rooms: 2,
      bathrooms: 1,
      floor: 0,
      totalFloors: 8,
      yearBuilt: 2018,
      parking: false,
      furnished: false,
      heatingType: 'Split AC',
      energyClass: 'B',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'A high-visibility retail unit located on a premium avenue with strong footfall, full glazing exposure, and efficient back-of-house layout.',
    ]),
    seo: {
      metaTitle: 'Retail Corner Unit On Prime Avenue | Luxe Estates',
      metaDescription:
        'Prime retail space positioned for visibility, branding, and customer traffic in one of Tirana\'s strongest commercial corridors.',
      shareImage:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2025-12-10T10:15:00.000Z',
    updatedAt: '2026-02-28T10:15:00.000Z',
    publishedAt: '2026-02-28T10:15:00.000Z',
  },
  {
    id: 'prop-006',
    title: 'Private Courtyard Apartment In Old Town',
    slug: 'private-courtyard-apartment-old-town',
    propertyType: 'apartment',
    dealType: 'sale',
    location: {
      city: 'Berat',
      address: 'Mangalem Quarter',
    },
    pricing: {
      priceTotal: 198000,
      areaM2: 118,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['SOLD'],
    details: {
      rooms: 4,
      bedrooms: 2,
      bathrooms: 2,
      floor: 1,
      totalFloors: 3,
      yearBuilt: 2019,
      parking: false,
      furnished: true,
      heatingType: 'Pellet stove',
      energyClass: 'B',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'A restored apartment wrapped around a quiet courtyard, blending heritage character with contemporary hospitality-level finishes.',
    ]),
    seo: {
      metaTitle: 'Private Courtyard Apartment In Old Town | Luxe Estates',
      metaDescription:
        'Elegant old-town apartment combining restored architecture, tranquil courtyard living, and refined interior finishes.',
      shareImage:
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-01-05T08:10:00.000Z',
    updatedAt: '2026-02-12T08:10:00.000Z',
    publishedAt: '2026-02-12T08:10:00.000Z',
  },
  {
    id: 'prop-007',
    title: 'Minimalist Tower Apartment With River View',
    slug: 'minimalist-tower-apartment-river-view',
    propertyType: 'apartment',
    dealType: 'sale',
    location: {
      city: 'Tirana',
      address: 'New Boulevard Residences',
    },
    pricing: {
      priceTotal: 345000,
      areaM2: 130,
      oldPrice: 368000,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['FEATURED'],
    details: {
      rooms: 4,
      bedrooms: 3,
      bathrooms: 2,
      floor: 9,
      totalFloors: 16,
      yearBuilt: 2022,
      parking: true,
      furnished: true,
      heatingType: 'Central',
      energyClass: 'A',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'A curated tower residence with sweeping river views, refined material palette, and full-service building amenities.',
      'The layout maximises natural light with open-plan living and a generous private terrace.',
    ]),
    seo: {
      metaTitle: 'Minimalist Tower Apartment With River View | Luxe Estates',
      metaDescription:
        'Modern apartment in Tirana with river view, refined interior palette, and secure parking.',
      shareImage:
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-02-10T08:00:00.000Z',
    updatedAt: '2026-03-12T08:00:00.000Z',
    publishedAt: '2026-03-12T08:00:00.000Z',
  },
  {
    id: 'prop-008',
    title: 'Lakeside Family Residence With Infinity Pool',
    slug: 'lakeside-family-residence-infinity-pool',
    propertyType: 'house',
    dealType: 'sale',
    location: {
      city: 'Tirana',
      address: 'Farka Lake Enclave',
    },
    pricing: {
      priceTotal: 980000,
      areaM2: 400,
      oldPrice: 1050000,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['PREMIUM', 'FEATURED'],
    details: {
      rooms: 8,
      bedrooms: 5,
      bathrooms: 5,
      totalFloors: 2,
      yearBuilt: 2023,
      parking: true,
      furnished: true,
      heatingType: 'Heat pump',
      energyClass: 'A+',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'Prestige family residence at Farka Lake featuring an infinity pool, private landscaped garden, and hotel-grade interior specification.',
      'Purpose-built for a discerning buyer who expects complete privacy, resort-level amenities, and architectural distinction in every room.',
    ]),
    seo: {
      metaTitle: 'Lakeside Family Residence With Infinity Pool | Luxe Estates',
      metaDescription:
        'Prestige residence near Farka Lake with infinity pool, large family layout, and luxury finishes.',
      shareImage:
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-01-28T09:00:00.000Z',
    updatedAt: '2026-03-14T09:00:00.000Z',
    publishedAt: '2026-03-14T09:00:00.000Z',
  },
  {
    id: 'prop-009',
    title: 'Coastal Holiday Apartment Near Promenade',
    slug: 'coastal-holiday-apartment-near-promenade',
    propertyType: 'apartment',
    dealType: 'rent',
    location: {
      city: 'Sarande',
      address: 'Rruga Butrinti, Promenade Side',
    },
    pricing: {
      priceTotal: 1500,
      areaM2: 88,
      currency: 'EUR',
      pricingBasis: 'total',
      pricePeriod: 'month',
    },
    badges: ['NEW'],
    details: {
      rooms: 3,
      bedrooms: 2,
      bathrooms: 1,
      floor: 4,
      totalFloors: 7,
      yearBuilt: 2021,
      parking: true,
      furnished: true,
      heatingType: 'Split AC',
      energyClass: 'A',
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'Bright apartment for rent in Sarande near the promenade with sea proximity and modern interiors.',
    ]),
    seo: {
      metaTitle: 'Coastal Holiday Apartment Near Promenade | Luxe Estates',
      metaDescription:
        'Modern apartment for rent in Sarande near the promenade, fully furnished with sea views.',
      shareImage:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-02-20T10:00:00.000Z',
    updatedAt: '2026-03-15T10:00:00.000Z',
    publishedAt: '2026-03-15T10:00:00.000Z',
  },
  {
    id: 'prop-010',
    title: 'Hillside Development Land With Sea Outlook',
    slug: 'hillside-development-land-sea-outlook',
    propertyType: 'land',
    dealType: 'sale',
    location: {
      city: 'Vlore',
      address: 'Hillside Belt, Uji i Ftohte',
    },
    pricing: {
      priceTotal: 520000,
      areaM2: 2000,
      currency: 'EUR',
      pricingBasis: 'total',
    },
    badges: ['FEATURED'],
    details: {
      parking: false,
      furnished: false,
    },
    media: {
      thumbnail:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1487621167305-5d248087c724?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1400&q=80',
      ],
    },
    description: createMarkdown([
      'Development land in Vlore with elevated sea outlook and strong residential investment potential.',
    ]),
    seo: {
      metaTitle: 'Hillside Development Land With Sea Outlook | Luxe Estates',
      metaDescription:
        'Development land in Vlore with elevated sea outlook and strong residential investment potential.',
      shareImage:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    },
    createdAt: '2026-01-15T08:00:00.000Z',
    updatedAt: '2026-03-01T08:00:00.000Z',
    publishedAt: '2026-03-01T08:00:00.000Z',
  },
]

export const mockProperties: Property[] = propertySeed.map(normalizeProperty)
