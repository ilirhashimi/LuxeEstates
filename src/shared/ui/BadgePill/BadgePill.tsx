import type { CSSProperties } from 'react'

import type { PropertyBadge } from '@/entities/property/model/types'
import { formatLabel } from '@/shared/lib/formatters'

type BadgeTone = {
  background: string
  color: string
}

const badgeTones: Record<PropertyBadge, BadgeTone> = {
  NEW: { background: 'rgba(255,255,255,0.88)', color: '#0f172a' },
  FEATURED: { background: 'var(--color-accent)', color: '#1a1108' },
  PREMIUM: { background: 'var(--color-primary)', color: '#ffffff' },
  PRICE_REDUCED: { background: '#10b981', color: '#ffffff' },
  SOLD: { background: '#e11d48', color: '#ffffff' },
  RENTED: { background: '#475569', color: '#ffffff' },
}

type BadgePillProps = {
  badge: PropertyBadge
}

export function BadgePill({ badge }: BadgePillProps) {
  const tone = badgeTones[badge] ?? { background: '#64748b', color: '#ffffff' }

  const style: CSSProperties = {
    backgroundColor: tone.background,
    color: tone.color,
  }


  return (
    <span
      className="inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] shadow-sm ring-1 ring-black/10"
      style={style}
    >
      {formatLabel(badge)}
    </span>
  )
}
