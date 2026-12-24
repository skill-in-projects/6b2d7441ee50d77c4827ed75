import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section>
      <h1>Split Shop</h1>
      <p className="lead">
        Place customer orders for the shop and follow each one through Orders, Stock and Payments.
      </p>
      <div className="cards">
        <Link to="/orders" className="card">
          <h2>Orders</h2>
          <p>See every customer order and open one to view its details.</p>
        </Link>
        <Link to="/stock" className="card">
          <h2>Stock</h2>
          <p>Check how many of each product are left.</p>
        </Link>
        <Link to="/payments" className="card">
          <h2>Payments</h2>
          <p>See which orders are paid and mark them as paid.</p>
        </Link>
      </div>
      <Link to="/orders/new" className="button">Place a new order</Link>
    </section>
  )
}
