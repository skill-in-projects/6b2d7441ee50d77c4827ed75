import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest, formatDate, formatMoney } from '../api.js'

export default function OrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiRequest(`/orders/${id}`)
      .then(setOrder)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <section>
      <p><Link to="/orders">← Back to orders</Link></p>
      {loading && <p>Loading order...</p>}
      {error && <p className="error">{error}</p>}
      {order && (
        <>
          <h1>Order #{order.id}</h1>
          <dl className="details">
            <dt>Customer</dt>
            <dd>{order.customerName}</dd>
            <dt>Product</dt>
            <dd>{order.productName}</dd>
            <dt>Quantity</dt>
            <dd>{order.quantity}</dd>
            <dt>Total</dt>
            <dd>{formatMoney(order.total)}</dd>
            <dt>Placed</dt>
            <dd>{formatDate(order.createdAt)}</dd>
            <dt>Payment</dt>
            <dd>{order.paymentStatus}</dd>
          </dl>
        </>
      )}
    </section>
  )
}
