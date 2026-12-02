import { SIZES } from './constants'
import { imageFor } from './productImages'

const img = (id) => imageFor(id)

function buildStock(colors, sparse = {}) {
  const stock = {}
  colors.forEach((color) => {
    SIZES.forEach((size) => {
      const key = `${color}-${size}`
      stock[key] = sparse[key] ?? 16
    })
  })
  return stock
}

export const PRODUCTS = [
  {
    id: 'p-01',
    slug: 'midnight-script-tee',
    name: 'Midnight Script Tee',
    price: 1290,
    category: 'unisex',
    fit: 'oversized',
    type: 'ready-made',
    tags: ['new', 'bestseller'],
    fabric: '240 GSM combed cotton. Enzyme washed. Shoulder-to-shoulder tape.',
    description:
      'Heavyweight oversized tee with a single-pass cream script across the chest. Cut long in the body so it sits over trousers without riding up.',
    details: ['Drop shoulder', 'Ribbed collar', 'Screen print, front only'],
    colors: [
      {
        name: 'Ink',
        hex: '#161616',
        images: [img('photo-1583743814966-8936f5b7be1a'), img('photo-1618354691373-d851c5c3a990')],
      },
      {
        name: 'Bone',
        hex: '#e8e0d4',
        images: [img('photo-1521572163474-6864f9cf17ab'), img('photo-1562157873-818bc0726f68')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Ink', 'Bone'], { 'Ink-XS': 3, 'Bone-XXL': 2 }),
  },
  {
    id: 'p-02',
    slug: 'studio-stamp-tee',
    name: 'Studio Stamp Tee',
    price: 1190,
    category: 'men',
    fit: 'regular',
    type: 'ready-made',
    tags: ['bestseller'],
    fabric: '220 GSM cotton jersey. Pre-shrunk.',
    description:
      'A small atelier stamp on the left chest and a quiet back-neck print. Built as a daily driver, not a statement piece.',
    details: ['Regular shoulder', 'Slight crop through the body', 'Water-based print'],
    colors: [
      {
        name: 'Black',
        hex: '#111111',
        images: [img('photo-1618354691438-25bc045586c5'), img('photo-1581655353564-df123a1eb820')],
      },
      {
        name: 'Olive',
        hex: '#3f4636',
        images: [img('photo-1576566588028-4147f3842f27'), img('photo-1529374255404-311a2a4f1fd9')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Black', 'Olive'], { 'Olive-S': 4 }),
  },
  {
    id: 'p-03',
    slug: 'city-grid-oversized',
    name: 'City Grid Oversized',
    price: 1490,
    category: 'unisex',
    fit: 'oversized',
    type: 'ready-made',
    tags: ['new'],
    fabric: '260 GSM cotton. Boxy pattern.',
    description:
      'A mapped street grid printed large across the back. Front stays clean except for a 2cm coordinate mark.',
    details: ['Boxy cut', 'Back print', 'Double-needle hem'],
    colors: [
      {
        name: 'Ash',
        hex: '#b7b3ab',
        images: [img('photo-1503341504253-dff4815485f1'), img('photo-1489987707025-afc232f7ea0f')],
      },
      {
        name: 'Navy',
        hex: '#1c2430',
        images: [img('photo-1622445275463-afa002ab453a'), img('photo-1571945153237-4929e783af4a')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Ash', 'Navy']),
  },
  {
    id: 'p-04',
    slug: 'silk-route-womens',
    name: 'Silk Route Tee',
    price: 1390,
    category: 'women',
    fit: 'regular',
    type: 'ready-made',
    tags: ['bestseller'],
    fabric: '200 GSM cotton with a softer hand-feel.',
    description:
      'A fitted shoulder and a slightly nipped waist. Line drawing of a trade route, printed in a single rust pass.',
    details: ['Women’s regular fit', 'Side seams', 'Discharge print'],
    colors: [
      {
        name: 'Ivory',
        hex: '#f3eee6',
        images: [img('photo-1554568218-0da13fd6ed46'), img('photo-1515886657613-9f3515b0c78f')],
      },
      {
        name: 'Clay',
        hex: '#8d5a3a',
        images: [img('photo-1503342217505-b0a15ec3261c'), img('photo-1529139574466-a303027c1d8b')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Ivory', 'Clay'], { 'Clay-XS': 2, 'Ivory-M': 5 }),
  },
  {
    id: 'p-05',
    slug: 'archive-number-tee',
    name: 'Archive Number Tee',
    price: 1090,
    category: 'men',
    fit: 'oversized',
    type: 'ready-made',
    tags: [],
    fabric: '240 GSM cotton. Heavy drape.',
    description:
      'Season number set in condensed type on the reverse. Nothing on the front except a tonal neck print.',
    details: ['Oversized', 'Back print', 'Coverstitched sleeves'],
    colors: [
      {
        name: 'Charcoal',
        hex: '#2c2c2c',
        images: [img('photo-1618354691373-d851c5c3a990'), img('photo-1583743814966-8936f5b7be1a')],
      },
      {
        name: 'White',
        hex: '#f5f5f5',
        images: [img('photo-1521572163474-6864f9cf17ab'), img('photo-1596755094514-f87e34085b2c')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Charcoal', 'White']),
  },
  {
    id: 'p-06',
    slug: 'monogram-core-tee',
    name: 'Monogram Core Tee',
    price: 990,
    category: 'unisex',
    fit: 'regular',
    type: 'ready-made',
    tags: ['bestseller'],
    fabric: '180 GSM ringspun cotton.',
    description:
      'Small TL monogram at the hem. Intended as the tee you layer under a shirt without the print showing through.',
    details: ['Lightweight', 'Tonal print', 'Regular fit'],
    colors: [
      {
        name: 'White',
        hex: '#f7f7f7',
        images: [img('photo-1562157873-818bc0726f68'), img('photo-1521572163474-6864f9cf17ab')],
      },
      {
        name: 'Black',
        hex: '#111',
        images: [img('photo-1581655353564-df123a1eb820'), img('photo-1618354691438-25bc045586c5')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['White', 'Black'], { 'Black-L': 22 }),
  },
  {
    id: 'p-07',
    slug: 'night-market-tee',
    name: 'Night Market Tee',
    price: 1590,
    category: 'unisex',
    fit: 'oversized',
    type: 'ready-made',
    tags: ['new'],
    fabric: '250 GSM cotton. Garment dyed.',
    description:
      'A crowded market scene, cropped and reprinted as a two-colour graphic. The dye lot will shift slightly between batches.',
    details: ['Garment dyed', 'Front graphic', 'Oversized'],
    colors: [
      {
        name: 'Wash Black',
        hex: '#2a2a2a',
        images: [img('photo-1576566588028-4147f3842f27'), img('photo-1523381210434-271e8be1f52b')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Wash Black'], { 'Wash Black-XL': 3 }),
  },
  {
    id: 'p-08',
    slug: 'line-drawing-womens',
    name: 'Line Drawing Tee',
    price: 1290,
    category: 'women',
    fit: 'oversized',
    type: 'ready-made',
    tags: ['new'],
    fabric: '220 GSM cotton. Relaxed through the hip.',
    description:
      'Single-line portrait on the front, nothing else. Meant to be worn with the sleeves pushed up.',
    details: ['Oversized women’s', 'Front print', 'Raw-feel collar'],
    colors: [
      {
        name: 'Sand',
        hex: '#d9cbb8',
        images: [img('photo-1515886657613-9f3515b0c78f'), img('photo-1554568218-0da13fd6ed46')],
      },
      {
        name: 'Black',
        hex: '#141414',
        images: [img('photo-1503342217505-b0a15ec3261c'), img('photo-1529139574466-a303027c1d8b')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Sand', 'Black']),
  },
  {
    id: 'p-09',
    slug: 'blank-heavy-ink',
    name: 'Blank Heavy — Ink',
    price: 799,
    category: 'unisex',
    fit: 'oversized',
    type: 'blank',
    tags: [],
    fabric: '240 GSM combed cotton. Unprinted.',
    description:
      'The same body we print on in the studio. Sold blank if you want the cut without a graphic — or as the base for a custom job.',
    details: ['Blank', 'Oversized', 'Print-ready surface'],
    colors: [
      {
        name: 'Ink',
        hex: '#161616',
        images: [img('photo-1618354691373-d851c5c3a990'), img('photo-1583743814966-8936f5b7be1a')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Ink']),
  },
  {
    id: 'p-10',
    slug: 'blank-heavy-bone',
    name: 'Blank Heavy — Bone',
    price: 799,
    category: 'unisex',
    fit: 'oversized',
    type: 'blank',
    tags: [],
    fabric: '240 GSM combed cotton. Unprinted.',
    description:
      'Natural bone blank. Best surface for dark artwork and dense type.',
    details: ['Blank', 'Oversized', 'Print-ready surface'],
    colors: [
      {
        name: 'Bone',
        hex: '#e8e0d4',
        images: [img('photo-1521572163474-6864f9cf17ab'), img('photo-1562157873-818bc0726f68')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Bone']),
  },
  {
    id: 'p-11',
    slug: 'blank-regular-white',
    name: 'Blank Regular — White',
    price: 699,
    category: 'unisex',
    fit: 'regular',
    type: 'blank',
    tags: [],
    fabric: '180 GSM ringspun cotton.',
    description: 'Lighter regular-fit blank for smaller prints and text-only jobs.',
    details: ['Blank', 'Regular fit'],
    colors: [
      {
        name: 'White',
        hex: '#f7f7f7',
        images: [img('photo-1596755094514-f87e34085b2c'), img('photo-1521572163474-6864f9cf17ab')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['White']),
  },
  {
    id: 'p-12',
    slug: 'harbour-type-tee',
    name: 'Harbour Type Tee',
    price: 1350,
    category: 'men',
    fit: 'regular',
    type: 'ready-made',
    tags: [],
    fabric: '220 GSM cotton.',
    description:
      'Condensed harbour lettering across the chest, set like a shipping stencil. Slightly longer sleeve.',
    details: ['Regular fit', 'Chest print'],
    colors: [
      {
        name: 'Navy',
        hex: '#1b2636',
        images: [img('photo-1622445275463-afa002ab453a'), img('photo-1571945153237-4929e783af4a')],
      },
      {
        name: 'Fog',
        hex: '#c9c6bf',
        images: [img('photo-1529374255404-311a2a4f1fd9'), img('photo-1489987707025-afc232f7ea0f')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Navy', 'Fog'], { 'Fog-XS': 2 }),
  },
  {
    id: 'p-13',
    slug: 'atelier-crop-tee',
    name: 'Atelier Crop Tee',
    price: 1190,
    category: 'women',
    fit: 'regular',
    type: 'ready-made',
    tags: [],
    fabric: '200 GSM cotton.',
    description: 'A true crop — hits at the high hip. Small atelier mark on the back neck.',
    details: ['Cropped', 'Women’s', 'Tonal mark'],
    colors: [
      {
        name: 'Black',
        hex: '#111',
        images: [img('photo-1503342217505-b0a15ec3261c'), img('photo-1554568218-0da13fd6ed46')],
      },
      {
        name: 'Ecru',
        hex: '#ece6da',
        images: [img('photo-1515886657613-9f3515b0c78f'), img('photo-1529139574466-a303027c1d8b')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Black', 'Ecru']),
  },
  {
    id: 'p-14',
    slug: 'service-stripe-tee',
    name: 'Service Stripe Tee',
    price: 1450,
    category: 'unisex',
    fit: 'oversized',
    type: 'ready-made',
    tags: ['bestseller'],
    fabric: '240 GSM cotton.',
    description:
      'A single service stripe on the left sleeve and a work-order number on the hem. Looks better after the third wash.',
    details: ['Oversized', 'Sleeve print', 'Hem stamp'],
    colors: [
      {
        name: 'Slate',
        hex: '#5c615c',
        images: [img('photo-1523381210434-271e8be1f52b'), img('photo-1576566588028-4147f3842f27')],
      },
      {
        name: 'Ink',
        hex: '#171717',
        images: [img('photo-1583743814966-8936f5b7be1a'), img('photo-1618354691438-25bc045586c5')],
      },
    ],
    sizes: SIZES,
    stock: buildStock(['Slate', 'Ink'], { 'Slate-M': 1, 'Ink-S': 4 }),
  },
]
