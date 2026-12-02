import { useMemo, useState } from 'react'

export function useFilters(products) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [fit, setFit] = useState('all')
  const [size, setSize] = useState('all')
  const [color, setColor] = useState('all')
  const [price, setPrice] = useState('all')
  const [sort, setSort] = useState('featured')

  const colors = useMemo(() => {
    const set = new Set()
    products.forEach((p) => p.colors.forEach((c) => set.add(c.name)))
    return [...set]
  }, [products])

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.type !== 'blank')

    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      )
    }
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (fit !== 'all') list = list.filter((p) => p.fit === fit)
    if (size !== 'all') list = list.filter((p) => p.sizes.includes(size))
    if (color !== 'all') list = list.filter((p) => p.colors.some((c) => c.name === color))
    if (price === 'under-1000') list = list.filter((p) => p.price < 1000)
    if (price === '1000-1400') list = list.filter((p) => p.price >= 1000 && p.price <= 1400)
    if (price === 'over-1400') list = list.filter((p) => p.price > 1400)

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'newest') list = [...list].sort((a, b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0))
    if (sort === 'featured') {
      list = [...list].sort(
        (a, b) => (b.tags.includes('bestseller') ? 1 : 0) - (a.tags.includes('bestseller') ? 1 : 0),
      )
    }

    return list
  }, [products, query, category, fit, size, color, price, sort])

  const reset = () => {
    setQuery('')
    setCategory('all')
    setFit('all')
    setSize('all')
    setColor('all')
    setPrice('all')
    setSort('featured')
  }

  return {
    query,
    setQuery,
    category,
    setCategory,
    fit,
    setFit,
    size,
    setSize,
    color,
    setColor,
    price,
    setPrice,
    sort,
    setSort,
    colors,
    filtered,
    reset,
  }
}
