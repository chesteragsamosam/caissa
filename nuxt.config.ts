import tailwindcss from '@tailwindcss/vite'

const baseURL = process.env.NUXT_APP_BASE_URL || '/'
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://caissaits.com'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts', '@vueuse/nuxt'],
  css: ['~/assets/css/main.css', '~/assets/css/demo-themes.css'],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        'katex/dist/contrib/mhchem': 'katex/dist/contrib/mhchem.js',
      },
    },
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en', dir: 'ltr' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0B1F44' },
        { name: 'color-scheme', content: 'light' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'author', content: 'Chester Agsamosam' },
        { name: 'creator', content: 'Chester Agsamosam' },
        { name: 'application-name', content: 'CAISSA' },
        { name: 'publisher', content: 'CAISSA Information Technology Services' },
      ],
      script: [
        {
          // Marks the document as scripted before first paint, which is what
          // lets the page loader exist at all: with scripts off nothing would
          // ever take it down, so it stays hidden. See SitePageLoader.
          innerHTML: 'document.documentElement.classList.add("js")',
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${baseURL}favicon-16.png` },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${baseURL}favicon-32.png` },
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
        { rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico` },
        { rel: 'apple-touch-icon', sizes: '180x180', href: `${baseURL}apple-touch-icon.png` },
        { rel: 'manifest', href: `${baseURL}site.webmanifest` },
      ],
    },
  },
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal'],
    },
    families: [
      { name: 'Outfit', provider: 'google', weights: [400, 500, 600, 700, 800] },
      // Demo brand faces (fictional businesses), see app/assets/css/demo-themes.css
      { name: 'Instrument Sans', provider: 'google', weights: [400, 500, 600] },
      { name: 'Caprasimo', provider: 'google', weights: [400] },
      { name: 'Barlow Condensed', provider: 'google', weights: [600, 700] },
      { name: 'Barlow', provider: 'google', weights: [400, 500, 600] },
      { name: 'Cormorant Garamond', provider: 'google', weights: [500, 600, 700] },
      { name: 'Geist', provider: 'google', weights: [400, 500, 600] },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500] },
    ],
  },
  nitro: {
    // The Nuxt app is a static GitHub Pages site. The chat API is deployed
    // separately as the Cloudflare Worker under workers/digital-twin.
    preset: 'github-pages',
    prerender: {
      crawlLinks: true,
      // Listed explicitly so a route is still generated if nothing links to it.
      routes: [
        '/',
        '/about',
        '/cover-letter',
        '/services',
        '/services/web-software-development',
        '/services/ai-solutions',
        '/services/it-infrastructure',
        '/services/technology-consulting',
        '/solutions',
        '/portfolio',
      ],
    },
  },
  runtimeConfig: {
    openRouterApiKey: process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API || '',
    // Local-dev only: the deployed site sends inquiries through the Worker.
    sheetsWebhookUrl: process.env.SHEETS_WEBHOOK_URL || '',
    sheetsWebhookSecret: process.env.SHEETS_WEBHOOK_SECRET || '',
    public: {
      siteUrl,
      // A production static build has no same-origin /api/chat endpoint.
      // GitHub Actions injects the Worker URL at build time.
      chatApiUrl: process.env.NUXT_PUBLIC_CHAT_API_URL || '/api/chat',
      // Public by design. Leave unset to build without the Turnstile check.
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || '',
    },
  },
})
