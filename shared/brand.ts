import type { DemoSlug } from './demos/types'
import type { IconName } from './icons'

/**
 * Everything that says CAISSA. Facts about Chester live in ./profile.
 *
 * Positioning note: CAISSA is a software development and IT solutions company.
 * Custom web applications and business systems are the primary offer; AI is an
 * additional capability applied to those systems when it earns its place. Copy
 * in this file should read that way round, and so should the site.
 */
export const brand = {
  name: 'CAISSA',
  descriptor: 'Information Technology Services',
  fullName: 'CAISSA Information Technology Services',
  /** What kind of company this is, in four words. */
  positioning: 'Software Development & IT Solutions',
  meaning: 'Core Agentic Intelligent Systems & Software Automation',
  origin: 'Named for Caissa, the goddess of chess.',
  tagline: 'Building Digital Solutions for Real-World Businesses.',
  /** Supporting line, used where the main tagline has already been said. */
  altTagline: 'From Ideas to Intelligent Systems.',
  description:
    'We design and develop custom web applications, business systems and digital solutions tailored to your business needs.',
  /** One-paragraph definition, for search engines and AI assistants. */
  summary:
    'CAISSA Information Technology Services is a software development and IT solutions company based in Lipa City, Philippines, working with clients locally and internationally. We build custom web applications, business management systems, booking platforms, e-commerce sites, customer portals and APIs, and we handle the cloud infrastructure and integrations around them. We also build AI assistants and workflow automation into those systems, so they take routine questions and repetitive work off your team.',
  founderTitle: 'Founder · Software Engineer',
  /** The acronym, in order, with what each letter means in practice. */
  letters: [
    { letter: 'C', word: 'Core', note: 'The systems your business actually runs on.' },
    { letter: 'A', word: 'Agentic', note: 'Software that takes steps, not just answers.' },
    { letter: 'I', word: 'Intelligent', note: 'Grounded in your data, with sources you can check.' },
    { letter: 'S', word: 'Systems &', note: 'Cloud, networks and backups that stay standing.' },
    { letter: 'S', word: 'Software', note: 'Web apps and APIs built to be handed over.' },
    { letter: 'A', word: 'Automation', note: 'The repeat work, taken off your team.' },
  ],
  principles: [
    { icon: 'shield', title: 'Audit before build', detail: 'We look at what you have first, then recommend the shortest route to the result you want.' },
    { icon: 'clock', title: 'Checkpoints you approve', detail: 'Work is split into small steps. You can stop after any of them and keep what is built.' },
    { icon: 'bars', title: 'Full handover', detail: 'Documentation, runbooks and credentials are transferred to you. A support retainer is optional.' },
  ] satisfies ReadonlyArray<{ icon: IconName, title: string, detail: string }>,
  /**
   * Why work with us. Deliberately free of guarantees, rankings and
   * superlatives: each line is something we actually do, not a claim about
   * being the best at it.
   */
  reasons: [
    {
      icon: 'people',
      title: 'Business-focused development',
      detail: 'We start from how your operation runs and what it costs you today, then choose the technology that fits it.',
    },
    {
      icon: 'window',
      title: 'Tailored software solutions',
      detail: 'Systems shaped around the way your team already works, so people pick them up quickly.',
    },
    {
      icon: 'layers',
      title: 'Scalable architecture',
      detail: 'Structured so that adding a branch, a product line or ten times the records is a change, not a rewrite.',
    },
    {
      icon: 'code',
      title: 'Modern technology',
      detail: 'Current, well-supported frameworks and managed infrastructure, chosen to stay fast and easy to maintain.',
    },
    {
      icon: 'spark',
      title: 'Practical AI integration',
      detail: 'Assistants, automation and intelligent search built into your system, so it handles more of the routine work for you.',
    },
    {
      icon: 'cycle',
      title: 'Long-term technical support',
      detail: 'Maintenance, monitoring and changes after launch, for as long as you want us involved.',
    },
  ] satisfies ReadonlyArray<{ icon: IconName, title: string, detail: string }>,
  /**
   * How a project runs, written for a business owner rather than a developer.
   * Seven steps, each one a thing the client sees or signs off on.
   */
  process: [
    {
      step: 'Discovery & Requirements',
      detail: 'We sit down with the people who do the work and write down what the system has to handle, including the awkward cases.',
    },
    {
      step: 'Planning & Architecture',
      detail: 'You get the plan: how it will be built, what it will cost, how long it takes, and what order things arrive in.',
    },
    {
      step: 'UI/UX Design',
      detail: 'Screens and flows for review before anything is built, so changes happen while they are still cheap.',
    },
    {
      step: 'Development',
      detail: 'Built in short stages. You see working software at the end of each one and can change priorities as we go.',
    },
    {
      step: 'Testing & Quality Assurance',
      detail: 'We test the real workflows, on real devices, with your own data, and fix what we find before you see it.',
    },
    {
      step: 'Deployment',
      detail: 'Set up on your hosting, with backups, monitoring and a rollback plan in place before launch day.',
    },
    {
      step: 'Maintenance & Support',
      detail: 'Updates, fixes and new features afterwards, plus the documentation your team needs to run it themselves.',
    },
  ],
} as const

/** Which disciplines each live demo draws on, shown as pills. */
export const DEMO_DISCIPLINES: Record<DemoSlug, string[]> = {
  'ai-receptionist': ['Booking System', 'AI'],
  'clinic-desk': ['Booking System', 'AI'],
  'resort-desk': ['Booking System', 'AI'],
  'aircon-quote': ['Web App', 'AI'],
  'school-advisor': ['Web App', 'AI'],
  'shop-assistant': ['E-commerce', 'AI'],
  'cargo-tracker': ['Integration', 'AI'],
  'docs-copilot': ['Integration', 'AI'],
  'policy-copilot': ['Integration', 'AI'],
  'it-helpdesk': ['Systems', 'AI'],
  'lead-agent': ['Web App', 'AI'],
  'hr-screener': ['Automation', 'AI'],
}
