import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import StoreLayout from './layouts/StoreLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
const Home = lazy(() => import('./pages/Home.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'))
const CustomStudio = lazy(() => import('./pages/CustomStudio.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const Confirmation = lazy(() => import('./pages/Confirmation.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const TrackOrder = lazy(() => import('./pages/TrackOrder.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const Overview = lazy(() => import('./pages/admin/Overview.jsx'))
const AdminProducts = lazy(() => import('./pages/admin/Products.jsx'))
const Inventory = lazy(() => import('./pages/admin/Inventory.jsx'))
const AdminOrders = lazy(() => import('./pages/admin/Orders.jsx'))
const CustomDesigns = lazy(() => import('./pages/admin/CustomDesigns.jsx'))
const PrintingQueue = lazy(() => import('./pages/admin/PrintingQueue.jsx'))
const AdminCustomers = lazy(() => import('./pages/admin/Customers.jsx'))
const Reports = lazy(() => import('./pages/admin/Reports.jsx'))
const Settings = lazy(() => import('./pages/admin/Settings.jsx'))

function AdminFallback() {
  return <p className="text-sm text-stone">Loading desk…</p>
}

function PageFallback() {
  return <div className="min-h-[40vh] grid place-items-center text-sm text-stone">Loading THREADLAB…</div>
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
    <Routes>
      <Route path="admin" element={<AdminLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<AdminFallback />}>
              <Overview />
            </Suspense>
          }
        />
        <Route
          path="products"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminProducts />
            </Suspense>
          }
        />
        <Route
          path="inventory"
          element={
            <Suspense fallback={<AdminFallback />}>
              <Inventory />
            </Suspense>
          }
        />
        <Route
          path="orders"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminOrders />
            </Suspense>
          }
        />
        <Route
          path="designs"
          element={
            <Suspense fallback={<AdminFallback />}>
              <CustomDesigns />
            </Suspense>
          }
        />
        <Route
          path="queue"
          element={
            <Suspense fallback={<AdminFallback />}>
              <PrintingQueue />
            </Suspense>
          }
        />
        <Route
          path="customers"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminCustomers />
            </Suspense>
          }
        />
        <Route
          path="reports"
          element={
            <Suspense fallback={<AdminFallback />}>
              <Reports />
            </Suspense>
          }
        />
        <Route
          path="settings"
          element={
            <Suspense fallback={<AdminFallback />}>
              <Settings />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
      <Route path="/" element={<StoreLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:slug" element={<ProductDetail />} />
        <Route path="custom" element={<CustomStudio />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:id" element={<Confirmation />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="track" element={<TrackOrder />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  )
}
