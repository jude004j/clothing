import { useStore } from '../../context/StoreContext'
import { SIZES } from '../../data/constants'
import { stockKey } from '../../utilities/format'

export default function Inventory() {
  const { products, adjustStock } = useStore()

  return (
    <div>
      <h1 className="font-serif text-4xl">Inventory</h1>
      <p className="text-xs text-stone mt-2">Sample units by size and colour. Cells at 4 or below are flagged low.</p>
      <div className="mt-6 space-y-8">
        {products.map((p) => (
          <section key={p.id} className="border border-line bg-cream p-4 overflow-x-auto">
            <h2 className="text-sm font-medium mb-3">{p.name}</h2>
            {p.colors.map((c) => (
              <div key={c.name} className="mb-4">
                <p className="text-[11px] uppercase tracking-widest text-stone mb-2">{c.name}</p>
                <div className="flex gap-2 min-w-max">
                  {SIZES.map((s) => {
                    const n = p.stock?.[stockKey(c.name, s)] ?? 0
                    const low = n <= 4
                    return (
                      <div key={s} className={`border px-2 py-2 w-24 ${low ? 'border-ink bg-paper' : 'border-line'}`}>
                        <p className="text-[10px] uppercase tracking-widest">{s}</p>
                        <p className="text-lg">{n}</p>
                        {low && <p className="text-[10px] uppercase">Low</p>}
                        <div className="flex gap-1 mt-1">
                          <button type="button" className="text-xs border px-1" onClick={() => adjustStock(p.id, c.name, s, -1)}>
                            −
                          </button>
                          <button type="button" className="text-xs border px-1" onClick={() => adjustStock(p.id, c.name, s, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
