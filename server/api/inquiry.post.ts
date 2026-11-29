import { forwardInquiry, InquiryError, parseInquiry } from '../../shared/inquiry'

// Local-dev mirror of the Cloudflare Worker's /inquiry route. Without a
// webhook configured, it logs the inquiry so the form can be tested offline.
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const url = String(config.sheetsWebhookUrl || '')
  const secret = String(config.sheetsWebhookSecret || '')

  let parsed
  try {
    parsed = parseInquiry(await readBody(event))
  }
  catch (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error instanceof InquiryError ? error.message : 'Send the form fields as JSON.',
    })
  }

  if (parsed.spam) return { ok: true }

  if (!url || !secret) {
    console.info('[inquiry] SHEETS_WEBHOOK_URL not set; logging instead:', parsed.inquiry)
    return { ok: true }
  }

  try {
    await forwardInquiry(parsed.inquiry, { url, secret })
    return { ok: true }
  }
  catch (error) {
    console.error(error)
    throw createError({
      statusCode: 502,
      statusMessage: 'Your message could not be saved. Email me directly instead.',
    })
  }
})
