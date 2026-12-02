import { useMemo, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { ORDER_STAGES } from '../../data/constants'
import { formatDate, formatINR, stageLabel } from '../../utilities/format'

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useStore()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')

  const list = useMemo(() => {
    return orders.filter((o) => {
      const match =
        o.id.toLowerCase().includes(q.toLowerCase()) ||
        o.customerName.toLowerCase().includes(q.toLowerCase())
      const st = status === 'all' || o.status === status
      return match && st
    })
  }, [orders, q, status])

  return (
    <div>
      <h1 className="font-serif text-4xl">Orders</h1>
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search code or name"
          className="border border-line bg-cream px-3 py-2 text-sm flex-1"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="border border-line bg-cream px-3 py-2 text-sm">
          <option value="all">All statuses</option>
          {ORDER_STAGES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 overflow-x-auto border border-line bg-cream">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="text-left text-[11px] uppercase tracking-widest text-stone border-b border-line">
            <tr>
              <th className="p-3">Code</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.id} className="border-b border-line last:border-0 align-top">
                <td className="p-3">{o.id}</td>
                <td>
                  {o.customerName}
                  <div className="text-xs text-stone">{o.email}</div>
                </td>
                <td>
                  {o.items.map((i, idx) => (
                    <div key={idx}>
                      {i.name} × {i.qty}
                    </div>
                  ))}
                </td>
                <td>{formatINR(o.totals.total)}</td>
                <td>{formatDate(o.createdAt)}</td>
                <td className="p-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                    className="border border-line bg-transparent text-sm"
                    aria-label={`Status for ${o.id}`}
                  >
                    {ORDER_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-stone mt-1">{stageLabel(o.status)}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="p-6 text-sm text-stone">No sample orders match.</p>}
      </div>
    </div>
  )
}
