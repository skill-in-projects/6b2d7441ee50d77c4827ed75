# Split Shop: project notes

## What the app is for
Staff of a small online homeware shop place customer orders and follow each one through three parts:
Orders, Stock (Inventory) and Payments. The first version keeps all of them in one database for now.
Separating each part's data is the next design step ("Each service owns its data"), not built yet.

## Main screens
- Home: entry cards to the three areas and a button to place a new order.
- Orders: list of all orders with payment status. "New order" opens the form.
- New order: pick a customer name, a product and a quantity. Placing it takes stock and creates an "Awaiting payment" payment.
- Order detail: one order's customer, product, quantity, total, date and payment status.
- Stock: stock left per product. Under 10 is shown in red.
- Payments: each order's payment status, with "Mark as paid".

## API endpoints (backend, under /api)
- GET /products: products with price and stock.
- GET /orders: all orders, newest first.
- GET /orders/{id}: one order.
- POST /orders: body { customerName, productId, quantity }. Returns { id }.
- GET /payments: all payments.
- POST /payments/{orderId}/paid: mark an order's payment as paid.

## Data
Tables products, orders and payments are created on the first request. Sample products, orders and payments are added once, when the tables are empty.

## Decisions so far
- First version: one product per order, no order editing or cancelling.
- Sample content only; no sign-in.
