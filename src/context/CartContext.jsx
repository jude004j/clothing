import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { COUPONS } from '../data/constants'
import { applyCoupon } from '../utilities/pricing'
import { uid } from '../utilities/ids'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [couponCode, setCouponCode] = useState('')
  const [couponError, setCouponError] = useState('')

  const addItem = useCallback((item) => {
    setItems((prev) => {
      const match = prev.find(
        (p) =>
          !item.isCustom &&
          p.productId === item.productId &&
          p.size === item.size &&
          p.color === item.color &&
          !p.isCustom,
      )
      if (match) {
        return prev.map((p) =>
          p.lineId === match.lineId ? { ...p, qty: p.qty + (item.qty || 1) } : p,
        )
      }
      return [...prev, { ...item, lineId: uid('line'), qty: item.qty || 1 }]
    })
  }, [])

  const updateQty = useCallback((lineId, qty) => {
    setItems((prev) =>
      prev
        .map((p) => (p.lineId === lineId ? { ...p, qty } : p))
        .filter((p) => p.qty > 0),
    )
  }, [])

  const removeItem = useCallback((lineId) => {
    setItems((prev) => prev.filter((p) => p.lineId !== lineId))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setCouponCode('')
    setCouponError('')
  }, [])

  const applyCode = useCallback((code) => {
    const key = code.trim().toUpperCase()
    if (!COUPONS[key]) {
      setCouponError('That code is not in the demo list.')
      setCouponCode('')
      return
    }
    setCouponCode(key)
    setCouponError('')
  }, [])

  const coupon = couponCode ? { code: couponCode, ...COUPONS[couponCode] } : null
  const totals = useMemo(() => applyCoupon(items, coupon), [items, coupon])
  const count = items.reduce((n, i) => n + i.qty, 0)

  const value = useMemo(
    () => ({
      items,
      count,
      coupon,
      couponError,
      totals,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      applyCode,
    }),
    [items, count, coupon, couponError, totals, addItem, updateQty, removeItem, clearCart, applyCode],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
