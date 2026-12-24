import { useEffect, useState } from 'react'
import { apiRequest, formatDate, formatMoney } from '../api.js'

export default function PaymentsPage() {
  const [payments, setPayments] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)

  function loadPayments() {
    return apiRequest('/payments')
      .then(setPayments)
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    loadPayments().finally(() => setLoading(false))
  }, [])

  async function markPaid(orderId) {
    setError('')
    setBusyId(orderId)
    try {
      await apiRequest(`/payments/${orderId}/paid`, { method: 'POST' })
      await loadPayments()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section>
      <h1>Payments</h1>
      <p className="lead">The payment status of each order.</p>
      {loading && <p>Loading payments...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && (
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Last change</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.orderId}>
                <td>#{payment.orderId}</td>
                <td>{payment.customerName}</td>
                <td>{formatMoney(payment.amount)}</td>
                <td>{payment.status}</td>
                <td>{formatDate(payment.updatedAt)}</td>
                <td>
                  {payment.status !== 'Paid' && (
                    <button
                      type="button"
                      onClick={() => markPaid(payment.orderId)}
                      disabled={busyId === payment.orderId}
                    >
                      Mark as paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
