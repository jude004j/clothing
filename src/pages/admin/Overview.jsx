import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { formatDate, formatINR, stageLabel } from '../../utilities/format'

export default function Overview() {
  const { orders, designs } = useStore()
  const count = (status) => orders.filter((o) => o.status === status).length
  const stats = [
    { label: 'Pending orders', value: count('received'), to: '/admin/orders' },
    { label: 'Artwork awaiting approval', value: designs.filter((d) => d.status === 'pending').length, to: '/admin/designs' },
    { label: 'Printing in progress', value: count('printing'), to: '/admin/queue' },
    { label: 'Ready to ship', value: count('packaging') + count('quality_check'), to: '/admin/queue' },
  ]
  const recent = [...orders].slice(0, 6)

  return (
    <div>
      <p className="text-[11px] tracking-[0.2em] uppercase text-stone">Today · sample figures</p>
      <h1 className="font-serif text-4xl mt-1">Overview</h1>
      <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="border border-line bg-cream p-5">
            <p className="text-3xl font-display tracking-wide">{s.value}</p>
            <p className="text-xs text-stone mt-2">{s.label}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-12 text-[11px] tracking-[0.2em] uppercase">Recent orders</h2>
      <div className="mt-3 overflow-x-auto border border-line bg-cream">
        <table className="w-full text-sm">
          <thead className="text-left text-[11px] uppercase tracking-widest text-stone border-b border-line">
            <tr>
              <th className="p-3">Code</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id} className="border-b border-line last:border-0">
                <td className="p-3">{o.id}</td>
                <td>{o.customerName}</td>
                <td>{stageLabel(o.status)}</td>
                <td>{formatINR(o.totals.total)}</td>
                <td>{formatDate(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
