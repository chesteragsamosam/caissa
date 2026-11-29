export const DEMO_SLUGS = ['ai-receptionist', 'shop-assistant', 'lead-agent', 'docs-copilot'] as const

export type DemoSlug = typeof DEMO_SLUGS[number]

export type AudienceId = 'local' | 'ecommerce' | 'saas' | 'agency'

export type PreviewLine = { role: 'user' | 'assistant', content: string }

/** Languages the demo assistants answer in. 'fil' is Filipino (Tagalog/Taglish). */
export type DemoLang = 'en' | 'fil'

/** Visual identity of the fictional brand: see app/assets/css/demo-themes.css. */
export type DemoTheme = 'kawali' | 'trail' | 'harbor' | 'ledger'

export type Starter = { label: string, prompt: string, lang?: DemoLang }

export type DemoMeta = {
  slug: DemoSlug
  /** What the demo is, in the visitor's words. */
  title: string
  /** Short name for tabs and selects. */
  shortTitle: string
  audience: AudienceId
  audienceLabel: string
  theme: DemoTheme
  /** Fictional business the demo is dressed as. */
  brand: {
    name: string
    tagline: string
    /** Brand colors used only inside the demo frame. */
    primary: string
    primaryInk: string
    tint: string
  }
  summary: string
  /** What this replaces for a real business. */
  problem: string
  features: string[]
  /** How it would be adapted for a client. */
  forYou: string[]
  intro: string
  starters: Starter[]
  /** Scripted conversations shown in the home page hero. No API call. */
  preview: PreviewLine[]
  /** The same kind of exchange in Filipino/Taglish. */
  previewFil: PreviewLine[]
  placeholder: string
}

export function isDemoSlug(value: unknown): value is DemoSlug {
  return typeof value === 'string' && (DEMO_SLUGS as readonly string[]).includes(value)
}
