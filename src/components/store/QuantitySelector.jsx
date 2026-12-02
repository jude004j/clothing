export default function QuantitySelector({ value, onChange, min = 1, max = 12 }) {
  return (
    <div className="inline-flex items-center border border-ink">
      <button
        type="button"
        className="w-10 h-10"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span className="w-8 text-center text-sm">{value}</span>
      <button
        type="button"
        className="w-10 h-10"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  )
}
