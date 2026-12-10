import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Search, Sun } from 'lucide-react'
import { HEADER_NAV_ITEMS } from '../../data/navigation'
import { SITE_CONTACT } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/utils'
import { LogoMark } from '../ui/LogoMark'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '../ui/Sheet'

const OBSERVED_SECTIONS = ['hero', 'services', 'work', 'process', 'about', 'faq', 'contact']

const SECTION_TITLES: Record<string, string> = {
  hero: 'OpenKodex | Technology and Digital Solutions',
  services: 'OpenKodex | Services',
  work: 'OpenKodex | Selected Work',
  process: 'OpenKodex | Process',
  about: 'OpenKodex | About',
  faq: 'OpenKodex | FAQ',
  contact: 'OpenKodex | Start a Project',
}

interface NavbarProps {
  onOpenCommand: () => void
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollingDown, setScrollingDown] = useState(false)
  const [progress, setProgress] = useState(0)
  const [sheetOpen, setSheetOpen] = useState(false)
  const lastScrollY = useRef(0)
  const activeSection = useActiveSection(OBSERVED_SECTIONS)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (currentY / docHeight) * 100) : 0)
      setScrolled(currentY > 8)

      if (currentY > 140 && currentY > lastScrollY.current + 6) {
        setScrollingDown(true)
      } else if (currentY < lastScrollY.current - 6 || currentY <= 140) {
        setScrollingDown(false)
      }
      lastScrollY.current = currentY
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (location.pathname === '/' && activeSection && SECTION_TITLES[activeSection]) {
      document.title = SECTION_TITLES[activeSection]
    }
  }, [activeSection, location.pathname])

  useEffect(() => {
    if (SITE_CONTACT.email) {
      console.info('OpenKodex Control Room. Built by Kaif and Saniya.')
    }
  }, [])

  const handleNavClick = (href: string) => {
    setSheetOpen(false)
    const hash = href.replace('/', '')
    if (location.pathname !== '/') {
      navigate(href)
      return
    }
    const el = document.getElementById(hash.replace('#', ''))
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        'fixed top-4 right-4 left-4 z-40 mx-auto h-16 max-w-[1100px] rounded-full obsidian-glass transition-[transform,box-shadow] duration-200',
        scrolled && 'shadow-md',
        scrollingDown && !sheetOpen ? '-translate-y-24' : 'translate-y-0',
      )}
    >
      {/* 2px violet scroll progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-6 right-6 h-[2px] overflow-hidden rounded-full"
      >
        <div
          className="h-full bg-violet transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex h-full items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-sm py-1 text-ink transition-opacity hover:opacity-80"
          aria-label="OpenKodex Home"
        >
          <LogoMark className="h-5 w-5" inverted={theme === 'dark'} />
          <span className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
            OpenKodex
          </span>
        </Link>

        {/* Full desktop links (>=1024px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href)
                }}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative py-1 text-[14px] font-medium transition-colors duration-150',
                  isActive ? 'text-ink' : 'text-ink-2 hover:text-ink',
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Ctrl K — Open command palette"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-surface-3/80 px-3.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-violet/50 hover:text-ink"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline type-mono">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface-3/80 text-ink transition-colors hover:border-violet/50"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('/#contact')
            }}
            className="hidden btn-aurora !h-10 !rounded-full !px-5 !text-[14px] lg:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line bg-surface text-ink transition-colors hover:border-violet/40 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate across OpenKodex sections
              </SheetDescription>

              <div className="mt-16 flex flex-col gap-3">
                {HEADER_NAV_ITEMS.map((item) => (
                  <SheetClose key={item.id} asChild>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(item.href)
                      }}
                      className={cn(
                        'flex items-center justify-between py-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em]',
                        location.pathname === '/' && activeSection === item.id
                          ? 'text-violet'
                          : 'text-ink hover:text-violet',
                      )}
                    >
                      <span>{item.label}</span>
                    </a>
                  </SheetClose>
                ))}
              </div>

              <div className="border-t border-line pt-6">
                <SheetClose asChild>
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick('/#contact')
                    }}
                    className="flex h-12 w-full items-center justify-center rounded-control bg-violet px-5 text-[15px] font-medium text-white hover:bg-violet-deep"
                  >
                    Start a project
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
