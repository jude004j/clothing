import { FAQS } from '../data/sample'

export default function FAQ() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-5xl">FAQ</h1>
      <div className="mt-10 divide-y divide-line">
        {FAQS.map((item) => (
          <details key={item.q} className="py-5 group">
            <summary className="cursor-pointer list-none flex justify-between gap-4">
              <span>{item.q}</span>
              <span className="text-stone group-open:rotate-45 transition">+</span>
            </summary>
            <p className="mt-3 text-sm text-stone leading-7">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
