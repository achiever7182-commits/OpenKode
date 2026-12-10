import { Link } from 'react-router-dom'
import { FOOTER_NAV_ITEMS } from '../../data/navigation'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050507] pt-14 text-[#A9A9B8]">
      {/* Bottom aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[320px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{ background: 'var(--aurora)' }}
      />

      <div className="container-studio relative z-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            {FOOTER_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-[14px] font-medium text-[#A1A1AA] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="type-small text-[#A1A1AA]">
            Engineering Digital Solutions That Move Businesses Forward.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="type-mono text-[#A1A1AA]">
            &copy; {CURRENT_YEAR} OpenKodex
          </p>
          <div className="flex items-center gap-6 text-[13px]">
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden="true" className="relative z-10 mt-8 select-none overflow-hidden">
        <svg viewBox="0 0 1200 210" className="-mb-[3.2vw] w-full" aria-hidden="true">
          <defs>
            <linearGradient id="footer-wordmark-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.14)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
          <text
            x="600"
            y="188"
            textAnchor="middle"
            fill="url(#footer-wordmark-grad)"
            fontFamily="Geist Sans, system-ui, sans-serif"
            fontSize="240"
            fontWeight="600"
            letterSpacing="-12"
          >
            OpenKodex
          </text>
        </svg>
      </div>
    </footer>
  )
}
