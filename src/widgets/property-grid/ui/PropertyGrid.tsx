import clsx from 'clsx'

import type { Property } from '@/entities/property/model/types'
import { PropertyCard } from '@/shared/ui/PropertyCard/PropertyCard'
import { PropertyCardSkeleton } from '@/shared/ui/Skeletons/PropertyCardSkeleton'

type PropertyGridProps = {
  properties: Property[]
  /** First load — show skeleton placeholders. Same as TanStack Query `isLoading`. */
  isLoading?: boolean
  /** Background refetch — soften grid and hint that data is syncing. Uses `isFetching` when stale data exists. */
  isFetching?: boolean
}

export function PropertyGrid({ properties, isLoading = false, isFetching = false }: PropertyGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <PropertyCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="surface-card rounded-[28px] px-8 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">No properties found</p>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Refine your filters</h3>
        <p className="mx-auto mt-4 max-w-xl text-[var(--color-text-secondary)]">
          Try widening your price range or adjusting the city, type, and deal criteria to reveal more residences.
        </p>
      </div>
    )
  }

  return (
    <div className="relative space-y-2">
      {isFetching ? (
        <p className="text-right text-xs uppercase tracking-[0.28em] text-[var(--color-secondary)] [font-variant-numeric:tabular-nums]">
          Updating catalog…
        </p>
      ) : null}
      <div
        aria-busy={isFetching ? true : undefined}
        className={clsx('grid gap-6 transition-opacity duration-300 md:grid-cols-2 xl:grid-cols-3', isFetching && 'opacity-90')}
      >
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  )
}
