import type { DemoSlug } from './demos/types'

/** Everything that says CAISSA. Facts about Chester live in ./profile. */
export const brand = {
  name: 'CAISSA',
  descriptor: 'Information Technology Services',
  fullName: 'CAISSA Information Technology Services',
  meaning: 'Chester Agsamosam Intelligent Software System & Automation',
  origin: 'Named for Caissa, the goddess of chess.',
  tagline: 'Systems that think three moves ahead.',
  description:
    'We build the software, AI and automation that take manual work off your team.',
  /** One-paragraph definition, for search engines and AI assistants. */
  summary:
    'CAISSA Information Technology Services builds software, cloud systems, AI assistants and automation for businesses. Based in Lipa City, Philippines, and working with clients worldwide.',
  founderTitle: 'Founder · AI Agentic Engineer',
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
    { icon: 'clock', title: 'Two-week checkpoints', detail: 'Work is split into small steps. You can stop after any of them and keep what is built.' },
    { icon: 'bars', title: 'Full handover', detail: 'Documentation, runbooks and credentials are transferred to you. A support retainer is optional.' },
  ],
  capabilities: [
    { group: 'Software', items: ['Websites and web applications', 'APIs and integrations', 'Legacy migration', 'Mobile / offline-first'] },
    { group: 'Systems', items: ['Cloud architecture', 'Network design', 'Backup and recovery', 'Monitoring and alerting'] },
    { group: 'AI & Automation', items: ['Chat assistants and copilots', 'Document extraction', 'Workflow automation', 'Reporting pipelines'] },
  ],
} as const

/** Which disciplines each live demo draws on, shown as pills. */
export const DEMO_DISCIPLINES: Record<DemoSlug, string[]> = {
  'ai-receptionist': ['AI', 'Automation'],
  'clinic-desk': ['AI', 'Automation'],
  'resort-desk': ['AI', 'Software'],
  'aircon-quote': ['AI', 'Automation'],
  'school-advisor': ['AI', 'Automation'],
  'shop-assistant': ['AI', 'Software'],
  'cargo-tracker': ['AI', 'Systems'],
  'docs-copilot': ['AI', 'Software'],
  'policy-copilot': ['AI', 'Software'],
  'it-helpdesk': ['AI', 'Systems'],
  'lead-agent': ['AI', 'Automation'],
  'hr-screener': ['AI', 'Automation'],
}
