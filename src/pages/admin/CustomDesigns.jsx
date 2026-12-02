import { useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { formatDate } from '../../utilities/format'

import ReliableImage from '../../components/store/ReliableImage'

export default function CustomDesigns() {
  const { designs, reviewDesign } = useStore()
  const [comments, setComments] = useState({})

  return (
    <div>
      <h1 className="font-serif text-4xl">Custom designs</h1>
      <p className="text-xs text-stone mt-2">Customer artwork for demo print jobs. Approve or reject in this session only.</p>
      <div className="mt-6 grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {designs.map((d) => (
          <article key={d.id} className="border border-line bg-cream p-4">
            {d.artwork ? (
              <ReliableImage src={d.artwork} alt={`Artwork for ${d.orderId}`} loading="lazy" sizes="(min-width: 768px) 33vw, 100vw" width="600" height="400" className="w-full h-48 object-cover bg-sand" />
            ) : (
              <div className="h-48 bg-sand flex items-center justify-center text-sm text-stone">No file</div>
            )}
            <p className="mt-3 text-sm">{d.customerName}</p>
            <p className="text-xs text-stone">
              {d.orderId} · {d.sides} · {formatDate(d.createdAt)}
            </p>
            {d.text && <p className="text-sm mt-1">Text: {d.text}</p>}
            <p className="text-[11px] uppercase tracking-widest mt-2">{d.status}</p>
            <textarea
              className="mt-2 w-full border border-line px-2 py-1 text-sm bg-transparent"
              placeholder="Review comment"
              value={comments[d.id] ?? d.comment}
              onChange={(e) => setComments((c) => ({ ...c, [d.id]: e.target.value }))}
            />
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className="bg-ink text-cream px-3 py-1 text-[11px] uppercase tracking-widest"
                onClick={() => reviewDesign(d.id, 'approved', comments[d.id] ?? d.comment)}
              >
                Approve
              </button>
              <button
                type="button"
                className="border border-ink px-3 py-1 text-[11px] uppercase tracking-widest"
                onClick={() => reviewDesign(d.id, 'rejected', comments[d.id] ?? d.comment)}
              >
                Reject
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
