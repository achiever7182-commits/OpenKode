export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-we-do',
    question: 'What does OpenKodex actually build and deliver?',
    answer:
      'We work across seven services grouped into Build (web, mobile apps, cloud, AI) and Grow (digital marketing, graphic design, video production).',
  },
  {
    id: 'how-projects-start',
    question: 'How does a new project start?',
    answer:
      'You send an inquiry with your goals and constraints. Kaif or Saniya reviews it directly, and we schedule a short discovery call to confirm scope before writing a proposal.',
  },
  {
    id: 'timelines',
    question: 'How long does a typical project take?',
    answer:
      'A focused business website or creative package usually takes a few weeks. Custom web applications, integrations or multi-channel setups depend on scope, which we break into clear milestones upfront.',
  },
  {
    id: 'communication',
    question: 'Who do we communicate with during delivery?',
    answer:
      'You work directly with Kaif and Saniya, the founders doing the engineering, design and coordination. There are no account-manager handoffs.',
  },
  {
    id: 'ownership',
    question: 'Do we own the code, accounts and creative files?',
    answer:
      'Yes. Repositories, cloud accounts, domains and final design or video source files are set up under your ownership upon agreed completion.',
  },
  {
    id: 'support',
    question: 'Do you provide ongoing maintenance and support?',
    answer:
      'Yes, where agreed. We offer ongoing technical maintenance, cloud monitoring, content updates and digital marketing retainers after launch.',
  },
  {
    id: 'international',
    question: 'Do you work with clients outside India?',
    answer:
      'Yes. We work remotely with startups, small businesses and established companies across India, the US, the UK, the UAE, Canada, Australia and other international markets.',
  },
  {
    id: 'quote',
    question: 'How do we get an accurate quote?',
    answer:
      'Use the Scope Builder or the inquiry form below to share what you need, your timeline and an approximate budget range. We confirm a written quote after reviewing the requirements.',
  },
]
