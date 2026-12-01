import type { ChatMessage, ChatSource } from '../chat/types'
import * as receptionist from './ai-receptionist'
import * as clinic from './clinic-desk'
import * as resort from './resort-desk'
import * as aircon from './aircon-quote'
import * as school from './school-advisor'
import * as shop from './shop-assistant'
import * as cargo from './cargo-tracker'
import * as docsCopilot from './docs-copilot'
import * as policy from './policy-copilot'
import * as helpdesk from './it-helpdesk'
import * as lead from './lead-agent'
import * as hr from './hr-screener'
import type { DocChunk } from './retrieval'
import type { DemoSlug } from './types'

/** The demos that search a document set before answering, and then show the
 * clauses they used. Both build their prompt from the retrieved chunks. */
const RAG_DEMOS = {
  'docs-copilot': { retrieve: docsCopilot.retrieve, buildPrompt: docsCopilot.buildPrompt },
  'policy-copilot': { retrieve: policy.retrieve, buildPrompt: policy.buildPrompt },
} as const

/** The demos whose system prompt is fixed: no retrieval step. */
const PLAIN_DEMOS: Record<Exclude<DemoSlug, keyof typeof RAG_DEMOS>, () => string> = {
  'ai-receptionist': receptionist.buildPrompt,
  'clinic-desk': clinic.buildPrompt,
  'resort-desk': resort.buildPrompt,
  'aircon-quote': aircon.buildPrompt,
  'school-advisor': school.buildPrompt,
  'shop-assistant': shop.buildPrompt,
  'cargo-tracker': cargo.buildPrompt,
  'it-helpdesk': helpdesk.buildPrompt,
  'lead-agent': lead.buildPrompt,
  'hr-screener': hr.buildPrompt,
}

function isRagSlug(slug: DemoSlug): slug is keyof typeof RAG_DEMOS {
  return slug in RAG_DEMOS
}

/** Builds the server-side system prompt for a demo. The retrieval demos also
 * search their documents with the latest user questions and return the
 * sources they used. */
export function buildDemoPrompt(slug: DemoSlug, messages: ChatMessage[]): { system: string, sources?: ChatSource[] } {
  if (!isRagSlug(slug)) return { system: PLAIN_DEMOS[slug]() }

  const { retrieve, buildPrompt } = RAG_DEMOS[slug]
  const userTurns = messages.filter(m => m.role === 'user').map(m => m.content)
  const latest = userTurns.at(-1) || ''
  // Follow-ups like "and on Pro?" lean on the previous question.
  let found: DocChunk[] = retrieve(latest)
  if (found.length < 2 && userTurns.length > 1) {
    found = retrieve(`${latest} ${userTurns.at(-2)}`)
  }
  return {
    system: buildPrompt(found),
    sources: found.map((doc, i) => ({ id: i + 1, title: `${doc.section}: ${doc.title}` })),
  }
}
