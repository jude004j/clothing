import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CUSTOM_DESIGNS, CUSTOMERS, ORDERS } from '../data/sample'
import { listProducts } from '../services/catalogService'
import { slugify, stockKey } from '../utilities/format'
import { orderCode, uid } from '../utilities/ids'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(listProducts)
  const [orders, setOrders] = useState(ORDERS)
  const [customers, setCustomers] = useState(CUSTOMERS)
  const [designs, setDesigns] = useState(CUSTOM_DESIGNS)

  const addProduct = useCallback((payload) => {
    const product = {
      ...payload,
      id: uid('p'),
      slug: payload.slug || slugify(payload.name),
      tags: payload.tags || [],
      details: payload.details || [],
      sizes: payload.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    }
    setProducts((prev) => [product, ...prev])
    return product
  }, [])

  const updateProduct = useCallback((id, patch) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const adjustStock = useCallback((productId, color, size, delta) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p
        const key = stockKey(color, size)
        const next = Math.max(0, (p.stock?.[key] ?? 0) + delta)
        return { ...p, stock: { ...p.stock, [key]: next } }
      }),
    )
  }, [])

  const placeOrder = useCallback((payload) => {
    const id = orderCode()
    const order = {
      id,
      customerId: uid('c'),
      customerName: payload.name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address,
      createdAt: new Date().toISOString(),
      status: payload.items.some((i) => i.isCustom) ? 'artwork_review' : 'received',
      payment: payload.payment,
      items: payload.items,
      totals: payload.totals,
    }
    setOrders((prev) => [order, ...prev])

    setCustomers((prev) => {
      const existing = prev.find((c) => c.email === payload.email)
      if (existing) {
        return prev.map((c) =>
          c.email === payload.email ? { ...c, orders: c.orders + 1 } : c,
        )
      }
      return [
        {
          id: order.customerId,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          city: payload.city || '—',
          orders: 1,
        },
        ...prev,
      ]
    })

    payload.items.forEach((item) => {
      if (item.productId && item.color && item.size) {
        setProducts((prev) =>
          prev.map((p) => {
            if (p.id !== item.productId) return p
            const key = stockKey(item.color, item.size)
            const next = Math.max(0, (p.stock?.[key] ?? 0) - item.qty)
            return { ...p, stock: { ...p.stock, [key]: next } }
          }),
        )
      }
      if (item.isCustom) {
        setDesigns((d) => [
          {
            id: uid('cd'),
            orderId: id,
            customerName: payload.name,
            artwork: item.custom?.artwork || '',
            text: item.custom?.text || '',
            sides: item.custom?.sides || 'front',
            status: 'pending',
            comment: '',
            createdAt: new Date().toISOString(),
          },
          ...d,
        ])
      }
    })

    return order
  }, [])

  const updateOrderStatus = useCallback((id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
  }, [])

  const reviewDesign = useCallback((id, status, comment) => {
    setDesigns((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status, comment } : d)),
    )
  }, [])

  const getProduct = useCallback(
    (slugOrId) => products.find((p) => p.slug === slugOrId || p.id === slugOrId),
    [products],
  )

  const value = useMemo(
    () => ({
      products,
      orders,
      customers,
      designs,
      addProduct,
      updateProduct,
      deleteProduct,
      adjustStock,
      placeOrder,
      updateOrderStatus,
      reviewDesign,
      getProduct,
    }),
    [
      products,
      orders,
      customers,
      designs,
      addProduct,
      updateProduct,
      deleteProduct,
      adjustStock,
      placeOrder,
      updateOrderStatus,
      reviewDesign,
      getProduct,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
