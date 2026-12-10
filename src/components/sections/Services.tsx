import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICE_PILLARS, SERVICES } from '../../data/services'
import { Reveal } from '../ui/MotionPrimitives'
import { TiltedGridHero, type TiltedGridImage } from '../ui/tilted-grid-hero'

const SERVICE_REEL_IMAGES: TiltedGridImage[] = [
  {
    src: '/images/services/web-dev.png',
    alt: 'Web Development workflow',
    tag: 'BUILD',
    label: 'Web Development',
  },
  {
    src: '/images/services/mobile-apps.jpg',
    alt: 'App Development mobile interface',
    tag: 'BUILD',
    label: 'App Development',
  },
  {
    src: '/images/services/cloud-infra.jpg',
    alt: 'Cloud Services and server infrastructure',
    tag: 'BUILD',
    label: 'Cloud Services',
  },
  {
    src: '/images/services/ai.jpg',
    alt: 'Artificial Intelligence and automation systems',
    tag: 'BUILD',
    label: 'Artificial Intelligence',
  },
  {
    src: '/images/services/video-production.jpg',
    alt: 'Video Production and editing timeline',
    tag: 'GROW',
    label: 'Video Production',
  },
  {
    src: '/images/services/digital-marketing.jpg',
    alt: 'Digital Marketing channels and strategy',
    tag: 'GROW',
    label: 'Digital Marketing',
  },
  {
    src: '/images/services/graphic-design.jpg',
    alt: 'Graphic Designing and brand identity studio',
    tag: 'GROW',
    label: 'Graphic Designing',
  },
]

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-b border-line bg-bg-2"
    >
      {/* Top-center spotlight cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[960px] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(139, 108, 255, 0.14), transparent 72%)',
        }}
      />

      {/* Curved 3D Service Showcase */}
      <TiltedGridHero
        images={SERVICE_REEL_IMAGES}
        speed={4}
        tileHeight={30}
        className="h-[520px] w-full border-b border-line bg-bg sm:h-[580px]"
      >
        <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center">
          <div className="px-6">
            <span className="inline-flex h-8 items-center gap-2 rounded-pill border border-[rgba(139,108,255,0.3)] bg-[rgba(139,108,255,0.12)] px-3.5 type-mono text-violet-bright uppercase">
              Services
            </span>
            <h2
              id="services-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              Seven disciplines,{' '}
              <em className="font-serif italic font-normal text-violet">
                one studio.
              </em>
            </h2>
          </div>

          <p className="max-w-lg text-balance px-6 text-sm text-ink-2 sm:text-base">
            Web, mobile, cloud, AI, marketing, design and video production built
            to work together.
          </p>
        </div>
      </TiltedGridHero>

      {/* 3-Pillar Service Directory */}
      <div className="container-studio relative z-10 py-16 lg:py-24">
        <div className="space-y-16">
          {SERVICE_PILLARS.map((pillar) => {
            const pillarServices = SERVICES.filter((s) => s.pillar === pillar.id)
            return (
              <div key={pillar.id}>
                <Reveal>
                  <div className="mb-8 flex flex-col justify-between gap-2 border-b border-line pb-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="type-mono text-violet uppercase">
                        {pillar.label}
                      </span>
                      <h3 className="mt-1 font-serif text-3xl italic font-normal text-ink sm:text-4xl">
                        {pillar.subtitle}
                      </h3>
                    </div>
                    <span className="type-mono text-ink-2">
                      {pillarServices.length} SERVICES
                    </span>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {pillarServices.map((service, idx) => (
                    <Reveal key={service.id} delay={idx * 0.04}>
                      <article className="obsidian-card flex h-full flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="type-mono text-violet">
                              {service.index}
                            </span>
                            <span className="type-mono text-ink-2">
                              {service.pillar}
                            </span>
                          </div>

                          <h4 className="type-h3 mt-4 text-ink">
                            {service.title}
                          </h4>

                          <p className="type-body mt-2 text-ink-2">
                            {service.description}
                          </p>

                          <ul className="mt-5 flex flex-wrap gap-2">
                            {service.capabilities.slice(0, 4).map((cap) => (
                              <li
                                key={cap}
                                className="rounded-pill border border-line bg-surface-2 px-3 py-1 text-[12px] text-ink-2"
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 border-t border-line pt-4">
                          <Link
                            to={`/services/${service.id}`}
                            className="inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-violet"
                          >
                            <span>Explore {service.title}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
