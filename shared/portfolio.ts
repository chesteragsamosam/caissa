import { demos } from './demos'
import type { IconName } from './icons'

/**
 * The project showcase.
 *
 * Honesty rules for this file, which matter more than the marketing:
 *
 * - No invented clients, testimonials, metrics or business results.
 * - `kind` is shown on every card. A `demonstration` entry is working software
 *   built around a fictional business to show a capability; it is never
 *   presented as a client engagement. An `in-house` entry is a real CAISSA
 *   build, which anyone can inspect because it is this site.
 * - Client work done under employment or NDA belongs in `profile.companies`
 *   as professional background, not here as a CAISSA project.
 *
 * Card artwork is the brand's generated board pattern, not a product
 * screenshot, so nothing implies a UI that does not exist.
 */
export type ProjectKind = 'demonstration' | 'in-house'

export type Project = {
  slug: string
  kind: ProjectKind
  /** Badge text, so the card states what it is without being read closely. */
  kindLabel: string
  name: string
  /** One line of context under the name. */
  context: string
  problem: string
  solution: string
  features: string[]
  tech: string[]
  icon: IconName
  /** Where this can actually be seen or read about. */
  href: string
  hrefLabel: string
}

/** Real CAISSA builds. */
const inHouse: Project[] = [
  {
    slug: 'caissa-website',
    kind: 'in-house',
    kindLabel: 'In-house build',
    name: 'caissaits.com',
    context: 'This website',
    problem:
      'CAISSA needed a site that loads quickly on a Philippine mobile connection, costs almost nothing to run, and can host live software demonstrations rather than screenshots of them.',
    solution:
      'A statically generated site prerendered at build time and served from a CDN, with the interactive parts split out to a separate edge API so the pages themselves stay static files.',
    features: [
      'Every page prerendered to static HTML',
      'Streaming chat API on a separate edge worker',
      'Quote form posting to a spreadsheet backend',
      'Structured data and machine-readable site summaries',
      'Deploys on every push through CI',
    ],
    tech: ['Nuxt', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'GitHub Actions'],
    icon: 'window',
    href: '/about/',
    hrefLabel: 'How we work',
  },
]

/**
 * The AI assistant demonstrations, derived from the demo definitions so the
 * showcase and the demos themselves cannot drift apart.
 */
const demonstrations: Project[] = demos.map((demo) => {
  return {
    slug: demo.slug,
    kind: 'demonstration' as const,
    kindLabel: 'Demonstration',
    name: demo.title,
    context: `${demo.brand.name} — a fictional business (${demo.audienceLabel})`,
    // demo.problem is the operational problem; audience.pain is written from
    // the buyer's side and reads oddly on a project card.
    problem: demo.problem,
    solution: demo.summary,
    features: [...demo.features],
    tech: ['Nuxt', 'TypeScript', 'Cloudflare Workers', 'OpenRouter'],
    icon: 'chat' as IconName,
    href: `/work/${demo.slug}/`,
    hrefLabel: 'Read the write-up',
  }
})

/** Showcase order: our own build first, then the capability demonstrations. */
export const projects: Project[] = [...inHouse, ...demonstrations]

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

/**
 * Shown alongside the showcase so visitors understand what they are looking at.
 * Both sentences are factual: the demos are real running software, and the
 * founder's employment history is in `profile.companies`.
 */
export const portfolioNote =
  'Everything below is working software you can open and use right now. The demonstrations are built around fictional businesses, which is what lets us publish them in full: you get to try the real thing rather than read a case study. Client systems stay private to their owners, and the production delivery history behind the practice is on the portfolio page.'
