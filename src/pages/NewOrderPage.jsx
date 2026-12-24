import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest, formatMoney } from '../api.js'

export default function NewOrderPage() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [customerName, setCustomerName] = useState('')
  const [productId, setProductId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    apiRequest('/products')
      .then((list) => {
        setProducts(list)
        if (list.length > 0) setProductId(String(list[0].id))
      })
      .catch((err) => setError(err.message))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      const created = await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({ customerName, productId: Number(productId), quantity: Number(quantity) }),
      })
      navigate(`/orders/${created.id}`)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  const selected = products.find((product) => String(product.id) === productId)

  return (
    <section>
      <h1>New order</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Customer name
          <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
        </label>
        <label>
          Product
          <select value={productId} onChange={(e) => setProductId(e.target.value)} required>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.stock} in stock)
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </label>
        {selected && <p>Total: {formatMoney(selected.price * Number(quantity || 0))}</p>}
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={saving || products.length === 0}>
          {saving ? 'Placing order...' : 'Place order'}
        </button>
      </form>
    </section>
  )
}
