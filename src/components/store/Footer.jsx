import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-5xl tracking-[0.08em]">THREADLAB</p>
          <p className="mt-4 max-w-md text-sm text-sand leading-relaxed">
            Independent printed cotton, cut in a Bengaluru studio. This website is a
            frontend-only agency demo. Nothing here is a live order or a real payment.
          </p>
          <form
            className="mt-8 flex gap-2 max-w-md"
            onSubmit={(e) => {
              e.preventDefault()
              if (email.includes('@')) setDone(true)
            }}
          >
            <label htmlFor="nl" className="sr-only">
              Newsletter email
            </label>
            <input
              id="nl"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email for sample newsletter"
              className="flex-1 bg-transparent border-b border-stone py-2 text-sm outline-none"
            />
            <button type="submit" className="text-[11px] tracking-[0.2em] uppercase border border-cream px-4">
              {done ? 'Recorded' : 'Join'}
            </button>
          </form>
          {done && (
            <p className="mt-2 text-xs text-stone">Demo only — no mailing list is stored.</p>
          )}
        </div>
        <div className="text-sm space-y-2">
          <p className="text-[11px] tracking-[0.2em] uppercase text-stone mb-4">Shop</p>
          <Link to="/shop" className="block hover:underline">
            Ready-made
          </Link>
          <Link to="/custom" className="block hover:underline">
            Custom print
          </Link>
          <Link to="/shop?category=men" className="block hover:underline">
            Men
          </Link>
          <Link to="/shop?category=women" className="block hover:underline">
            Women
          </Link>
        </div>
        <div className="text-sm space-y-2">
          <p className="text-[11px] tracking-[0.2em] uppercase text-stone mb-4">Studio</p>
          <Link to="/about" className="block hover:underline">
            About
          </Link>
          <Link to="/contact" className="block hover:underline">
            Contact
          </Link>
          <Link to="/faq" className="block hover:underline">
            FAQ
          </Link>
          <Link to="/track" className="block hover:underline">
            Track order
          </Link>
          <Link to="/admin" className="block hover:underline">
            Demo admin
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 sm:px-6 py-4 text-[11px] text-stone flex flex-col sm:flex-row justify-between gap-2 max-w-7xl mx-auto">
        <span>© 2026 THREADLAB sample brand</span>
        <span>Frontend portfolio · session data only</span>
      </div>
    </footer>
  )
}
