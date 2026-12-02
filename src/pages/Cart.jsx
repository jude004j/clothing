import { Link } from 'react-router-dom'
import { useState } from 'react'
import QuantitySelector from '../components/store/QuantitySelector'
import ReliableImage from '../components/store/ReliableImage'
import { useCart } from '../context/CartContext'
import { formatINR } from '../utilities/format'

export default function Cart() {
  const { items, updateQty, removeItem, totals, applyCode, coupon, couponError } = useCart()
  const [code, setCode] = useState('')

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-5xl">Cart is empty</h1>
        <p className="mt-4 text-stone text-sm">Add a ready-made tee or a custom print to continue the demo.</p>
        <Link to="/shop" className="inline-block mt-8 bg-ink text-cream px-6 py-3 text-[11px] tracking-[0.2em] uppercase">
          Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid lg:grid-cols-[1fr_320px] gap-12">
      <div>
        <h1 className="font-serif text-5xl mb-8">Cart</h1>
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.lineId} className="py-6 flex gap-4">
              <ReliableImage
                src={item.image}
                alt={`${item.name} in ${item.color}`}
                sizes="96px"
                width="96"
                height="128"
                className="w-24 h-32 object-cover bg-sand"
              />
              <div className="flex-1">
                <div className="flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-stone mt-1 uppercase tracking-widest">
                      {item.color} · {item.size}
                      {item.isCustom ? ' · Custom print' : ''}
                    </p>
                    {item.isCustom && item.custom?.text && (
                      <p className="text-xs mt-1">Text: {item.custom.text}</p>
                    )}
                  </div>
                  <p>{formatINR(item.price * item.qty)}</p>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <QuantitySelector value={item.qty} onChange={(n) => updateQty(item.lineId, n)} />
                  <button
                    type="button"
                    className="text-[11px] tracking-widest uppercase text-stone"
                    onClick={() => removeItem(item.lineId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="border border-line p-6 h-fit">
        <h2 className="text-[11px] tracking-[0.2em] uppercase">Summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatINR(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Demo discount</dt>
            <dd>{formatINR(totals.discount)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 font-medium">
            <dt>Total</dt>
            <dd>{formatINR(totals.total)}</dd>
          </div>
        </dl>
        <form
          className="mt-6 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            applyCode(code)
          }}
        >
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="THREAD10 / PRINT20"
            className="flex-1 border border-ink bg-transparent px-3 py-2 text-sm"
            aria-label="Coupon code"
          />
          <button type="submit" className="border border-ink px-3 text-[11px] tracking-widest uppercase">
            Apply
          </button>
        </form>
        {coupon && <p className="text-xs mt-2">{coupon.code}: {coupon.label}</p>}
        {couponError && <p className="text-xs mt-2">{couponError}</p>}
        <p className="text-xs text-stone mt-4">No payment is processed. Shipping is assumed free in this demo.</p>
        <Link
          to="/checkout"
          className="mt-6 block text-center bg-ink text-cream py-3 text-[11px] tracking-[0.22em] uppercase"
        >
          Checkout
        </Link>
      </aside>
    </div>
  )
}
