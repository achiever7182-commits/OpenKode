import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { SERVICES } from '../data/services'
import { cn } from '../lib/utils'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const service = SERVICES.find((s) => s.id === slug)

  useEffect(() => {
    if (service) {
      document.title = `${service.title} | OpenKodex`
    }
  }, [service])

  if (!service) return <NotFound />

  const related = SERVICES.filter(
    (s) => s.pillar === service.pillar && s.id !== service.id,
  )

  return (
    <section className="section-pad">
      <div className="container-studio">
        <Link
          to="/#services"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-2 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all services</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky side nav */}
          <aside className="lg:col-span-4">
            <div className="rounded-card border border-line bg-surface p-6 shadow-sm lg:sticky lg:top-24">
              <p className="type-mono text-violet uppercase">All 9 Services</p>
              <nav aria-label="Services directory" className="mt-4 space-y-1">
                {SERVICES.map((item) => (
                  <Link
                    key={item.id}
                    to={`/services/${item.id}`}
                    className={cn(
                      'flex items-center justify-between rounded-control px-3 py-2 text-[14px] font-medium transition-colors',
                      item.id === service.id
                        ? 'bg-violet-soft text-violet'
                        : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
                    )}
                  >
                    <span>{item.title}</span>
                    <span className="type-mono">{item.index}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8">
            <span className="inline-flex items-center rounded-pill bg-violet-soft px-3.5 py-1.5 type-mono text-violet uppercase">
              Pillar · {service.pillar} · {service.index}
            </span>

            <h1 className="type-h2 mt-5 text-ink">{service.title}</h1>
            <p className="type-lead mt-4 max-w-[54ch] text-ink-2">
              {service.description}
            </p>

            <div className="mt-10 rounded-card border border-line bg-surface p-8 shadow-sm">
              <h2 className="type-h3 text-ink">Scope &amp; Capabilities</h2>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-3 text-[15px] text-ink">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-6">
                <Link
                  to={`/?service=${encodeURIComponent(service.title)}#contact`}
                  className="inline-flex h-12 items-center gap-2 rounded-control bg-violet px-6 text-[15px] font-medium text-white hover:bg-violet-deep"
                >
                  <span>Request {service.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {related.length > 0 && (
              <div className="mt-12">
                <h2 className="type-h3 text-ink">Related in {service.pillar}</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {related.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/services/${rel.id}`}
                      className="rounded-card border border-line bg-surface p-6 shadow-sm transition-colors hover:border-violet/50"
                    >
                      <span className="type-mono text-violet">{rel.index}</span>
                      <h3 className="type-h3 mt-2 text-ink">{rel.title}</h3>
                      <p className="type-small mt-2 text-ink-2">{rel.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
