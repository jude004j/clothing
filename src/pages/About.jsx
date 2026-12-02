export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-[11px] tracking-[0.22em] uppercase text-stone">Studio note</p>
      <h1 className="font-serif text-5xl mt-2">About THREADLAB</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-stone">
        <p>
          THREADLAB is written as an independent printed-tee label operating out of a small
          Bengaluru studio: two fits, a short colour list, and a custom queue that sits next to
          the ready-made drop.
        </p>
        <p>
          This website is a frontend demonstration for agencies presenting to clothing and print
          businesses. Product copy, reviews, stock counts and order statuses are sample data. They
          are not a live production record.
        </p>
        <p>
          A future backend would replace the local store context with product, inventory and
          print-job APIs. The screens are shaped so that swap is mechanical, not a redesign.
        </p>
      </div>
    </div>
  )
}
