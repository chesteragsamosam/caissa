import { buildSystemPrompt } from './system-prompt'
import { buildDemoPrompt } from '../demos/prompts'
import { isDemoSlug, type DemoSlug } from '../demos/types'
import {
  CHAT_MODELS,
  MAX_CHAT_MESSAGES,
  MAX_MESSAGE_LENGTH,
  type ChatMessage,
  type ChatResult,
} from './types'

export type ChatRequest = {
  messages: ChatMessage[]
  demo?: DemoSlug
}

/**
 * Validates a browser chat request.
 *
 * Only `user` and `assistant` turns are accepted. Any `system` message from
 * the client is dropped: the system prompt is always built here on the
 * server, so the endpoint cannot be used as an open LLM proxy with custom
 * instructions.
 */
export function parseChatRequest(input: unknown): ChatRequest {
  if (!input || typeof input !== 'object' || !('messages' in input)) {
    throw new Error('Request must include a messages array.')
  }

  const { messages: raw, demo } = input as { messages: unknown, demo?: unknown }

  if (demo !== undefined && demo !== null && demo !== '' && !isDemoSlug(demo)) {
    throw new Error('Unknown demo.')
  }

  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error('Request must include at least one message.')
  }

  const messages: ChatMessage[] = []

  for (const item of raw.slice(-MAX_CHAT_MESSAGES)) {
    if (!item || typeof item !== 'object') continue

    const role = (item as { role?: unknown }).role
    const content = (item as { content?: unknown }).content

    if (role !== 'user' && role !== 'assistant') continue
    if (typeof content !== 'string') continue

    let trimmed = content.trim()
    if (!trimmed) continue

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      if (role === 'user') {
        throw new Error(`Each message must be at most ${MAX_MESSAGE_LENGTH} characters.`)
      }
      // Long earlier replies are trimmed rather than failing the request.
      trimmed = trimmed.slice(0, MAX_MESSAGE_LENGTH)
    }

    messages.push({ role, content: trimmed })
  }

  if (!messages.some(message => message.role === 'user')) {
    throw new Error('Request must include at least one user message.')
  }

  return { messages, demo: isDemoSlug(demo) ? demo : undefined }
}

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

type OpenRouterPayload = {
  error?: {
    message?: string
    metadata?: {
      raw?: unknown
      provider_name?: string
    }
  }
  choices?: Array<{
    message?: {
      content?: string
    }
  }>
} | null

/** OpenRouter's top-level message is often just "Provider returned error";
 * the useful part is in error.metadata.raw. */
function describeOpenRouterError(model: string, status: number, payload: OpenRouterPayload): string {
  const error = payload?.error
  const raw = error?.metadata?.raw
  const rawText = typeof raw === 'string' ? raw : raw ? JSON.stringify(raw) : ''
  const provider = error?.metadata?.provider_name
  return [
    `${model} (${status}${provider ? `, ${provider}` : ''})`,
    error?.message || 'OpenRouter request failed.',
    rawText.slice(0, 300),
  ].filter(Boolean).join(': ')
}

async function completeWithModel(options: {
  apiKey: string
  siteUrl: string
  messages: ChatMessage[]
  model: string
}): Promise<string> {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${options.apiKey}`,
      'Content-Type': 'application/json',
      'Referer': options.siteUrl,
      'X-Title': 'Chester Agsamosam',
    },
    body: JSON.stringify({
      model: options.model,
      messages: options.messages,
    }),
  })
  const payload = await response.json().catch(() => null) as OpenRouterPayload

  if (!response.ok || payload?.error) {
    throw new Error(describeOpenRouterError(options.model, response.status, payload))
  }

  const reply = payload?.choices?.[0]?.message?.content?.trim()
  if (!reply) {
    throw new Error(`${options.model}: the model returned an empty reply.`)
  }
  return reply
}

/** Picks the server-side system prompt (the twin, or a demo persona), then
 * tries each model in CHAT_MODELS in order, so one retired or failing free
 * model does not take the chat down. */
export async function completeChat(options: {
  apiKey: string
  siteUrl: string
} & ChatRequest): Promise<ChatResult> {
  const { system, sources } = options.demo
    ? buildDemoPrompt(options.demo, options.messages)
    : { system: buildSystemPrompt(), sources: undefined }

  const messages: ChatMessage[] = [{ role: 'system', content: system }, ...options.messages]

  const failures: string[] = []
  for (const model of CHAT_MODELS) {
    try {
      const reply = await completeWithModel({ apiKey: options.apiKey, siteUrl: options.siteUrl, messages, model })
      return sources ? { reply, sources } : { reply }
    }
    catch (error) {
      const detail = error instanceof Error ? error.message : String(error)
      console.error('OpenRouter model failed:', detail)
      failures.push(detail)
    }
  }
  throw new Error(`All chat models failed. ${failures.join(' | ')}`)
}
