export type Booking = {
  name: string
  /** What was booked: a service, a room, an interview. Restaurants omit it. */
  service?: string
  partySize?: number | string
  date: string
  time: string
  notes?: string
}

/** A labelled row a demo can add to a lead summary, so the same card works
 * for a property enquiry, a course inquiry, and a job application. */
export type LeadField = { label: string, value: string }

export type Lead = {
  name?: string
  contact?: string
  goal?: string
  property?: string
  budget?: string
  timeline?: string
  financing?: string
  match?: string | null
  score?: number
  summary?: string
  fields?: LeadField[]
}

export type Quote = {
  service?: string
  items?: { label: string, amount: string }[]
  total?: string
  note?: string
}

export type Ticket = {
  id?: string
  category?: string
  priority?: string
  summary?: string
  nextStep?: string
  eta?: string
}

export type StatusStep = { label: string, at?: string, done?: boolean }

export type Status = {
  reference?: string
  state?: string
  steps?: StatusStep[]
  note?: string
}

export type DemoBlocks = {
  booking?: Booking
  products?: string[]
  lead?: Lead
  quote?: Quote
  ticket?: Ticket
  status?: Status
}

const KINDS = 'booking|products|lead|quote|ticket|status'
const FENCE = new RegExp(`\`\`\`[ \\t]*(${KINDS})[ \\t]*\\r?\\n?([\\s\\S]*?)\`\`\``, 'gi')
// A block the model opened but never closed (cut-off reply).
const OPEN_FENCE = new RegExp(`\`\`\`[ \\t]*(${KINDS})[\\s\\S]*$`, 'i')

function tryJson(text: string): unknown {
  try {
    return JSON.parse(text.trim())
  }
  catch {
    return undefined
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Pulls the structured blocks a demo assistant appends (```booking {...}```
 * and so on) out of its reply. The prose is returned without them, so a
 * malformed block never shows raw JSON to the visitor.
 */
export function splitDemoBlocks(reply: string): { text: string, blocks: DemoBlocks } {
  const blocks: DemoBlocks = {}

  let text = reply.replace(FENCE, (_match, kind: string, body: string) => {
    const value = tryJson(body)
    const key = kind.toLowerCase()
    if (key === 'products') {
      if (Array.isArray(value)) {
        blocks.products = value.filter((sku): sku is string => typeof sku === 'string').slice(0, 3)
      }
      return ''
    }
    if (!isRecord(value)) return ''
    if (key === 'booking') {
      const booking = value as Booking
      if (booking.name && booking.date && booking.time) blocks.booking = booking
    }
    else if (key === 'lead') {
      blocks.lead = value as Lead
    }
    else if (key === 'quote') {
      const quote = value as Quote
      if (quote.total || quote.items?.length) blocks.quote = quote
    }
    else if (key === 'ticket') {
      const ticket = value as Ticket
      if (ticket.summary || ticket.id) blocks.ticket = ticket
    }
    else if (key === 'status') {
      const status = value as Status
      if (status.steps?.length || status.state) blocks.status = status
    }
    return ''
  })

  text = text.replace(OPEN_FENCE, '').trim()
  return { text, blocks }
}

export function hasBlocks(blocks?: DemoBlocks) {
  if (!blocks) return false
  return Boolean(blocks.booking || blocks.products?.length || blocks.lead
    || blocks.quote || blocks.ticket || blocks.status)
}

/** Citation numbers like [1] or [2][3] used in a retrieval demo's reply. */
export function citedIds(text: string): Set<number> {
  const ids = new Set<number>()
  for (const match of text.matchAll(/\[(\d{1,2})\]/g)) ids.add(Number(match[1]))
  return ids
}
