import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Required'
    if (!form.email.includes('@')) next.email = 'Enter an email'
    if (form.message.trim().length < 10) next.message = 'Write a short message'
    setErrors(next)
    if (Object.keys(next).length) return
    setSent(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-5xl">Contact</h1>
      <p className="mt-3 text-sm text-stone">
        Messages are not delivered. This form only validates and shows a demo confirmation.
      </p>
      {sent ? (
        <p className="mt-10 border border-line p-6">Noted in this session. No inbox will receive it.</p>
      ) : (
        <form onSubmit={submit} className="mt-10 space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="text-[11px] tracking-widest uppercase block mb-1">
              Name
            </label>
            <input
              id="name"
              className="w-full border border-ink bg-transparent px-3 py-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="text-[11px] tracking-widest uppercase block mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full border border-ink bg-transparent px-3 py-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="message" className="text-[11px] tracking-widest uppercase block mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full border border-ink bg-transparent px-3 py-2"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <p className="text-xs mt-1">{errors.message}</p>}
          </div>
          <button type="submit" className="bg-ink text-cream px-6 py-3 text-[11px] tracking-[0.2em] uppercase">
            Send demo message
          </button>
        </form>
      )}
      <div className="mt-12 text-sm text-stone">
        <p>Studio (sample): 4th Block, Jayanagar, Bengaluru</p>
        <p>desk.demo@threadlab.example</p>
      </div>
    </div>
  )
}
