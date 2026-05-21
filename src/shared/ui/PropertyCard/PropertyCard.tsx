import SquareFootRoundedIcon from '@mui/icons-material/SquareFootRounded'
import HotelRoundedIcon from '@mui/icons-material/HotelRounded'
import BathtubRoundedIcon from '@mui/icons-material/BathtubRounded'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { getPriceDisplayLabel, getPricePeriodLabel, getPricePerM2Label } from '@/entities/property/model/price'
import type { Property } from '@/entities/property/model/types'
import { formatCurrency, formatNumber } from '@/shared/lib/formatters'
import { BadgePill } from '@/shared/ui/BadgePill/BadgePill'

type PropertyCardProps = {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const priceDisplay = getPriceDisplayLabel(property.pricing)

  return (
    <motion.article
      className="group surface-card overflow-hidden rounded-[28px]"
      transition={{ duration: 0.22 }}
      whileHover={{ y: -8 }}
    >
      <Link to={`/properties/${property.slug}`} className="block">
        <div className="relative h-72 overflow-hidden">
          <img
            alt={property.title}
            className="property-image h-full w-full object-cover"
            loading="lazy"
            src={property.media.thumbnail}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
          <div className="absolute left-5 top-5 flex gap-2">
            {property.computed.displayBadges.map((badge) => (
              <BadgePill key={badge} badge={badge} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 p-6">
          {/* Location + deal type */}
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-secondary)]">
            {property.location.city} • {property.dealType}
          </p>

          {/* Title + address — clamped so all cards share the same text block height */}
          <div>
            <h3 className="line-clamp-2 text-xl font-semibold leading-snug tracking-[-0.03em] text-[var(--color-text-primary)]">
              {property.title}
            </h3>
            <p className="mt-1.5 line-clamp-1 text-sm text-[var(--color-text-secondary)]">
              {property.location.address}
            </p>
          </div>

          {/* Price row — always on its own line, never competing with title width */}
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-2xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]">
              {priceDisplay ?? formatCurrency(property.computed.priceTotal, 'en-US', property.pricing.currency)}
              {!priceDisplay ? getPricePeriodLabel(property.dealType, property.pricing.pricePeriod) : null}
            </span>
            {!priceDisplay ? (
              <span className="shrink-0 text-sm text-[var(--color-text-secondary)]">
                {formatCurrency(property.computed.pricePerM2, 'en-US', property.pricing.currency)}
                {getPricePerM2Label(property.dealType, property.pricing.pricePeriod)}
              </span>
            ) : null}
          </div>

          {/* Stats — number large on top, short label below; numbers are never long enough to wrap */}
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center rounded-2xl border border-[var(--color-border)] px-2 py-3">
              <span className="text-base font-semibold text-[var(--color-text-primary)]">
                {formatNumber(property.computed.areaM2)}
              </span>
              <SquareFootRoundedIcon className="mt-1 text-[var(--color-secondary)]" style={{ fontSize: 14 }} />
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-[var(--color-border)] px-2 py-3">
              <span className="text-base font-semibold text-[var(--color-text-primary)]">
                {property.details.bedrooms || property.details.rooms || 0}
              </span>
              <HotelRoundedIcon className="mt-1 text-[var(--color-secondary)]" style={{ fontSize: 14 }} />
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-[var(--color-border)] px-2 py-3">
              <span className="text-base font-semibold text-[var(--color-text-primary)]">
                {property.details.bathrooms || 0}
              </span>
              <BathtubRoundedIcon className="mt-1 text-[var(--color-secondary)]" style={{ fontSize: 14 }} />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
