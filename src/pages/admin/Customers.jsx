import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utilities/format'

export default function AdminCustomers() {
  const { customers, orders } = useStore()

  return (
    <div>
      <h1 className="font-serif text-4xl">Customers</h1>
      <p className="text-xs text-stone mt-2">Sample contacts. Phone numbers are masked on purpose.</p>
      <div className="mt-6 space-y-4">
        {customers.map((c) => {
          const history = orders.filter((o) => o.email === c.email || o.customerId === c.id)
          return (
            <article key={c.id} className="border border-line bg-cream p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-stone">
                    {c.email} · {c.phone} · {c.city}
                  </p>
                </div>
                <p className="text-xs uppercase tracking-widest text-stone">{history.length} orders</p>
              </div>
              <ul className="mt-3 text-sm space-y-1">
                {history.map((o) => (
                  <li key={o.id}>
                    {o.id} · {o.status} · {formatINR(o.totals.total)}
                  </li>
                ))}
                {history.length === 0 && <li className="text-stone">No orders in this session.</li>}
              </ul>
            </article>
          )
        })}
      </div>
    </div>
  )
}
