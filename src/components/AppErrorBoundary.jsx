import { Component } from 'react'

export default class AppErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen grid place-items-center bg-cream px-6 text-center text-ink">
          <div>
            <p className="font-display text-4xl tracking-wide">THREADLAB</p>
            <h1 className="font-serif text-3xl mt-3">This page could not load.</h1>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-ink px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-cream"
            >
              Reload page
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}