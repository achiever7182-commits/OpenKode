export interface StackGroup {
  category: string
  items: string[]
}

/**
 * TODO(founder): Confirm and adjust this list to match the exact tools
 * your team uses in active client delivery.
 */
export const TECH_STACK: StackGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'PostgreSQL', 'Supabase', 'REST APIs', 'Python'],
  },
  {
    category: 'Cloud',
    items: ['Vercel', 'Cloudflare', 'AWS', 'Docker', 'Linux'],
  },
  {
    category: 'AI',
    items: ['OpenAI API', 'Gemini API', 'Structured Extraction', 'RAG Pipelines'],
  },
  {
    category: 'Automation',
    items: ['Webhooks', 'Resend', 'CRM Sync', 'Scheduled Jobs'],
  },
  {
    category: 'Design & Video Tools',
    items: ['Figma', 'Premiere Pro', 'After Effects', 'Illustrator'],
  },
]
