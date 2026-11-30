import { completeChat, parseChatRequest } from '../../../shared/chat/complete'
import { forwardInquiry, InquiryError, parseInquiry } from '../../../shared/inquiry'

type Env = {
  OPENROUTER_API_KEY?: string
  OPENROUTER_API?: string
  SHEETS_WEBHOOK_URL?: string
  SHEETS_WEBHOOK_SECRET?: string
  SITE_URL: string
}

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
  const recent = (limit.hits.get(ip) || []).filter(stamp => now - stamp < limit.windowMs)
  if (recent.length >= limit.max) {
    limit.hits.set(ip, recent)
    return true
  }
  recent.push(now)
  limit.hits.set(ip, recent)
  return false
}

async function handleChat(request: Request, env: Env, ip: string, cors: Headers) {
  if (isRateLimited(chatLimit, ip)) {
    return json({ statusMessage: 'Too many messages. Pause a minute, then try again.' }, 429, cors)
  }

  const apiKey = env.OPENROUTER_API_KEY || env.OPENROUTER_API || ''
  if (!apiKey) {
    return json({ statusMessage: 'OpenRouter is not configured on this worker.' }, 500, cors)
  }

  let chat
  try {
    chat = parseChatRequest(await request.json())
  }
  catch (error) {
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
  if (isRateLimited(inquiryLimit, ip)) {
    return json({ statusMessage: 'Too many submissions. Try again in a few minutes, or email me directly.' }, 429, cors)
  }

  if (!env.SHEETS_WEBHOOK_URL || !env.SHEETS_WEBHOOK_SECRET) {
    return json({ statusMessage: 'The quote form is not connected yet. Email me directly instead.' }, 503, cors)
  }

  let parsed
  try {
    parsed = parseInquiry(await request.json())
  }
  catch (error) {
    const message = error instanceof InquiryError ? error.message : 'Send the form fields as JSON.'
    return json({ statusMessage: message }, 400, cors)
  }

  // Bots that fill the hidden field get a normal-looking success.
  if (parsed.spam) return json({ ok: true }, 200, cors)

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
