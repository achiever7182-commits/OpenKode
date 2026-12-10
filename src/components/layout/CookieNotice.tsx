import { useState } from 'react'
import { SITE_ANALYTICS } from '../../data/site'

export function CookieNotice() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('openkode-cookie-ack') === '1'
    } catch {
      return false
    }
  })

  if (!SITE_ANALYTICS.id || dismissed) return null

  const accept = () => {
    try {
      localStorage.setItem('openkode-cookie-ack', '1')
    } catch {
      // Ignore storage errors
    }
    setDismissed(true)
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-sm rounded-card border border-line bg-surface p-4 shadow-md">
      <p className="type-small text-ink-2">
        We use privacy-friendly analytics to understand site traffic.
      </p>
      <button
        type="button"
        onClick={accept}
        className="mt-3 inline-flex h-9 items-center rounded-control bg-violet px-4 text-[13px] font-medium text-white hover:bg-violet-deep"
      >
        Got it
      </button>
    </div>
  )
}
