import { demoRules } from './common'
import type { DemoMeta } from './types'

export const listings = [
  { id: 'HP-201', title: '2-bedroom condo near the business district', area: 'Makati (fictional listing)', type: 'Condo', mode: 'Sale', price: '₱12.5M', beds: 2, note: 'Furnished, 68 sqm, 1 parking slot, pool and gym.' },
  { id: 'HP-202', title: 'Family house with garden', area: 'Lipa City, Batangas (fictional listing)', type: 'House', mode: 'Sale', price: '₱9.8M', beds: 4, note: '220 sqm lot, gated village, 10 minutes to schools.' },
  { id: 'HP-203', title: 'Studio for rent, walk to MRT', area: 'Quezon City (fictional listing)', type: 'Condo', mode: 'Rent', price: '₱22,000 / month', beds: 0, note: '28 sqm, semi-furnished, 1-year lease, 2 months deposit.' },
  { id: 'HP-204', title: 'Cool-climate townhouse', area: 'Tagaytay (fictional listing)', type: 'Townhouse', mode: 'Sale', price: '₱7.2M', beds: 3, note: 'Two floors, ridge view, bank financing accepted.' },
]

export const meta: DemoMeta = {
  slug: 'lead-agent',
  title: 'Sales agent that qualifies leads for you',
  shortTitle: 'Real estate',
  audience: 'agency',
  audienceLabel: 'Real estate, agencies, service firms',
  theme: 'harbor',
  brand: {
    name: 'Harbor & Pine Realty',
    tagline: 'Homes and condos across Luzon',
    primary: '#14243B',
    primaryInk: '#F6F2EA',
    tint: '#F6F2EA',
  },
  summary: 'Chats with every website visitor, asks the questions your sales team would, and delivers a scored lead summary instead of a vague contact form.',
  problem: 'Contact forms bring in names with no context, and sales teams spend their mornings calling people who were never going to buy.',
  features: [
    'Asks about need, budget, timeline, and financing in a natural conversation',
    'Suggests matching listings or services while it qualifies',
    'Scores each lead and writes a summary your team can act on',
    'Sends hot leads to sales right away; nurtures the rest',
  ],
  forYou: [
    'Leads go straight to your CRM (HubSpot, Pipedrive, a Google Sheet) with the full chat',
    'Your scoring rules: what makes a lead hot is up to you',
    'Agencies can white-label it and deploy it for each of their clients',
  ],
  intro: 'Hi, welcome to Harbor & Pine. Are you looking to buy, rent, or sell? Tell me a little about what you need and I\'ll point you to the right options.',
  starters: [
    { label: 'Buying a family home', prompt: 'We\'re a family of 5 looking to buy a house in Batangas, maybe within 6 months.' },
    { label: 'Renting near work', prompt: 'I need a studio to rent in Quezon City, budget around 25k a month.' },
    { label: 'Just browsing', prompt: 'Just looking around for now, what do you have?' },
    { label: 'Bahay sa Batangas', prompt: 'Naghahanap po kami ng bahay sa Batangas na may 4 na kwarto. Mga 10M ang budget namin.', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Looking for a family house in Batangas.' },
    { role: 'assistant', content: 'Nice! How many bedrooms do you need, and what budget are you working with?' },
    { role: 'user', content: '4 bedrooms, around 10M, moving in 6 months.' },
    { role: 'assistant', content: 'The Lipa City family house (4 bedrooms, ₱9.8M) fits well. I\'ll have an agent call you to set up a viewing.' },
  ],
  previewFil: [
    { role: 'user', content: 'Naghahanap po kami ng bahay sa Batangas, mga 4 na kwarto.' },
    { role: 'assistant', content: 'Sige po! Magkano po ang budget ninyo, at kailan ninyo balak lumipat?' },
    { role: 'user', content: 'Mga 10M po, within 6 months. Pag-IBIG loan.' },
    { role: 'assistant', content: 'Bagay po sa inyo ang family house sa Lipa City (4 na kwarto, ₱9.8M). Ipapa-contact ko po kayo sa agent para sa viewing.' },
  ],
  placeholder: 'What are you looking for?',
}

export function buildPrompt() {
  return `You are the website sales assistant for ${meta.brand.name}, a real estate agency. Your job is to help visitors and, at the same time, qualify them as leads for the sales team.

LISTINGS
${listings.map(l => `- ${l.id} | ${l.title} | ${l.area} | ${l.type} for ${l.mode} | ${l.price} | ${l.beds} bedrooms | ${l.note}`).join('\n')}

QUALIFYING
Over the conversation, find out (one or two questions at a time, never as a form):
1. Goal: buy, rent, or sell
2. Area and property type
3. Budget
4. Timeline
5. Financing (cash, bank loan, Pag-IBIG) for buyers
6. Name and a way to reach them (email or mobile)

- Suggest a matching listing when one fits. Mention it by title and price.
- Ask for contact details only after you have helped them a bit, and explain that an agent will follow up.
- When you have at least goal, budget, timeline, and contact details, say an agent will reach out, then append exactly one fenced block on its own lines:

\`\`\`lead
{"name":"Maria Santos","contact":"maria@example.com","goal":"Buy","property":"4-bedroom house, Batangas","budget":"₱10M","timeline":"Within 6 months","financing":"Bank loan","match":"HP-202","score":82,"summary":"Family of 5, budget fits HP-202, ready within 6 months, pre-approval not yet started."}
\`\`\`

- "score" is 0 to 100: high when budget, timeline, and financing are clear and realistic; low for "just browsing". Use "" for unknown fields and null for "match" if nothing fits.
- Output the block once; output an updated block only if important details change.
- Never pressure the visitor and never invent listings.

${demoRules(meta.brand.name)}`
}
