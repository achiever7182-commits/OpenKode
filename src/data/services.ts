export type ServicePillar = 'BUILD' | 'GROW' | 'TRANSFORM'

export type ServiceDiagramKey =
  | 'web'
  | 'app'
  | 'cloud'
  | 'ai'
  | 'marketing'
  | 'graphic'
  | 'video'
  | 'transformation'
  | 'networking'

export interface ServiceItem {
  id: string
  index: string
  pillar: ServicePillar
  title: string
  /** Max 14 words */
  summary: string
  /** Max 30 words */
  description: string
  capabilities: string[]
  diagramKey: ServiceDiagramKey
}

export const SERVICE_PILLARS: { id: ServicePillar; label: string; subtitle: string }[] = [
  { id: 'BUILD', label: 'Build', subtitle: 'Engineering & software' },
  { id: 'GROW', label: 'Grow', subtitle: 'Marketing & creative' },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    pillar: 'BUILD',
    title: 'Web Development',
    summary: 'Websites and web applications structured for speed, clarity and maintenance.',
    description:
      'We design and build business websites, landing pages, storefronts and custom web applications tailored to your requirements.',
    capabilities: [
      'Business websites',
      'Landing pages',
      'E-commerce',
      'Web applications',
      'Maintenance',
    ],
    diagramKey: 'web',
  },
  {
    id: 'app-development',
    index: '02',
    pillar: 'BUILD',
    title: 'App Development',
    summary: 'Mobile and cross-platform applications connected directly to your backend.',
    description:
      'Purpose-built mobile and cross-platform apps with clean interfaces and reliable API integrations.',
    capabilities: [
      'Mobile apps',
      'Cross-platform apps',
      'App UI/UX',
      'API connected apps',
    ],
    diagramKey: 'app',
  },
  {
    id: 'cloud-services',
    index: '03',
    pillar: 'BUILD',
    title: 'Cloud Services',
    summary: 'Dependable hosting, migrations, automated backups and uptime monitoring.',
    description:
      'We configure cloud infrastructure, handle deployments and set up monitoring and backups so your systems stay online.',
    capabilities: [
      'Cloud setup and migration',
      'Hosting and deployment',
      'Backups',
      'Monitoring',
    ],
    diagramKey: 'cloud',
  },
  {
    id: 'artificial-intelligence',
    index: '04',
    pillar: 'BUILD',
    title: 'Artificial Intelligence',
    summary: 'Practical AI assistants, document processing and workflow automation.',
    description:
      'Focused AI integrations that process documents, answer domain questions and reduce repetitive manual work.',
    capabilities: [
      'AI assistants',
      'Document processing',
      'Workflow automation',
      'AI integrations',
    ],
    diagramKey: 'ai',
  },
  {
    id: 'digital-marketing',
    index: '05',
    pillar: 'GROW',
    title: 'Digital Marketing',
    summary: 'Search visibility, paid campaigns and consistent audience communication.',
    description:
      'Structured digital marketing covering search optimization, social media management, paid campaigns and email outreach.',
    capabilities: [
      'Social media management',
      'SEO',
      'Paid campaigns',
      'Content strategy',
      'Email marketing',
    ],
    diagramKey: 'marketing',
  },
  {
    id: 'graphic-designing',
    index: '06',
    pillar: 'GROW',
    title: 'Graphic Designing',
    summary: 'Visual identities, social creatives and collateral built with consistency.',
    description:
      'Clear visual design across logos, brand systems, social media assets, marketing collateral and interface graphics.',
    capabilities: [
      'Logos and brand identity',
      'Social media creatives',
      'Marketing collateral',
      'UI graphics',
    ],
    diagramKey: 'graphic',
  },
  {
    id: 'video-production',
    index: '07',
    pillar: 'GROW',
    title: 'Video Production',
    summary: 'Promotional videos, product walkthroughs, reels and motion graphics.',
    description:
      'End-to-end editing and production for promotional clips, social reels, product demos and motion graphics.',
    capabilities: [
      'Promotional videos',
      'Social media reels',
      'Product videos',
      'Editing and motion graphics',
    ],
    diagramKey: 'video',
  },
]
