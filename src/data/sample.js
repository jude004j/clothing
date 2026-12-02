import { imageFor } from './productImages'

const art = (id) => imageFor(id)

export const CUSTOMERS = [
  {
    id: 'c-01',
    name: 'Aanya Mehra',
    email: 'aanya.demo@threadlab.example',
    phone: '+91 98XXX 44120',
    city: 'Bengaluru',
    orders: 3,
  },
  {
    id: 'c-02',
    name: 'Rohit Sen',
    email: 'rohit.demo@threadlab.example',
    phone: '+91 90XXX 11844',
    city: 'Kolkata',
    orders: 1,
  },
  {
    id: 'c-03',
    name: 'Mira D’Souza',
    email: 'mira.demo@threadlab.example',
    phone: '+91 99XXX 77231',
    city: 'Mumbai',
    orders: 2,
  },
  {
    id: 'c-04',
    name: 'Kabir Nair',
    email: 'kabir.demo@threadlab.example',
    phone: '+91 80XXX 33419',
    city: 'Kochi',
    orders: 1,
  },
]

export const ORDERS = [
  {
    id: 'TL-DEMO-2041',
    customerId: 'c-01',
    customerName: 'Aanya Mehra',
    email: 'aanya.demo@threadlab.example',
    phone: '+91 98XXX 44120',
    address: '12, Sample Street, Indiranagar, Bengaluru 560038',
    createdAt: '2026-11-28T09:12:00.000Z',
    status: 'printing',
    payment: 'Demo UPI',
    items: [
      {
        name: 'Midnight Script Tee',
        size: 'M',
        color: 'Ink',
        qty: 1,
        price: 1290,
        isCustom: false,
      },
    ],
    totals: { subtotal: 1290, discount: 0, total: 1290 },
  },
  {
    id: 'TL-DEMO-2042',
    customerId: 'c-03',
    customerName: 'Mira D’Souza',
    email: 'mira.demo@threadlab.example',
    phone: '+91 99XXX 77231',
    address: 'Demo Address, Bandra West, Mumbai 400050',
    createdAt: '2026-11-29T14:40:00.000Z',
    status: 'artwork_review',
    payment: 'Demo card',
    items: [
      {
        name: 'Custom Heavy — Bone',
        size: 'L',
        color: 'Bone',
        qty: 2,
        price: 1147,
        isCustom: true,
        artwork: art('photo-1618005182384-a83a8bd57fbe'),
      },
    ],
    totals: { subtotal: 2294, discount: 0, total: 2294 },
  },
  {
    id: 'TL-DEMO-2038',
    customerId: 'c-02',
    customerName: 'Rohit Sen',
    email: 'rohit.demo@threadlab.example',
    phone: '+91 90XXX 11844',
    address: 'Sample Lane, Park Street, Kolkata 700016',
    createdAt: '2026-11-22T11:05:00.000Z',
    status: 'shipped',
    payment: 'Cash on delivery (demo)',
    items: [
      {
        name: 'Studio Stamp Tee',
        size: 'L',
        color: 'Olive',
        qty: 1,
        price: 1190,
        isCustom: false,
      },
      {
        name: 'Monogram Core Tee',
        size: 'L',
        color: 'Black',
        qty: 1,
        price: 990,
        isCustom: false,
      },
    ],
    totals: { subtotal: 2180, discount: 218, total: 1962 },
  },
  {
    id: 'TL-DEMO-2033',
    customerId: 'c-04',
    customerName: 'Kabir Nair',
    email: 'kabir.demo@threadlab.example',
    phone: '+91 80XXX 33419',
    address: 'Demo House, Fort Kochi 682001',
    createdAt: '2026-11-18T16:20:00.000Z',
    status: 'delivered',
    payment: 'Demo UPI',
    items: [
      {
        name: 'Line Drawing Tee',
        size: 'S',
        color: 'Sand',
        qty: 1,
        price: 1290,
        isCustom: false,
      },
    ],
    totals: { subtotal: 1290, discount: 0, total: 1290 },
  },
  {
    id: 'TL-DEMO-2044',
    customerId: 'c-01',
    customerName: 'Aanya Mehra',
    email: 'aanya.demo@threadlab.example',
    phone: '+91 98XXX 44120',
    address: '12, Sample Street, Indiranagar, Bengaluru 560038',
    createdAt: '2026-12-01T08:15:00.000Z',
    status: 'received',
    payment: 'Demo card',
    items: [
      {
        name: 'Service Stripe Tee',
        size: 'M',
        color: 'Slate',
        qty: 1,
        price: 1450,
        isCustom: false,
      },
    ],
    totals: { subtotal: 1450, discount: 0, total: 1450 },
  },
  {
    id: 'TL-DEMO-2040',
    customerId: 'c-03',
    customerName: 'Mira D’Souza',
    email: 'mira.demo@threadlab.example',
    phone: '+91 99XXX 77231',
    address: 'Demo Address, Bandra West, Mumbai 400050',
    createdAt: '2026-11-26T10:00:00.000Z',
    status: 'quality_check',
    payment: 'Demo UPI',
    items: [
      {
        name: 'Custom Heavy — Ink',
        size: 'M',
        color: 'Ink',
        qty: 1,
        price: 1048,
        isCustom: true,
        artwork: art('photo-1550684376-efcbd6e3f031'),
      },
    ],
    totals: { subtotal: 1048, discount: 0, total: 1048 },
  },
  {
    id: 'TL-DEMO-2036',
    customerId: 'c-02',
    customerName: 'Rohit Sen',
    email: 'rohit.demo@threadlab.example',
    phone: '+91 90XXX 11844',
    address: 'Sample Lane, Park Street, Kolkata 700016',
    createdAt: '2026-11-20T13:45:00.000Z',
    status: 'packaging',
    payment: 'Demo card',
    items: [
      {
        name: 'Harbour Type Tee',
        size: 'XL',
        color: 'Navy',
        qty: 1,
        price: 1350,
        isCustom: false,
      },
    ],
    totals: { subtotal: 1350, discount: 0, total: 1350 },
  },
]

export const CUSTOM_DESIGNS = [
  {
    id: 'cd-01',
    orderId: 'TL-DEMO-2042',
    customerName: 'Mira D’Souza',
    artwork: art('photo-1618005182384-a83a8bd57fbe'),
    text: 'LOWER PAREL',
    sides: 'front',
    status: 'pending',
    comment: '',
    createdAt: '2026-11-29T14:40:00.000Z',
  },
  {
    id: 'cd-02',
    orderId: 'TL-DEMO-2040',
    customerName: 'Mira D’Souza',
    artwork: art('photo-1550684376-efcbd6e3f031'),
    text: '',
    sides: 'back',
    status: 'approved',
    comment: 'Good contrast on ink. Print as submitted.',
    createdAt: '2026-11-26T10:00:00.000Z',
  },
  {
    id: 'cd-03',
    orderId: 'TL-DEMO-1990',
    customerName: 'Kabir Nair',
    artwork: art('photo-1579783902614-a3fb3927b6a5'),
    text: 'KOCHI 682',
    sides: 'front',
    status: 'rejected',
    comment: 'Type sits too close to the collar. Ask for a 2cm drop.',
    createdAt: '2026-11-12T09:00:00.000Z',
  },
]

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Sana K.',
    city: 'Pune',
    quote:
      'The oversized cut is actually oversized — not a regular tee labelled as one. Print has not cracked after washing.',
  },
  {
    id: 'r2',
    name: 'Dev P.',
    city: 'Bengaluru',
    quote:
      'Uploaded a band flyer for a custom run. The studio mockup is not a press proof, but the delivered print sat where we asked.',
  },
  {
    id: 'r3',
    name: 'Leah M.',
    city: 'Goa',
    quote: 'Fabric is heavier than most Instagram labels. That is the whole point.',
  },
]

export const GALLERY = [
  'photo-1523381210434-271e8be1f52b',
  'photo-1489987707025-afc232f7ea0f',
  'photo-1503341504253-dff4815485f1',
  'photo-1515886657613-9f3515b0c78f',
  'photo-1529139574466-a303027c1d8b',
  'photo-1556905055-8f358a7a47b2',
].map(imageFor)

export const FAQS = [
  {
    q: 'Is this a live store?',
    a: 'No. THREADLAB is a frontend portfolio demonstration. Orders, payments and inventory exist only in your browser session and reset on refresh.',
  },
  {
    q: 'Do you print real garments from this site?',
    a: 'Not from this demo. A production shop would connect these screens to a print-on-demand or in-house workflow. Nothing here is sent to a press.',
  },
  {
    q: 'What file should I upload for custom work?',
    a: 'In a live studio we would ask for PNG or PDF at 300dpi. This demo accepts any image so you can preview placement. It is not a print proof.',
  },
  {
    q: 'Which fabrics do the ready-made tees use?',
    a: 'Sample products are specified as 180–260 GSM cotton. Weights and finishes are illustrative.',
  },
  {
    q: 'Can I track an order?',
    a: 'Use the Track page with a sample code such as TL-DEMO-2041. Status updates in the admin panel are local only.',
  },
  {
    q: 'Are coupon codes real discounts?',
    a: 'THREAD10, PRINT20 and WELCOME15 only change the demo basket total. No money is collected.',
  },
]
