import type { IconName } from './icons'

/**
 * Business problems stated the way an owner would state them, each paired with
 * what we build and what changes afterwards.
 *
 * These are categories of work we take on, deliberately written as outcomes
 * rather than technology lists. They are not claims about particular clients:
 * nothing here names a customer or quotes a result.
 */
export type Solution = {
  id: string
  icon: IconName
  /** The situation, in the client's words. */
  problem: string
  /** What gets built. */
  build: string
  /** What is different once it is running. */
  outcome: string
  /** Slug of the service category this mainly draws on. */
  service: string
}

export const solutions: Solution[] = [
  {
    id: 'spreadsheets',
    icon: 'database',
    problem: 'Everything runs on spreadsheets that three people edit and nobody trusts.',
    build: 'A centralised management system with one record per thing, real user accounts and permissions, and an audit trail.',
    outcome: 'One source of truth, no more reconciling versions by hand.',
    service: 'web-software-development',
  },
  {
    id: 'booking',
    icon: 'calendar',
    problem: 'Bookings arrive by phone, text and Facebook message, and double-bookings happen.',
    build: 'An online booking and reservation platform with live availability, confirmations and reminders.',
    outcome: 'Customers book themselves, around the clock, without anyone transcribing anything.',
    service: 'web-software-development',
  },
  {
    id: 'inventory',
    icon: 'cart',
    problem: 'Stock counts and sales figures only come together at the end of the month.',
    build: 'Digitised inventory and sales management, with movements recorded as they happen and reporting built in.',
    outcome: 'Current numbers whenever you look, instead of a monthly reconstruction.',
    service: 'web-software-development',
  },
  {
    id: 'portal',
    icon: 'people',
    problem: 'Staff spend their day answering status questions customers could answer themselves.',
    build: 'A customer self-service portal for accounts, orders, documents and requests.',
    outcome: 'Routine enquiries handled without a person in the loop.',
    service: 'web-software-development',
  },
  {
    id: 'integration',
    icon: 'plug',
    problem: 'Your accounting, sales and operations tools each hold part of the picture and none of them talk.',
    build: 'Integrations between the applications you already pay for, with the data flowing one way by design.',
    outcome: 'Entered once, correct everywhere, instead of copied between systems.',
    service: 'it-infrastructure',
  },
  {
    id: 'automation',
    icon: 'cycle',
    problem: 'Someone spends hours a week on the same copying, checking and chasing.',
    build: 'Automation for the repetitive administrative steps, with approvals where a human judgement call is needed.',
    outcome: 'The routine part runs itself; people handle the exceptions.',
    service: 'ai-solutions',
  },
]
