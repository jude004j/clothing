import { Link } from 'react-router-dom'
import { formatINR } from '../../utilities/format'
import ReliableImage from './ReliableImage'

export default function ProductCard({ product }) {
  const image = product.colors[0]?.images[0]
  const hover = product.colors[0]?.images[1] || image

  return (
    <article>
      <Link to={`/shop/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
          <ReliableImage
            src={image}
            alt={`${product.name} in ${product.colors[0]?.name || 'sample colour'}`}
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, 50vw"
            width="900"
            height="1200"
            className="h-full w-full object-cover transition duration-500 group-hover:opacity-0"
          />
          <ReliableImage
            src={hover}
            alt=""
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, 50vw"
            width="900"
            height="1200"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
          {product.tags.includes('new') && (
            <span className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-cream px-2 py-1">
              New
            </span>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm">{product.name}</h3>
            <p className="text-[11px] uppercase tracking-[0.16em] text-stone mt-1">
              {product.fit} · {product.category}
            </p>
          </div>
          <p className="text-sm whitespace-nowrap">{formatINR(product.price)}</p>
        </div>
      </Link>
    </article>
  )
}
