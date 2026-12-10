import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(reduced)

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const check = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top <= window.innerHeight * 1.08) {
        setVisible(true)
        return true
      }
      return false
    }

    if (check()) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    )

    observer.observe(node)
    const onScroll = () => {
      if (check()) observer.disconnect()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onScroll)
    }
  }, [visible])

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={
        reduced ? { duration: 0.15 } : { duration: 0.7, delay, ease: EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
}: {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
}) {
  const reduced = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const fineRef = useRef(false)

  useEffect(() => {
    fineRef.current = window.matchMedia('(pointer: fine)').matches
  }, [])

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !fineRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16
    setOffset({ x, y })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const style = reduced
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
      }

  if (href) {
    return (
      <a
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={className}
    >
      {children}
    </button>
  )
}
