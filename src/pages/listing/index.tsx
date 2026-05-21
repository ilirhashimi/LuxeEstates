import { Button } from '@mui/material'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { useQueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { dealTypes, propertyTypes, type PropertySortOption } from '@/entities/property/model/types'
import { defaultPropertyFilters, type PropertyFilters } from '@/features/property-filters/model/types'
import { getFilterOptions, selectVisibleProperties } from '@/features/property-filters/model/selectors'
import { propertyQueryKeys } from '@/shared/api/query/property-queries'
import { useListingProperties, useProperties } from '@/shared/lib/useProperties'
import { SeoHead } from '@/shared/seo/SeoHead'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'
import { SectionHeading } from '@/shared/ui/SectionHeading/SectionHeading'
import { PropertyFiltersSidebar } from '@/widgets/property-filters/ui/PropertyFiltersSidebar'
import { PropertyGrid } from '@/widgets/property-grid/ui/PropertyGrid'

const sortOptions = ['newest', 'price-asc', 'price-desc'] as const satisfies readonly PropertySortOption[]

function isOneOf<T extends readonly string[]>(values: T, value: string | null): value is T[number] {
  return value !== null && values.includes(value)
}

function parseNullableNumberParam(searchParams: URLSearchParams, key: string) {
  const value = searchParams.get(key)
  if (value === null || value.trim() === '') return null

  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function parseNullableBooleanParam(searchParams: URLSearchParams, key: string) {
  const value = searchParams.get(key)
  if (value === 'true') return true
  if (value === 'false') return false
  return null
}

function appendNumberParam(searchParams: URLSearchParams, key: string, value: number | null) {
  if (value !== null) {
    searchParams.set(key, String(value))
  }
}

function getInitialFilters(searchParams: URLSearchParams): PropertyFilters {
  const propertyType = searchParams.get('propertyType')
  const dealType = searchParams.get('dealType')

  return {
    ...defaultPropertyFilters,
    city: searchParams.get('city') || 'all',
    propertyType: isOneOf(propertyTypes, propertyType) ? propertyType : 'all',
    dealType: isOneOf(dealTypes, dealType) ? dealType : 'all',
    priceTotalRange: [
      parseNullableNumberParam(searchParams, 'priceMin'),
      parseNullableNumberParam(searchParams, 'priceMax'),
    ],
    pricePerM2Range: [
      parseNullableNumberParam(searchParams, 'ppmMin'),
      parseNullableNumberParam(searchParams, 'ppmMax'),
    ],
    areaRange: [
      parseNullableNumberParam(searchParams, 'areaMin'),
      parseNullableNumberParam(searchParams, 'areaMax'),
    ],
    rooms: parseNullableNumberParam(searchParams, 'rooms'),
    bedrooms: parseNullableNumberParam(searchParams, 'bedrooms'),
    bathrooms: parseNullableNumberParam(searchParams, 'bathrooms'),
    furnished: parseNullableBooleanParam(searchParams, 'furnished'),
    parking: parseNullableBooleanParam(searchParams, 'parking'),
  }
}

function getInitialSort(searchParams: URLSearchParams): PropertySortOption {
  const sort = searchParams.get('sort')
  return isOneOf(sortOptions, sort) ? sort : 'newest'
}

function serializeListingState(filters: PropertyFilters, sortBy: PropertySortOption) {
  const next = new URLSearchParams()

  if (filters.city !== 'all') next.set('city', filters.city)
  if (filters.propertyType !== 'all') next.set('propertyType', filters.propertyType)
  if (filters.dealType !== 'all') next.set('dealType', filters.dealType)
  appendNumberParam(next, 'priceMin', filters.priceTotalRange[0])
  appendNumberParam(next, 'priceMax', filters.priceTotalRange[1])
  appendNumberParam(next, 'ppmMin', filters.pricePerM2Range[0])
  appendNumberParam(next, 'ppmMax', filters.pricePerM2Range[1])
  appendNumberParam(next, 'areaMin', filters.areaRange[0])
  appendNumberParam(next, 'areaMax', filters.areaRange[1])
  appendNumberParam(next, 'rooms', filters.rooms)
  appendNumberParam(next, 'bedrooms', filters.bedrooms)
  appendNumberParam(next, 'bathrooms', filters.bathrooms)
  if (filters.furnished !== null) next.set('furnished', String(filters.furnished))
  if (filters.parking !== null) next.set('parking', String(filters.parking))
  if (sortBy !== 'newest') next.set('sort', sortBy)

  return next
}

export function ListingPage() {
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchParamsKey = searchParams.toString()
  const catalog = useProperties()
  const filters = useMemo(() => getInitialFilters(new URLSearchParams(searchParamsKey)), [searchParamsKey])
  const sortBy = useMemo(() => getInitialSort(new URLSearchParams(searchParamsKey)), [searchParamsKey])
  const {
    properties,
    isLoading,
    isFetching,
    error,
  } = useListingProperties(filters)

  const filterOptions = useMemo(() => getFilterOptions(catalog.properties), [catalog.properties])
  const connectionError = error ?? catalog.error

  const visibleProperties = useMemo(
    () => selectVisibleProperties(properties, filters, sortBy),
    [filters, properties, sortBy],
  )

  const handleFilterChange = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    setSearchParams(
      serializeListingState(
        {
          ...filters,
          [key]: value,
        },
        sortBy,
      ),
      { replace: true },
    )
  }

  const handleRangeChange = (
    key: 'priceTotalRange' | 'pricePerM2Range' | 'areaRange',
    index: 0 | 1,
    value: number | null,
  ) => {
    const nextRange = [...filters[key]] as [number | null, number | null]
    nextRange[index] = value

    setSearchParams(serializeListingState({ ...filters, [key]: nextRange }, sortBy), { replace: true })
  }

  const handleReset = () => {
    setSearchParams(serializeListingState(defaultPropertyFilters, 'newest'), { replace: true })
  }

  return (
    <PageTransition>
      <SeoHead
        title="Property Listings | Luxe Estates"
        description="Explore curated luxury listings—filters drive the listing view while facet ranges stay synced to your full portfolio."
        pathname="/listing"
      />

      <section className="space-y-4">
        <SectionHeading
          eyebrow="Property catalog"
          title="Search the full collection with precise pricing and lifestyle filters."
          description={`Showing ${visibleProperties.length} properties across ${filterOptions.cities.length} cities.`}
        />
        {connectionError ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-amber-500/35 bg-amber-500/10 px-5 py-4 text-[var(--color-text-primary)]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-800/90 dark:text-amber-200/90">Connectivity</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {connectionError}
              </p>
              {isFetching || catalog.isFetching ? (
                <p className="mt-2 text-xs tracking-wide text-[var(--color-secondary)]">Refreshing data…</p>
              ) : null}
            </div>
            <Button
              className="!min-h-[44px] shrink-0 !rounded-[16px]"
              disabled={isFetching || catalog.isFetching}
              onClick={() =>
                void queryClient.invalidateQueries({ queryKey: propertyQueryKeys.all })
              }
              startIcon={<RefreshRoundedIcon />}
              variant="outlined"
            >
              Retry
            </Button>
          </div>
        ) : null}
      </section>

      <section className="mt-10 grid gap-8 xl:grid-cols-[340px_minmax(0,1fr)] xl:items-start">
        <PropertyFiltersSidebar
          cityOptions={filterOptions.cities}
          filters={filters}
          onFilterChange={handleFilterChange}
          onRangeChange={handleRangeChange}
          onReset={handleReset}
          onSortChange={(nextSort) => setSearchParams(serializeListingState(filters, nextSort), { replace: true })}
          sortBy={sortBy}
        />
        <PropertyGrid
          isFetching={isFetching && !isLoading && visibleProperties.length > 0}
          isLoading={isLoading}
          properties={visibleProperties}
        />
      </section>
    </PageTransition>
  )
}
