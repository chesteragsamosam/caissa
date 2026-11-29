import { completeChat, parseChatRequest } from '../../shared/chat/complete'

// Local-dev mirror of the Cloudflare Worker's chat route.
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const apiKey = String(config.openRouterApiKey || '')

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'OpenRouter is not configured on this server.',
    })
  }

  let chat
  try {
    chat = parseChatRequest(await readBody(event))
  }
  catch (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error instanceof Error ? error.message : 'Invalid chat request.',
    })
  }

  try {
    return await completeChat({
      apiKey,
      siteUrl: String(config.public.siteUrl),
      ...chat,
    })
  }
  catch (error) {
    console.error(error)
    throw createError({
      statusCode: 502,
      statusMessage: 'The assistant could not reply right now. Try again in a moment.',
    })
  }
})
