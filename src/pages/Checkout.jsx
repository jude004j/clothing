import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utilities/format'

const empty = { name: '', phone: '', email: '', address: '', city: '', payment: 'Demo UPI' }

export default function Checkout() {
  const { items, totals, clearCart } = useCart()
  const { placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  if (items.length === 0) {
    return (
      <div className="px-6 py-24 text-center">
        <p>Your demo cart is empty.</p>
        <Link to="/shop" className="underline mt-3 inline-block">
          Shop
        </Link>
      </div>
    )
  }

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter a name.'
    if (!/^[0-9+\-\s]{8,}$/.test(form.phone)) next.phone = 'Enter a phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (form.address.trim().length < 8) next.address = 'Enter a shipping address.'
    if (!form.city.trim()) next.city = 'Enter a city.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const order = placeOrder({
      ...form,
      items,
      totals,
    })
    clearCart()
    navigate(`/order/${order.id}`)
  }

  const field = (id, label, props) => (
    <div>
      <label htmlFor={id} className="text-[11px] tracking-[0.18em] uppercase block mb-1">
        {label}
      </label>
      <input
        id={id}
        value={form[id]}
        onChange={set(id)}
        className="w-full border border-ink bg-transparent px-3 py-2"
        {...props}
      />
      {errors[id] && <p className="text-xs mt-1">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid lg:grid-cols-2 gap-12">
      <div>
        <h1 className="font-serif text-5xl">Checkout</h1>
        <p className="text-sm text-stone mt-2">
          Demo checkout. Do not enter real card numbers — payment methods below never charge.
        </p>
        <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('phone', 'Phone', { autoComplete: 'tel' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('address', 'Shipping address', { autoComplete: 'street-address' })}
          {field('city', 'City', { autoComplete: 'address-level2' })}

          <fieldset>
            <legend className="text-[11px] tracking-[0.18em] uppercase mb-2">Demo payment</legend>
            {['Demo UPI', 'Demo card (no details collected)', 'Cash on delivery (demo)'].map((p) => (
              <label key={p} className="flex items-center gap-2 text-sm mb-2">
                <input
                  type="radio"
                  name="pay"
                  value={p}
                  checked={form.payment === p}
                  onChange={set('payment')}
                />
                {p}
              </label>
            ))}
          </fieldset>

          <button type="submit" className="w-full bg-ink text-cream h-12 text-[11px] tracking-[0.22em] uppercase">
            Place demo order
          </button>
        </form>
      </div>

      <aside className="h-fit border border-line p-6">
        <h2 className="text-[11px] tracking-[0.2em] uppercase mb-4">Order summary</h2>
        <ul className="space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.lineId} className="flex justify-between gap-4">
              <span>
                {i.name} · {i.size}/{i.color} × {i.qty}
              </span>
              <span>{formatINR(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <p className="flex justify-between mt-6 border-t border-line pt-4">
          <span>Total</span>
          <span>{formatINR(totals.total)}</span>
        </p>
      </aside>
    </div>
  )
}
