import { Button, FormControlLabel, MenuItem, Switch, TextField } from '@mui/material'

import { dealTypes, propertyTypes, type PropertySortOption } from '@/entities/property/model/types'
import type { PropertyFilters } from '@/features/property-filters/model/types'

type PropertyFiltersSidebarProps = {
  filters: PropertyFilters
  sortBy: PropertySortOption
  cityOptions: string[]
  onFilterChange: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void
  onRangeChange: (
    key: 'priceTotalRange' | 'pricePerM2Range' | 'areaRange',
    index: 0 | 1,
    value: number | null,
  ) => void
  onSortChange: (value: PropertySortOption) => void
  onReset: () => void
}

function parseNullableNumber(value: string) {
  if (!value.trim()) {
    return null
  }

  const parsed = Number(value)

  return Number.isNaN(parsed) ? null : parsed
}

export function PropertyFiltersSidebar({
  filters,
  sortBy,
  cityOptions,
  onFilterChange,
  onRangeChange,
  onSortChange,
  onReset,
}: PropertyFiltersSidebarProps) {
  return (
    <aside className="surface-card rounded-[28px] p-6 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-secondary)]">Filters</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">Refine collection</h2>
        </div>
        <Button onClick={onReset}>Reset</Button>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-4">
          <TextField
            select
            label="City"
            value={filters.city}
            onChange={(event) => onFilterChange('city', event.target.value)}
          >
            <MenuItem value="all">All cities</MenuItem>
            {cityOptions.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Property type"
            value={filters.propertyType}
            onChange={(event) => onFilterChange('propertyType', event.target.value as PropertyFilters['propertyType'])}
          >
            <MenuItem value="all">All types</MenuItem>
            {propertyTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Deal type"
            value={filters.dealType}
            onChange={(event) => onFilterChange('dealType', event.target.value as PropertyFilters['dealType'])}
          >
            <MenuItem value="all">All deals</MenuItem>
            {dealTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Sorting"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as PropertySortOption)}
          >
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="price-asc">Price low to high</MenuItem>
            <MenuItem value="price-desc">Price high to low</MenuItem>
          </TextField>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Min total"
            type="number"
            value={filters.priceTotalRange[0] ?? ''}
            onChange={(event) => onRangeChange('priceTotalRange', 0, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Max total"
            type="number"
            value={filters.priceTotalRange[1] ?? ''}
            onChange={(event) => onRangeChange('priceTotalRange', 1, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Min / m2"
            type="number"
            value={filters.pricePerM2Range[0] ?? ''}
            onChange={(event) => onRangeChange('pricePerM2Range', 0, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Max / m2"
            type="number"
            value={filters.pricePerM2Range[1] ?? ''}
            onChange={(event) => onRangeChange('pricePerM2Range', 1, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Min area"
            type="number"
            value={filters.areaRange[0] ?? ''}
            onChange={(event) => onRangeChange('areaRange', 0, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Max area"
            type="number"
            value={filters.areaRange[1] ?? ''}
            onChange={(event) => onRangeChange('areaRange', 1, parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Rooms"
            type="number"
            value={filters.rooms ?? ''}
            onChange={(event) => onFilterChange('rooms', parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Bedrooms"
            type="number"
            value={filters.bedrooms ?? ''}
            onChange={(event) => onFilterChange('bedrooms', parseNullableNumber(event.target.value))}
          />
          <TextField
            label="Bathrooms"
            type="number"
            value={filters.bathrooms ?? ''}
            onChange={(event) => onFilterChange('bathrooms', parseNullableNumber(event.target.value))}
          />
        </div>

        <div className="space-y-2 rounded-[24px] border border-[var(--color-border)] p-4">
          <FormControlLabel
            control={
              <Switch
                checked={filters.furnished === true}
                onChange={(_, checked) => onFilterChange('furnished', checked ? true : null)}
              />
            }
            label="Furnished only"
          />
          <FormControlLabel
            control={
              <Switch
                checked={filters.parking === true}
                onChange={(_, checked) => onFilterChange('parking', checked ? true : null)}
              />
            }
            label="Parking only"
          />
        </div>
      </div>
    </aside>
  )
}
