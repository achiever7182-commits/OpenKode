import { useEffect, useMemo, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Loader2,
  Search,
} from 'lucide-react'
import { SITE_CONTACT } from '../../data/site'
import { formatBriefText, type ProjectBrief } from '../../lib/brief'
import { submitContactInquiry, type ContactSubmitResult } from '../../lib/contact'
import { cn } from '../../lib/utils'
import {
  BUDGET_OPTIONS,
  CONTACT_SERVICE_OPTIONS,
  COUNTRIES,
  STEP_FIELDS,
  TIMELINE_OPTIONS,
  contactSchema,
  type ContactFormData,
} from '../../lib/validation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/Select'
import { useToast } from '../ui/ToastProvider'

const DRAFT_STORAGE_KEY = 'openkode-contact-draft'

const DEFAULT_VALUES: ContactFormData = {
  fullName: '',
  businessEmail: '',
  company: '',
  country: '',
  services: [],
  siteLocation: '',
  referenceLinks: '',
  estimatedBudget: '',
  expectedTimeline: '',
  projectDescription: '',
  website: '',
}

function loadSavedDraft(): Partial<ContactFormData> {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Partial<ContactFormData>
  } catch {
    return {}
  }
}

interface ContactProps {
  prefillService?: string | null
  prefillBrief?: ProjectBrief | null
  onConsumePrefill?: () => void
}

export function Contact({
  prefillService,
  prefillBrief,
  onConsumePrefill,
}: ContactProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [orbOffset, setOrbOffset] = useState({ x: 0, y: 0 })
  const [submitResult, setSubmitResult] = useState<ContactSubmitResult | null>(null)
  const [countryQuery, setCountryQuery] = useState('')
  const [countryOpen, setCountryOpen] = useState(false)
  const lastSubmitAt = useRef<number>(0)
  const { showToast } = useToast()

  const initialDefaults = useMemo<ContactFormData>(
    () => ({ ...DEFAULT_VALUES, ...loadSavedDraft() }),
    [],
  )

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: initialDefaults,
    mode: 'onTouched',
    shouldFocusError: true,
  })

  // Prefill from Scope Builder or Service page CTA
  useEffect(() => {
    if (prefillService) {
      const current = getValues('services')
      if (!current.includes(prefillService)) {
        setValue('services', [...current, prefillService], { shouldValidate: true })
      }
      onConsumePrefill?.()
    }
  }, [prefillService, getValues, setValue, onConsumePrefill])

  useEffect(() => {
    if (!prefillBrief) return
    setValue('services', prefillBrief.services, { shouldValidate: true })
    setValue('expectedTimeline', prefillBrief.timeline, { shouldValidate: true })
    setValue('projectDescription', formatBriefText(prefillBrief), {
      shouldValidate: true,
    })
    onConsumePrefill?.()
  }, [prefillBrief, setValue, onConsumePrefill])

  // Autosave draft to localStorage
  const watchedAll = watch()
  useEffect(() => {
    try {
      const { website: _honeypot, ...safeDraft } = watchedAll
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(safeDraft))
    } catch {
      // Ignore storage errors
    }
  }, [watchedAll])

  const selectedServices = watchedAll.services ?? []
  const descriptionValue = watchedAll.projectDescription ?? ''

  const showNetworkingField = selectedServices.includes('Hardware Networking')
  const showReferenceField =
    selectedServices.includes('Video Production') ||
    selectedServices.includes('Graphic Designing')

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase()
    if (!q) return COUNTRIES
    return COUNTRIES.filter((c) => c.toLowerCase().includes(q))
  }, [countryQuery])

  const handleNext = async () => {
    const fields = STEP_FIELDS[step]
    const valid = await trigger(fields, { shouldFocus: true })
    if (valid && step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3)
    }
  }

  const onSubmit = async (data: ContactFormData) => {
    const now = Date.now()
    if (now - lastSubmitAt.current < 1500) return
    lastSubmitAt.current = now

    setSubmitResult(null)
    const result = await submitContactInquiry(data, prefillBrief)
    setSubmitResult(result)

    if (result.ok) {
      showToast('Inquiry delivered.', 'success')
      reset(DEFAULT_VALUES)
      setStep(1)
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY)
      } catch {
        // Ignore storage errors
      }
    } else {
      showToast(result.message, 'error')
    }
  }

  const handleCopyEmail = async () => {
    if (!SITE_CONTACT.email) return
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email)
      showToast('Email copied to clipboard.', 'success')
    } catch {
      showToast('Unable to copy email.', 'error')
    }
  }

  const hasDirectChannels = Boolean(SITE_CONTACT.email || SITE_CONTACT.whatsapp)

  const inputClass =
    'h-12 w-full rounded-control border border-white/15 bg-white/[0.04] px-4 text-[16px] text-white placeholder:text-[#A1A1AA]/70 transition-colors focus:border-violet focus:outline-none disabled:opacity-60'

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        setOrbOffset({ x: nx * 36, y: ny * 28 })
      }}
      className="relative overflow-hidden bg-[#050507] text-[#F6F6F9] section-pad"
    >
      {/* Strongest violet radial rising from below behind the form */}
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute -bottom-32 left-1/2 h-[540px] w-[1050px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 85%, rgba(139, 108, 255, 0.36) 0%, rgba(79, 107, 255, 0.16) 48%, transparent 78%)',
        }}
      />
      {/* Glowing cursor-reactive orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-12 h-80 w-80 rounded-full opacity-35 blur-3xl transition-transform duration-300"
        style={{
          transform: `translate3d(${orbOffset.x}px, ${orbOffset.y}px, 0)`,
          background:
            'radial-gradient(circle, rgba(139, 108, 255, 0.55) 0%, rgba(56, 213, 245, 0.12) 55%, transparent 75%)',
        }}
      />
      <div className="container-studio relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 cols */}
          <div className="lg:col-span-5">
            <span className="type-mono text-violet uppercase">Contact</span>
            <h2 id="contact-heading" className="type-h2 mt-3 text-white">
              Have an idea?{' '}
              <em className="font-serif italic font-normal text-[#9B82F5]">
                Let&apos;s build it.
              </em>
            </h2>
            <p className="type-body mt-4 max-w-[44ch] text-[#A1A1AA]">
              Share what you are working on. Engineering, marketing, creative or
              infrastructure, we read every brief directly.
            </p>

            {/* What happens next */}
            <div className="mt-10 rounded-card border border-white/10 bg-[#131316] p-6">
              <p className="type-mono text-white uppercase">What happens next</p>
              <ol className="mt-4 space-y-3 text-[14px] text-[#A1A1AA]">
                <li className="flex gap-3">
                  <span className="type-mono text-[#9B82F5]">01</span>
                  <span>We read your inquiry directly.</span>
                </li>
                <li className="flex gap-3">
                  <span className="type-mono text-[#9B82F5]">02</span>
                  <span>We reply with clarifying questions or scope thoughts.</span>
                </li>
                <li className="flex gap-3">
                  <span className="type-mono text-[#9B82F5]">03</span>
                  <span>We schedule a discovery call and confirm a written quote.</span>
                </li>
              </ol>
            </div>

            {hasDirectChannels && (
              <div className="mt-6 rounded-card border border-white/10 bg-[#131316] p-6">
                <p className="type-mono text-white uppercase">Direct contact</p>
                <div className="mt-3 space-y-2 text-[14px]">
                  {SITE_CONTACT.email && (
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${SITE_CONTACT.email}`}
                        className="text-white hover:underline"
                      >
                        {SITE_CONTACT.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 items-center gap-1.5 rounded-control border border-white/15 px-3 text-[12px] text-white hover:border-violet"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </button>
                    </div>
                  )}
                  {SITE_CONTACT.whatsapp && (
                    <p className="text-[#A1A1AA]">{SITE_CONTACT.whatsapp}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right 7 cols: Multi-step form */}
          <div className="lg:col-span-7">
            <div className="rounded-card border border-white/10 bg-[#131316] p-6 sm:p-8">
              {/* Step progress indicator */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="type-mono text-[#9B82F5]">
                    STEP {step} OF 3
                  </span>
                  <span className="text-[#A1A1AA]">
                    {step === 1
                      ? 'About you'
                      : step === 2
                        ? 'What you need'
                        : 'Project details & review'}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={cn(
                        'h-1.5 rounded-pill transition-colors',
                        s <= step ? 'bg-violet' : 'bg-white/10',
                      )}
                    />
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                  {...register('website')}
                />

                <fieldset disabled={isSubmitting}>
                  {/* STEP 1: About you */}
                  {step === 1 && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                        >
                          Full name <span className="text-[#9B82F5]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                          className={cn(inputClass, errors.fullName && 'border-[#FF8A8A]')}
                          {...register('fullName')}
                        />
                        {errors.fullName && (
                          <p id="fullName-err" className="mt-1.5 text-[13px] text-[#FF8A8A]">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="businessEmail"
                          className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                        >
                          Business email <span className="text-[#9B82F5]">*</span>
                        </label>
                        <input
                          id="businessEmail"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.businessEmail)}
                          aria-describedby={
                            errors.businessEmail ? 'businessEmail-err' : undefined
                          }
                          className={cn(
                            inputClass,
                            errors.businessEmail && 'border-[#FF8A8A]',
                          )}
                          {...register('businessEmail')}
                        />
                        {errors.businessEmail && (
                          <p
                            id="businessEmail-err"
                            className="mt-1.5 text-[13px] text-[#FF8A8A]"
                          >
                            {errors.businessEmail.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                        >
                          Company <span className="text-[#A1A1AA]">(optional)</span>
                        </label>
                        <input
                          id="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Company or studio"
                          className={inputClass}
                          {...register('company')}
                        />
                      </div>

                      <div className="relative">
                        <label
                          htmlFor="country-trigger"
                          className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                        >
                          Country <span className="text-[#9B82F5]">*</span>
                        </label>
                        <Controller
                          name="country"
                          control={control}
                          render={({ field }) => (
                            <div className="relative">
                              <button
                                id="country-trigger"
                                type="button"
                                ref={field.ref}
                                onClick={() => setCountryOpen((prev) => !prev)}
                                aria-expanded={countryOpen}
                                aria-invalid={Boolean(errors.country)}
                                aria-describedby={errors.country ? 'country-err' : undefined}
                                className={cn(
                                  'flex h-12 w-full items-center justify-between rounded-control border border-white/15 bg-white/[0.04] px-4 text-left text-[16px] transition-colors focus:border-violet focus:outline-none',
                                  field.value ? 'text-white' : 'text-[#A1A1AA]',
                                  errors.country && 'border-[#FF8A8A]',
                                )}
                              >
                                <span>{field.value || 'Select country'}</span>
                                <ChevronDown className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                              </button>

                              {countryOpen && (
                                <div className="absolute z-30 mt-1.5 w-full rounded-control border border-white/15 bg-[#1A1A1F] p-1.5 shadow-md">
                                  <div className="relative mb-1.5">
                                    <Search
                                      className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#A1A1AA]"
                                      aria-hidden="true"
                                    />
                                    <input
                                      type="text"
                                      value={countryQuery}
                                      onChange={(e) => setCountryQuery(e.target.value)}
                                      placeholder="Search country..."
                                      aria-label="Search country"
                                      className="h-9 w-full rounded-sm border border-white/10 bg-white/[0.04] pr-2.5 pl-8 text-[14px] text-white placeholder:text-[#A1A1AA] focus:border-violet focus:outline-none"
                                    />
                                  </div>
                                  <ul
                                    role="listbox"
                                    aria-label="Countries"
                                    className="max-h-48 overflow-y-auto"
                                  >
                                    {filteredCountries.map((countryName) => (
                                      <li key={countryName}>
                                        <button
                                          type="button"
                                          role="option"
                                          aria-selected={field.value === countryName}
                                          onClick={() => {
                                            field.onChange(countryName)
                                            field.onBlur()
                                            setCountryOpen(false)
                                            setCountryQuery('')
                                          }}
                                          className="flex w-full items-center rounded-sm px-3 py-2 text-left text-[14px] text-white hover:bg-white/10"
                                        >
                                          {countryName}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                        />
                        {errors.country && (
                          <p id="country-err" className="mt-1.5 text-[13px] text-[#FF8A8A]">
                            {errors.country.message}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: What you need */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <span
                          id="services-group-label"
                          className="mb-3 block text-[13px] font-medium text-[#D4D4D8]"
                        >
                          Services required <span className="text-[#9B82F5]">*</span>
                        </span>
                        <Controller
                          name="services"
                          control={control}
                          render={({ field }) => (
                            <div
                              role="group"
                              aria-labelledby="services-group-label"
                              aria-describedby={errors.services ? 'services-err' : undefined}
                              className="flex flex-wrap gap-2"
                            >
                              {CONTACT_SERVICE_OPTIONS.map((option) => {
                                const isSelected = field.value.includes(option)
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => {
                                      const next = isSelected
                                        ? field.value.filter((i) => i !== option)
                                        : [...field.value, option]
                                      field.onChange(next)
                                      field.onBlur()
                                    }}
                                    className={cn(
                                      'inline-flex h-10 items-center rounded-pill border px-3.5 text-[13px] font-medium transition-colors',
                                      isSelected
                                        ? 'border-[#6842E2] bg-[#6842E2] text-white'
                                        : 'border-white/15 bg-white/[0.03] text-[#A1A1AA] hover:border-white/40 hover:text-white',
                                    )}
                                  >
                                    {option}
                                  </button>
                                )
                              })}
                            </div>
                          )}
                        />
                        {errors.services && (
                          <p id="services-err" className="mt-2 text-[13px] text-[#FF8A8A]">
                            {errors.services.message}
                          </p>
                        )}
                      </div>

                      {showNetworkingField && (
                        <div>
                          <label
                            htmlFor="siteLocation"
                            className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                          >
                            Location / site details{' '}
                            <span className="text-[#A1A1AA]">(optional)</span>
                          </label>
                          <input
                            id="siteLocation"
                            type="text"
                            placeholder="City, office size, workstations or cameras"
                            className={inputClass}
                            {...register('siteLocation')}
                          />
                        </div>
                      )}

                      {showReferenceField && (
                        <div>
                          <label
                            htmlFor="referenceLinks"
                            className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                          >
                            Reference links{' '}
                            <span className="text-[#A1A1AA]">(optional)</span>
                          </label>
                          <input
                            id="referenceLinks"
                            type="text"
                            placeholder="Links to examples, brand guidelines or inspiration"
                            className={inputClass}
                            {...register('referenceLinks')}
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="estimatedBudget"
                            className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                          >
                            Estimated budget <span className="text-[#9B82F5]">*</span>
                          </label>
                          <Controller
                            name="estimatedBudget"
                            control={control}
                            render={({ field }) => (
                              <Select
                                value={field.value}
                                onValueChange={(val) => {
                                  field.onChange(val)
                                  field.onBlur()
                                }}
                              >
                                <SelectTrigger
                                  id="estimatedBudget"
                                  ref={field.ref}
                                  aria-invalid={Boolean(errors.estimatedBudget)}
                                  className={cn(
                                    'rounded-control border-white/15 bg-white/[0.04]',
                                    errors.estimatedBudget && 'border-[#FF8A8A]',
                                  )}
                                >
                                  <SelectValue placeholder="Select budget range" />
                                </SelectTrigger>
                                <SelectContent>
                                  {BUDGET_OPTIONS.map((opt) => (
                                    <SelectItem key={opt} value={opt}>
                                      {opt}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                          <p className="mt-1.5 text-[12px] text-[#A1A1AA]">
                            Approximate, in USD. We&apos;ll confirm a quote after
                            reviewing your needs.
                          </p>
                          {errors.estimatedBudget && (
                            <p className="mt-1.5 text-[13px] text-[#FF8A8A]">
                              {errors.estimatedBudget.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="expectedTimeline"
                            className="mb-2 block text-[13px] font-medium text-[#D4D4D8]"
                          >
                            Expected timeline <span className="text-[#9B82F5]">*</span>
                          </label>
                          <Controller
                            name="expectedTimeline"
                            control={control}
                            render={({ field }) => (
                              <Select
                                value={field.value}
                                onValueChange={(val) => {
                                  field.onChange(val)
                                  field.onBlur()
                                }}
                              >
                                <SelectTrigger
                                  id="expectedTimeline"
                                  ref={field.ref}
                                  aria-invalid={Boolean(errors.expectedTimeline)}
                                  className={cn(
                                    'rounded-control border-white/15 bg-white/[0.04]',
                                    errors.expectedTimeline && 'border-[#FF8A8A]',
                                  )}
                                >
                                  <SelectValue placeholder="Select timeline" />
                                </SelectTrigger>
                                <SelectContent>
                                  {TIMELINE_OPTIONS.map((opt) => (
                                    <SelectItem key={opt} value={opt}>
                                      {opt}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                          {errors.expectedTimeline && (
                            <p className="mt-1.5 text-[13px] text-[#FF8A8A]">
                              {errors.expectedTimeline.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Project details & review */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label
                            htmlFor="projectDescription"
                            className="text-[13px] font-medium text-[#D4D4D8]"
                          >
                            Project description <span className="text-[#9B82F5]">*</span>
                          </label>
                          <span className="type-mono text-[#A1A1AA]">
                            {descriptionValue.trim().length} / 20 min
                          </span>
                        </div>
                        <textarea
                          id="projectDescription"
                          rows={5}
                          placeholder="Describe what you are building, promoting or setting up, and what problem it should solve..."
                          aria-invalid={Boolean(errors.projectDescription)}
                          aria-describedby={
                            errors.projectDescription
                              ? 'projectDescription-err'
                              : undefined
                          }
                          className={cn(
                            'min-h-[140px] w-full resize-y rounded-control border border-white/15 bg-white/[0.04] p-4 text-[16px] text-white placeholder:text-[#A1A1AA]/70 focus:border-violet focus:outline-none',
                            errors.projectDescription && 'border-[#FF8A8A]',
                          )}
                          {...register('projectDescription')}
                        />
                        {errors.projectDescription && (
                          <p
                            id="projectDescription-err"
                            className="mt-1.5 text-[13px] text-[#FF8A8A]"
                          >
                            {errors.projectDescription.message}
                          </p>
                        )}
                      </div>

                      {/* Compact review summary */}
                      <div className="rounded-control border border-white/10 bg-white/[0.02] p-4 text-[13px]">
                        <p className="type-mono text-[#9B82F5] uppercase">Review</p>
                        <p className="mt-2 text-white">
                          {watchedAll.fullName} ({watchedAll.businessEmail}) ·{' '}
                          {watchedAll.country}
                        </p>
                        <p className="mt-1 text-[#A1A1AA]">
                          Services: {selectedServices.join(', ')} · Budget:{' '}
                          {watchedAll.estimatedBudget} · Timeline:{' '}
                          {watchedAll.expectedTimeline}
                        </p>
                      </div>
                    </div>
                  )}
                </fieldset>

                {/* Submission status */}
                {submitResult && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={cn(
                      'mt-6 flex items-start gap-3 rounded-control border p-4 text-[14px]',
                      submitResult.ok
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-[#FF8A8A]/40 bg-red-950/30 text-[#FF8A8A]',
                    )}
                  >
                    {submitResult.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <p>{submitResult.message}</p>
                  </div>
                )}

                {/* Navigation buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={isSubmitting}
                      className="inline-flex h-12 items-center gap-2 rounded-control border border-white/15 px-5 text-[14px] font-medium text-white hover:border-white/40"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-[12px] text-[#A1A1AA]">
                      Draft saved locally
                    </span>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-aurora"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-aurora disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <span>Send Project Inquiry</span>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
