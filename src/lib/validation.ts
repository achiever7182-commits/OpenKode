import { z } from 'zod'

export const CONTACT_SERVICE_OPTIONS = [
  'Web Development',
  'App Development',
  'Cloud Services',
  'Artificial Intelligence',
  'Digital Marketing',
  'Graphic Designing',
  'Video Production',
  'Not sure yet',
  'Other',
] as const

export const BUDGET_OPTIONS = [
  'Under $500',
  '$500 to $1,000',
  '$1,000 to $3,000',
  '$3,000 to $5,000',
  '$5,000+',
  'Not decided',
] as const

export const TIMELINE_OPTIONS = [
  'ASAP',
  '1 month',
  '1-3 months',
  '3+ months',
  'Flexible',
] as const

export const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Canada',
  'Australia',
  'Singapore',
  'Germany',
  'France',
  'Netherlands',
  'Saudi Arabia',
  'Qatar',
  'New Zealand',
  'Ireland',
  'Switzerland',
  'Other',
] as const

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).'),
  businessEmail: z
    .string()
    .trim()
    .min(1, 'Please enter your business email.')
    .email('Please enter a valid email address.'),
  company: z.string().trim().optional(),
  country: z.string().trim().min(1, 'Please select your country.'),
  services: z
    .array(z.string())
    .min(1, 'Please select at least one service.'),
  siteLocation: z.string().trim().optional(),
  referenceLinks: z.string().trim().optional(),
  estimatedBudget: z
    .string()
    .trim()
    .min(1, 'Please select an estimated budget.'),
  expectedTimeline: z
    .string()
    .trim()
    .min(1, 'Please select an expected timeline.'),
  projectDescription: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters describing your project.'),
  /** Hidden honeypot field */
  website: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>

export const STEP_FIELDS: Record<number, Array<keyof ContactFormData>> = {
  1: ['fullName', 'businessEmail', 'company', 'country'],
  2: ['services', 'siteLocation', 'referenceLinks', 'estimatedBudget', 'expectedTimeline'],
  3: ['projectDescription'],
}
