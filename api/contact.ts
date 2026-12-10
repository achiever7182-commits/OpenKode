import type { IncomingMessage, ServerResponse } from 'node:http'
import { randomUUID } from 'node:crypto'
import { z } from 'zod'

interface ApiRequest extends IncomingMessage {
  body?: unknown
}

interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse
  json?: (data: unknown) => void
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const MAX_TRACKED_IPS = 1000
const ZAPIER_TIMEOUT_MS = 10_000

const rateLimitStore = new Map<string, number[]>()

function stripControlChars(value: string, allowNewlines = false): string {
  // Remove ASCII control characters (and DEL) except tab/newline when explicitly allowed.
  return allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, '')
}

function sanitizeOptionalText(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null
  const cleaned = stripControlChars(value).trim()
  if (!cleaned) return null
  return cleaned.slice(0, maxLength)
}

const inquirySchema = z.object({
  fullName: z
    .string()
    .transform((v) => stripControlChars(v).trim())
    .pipe(
      z
        .string()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(120, 'Full name is too long.'),
    ),
  businessEmail: z
    .string()
    .transform((v) => stripControlChars(v).trim())
    .pipe(
      z
        .string()
        .min(1, 'Please enter your business email.')
        .max(254, 'Email address is too long.')
        .email('Please enter a valid email address.'),
    ),
  company: z.unknown().optional(),
  country: z
    .string()
    .transform((v) => stripControlChars(v).trim())
    .pipe(
      z
        .string()
        .min(1, 'Please select your country.')
        .max(100, 'Country name is too long.'),
    ),
  services: z
    .array(z.string())
    .transform((items) =>
      items.map((item) => stripControlChars(item).trim()).filter(Boolean),
    )
    .pipe(
      z
        .array(z.string().max(100))
        .min(1, 'Please select at least one service.')
        .max(20, 'Too many services selected.'),
    ),
  siteLocation: z.unknown().optional(),
  referenceLinks: z.unknown().optional(),
  estimatedBudget: z
    .string()
    .transform((v) => stripControlChars(v).trim())
    .pipe(
      z
        .string()
        .min(1, 'Please select an estimated budget.')
        .max(100, 'Estimated budget is too long.'),
    ),
  expectedTimeline: z
    .string()
    .transform((v) => stripControlChars(v).trim())
    .pipe(
      z
        .string()
        .min(1, 'Please select an expected timeline.')
        .max(100, 'Expected timeline is too long.'),
    ),
  projectDescription: z
    .string()
    .transform((v) => stripControlChars(v, true).trim())
    .pipe(
      z
        .string()
        .min(20, 'Please share at least 20 characters describing your project.')
        .max(5000, 'Project description is too long.'),
    ),
  brief: z.record(z.string(), z.unknown()).nullable().optional(),
  website: z.string().optional(),
})

function sendJson(
  res: ApiResponse,
  statusCode: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>,
): void {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      res.setHeader(key, value)
    }
  }
  res.end(JSON.stringify(body))
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim()
  }
  const realIp = req.headers['x-real-ip']
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
      if (recent.length === 0) {
        rateLimitStore.delete(key)
      } else {
        rateLimitStore.set(key, recent)
      }
    }
  }

  const timestamps = rateLimitStore.get(ip) ?? []
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent)
    return true
  }
  recent.push(now)
  rateLimitStore.set(ip, recent)
  return false
}

async function readJsonBody(req: ApiRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body)
    }
    return req.body
  }

  const chunks: Buffer[] = []
  let totalBytes = 0
  const maxBytes = 64 * 1024

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    totalBytes += buf.length
    if (totalBytes > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE')
    }
    chunks.push(buf)
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) {
    throw new Error('EMPTY_BODY')
  }
  return JSON.parse(raw)
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(
      res,
      405,
      { error: 'Method not allowed.' },
      { Allow: 'POST' },
    )
    return
  }

  const clientIp = getClientIp(req)
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
    })
    return
  }

  let rawBody: unknown
  try {
    rawBody = await readJsonBody(req)
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Request payload is too large.' })
      return
    }
    sendJson(res, 400, { error: 'Invalid JSON request body.' })
    return
  }

  const parsed = inquirySchema.safeParse(rawBody)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Missing or invalid required fields.'
    sendJson(res, 400, { error: firstIssue })
    return
  }

  const data = parsed.data
  if (data.website && data.website.trim().length > 0) {
    sendJson(res, 400, { error: 'Submission rejected.' })
    return
  }

  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL?.trim()
  if (!webhookUrl || !webhookUrl.startsWith('https://')) {
    sendJson(res, 503, {
      error: 'Contact automation endpoint is not configured.',
    })
    return
  }

  const webhookSecret = process.env.ZAPIER_WEBHOOK_SECRET?.trim()
  const inquiryId = randomUUID()
  const submittedAt = new Date().toISOString()

  const zapierPayload = {
    inquiryId,
    fullName: data.fullName,
    businessEmail: data.businessEmail,
    company: sanitizeOptionalText(data.company, 120),
    country: data.country,
    services: data.services,
    siteLocation: sanitizeOptionalText(data.siteLocation, 240),
    referenceLinks: sanitizeOptionalText(data.referenceLinks, 500),
    estimatedBudget: data.estimatedBudget,
    expectedTimeline: data.expectedTimeline,
    projectDescription: data.projectDescription,
    brief: data.brief ?? null,
    submittedAt,
    source: 'OpenKodex',
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (webhookSecret) {
    headers['X-Webhook-Secret'] = webhookSecret
  }

  try {
    const zapierResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(zapierPayload),
      signal: AbortSignal.timeout(ZAPIER_TIMEOUT_MS),
    })

    if (!zapierResponse.ok) {
      sendJson(res, 502, {
        error: 'Unable to deliver your enquiry to the automation service. Please try again.',
      })
      return
    }

    sendJson(res, 200, {
      ok: true,
      id: inquiryId,
      message: 'Your inquiry has been delivered. Kaif or Saniya will review it and reply shortly.',
    })
  } catch {
    sendJson(res, 502, {
      error: 'Automation service is temporarily unreachable. Please try again.',
    })
  }
}
