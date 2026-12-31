export interface FounderSocials {
  linkedin: string
  github: string
  email: string
}

export interface Founder {
  id: string
  index: string
  name: string
  /** Optional: set role title when ready (hidden in UI while null) */
  role: string | null
  /** Optional: set relative path under /images/ (e.g. '/images/kaif.jpg') */
  photo: string | null
  /** Optional: set founder bio when ready (hidden in UI while null) */
  bio: string | null
  socials: FounderSocials
}

export const FOUNDERS: Founder[] = [
  {
    id: 'kaif',
    index: '01',
    name: 'Kaif',
    role: 'Co-Founder',
    photo: null,
    bio: null,
    socials: {
      linkedin: 'https://www.linkedin.com/in/kaif-khan-89aa83385',
      github: 'https://github.com/achiever7182-commits',
      email: 'achiever7182@gmail.com',
    },
  },
  {
    id: 'saniya',
    index: '02',
    name: 'Saniya',
    role: 'Founder',
    photo: null,
    bio: null,
    socials: {
      linkedin: 'https://www.linkedin.com/in/saniya-kausar-381483389',
      github: 'https://github.com/saniyakausar089-collab',
      email: 'saniyakausar089@gmail.com',
    },
  },
]
