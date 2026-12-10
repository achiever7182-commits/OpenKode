import { useState } from 'react'
import { ArrowRight, Bot, Cpu, Mail, Workflow } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'

interface WorkflowPreset {
  id: string
  index: string
  title: string
  summary: string
  trigger: string
  steps: Array<{
    label: string
    detail: string
  }>
}

const WORKFLOWS: WorkflowPreset[] = [
  {
    id: 'lead-routing',
    index: '01',
    title: 'Lead Intake & Routing',
    summary: 'Turn website inquiries into structured records and instant team alerts.',
    trigger: 'Form / Webhook',
    steps: [
      { label: 'Validate & Clean', detail: 'Check required fields and filter spam' },
      { label: 'Update CRM', detail: 'Create or update contact and inquiry stage' },
      { label: 'Notify Team', detail: 'Send formatted summary to email or chat' },
    ],
  },
  {
    id: 'doc-processing',
    index: '02',
    title: 'Document & AI Processing',
    summary: 'Extract structured data from incoming files without manual re-typing.',
    trigger: 'Upload / Inbox',
    steps: [
      { label: 'Parse Document', detail: 'Read PDFs, invoices or intake forms' },
      { label: 'Extract Fields', detail: 'Map key values into structured JSON' },
      { label: 'Sync Records', detail: 'Push verified output to your database' },
    ],
  },
  {
    id: 'client-onboarding',
    index: '03',
    title: 'Client Onboarding Flow',
    summary: 'Kick off new projects consistently from a single approval event.',
    trigger: 'Approval Event',
    steps: [
      { label: 'Create Workspace', detail: 'Provision shared folders and checklists' },
      { label: 'Send Welcome', detail: 'Deliver onboarding steps and intake links' },
      { label: 'Schedule Kickoff', detail: 'Sync calendar availability automatically' },
    ],
  },
  {
    id: 'reporting-sync',
    index: '04',
    title: 'Scheduled Sync & Digests',
    summary: 'Keep tools aligned and surface key updates on a reliable schedule.',
    trigger: 'Cron / Schedule',
    steps: [
      { label: 'Collect Updates', detail: 'Pull latest records from connected APIs' },
      { label: 'Check Rules', detail: 'Flag overdue tasks or missing entries' },
      { label: 'Deliver Digest', detail: 'Send a clear summary to stakeholders' },
    ],
  },
]

const STEP_ICONS = [Workflow, Cpu, Mail]

export function Automation() {
  const [activeId, setActiveId] = useState<string>(WORKFLOWS[0].id)
  const active = WORKFLOWS.find((w) => w.id === activeId) ?? WORKFLOWS[0]

  return (
    <section
      id="automation"
      aria-labelledby="automation-heading"
      className="relative overflow-hidden bg-bg section-pad"
    >
      <div className="section-divider absolute top-0 right-0 left-0" aria-hidden="true" />

      {/* Subtle violet atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 108, 255, 0.5) 0%, rgba(56, 213, 245, 0.14) 55%, transparent 75%)',
        }}
      />

      <div className="container-studio relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left 5 cols: Intro + Interactive workflow list */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex h-8 items-center gap-2 rounded-pill border border-[rgba(139,108,255,0.3)] bg-[rgba(139,108,255,0.12)] px-3.5">
                <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
                <span className="type-mono text-violet-bright uppercase">
                  Automation
                </span>
              </div>

              <h2
                id="automation-heading"
                className="mt-4 text-[clamp(1.85rem,1.35rem+1.8vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink"
              >
                Workflows that run{' '}
                <em className="font-serif italic font-normal text-violet">
                  on their own.
                </em>
              </h2>

              <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.6] text-ink-2">
                Connect your forms, spreadsheets, CRM, email and internal tools so
                repetitive work happens reliably in the background.
              </p>
            </Reveal>

            <div className="mt-8 space-y-2.5" role="tablist" aria-label="Automation workflows">
              {WORKFLOWS.map((wf) => {
                const isSelected = wf.id === active.id
                return (
                  <button
                    key={wf.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(wf.id)}
                    className={cn(
                      'flex w-full items-start gap-3.5 rounded-control border p-4 text-left transition-colors',
                      isSelected
                        ? 'border-violet bg-violet-soft/60 text-ink'
                        : 'border-line bg-surface/60 text-ink-2 hover:border-line-strong hover:text-ink',
                    )}
                  >
                    <span className="type-mono mt-0.5 text-violet">{wf.index}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-ink">
                        {wf.title}
                      </span>
                      <span className="mt-1 block text-[13px] text-ink-2">
                        {wf.summary}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn-aurora">
                <span>Automate a workflow</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 7 cols: Live pipeline visualizer */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="obsidian-glass obsidian-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <Bot className="h-4 w-4 text-violet" aria-hidden="true" />
                    <span className="text-[13px] font-medium text-ink">
                      {active.title}
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-ink-2">
                    Starts on: <span className="text-ink">{active.trigger}</span>
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  {/* Trigger node */}
                  <div className="flex items-center justify-between rounded-control border border-line bg-surface-2/80 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan" aria-hidden="true" />
                      <span className="text-[14px] font-medium text-ink">
                        Event Triggered
                      </span>
                    </div>
                    <span className="type-mono text-ink-2">{active.trigger}</span>
                  </div>

                  {/* Animated connector */}
                  <div className="flex justify-center" aria-hidden="true">
                    <svg viewBox="0 0 24 32" fill="none" className="h-8 w-6">
                      <path
                        d="M 12 0 L 12 32"
                        stroke="var(--color-violet)"
                        strokeWidth="1.5"
                        className="signal-line"
                      />
                    </svg>
                  </div>

                  {/* Pipeline steps */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {active.steps.map((step, idx) => {
                      const Icon = STEP_ICONS[idx % STEP_ICONS.length]
                      return (
                        <div
                          key={step.label}
                          className="rounded-control border border-line bg-surface-2/80 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <Icon className="h-4 w-4 text-violet" aria-hidden="true" />
                            <span className="type-mono text-ink-2">0{idx + 1}</span>
                          </div>
                          <h3 className="mt-3 text-[15px] font-semibold text-ink">
                            {step.label}
                          </h3>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">
                            {step.detail}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="text-[12px] text-ink-2">
                    Connected via APIs, webhooks &amp; scheduled jobs
                  </span>
                  <span className="text-[12px] font-medium text-violet">
                    Built around your tools
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
