import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'
import WorkflowBlueprint, {
  type WorkflowApp,
  type WorkflowGraph,
} from '../ui/interactive-workflow-blueprint'

interface WorkflowPreset {
  id: string
  index: string
  title: string
  summary: string
  graph: WorkflowGraph
}

const APPS: WorkflowApp[] = [
  {
    id: 'n8n',
    name: 'n8n',
    logo: 'https://cdn.simpleicons.org/n8n/EA4B71',
    actions: [
      {
        label: 'Transform fields',
        detail: 'Map incoming fields into a consistent record.',
        kind: 'integration',
        tool: 'n8n',
      },
      {
        label: 'Route by condition',
        detail: 'Branch execution based on service or budget.',
        kind: 'agent',
        tool: 'n8n',
      },
    ],
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    logo: 'https://cdn.simpleicons.org/googlesheets/34A853',
    actions: [
      {
        label: 'Read spreadsheet',
        detail: 'Fetch rows needed to prepare a report or lookup.',
        kind: 'integration',
        tool: 'Google Sheets',
      },
      {
        label: 'Append row',
        detail: 'Log approved entries automatically.',
        kind: 'delivery',
        tool: 'Google Sheets',
      },
    ],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    logo: 'https://cdn.simpleicons.org/supabase/3ECF8E',
    actions: [
      {
        label: 'Save record',
        detail: 'Insert validated data into Postgres.',
        kind: 'integration',
        tool: 'Supabase',
      },
      {
        label: 'Query status',
        detail: 'Check existing client or ticket records.',
        kind: 'review',
        tool: 'Supabase',
      },
    ],
  },
  {
    id: 'slack',
    name: 'Slack',
    logo: 'https://cdn.simpleicons.org/slack/4A154B',
    actions: [
      {
        label: 'Notify team',
        detail: 'Post a formatted summary to the right channel.',
        kind: 'delivery',
        tool: 'Slack',
      },
      {
        label: 'Request approval',
        detail: 'Ask a team lead to review before sending.',
        kind: 'review',
        tool: 'Slack',
      },
    ],
  },
]

const WORKFLOWS: WorkflowPreset[] = [
  {
    id: 'lead-routing',
    index: '01',
    title: 'Lead Intake & Routing',
    summary: 'Turn website inquiries into structured records and instant team alerts.',
    graph: {
      nodes: [
        {
          id: 'intake-trigger',
          type: 'blueprint',
          position: { x: 20, y: 60 },
          data: {
            label: 'Website inquiry',
            detail: 'Capture validated form fields and selected services.',
            kind: 'trigger',
          },
        },
        {
          id: 'intake-db',
          type: 'blueprint',
          position: { x: 250, y: 160 },
          data: {
            label: 'Store in database',
            detail: 'Save the inquiry cleanly into Postgres.',
            kind: 'integration',
            tool: 'Supabase',
            logo: 'https://cdn.simpleicons.org/supabase/3ECF8E',
          },
        },
        {
          id: 'intake-route',
          type: 'blueprint',
          position: { x: 480, y: 60 },
          data: {
            label: 'Summarize scope',
            detail: 'Structure goals, timeline and next steps.',
            kind: 'agent',
            tool: 'n8n',
            logo: 'https://cdn.simpleicons.org/n8n/EA4B71',
          },
        },
        {
          id: 'intake-notify',
          type: 'blueprint',
          position: { x: 710, y: 160 },
          data: {
            label: 'Notify team',
            detail: 'Send formatted summary to email or Slack.',
            kind: 'delivery',
            tool: 'Slack',
            logo: 'https://cdn.simpleicons.org/slack/4A154B',
          },
        },
      ],
      edges: [
        { id: 'e1', source: 'intake-trigger', target: 'intake-db' },
        { id: 'e2', source: 'intake-db', target: 'intake-route' },
        { id: 'e3', source: 'intake-route', target: 'intake-notify' },
      ],
    },
  },
  {
    id: 'doc-processing',
    index: '02',
    title: 'Document & AI Processing',
    summary: 'Extract structured data from incoming files without manual re-typing.',
    graph: {
      nodes: [
        {
          id: 'doc-trigger',
          type: 'blueprint',
          position: { x: 20, y: 60 },
          data: {
            label: 'File uploaded',
            detail: 'Receive incoming PDFs, invoices or intake sheets.',
            kind: 'trigger',
          },
        },
        {
          id: 'doc-extract',
          type: 'blueprint',
          position: { x: 250, y: 160 },
          data: {
            label: 'Extract fields',
            detail: 'Parse key values into structured JSON.',
            kind: 'agent',
            tool: 'n8n',
            logo: 'https://cdn.simpleicons.org/n8n/EA4B71',
          },
        },
        {
          id: 'doc-review',
          type: 'blueprint',
          position: { x: 480, y: 60 },
          data: {
            label: 'Verify schema',
            detail: 'Validate totals, dates and required fields.',
            kind: 'review',
          },
        },
        {
          id: 'doc-save',
          type: 'blueprint',
          position: { x: 710, y: 160 },
          data: {
            label: 'Sync to sheet',
            detail: 'Write verified rows into your tracking sheet.',
            kind: 'delivery',
            tool: 'Google Sheets',
            logo: 'https://cdn.simpleicons.org/googlesheets/34A853',
          },
        },
      ],
      edges: [
        { id: 'd1', source: 'doc-trigger', target: 'doc-extract' },
        { id: 'd2', source: 'doc-extract', target: 'doc-review' },
        { id: 'd3', source: 'doc-review', target: 'doc-save' },
      ],
    },
  },
  {
    id: 'client-onboarding',
    index: '03',
    title: 'Client Onboarding Flow',
    summary: 'Kick off new projects consistently from a single approval event.',
    graph: {
      nodes: [
        {
          id: 'onb-trigger',
          type: 'blueprint',
          position: { x: 20, y: 60 },
          data: {
            label: 'Proposal approved',
            detail: 'Triggered when a client signs off on scope.',
            kind: 'trigger',
          },
        },
        {
          id: 'onb-db',
          type: 'blueprint',
          position: { x: 250, y: 160 },
          data: {
            label: 'Create record',
            detail: 'Initialize project milestones and checklist.',
            kind: 'integration',
            tool: 'Supabase',
            logo: 'https://cdn.simpleicons.org/supabase/3ECF8E',
          },
        },
        {
          id: 'onb-notify',
          type: 'blueprint',
          position: { x: 480, y: 60 },
          data: {
            label: 'Send kickoff',
            detail: 'Share onboarding links and kickoff schedule.',
            kind: 'delivery',
            tool: 'Slack',
            logo: 'https://cdn.simpleicons.org/slack/4A154B',
          },
        },
      ],
      edges: [
        { id: 'o1', source: 'onb-trigger', target: 'onb-db' },
        { id: 'o2', source: 'onb-db', target: 'onb-notify' },
      ],
    },
  },
  {
    id: 'reporting-sync',
    index: '04',
    title: 'Scheduled Sync & Digests',
    summary: 'Keep tools aligned and surface key updates on a reliable schedule.',
    graph: {
      nodes: [
        {
          id: 'rep-trigger',
          type: 'blueprint',
          position: { x: 20, y: 60 },
          data: {
            label: 'Scheduled run',
            detail: 'Runs daily or weekly on a fixed cadence.',
            kind: 'trigger',
          },
        },
        {
          id: 'rep-pull',
          type: 'blueprint',
          position: { x: 250, y: 160 },
          data: {
            label: 'Fetch updates',
            detail: 'Pull latest records from connected spreadsheets.',
            kind: 'integration',
            tool: 'Google Sheets',
            logo: 'https://cdn.simpleicons.org/googlesheets/34A853',
          },
        },
        {
          id: 'rep-digest',
          type: 'blueprint',
          position: { x: 480, y: 60 },
          data: {
            label: 'Post summary',
            detail: 'Deliver concise digest to stakeholders.',
            kind: 'delivery',
            tool: 'Slack',
            logo: 'https://cdn.simpleicons.org/slack/4A154B',
          },
        },
      ],
      edges: [
        { id: 'r1', source: 'rep-trigger', target: 'rep-pull' },
        { id: 'r2', source: 'rep-pull', target: 'rep-digest' },
      ],
    },
  },
]

export function Automation() {
  const [activeId, setActiveId] = useState<string>(WORKFLOWS[0].id)
  const active = WORKFLOWS.find((w) => w.id === activeId) ?? WORKFLOWS[0]

  return (
    <section
      id="automation"
      aria-labelledby="automation-heading"
      className="relative overflow-hidden border-b border-line bg-bg section-pad"
    >
      <div className="container-studio relative z-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex h-8 items-center gap-2 rounded-pill border border-[rgba(104,66,226,0.28)] bg-[rgba(104,66,226,0.1)] px-3.5">
                <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
                <span className="type-mono text-violet uppercase">Automation</span>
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

              <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.6] text-ink-2">
                Connect your forms, spreadsheets, CRM, email and internal tools so
                repetitive work happens reliably in the background.
              </p>
            </div>

            <a href="#contact" className="btn-aurora shrink-0">
              <span>Automate a workflow</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Preset selector */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Automation workflows"
        >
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
                  'flex items-start gap-3 rounded-control border p-4 text-left transition-colors',
                  isSelected
                    ? 'border-violet bg-violet-soft/60 text-ink'
                    : 'border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink',
                )}
              >
                <span className="type-mono mt-0.5 text-violet">{wf.index}</span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold text-ink">
                    {wf.title}
                  </span>
                  <span className="mt-1 block text-[12px] leading-snug text-ink-2">
                    {wf.summary}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Interactive Workflow Blueprint Canvas */}
        <div className="mt-6">
          <WorkflowBlueprint
            key={active.id}
            title={active.title}
            initialGraph={active.graph}
            apps={APPS}
          />
        </div>
      </div>
    </section>
  )
}
