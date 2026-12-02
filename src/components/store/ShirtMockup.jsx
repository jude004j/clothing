import { useRef } from 'react'
import ReliableImage from './ReliableImage'

export default function ShirtMockup({
  colorHex,
  side,
  artwork,
  text,
  textColor,
  fontSize,
  pos,
  scale,
  onPosChange,
}) {
  const areaRef = useRef(null)
  const drag = useRef(null)

  const onPointerDown = (e) => {
    if (!onPosChange) return
    const rect = areaRef.current.getBoundingClientRect()
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      px: pos.x,
      py: pos.y,
      w: rect.width,
      h: rect.height,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!drag.current) return
    const dx = ((e.clientX - drag.current.x) / drag.current.w) * 100
    const dy = ((e.clientY - drag.current.y) / drag.current.h) * 100
    onPosChange({
      x: Math.min(80, Math.max(20, drag.current.px + dx)),
      y: Math.min(80, Math.max(20, drag.current.py + dy)),
    })
  }

  const end = () => {
    drag.current = null
  }

  return (
    <div className="relative mx-auto w-full max-w-md">
      <svg viewBox="0 0 400 480" className="w-full drop-shadow-sm">
        <path
          d="M132 70 L70 110 L92 150 L118 136 L118 430 L282 430 L282 136 L308 150 L330 110 L268 70 L248 88 L200 74 L152 88 Z"
          fill={colorHex}
          stroke="#111"
          strokeWidth="1.2"
        />
        <path d="M152 88 L200 74 L248 88 L248 108 L152 108 Z" fill={colorHex} stroke="#111" strokeWidth="1" />
      </svg>
      <div
        ref={areaRef}
        className="absolute left-[28%] right-[28%] top-[26%] bottom-[18%] overflow-hidden cursor-grab"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={end}
        onPointerLeave={end}
      >
        <p className="absolute top-1 left-1 text-[9px] tracking-widest uppercase text-stone/80 pointer-events-none">
          {side} · illustrative mockup
        </p>
        {artwork && (
          <ReliableImage
            src={artwork}
            alt="Uploaded artwork preview"
            draggable={false}
            loading="eager"
            className="absolute max-w-none select-none"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: `${scale}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
        {text && (
          <p
            className="absolute w-full text-center font-display tracking-widest pointer-events-none"
            style={{
              top: `${pos.y + 18}%`,
              color: textColor,
              fontSize: `${fontSize}px`,
            }}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  )
}
