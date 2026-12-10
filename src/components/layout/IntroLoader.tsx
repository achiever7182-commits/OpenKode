import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'
import { LogoMark } from '../ui/LogoMark'

const SESSION_KEY = 'openkode-intro-seen'

function getStatusLabel(pct: number): string {
  if (pct < 40) return 'Loading interface...'
  if (pct < 85) return 'Preparing modules...'
  return 'Ready'
}

/**
 * Intro loader (max ~1.1s, skippable, once per session).
 * White canvas, modern cursive (Instrument Serif italic) medium-size wordmark,
 * accurate status text, and clean progress bar.
 */
export function IntroLoader() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1'
    } catch {
      return false
    }
  })
  const [splitting, setSplitting] = useState(false)
  const [count, setCount] = useState(0)

  const dismiss = () => {
    setSplitting(true)
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => setActive(false), 260)
  }

  useEffect(() => {
    if (!active) return
    if (reduced) {
      dismiss()
      return
    }

    const start = performance.now()
    const duration = 900
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setCount(pct)
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick)
      } else {
        dismiss()
      }
    }

    rafId = requestAnimationFrame(tick)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, reduced])

  if (!active) return null

  return (
    <div
      role="status"
      aria-label="Loading OpenKodex"
      className={cn(
        'fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 text-[#0F0F10] transition-opacity duration-300',
        splitting && 'pointer-events-none opacity-0',
      )}
    >
      <div className="relative z-10 w-full max-w-sm text-center">
        <div className="inline-flex items-center justify-center gap-3">
          <LogoMark className="h-7 w-7" inverted={false} />
          <span className="font-serif text-[36px] italic font-normal leading-none tracking-[-0.01em] text-[#0F0F10]">
            OpenKodex
          </span>
        </div>

        <p className="mt-2.5 text-[14px] font-medium text-[#55555B]">
          Technology &amp; Digital Solutions
        </p>

        {/* Clean dark-on-white progress bar */}
        <div className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full bg-[#0F0F10] transition-[width] duration-75"
            style={{ width: `${count}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[12px]">
          <span className="font-mono tracking-[0.06em] text-[#55555B]">
            {getStatusLabel(count)}
          </span>
          <span className="font-mono tabular-nums text-[#0F0F10]">
            {String(count).padStart(2, '0')}%
          </span>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="mt-8 inline-flex h-9 items-center rounded-pill border border-black/15 px-4 font-mono text-[12px] tracking-[0.08em] text-[#55555B] transition-colors hover:border-black/40 hover:text-[#0F0F10]"
        >
          Skip
        </button>
      </div>
    </div>
  )
}
