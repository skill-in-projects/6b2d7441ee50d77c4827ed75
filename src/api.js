// Calls to the app's own backend. When the database is resting, the App shows its resting page.
const API_URL = window.CONFIG?.API_URL ?? ''

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
  })
  const body = await response.json().catch(() => ({}))

  if (response.status === 503 && body.code === 'database_resting') {
    window.dispatchEvent(new Event('app-resting'))
    throw new Error('This app is resting and will be back soon.')
  }
  if (!response.ok) {
    throw new Error(body.error || 'Something went wrong. Please try again.')
  }
  return body
}

export function formatMoney(value) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(value)
}

export function formatDate(value) {
  return new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
}
