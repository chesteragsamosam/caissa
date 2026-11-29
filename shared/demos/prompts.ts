import type { ChatMessage, ChatSource } from '../chat/types'
import * as receptionist from './ai-receptionist'
import * as shop from './shop-assistant'
import * as lead from './lead-agent'
import * as docsCopilot from './docs-copilot'
import type { DemoSlug } from './types'

/** Builds the server-side system prompt for a demo. Docs copilot also runs
 * retrieval on the latest user questions and returns the sources it used. */
export function buildDemoPrompt(slug: DemoSlug, messages: ChatMessage[]): { system: string, sources?: ChatSource[] } {
  switch (slug) {
    case 'ai-receptionist':
      return { system: receptionist.buildPrompt() }
    case 'shop-assistant':
      return { system: shop.buildPrompt() }
    case 'lead-agent':
      return { system: lead.buildPrompt() }
    case 'docs-copilot': {
      const userTurns = messages.filter(m => m.role === 'user').map(m => m.content)
      const latest = userTurns.at(-1) || ''
      // Follow-ups like "and on Pro?" lean on the previous question.
      let found = docsCopilot.retrieve(latest)
      if (found.length < 2 && userTurns.length > 1) {
        found = docsCopilot.retrieve(`${latest} ${userTurns.at(-2)}`)
      }
      return {
        system: docsCopilot.buildPrompt(found),
        sources: found.map((doc, i) => ({ id: i + 1, title: `${doc.section}: ${doc.title}` })),
      }
    }
  }
}
