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
}

export const FOUNDERS: Founder[] = [
  {
    id: 'kaif',
    index: '01',
    name: 'Kaif',
    role: null,
    photo: null,
    bio: null,
  },
  {
    id: 'saniya',
    index: '02',
    name: 'Saniya',
    role: null,
    photo: null,
    bio: null,
  },
]
