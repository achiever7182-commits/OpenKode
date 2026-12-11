import type { ProjectBrief } from './brief'
import type { ContactFormData } from './validation'

export type ContactSubmitResult =
  | {
      ok: true
      message: string
      id?: string
    }
  | {
      ok: false
      status: 'not_configured' | 'error' | 'spam'
      message: string
    }

let activeSubmission: Promise<ContactSubmitResult> | null = null

/**
 * Sends a project inquiry to VITE_CONTACT_ENDPOINT (or same-origin /api/contact).
 * Never returns ok: true unless the backend responds with an HTTP 2xx status.
 */
export async function submitContactInquiry(
  data: ContactFormData,
  brief?: ProjectBrief | null,
): Promise<ContactSubmitResult> {
  if (activeSubmission) {
    return activeSubmission
  }

  if (data.website && data.website.trim().length > 0) {
    return {
      ok: false,
      status: 'spam',
      message: 'Submission rejected.',
    }
  }

  const configuredEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '')
  const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  const useSupabaseRest = !configuredEndpoint && Boolean(supabaseUrl && supabaseKey)
  const endpoint = configuredEndpoint || '/api/contact'

  const run = async (): Promise<ContactSubmitResult> => {
    try {
      const apiPayload = JSON.stringify({
        fullName: data.fullName,
        businessEmail: data.businessEmail,
        company: data.company || null,
        country: data.country,
        services: data.services,
        siteLocation: data.siteLocation || null,
        referenceLinks: data.referenceLinks || null,
        estimatedBudget: data.estimatedBudget,
        expectedTimeline: data.expectedTimeline,
        projectDescription: data.projectDescription,
        brief: brief ?? null,
        website: data.website ?? '',
        submittedAt: new Date().toISOString(),
      })

      if (!useSupabaseRest) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: apiPayload,
        })

        if (!response.ok) {
          let errorDetail = `HTTP ${response.status}`
          try {
            const body = (await response.json()) as { error?: string; message?: string }
            if (body.error || body.message) {
              errorDetail = body.error ?? body.message ?? errorDetail
            }
          } catch {
            // Ignore parse failure
          }

          return {
            ok: false,
            status: response.status === 503 ? 'not_configured' : 'error',
            message: `Unable to send your inquiry (${errorDetail}). Please try again.`,
          }
        }

        let payload: { id?: string; message?: string } = {}
        try {
          payload = (await response.json()) as { id?: string; message?: string }
        } catch {
          // Empty 2xx body is acceptable
        }

        return {
          ok: true,
          id: payload.id,
          message:
            payload.message ??
            'Your inquiry has been delivered. Kaif or Saniya will review it and reply shortly.',
        }
      }

      // Send to both Supabase (persistence) and /api/contact (Zapier Gmail automation).
      const [supabaseResult, apiResult] = await Promise.allSettled([
        fetch(`${supabaseUrl}/rest/v1/project_inquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseKey!,
            Authorization: `Bearer ${supabaseKey!}`,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            full_name: data.fullName.trim(),
            business_email: data.businessEmail.trim(),
            company: data.company?.trim() || null,
            country: data.country.trim(),
            services: data.services,
            site_location: data.siteLocation?.trim() || null,
            reference_links: data.referenceLinks?.trim() || null,
            estimated_budget: data.estimatedBudget.trim(),
            expected_timeline: data.expectedTimeline.trim(),
            project_description: data.projectDescription.trim(),
            brief: brief ?? null,
          }),
        }),
        fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: apiPayload,
        }),
      ])

      const supabaseOk =
        supabaseResult.status === 'fulfilled' && supabaseResult.value.ok
      const apiOk =
        apiResult.status === 'fulfilled' && apiResult.value.ok

      if (!supabaseOk && !apiOk) {
        let errorDetail = 'Server error'
        const failedRes =
          apiResult.status === 'fulfilled'
            ? apiResult.value
            : supabaseResult.status === 'fulfilled'
              ? supabaseResult.value
              : null

        if (failedRes) {
          errorDetail = `HTTP ${failedRes.status}`
          try {
            const body = (await failedRes.json()) as { error?: string; message?: string }
            if (body.error || body.message) {
              errorDetail = body.error ?? body.message ?? errorDetail
            }
          } catch {
            // Ignore parse failure
          }
        }

        return {
          ok: false,
          status:
            failedRes?.status === 503 ? 'not_configured' : 'error',
          message: `Unable to send your inquiry (${errorDetail}). Please try again.`,
        }
      }

      let payload: { id?: string; message?: string } = {}
      if (apiOk && apiResult.status === 'fulfilled') {
        try {
          payload = (await apiResult.value.json()) as { id?: string; message?: string }
        } catch {
          // Empty 2xx body is acceptable
        }
      }

      return {
        ok: true,
        id: payload.id,
        message:
          payload.message ??
          'Your inquiry has been delivered. Kaif or Saniya will review it and reply shortly.',
      }
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Network error'
      return {
        ok: false,
        status: 'error',
        message: `Unable to reach the server (${reason}). Your inputs have been preserved. Please try again.`,
      }
    } finally {
      activeSubmission = null
    }
  }

  activeSubmission = run()
  return activeSubmission
}
