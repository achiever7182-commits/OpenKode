import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function CursorAura() {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [hidden, setHidden] = useState(false)
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setFine(mq.matches)
    const onChange = () => setFine(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!fine || reduced) return

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const isTextControl =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      setHidden(Boolean(isTextControl))
      setPos({ x: e.clientX, y: e.clientY })
    }

    const onLeave = () => setPos(null)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [fine, reduced])

  if (!fine || reduced || !pos || hidden) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 transition-opacity duration-200"
      style={{
        transform: `translate3d(${pos.x - 144}px, ${pos.y - 144}px, 0)`,
        background:
          'radial-gradient(circle, rgba(139, 108, 246, 0.16) 0%, transparent 65%)',
      }}
    />
  )
}
