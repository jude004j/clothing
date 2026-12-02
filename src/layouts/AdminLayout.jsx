import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  BarChart3,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Menu,
  Package,
  Printer,
  Settings,
  Shirt,
  Users,
  X,
} from 'lucide-react'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Shirt },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { to: '/admin/designs', label: 'Custom designs', icon: Package },
  { to: '/admin/queue', label: 'Printing queue', icon: Printer },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const [open, setOpen] = useState(false)

  const links = (
    <nav className="flex flex-col gap-1 text-sm">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 ${isActive ? 'bg-ink text-cream' : 'hover:bg-sand'}`
          }
        >
          <item.icon size={16} />
          {item.label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-ink flex">
      <aside className="hidden lg:flex w-60 flex-col border-r border-line bg-cream p-4">
        <p className="font-display text-3xl tracking-wide">THREADLAB</p>
        <p className="text-[10px] tracking-[0.25em] uppercase text-stone mb-6">Atelier desk · demo</p>
        {links}
        <Link to="/" className="mt-auto text-[11px] tracking-widest uppercase text-stone pt-8">
          ← Storefront
        </Link>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="bg-ink text-cream text-[11px] tracking-widest uppercase px-4 py-2 text-center">
          Demo admin — local sample data, not a live shop
        </div>
        <header className="lg:hidden flex items-center justify-between px-4 h-14 border-b border-line bg-cream">
          <span className="font-display text-2xl">THREADLAB</span>
          <button type="button" aria-label="Menu" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
        </header>
        {open && (
          <div className="fixed inset-0 z-50 bg-cream p-4 lg:hidden">
            <div className="flex justify-between mb-6">
              <span className="font-display text-2xl">THREADLAB</span>
              <button type="button" aria-label="Close" onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            {links}
          </div>
        )}
        <div className="p-4 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
