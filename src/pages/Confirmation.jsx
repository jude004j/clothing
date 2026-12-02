import { Link, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatINR, formatDate, stageLabel } from '../utilities/format'

export default function Confirmation() {
  const { id } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="px-6 py-24 text-center">
        <p>No demo order with that code in this session.</p>
        <Link to="/track" className="underline mt-3 inline-block">
          Track a sample order
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="text-[11px] tracking-[0.22em] uppercase text-stone">Demo confirmation</p>
      <h1 className="font-serif text-5xl mt-2">Order recorded locally</h1>
      <p className="mt-4 text-sm text-stone">
        Nothing was charged and nothing will ship. The record lives in memory until you refresh.
      </p>
      <div className="mt-8 border border-line p-6 space-y-3 text-sm">
        <p>
          <span className="text-stone">Code </span>
          {order.id}
        </p>
        <p>
          <span className="text-stone">Date </span>
          {formatDate(order.createdAt)}
        </p>
        <p>
          <span className="text-stone">Status </span>
          {stageLabel(order.status)}
        </p>
        <p>
          <span className="text-stone">Ship to </span>
          {order.customerName}, {order.address}
        </p>
        <ul className="border-t border-line pt-3 space-y-1">
          {order.items.map((i, idx) => (
            <li key={idx}>
              {i.name} · {i.size}/{i.color} × {i.qty}
            </li>
          ))}
        </ul>
        <p className="font-medium">Total {formatINR(order.totals.total)}</p>
      </div>
      <div className="mt-8 flex gap-4 text-[11px] tracking-[0.2em] uppercase">
        <Link to={`/track?code=${order.id}`} className="underline">
          Track
        </Link>
        <Link to="/shop" className="underline">
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
