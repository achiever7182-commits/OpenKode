// Supabase Edge Function: supabase/functions/contact/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

interface InquiryPayload {
  fullName: string
  businessEmail: string
  company?: string | null
  country: string
  services: string[]
  siteLocation?: string | null
  referenceLinks?: string | null
  estimatedBudget: string
  expectedTimeline: string
  projectDescription: string
  brief?: Record<string, unknown> | null
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  try {
    const payload = (await req.json()) as InquiryPayload

    if (
      !payload.fullName?.trim() ||
      !payload.businessEmail?.trim() ||
      !payload.country?.trim() ||
      !Array.isArray(payload.services) ||
      payload.services.length === 0 ||
      !payload.estimatedBudget?.trim() ||
      !payload.expectedTimeline?.trim() ||
      !payload.projectDescription ||
      payload.projectDescription.trim().length < 20
    ) {
      return new Response(JSON.stringify({ error: 'Missing or invalid required fields.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    const toEmail = Deno.env.get('CONTACT_TO_EMAIL')
    const fromEmail = Deno.env.get('CONTACT_FROM_EMAIL') ?? 'OpenKodex <onboarding@resend.dev>'

    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const { data: inserted, error: dbError } = await supabase
      .from('project_inquiries')
      .insert({
        full_name: payload.fullName.trim(),
        business_email: payload.businessEmail.trim(),
        company: payload.company?.trim() || null,
        country: payload.country.trim(),
        services: payload.services,
        site_location: payload.siteLocation?.trim() || null,
        reference_links: payload.referenceLinks?.trim() || null,
        estimated_budget: payload.estimatedBudget.trim(),
        expected_timeline: payload.expectedTimeline.trim(),
        project_description: payload.projectDescription.trim(),
        brief: payload.brief ?? null,
      })
      .select('id')
      .single()

    if (dbError) {
      return new Response(JSON.stringify({ error: 'Database insert failed.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (resendApiKey && toEmail) {
      const servicesList = payload.services.join(', ')
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.businessEmail.trim(),
          subject: `New OpenKodex Inquiry: ${servicesList} (${payload.fullName})`,
          text: [
            `Name: ${payload.fullName}`,
            `Email: ${payload.businessEmail}`,
            `Company: ${payload.company || 'Not provided'}`,
            `Country: ${payload.country}`,
            `Services: ${servicesList}`,
            payload.siteLocation ? `Location / Site Details: ${payload.siteLocation}` : null,
            payload.referenceLinks ? `Reference Links: ${payload.referenceLinks}` : null,
            `Budget (USD approx.): ${payload.estimatedBudget}`,
            `Timeline: ${payload.expectedTimeline}`,
            payload.brief ? `Scope Brief: ${JSON.stringify(payload.brief)}` : null,
            '',
            'Project Description:',
            payload.projectDescription,
          ]
            .filter((line) => line !== null)
            .join('\n'),
        }),
      })

      if (!emailRes.ok) {
        return new Response(
          JSON.stringify({ error: 'Inquiry saved, but email notification failed.' }),
          {
            status: 502,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          },
        )
      }
    }

    return new Response(
      JSON.stringify({
        ok: true,
        id: inserted?.id,
        message: 'Your inquiry has been received. Kaif or Saniya will reply shortly.',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body.' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
