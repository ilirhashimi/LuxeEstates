import type { Property } from '@/entities/property/model/types'
import { formatArea, formatLabel } from '@/shared/lib/formatters'

type PropertyOverviewProps = {
  property: Property
}

const detailFields = [
  ['Property type', (property: Property) => formatLabel(property.propertyType)],
  ['Deal type', (property: Property) => formatLabel(property.dealType)],
  ['Area', (property: Property) => formatArea(property.computed.areaM2)],
  ['Rooms', (property: Property) => property.details.rooms || 'N/A'],
  ['Bedrooms', (property: Property) => property.details.bedrooms || 'N/A'],
  ['Bathrooms', (property: Property) => property.details.bathrooms || 'N/A'],
  ['Floor', (property: Property) => property.details.floor || 'N/A'],
  ['Total floors', (property: Property) => property.details.totalFloors || 'N/A'],
  ['Year built', (property: Property) => property.details.yearBuilt || 'N/A'],
  ['Parking', (property: Property) => (property.details.parking ? 'Yes' : 'No')],
  ['Furnished', (property: Property) => (property.details.furnished ? 'Yes' : 'No')],
  ['Heating', (property: Property) => property.details.heatingType || 'N/A'],
  ['Energy class', (property: Property) => property.details.energyClass || 'N/A'],
] as const

export function PropertyOverview({ property }: PropertyOverviewProps) {
  return (
    <div className="surface-card rounded-[32px] p-8">
      <h2 className="text-3xl font-semibold tracking-[-0.04em]">Property facts</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {detailFields.map(([label, getValue]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-[22px] border border-[var(--color-border)] px-5 py-4"
          >
            <span className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">{label}</span>
            <span className="font-medium text-[var(--color-text-primary)]">{getValue(property)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
