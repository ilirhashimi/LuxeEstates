import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import { IconButton } from '@mui/material'
import { useRef } from 'react'

import type { Property } from '@/entities/property/model/types'
import { SectionHeading } from '@/shared/ui/SectionHeading/SectionHeading'
import { PropertyCard } from '@/shared/ui/PropertyCard/PropertyCard'
import { PropertyCardSkeleton } from '@/shared/ui/Skeletons/PropertyCardSkeleton'

type FeaturedPropertiesProps = {
  properties: Property[]
  isLoading?: boolean
}

export function FeaturedProperties({ properties, isLoading = false }: FeaturedPropertiesProps) {
  const sliderRef = useRef<HTMLDivElement | null>(null)

  const scrollByOffset = (offset: number) => {
    sliderRef.current?.scrollBy({
      left: offset,
      behavior: 'smooth',
    })
  }

  if (isLoading) {
    return (
      <section className="space-y-5 xl:space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured collection"
            title="Signature properties selected for location, architecture, and long-term value."
          />
          <div className="flex gap-3">
            <IconButton
              aria-label="Scroll featured properties left"
              className="border border-[var(--color-border)] bg-transparent text-[var(--color-text-primary)]"
              disabled
            >
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton
              aria-label="Scroll featured properties right"
              className="border border-[var(--color-border)] bg-transparent text-[var(--color-text-primary)]"
              disabled
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          </div>
        </div>

        <div className="flex snap-x gap-6 overflow-x-auto pb-4 [scrollbar-width:none]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="min-w-[300px] snap-start md:min-w-[360px] xl:min-w-[420px]">
              <PropertyCardSkeleton />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="space-y-5 xl:space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Featured collection"
          title="Signature properties selected for location, architecture, and long-term value."
        />
        <div className="flex gap-3">
          <IconButton
            aria-label="Scroll featured properties left"
            className="border border-[var(--color-border)] bg-transparent text-[var(--color-text-primary)]"
            onClick={() => scrollByOffset(-380)}
          >
            <ChevronLeftRoundedIcon />
          </IconButton>
          <IconButton
            aria-label="Scroll featured properties right"
            className="border border-[var(--color-border)] bg-transparent text-[var(--color-text-primary)]"
            onClick={() => scrollByOffset(380)}
          >
            <ChevronRightRoundedIcon />
          </IconButton>
        </div>
      </div>

      <div ref={sliderRef} className="flex snap-x gap-6 overflow-x-auto pb-4 [scrollbar-width:none]">
        {properties.map((property) => (
          <div key={property.id} className="min-w-[300px] snap-start md:min-w-[360px] xl:min-w-[420px]">
            <PropertyCard property={property} />
          </div>
        ))}
      </div>
    </section>
  )
}
