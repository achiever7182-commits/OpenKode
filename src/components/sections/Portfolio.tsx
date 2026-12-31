import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { PROJECTS, type Project } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'

function TiltMockup({ project }: { project: Project }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const reduced = useReducedMotion()

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 7, ry: nx * 9 })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0 })

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        reduced
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className="overflow-hidden rounded-card border border-line bg-surface p-3 shadow-md"
    >
      {project.media.image ? (
        <img
          src={project.media.image}
          alt={`${project.title} showcase`}
          width={1100}
          height={619}
          loading="lazy"
          className="aspect-[16/9] w-full rounded-control object-cover"
        />
      ) : (
        <div className="rounded-control border border-line bg-[#0B0B0D] p-6 text-white">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="type-mono text-[#A1A1AA]">CLINIC SCHEDULE // CONCEPT</span>
            <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-4 space-y-2.5">
              {['09:00 Intake', '10:30 Consult', '11:15 Follow-up', '14:00 Review'].map(
                (slot, idx) => (
                  <div
                    key={slot}
                    className={cn(
                      'rounded-sm border px-3 py-2 type-mono',
                      idx === 1
                        ? 'border-violet bg-violet/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-[#A1A1AA]',
                    )}
                  >
                    {slot}
                  </div>
                ),
              )}
            </div>
            <div className="col-span-8 space-y-3 rounded-sm border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-white">
                  Daily Queue Overview
                </span>
                <span className="type-mono text-cyan">ONLINE</span>
              </div>
              <div className="h-2.5 w-full rounded-sm bg-white/10" />
              <div className="h-2.5 w-4/5 rounded-sm bg-violet/60" />
              <div className="h-2.5 w-2/3 rounded-sm bg-white/10" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function Portfolio() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden border-b border-line bg-bg-2 dark:bg-[#030305] section-pad"
    >
      <div className="container-studio relative z-10">
        <Reveal>
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="type-mono text-violet uppercase">Selected Work</span>
              <h2 id="work-heading" className="type-h2 mt-3 text-ink">
                Built with{' '}
                <em className="font-serif italic font-normal text-violet">
                  purpose.
                </em>
              </h2>
            </div>
            <p className="type-body max-w-[44ch] text-ink-2">
              Real client delivery and internal concept studies, clearly marked.
            </p>
          </div>
        </Reveal>

        <div className="space-y-16">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="obsidian-card grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-12 lg:gap-12 lg:p-10">
                <div className={cn('lg:col-span-7', idx % 2 === 1 && 'lg:order-2')}>
                  <TiltMockup project={project} />
                </div>

                <div className={cn('lg:col-span-5', idx % 2 === 1 && 'lg:order-1')}>
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'inline-flex h-8 items-center rounded-pill px-3.5 type-mono uppercase',
                        project.isConcept
                          ? 'border border-[rgba(139,108,255,0.3)] text-violet-bright'
                          : 'bg-ink text-bg',
                      )}
                      style={
                        project.isConcept
                          ? {
                              backgroundImage:
                                'repeating-linear-gradient(-45deg, rgba(139,108,255,0.14), rgba(139,108,255,0.14) 6px, rgba(139,108,255,0.05) 6px, rgba(139,108,255,0.05) 12px)',
                            }
                          : undefined
                      }
                    >
                      {project.isConcept ? 'CONCEPT' : 'REAL WORK'}
                    </span>
                    <span className="type-mono text-ink-2">{project.index}</span>
                  </div>

                  <h3 className="type-h3 mt-5 text-ink">{project.title}</h3>
                  <p className="type-body mt-3 text-ink-2">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.serviceTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-pill border border-line px-3 py-1 text-[12px] text-ink-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/work/${project.id}`}
                      className="inline-flex h-11 items-center gap-2 rounded-control border border-line bg-surface-2 px-5 text-[14px] font-medium text-ink transition-colors hover:border-violet hover:text-violet"
                    >
                      <span>View project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-control bg-[#6842E2] px-5 text-[14px] font-medium text-white transition-colors hover:bg-violet-deep"
                      >
                        <span>Visit live site</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Final tile: Your project is next */}
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-dashed border-violet/40 bg-violet-soft/50 p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <span className="type-mono text-violet uppercase">Next</span>
                <h3 className="type-h3 mt-2 text-ink">Your project is next.</h3>
                <p className="type-body mt-2 max-w-[52ch] text-ink-2">
                  More case studies across web, apps, AI, marketing, video and
                  graphic design will be added as client permissions finalize.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-control bg-[#6842E2] px-6 text-[15px] font-medium text-white hover:bg-violet-deep"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
