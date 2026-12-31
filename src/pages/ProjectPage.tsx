import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Info } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { cn } from '../lib/utils'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = PROJECTS.find((p) => p.id === slug)

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | OpenKodex`
    }
  }, [project])

  if (!project) return <NotFound />

  return (
    <section className="section-pad">
      <div className="container-studio">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-2 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to selected work</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky side nav */}
          <aside className="lg:col-span-4">
            <div className="rounded-card border border-line bg-surface p-6 shadow-sm lg:sticky lg:top-24">
              <p className="type-mono text-violet uppercase">Selected Work</p>
              <nav aria-label="Projects directory" className="mt-4 space-y-1">
                {PROJECTS.map((item) => (
                  <Link
                    key={item.id}
                    to={`/work/${item.id}`}
                    className={cn(
                      'flex items-center justify-between rounded-control px-3 py-2 text-[14px] font-medium transition-colors',
                      item.id === project.id
                        ? 'bg-violet-soft text-violet'
                        : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
                    )}
                  >
                    <span className="truncate">{item.title}</span>
                    <span className="type-mono ml-2">{item.index}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  'inline-flex items-center rounded-pill px-3.5 py-1.5 type-mono uppercase',
                  project.isConcept
                    ? 'bg-violet-soft text-violet'
                    : 'bg-ink text-bg',
                )}
              >
                {project.isConcept ? 'CONCEPT' : 'REAL WORK'}
              </span>
              <span className="type-mono text-ink-2">{project.index}</span>
            </div>

            <h1 className="type-h2 mt-5 text-ink">{project.title}</h1>
            <p className="type-lead mt-4 max-w-[56ch] text-ink-2">
              {project.overview}
            </p>

            {project.isConcept && (
              <div className="mt-6 flex items-start gap-3 rounded-control border border-violet/30 bg-violet-soft p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                <p className="type-small text-ink">
                  Concept study, not a live client deployment. Built to demonstrate
                  architecture and interface structure.
                </p>
              </div>
            )}

            {project.media.image && (
              <div className="mt-8 overflow-hidden rounded-card border border-line bg-surface shadow-sm">
                <img
                  src={project.media.image}
                  alt={`${project.title} visual`}
                  width={1200}
                  height={675}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            {project.media.gallery.length > 1 && (
              <div className="mt-8">
                <p className="type-mono mb-4 text-ink-2 uppercase">Screenshots</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.media.gallery.map((src, index) => (
                    <div
                      key={src}
                      className="overflow-hidden rounded-card border border-line bg-surface shadow-sm"
                    >
                      <img
                        src={src}
                        alt={`${project.title} screen ${index + 1}`}
                        loading="lazy"
                        width={1440}
                        height={810}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 rounded-card border border-line bg-surface p-8 shadow-sm">
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <dt className="type-mono text-ink-2 uppercase">Role</dt>
                  <dd className="type-body mt-1 font-medium text-ink">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="type-mono text-ink-2 uppercase">Status</dt>
                  <dd className="type-body mt-1 font-medium text-ink">
                    {project.status}
                  </dd>
                </div>
                <div>
                  <dt className="type-mono text-ink-2 uppercase">Live Link</dt>
                  <dd className="type-small mt-1 text-ink-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-violet hover:underline"
                      >
                        <span>Visit live site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      project.liveLinkPlaceholder
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 border-t border-line pt-6">
                <Link
                  to="/#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-control bg-violet px-6 text-[15px] font-medium text-white hover:bg-violet-deep"
                >
                  <span>Discuss a similar project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
