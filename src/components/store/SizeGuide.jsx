import { SIZE_CHART } from '../../data/constants'

export default function SizeGuide({ open, onClose }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-ink/40 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal>
      <div className="bg-cream w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-display text-3xl tracking-wide">Size guide</h2>
          <button type="button" onClick={onClose} className="text-sm tracking-widest uppercase">
            Close
          </button>
        </div>
        <p className="text-xs text-stone mb-4">
          Sample measurements in inches. Always check the product fabric note — oversized bodies run long.
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-[11px] tracking-widest uppercase text-stone">
              <th className="py-2">Size</th>
              <th>Chest</th>
              <th>Length</th>
              <th>Shoulder</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.map((row) => (
              <tr key={row.size} className="border-b border-line">
                <td className="py-2">{row.size}</td>
                <td>{row.chest}</td>
                <td>{row.length}</td>
                <td>{row.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
