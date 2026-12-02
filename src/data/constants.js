export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const CATEGORIES = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'unisex', label: 'Unisex' },
]

export const FITS = [
  { id: 'oversized', label: 'Oversized' },
  { id: 'regular', label: 'Regular Fit' },
]

export const ORDER_STAGES = [
  { id: 'received', label: 'Order received' },
  { id: 'artwork_review', label: 'Artwork approval' },
  { id: 'printing', label: 'Printing' },
  { id: 'quality_check', label: 'Quality check' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'delivered', label: 'Delivered' },
]

export const COUPONS = {
  THREAD10: { type: 'percent', value: 10, label: '10% off ready-made' },
  PRINT20: { type: 'percent', value: 20, label: '20% off custom prints' },
  WELCOME15: { type: 'percent', value: 15, label: '15% off the basket' },
}

export const CUSTOM_PRICING = {
  blankBase: 799,
  frontPrint: 249,
  backPrint: 299,
  bothPrint: 499,
  customText: 99,
}

export const SIZE_CHART = [
  { size: 'XS', chest: '34–36', length: '25', shoulder: '16' },
  { size: 'S', chest: '36–38', length: '26', shoulder: '17' },
  { size: 'M', chest: '38–40', length: '27', shoulder: '18' },
  { size: 'L', chest: '40–42', length: '28', shoulder: '19' },
  { size: 'XL', chest: '42–44', length: '29', shoulder: '20' },
  { size: 'XXL', chest: '44–46', length: '30', shoulder: '21' },
]
