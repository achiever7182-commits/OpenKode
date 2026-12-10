export type ScopeStage = 'New idea' | 'Existing system' | 'Scaling operations'
export type ScopeTimeline = 'ASAP' | '1 month' | '1-3 months' | '3+ months' | 'Flexible'

export interface ProjectBrief {
  services: string[]
  needSummary: string
  stage: ScopeStage
  timeline: ScopeTimeline
  generatedAt: string
}

export const SCOPE_STAGES: ScopeStage[] = [
  'New idea',
  'Existing system',
  'Scaling operations',
]

export const SCOPE_TIMELINES: ScopeTimeline[] = [
  'ASAP',
  '1 month',
  '1-3 months',
  '3+ months',
  'Flexible',
]

export function formatBriefText(brief: ProjectBrief): string {
  const parts = [
    `Scope Brief (${brief.stage})`,
    `Services: ${brief.services.join(', ')}`,
    `Timeline: ${brief.timeline}`,
    brief.needSummary.trim() ? `Goal: ${brief.needSummary.trim()}` : null,
  ].filter(Boolean)

  return parts.join('\n')
}
