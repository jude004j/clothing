import { CUSTOM_PRICING } from '../data/constants'

export function customPrice({ sides, hasArtwork, hasText }) {
  let total = CUSTOM_PRICING.blankBase
  if (sides === 'front' && hasArtwork) total += CUSTOM_PRICING.frontPrint
  if (sides === 'back' && hasArtwork) total += CUSTOM_PRICING.backPrint
  if (sides === 'both' && hasArtwork) total += CUSTOM_PRICING.bothPrint
  if (hasText) total += CUSTOM_PRICING.customText
  return total
}

export function applyCoupon(items, coupon) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  if (!coupon) {
    return { subtotal, discount: 0, total: subtotal }
  }

  let discount = 0
  if (coupon.code === 'THREAD10') {
    const ready = items.filter((i) => !i.isCustom)
    discount = Math.round(ready.reduce((s, i) => s + i.price * i.qty, 0) * 0.1)
  } else if (coupon.code === 'PRINT20') {
    const custom = items.filter((i) => i.isCustom)
    discount = Math.round(custom.reduce((s, i) => s + i.price * i.qty, 0) * 0.2)
  } else if (coupon.code === 'WELCOME15') {
    discount = Math.round(subtotal * 0.15)
  }

  return { subtotal, discount, total: Math.max(0, subtotal - discount) }
}
