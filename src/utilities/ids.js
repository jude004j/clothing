export function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function orderCode() {
  const n = Math.floor(1000 + Math.random() * 9000)
  return `TL-DEMO-${n}`
}
