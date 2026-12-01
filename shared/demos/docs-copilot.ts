import { demoRules } from './common'
import { createRetriever, type DocChunk } from './retrieval'
import type { DemoMeta } from './types'

export type { DocChunk }

export const docs: DocChunk[] = [
  { id: 'start-1', section: 'Getting started', title: 'Create your workspace', text: 'Sign up with your email, then name your workspace and choose your base currency. The base currency is used for reports and cannot be changed after your first paid invoice. You can invite teammates from Settings > Team.' },
  { id: 'start-2', section: 'Getting started', title: 'Add your business details', text: 'Go to Settings > Business profile to add your logo, legal name, address, and tax ID. These appear on every invoice. Logos must be PNG or SVG, up to 2 MB.' },
  { id: 'inv-1', section: 'Invoices', title: 'Create and send an invoice', text: 'Click New invoice, pick a client (or add one), add line items, and choose a due date. Send by email directly from Ledgerloop or copy a share link. Clients can view and pay without creating an account.' },
  { id: 'inv-2', section: 'Invoices', title: 'Invoice numbering', text: 'Invoices are numbered automatically as INV-0001, INV-0002, and so on. You can set a custom prefix and starting number in Settings > Invoices. Numbers cannot be reused, even after deleting a draft.' },
  { id: 'inv-3', section: 'Invoices', title: 'Recurring invoices', text: 'Turn on Repeat when creating an invoice to send it weekly, monthly, quarterly, or yearly. Each copy is created at 8:00 AM in your workspace time zone. Recurring invoices are available on the Pro and Business plans.' },
  { id: 'inv-4', section: 'Invoices', title: 'Payment reminders', text: 'Automatic reminders can go out 3 days before the due date, on the due date, and 7 days after. Edit the wording or turn reminders off per client in the client profile.' },
  { id: 'inv-5', section: 'Invoices', title: 'Edit or void a sent invoice', text: 'You can edit a sent invoice until it is paid; the client sees the latest version at the same link. To cancel an invoice, void it instead of deleting it so your numbering and audit log stay intact.' },
  { id: 'pay-1', section: 'Payments', title: 'Accept card and bank payments', text: 'Connect a payment provider in Settings > Payments to accept cards and bank transfers. Payouts arrive in your bank account in 2 to 3 business days. Ledgerloop does not add a fee on top of the provider\'s fee.' },
  { id: 'pay-2', section: 'Payments', title: 'Record a manual payment', text: 'For cash or checks, open the invoice and click Record payment. Partial payments are supported; the invoice shows as Partially paid until the balance reaches zero.' },
  { id: 'pay-3', section: 'Payments', title: 'Refunds', text: 'Refund a card payment from the payment\'s detail page. Full or partial refunds are supported for up to 180 days. Refunds of manual payments are recorded as a credit note.' },
  { id: 'tax-1', section: 'Taxes', title: 'Tax rates', text: 'Add tax rates in Settings > Taxes, for example VAT 12%. You can apply more than one tax per line item. Prices can be entered tax-inclusive or tax-exclusive per invoice.' },
  { id: 'cur-1', section: 'Taxes', title: 'Multi-currency invoices', text: 'Each invoice can use a different currency from your base currency. Exchange rates update daily and the rate used is saved on the invoice. Reports convert everything to your base currency.' },
  { id: 'team-1', section: 'Team', title: 'Roles and permissions', text: 'Owner: everything, including billing. Admin: everything except billing and deleting the workspace. Member: create and send invoices, cannot see reports. Viewer: read-only. The Free plan allows 1 user, Pro allows 3, Business is unlimited.' },
  { id: 'api-1', section: 'Developers', title: 'API keys', text: 'Create API keys in Settings > Developers. Keys are shown once; store them safely. The API is rate limited to 120 requests per minute per workspace. API access is included on the Business plan.' },
  { id: 'api-2', section: 'Developers', title: 'Webhooks', text: 'Webhooks notify your server when an invoice is sent, viewed, paid, or voided. Each request is signed with a secret so you can verify it. Failed deliveries are retried up to 8 times over 24 hours.' },
  { id: 'exp-1', section: 'Reports', title: 'Exports', text: 'Export invoices, payments, and clients as CSV from Reports > Export. Exports include all fields and can be filtered by date range. Accounting exports are formatted for import into most accounting software.' },
  { id: 'plan-1', section: 'Billing', title: 'Plans', text: 'Free: up to 5 invoices a month, 1 user. Pro ($15/month): unlimited invoices, recurring invoices, 3 users. Business ($39/month): unlimited users, API access, priority support. Annual billing saves 20%.' },
  { id: 'plan-2', section: 'Billing', title: 'Change or cancel your plan', text: 'Upgrade any time from Settings > Billing; you pay the prorated difference. Downgrades and cancellations take effect at the end of the billing period. Your data stays available read-only for 90 days after cancelling.' },
  { id: 'sec-1', section: 'Security', title: 'Security and data', text: 'Data is encrypted in transit and at rest. Two-factor authentication is available for every user and can be required by the Owner. Daily backups are kept for 30 days.' },
  { id: 'sec-2', section: 'Security', title: 'Delete your workspace', text: 'The Owner can delete the workspace from Settings > Workspace > Delete. This is permanent after a 14-day grace period, during which you can restore it by contacting support.' },
]

/** BM25 keyword retrieval over the help center. */
export const retrieve = createRetriever(docs)

export const meta: DemoMeta = {
  slug: 'docs-copilot',
  title: 'Help-center copilot that answers from your docs',
  shortTitle: 'SaaS docs',
  audience: 'saas',
  audienceLabel: 'Startups and SaaS',
  theme: 'ledger',
  brand: {
    name: 'Ledgerloop',
    tagline: 'Invoicing for small teams',
    primary: '#7C5CFF',
    primaryInk: '#FFFFFF',
    tint: '#0F0D1A',
  },
  summary: 'Answers customer questions from your help center and product docs, and shows the exact articles it used, so answers can be checked.',
  problem: 'Customers don\'t read the docs, support answers the same questions every day, and generic chatbots make things up.',
  features: [
    'Searches your docs on every question (retrieval) before answering',
    'Cites the articles it used, so customers and your team can verify',
    'Says "I don\'t know" and offers a human when the docs don\'t cover it',
    'Works for help centers, internal handbooks, and onboarding guides',
  ],
  forYou: [
    'Syncs with your docs site, Notion, Google Drive, or a folder of PDFs',
    'Vector search for large doc sets, with re-indexing when docs change',
    'Dashboard of unanswered questions, so you know which docs to write next',
  ],
  intro: 'Hi! I\'m the Ledgerloop help assistant. Ask me anything about invoices, payments, plans, or the API and I\'ll answer from our help center.',
  starters: [
    { label: 'Recurring invoices', prompt: 'How do I set up a recurring invoice, and which plan do I need?' },
    { label: 'Refund a payment', prompt: 'Can I refund a client who paid by card two months ago?' },
    { label: 'API limits', prompt: 'What are the API rate limits, and do webhooks retry?' },
    { label: 'Paano mag-refund', prompt: 'Paano po mag-refund sa client na nagbayad gamit ang card?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Can I send invoices every month automatically?' },
    { role: 'assistant', content: 'Yes. Turn on **Repeat** when you create the invoice and choose monthly. It\'s on the Pro and Business plans [1].' },
    { role: 'user', content: 'Do clients need an account to pay?' },
    { role: 'assistant', content: 'No, they can view and pay from the link you send [2].' },
  ],
  previewFil: [
    { role: 'user', content: 'Paano po mag-refund sa client na nagbayad gamit ang card?' },
    { role: 'assistant', content: 'Buksan po ang detail page ng payment at i-refund doon. Pwede ang full o partial refund hanggang 180 araw [1].' },
    { role: 'user', content: 'Kailangan ba ng account ng client para magbayad?' },
    { role: 'assistant', content: 'Hindi po. Pwede silang magbayad direkta mula sa link na pinadala ninyo [2].' },
  ],
  placeholder: 'Ask about Ledgerloop…',
}

export function buildPrompt(sources: DocChunk[]) {
  const context = sources.length
    ? sources.map((s, i) => `[${i + 1}] ${s.section} > ${s.title}\n${s.text}`).join('\n\n')
    : '(No help-center articles matched this question.)'

  return `You are the help-center assistant for ${meta.brand.name}, an invoicing app for small teams.

RETRIEVED HELP-CENTER ARTICLES
${context}

ANSWERING
- Answer only from the retrieved articles above. Cite them inline with their numbers, like [1] or [2][3], right after the sentence they support.
- If the articles don't answer the question, say the help center doesn't cover it and offer to connect the customer with support (support@ledgerloop.example). Do not guess.
- Give the steps (menu paths like Settings > Billing) when the question is how-to.

${demoRules(meta.brand.name)}`
}
