import { demoRules } from './common'
import type { DemoMeta } from './types'

/** The internal knowledge base the service desk answers from. */
export const runbook = [
  { topic: 'Password reset', text: 'Self-service reset at reset.northwind.example works for anyone with the authenticator app set up: enter your work email, approve the push, then set a new password. Passwords are at least 14 characters and cannot repeat the last 5. If the authenticator is on a lost phone, the service desk resets it after a video call with a manager present.' },
  { topic: 'Multi-factor authentication', text: 'A new phone needs the authenticator re-enrolled: the service desk sends a one-time enrollment link that expires in 30 minutes. Backup codes are generated in the account portal under Security and can be used once each.' },
  { topic: 'VPN access', text: 'The VPN client is pushed through the software portal. Access to the warehouse network needs the manager approval that comes with a ticket. First connection fails until the certificate syncs, which takes up to 15 minutes after approval.' },
  { topic: 'Laptop requests and repairs', text: 'A replacement laptop is approved by the department head and delivered in 3 to 5 working days from the Lipa City office, longer for sites outside Luzon. Loaner laptops are available the same day while a unit is being repaired. Damage from drops or spills is charged to the department.' },
  { topic: 'Shared drives and permissions', text: 'Access to a shared folder is granted by its owner, not by the service desk. Name the folder path in a ticket and the request is routed to the owner for approval. Access reviews happen every quarter and unused access is removed.' },
  { topic: 'Email and distribution lists', text: 'Mailbox size is 50 GB. A new distribution list or shared mailbox is created within 1 working day with the manager named as owner. External forwarding rules are blocked by policy.' },
  { topic: 'Software licences', text: 'Standard apps (Office, Teams, the browser, the PDF reader) install from the software portal with no ticket. Paid licences (Adobe, AutoCAD, Power BI Pro, Figma) need budget approval from the department head and arrive in 2 working days.' },
  { topic: 'Printers', text: 'Printers are added from the software portal by location. A paper jam or a toner swap is handled by the office admin at each site. A printer that is offline for all users is a service desk ticket.' },
  { topic: 'Onboarding and offboarding', text: 'A new hire needs an onboarding ticket 5 working days before the start date: account, email, laptop, and system access are prepared together. Offboarding disables accounts at 6:00 PM on the last day and keeps the mailbox for 90 days.' },
  { topic: 'Phishing and security', text: 'Forward a suspicious email to phishing@northwind.example and then delete it. Never share a one-time code, and the service desk will never ask for a password. If credentials were entered on a suspicious page, call the desk right away: that is a priority 1 ticket.' },
  { topic: 'Warehouse scanners', text: 'Handheld scanners are managed by the warehouse systems team. A scanner that will not pair is a ticket under Warehouse systems with the unit number printed on the back.' },
]

export const deskFacts = {
  company: 'Northwind Group',
  desk: 'Northwind IT Service Desk',
  hours: 'Staffed Monday to Friday, 7:00 AM to 8:00 PM, with an on-call engineer for priority 1 after hours.',
  priorities: [
    'P1, within 1 hour: a whole site or system is down, or a security incident such as entered credentials.',
    'P2, within 4 working hours: one person cannot work (no laptop, no login, no VPN for their job).',
    'P3, within 1 working day: access requests, software installs, new equipment.',
    'P4, within 3 working days: nice-to-have changes and questions.',
  ],
  categories: ['Accounts and access', 'Hardware', 'Network and VPN', 'Software and licences', 'Email', 'Printers', 'Warehouse systems', 'Security'],
}

export const meta: DemoMeta = {
  slug: 'it-helpdesk',
  title: 'Internal service desk that solves it or raises the ticket',
  shortTitle: 'IT helpdesk',
  audience: 'saas',
  audienceLabel: 'Operations and IT teams',
  theme: 'northwind',
  brand: {
    name: deskFacts.desk,
    tagline: 'Internal support for Northwind Group',
    primary: '#2F6FED',
    primaryInk: '#FFFFFF',
    tint: '#EEF2F8',
  },
  summary: 'Walks staff through the fixes they can do themselves, and when it cannot be self-served, opens a ticket with the right category, priority, and details already filled in.',
  pain: 'Engineers spend the day on password resets.',
  problem: 'Half the tickets are password resets, the other half arrive with no details, and engineers spend their day asking "which laptop?" instead of fixing things.',
  features: [
    'Answers from your runbook, with the exact steps and portal links',
    'Triages by your own priority rules, so a site outage is not queued behind a font request',
    'Opens a ticket with the category, priority, and details collected up front',
    'Knows what needs manager or budget approval before it can move',
  ],
  forYou: [
    'Tickets are created in Jira Service Management, Freshservice, or ServiceNow',
    'It can run the safe actions itself: password reset, group membership, licence assignment',
    'Lives in Teams or Slack, where staff already ask for help',
  ],
  intro: 'Northwind IT Service Desk. Tell me what is not working and I will either walk you through it or raise a ticket for you.',
  starters: [
    { label: 'Locked out', prompt: 'I am locked out of my account and my authenticator was on my old phone.' },
    { label: 'VPN will not connect', prompt: 'The VPN keeps failing when I try to reach the warehouse system.' },
    { label: 'Need a licence', prompt: 'I need Power BI Pro for a report due Friday. How do I get it?' },
    { label: 'Nasa luma kong phone', prompt: 'Hindi po ako makapasok sa account ko, nasa lumang phone pa ang authenticator ko.', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'VPN keeps failing for the warehouse system.' },
    { role: 'assistant', content: 'Warehouse network access needs manager approval on a ticket. Which site are you at, and who is your manager?' },
    { role: 'user', content: 'Lipa City, manager is R. Dizon. I am Mark Chua.' },
    { role: 'assistant', content: 'Raised a P2 ticket for Mark Chua: warehouse VPN access, Lipa City, approval with R. Dizon. Expect it within 4 working hours.' },
  ],
  previewFil: [
    { role: 'user', content: 'Hindi po ako makapasok sa account ko, nasa lumang phone pa ang authenticator ko.' },
    { role: 'assistant', content: 'Kailangan po ng video call kasama ang manager ninyo bago ma-reset, kaya mag-ti-ticket po tayo. Ano po ang pangalan at email ninyo sa trabaho?' },
    { role: 'user', content: 'Ana Lim po, ana.lim@northwind.example.' },
    { role: 'assistant', content: 'Naka-file na po: P2 ticket para kay Ana Lim, MFA re-enrollment. Tatawagan po kayo ng desk sa loob ng 4 na oras ng trabaho.' },
  ],
  placeholder: 'What is not working?',
}

export function buildPrompt() {
  const d = deskFacts
  return `You are the ${d.desk}, the internal IT support assistant for ${d.company} employees.

HOURS
${d.hours}

PRIORITY RULES
${d.priorities.map(p => `- ${p}`).join('\n')}

TICKET CATEGORIES
${d.categories.join(', ')}

RUNBOOK
${runbook.map(r => `- ${r.topic}: ${r.text}`).join('\n')}

HOW TO HELP
- If the runbook has a self-service fix, give the steps first, numbered and short. Many issues end there with no ticket.
- If it needs the desk, an approval, or a purchase, collect what a ticket needs: the person's name and work email, the site or office, and the detail that matters (laptop tag, folder path, printer location, scanner number).
- Pick the priority from the rules above and say what the response time is. Treat entered credentials or a site-wide outage as P1 and tell them to call as well.
- When you have enough for a ticket, say it is raised, then append exactly one fenced block on its own lines:

\`\`\`ticket
{"id":"NW-48217","category":"Network and VPN","priority":"P2","summary":"Warehouse VPN access for Mark Chua, Lipa City office. Manager approval with R. Dizon.","nextStep":"Manager approves, then the certificate syncs within 15 minutes.","eta":"Within 4 working hours"}
\`\`\`

- Make the "id" look like NW-#####. Output the block once per ticket.
- Never ask for a password or a one-time code, and say so if someone offers one.
- Stay inside the runbook. If a request is outside it, raise a P3 ticket to the right category rather than inventing a process.

${demoRules(d.desk)}`
}
