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
    'CAISSA builds the software, infrastructure and automation that let growing businesses move faster, with security and uptime treated as the default, not an upgrade.',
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
    { icon: 'shield', title: 'Audit before build', detail: 'If the honest answer is “you do not need this”, that is the answer you get.' },
    { icon: 'people', title: 'One accountable name', detail: 'You deal with the person doing the work, not an account manager relaying messages.' },
    { icon: 'bars', title: 'Handover is the deliverable', detail: 'Documentation, runbooks and credentials transferred. A retainer should be a choice, not a lock-in.' },
    { icon: 'clock', title: 'Small and sequenced', detail: 'Fixed checkpoints every two weeks. You can stop after any of them and still have something that works.' },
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
  'shop-assistant': ['AI', 'Software'],
  'lead-agent': ['AI', 'Automation'],
  'docs-copilot': ['AI', 'Software'],
}
