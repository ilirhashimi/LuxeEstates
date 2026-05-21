import { Alert, Button, Checkbox, FormControlLabel, MenuItem, TextField } from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { useState } from 'react'

import type { Property } from '@/entities/property/model/types'
import {
  dealTypes,
  pricePeriods,
  pricingBases,
  propertyBadges,
  propertyTypes,
  type DealType,
  type PricePeriod,
  type PricingBasis,
  type PropertyBadge,
  type PropertyType,
} from '@/entities/property/model/types'
import { invalidatePropertyListQueries } from '@/shared/api/query/property-queries'
import {
  createAdminProperty,
  deleteAdminProperty,
  getAdminProperties,
  type PropertyAdminInput,
  updateAdminProperty,
} from '@/shared/api/supabase/propertyService'
import { getErrorMessage } from '@/shared/lib/errors'
import { useAdminSession } from '@/shared/lib/useAdminSession'
import { SeoHead } from '@/shared/seo/SeoHead'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'

const adminPropertyQueryKey = ['admin', 'properties'] as const

type PropertyFormState = {
  title: string
  slug: string
  propertyType: PropertyType
  dealType: DealType
  city: string
  address: string
  latitude: string
  longitude: string
  priceTotal: string
  pricePerM2: string
  areaM2: string
  oldPrice: string
  currency: string
  pricingBasis: PricingBasis
  pricePeriod: PricePeriod
  badges: PropertyBadge[]
  rooms: string
  bedrooms: string
  bathrooms: string
  floor: string
  totalFloors: string
  yearBuilt: string
  parking: boolean
  furnished: boolean
  heatingType: string
  energyClass: string
  thumbnailUrl: string
  galleryUrls: string
  videoUrl: string
  description: string
  metaTitle: string
  metaDescription: string
  shareImage: string
  publishedAt: string
}

const emptyForm: PropertyFormState = {
  title: '',
  slug: '',
  propertyType: 'apartment',
  dealType: 'sale',
  city: '',
  address: '',
  latitude: '',
  longitude: '',
  priceTotal: '',
  pricePerM2: '',
  areaM2: '',
  oldPrice: '',
  currency: 'EUR',
  pricingBasis: 'total',
  pricePeriod: 'month',
  badges: [],
  rooms: '',
  bedrooms: '',
  bathrooms: '',
  floor: '',
  totalFloors: '',
  yearBuilt: '',
  parking: false,
  furnished: false,
  heatingType: '',
  energyClass: '',
  thumbnailUrl: '',
  galleryUrls: '',
  videoUrl: '',
  description: '',
  metaTitle: '',
  metaDescription: '',
  shareImage: '',
  publishedAt: '',
}

function toOptionalNumber(value: string) {
  if (!value.trim()) return undefined

  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

function toRequiredNumber(value: string) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function toDateTimeLocal(value: string | undefined) {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

function fromDateTimeLocal(value: string) {
  return value ? new Date(value).toISOString() : null
}

function propertyToForm(property: Property): PropertyFormState {
  return {
    title: property.title,
    slug: property.slug,
    propertyType: property.propertyType,
    dealType: property.dealType,
    city: property.location.city,
    address: property.location.address,
    latitude: property.location.latitude?.toString() ?? '',
    longitude: property.location.longitude?.toString() ?? '',
    priceTotal: property.pricing.priceTotal?.toString() ?? '',
    pricePerM2: property.pricing.pricePerM2?.toString() ?? '',
    areaM2: property.pricing.areaM2.toString(),
    oldPrice: property.pricing.oldPrice?.toString() ?? '',
    currency: property.pricing.currency,
    pricingBasis: property.pricing.pricingBasis,
    pricePeriod: property.pricing.pricePeriod ?? 'month',
    badges: property.badges,
    rooms: property.details.rooms?.toString() ?? '',
    bedrooms: property.details.bedrooms?.toString() ?? '',
    bathrooms: property.details.bathrooms?.toString() ?? '',
    floor: property.details.floor?.toString() ?? '',
    totalFloors: property.details.totalFloors?.toString() ?? '',
    yearBuilt: property.details.yearBuilt?.toString() ?? '',
    parking: property.details.parking ?? false,
    furnished: property.details.furnished ?? false,
    heatingType: property.details.heatingType ?? '',
    energyClass: property.details.energyClass ?? '',
    thumbnailUrl: property.media.thumbnail,
    galleryUrls: property.media.gallery.join('\n'),
    videoUrl: property.media.videoUrl ?? '',
    description: property.description,
    metaTitle: property.seo.metaTitle,
    metaDescription: property.seo.metaDescription,
    shareImage: property.seo.shareImage ?? '',
    publishedAt: toDateTimeLocal(property.publishedAt),
  }
}

function formToInput(form: PropertyFormState): PropertyAdminInput {
  const galleryUrls = form.galleryUrls
    .split('\n')
    .map((url) => url.trim())
    .filter(Boolean)

  return {
    title: form.title,
    slug: form.slug,
    propertyType: form.propertyType,
    dealType: form.dealType,
    city: form.city,
    address: form.address,
    latitude: toOptionalNumber(form.latitude),
    longitude: toOptionalNumber(form.longitude),
    priceTotal: toOptionalNumber(form.priceTotal),
    pricePerM2: toOptionalNumber(form.pricePerM2),
    areaM2: toRequiredNumber(form.areaM2),
    oldPrice: toOptionalNumber(form.oldPrice),
    currency: form.currency,
    pricingBasis: form.pricingBasis,
    pricePeriod: form.dealType === 'rent' ? form.pricePeriod : undefined,
    badges: form.badges,
    rooms: toOptionalNumber(form.rooms),
    bedrooms: toOptionalNumber(form.bedrooms),
    bathrooms: toOptionalNumber(form.bathrooms),
    floor: toOptionalNumber(form.floor),
    totalFloors: toOptionalNumber(form.totalFloors),
    yearBuilt: toOptionalNumber(form.yearBuilt),
    parking: form.parking,
    furnished: form.furnished,
    heatingType: form.heatingType,
    energyClass: form.energyClass,
    thumbnailUrl: form.thumbnailUrl,
    galleryUrls,
    videoUrl: form.videoUrl,
    description: form.description,
    metaTitle: form.metaTitle,
    metaDescription: form.metaDescription,
    shareImage: form.shareImage,
    publishedAt: fromDateTimeLocal(form.publishedAt),
  }
}

function validateInput(input: PropertyAdminInput) {
  if (!input.title.trim()) return 'Title is required.'
  if (!input.slug.trim()) return 'Slug is required.'
  if (!input.city.trim()) return 'City is required.'
  if (!input.address.trim()) return 'Address is required.'
  if (input.areaM2 <= 0) return 'Area must be greater than zero.'
  if (input.dealType === 'sale' && input.pricePeriod) return 'Sale listings cannot have a rent period.'
  if (input.dealType === 'rent' && input.pricingBasis !== 'on_request' && !input.pricePeriod) return 'Rent listings need a price period.'
  if (input.pricingBasis === 'total' && !input.priceTotal) return 'Add a total price for total-based pricing.'
  if (input.pricingBasis === 'per_m2' && !input.pricePerM2) return 'Add a price per m² for per m² pricing.'
  if (!input.description.trim()) return 'Markdown description is required.'
  if (input.galleryUrls.length === 0 && !input.thumbnailUrl?.trim()) return 'Add at least one gallery or thumbnail image URL.'
  return null
}

export function AdminPropertiesPage() {
  const queryClient = useQueryClient()
  const { signOut, user } = useAdminSession()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [form, setForm] = useState<PropertyFormState>(emptyForm)
  const [formError, setFormError] = useState<string | null>(null)

  const propertiesQuery = useQuery({
    queryKey: adminPropertyQueryKey,
    queryFn: getAdminProperties,
  })

  const invalidateAdminAndPublicProperties = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: adminPropertyQueryKey }),
      invalidatePropertyListQueries(queryClient),
    ])
  }

  const createMutation = useMutation({
    mutationFn: createAdminProperty,
    onSuccess: async (created) => {
      setSelectedId(created.id)
      setForm(propertyToForm(created))
      await invalidateAdminAndPublicProperties()
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: PropertyAdminInput }) => updateAdminProperty(id, input),
    onSuccess: invalidateAdminAndPublicProperties,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteAdminProperty,
    onSuccess: async () => {
      setSelectedId(null)
      await invalidateAdminAndPublicProperties()
    },
  })

  const isMutating = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending
  const mutationError = createMutation.error ?? updateMutation.error ?? deleteMutation.error

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const input = formToInput(form)
    const validationError = validateInput(input)

    if (validationError) {
      setFormError(validationError)
      return
    }

    setFormError(null)

    if (selectedId) {
      updateMutation.mutate({ id: selectedId, input })
    } else {
      createMutation.mutate(input)
    }
  }

  const handleBadgeToggle = (badge: PropertyBadge, checked: boolean) => {
    setForm((current) => ({
      ...current,
      badges: checked ? [...current.badges, badge] : current.badges.filter((item) => item !== badge),
    }))
  }

  const handleSelectProperty = (property: Property) => {
    setSelectedId(property.id)
    setForm(propertyToForm(property))
    setFormError(null)
  }

  const handleNewProperty = () => {
    setSelectedId(null)
    setForm(emptyForm)
    setFormError(null)
  }

  return (
    <PageTransition>
      <SeoHead
        title="Admin Properties | Luxe Estates"
        description="Create and manage Luxe Estates property listings."
        pathname="/admin/properties"
      />

      <section className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">Admin panel</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Property management</h1>
            <p className="mt-3 text-[var(--color-text-secondary)]">
              Signed in as {user?.email}. Changes write directly to Supabase and refresh catalog queries.
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleNewProperty} variant="outlined">
              New property
            </Button>
            <Button color="inherit" onClick={() => void signOut()} variant="text">
              Sign out
            </Button>
          </div>
        </div>

        {propertiesQuery.error ? (
          <Alert severity="error">{getErrorMessage(propertiesQuery.error, 'Unable to load admin properties.')}</Alert>
        ) : null}
        {mutationError ? <Alert severity="error">{getErrorMessage(mutationError, 'Unable to save property.')}</Alert> : null}
        {formError ? <Alert severity="warning">{formError}</Alert> : null}

        <div className="grid gap-8 xl:grid-cols-[minmax(280px,380px)_minmax(0,1fr)]">
          <aside className="surface-card h-fit rounded-[28px] p-5">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Listings</h2>
            <div className="mt-5 space-y-3">
              {propertiesQuery.isLoading ? <p className="text-sm text-[var(--color-text-secondary)]">Loading…</p> : null}
              {propertiesQuery.data?.map((property) => (
                <button
                  key={property.id}
                  className={`w-full rounded-[20px] border px-4 py-3 text-left transition ${
                    selectedId === property.id ? 'border-[var(--color-secondary)]' : 'border-[var(--color-border)]'
                  }`}
                  type="button"
                  onClick={() => handleSelectProperty(property)}
                >
                  <span className="block font-medium text-[var(--color-text-primary)]">{property.title}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                    {property.location.city} • {property.dealType} • {property.computed.status}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <form className="surface-card rounded-[28px] p-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-secondary)]">
                  {selectedId ? 'Edit listing' : 'Create listing'}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
                  {selectedId ? form.title || 'Selected property' : 'New property'}
                </h2>
              </div>
              {selectedId ? (
                <Button color="error" disabled={isMutating} onClick={() => deleteMutation.mutate(selectedId)} variant="outlined">
                  Delete
                </Button>
              ) : null}
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <TextField required label="Title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
              <TextField required label="Slug" value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} />
              <TextField select label="Property type" value={form.propertyType} onChange={(event) => setForm({ ...form, propertyType: event.target.value as PropertyType })}>
                {propertyTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
              <TextField select label="Deal type" value={form.dealType} onChange={(event) => setForm({ ...form, dealType: event.target.value as DealType })}>
                {dealTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
              <TextField select label="Pricing basis" value={form.pricingBasis} onChange={(event) => setForm({ ...form, pricingBasis: event.target.value as PricingBasis })}>
                {pricingBases.map((basis) => (
                  <MenuItem key={basis} value={basis}>
                    {basis === 'per_m2' ? 'per m²' : basis.replace('_', ' ')}
                  </MenuItem>
                ))}
              </TextField>
              <TextField label="Currency" value={form.currency} onChange={(event) => setForm({ ...form, currency: event.target.value.toUpperCase() })} />
              {form.dealType === 'rent' && form.pricingBasis !== 'on_request' ? (
                <TextField select label="Rent period" value={form.pricePeriod} onChange={(event) => setForm({ ...form, pricePeriod: event.target.value as PricePeriod })}>
                  {pricePeriods.map((period) => (
                    <MenuItem key={period} value={period}>
                      {period}
                    </MenuItem>
                  ))}
                </TextField>
              ) : null}
              <TextField required label="City" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
              <TextField required label="Address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
              <TextField label="Latitude" type="number" value={form.latitude} onChange={(event) => setForm({ ...form, latitude: event.target.value })} />
              <TextField label="Longitude" type="number" value={form.longitude} onChange={(event) => setForm({ ...form, longitude: event.target.value })} />
              <TextField label="Total price / rent price" type="number" value={form.priceTotal} onChange={(event) => setForm({ ...form, priceTotal: event.target.value })} />
              <TextField label="Price per m²" type="number" value={form.pricePerM2} onChange={(event) => setForm({ ...form, pricePerM2: event.target.value })} />
              <TextField required label="Area m²" type="number" value={form.areaM2} onChange={(event) => setForm({ ...form, areaM2: event.target.value })} />
              <TextField label="Old price" type="number" value={form.oldPrice} onChange={(event) => setForm({ ...form, oldPrice: event.target.value })} />
              <TextField label="Rooms" type="number" value={form.rooms} onChange={(event) => setForm({ ...form, rooms: event.target.value })} />
              <TextField label="Bedrooms" type="number" value={form.bedrooms} onChange={(event) => setForm({ ...form, bedrooms: event.target.value })} />
              <TextField label="Bathrooms" type="number" value={form.bathrooms} onChange={(event) => setForm({ ...form, bathrooms: event.target.value })} />
              <TextField label="Floor" type="number" value={form.floor} onChange={(event) => setForm({ ...form, floor: event.target.value })} />
              <TextField label="Total floors" type="number" value={form.totalFloors} onChange={(event) => setForm({ ...form, totalFloors: event.target.value })} />
              <TextField label="Year built" type="number" value={form.yearBuilt} onChange={(event) => setForm({ ...form, yearBuilt: event.target.value })} />
              <TextField label="Heating type" value={form.heatingType} onChange={(event) => setForm({ ...form, heatingType: event.target.value })} />
              <TextField label="Energy class" value={form.energyClass} onChange={(event) => setForm({ ...form, energyClass: event.target.value })} />
              <TextField label="Thumbnail URL" value={form.thumbnailUrl} onChange={(event) => setForm({ ...form, thumbnailUrl: event.target.value })} />
              <TextField label="Video URL" value={form.videoUrl} onChange={(event) => setForm({ ...form, videoUrl: event.target.value })} />
              <TextField label="Share image URL" value={form.shareImage} onChange={(event) => setForm({ ...form, shareImage: event.target.value })} />
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Published at"
                type="date"
                value={form.publishedAt}
                onChange={(event) => setForm({ ...form, publishedAt: event.target.value })}
              />
            </div>

            <div className="mt-5 grid gap-5">
              <div className="rounded-[24px] border border-[var(--color-border)] p-4">
                <p className="mb-3 text-sm font-medium text-[var(--color-text-primary)]">Badges</p>
                <div className="flex flex-wrap gap-x-5">
                  {propertyBadges.map((badge) => (
                    <FormControlLabel
                      key={badge}
                      control={<Checkbox checked={form.badges.includes(badge)} onChange={(_, checked) => handleBadgeToggle(badge, checked)} />}
                      label={badge}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-x-6 rounded-[24px] border border-[var(--color-border)] p-4">
                <FormControlLabel
                  control={<Checkbox checked={form.parking} onChange={(_, checked) => setForm({ ...form, parking: checked })} />}
                  label="Parking"
                />
                <FormControlLabel
                  control={<Checkbox checked={form.furnished} onChange={(_, checked) => setForm({ ...form, furnished: checked })} />}
                  label="Furnished"
                />
              </div>
              <TextField
                multiline
                minRows={4}
                label="Gallery URLs, one per line"
                value={form.galleryUrls}
                onChange={(event) => setForm({ ...form, galleryUrls: event.target.value })}
              />
              <TextField
                required
                multiline
                minRows={8}
                label="Markdown description"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
              />
              <TextField label="SEO title" value={form.metaTitle} onChange={(event) => setForm({ ...form, metaTitle: event.target.value })} />
              <TextField
                multiline
                minRows={3}
                label="SEO description"
                value={form.metaDescription}
                onChange={(event) => setForm({ ...form, metaDescription: event.target.value })}
              />
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <Button disabled={isMutating} onClick={handleNewProperty} variant="outlined">
                Clear
              </Button>
              <Button disabled={isMutating} type="submit" variant="contained">
                {isMutating ? 'Saving…' : selectedId ? 'Update property' : 'Create property'}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </PageTransition>
  )
}
