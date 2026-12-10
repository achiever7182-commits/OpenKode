import { useState } from 'react'
import { FOUNDERS, type Founder } from '../../data/founders'
import { ABOUT_PRINCIPLES } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        fill="#0A66C2"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function FounderCard({ founder }: { founder: Founder }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [revealed, setRevealed] = useState(false)
  const reduced = useReducedMotion()

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 6, ry: nx * 8 })
  }

  const handleCardTap = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('a')) return
    setRevealed((prev) => !prev)
  }

  const socialLinks = [
    {
      key: 'linkedin',
      label: `${founder.name} on LinkedIn`,
      href: founder.socials.linkedin,
      external: true,
      icon: <LinkedInIcon />,
    },
    {
      key: 'github',
      label: `${founder.name} on GitHub`,
      href: founder.socials.github,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      key: 'gmail',
      label: `Email ${founder.name} via Gmail (${founder.socials.email})`,
      href: `mailto:${founder.socials.email}`,
      external: false,
      icon: <GmailIcon />,
    },
  ]

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={() => {
        setTilt({ rx: 0, ry: 0 })
        setRevealed(false)
      }}
      onClick={handleCardTap}
      style={
        reduced
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className="group rounded-card border border-line bg-surface p-5 shadow-sm"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-control border border-line bg-violet-soft">
        <span aria-hidden="true" className="absolute top-2 left-2 h-3 w-3 border-t border-l border-violet/50" />
        <span aria-hidden="true" className="absolute top-2 right-2 h-3 w-3 border-t border-r border-violet/50" />
        <span aria-hidden="true" className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-violet/50" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-violet/50" />

        {founder.photo ? (
          <img
            src={founder.photo}
            alt={founder.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="font-serif text-[140px] italic leading-none text-violet select-none"
            >
              {founder.name.charAt(0)}
            </span>
          </div>
        )}

        {/* Social connection icons: revealed on hover, keyboard focus, or mobile tap */}
        <div
          className={cn(
            'pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2.5',
            'opacity-0 transition-all duration-300 ease-out',
            !reduced && 'translate-y-2 scale-95',
            'group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100',
            'group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100',
            revealed && 'pointer-events-auto translate-y-0 scale-100 opacity-100',
          )}
        >
          {socialLinks.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={item.label}
              title={item.label}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-ink shadow-sm backdrop-blur-md',
                'transition-all duration-200 hover:scale-105 hover:border-violet hover:bg-surface',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2',
              )}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>

      <h3 className="mt-5 font-serif text-[44px] italic leading-none text-ink">
        {founder.name}
      </h3>
      {founder.role && <p className="type-small mt-2 text-ink-2">{founder.role}</p>}
      {founder.bio && <p className="type-small mt-1.5 text-ink-2">{founder.bio}</p>}
    </article>
  )
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line section-pad"
    >
      <div className="container-studio">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <span className="type-mono text-violet uppercase">About</span>
                <h2 id="about-heading" className="type-h2 mt-3 text-ink">
                  Small team.{' '}
                  <em className="font-serif italic font-normal text-violet">
                    Serious execution.
                  </em>
                </h2>
                <p className="type-body mt-6 max-w-[54ch] text-ink-2">
                  OpenKodex is an independent technology and digital solutions
                  company founded by Kaif and Saniya. We partner with startups,
                  growing businesses and established companies to build software,
                  grow their brand presence and modernize daily operations.
                </p>

                <ul className="mt-8 space-y-3 border-t border-line pt-6">
                  {ABOUT_PRINCIPLES.map((principle, idx) => (
                    <li
                      key={principle}
                      className="flex items-baseline gap-3 text-[15px] font-medium text-ink"
                    >
                      <span className="type-mono text-violet">0{idx + 1}</span>
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {FOUNDERS.map((founder) => (
                <FounderCard key={founder.id} founder={founder} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
