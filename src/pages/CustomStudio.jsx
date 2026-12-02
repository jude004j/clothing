import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ShirtMockup from '../components/store/ShirtMockup'
import QuantitySelector from '../components/store/QuantitySelector'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { SIZES } from '../data/constants'
import { formatINR } from '../utilities/format'
import { customPrice } from '../utilities/pricing'
import { readValidatedImage } from '../utilities/readValidatedImage'

const BLANK_COLORS = [
  { name: 'Ink', hex: '#161616' },
  { name: 'Bone', hex: '#e8e0d4' },
  { name: 'White', hex: '#f7f7f7' },
  { name: 'Navy', hex: '#1b2636' },
  { name: 'Olive', hex: '#3f4636' },
]

export default function CustomStudio() {
  const { products } = useStore()
  const { addItem } = useCart()
  const blanks = products.filter((p) => p.type === 'blank')

  const [blankId, setBlankId] = useState(blanks[0]?.id || '')
  const [color, setColor] = useState(BLANK_COLORS[0])
  const [size, setSize] = useState('M')
  const [sides, setSides] = useState('front')
  const [artwork, setArtwork] = useState('')
  const [text, setText] = useState('')
  const [textColor, setTextColor] = useState('#111111')
  const [fontSize, setFontSize] = useState(28)
  const [scale, setScale] = useState(55)
  const [pos, setPos] = useState({ x: 50, y: 42 })
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')
  const [uploadError, setUploadError] = useState('')

  const blank = blanks.find((b) => b.id === blankId) || blanks[0]
  const previewSide = sides === 'back' ? 'back' : 'front'
  const price = useMemo(
    () => customPrice({ sides, hasArtwork: Boolean(artwork), hasText: Boolean(text.trim()) }),
    [sides, artwork, text],
  )

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const input = e.currentTarget
    setUploadError('')
    try {
      setArtwork(await readValidatedImage(file))
    } catch (uploadFailure) {
      setUploadError(uploadFailure.message)
      input.value = ''
    }
  }

  const add = () => {
    if (!artwork && !text.trim()) {
      setError('Upload artwork or add text before adding to cart.')
      return
    }
    if (!size) {
      setError('Choose a size.')
      return
    }
    setError('')
    addItem({
      productId: blank?.id,
      name: `Custom ${blank?.name || 'tee'}`,
      price,
      size,
      color: color.name,
      colorHex: color.hex,
      image: artwork || blank?.colors[0]?.images[0],
      qty,
      isCustom: true,
      custom: {
        artwork,
        text,
        textColor,
        fontSize,
        sides,
        scale,
        pos,
      },
    })
    setAdded(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <p className="text-[11px] tracking-[0.22em] uppercase text-stone">Studio</p>
      <h1 className="font-serif text-5xl mt-1">Custom design</h1>
      <p className="mt-3 text-sm text-stone max-w-2xl">
        Illustrative placement only — not a print proof. Artwork stays in this browser session.
        Estimated price is a demo tariff, not a quote.
      </p>

      <div className="mt-10 grid lg:grid-cols-2 gap-12">
        <div className="bg-paper p-6">
          <ShirtMockup
            colorHex={color.hex}
            side={previewSide}
            artwork={artwork}
            text={text}
            textColor={textColor}
            fontSize={fontSize}
            pos={pos}
            scale={scale}
            onPosChange={setPos}
          />
          <label className="mt-4 block text-xs text-stone">
            Artwork scale
            <input
              type="range"
              min="25"
              max="90"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-full mt-2"
            />
          </label>
          <p className="text-xs text-stone mt-2">Drag artwork on the mockup to reposition.</p>
        </div>

        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault()
            add()
          }}
        >
          <fieldset>
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-2">Blank body</legend>
            <select
              className="w-full border border-ink bg-transparent px-3 py-2"
              value={blank?.id}
              onChange={(e) => setBlankId(e.target.value)}
            >
              {blanks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-2">Colour</legend>
            <div className="flex gap-2">
              {BLANK_COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 border ${color.name === c.name ? 'border-ink ring-1 ring-ink' : 'border-line'}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-2">Size</legend>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`h-10 min-w-10 border ${size === s ? 'bg-ink text-cream' : 'border-ink'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[11px] tracking-[0.2em] uppercase mb-2">Print side</legend>
            {['front', 'back', 'both'].map((s) => (
              <label key={s} className="mr-4 text-sm">
                <input
                  type="radio"
                  name="sides"
                  value={s}
                  checked={sides === s}
                  onChange={() => setSides(s)}
                  className="mr-1"
                />
                {s}
              </label>
            ))}
          </fieldset>

          <div>
            <label className="text-[11px] tracking-[0.2em] uppercase block mb-2" htmlFor="art">
              Upload artwork
            </label>
            <input id="art" type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} aria-describedby={uploadError ? 'art-upload-error' : undefined} className="text-sm" />
            {uploadError && <p id="art-upload-error" role="alert" className="mt-2 text-sm">{uploadError}</p>}
          </div>

          <div>
            <label className="text-[11px] tracking-[0.2em] uppercase block mb-2" htmlFor="txt">
              Custom text
            </label>
            <input
              id="txt"
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 24))}
              className="w-full border border-ink bg-transparent px-3 py-2"
              placeholder="Up to 24 characters"
            />
            <div className="mt-3 flex gap-4 items-center">
              <label className="text-sm flex items-center gap-2">
                Type colour
                <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
              </label>
              <label className="text-sm flex-1">
                Size
                <input
                  type="range"
                  min="16"
                  max="48"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-line pt-4">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-stone">Estimated demo price</p>
              <p className="text-2xl mt-1">{formatINR(price)}</p>
            </div>
            <QuantitySelector value={qty} onChange={setQty} />
          </div>

          {error && <p className="text-sm">{error}</p>}
          <button type="submit" className="w-full bg-ink text-cream h-12 text-[11px] tracking-[0.22em] uppercase">
            Add custom tee to cart
          </button>
          {added && (
            <p className="text-sm">
              In the demo cart.{' '}
              <Link className="underline" to="/cart">
                Checkout
              </Link>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
