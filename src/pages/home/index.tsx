import EastRoundedIcon from '@mui/icons-material/EastRounded'
import { Link } from 'react-router-dom'

import { SeoHead } from '@/shared/seo/SeoHead'
import { useProperties } from '@/shared/lib/useProperties'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'
import { SectionHeading } from '@/shared/ui/SectionHeading/SectionHeading'
import { ContactCta } from '@/widgets/contact-cta/ui/ContactCta'
import { FeaturedProperties } from '@/widgets/featured-properties/ui/FeaturedProperties'
import { HeroSearch } from '@/widgets/hero-search/ui/HeroSearch'
import { PropertyGrid } from '@/widgets/property-grid/ui/PropertyGrid'

export function HomePage() {
  const { properties, isLoading, isFetching } = useProperties()
  const featuredProperties = properties.filter((property) =>
    property.computed.displayBadges.some((badge) => badge === 'FEATURED' || badge === 'PREMIUM'),
  )
  const luxuryCollection = properties.slice(0, 3)

  return (
    <PageTransition>
      <SeoHead
        title="Luxe Estates | Signature Real Estate Collection"
        description="Luxury real estate agency website with premium apartments, villas, offices, and commercial properties managed in Supabase."
        pathname="/"
      />

      <section className="relative overflow-hidden rounded-[36px] border border-white/10 px-6 py-10 md:px-10 md:py-14 xl:py-20">
        <div className="absolute inset-0">
          <img
            alt="Luxury residence interior"
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80"
          />
          <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
        </div>

        <div className="relative z-10 max-w-5xl">
          <p className="text-xs uppercase tracking-[0.42em] text-white/80">Luxury real estate agency</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-0.06em] text-white md:text-5xl xl:text-6xl 2xl:text-7xl">
            Distinctive homes and investment assets curated for decisive buyers.
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/78 md:text-xl">
            Browse a refined portfolio of premium residences, offices, and commercial opportunities managed through
            a modern editorial workflow.
          </p>
          <div className="mt-5 md:mt-6">
            <HeroSearch properties={properties} />
          </div>
          <div className="mt-4 md:mt-5">
            <Link
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-white/10"
              to="/listing"
            >
              Explore full collection
              <EastRoundedIcon fontSize="small" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10 space-y-6 md:mt-14 xl:mt-20 xl:space-y-8">
        <SectionHeading
          eyebrow="Luxury collection"
          title="Properties selected for architecture, discretion, and exceptional positioning."
          description="Every listing is presented with complete pricing, SEO-ready content, and editorially managed media."
        />
        <PropertyGrid
          isFetching={isFetching && !isLoading && luxuryCollection.length > 0}
          isLoading={isLoading}
          properties={luxuryCollection}
        />
      </section>

      <section className="mt-10 md:mt-14 xl:mt-20">
        <FeaturedProperties isLoading={isLoading} properties={featuredProperties} />
      </section>

      <section className="mt-10 md:mt-14 xl:mt-20">
        <ContactCta />
      </section>
    </PageTransition>
  )
}
