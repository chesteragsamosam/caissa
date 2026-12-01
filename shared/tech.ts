/**
 * The technologies we build with, and how to find a brand mark for one.
 *
 * Marks live in app/components/site/TechLogo.vue. A label with no entry in
 * TECH_LOGOS still renders, just as text, so adding a technology here never
 * breaks a card.
 */
export const stack = [
  { label: 'TypeScript', logo: 'typescript' },
  { label: 'Vue.js', logo: 'vue' },
  { label: 'Nuxt', logo: 'nuxt' },
  { label: 'Laravel', logo: 'laravel' },
  { label: 'MySQL', logo: 'mysql' },
  { label: 'Tailwind CSS', logo: 'tailwind' },
  { label: 'Cloudflare', logo: 'cloudflare' },
] as const

/** Maps a technology label used anywhere on the site to a brand mark. */
export const TECH_LOGOS: Record<string, string> = {
  'TypeScript': 'typescript',
  'JavaScript': 'typescript',
  'Vue.js': 'vue',
  'Vue': 'vue',
  'Nuxt': 'nuxt',
  'Laravel': 'laravel',
  'PHP': 'php',
  'MySQL': 'mysql',
  'Tailwind CSS': 'tailwind',
  'Cloudflare': 'cloudflare',
  'Cloudflare Workers': 'cloudflare',
  'GitHub Actions': 'githubactions',
  'OpenRouter': 'openrouter',
  'Vite': 'vite',
}

export function techLogo(label: string): string | undefined {
  return TECH_LOGOS[label]
}
