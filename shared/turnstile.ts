const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/**
 * Checks a Cloudflare Turnstile token on the server. The widget alone proves
 * nothing: a bot can post straight to the API, so the token has to be
 * validated here. Tokens are single-use and expire after five minutes.
 *
 * Fails closed: if Cloudflare cannot be reached the answer is "not verified".
 */
export async function verifyTurnstile(options: { secret: string, token: string, ip?: string }) {
  if (!options.token) return false

  const form = new FormData()
  form.set('secret', options.secret)
  form.set('response', options.token)
  if (options.ip && options.ip !== 'unknown') form.set('remoteip', options.ip)

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(5000),
    })
    const result = await response.json().catch(() => null) as { success?: boolean } | null
    return Boolean(response.ok && result?.success)
  }
  catch (error) {
    console.error('Turnstile verification failed:', error)
    return false
  }
}
