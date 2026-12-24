import { useEffect, useState } from 'react'
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NewOrderPage from './pages/NewOrderPage.jsx'
import OrderDetailPage from './pages/OrderDetailPage.jsx'
import StockPage from './pages/StockPage.jsx'
import PaymentsPage from './pages/PaymentsPage.jsx'
import './App.css'

export default function App() {
  const [resting, setResting] = useState(false)

  useEffect(() => {
    const showResting = () => setResting(true)
    window.addEventListener('app-resting', showResting)
    return () => window.removeEventListener('app-resting', showResting)
  }, [])

  if (resting) {
    return (
      <main className="resting">
        <p>This app is resting and will be back soon.</p>
      </main>
    )
  }

  return (
    <HashRouter>
      <header className="topbar">
        <NavLink to="/" className="brand">Split Shop</NavLink>
        <nav>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/stock">Stock</NavLink>
          <NavLink to="/payments">Payments</NavLink>
        </nav>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/new" element={<NewOrderPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/stock" element={<StockPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
        </Routes>
      </main>
    </HashRouter>
  )
}
