/**
 * Loads Cloudflare's Turnstile script once, on demand. The script has to come
 * from this exact URL (Cloudflare changes it without notice, so it must not be
 * bundled or proxied).
 */
export type TurnstileApi = {
  render: (container: HTMLElement, options: {
    'sitekey': string
    'callback': (token: string) => void
    'expired-callback'?: () => void
    'error-callback'?: () => void
  }) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let loading: Promise<TurnstileApi> | undefined

export function loadTurnstile(): Promise<TurnstileApi> {
  const existing = (window as unknown as { turnstile?: TurnstileApi }).turnstile
  if (existing) return Promise.resolve(existing)
  if (loading) return loading

  loading = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SRC
    script.async = true
    script.onload = () => {
      const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile
      if (api) resolve(api)
      else reject(new Error('Turnstile did not start.'))
    }
    script.onerror = () => reject(new Error('Turnstile could not be loaded.'))
    document.head.appendChild(script)
  }).catch((error) => {
    loading = undefined // let a later attempt try again
    throw error
  })
  return loading
}
