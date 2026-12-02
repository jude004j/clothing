import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/store/ProductCard'
import { useStore } from '../context/StoreContext'
import { useFilters } from '../hooks/useFilters'
import { CATEGORIES, FITS, SIZES } from '../data/constants'

export default function Shop() {
  const { products } = useStore()
  const [params] = useSearchParams()
  const filters = useFilters(products)

  useEffect(() => {
    const q = params.get('q')
    const cat = params.get('category')
    if (q) filters.setQuery(q)
    if (cat) filters.setCategory(cat)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const selectClass = 'border border-line bg-transparent px-3 py-2 text-sm w-full'

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <p className="text-[11px] tracking-[0.22em] uppercase text-stone">Catalogue</p>
      <h1 className="font-serif text-5xl mt-1">Shop</h1>
      <p className="text-sm text-stone mt-3 max-w-xl">
        Ready-made printed tees from the sample drop. Filter locally — stock figures reset when
        you refresh the page.
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-6">
        <input
          value={filters.query}
          onChange={(e) => filters.setQuery(e.target.value)}
          placeholder="Search"
          className={`${selectClass} md:col-span-2`}
          aria-label="Search products"
        />
        <select className={selectClass} value={filters.category} onChange={(e) => filters.setCategory(e.target.value)} aria-label="Category">
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <select className={selectClass} value={filters.fit} onChange={(e) => filters.setFit(e.target.value)} aria-label="Fit">
          <option value="all">All fits</option>
          {FITS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
        <select className={selectClass} value={filters.size} onChange={(e) => filters.setSize(e.target.value)} aria-label="Size">
          <option value="all">All sizes</option>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select className={selectClass} value={filters.color} onChange={(e) => filters.setColor(e.target.value)} aria-label="Colour">
          <option value="all">All colours</option>
          {filters.colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select className={selectClass} value={filters.price} onChange={(e) => filters.setPrice(e.target.value)} aria-label="Price">
          <option value="all">Any price</option>
          <option value="under-1000">Under ₹1,000</option>
          <option value="1000-1400">₹1,000–₹1,400</option>
          <option value="over-1400">Over ₹1,400</option>
        </select>
        <select className={selectClass} value={filters.sort} onChange={(e) => filters.setSort(e.target.value)} aria-label="Sort">
          <option value="featured">Featured</option>
          <option value="newest">New first</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>
      <button type="button" onClick={filters.reset} className="mt-3 text-[11px] tracking-widest uppercase text-stone">
        Reset filters
      </button>

      {filters.filtered.length === 0 ? (
        <p className="py-20 text-center text-stone">No sample products match those filters.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {filters.filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
