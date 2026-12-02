import { Link } from 'react-router-dom'
import ProductCard from '../components/store/ProductCard'
import ReliableImage from '../components/store/ReliableImage'
import { useStore } from '../context/StoreContext'
import { GALLERY, REVIEWS } from '../data/sample'
import { imageFor } from '../data/productImages'

const hero = imageFor('photo-1576566588028-4147f3842f27')
const promo = imageFor('photo-1523381210434-271e8be1f52b')
const story = imageFor('photo-1441984904996-e0b6ba687e04')

export default function Home() {
  const { products } = useStore()
  const ready = products.filter((p) => p.type === 'ready-made')
  const arrivals = ready.filter((p) => p.tags.includes('new')).slice(0, 4)
  const sellers = ready.filter((p) => p.tags.includes('bestseller')).slice(0, 4)

  return (
    <div>
      <section className="relative min-h-[88vh] bg-ink text-cream overflow-hidden">
        <ReliableImage
          src={hero}
          alt="Person wearing a printed T-shirt"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          width="1200"
          height="800"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 min-h-[88vh] flex flex-col justify-end pb-16 pt-32">
          <p className="text-[11px] tracking-[0.28em] uppercase mb-4">Bengaluru atelier · sample collection</p>
          <h1 className="font-display text-[18vw] leading-[0.8] sm:text-[9rem] tracking-wide">
            WEAR YOUR
            <br />
            OWN STORY.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="bg-cream text-ink px-6 py-3 text-[11px] tracking-[0.22em] uppercase"
            >
              Shop collection
            </Link>
            <Link
              to="/custom"
              className="border border-cream px-6 py-3 text-[11px] tracking-[0.22em] uppercase"
            >
              Print your artwork
            </Link>
          </div>
        </div>
      </section>

      <div className="border-y border-line overflow-hidden py-3 bg-paper">
        <div className="marquee-track flex w-max gap-12 text-[11px] tracking-[0.35em] uppercase text-stone">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 px-6">
              <span>240 GSM cotton</span>
              <span>Screen print</span>
              <span>Oversized cut</span>
              <span>Custom artwork</span>
              <span>Made to order</span>
              <span>Independent label</span>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-stone">This drop</p>
            <h2 className="font-serif text-4xl mt-1">New arrivals</h2>
          </div>
          <Link to="/shop" className="text-[11px] tracking-[0.2em] uppercase border-b border-ink pb-1">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {arrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 min-h-[70vh]">
        <ReliableImage src={promo} alt="Printed T-shirts arranged in a studio" loading="lazy" sizes="(min-width: 768px) 50vw, 100vw" width="1200" height="800" className="h-full w-full object-cover min-h-[320px]" />
        <div className="bg-paper flex flex-col justify-center px-8 md:px-16 py-16">
          <p className="text-[11px] tracking-[0.22em] uppercase text-stone">Custom printing</p>
          <h2 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">
            Send the file.
            <br />
            We set the type.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-stone max-w-md">
            Upload artwork, place it on a blank, add a line of type. The on-screen mockup is
            illustrative — not a production proof. In this demo, the custom tee lands in your
            cart like any other sample SKU.
          </p>
          <Link
            to="/custom"
            className="mt-8 inline-block w-fit bg-ink text-cream px-6 py-3 text-[11px] tracking-[0.22em] uppercase"
          >
            Open design studio
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-4xl">Best sellers</h2>
          <p className="text-xs text-stone">Sample ranking, not live sales</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {sellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-8">
        <h2 className="font-serif text-4xl mb-8">Shop by category</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            {
              to: '/shop?category=men',
              label: 'Men',
              img: imageFor('photo-1489987707025-afc232f7ea0f'),
            },
            {
              to: '/shop?category=women',
              label: 'Women',
              img: imageFor('photo-1515886657613-9f3515b0c78f'),
            },
            {
              to: '/shop?category=unisex',
              label: 'Unisex',
              img: imageFor('photo-1523381210434-271e8be1f52b'),
            },
          ].map((c) => (
            <Link key={c.label} to={c.to} className="relative min-h-[340px] overflow-hidden group">
              <ReliableImage src={c.img} alt={`${c.label} clothing collection`} loading="lazy" sizes="(min-width: 768px) 33vw, 100vw" width="900" height="1100" className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition duration-700" />
              <div className="absolute inset-0 bg-ink/25" />
              <span className="absolute bottom-6 left-6 font-display text-5xl text-cream tracking-wide">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-stone">The label</p>
          <h2 className="font-serif text-4xl md:text-5xl mt-3">Printed in small runs. Worn without ceremony.</h2>
          <p className="mt-6 text-sm leading-7 text-stone">
            THREADLAB is written as a working studio brand: heavy cotton, limited colourways,
            custom jobs taken through the same queue as ready-made. The copy, prices and reviews
            on this site are sample content for an agency walkthrough.
          </p>
          <Link to="/about" className="mt-6 inline-block text-[11px] tracking-[0.2em] uppercase border-b border-ink pb-1">
            Read the studio note
          </Link>
        </div>
        <ReliableImage src={story} alt="Clothing rails in a small shop" loading="lazy" sizes="(min-width: 768px) 50vw, 100vw" width="1200" height="800" className="w-full h-[420px] object-cover" />
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-serif text-4xl mb-10">From the fitting room</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((r) => (
              <blockquote key={r.id} className="border-t border-ink pt-6">
                <p className="font-serif text-2xl leading-snug">“{r.quote}”</p>
                <footer className="mt-4 text-[11px] tracking-[0.18em] uppercase text-stone">
                  {r.name} · {r.city} · sample review
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-serif text-4xl">Studio roll</h2>
          <span className="text-xs text-stone">@threadlab.demo</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {GALLERY.map((src) => (
            <ReliableImage key={src} src={src} alt="THREADLAB studio clothing detail" loading="lazy" sizes="(min-width: 768px) 16vw, 50vw" width="800" height="800" className="aspect-square w-full object-cover" />
          ))}
        </div>
      </section>
    </div>
  )
}
