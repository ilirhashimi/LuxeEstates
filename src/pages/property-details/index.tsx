import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined'
import { Button } from '@mui/material'
import { useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { Navigate, useParams } from 'react-router-dom'

import { getPriceDisplayLabel, getPricePeriodLabel, getPricePerM2Label } from '@/entities/property/model/price'
import { createPropertyInquiryMailto } from '@/shared/lib/mailto'
import { usePropertyBySlug } from '@/shared/lib/usePropertyBySlug'
import { formatArea, formatCurrency } from '@/shared/lib/formatters'
import { SeoHead } from '@/shared/seo/SeoHead'
import { getRealEstateListingStructuredData } from '@/shared/seo/structuredData'
import { BadgePill } from '@/shared/ui/BadgePill/BadgePill'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'
import { PropertyCardSkeleton } from '@/shared/ui/Skeletons/PropertyCardSkeleton'
import { PropertyGallery } from '@/widgets/property-gallery/ui/PropertyGallery'
import { PropertyOverview } from '@/widgets/property-overview/ui/PropertyOverview'

export function PropertyDetailsPage() {
  const { slug = '' } = useParams()
  const { property, isLoading, isFetching, error } = usePropertyBySlug(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
      </div>
    )
  }

  if (!property || error) {
    return <Navigate replace to="/listing" />
  }

  const priceDisplay = getPriceDisplayLabel(property.pricing)

  return (
    <PageTransition>
      <SeoHead
        description={property.seo.metaDescription}
        image={property.seo.shareImage}
        pathname={`/properties/${property.slug}`}
        structuredData={getRealEstateListingStructuredData(property)}
        title={property.seo.metaTitle}
        type="article"
      />

      {isFetching ? (
        <p className="mb-8 text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">
          Updating listing details…
        </p>
      ) : null}

      <section className={`grid gap-10 transition-opacity duration-300 lg:grid-cols-[minmax(0,1fr)_360px] ${isFetching ? 'opacity-90' : ''}`}>
        <div className="space-y-8">
          <PropertyGallery images={property.media.gallery} title={property.title} videoUrl={property.media.videoUrl} />

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {property.computed.displayBadges.map((badge) => (
                <BadgePill key={badge} badge={badge} />
              ))}
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">
                  {property.location.city} • {property.propertyType}
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-6xl">{property.title}</h1>
                <p className="mt-4 flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <FmdGoodOutlinedIcon fontSize="small" />
                  {property.location.address}
                </p>
              </div>
              <div className="rounded-[28px] border border-[var(--color-border)] px-6 py-5 text-right">
                <div className="text-4xl font-semibold tracking-[-0.04em]">
                  {priceDisplay ?? formatCurrency(property.computed.priceTotal, 'en-US', property.pricing.currency)}
                  {!priceDisplay ? getPricePeriodLabel(property.dealType, property.pricing.pricePeriod) : null}
                </div>
                {!priceDisplay ? (
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    {formatCurrency(property.computed.pricePerM2, 'en-US', property.pricing.currency)}
                    {getPricePerM2Label(property.dealType, property.pricing.pricePeriod)} • {formatArea(property.computed.areaM2)}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{formatArea(property.computed.areaM2)}</p>
                )}
                {property.computed.discountPercentage ? (
                  <p className="mt-2 text-sm font-medium text-emerald-500">
                    {property.computed.discountPercentage}% below previous asking price
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <PropertyOverview property={property} />

          <div className="surface-card rounded-[32px] p-8">
            <h2 className="text-3xl font-semibold tracking-[-0.04em]">Description</h2>
            <div className="prose prose-lg mt-6 max-w-none text-[var(--color-text-secondary)] [&_p]:mb-5">
              <ReactMarkdown>{property.description}</ReactMarkdown>
            </div>
          </div>
        </div>

        <aside className="surface-card h-fit rounded-[32px] p-7">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">Contact advisor</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">Request a private consultation</h2>
          <p className="mt-4 text-[var(--color-text-secondary)]">
            The inquiry opens your mail client with the property title, URL, and listing ID prefilled.
          </p>
          <div className="mt-8 space-y-4 rounded-[24px] border border-[var(--color-border)] p-5">
            <div className="flex items-center justify-between text-sm text-[var(--color-text-secondary)]">
              <span>Property ID</span>
              <span className="font-medium text-[var(--color-text-primary)]">{property.slug}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-[var(--color-text-secondary)]">
              <span>Deal type</span>
              <span className="font-medium capitalize text-[var(--color-text-primary)]">{property.dealType}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-[var(--color-text-secondary)]">
              <span>Status</span>
              <span className="font-medium capitalize text-[var(--color-text-primary)]">{property.computed.status}</span>
            </div>
          </div>

          <Button
            className="!mt-8 min-h-[54px] w-full rounded-[18px]"
            href={createPropertyInquiryMailto(property)}
            startIcon={<EmailRoundedIcon />}
            variant="contained"
          >
            Email the agency
          </Button>
        </aside>
      </section>
    </PageTransition>
  )
}
