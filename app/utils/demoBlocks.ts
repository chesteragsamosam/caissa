export type Booking = {
  name: string
  partySize: number | string
  date: string
  time: string
  notes?: string
}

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
}

export type DemoBlocks = {
  booking?: Booking
  products?: string[]
  lead?: Lead
}

const FENCE = /```[ \t]*(booking|products|lead)[ \t]*\r?\n?([\s\S]*?)```/gi
// A block the model opened but never closed (cut-off reply).
const OPEN_FENCE = /```[ \t]*(booking|products|lead)[\s\S]*$/i

function tryJson(text: string): unknown {
  try {
    return JSON.parse(text.trim())
  }
  catch {
    return undefined
  }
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
    if (key === 'booking' && value && typeof value === 'object' && !Array.isArray(value)) {
      const booking = value as Booking
      if (booking.name && booking.date && booking.time) blocks.booking = booking
    }
    else if (key === 'products' && Array.isArray(value)) {
      blocks.products = value.filter((sku): sku is string => typeof sku === 'string').slice(0, 3)
    }
    else if (key === 'lead' && value && typeof value === 'object' && !Array.isArray(value)) {
      blocks.lead = value as Lead
    }
    return ''
  })

  text = text.replace(OPEN_FENCE, '').trim()
  return { text, blocks }
}

export function hasBlocks(blocks?: DemoBlocks) {
  return Boolean(blocks && (blocks.booking || blocks.products?.length || blocks.lead))
}

/** Citation numbers like [1] or [2][3] used in a docs-copilot reply. */
export function citedIds(text: string): Set<number> {
  const ids = new Set<number>()
  for (const match of text.matchAll(/\[(\d{1,2})\]/g)) ids.add(Number(match[1]))
  return ids
}
