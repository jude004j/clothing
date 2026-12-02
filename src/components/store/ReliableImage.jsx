import { useEffect, useState } from 'react'
import { FALLBACK_IMAGE } from '../../data/productImages'

export default function ReliableImage({ src, fallbackSrc = FALLBACK_IMAGE, sizes = '100vw', ...props }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  const imageSrc = failed || !src ? fallbackSrc : src
  const srcSet = imageSrc.startsWith('/images/')
    ? `${imageSrc.replace('.webp', '-480.webp')} 480w, ${imageSrc.replace('.webp', '-900.webp')} 900w, ${imageSrc} 1200w`
    : undefined

  return (
    <img
      {...props}
      src={imageSrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      onError={(event) => {
        if (imageSrc !== fallbackSrc) setFailed(true)
        else event.currentTarget.style.visibility = 'hidden'
      }}
      decoding="async"
    />
  )
}