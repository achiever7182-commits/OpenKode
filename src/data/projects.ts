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
  mockupType: 'bridal' | 'behth' | 'clinic' | 'realestate'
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
      'A studio workspace and client portal for TA Bridals to manage shoots, schedules, and couple song submissions.',
    role: 'Design & Engineering',
    stack: 'React · TypeScript · Tailwind CSS',
    status: 'Live client project',
    overview:
      'Built for TA Bridals to unify studio coordination and client access in one place—featuring a studio workspace portal, couple song portal login, and mobile-based authentication.',
    techStackPlaceholder: ['React', 'TypeScript', 'Tailwind CSS'],
    media: {
      image: '/images/work-bridals.png',
      video: null,
      gallery: ['/images/work-bridals.png'],
    },
    screenshotPlaceholder: 'Production capture of TA Bridals Studio Workspace.',
    links: {
      live: 'https://ta-bridals.vercel.app/',
    },
    liveUrl: 'https://ta-bridals.vercel.app/',
    liveLinkPlaceholder: 'https://ta-bridals.vercel.app/',
    mockupType: 'bridal',
  },
  {
    id: 'behth',
    index: '02',
    title: 'Behth',
    type: 'real',
    chip: 'BUSINESS WEBSITE',
    isConcept: false,
    serviceTags: ['web-development'],
    description:
      'An interactive web experience and guided reflection journey built around serene typography and scroll-driven verse reveals.',
    role: 'Design & Engineering',
    stack: 'React · TypeScript · Tailwind CSS',
    status: 'Live client project',
    overview:
      'Designed and engineered for Behth with a calm, dark-emerald visual atmosphere, subtle geometric pattern work, and a guided scroll-to-reveal intro experience.',
    techStackPlaceholder: ['React', 'TypeScript', 'Tailwind CSS'],
    media: {
      image: '/images/work-behth.png',
      video: null,
      gallery: ['/images/work-behth.png'],
    },
    screenshotPlaceholder: 'Production capture of Behth.',
    links: {
      live: 'https://behth.vercel.app/',
    },
    liveUrl: 'https://behth.vercel.app/',
    liveLinkPlaceholder: 'https://behth.vercel.app/',
    mockupType: 'behth',
  },
  {
    id: 'clinic-management-platform',
    index: '03',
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
    index: '04',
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
