import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <h1 className="font-display text-8xl">404</h1>
      <p className="mt-4 text-stone">That page is not in the demo.</p>
      <Link to="/" className="inline-block mt-6 underline">
        Home
      </Link>
    </div>
  )
}
