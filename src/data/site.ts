export const INTRO_PRINCIPLES = [
  {
    id: 'clarity',
    phrase: 'clarity before code',
    note: 'We write down the scope, goals and constraints before opening an editor or starting production.',
  },
  {
    id: 'purpose',
    phrase: 'engineering with purpose',
    note: 'Every tool, integration or creative asset earns its keep in reliability and usefulness.',
  },
  {
    id: 'next',
    phrase: 'built for what comes next',
    note: 'Clean foundations across software, brand and infrastructure so your business can grow without a full rewrite.',
  },
] as const

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We start by mapping your business goals, bottlenecks and operational requirements.',
  },
  {
    number: '02',
    title: 'Define',
    description:
      'We turn requirements into a written scope, clear direction and realistic schedule.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'We structure the creative, workflow or technical blueprint before production begins.',
  },
  {
    number: '04',
    title: 'Build and Produce',
    description:
      'We engineer, produce, test and refine the deliverables in verifiable milestones.',
  },
  {
    number: '05',
    title: 'Launch and Support',
    description:
      'We deploy, hand over and handle ongoing support or campaigns where agreed.',
  },
]

export const ABOUT_PRINCIPLES = [
  'Direct collaboration',
  'Clear communication',
  'Practical execution across every discipline',
] as const

export const WHY_OPENKODEX = [
  {
    number: '01',
    title: 'You talk to the people doing the work.',
    description:
      'Direct collaboration with Kaif and Saniya from discovery through launch.',
  },
  {
    number: '02',
    title: 'Practical scope, zero bloat.',
    description:
      'If a simple site or automation solves the bottleneck, we recommend that first.',
  },
  {
    number: '03',
    title: 'Written milestones and honest timelines.',
    description:
      'Clear requirements, defined deliverables and steady communication.',
  },
  {
    number: '04',
    title: 'Built to evolve with your team.',
    description:
      'Clean codebases, organized creative files and documented infrastructure.',
  },
] as const

export interface EngagementModel {
  id: string
  title: string
  whatItIs: string
  goodFor: string
  howWeWork: string
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'project-based',
    title: 'Project-based',
    whatItIs: 'A defined scope with clear deliverables and a target launch.',
    goodFor: 'New websites, custom web or mobile apps, brand identity, video shoots and office network setups.',
    howWeWork: 'Written specification, milestone check-ins and clean handover.',
  },
  {
    id: 'ongoing-support',
    title: 'Ongoing support',
    whatItIs: 'Continuous technical maintenance, cloud monitoring or marketing execution.',
    goodFor: 'Teams that want reliable post-launch updates, SEO, social campaigns or steady iterations.',
    howWeWork: 'Monthly cadence agreed after initial delivery or audit.',
  },
  {
    id: 'consultation',
    title: 'Consultation',
    whatItIs: 'Focused technical, workflow or infrastructure advisory before committing to build.',
    goodFor: 'Businesses digitizing operations, evaluating AI tools or planning system architecture.',
    howWeWork: 'Structured review sessions ending with an actionable written plan.',
  },
]

export const SITE_CONTACT = {
  // TODO(founder): add VITE_CONTACT_EMAIL in .env
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '',
  // TODO(founder): add VITE_CONTACT_WHATSAPP in .env if desired
  whatsapp: import.meta.env.VITE_CONTACT_WHATSAPP?.trim() || '',
}

export const SITE_ANALYTICS = {
  id: import.meta.env.VITE_ANALYTICS_ID?.trim() || '',
}
