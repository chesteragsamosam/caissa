import { completeChat, parseChatRequest } from '../../../shared/chat/complete'
import { forwardInquiry, InquiryError, parseInquiry, TURNSTILE_FIELD } from '../../../shared/inquiry'
import { verifyTurnstile } from '../../../shared/turnstile'

/** Cloudflare's Rate Limiting binding; see [[ratelimits]] in wrangler.toml. */
type RateLimiter = { limit: (options: { key: string }) => Promise<{ success: boolean }> }

type Env = {
  OPENROUTER_API_KEY?: string
  OPENROUTER_API?: string
  SHEETS_WEBHOOK_URL?: string
  SHEETS_WEBHOOK_SECRET?: string
  /** When set, the quote form must carry a valid Turnstile token. */
  TURNSTILE_SECRET_KEY?: string
  CHAT_LIMITER?: RateLimiter
  INQUIRY_LIMITER?: RateLimiter
  SITE_URL: string
}

// Generous for a real conversation (20 messages of 4,000 characters), small
// enough that nobody can make the Worker buffer megabytes.
const MAX_CHAT_BODY = 128 * 1024
const MAX_INQUIRY_BODY = 16 * 1024

const ALLOWED_ORIGINS = new Set([
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://caissaits.com',
  'https://www.caissaits.com',
  // Transitional: the old GitHub Pages host, until caissaits.com has fully
  // replaced it in search results and inbound links.
  'https://chesteragsamosam.github.io',
  'https://caissa.chesteragsamosam.workers.dev',
  'https://caissa.vercel.app',
])

// Vercel branch and preview URLs: <project>-<hash or git-branch>-<team>.vercel.app
const VERCEL_PREVIEW_ORIGIN = /^https:\/\/caissa-[a-z0-9-]+-chesteragsamosam\.vercel\.app$/

// Cloudflare previews of the site: <version or branch>-caissa.<account>.workers.dev
const CLOUDFLARE_PREVIEW_ORIGIN = /^https:\/\/[a-z0-9-]+-caissa\.chesteragsamosam\.workers\.dev$/

function isAllowedOrigin(origin: string) {
  return ALLOWED_ORIGINS.has(origin)
    || VERCEL_PREVIEW_ORIGIN.test(origin)
    || CLOUDFLARE_PREVIEW_ORIGIN.test(origin)
}

type Limit = { windowMs: number, max: number, hits: Map<string, number[]> }

const chatLimit: Limit = { windowMs: 60_000, max: 10, hits: new Map() }
const inquiryLimit: Limit = { windowMs: 10 * 60_000, max: 5, hits: new Map() }

function corsHeaders(origin: string) {
  const headers = new Headers({
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  })
  if (isAllowedOrigin(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
  }
  return headers
}

function json(body: unknown, status: number, cors: Headers) {
  const headers = new Headers(cors)
  headers.set('Content-Type', 'application/json')
  return new Response(JSON.stringify(body), { status, headers })
}

function isRateLimited(limit: Limit, ip: string) {
  const now = Date.now()

  // Forget visitors who have gone quiet, or the map only ever grows.
  if (limit.hits.size > 500) {
    for (const [key, stamps] of limit.hits) {
      if (!stamps.some(stamp => now - stamp < limit.windowMs)) limit.hits.delete(key)
    }
  }

  const recent = (limit.hits.get(ip) || []).filter(stamp => now - stamp < limit.windowMs)
  if (recent.length >= limit.max) {
    limit.hits.set(ip, recent)
    return true
  }
  recent.push(now)
  limit.hits.set(ip, recent)
  return false
}

/**
 * The in-memory counter only sees one Worker instance, and resets whenever
 * Cloudflare starts a new one, so a bot spread over instances slips past it.
 * The Rate Limiting binding shares its counters across a whole location, so it
 * is the real limit when configured; the local counter stays as a backstop.
 */
async function tooManyRequests(binding: RateLimiter | undefined, limit: Limit, ip: string) {
  if (isRateLimited(limit, ip)) return true
  if (!binding) return false
  try {
    return !(await binding.limit({ key: ip })).success
  }
  catch (error) {
    // A broken limiter should not take the site down with it.
    console.error('Rate limiter failed:', error)
    return false
  }
}

class BodyTooLarge extends Error {}

/** Reads a JSON body, refusing anything over `max` bytes without buffering it all. */
async function readJson(request: Request, max: number): Promise<unknown> {
  const declared = Number(request.headers.get('Content-Length'))
  if (Number.isFinite(declared) && declared > max) throw new BodyTooLarge()

  const reader = request.body?.getReader()
  if (!reader) throw new SyntaxError('Empty body.')

  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > max) {
      await reader.cancel()
      throw new BodyTooLarge()
    }
    chunks.push(value)
  }

  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return JSON.parse(new TextDecoder().decode(bytes))
}

async function handleChat(request: Request, env: Env, ip: string, cors: Headers) {
  if (await tooManyRequests(env.CHAT_LIMITER, chatLimit, ip)) {
    return json({ statusMessage: 'Too many messages. Pause a minute, then try again.' }, 429, cors)
  }

  const apiKey = env.OPENROUTER_API_KEY || env.OPENROUTER_API || ''
  if (!apiKey) {
    return json({ statusMessage: 'OpenRouter is not configured on this worker.' }, 500, cors)
  }

  let chat
  try {
    chat = parseChatRequest(await readJson(request, MAX_CHAT_BODY))
  }
  catch (error) {
    if (error instanceof BodyTooLarge) return json({ statusMessage: 'That message is too large.' }, 413, cors)
    return json({ statusMessage: error instanceof Error ? error.message : 'Invalid chat request.' }, 400, cors)
  }

  try {
    const result = await completeChat({ apiKey, siteUrl: env.SITE_URL, ...chat })
    return json(result, 200, cors)
  }
  catch (error) {
    console.error('OpenRouter request failed:', error)
    return json({ statusMessage: 'The assistant could not reply right now. Try again in a moment.' }, 502, cors)
  }
}

async function handleInquiry(request: Request, env: Env, ip: string, cors: Headers) {
  if (await tooManyRequests(env.INQUIRY_LIMITER, inquiryLimit, ip)) {
    return json({ statusMessage: 'Too many submissions. Try again in a few minutes, or email me directly.' }, 429, cors)
  }

  if (!env.SHEETS_WEBHOOK_URL || !env.SHEETS_WEBHOOK_SECRET) {
    return json({ statusMessage: 'The quote form is not connected yet. Email me directly instead.' }, 503, cors)
  }

  let body: unknown
  let parsed
  try {
    body = await readJson(request, MAX_INQUIRY_BODY)
    parsed = parseInquiry(body)
  }
  catch (error) {
    if (error instanceof BodyTooLarge) return json({ statusMessage: 'That message is too large.' }, 413, cors)
    const message = error instanceof InquiryError ? error.message : 'Send the form fields as JSON.'
    return json({ statusMessage: message }, 400, cors)
  }

  // Bots that fill the hidden field, or send the form faster than a person
  // could, or stuff it with links, get a normal-looking success.
  if (parsed.spam) return json({ ok: true }, 200, cors)

  // The check that stops scripts posting straight to this URL. Only enforced
  // once the secret is set, so the form keeps working until Turnstile is.
  if (env.TURNSTILE_SECRET_KEY) {
    const token = (body as Record<string, unknown>)[TURNSTILE_FIELD]
    const human = await verifyTurnstile({
      secret: env.TURNSTILE_SECRET_KEY,
      token: typeof token === 'string' ? token : '',
      ip,
    })
    if (!human) {
      return json({ statusMessage: 'The security check did not pass. Reload the page and try again, or email me directly.' }, 403, cors)
    }
  }

  try {
    await forwardInquiry(parsed.inquiry, { url: env.SHEETS_WEBHOOK_URL, secret: env.SHEETS_WEBHOOK_SECRET })
    return json({ ok: true }, 200, cors)
  }
  catch (error) {
    console.error('Inquiry forward failed:', error)
    return json({ statusMessage: 'Your message could not be saved. Email me directly instead.' }, 502, cors)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin') || ''
    const cors = corsHeaders(origin)
    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/'

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }

    if (request.method !== 'POST') {
      return json({ statusMessage: 'Method not allowed.' }, 405, cors)
    }

    if (!isAllowedOrigin(origin)) {
      return json({ statusMessage: 'Origin not allowed.' }, 403, cors)
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'

    // "/" stays as the chat route so the existing NUXT_PUBLIC_CHAT_API_URL keeps working.
    if (path === '/' || path === '/chat') return handleChat(request, env, ip, cors)
    if (path === '/inquiry') return handleInquiry(request, env, ip, cors)

    return json({ statusMessage: 'Not found.' }, 404, cors)
  },
}
