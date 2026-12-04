export const BUSINESS_TYPES = [
  'Retail or e-commerce',
  'Food and beverage',
  'Clinic or health practice',
  'Professional services',
  'Real estate or property',
  'Logistics or distribution',
  'Education or non-profit',
  'Startup or SaaS',
  'Agency or reseller',
  'Something else',
] as const

/**
 * What the visitor wants built, software first.
 *
 * Order matters: this list is the main conversion path, and a visitor who needs
 * a booking system has to see that option before any AI one. Keep the AI
 * entries near the end.
 */
export const INTERESTS = [
  'Custom web application',
  'Business management system',
  'Booking or reservation system',
  'E-commerce platform',
  'Customer portal',
  'API or system integration',
  'Cloud hosting or maintenance',
  'Technology consulting',
  'AI assistant or chatbot',
  'Workflow automation',
  'Not sure yet',
] as const

export const TIMELINES = [
  'As soon as possible',
  'Within a month',
  'In 1 to 3 months',
  'Just exploring',
] as const

/** Maps a demo page to the interest it pre-selects in the form. */
export const DEMO_INTEREST: Record<string, typeof INTERESTS[number]> = {
  'ai-receptionist': 'Booking or reservation system',
  'shop-assistant': 'E-commerce platform',
  'lead-agent': 'AI assistant or chatbot',
  'docs-copilot': 'AI assistant or chatbot',
}

export type Inquiry = {
  name: string
  email: string
  business: string
  businessType: string
  website: string
  interest: string
  timeline: string
  message: string
  page: string
}

/** Name of the hidden field bots fill and people never see. */
export const HONEYPOT_FIELD = 'fax'

/** Form field carrying the Cloudflare Turnstile token. Not part of the Inquiry. */
export const TURNSTILE_FIELD = 'turnstileToken'

/**
 * Form field carrying how long the form was open, in ms, measured by the page
 * with its own clock (so a wrong system clock cannot trip it).
 */
export const FILL_FIELD = 'fillMs'

/** Quicker than this and a person could not have read and filled the form. */
export const MIN_FILL_MS = 2000

/** Real enquiries rarely carry links; link-stuffed ones are almost always spam. */
const MAX_LINKS = 2

export class InquiryError extends Error {}

const LIMITS: Record<keyof Inquiry, number> = {
  name: 120,
  email: 200,
  business: 160,
  businessType: 80,
  website: 300,
  interest: 80,
  timeline: 60,
  message: 3000,
  page: 300,
}

function text(input: Record<string, unknown>, key: keyof Inquiry) {
  const value = input[key]
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') throw new InquiryError(`${key} must be text.`)
  const trimmed = value.trim()
  if (trimmed.length > LIMITS[key]) throw new InquiryError(`${key} is too long.`)
  return trimmed
}

export type ParsedInquiry = { spam: true } | { spam: false, inquiry: Inquiry }

export function countLinks(value: string) {
  return value.match(/https?:\/\/|www\./gi)?.length ?? 0
}

export function parseInquiry(input: unknown): ParsedInquiry {
  if (!input || typeof input !== 'object') throw new InquiryError('Send the form fields as JSON.')
  const body = input as Record<string, unknown>

  const trap = body[HONEYPOT_FIELD]
  if (typeof trap === 'string' && trap.trim()) return { spam: true }

  // The page reports how long the form was open. A missing value is not this
  // page's script; a too-small one is a script filling it faster than a person.
  const filled = body[FILL_FIELD]
  if (typeof filled !== 'number' || !Number.isFinite(filled) || filled < 0) {
    throw new InquiryError('Reload the page and send the form again.')
  }
  if (filled < MIN_FILL_MS) return { spam: true }

  const inquiry: Inquiry = {
    name: text(body, 'name'),
    email: text(body, 'email'),
    business: text(body, 'business'),
    businessType: text(body, 'businessType'),
    website: text(body, 'website'),
    interest: text(body, 'interest'),
    timeline: text(body, 'timeline'),
    message: text(body, 'message'),
    page: text(body, 'page'),
  }

  // Spam leads with links in the message or stuffs one into the name.
  if (countLinks(inquiry.message) > MAX_LINKS || countLinks(inquiry.name) > 0 || countLinks(inquiry.business) > 0) {
    return { spam: true }
  }

  if (!inquiry.name) throw new InquiryError('Add your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inquiry.email)) throw new InquiryError('Add a valid email address.')
  if (inquiry.message.length < 10) throw new InquiryError('Tell us a bit more about what you need (a sentence or two).')

  return { spam: false, inquiry }
}

/** Sends the inquiry to the Google Apps Script web app bound to the sheet. */
export async function forwardInquiry(inquiry: Inquiry, options: { url: string, secret: string }) {
  const response = await fetch(options.url, {
    method: 'POST',
    // Apps Script reads the raw body; text/plain avoids any preflight quirks.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ secret: options.secret, inquiry }),
    redirect: 'follow',
  })
  const result = await response.json().catch(() => null) as { ok?: boolean, error?: string } | null
  if (!response.ok || !result?.ok) {
    throw new Error(`Sheet webhook failed (${response.status})${result?.error ? `: ${result.error}` : ''}`)
  }
}
