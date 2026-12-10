import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface Segment {
  text: string
  highlight?: boolean
}

const SEGMENTS: Segment[] = [
  { text: 'Technology should solve real problems.' },
  { text: 'Every business has different constraints,' },
  { text: 'so we build around' },
  { text: 'clarity before code,', highlight: true },
  { text: 'engineering with purpose,', highlight: true },
  { text: 'and foundations' },
  { text: 'built for what comes next.', highlight: true },
]

export function KineticStatement() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [progress, setProgress] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !sectionRef.current) {
      setProgress(1)
      return
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => setProgress(self.progress),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      aria-label="Studio philosophy"
      className="flex min-h-[70vh] items-center border-b border-line section-pad"
    >
      <div className="container-studio">
        <span className="type-mono text-violet uppercase">Control Room Ethos</span>

        <p className="mt-8 max-w-[24ch] text-[clamp(2rem,1.4rem+3.2vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
          {SEGMENTS.map((seg, idx) => {
            const threshold = idx / SEGMENTS.length
            const lit = reduced || progress >= threshold * 0.85
            return (
              <span
                key={idx}
                className={cn(
                  'mr-[0.28em] inline-block transition-opacity duration-300',
                  lit ? 'opacity-100' : seg.highlight ? 'opacity-75' : 'opacity-50',
                  seg.highlight
                    ? 'font-serif italic font-normal text-violet-glow'
                    : 'text-ink',
                )}
              >
                {seg.text}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
