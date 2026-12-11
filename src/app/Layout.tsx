import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { CommandPalette } from '../components/command/CommandPalette'
import { ShortcutsDialog } from '../components/command/ShortcutsDialog'
import { CookieNotice } from '../components/layout/CookieNotice'
import { CursorAura } from '../components/layout/CursorAura'
import { Footer } from '../components/layout/Footer'
import { IntroLoader } from '../components/layout/IntroLoader'
import { MobileStickyCta } from '../components/layout/MobileStickyCta'
import { Navbar } from '../components/layout/Navbar'
import { ElevenLabsWidget } from '../components/ui/ElevenLabsWidget'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function Layout({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const reduced = useReducedMotion()

  // Lenis smooth scroll synced with GSAP ScrollTrigger (disabled for reduced motion)
  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [reduced])

  // Scroll restoration & hash navigation
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <div aria-hidden="true" className="obsidian-grain pointer-events-none fixed inset-0 z-50" />
      <IntroLoader />
      <CursorAura />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-violet focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">{children}</main>

      <Footer />
      <MobileStickyCta />
      <CookieNotice />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
      <ElevenLabsWidget />
    </div>
  )
}
