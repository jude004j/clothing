import { Outlet } from 'react-router-dom'
import DemoBanner from '../components/store/DemoBanner'
import Navbar from '../components/store/Navbar'
import Footer from '../components/store/Footer'

export default function StoreLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <DemoBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
