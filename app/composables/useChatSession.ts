import type { ChatResult, ChatSource } from '#shared/chat/types'
import type { DemoSlug } from '#shared/demos/types'
import { apiUrl } from '~/utils/apiUrl'
import { splitDemoBlocks, type DemoBlocks } from '~/utils/demoBlocks'

export type UiMessage = {
  role: 'user' | 'assistant'
  /** Text shown to the visitor (structured blocks removed). */
  content: string
  /** Full reply as the model sent it, replayed as history. */
  raw?: string
  blocks?: DemoBlocks
  sources?: ChatSource[]
}

function readError(status: number, body: unknown) {
  if (body && typeof body === 'object') {
    const message = (body as { statusMessage?: unknown, message?: unknown }).statusMessage
      ?? (body as { message?: unknown }).message
    if (typeof message === 'string' && message) return message
  }
  if (status === 429) return 'Too many messages. Pause a minute, then try again.'
  return 'The assistant could not reply right now. Try again in a moment.'
}

/**
 * One chat conversation: the AI twin (no demo) or a demo persona. The system
 * prompt is always chosen on the server from `demo`; the browser only sends
 * user and assistant turns.
 */
export function useChatSession(options: { demo?: DemoSlug, intro: string }) {
  const config = useRuntimeConfig()
  const endpoint = computed(() => apiUrl(String(config.public.chatApiUrl || ''), 'chat'))

  const messages = ref<UiMessage[]>([{ role: 'assistant', content: options.intro }])
  const draft = ref('')
  const pending = ref(false)
  const typing = ref(false)
  const error = ref('')

  const ready = computed(() => Boolean(endpoint.value))
  const canSend = computed(() => Boolean(draft.value.trim()) && !pending.value && ready.value)
  const started = computed(() => messages.value.length > 1)

  const reducedMotion = import.meta.client
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : true

  async function typeOut(index: number, text: string) {
    const target = messages.value[index]
    if (!target) return
    if (reducedMotion) {
      target.content = text
      return
    }
    typing.value = true
    const words = text.split(/(\s+)/)
    let out = ''
    for (const word of words) {
      out += word
      target.content = out
      await new Promise(resolve => setTimeout(resolve, /\S/.test(word) ? 22 : 0))
    }
    typing.value = false
  }

  async function send(text?: string) {
    const content = (text ?? draft.value).trim()
    if (!content || pending.value) return

    if (!ready.value) {
      error.value = 'The chat is not connected on this build. Set NUXT_PUBLIC_CHAT_API_URL to the Worker URL.'
      return
    }

    messages.value.push({ role: 'user', content })
    draft.value = ''
    error.value = ''
    pending.value = true

    const history = messages.value
      .slice(1) // the greeting is UI copy, not part of the conversation
      .map(m => ({ role: m.role, content: m.raw ?? m.content }))
      .filter(m => m.content.trim())

    try {
      const res = await fetch(endpoint.value, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, demo: options.demo }),
      })
      const body = await res.json().catch(() => null) as ChatResult | null
      if (!res.ok || !body || typeof body.reply !== 'string') {
        throw new Error(readError(res.status, body))
      }

      const { text: visible, blocks } = splitDemoBlocks(body.reply)
      messages.value.push({ role: 'assistant', content: '', raw: body.reply, sources: body.sources })
      const index = messages.value.length - 1
      pending.value = false
      await typeOut(index, visible || 'Done.')
      const message = messages.value[index]
      if (message) message.blocks = blocks
    }
    catch (err) {
      error.value = err instanceof Error ? err.message : 'The assistant could not reply right now. Try again in a moment.'
      // Put the unanswered message back in the box so it can be resent.
      const last = messages.value.at(-1)
      if (last?.role === 'user' && last.content === content) {
        messages.value.pop()
        if (!draft.value) draft.value = content
      }
    }
    finally {
      pending.value = false
    }
  }

  function reset() {
    messages.value = [{ role: 'assistant', content: options.intro }]
    draft.value = ''
    error.value = ''
  }

  return { messages, draft, pending, typing, error, ready, canSend, started, send, reset }
}
