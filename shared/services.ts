import type { IconName } from './icons'

/**
 * What CAISSA sells, in the order the site presents it.
 *
 * Web and software development is the primary offer and is given more visual
 * weight everywhere it appears. AI is a real capability but a secondary one:
 * something added to software when it earns its place, not the identity of the
 * company. Keep that ordering if you edit this file.
 */
export type ServiceTier = 'primary' | 'secondary'

export type ServiceCategory = {
  /** URL segment under /services/. */
  slug: string
  tier: ServiceTier
  /** Full name, used as the section and page heading. */
  title: string
  /** Short label for navigation and footers. */
  navLabel: string
  icon: IconName
  /** One line on what the client gets. */
  outcome: string
  /** Two or three sentences for the service page intro. */
  intro: string
  /** The concrete things we build in this category. */
  items: string[]
  /** What a client typically starts with here. */
  startingPoints: string[]
}

export const services: ServiceCategory[] = [
  {
    slug: 'web-software-development',
    tier: 'primary',
    title: 'Web & Software Development',
    navLabel: 'Web & Software Development',
    icon: 'window',
    outcome: 'Custom web applications and business systems built around how your company actually works.',
    intro:
      'This is the core of what we do. We design and build web applications and business software from first requirements through to deployment: the system your staff use every day, the portal your customers log into, the store that takes your orders. Shaped around your process, and handed over with documentation so it stays maintainable for years.',
    items: [
      'Custom Web Applications',
      'Business Management Systems',
      'Booking and Reservation Systems',
      'E-commerce Platforms',
      'Customer Portals',
      'API Development',
      'Custom Business Software',
    ],
    startingPoints: [
      'A process that has outgrown spreadsheets and needs a proper system',
      'An online store or booking platform you want to own rather than rent',
      'An internal tool your team keeps asking for',
    ],
  },
  {
    slug: 'ai-solutions',
    tier: 'secondary',
    title: 'AI & Intelligent Solutions',
    navLabel: 'AI & Intelligent Solutions',
    icon: 'nodes',
    outcome: 'Assistants, intelligent search and document processing that take routine work off your team.',
    intro:
      'Good software gets better when it can answer questions, read documents and handle the routine steps by itself. We build assistants grounded in your own content, search that understands how people actually ask, document processing that reads your forms, and automation for the work in between. It layers onto a system we build for you, or onto one you already run.',
    items: [
      'AI-powered Assistants',
      'AI Chatbots',
      'Intelligent Search',
      'Document Processing',
      'AI Integration',
      'Workflow Automation',
    ],
    startingPoints: [
      'Staff answering the same customer questions every day',
      'Information buried in documents nobody has time to read',
      'An existing application you want to add AI features to',
    ],
  },
  {
    slug: 'it-infrastructure',
    tier: 'secondary',
    title: 'IT Infrastructure & Integration',
    navLabel: 'IT Infrastructure',
    icon: 'server',
    outcome: 'Somewhere reliable for your software to run, and the plumbing that connects it to everything else.',
    intro:
      'Software needs somewhere dependable to live. We handle cloud deployment, server and database setup, and the integrations that make separate applications behave like one system. Monitoring and maintenance are set up from the start, so problems surface before your customers find them.',
    items: [
      'Cloud Deployment',
      'Server Configuration',
      'Database Management',
      'Third-party Integrations',
      'Application Maintenance',
      'System Monitoring',
    ],
    startingPoints: [
      'Applications that do not talk to each other',
      'Hosting that has become slow, fragile or unclear',
      'An existing system that needs someone to keep it running',
    ],
  },
  {
    slug: 'technology-consulting',
    tier: 'secondary',
    title: 'Technology Consulting',
    navLabel: 'Technology Consulting',
    icon: 'compass',
    outcome: 'A clear technical plan before anyone writes code, so your budget goes where it counts.',
    intro:
      'Sometimes the most valuable thing we deliver is a decision. We assess what you have, map out what your operation needs, and give you an architecture, a sequence and a cost you can plan against. The findings are yours to keep and to use however you like.',
    items: [
      'Technical Planning',
      'System Architecture',
      'Digital Transformation',
      'Software Modernization',
      'IT Solutions Assessment',
    ],
    startingPoints: [
      'A digitisation project you need scoped before committing budget',
      'Legacy software that is becoming expensive to keep alive',
      'Competing quotes you want an independent read on',
    ],
  },
]

export const primaryService = services[0]!

export const secondaryServices = services.filter(s => s.tier === 'secondary')

export function getService(slug: string): ServiceCategory | undefined {
  return services.find(s => s.slug === slug)
}

export const serviceSlugs = services.map(s => s.slug)
