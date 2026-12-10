import { useState } from 'react'
import { FOUNDERS, type Founder } from '../../data/founders'
import { ABOUT_PRINCIPLES } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Reveal } from '../ui/MotionPrimitives'

function FounderCard({ founder }: { founder: Founder }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const reduced = useReducedMotion()

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 6, ry: nx * 8 })
  }

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={
        reduced
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className="rounded-card border border-line bg-surface p-5 shadow-sm"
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
