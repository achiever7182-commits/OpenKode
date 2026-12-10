import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../ui/MotionPrimitives'
import { CoreFallbackSvg } from '../visuals/CoreFallbackSvg'

gsap.registerPlugin(ScrollTrigger)

const OpenKodeCore3D = lazy(() => import('../three/OpenKodeCore3D'))

/*
  Hero Headline Options (no buzzwords):
  Option 1: "We build the digital systems behind growing businesses."
  Option 2: "One control room for everything your business needs online."
  Option 3: "Engineering, creative and operations built to move forward."
  Selected: Option 1 (sharp, direct, covers software + growth + operations).
*/

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [mount3D, setMount3D] = useState(false)
  const reduced = useReducedMotion()
  const navigate = useNavigate()

  // Lazy-mount 3D only after first paint + idle on capable desktop devices
  useEffect(() => {
    if (reduced) return
    const isDesktop = window.innerWidth >= 1024
    const lowPower =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2
    if (!isDesktop || lowPower || !canUseWebGL()) return

    const mount = () => setMount3D(true)
    const onInteract = () => {
      window.removeEventListener('pointermove', onInteract)
      window.removeEventListener('scroll', onInteract)
      mount()
    }
    window.addEventListener('pointermove', onInteract, { once: true, passive: true })
    window.addEventListener('scroll', onInteract, { once: true, passive: true })

    const timer = window.setTimeout(mount, 2800)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointermove', onInteract)
      window.removeEventListener('scroll', onInteract)
    }
  }, [reduced])

  // Pause 3D rendering when off-screen or tab hidden
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting && !document.hidden),
      { threshold: 0.05 },
    )
    obs.observe(el)

    const onVisibility = () => setIsVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      obs.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // GSAP ScrollTrigger pinning Hero on desktop (~100vh extra scroll) for 3D assembly
  useEffect(() => {
    if (reduced || window.innerWidth < 1024 || !sectionRef.current) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=85%',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => setScrollProgress(self.progress),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-bg pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      {/* Fading 64px hairline grid & Obsidian Ultraviolet aurora blobs */}
      <div aria-hidden="true" className="bg-fading-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-aurora-drift pointer-events-none absolute -top-40 -right-32 h-[720px] w-[720px] rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,108,255,0.65) 0%, rgba(79,107,255,0.38) 50%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-aurora-drift pointer-events-none absolute -bottom-32 -left-28 h-[420px] w-[420px] rounded-full opacity-[0.12] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(56,213,245,0.8) 0%, transparent 72%)',
        }}
      />

      <div className="container-studio relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 cols */}
          <div className="lg:col-span-7">
            <div className="inline-flex h-8 items-center gap-2 rounded-pill border border-[rgba(139,108,255,0.3)] bg-[rgba(139,108,255,0.12)] px-3.5">
              <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
              <span className="type-mono text-violet-bright uppercase">
                Technology and digital solutions
              </span>
            </div>

            <h1 className="type-display mt-6 text-ink">
              We build the digital systems behind{' '}
              <em className="font-serif italic font-normal text-violet-bright">
                growing businesses.
              </em>
            </h1>

            <p className="type-lead mt-6 max-w-[540px] text-ink-2">
              Software engineering, digital marketing, creative production and
              office infrastructure inside one studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#contact"
                className="btn-aurora"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <a
                href="#work"
                className="btn-secondary"
              >
                See our work
              </a>
            </div>
          </div>

          {/* Right 5 cols: 3D OpenKodex Core (lazy) or 2D SVG fallback */}
          <div className="lg:col-span-5">
            {mount3D ? (
              <Suspense fallback={<CoreFallbackSvg />}>
                <OpenKodeCore3D
                  scrollProgress={scrollProgress}
                  isVisible={isVisible}
                  onSelectService={(srv) => navigate(`/services/${srv.id}`)}
                />
              </Suspense>
            ) : (
              <CoreFallbackSvg />
            )}
          </div>
        </div>

        {/* Bottom bar: scroll cue + 3 pillar readout */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <a
            href="#services"
            className="inline-flex items-center gap-2 type-mono text-ink-2 hover:text-ink"
          >
            <ArrowDown className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
            <span>SCROLL TO EXPLORE</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 type-mono text-ink-2">
            <span>BUILD · 04</span>
            <span>GROW · 03</span>
            <span>TRANSFORM · 02</span>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="section-divider absolute right-0 bottom-0 left-0" />
    </section>
  )
}
