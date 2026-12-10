import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  SCOPE_STAGES,
  SCOPE_TIMELINES,
  type ProjectBrief,
  type ScopeStage,
  type ScopeTimeline,
} from '../../lib/brief'
import { CONTACT_SERVICE_OPTIONS } from '../../lib/validation'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'

interface ScopeBuilderProps {
  onSendBrief: (brief: ProjectBrief) => void
}

export function ScopeBuilder({ onSendBrief }: ScopeBuilderProps) {
  const [services, setServices] = useState<string[]>(['Web Development'])
  const [needSummary, setNeedSummary] = useState('')
  const [stage, setStage] = useState<ScopeStage>('New idea')
  const [timeline, setTimeline] = useState<ScopeTimeline>('1-3 months')

  const toggleService = (item: string) => {
    setServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item],
    )
  }

  const handleSend = () => {
    const selected = services.length > 0 ? services : ['Not sure yet']
    onSendBrief({
      services: selected,
      needSummary:
        needSummary.trim() ||
        `Looking for support with ${selected.join(', ')} (${stage}).`,
      stage,
      timeline,
      generatedAt: new Date().toISOString(),
    })
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="scope-builder"
      aria-labelledby="scope-heading"
      className="border-b border-line bg-surface-2/40 section-pad"
    >
      <div className="container-studio">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left 6 cols: Configurator */}
            <div className="lg:col-span-6">
              <span className="type-mono text-violet uppercase">
                Interactive Scope Builder
              </span>
              <h2 id="scope-heading" className="type-h2 mt-3 text-ink">
                Build your brief in{' '}
                <em className="font-serif italic font-normal text-violet">
                  30 seconds.
                </em>
              </h2>

              <div className="mt-8 space-y-6">
                <div>
                  <span className="type-small block font-medium text-ink">
                    1. Select services
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {CONTACT_SERVICE_OPTIONS.slice(0, 10).map((item) => {
                      const active = services.includes(item)
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(item)}
                          className={cn(
                            'inline-flex h-11 items-center rounded-pill border px-4 text-[13px] font-medium transition-colors',
                            active
                              ? 'border-[#6842E2] bg-[#6842E2] text-white'
                              : 'border-line bg-surface text-ink-2 hover:border-violet/40 hover:text-ink',
                          )}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="scope-need"
                    className="type-small block font-medium text-ink"
                  >
                    2. What you need
                  </label>
                  <input
                    id="scope-need"
                    type="text"
                    value={needSummary}
                    onChange={(e) => setNeedSummary(e.target.value)}
                    placeholder="e.g. Replace spreadsheets with a booking portal"
                    className="mt-2 h-12 w-full rounded-control border border-line bg-surface px-4 text-[15px] text-ink placeholder:text-ink-2 focus:border-violet focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span className="type-small block font-medium text-ink">
                      3. Stage
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SCOPE_STAGES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={stage === item}
                          onClick={() => setStage(item)}
                          className={cn(
                            'inline-flex h-11 items-center rounded-control border px-3.5 text-[13px] font-medium transition-colors',
                            stage === item
                              ? 'border-violet bg-violet-soft text-violet-deep dark:text-violet-glow'
                              : 'border-line bg-surface text-ink-2 hover:text-ink',
                          )}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="type-small block font-medium text-ink">
                      4. Timeline
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SCOPE_TIMELINES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={timeline === item}
                          onClick={() => setTimeline(item)}
                          className={cn(
                            'inline-flex h-11 items-center rounded-control border px-3.5 text-[13px] font-medium transition-colors',
                            timeline === item
                              ? 'border-violet bg-violet-soft text-violet-deep dark:text-violet-glow'
                              : 'border-line bg-surface text-ink-2 hover:text-ink',
                          )}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Signal Connector (desktop) */}
            <div className="hidden lg:col-span-1 lg:flex lg:justify-center" aria-hidden="true">
              <svg viewBox="0 0 60 220" fill="none" className="h-52 w-14">
                {services.slice(0, 4).map((_, idx) => {
                  const y = 30 + idx * 48
                  return (
                    <path
                      key={idx}
                      d={`M 0 ${y} C 25 ${y}, 35 110, 60 110`}
                      stroke="var(--color-violet)"
                      strokeWidth="1.5"
                      className="signal-line"
                    />
                  )
                })}
                <circle cx="56" cy="110" r="4" fill="var(--color-cyan)" />
              </svg>
            </div>

            {/* Right 5 cols: Live Project Brief */}
            <div className="lg:col-span-5">
              <div className="obsidian-glass obsidian-card p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="type-mono text-violet uppercase">
                    Project Brief
                  </span>
                  <span className="type-mono text-cyan">{stage}</span>
                </div>

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="type-small text-ink-2">Selected Modules</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {(services.length > 0 ? services : ['Not sure yet']).map(
                        (s) => (
                          <span
                            key={s}
                            className="rounded-pill bg-violet-soft px-3 py-1 text-[12px] font-medium text-violet-deep dark:text-violet-glow"
                          >
                            {s}
                          </span>
                        ),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="type-small text-ink-2">Objective</dt>
                    <dd className="type-body mt-1 text-ink">
                      {needSummary.trim() ||
                        'Describe what you are building, promoting or setting up.'}
                    </dd>
                  </div>

                  <div>
                    <dt className="type-small text-ink-2">Timeline</dt>
                    <dd className="type-body mt-1 font-medium text-ink">
                      {timeline}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleSend}
                  className="btn-aurora mt-8 w-full"
                >
                  <span>Send this brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
