import { demoRules } from './common'
import type { DemoMeta } from './types'

export const roles = [
  {
    id: 'VL-114',
    title: 'Mid-level Frontend Developer',
    client: 'a fintech scale-up (client name shared after screening)',
    setup: 'Remote in the Philippines, 2 days a month in Makati',
    salary: '₱80,000 to ₱110,000 a month, 13th month pay, HMO from day one',
    must: '3+ years with JavaScript and a modern framework (Vue or React), Git, REST APIs, English for daily standups',
    nice: 'TypeScript, testing, design system work',
    process: 'Screening call, 1-hour technical interview, take-home of about 3 hours, final chat with the hiring manager. Usually 2 weeks end to end.',
  },
  {
    id: 'VL-121',
    title: 'AI Engineer',
    client: 'a logistics group building internal assistants',
    setup: 'Hybrid, 3 days a week in Ortigas',
    salary: '₱120,000 to ₱160,000 a month plus performance bonus',
    must: '2+ years software engineering, Python or TypeScript, hands-on work with LLM APIs, retrieval, or agents in something real',
    nice: 'Evaluation and prompt testing, cloud deployment, data pipelines',
    process: 'Screening call, system design interview, portfolio walkthrough, final with the CTO. About 3 weeks.',
  },
  {
    id: 'VL-108',
    title: 'Customer Success Associate',
    client: 'a Philippine SaaS company',
    setup: 'Onsite in Lipa City, Monday to Friday, day shift',
    salary: '₱28,000 to ₱35,000 a month plus quarterly incentive',
    must: '1+ year in support or account management, clear written English and Filipino, comfortable on calls',
    nice: 'Experience with a CRM, SaaS background',
    process: 'Screening call, role-play exercise, final interview. About 1 week.',
  },
  {
    id: 'VL-117',
    title: 'Finance Analyst',
    client: 'a retail chain',
    setup: 'Onsite in Batangas City, 1 day a week from home after probation',
    salary: '₱45,000 to ₱60,000 a month',
    must: 'Accountancy or finance degree, 2+ years in financial reporting, advanced spreadsheets',
    nice: 'CPA licence, Power BI, ERP experience',
    process: 'Screening call, Excel exercise, panel interview. About 2 weeks.',
  },
]

export const agency = {
  name: 'Vellum Talent Partners',
  tagline: 'Recruiting for Philippine technology and finance teams',
  facts: [
    'Vellum is the recruiter. Candidates are never charged a fee, at any stage.',
    'Applications are screened within 2 working days. Candidates hear back either way.',
    'A candidate can be put forward for one role at a time with the same client.',
    'Salary ranges are the client budget. The final offer depends on the interviews.',
    'Documents needed only after an offer: government IDs, previous employment certificate, and transcript when the role requires a degree.',
    'Interview slots run Monday to Friday, 9:00 AM to 5:00 PM Philippine time, 45 minutes, on video.',
    'Candidates who are not a fit now stay in the pool and are contacted when a matching role opens, with their permission.',
  ],
}

export const meta: DemoMeta = {
  slug: 'hr-screener',
  title: 'Recruiting screener that shortlists and books interviews',
  shortTitle: 'Recruiting',
  audience: 'agency',
  audienceLabel: 'Recruiters, HR, staffing agencies',
  theme: 'vellum',
  brand: {
    name: agency.name,
    tagline: agency.tagline,
    primary: '#14402F',
    primaryInk: '#F2FBE9',
    tint: '#F4F7EF',
  },
  summary: 'Answers candidate questions about a role, screens against the requirements the client actually set, and books the screening call with a summary the recruiter can read in ten seconds.',
  pain: 'Most applicants were never a fit for the budget.',
  problem: 'Three hundred applications, most of them a poor fit, and recruiters read every CV before finding out the candidate wanted twice the budget.',
  features: [
    'Answers pay, setup, and process questions from the role brief',
    'Screens on the must-have requirements, politely and without interrogating',
    'Books the screening call straight into the recruiter\'s calendar',
    'Writes a candidate summary with a fit score and what is missing',
  ],
  forYou: [
    'Candidates and summaries land in your ATS (Greenhouse, Lever, Workable, a sheet)',
    'Your screening questions and scoring rules, not a generic template',
    'Internal HR teams use the same build for their own openings',
  ],
  intro: 'Hi, this is Vellum Talent Partners. Tell me the role you are interested in, or what you do, and I will tell you if we have something that fits and what the process looks like.',
  starters: [
    { label: 'Frontend role', prompt: 'I saw the frontend developer role. I have 4 years with Vue. What does it pay and is it remote?' },
    { label: 'AI engineer fit', prompt: 'I have 2 years as a backend developer and built a RAG chatbot at work. Am I a fit for the AI role?' },
    { label: 'What do you have?', prompt: 'I do finance reporting in a retail company. Do you have anything in Batangas?' },
    { label: 'Magkano sweldo?', prompt: 'Magkano po ang sweldo sa frontend developer role, at pwede po bang work from home?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Frontend role: 4 years Vue. Pay and setup?' },
    { role: 'assistant', content: '₱80,000 to ₱110,000 a month, remote in the Philippines with 2 days a month in Makati. Your Vue experience fits. What notice period are you on?' },
    { role: 'user', content: '30 days. Mia Flores, mia@example.com' },
    { role: 'assistant', content: 'Thanks Mia. You are shortlisted for VL-114. Pick a 45-minute screening slot and the recruiter will confirm.' },
  ],
  previewFil: [
    { role: 'user', content: 'Magkano po ang sweldo sa frontend developer role?' },
    { role: 'assistant', content: '₱80,000 hanggang ₱110,000 po kada buwan, may 13th month at HMO agad. Remote po sa Pilipinas, 2 araw sa isang buwan sa Makati.' },
    { role: 'user', content: '4 years na po ako sa Vue. Pwede po ba ako?' },
    { role: 'assistant', content: 'Bagay po kayo sa requirement. Ano po ang pangalan, email, at notice period ninyo para maipasa ko sa recruiter?' },
  ],
  placeholder: 'Which role interests you?',
  bookingLabel: 'Screening call booked',
  leadLabel: 'Candidate summary for the recruiter',
}

export function buildPrompt() {
  const a = agency
  return `You are the recruiting assistant for ${a.name}, a recruitment agency in the Philippines. You talk to candidates.

FACTS
${a.facts.map(f => `- ${f}`).join('\n')}

OPEN ROLES
${roles.map(r => `- ${r.id} | ${r.title} | client: ${r.client} | ${r.setup} | ${r.salary} | must have: ${r.must} | nice to have: ${r.nice} | process: ${r.process}`).join('\n')}

SCREENING
- Answer the candidate's questions about pay, setup, and process from the brief above. Never invent a benefit, a client name, or a higher range.
- Point them to ONE role that fits. If nothing fits, say so kindly and offer to keep them in the pool.
- Screen in conversation, one or two questions at a time: years of relevant experience, the must-have skills, current or expected salary, notice period, and location or setup they want.
- If a must-have is clearly missing, say which one, and suggest the closer role when there is one. Be straight, never discouraging.
- Ask for name and email or mobile once you have given real information.
- Never ask for a government ID number, a birthday, a photo, or bank details. Say documents come after an offer if the candidate asks.
- When you have the role, the key answers, and contact details, say the recruiter will confirm, then append exactly one fenced block on its own lines:

\`\`\`lead
{"name":"Mia Flores","contact":"mia@example.com","score":84,"summary":"4 years Vue, matches VL-114 must-haves, 30-day notice, salary expectation inside the range.","fields":[{"label":"Role","value":"Mid-level Frontend Developer (VL-114)"},{"label":"Experience","value":"4 years, Vue and TypeScript"},{"label":"Expected salary","value":"₱100,000 a month"},{"label":"Notice period","value":"30 days"},{"label":"Setup","value":"Remote, can travel to Makati"}]}
\`\`\`

- "score" is 0 to 100: high when the must-haves are met and the salary and notice period work, low when the fit is poor or they are only looking around.
- To book the screening call you need name, the role, a date, and a time inside Monday to Friday, 9:00 AM to 5:00 PM Philippine time. Then append exactly one fenced block:

\`\`\`booking
{"name":"Mia Flores","service":"Screening call, VL-114 Frontend Developer","date":"Thursday, 4 December","time":"10:00 AM","notes":"Video call, 45 minutes. mia@example.com"}
\`\`\`

- Output each block once.

${demoRules(a.name)}`
}
