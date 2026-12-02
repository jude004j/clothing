import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/store/ProductCard'
import QuantitySelector from '../components/store/QuantitySelector'
import SizeGuide from '../components/store/SizeGuide'
import ReliableImage from '../components/store/ReliableImage'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { formatINR, stockKey } from '../utilities/format'

export default function ProductDetail() {
  const { slug } = useParams()
  const { getProduct, products } = useStore()
  const { addItem } = useCart()
  const product = getProduct(slug)

  const [colorIndex, setColorIndex] = useState(0)
  const [imageIndex, setImageIndex] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  const color = product?.colors[colorIndex]
  const stock = product && color && size ? product.stock[stockKey(color.name, size)] ?? 0 : null

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter((p) => p.id !== product.id && p.category === product.category && p.type === product.type)
      .slice(0, 4)
  }, [product, products])

  if (!product) {
    return (
      <div className="px-6 py-24 text-center">
        <p>That sample product is not in the catalogue.</p>
        <Link to="/shop" className="underline mt-4 inline-block">
          Back to shop
        </Link>
      </div>
    )
  }

  const add = () => {
    if (!size) {
      setError('Choose a size.')
      return
    }
    if (stock === 0) {
      setError('That size is marked low / out in the sample inventory.')
      return
    }
    setError('')
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size,
      color: color.name,
      colorHex: color.hex,
      image: color.images[0],
      qty,
      isCustom: false,
    })
    setAdded(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <div className="aspect-[3/4] bg-sand overflow-hidden">
            <ReliableImage
              src={color.images[imageIndex]}
              alt={`${product.name} in ${color.name}`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              width="900"
              height="1200"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-2 flex gap-2">
            {color.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setImageIndex(i)}
                className={`w-16 h-20 overflow-hidden ${i === imageIndex ? 'ring-1 ring-ink' : ''}`}
              >
                <ReliableImage src={src} alt={`${product.name} thumbnail ${i + 1}`} loading="lazy" sizes="64px" width="160" height="200" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-stone">
            {product.category} · {product.fit}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl mt-2">{product.name}</h1>
          <p className="mt-3 text-lg">{formatINR(product.price)}</p>
          <p className="mt-6 text-sm leading-7 text-stone">{product.description}</p>

          <fieldset className="mt-8">
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-3">Colour — {color.name}</legend>
            <div className="flex gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => {
                    setColorIndex(i)
                    setImageIndex(0)
                  }}
                  className={`h-8 w-8 border ${i === colorIndex ? 'border-ink' : 'border-line'}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-3 flex justify-between w-full">
              <span>Size</span>
              <button type="button" className="normal-case tracking-normal" onClick={() => setGuide(true)}>
                Size guide
              </button>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const n = product.stock[stockKey(color.name, s)] ?? 0
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={n === 0}
                    onClick={() => setSize(s)}
                    className={`h-10 min-w-10 px-3 border text-sm ${
                      size === s ? 'bg-ink text-cream border-ink' : 'border-ink'
                    } disabled:opacity-30`}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
            {stock !== null && (
              <p className="text-xs text-stone mt-2">
                Sample stock: {stock} {stock <= 4 ? '· low' : ''}
              </p>
            )}
          </fieldset>

          <div className="mt-6 flex items-center gap-4">
            <QuantitySelector value={qty} onChange={setQty} />
            <button
              type="button"
              onClick={add}
              className="flex-1 bg-ink text-cream h-10 text-[11px] tracking-[0.22em] uppercase"
            >
              Add to cart
            </button>
          </div>
          {error && <p className="text-sm mt-2">{error}</p>}
          {added && (
            <p className="text-sm mt-2">
              Added.{' '}
              <Link to="/cart" className="underline">
                View cart
              </Link>
            </p>
          )}

          <div className="mt-10 border-t border-line pt-6 text-sm space-y-2">
            <p>
              <span className="text-[11px] tracking-[0.18em] uppercase text-stone">Fabric </span>
              {product.fabric}
            </p>
            <ul className="list-disc ml-4 text-stone">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-3xl mb-6">Related</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      <SizeGuide open={guide} onClose={() => setGuide(false)} />
    </div>
  )
}
