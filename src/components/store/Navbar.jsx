import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom', label: 'Custom Design' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const submitSearch = (e) => {
    e.preventDefault()
    setSearchOpen(false)
    setOpen(false)
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          className="md:hidden p-2 -ml-2"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="font-display text-3xl tracking-[0.12em] leading-none">
          THREADLAB
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[12px] tracking-[0.22em] uppercase">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                isActive ? 'text-ink' : 'text-stone hover:text-ink'
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="p-2"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search size={18} />
          </button>
          <Link to="/cart" className="p-2 relative" aria-label="Cart">
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 bg-ink text-cream text-[10px] leading-4 text-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={submitSearch} className="border-t border-line px-4 py-3 max-w-7xl mx-auto">
          <label className="sr-only" htmlFor="nav-search">
            Search products
          </label>
          <input
            id="nav-search"
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the sample catalogue"
            className="w-full bg-transparent border-b border-ink py-2 outline-none text-sm"
          />
        </form>
      )}

      {open && (
        <div className="fixed inset-0 z-50 bg-cream md:hidden">
          <div className="flex items-center justify-between h-16 px-4 border-b border-line">
            <span className="font-display text-3xl tracking-[0.12em]">THREADLAB</span>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-5 text-sm tracking-[0.2em] uppercase">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/contact" onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            <NavLink to="/track" onClick={() => setOpen(false)}>
              Track order
            </NavLink>
            <NavLink to="/admin" onClick={() => setOpen(false)}>
              Demo admin
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
