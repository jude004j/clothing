import { useStore } from '../../context/StoreContext'
import { ORDER_STAGES } from '../../data/constants'
import { formatDate } from '../../utilities/format'

export default function PrintingQueue() {
  const { orders, updateOrderStatus } = useStore()

  return (
    <div>
      <h1 className="font-serif text-4xl">Printing queue</h1>
      <p className="text-xs text-stone mt-2">Work-order board. Drag is not required — advance a job with the control on the card.</p>
      <div className="mt-6 overflow-x-auto">
        <div className="flex gap-3 min-w-max items-start">
          {ORDER_STAGES.map((stage, idx) => {
            const jobs = orders.filter((o) => o.status === stage.id)
            return (
              <section key={stage.id} className="w-56 border border-line bg-cream p-3">
                <h2 className="text-[11px] uppercase tracking-widest mb-3">
                  {stage.label}
                  <span className="text-stone ml-2">{jobs.length}</span>
                </h2>
                <div className="space-y-2">
                  {jobs.map((o) => (
                    <article key={o.id} className="border border-line p-2 text-xs">
                      <p className="font-medium">{o.id}</p>
                      <p className="text-stone mt-1">{o.customerName}</p>
                      <p className="text-stone">{formatDate(o.createdAt)}</p>
                      {o.items.some((i) => i.isCustom) && <p className="mt-1">Custom print</p>}
                      {idx < ORDER_STAGES.length - 1 && (
                        <button
                          type="button"
                          className="mt-2 w-full border border-ink py-1 uppercase tracking-widest text-[10px]"
                          onClick={() => updateOrderStatus(o.id, ORDER_STAGES[idx + 1].id)}
                        >
                          Advance
                        </button>
                      )}
                    </article>
                  ))}
                  {jobs.length === 0 && <p className="text-stone text-xs">Empty</p>}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
