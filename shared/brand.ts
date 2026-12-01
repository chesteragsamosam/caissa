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
  meaning: 'Chester Agsamosam Intelligent Software System & Automation',
  origin: 'Named for Caissa, the goddess of chess.',
  tagline: 'Building Digital Solutions for Real-World Businesses.',
  /** Supporting line, used where the main tagline has already been said. */
  altTagline: 'From Ideas to Intelligent Systems.',
  description:
    'We design and develop custom web applications, business systems and digital solutions tailored to your business needs.',
  /** One-paragraph definition, for search engines and AI assistants. */
  summary:
    'CAISSA Information Technology Services is a software development and IT solutions company based in Lipa City, Philippines, working with clients locally and internationally. We build custom web applications, business management systems, booking platforms, e-commerce sites, customer portals and APIs, and we handle the cloud infrastructure and integrations around them. AI features are offered as an enhancement to those systems where they provide clear business value.',
  founderTitle: 'Founder · Software Engineer',
  letters: [
    { letter: 'C', word: 'Chester' },
    { letter: 'A', word: 'Agsamosam' },
    { letter: 'I', word: 'Intelligent' },
    { letter: 'S', word: 'Software' },
    { letter: 'S', word: 'System &' },
    { letter: 'A', word: 'Automation' },
  ],
  principles: [
    { icon: 'shield', title: 'Audit before build', detail: 'We look at what you have first. If you do not need something new, we say so.' },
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
      detail: 'We start from how your operation runs and what it costs you today, not from a technology we want to use.',
    },
    {
      icon: 'window',
      title: 'Tailored software solutions',
      detail: 'Systems built to your process, rather than your process rebuilt around an off-the-shelf tool.',
    },
    {
      icon: 'layers',
      title: 'Scalable architecture',
      detail: 'Structured so that adding a branch, a product line or ten times the records is a change, not a rewrite.',
    },
    {
      icon: 'code',
      title: 'Modern technology',
      detail: 'Current, well-supported frameworks and managed infrastructure, chosen for maintainability over novelty.',
    },
    {
      icon: 'spark',
      title: 'Practical AI integration',
      detail: 'AI added where it removes real work, and left out where a simpler feature would do the job better.',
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
  'ai-receptionist': ['Web App', 'AI'],
  'shop-assistant': ['E-commerce', 'AI'],
  'lead-agent': ['Web App', 'AI'],
  'docs-copilot': ['Integration', 'AI'],
}
