import { useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utilities/format'
import { SIZES } from '../../data/constants'
import { imageFor } from '../../data/productImages'
import ReliableImage from '../../components/store/ReliableImage'
import { readValidatedImage } from '../../utilities/readValidatedImage'

const blankForm = {
  name: '',
  price: '',
  category: 'unisex',
  fit: 'regular',
  type: 'ready-made',
  fabric: '',
  description: '',
  colorName: 'Ink',
  colorHex: '#161616',
  image: '',
}

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [open, setOpen] = useState(false)
  const [uploadError, setUploadError] = useState('')

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const input = e.currentTarget
    setUploadError('')
    try {
      const image = await readValidatedImage(file)
      setForm((current) => ({ ...current, image }))
    } catch (uploadFailure) {
      setUploadError(uploadFailure.message)
      input.value = ''
    }
  }

  const startNew = () => {
    setEditing(null)
    setForm(blankForm)
    setOpen(true)
  }

  const startEdit = (p) => {
    setEditing(p.id)
    setForm({
      name: p.name,
      price: String(p.price),
      category: p.category,
      fit: p.fit,
      type: p.type,
      fabric: p.fabric,
      description: p.description,
      colorName: p.colors[0]?.name || 'Ink',
      colorHex: p.colors[0]?.hex || '#161616',
      image: p.colors[0]?.images[0] || '',
    })
    setOpen(true)
  }

  const save = (e) => {
    e.preventDefault()
    const price = Number(form.price)
    if (!form.name.trim() || !price) return
    const colors = [
      {
        name: form.colorName,
        hex: form.colorHex,
        images: [form.image || imageFor('photo-1521572163474-6864f9cf17ab')],
      },
    ]
    const stock = {}
    SIZES.forEach((s) => {
      stock[`${form.colorName}-${s}`] = 12
    })
    const payload = {
      name: form.name,
      price,
      category: form.category,
      fit: form.fit,
      type: form.type,
      fabric: form.fabric || 'Sample cotton',
      description: form.description || 'Sample product added in the demo admin.',
      details: ['Demo record'],
      colors,
      sizes: SIZES,
      stock,
      tags: ['new'],
    }
    if (editing) updateProduct(editing, payload)
    else addProduct(payload)
    setOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-4xl">Products</h1>
        <button type="button" onClick={startNew} className="bg-ink text-cream px-4 py-2 text-[11px] tracking-widest uppercase">
          Add product
        </button>
      </div>
      <p className="text-xs text-stone mt-2">CRUD is local state. Refreshing the browser restores the sample catalogue.</p>

      <div className="mt-6 overflow-x-auto border border-line bg-cream">
        <table className="w-full text-sm min-w-[720px]">
          <thead className="text-left text-[11px] uppercase tracking-widest text-stone border-b border-line">
            <tr>
              <th className="p-3">Name</th>
              <th>Type</th>
              <th>Category</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="p-3">{p.name}</td>
                <td>{p.type}</td>
                <td>{p.category}</td>
                <td>{formatINR(p.price)}</td>
                <td className="text-right pr-3 space-x-3">
                  <button type="button" className="text-[11px] uppercase tracking-widest" onClick={() => startEdit(p)}>
                    Edit
                  </button>
                  <button type="button" className="text-[11px] uppercase tracking-widest text-stone" onClick={() => deleteProduct(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-ink/40 z-50 flex items-center justify-center p-4">
          <form onSubmit={save} className="bg-cream w-full max-w-lg p-6 space-y-3 max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif text-2xl">{editing ? 'Edit product' : 'Add product'}</h2>
            <input
              required
              placeholder="Name"
              className="w-full border border-ink px-3 py-2 bg-transparent"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              type="number"
              min="1"
              placeholder="Price (INR)"
              className="w-full border border-ink px-3 py-2 bg-transparent"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <div className="grid grid-cols-3 gap-2">
              <select className="border border-ink px-2 py-2 bg-transparent" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="unisex">Unisex</option>
              </select>
              <select className="border border-ink px-2 py-2 bg-transparent" value={form.fit} onChange={(e) => setForm({ ...form, fit: e.target.value })}>
                <option value="regular">Regular</option>
                <option value="oversized">Oversized</option>
              </select>
              <select className="border border-ink px-2 py-2 bg-transparent" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="ready-made">Ready-made</option>
                <option value="blank">Blank</option>
              </select>
            </div>
            <textarea
              placeholder="Description"
              className="w-full border border-ink px-3 py-2 bg-transparent"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <input
              placeholder="Fabric note"
              className="w-full border border-ink px-3 py-2 bg-transparent"
              value={form.fabric}
              onChange={(e) => setForm({ ...form, fabric: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Colour name"
                className="border border-ink px-3 py-2 bg-transparent"
                value={form.colorName}
                onChange={(e) => setForm({ ...form, colorName: e.target.value })}
              />
              <input type="color" value={form.colorHex} onChange={(e) => setForm({ ...form, colorHex: e.target.value })} />
            </div>
            <label className="text-xs block">
              Product image
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} aria-describedby={uploadError ? 'product-image-error' : undefined} className="block mt-1" />
            </label>
            {uploadError && <p id="product-image-error" role="alert" className="text-sm">{uploadError}</p>}
            {form.image && <ReliableImage src={form.image} alt="Product image preview" sizes="96px" width="96" height="96" className="h-24 object-cover" />}
            <div className="flex gap-3 pt-2">
              <button type="submit" className="bg-ink text-cream px-4 py-2 text-[11px] tracking-widest uppercase">
                Save
              </button>
              <button type="button" onClick={() => setOpen(false)} className="text-[11px] tracking-widest uppercase">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
