import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { ORDER_STAGES } from '../data/constants'
import { formatDate, stageLabel } from '../utilities/format'

export default function TrackOrder() {
  const { orders } = useStore()
  const [params] = useSearchParams()
  const [code, setCode] = useState(params.get('code') || '')
  const [lookup, setLookup] = useState(params.get('code') || '')

  const order = useMemo(
    () => orders.find((o) => o.id.toLowerCase() === lookup.trim().toLowerCase()),
    [orders, lookup],
  )

  const stageIndex = ORDER_STAGES.findIndex((s) => s.id === order?.status)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-5xl">Track order</h1>
      <p className="mt-3 text-sm text-stone">
        Try a sample code such as <span className="text-ink">TL-DEMO-2041</span>. Status follows
        the local admin queue.
      </p>
      <form
        className="mt-8 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          setLookup(code)
        }}
      >
        <label htmlFor="code" className="sr-only">
          Order code
        </label>
        <input
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="flex-1 border border-ink bg-transparent px-3 py-2"
          placeholder="TL-DEMO-0000"
        />
        <button type="submit" className="bg-ink text-cream px-5 text-[11px] tracking-widest uppercase">
          Look up
        </button>
      </form>

      {lookup && !order && <p className="mt-8 text-sm">No demo order with that code in this session.</p>}

      {order && (
        <div className="mt-10">
          <p className="text-sm">
            {order.id} · {formatDate(order.createdAt)} · {stageLabel(order.status)}
          </p>
          <ol className="mt-8 space-y-3">
            {ORDER_STAGES.map((stage, i) => (
              <li
                key={stage.id}
                className={`border-l-2 pl-4 py-1 ${
                  i <= stageIndex ? 'border-ink text-ink' : 'border-line text-stone'
                }`}
              >
                {stage.label}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
