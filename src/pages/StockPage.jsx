import { useEffect, useState } from 'react'
import { apiRequest, formatMoney } from '../api.js'

const LOW_STOCK = 10

export default function StockPage() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiRequest('/products')
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <h1>Stock</h1>
      <p className="lead">How many of each product are left. Low stock is shown in red.</p>
      {loading && <p>Loading stock...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>In stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{formatMoney(product.price)}</td>
                <td className={product.stock < LOW_STOCK ? 'low' : ''}>{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
