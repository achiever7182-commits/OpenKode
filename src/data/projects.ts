export interface Project {
  id: string
  index: string
  title: string
  type: 'real' | 'concept'
  chip: 'BUSINESS WEBSITE' | 'CONCEPT'
  isConcept: boolean
  serviceTags: string[]
  description: string
  role: string
  stack: string
  status: string
  overview: string
  techStackPlaceholder: string[]
  media: {
    image: string | null
    video: string | null
    gallery: string[]
  }
  screenshotPlaceholder: string
  links: {
    live: string | null
  }
  liveUrl: string | null
  liveLinkPlaceholder: string
  mockupType: 'bridal' | 'clinic' | 'realestate'
}

export const PROJECTS: Project[] = [
  {
    id: 'ta-bridals',
    index: '01',
    title: 'TA Bridals',
    type: 'real',
    chip: 'BUSINESS WEBSITE',
    isConcept: false,
    serviceTags: ['web-development'],
    description:
      'A business website for a bridal studio, structured to present services clearly and turn visitors into enquiries.',
    role: 'Design & Engineering',
    stack: 'TBD',
    status: 'Client project',
    overview:
      'Built to give TA Bridals a calm, direct web presence: service overview, visual hierarchy, and a straightforward enquiry path.',
    techStackPlaceholder: ['React', 'TypeScript', 'Tailwind CSS'],
    media: {
      image: '/images/work-bridals.jpg',
      video: null,
      gallery: [],
    },
    screenshotPlaceholder: 'Production capture will be published when finalized.',
    links: {
      live: null,
    },
    liveUrl: null,
    liveLinkPlaceholder: 'Live URL pending deployment.',
    mockupType: 'bridal',
  },
  {
    id: 'clinic-management-platform',
    index: '02',
    title: 'Clinic Management Platform',
    type: 'concept',
    chip: 'CONCEPT',
    isConcept: true,
    serviceTags: ['web-development', 'business-transformation'],
    description:
      'Concept application for appointment scheduling, patient intake and daily clinic queues.',
    role: 'Architecture & Interface Concept',
    stack: 'Concept Spec',
    status: 'Concept',
    overview:
      'An interface and data-flow study exploring how small clinics can handle daily appointment slots, intake notes and reminders in one place.',
    techStackPlaceholder: ['React', 'TypeScript', 'PostgreSQL (Concept)', 'REST API (Concept)'],
    media: {
      image: null,
      video: null,
      gallery: [],
    },
    screenshotPlaceholder: 'Concept architectural wireframe.',
    links: {
      live: null,
    },
    liveUrl: null,
    liveLinkPlaceholder: 'Internal concept study. Not a live client deployment.',
    mockupType: 'clinic',
  },
  {
    id: 'real-estate-management-dashboard',
    index: '03',
    title: 'Real Estate Management Dashboard',
    type: 'concept',
    chip: 'CONCEPT',
    isConcept: true,
    serviceTags: ['web-development', 'business-transformation'],
    description:
      'Concept dashboard for tracking property listings, buyer enquiries and follow-up stages.',
    role: 'Architecture & Interface Concept',
    stack: 'Concept Spec',
    status: 'Concept',
    overview:
      'A concept study focused on giving property teams clear visibility across active listings, incoming leads and scheduled site visits.',
    techStackPlaceholder: ['React', 'TypeScript', 'Tailwind CSS', 'CRM Sync (Concept)'],
    media: {
      image: '/images/work-realestate.jpg',
      video: null,
      gallery: [],
    },
    screenshotPlaceholder: 'Concept architectural wireframe.',
    links: {
      live: null,
    },
    liveUrl: null,
    liveLinkPlaceholder: 'Internal concept study. Not a live client deployment.',
    mockupType: 'realestate',
  },
]
