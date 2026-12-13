import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { inject, track } from '@vercel/analytics'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/* Vercel Web Analytics: cookieless visit counts, nothing that follows
   anyone between sites. Off on localhost so local previews don't
   count. Clicks worth knowing about carry a data-track name; any
   other data-* on the same element goes along as a property. */
const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)
if (!local) inject()

function send(name, props) {
  if (local) console.debug('[track]', name, props)
  else track(name, props)
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-track]')
  if (!el) return
  const { track: name, ...props } = el.dataset
  send(name, props)
})

/* "How it's built" panels: count opens, per product */
document.addEventListener(
  'toggle',
  (e) => {
    const d = e.target
    if (d.matches?.('details.panel') && d.open) send('how_built_open', { product: d.closest('article')?.id })
  },
  true,
)
