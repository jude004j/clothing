import { useMemo } from 'react'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utilities/format'
import { ORDER_STAGES } from '../../data/constants'

export default function Reports() {
  const { orders } = useStore()

  const stats = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.totals.total, 0)
    const units = orders.reduce((s, o) => s + o.items.reduce((n, i) => n + i.qty, 0), 0)
    const custom = orders.filter((o) => o.items.some((i) => i.isCustom)).length
    const counts = {}
    orders.forEach((o) => {
      o.items.forEach((i) => {
        counts[i.name] = (counts[i.name] || 0) + i.qty
      })
    })
    const best = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    const byStatus = ORDER_STAGES.map((s) => ({
      ...s,
      n: orders.filter((o) => o.status === s.id).length,
    }))
    return { revenue, units, custom, best, byStatus, n: orders.length }
  }, [orders])

  return (
    <div>
      <h1 className="font-serif text-4xl">Reports</h1>
      <p className="text-xs text-stone mt-2">
        Illustrative totals from the sample order list in this browser session — not actual business performance.
      </p>
      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        <div className="border border-line bg-cream p-5">
          <p className="text-xs uppercase tracking-widest text-stone">Demo GMV</p>
          <p className="text-3xl font-display mt-2">{formatINR(stats.revenue)}</p>
        </div>
        <div className="border border-line bg-cream p-5">
          <p className="text-xs uppercase tracking-widest text-stone">Units in sample</p>
          <p className="text-3xl font-display mt-2">{stats.units}</p>
        </div>
        <div className="border border-line bg-cream p-5">
          <p className="text-xs uppercase tracking-widest text-stone">Custom jobs</p>
          <p className="text-3xl font-display mt-2">{stats.custom}</p>
        </div>
      </div>

      <h2 className="mt-10 text-[11px] uppercase tracking-widest">Best-selling in sample set</h2>
      <ul className="mt-3 border border-line bg-cream divide-y divide-line">
        {stats.best.map(([name, n]) => (
          <li key={name} className="flex justify-between p-3 text-sm">
            <span>{name}</span>
            <span>{n}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-[11px] uppercase tracking-widest">Order breakdown</h2>
      <ul className="mt-3 space-y-2">
        {stats.byStatus.map((s) => (
          <li key={s.id} className="flex items-center gap-3 text-sm">
            <span className="w-40">{s.label}</span>
            <span className="flex-1 h-2 bg-sand">
              <span
                className="block h-2 bg-ink"
                style={{ width: `${stats.n ? (s.n / stats.n) * 100 : 0}%` }}
              />
            </span>
            <span className="w-8 text-right">{s.n}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
