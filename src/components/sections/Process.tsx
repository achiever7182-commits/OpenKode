import { useEffect, useRef, useState } from 'react'
import { PROCESS_STEPS } from '../../data/site'
import { cn } from '../../lib/utils'

const STAGE_STATES = ['SCAN', 'BLUEPRINT', 'WIREFRAME', 'SOLID', 'LIVE'] as const

export function Process() {
  const [activeStep, setActiveStep] = useState(0)
  const stepRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    stepRefs.current.forEach((el, idx) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStep(idx)
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const progressRatio = (activeStep + 1) / PROCESS_STEPS.length

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-line section-pad"
    >
      <div className="container-studio">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left sticky panel + Corner 3D Core stage widget */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="type-mono text-violet uppercase">Process</span>
              <h2 id="process-heading" className="type-h2 mt-3 text-ink">
                A clear process.{' '}
                <em className="font-serif italic font-normal text-violet">
                  Better outcomes.
                </em>
              </h2>
              <p className="type-body mt-4 max-w-[44ch] text-ink-2">
                Five stages from discovery to launch and ongoing support.
              </p>

              {/* Sticky Core Stage Widget */}
              <div className="mt-8 rounded-card border border-line bg-surface p-6 shadow-md">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="type-mono text-ink-2">CORE STATE</span>
                  <span className="type-mono text-cyan">
                    {STAGE_STATES[activeStep]} · {PROCESS_STEPS[activeStep]?.number}/05
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-center py-4">
                  <svg viewBox="0 0 180 120" fill="none" className="h-28 w-44" aria-hidden="true">
                    {/* Morphing geometric representation per stage */}
                    <polygon
                      points="90,14 150,48 90,82 30,48"
                      fill={activeStep >= 3 ? 'var(--color-violet-soft)' : 'none'}
                      stroke="var(--color-violet)"
                      strokeWidth={activeStep >= 2 ? 2 : 1.2}
                      strokeDasharray={activeStep === 0 ? '4 4' : 'none'}
                    />
                    <polygon
                      points="30,48 90,82 90,108 30,74"
                      fill={activeStep >= 4 ? 'var(--color-violet)' : 'none'}
                      fillOpacity={0.35}
                      stroke="var(--color-ink)"
                      strokeWidth="1.2"
                    />
                    <polygon
                      points="90,82 150,48 150,74 90,108"
                      stroke="var(--color-ink)"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="90"
                      cy="48"
                      r={4 + activeStep}
                      fill={activeStep === 4 ? 'var(--color-cyan)' : 'var(--color-violet)'}
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right vertical scroll-drawn SVG path + 5 stages */}
          <div className="relative pl-10 lg:col-span-7">
            <svg
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 h-[calc(100%-16px)] w-4"
              preserveAspectRatio="none"
              viewBox="0 0 16 100"
            >
              <line x1="8" y1="0" x2="8" y2="100" stroke="var(--color-line)" strokeWidth="2" />
              <line
                x1="8"
                y1="0"
                x2="8"
                y2={progressRatio * 100}
                stroke="var(--color-violet)"
                strokeWidth="2.5"
                className="transition-all duration-300"
              />
            </svg>

            <div className="space-y-6">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el
                  }}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={cn(
                    'relative rounded-card border bg-surface p-6 shadow-sm transition-colors duration-200 sm:p-8',
                    activeStep === idx ? 'border-violet/60' : 'border-line',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-8 -left-[35px] h-3.5 w-3.5 rounded-full border-2 transition-colors',
                      idx <= activeStep
                        ? 'border-violet bg-violet'
                        : 'border-line bg-bg',
                    )}
                  />
                  <span className="font-mono text-[28px] font-semibold leading-none text-violet">
                    {step.number}
                  </span>
                  <h3 className="type-h3 mt-3 text-ink">{step.title}</h3>
                  <p className="type-body mt-2 max-w-[54ch] text-ink-2">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
