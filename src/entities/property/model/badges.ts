import type { PropertyBadge } from '@/entities/property/model/types'

const priorityBadges: PropertyBadge[] = ['PREMIUM', 'FEATURED', 'NEW', 'PRICE_REDUCED', 'RENTED']

export function getDisplayBadges(inputBadges: PropertyBadge[], hasOldPrice: boolean) {
  if (inputBadges.includes('SOLD')) {
    return ['SOLD'] satisfies PropertyBadge[]
  }

  const nextBadges = new Set<PropertyBadge>(inputBadges)

  if (hasOldPrice) {
    nextBadges.add('PRICE_REDUCED')
  }

  return [...nextBadges]
    .sort((left, right) => priorityBadges.indexOf(left) - priorityBadges.indexOf(right))
    .slice(0, 2)
}

export function getBadgeSortWeight(badges: PropertyBadge[]) {
  if (badges.includes('SOLD')) {
    return 99
  }

  if (badges.includes('PREMIUM')) {
    return 0
  }

  if (badges.includes('FEATURED')) {
    return 1
  }

  if (badges.includes('NEW')) {
    return 2
  }

  return 3
}
