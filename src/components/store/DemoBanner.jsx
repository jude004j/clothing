import { Link } from 'react-router-dom'

export default function DemoBanner() {
  return (
    <div className="bg-ink text-cream text-[11px] tracking-[0.18em] uppercase px-4 py-2 text-center">
      Portfolio demonstration — sample catalogue, local cart, no live payments.{' '}
      <Link to="/admin" className="underline underline-offset-4">
        Open demo admin
      </Link>
    </div>
  )
}
