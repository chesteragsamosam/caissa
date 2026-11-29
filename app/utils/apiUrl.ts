/**
 * Resolves API endpoints for the current build.
 *
 * Production (static GitHub Pages): chatApiUrl is the absolute Worker URL, and
 * the other routes live on the same Worker (e.g. /inquiry).
 * Local dev: chatApiUrl is "/api/chat" and the Nuxt server routes are used.
 */
export function apiUrl(chatApiUrl: string, route: 'chat' | 'inquiry') {
  const base = String(chatApiUrl || '')
  if (/^https?:\/\//i.test(base)) {
    return route === 'chat' ? base : new URL(`/${route}`, base).href
  }
  if (!base) return ''
  return route === 'chat' ? base : `/api/${route}`
}
