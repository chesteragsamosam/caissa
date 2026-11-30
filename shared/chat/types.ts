export type ChatRole = 'user' | 'assistant' | 'system'

export type ChatMessage = {
  role: ChatRole
  content: string
}

/** Roles a browser is allowed to send. The system prompt is always built on
 * the server, so a client can never swap in its own instructions. */
export type ClientChatRole = 'user' | 'assistant'

export type ChatSource = {
  id: number
  title: string
}

export type ChatResult = {
  reply: string
  sources?: ChatSource[]
}

// completeChat tries these in order, so one retired or failing free model
// does not take the chat down.
export const CHAT_MODELS = [
  'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
  'google/gemma-4-26b-a4b-it:free',
  'google/gemma-4-31b-it:free',
  'nvidia/nemotron-3.5-lightning:free',
  'baidu/ernie-5.5-flash-preview:free',
  'recursive/flint-v1.0:free',
  'particle-ai/particle-1:free',
]
export const MAX_CHAT_MESSAGES = 20
export const MAX_MESSAGE_LENGTH = 4000
