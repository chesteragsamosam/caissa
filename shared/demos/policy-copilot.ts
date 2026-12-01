import { demoRules } from './common'
import { createRetriever, type DocChunk } from './retrieval'
import type { DemoMeta } from './types'

/** Fictional health plan documents the assistant answers from. */
export const policyDocs: DocChunk[] = [
  { id: 'card-1', section: 'Your card', title: 'Activating your card and e-card', text: 'Your Sentra Health card arrives within 10 working days of your enrollment date. The e-card in the member app works from day one, so you can use it at an accredited clinic before the plastic card arrives. A valid government ID is required with either one.' },
  { id: 'card-2', section: 'Your card', title: 'Lost or damaged card', text: 'Report a lost card in the member app or by calling the hotline, and the e-card is reissued at once. A replacement plastic card costs 350 pesos and takes 10 working days. Your coverage is never interrupted while a card is being replaced.' },
  { id: 'use-1', section: 'Using your plan', title: 'Outpatient consultation', text: 'Consultations with an accredited doctor are covered in full with no limit on the number of visits. Present your card or e-card at the clinic and sign the charge slip. You do not pay anything for a covered consultation. A consultation with a doctor who is not accredited is reimbursed instead, up to 800 pesos per visit.' },
  { id: 'use-2', section: 'Using your plan', title: 'Laboratory and diagnostics', text: 'Laboratory tests, x-rays, ultrasound, and ECG are covered when a doctor requests them in writing. Without a request form the test is paid by the member. CT and MRI scans need approval from Sentra Health first, which takes up to 2 working days.' },
  { id: 'use-2b', section: 'Using your plan', title: 'Annual physical examination', text: 'One annual physical examination a year is covered, including a chest x-ray, complete blood count, urinalysis, and fasting blood sugar. Book it through the member app at an accredited center. The examination does not count against your maximum benefit limit.' },
  { id: 'use-3', section: 'Using your plan', title: 'Hospital admission', text: 'Admission to an accredited hospital is covered up to your plan limit, with room and board at the level your plan allows. Call the hotline within 24 hours of admission so a letter of authorization can be sent to the hospital. An admission that is not reported within 24 hours is processed as a reimbursement.' },
  { id: 'use-4', section: 'Using your plan', title: 'Emergency care', text: 'Emergency treatment is covered in any hospital, accredited or not. In a non-accredited hospital you pay first and claim it back, up to 30,000 pesos per emergency. Keep the official receipts, the medical certificate, and the discharge summary.' },
  { id: 'lim-1', section: 'Limits', title: 'Maximum benefit limit', text: 'Essential: 150,000 pesos a year per member. Prime: 300,000 pesos a year. Elite: 500,000 pesos a year with no room-and-board cap. The limit covers hospital admissions, surgery, and approved procedures. Outpatient consultations and the annual physical examination are outside the limit.' },
  { id: 'lim-2', section: 'Limits', title: 'Waiting periods', text: 'Illnesses that existed before enrollment are covered after 12 months of continuous membership, up to 30,000 pesos in the first year of coverage. Maternity has a 10-month waiting period. There is no waiting period for accidents or for emergency care.' },
  { id: 'ex-1', section: 'Limits', title: 'What is not covered', text: 'Cosmetic surgery, weight loss treatment, fertility treatment, dentures, eyeglass frames, vitamins without a prescription, injuries from professional sports, and treatment taken outside the Philippines are not covered. Pre-existing conditions are covered only after the waiting period.' },
  { id: 'dep-1', section: 'Dependents', title: 'Adding dependents', text: 'A member can enroll a spouse, children up to 23 years old, and parents up to 65 years old. Add them in the member app with a birth or marriage certificate. Dependents added during the year are charged a prorated premium and start after 15 days.' },
  { id: 'dep-2', section: 'Dependents', title: 'Newborn coverage', text: 'A newborn is covered from birth when the mother is a member and the baby is enrolled within 30 days. The newborn shares the mother benefit limit for the first 30 days, then has their own limit once enrolled.' },
  { id: 'den-1', section: 'Dental and optical', title: 'Dental benefit', text: 'Dental is included on Prime and Elite: two cleanings a year, unlimited consultations, simple extractions, and temporary fillings at an accredited dental clinic. Braces, whitening, and dentures are not covered. Essential members can add dental for 1,800 pesos a year.' },
  { id: 'opt-1', section: 'Dental and optical', title: 'Optical benefit', text: 'Elite includes one eye refraction a year and 2,500 pesos towards lenses. Frames are not covered. Essential and Prime members can claim an eye examination when a doctor requests it as part of a diagnosis.' },
  { id: 'claim-1', section: 'Claims', title: 'Filing a reimbursement', text: 'File a reimbursement in the member app under Claims within 60 days of treatment. Upload the official receipt, the medical certificate or doctor request, and the laboratory results. Payment lands in your bank account in 15 working days once the claim is complete.' },
  { id: 'claim-2', section: 'Claims', title: 'Why claims get denied', text: 'The usual reasons are a missing official receipt, treatment outside the waiting period, a service on the not-covered list, or filing after 60 days. A denied claim can be appealed once within 30 days with the missing documents attached.' },
  { id: 'net-1', section: 'Network', title: 'Finding an accredited clinic', text: 'The member app lists accredited hospitals, clinics, and dental centers by city. The network covers 1,200 facilities nationwide. Call the hotline to check a specific hospital before admission, because accreditation can change.' },
  { id: 'net-2', section: 'Network', title: 'Hotline and support', text: 'The 24-hour hotline is (02) 8555 0100. Chat support in the member app runs from 7:00 AM to 10:00 PM daily. Letters of authorization are issued within 2 hours during office hours.' },
  { id: 'hr-1', section: 'For HR', title: 'Employee enrollment and offboarding', text: 'HR uploads new employees in the employer portal by the 20th of the month for coverage on the 1st. An employee who resigns stays covered until the end of the month their last day falls in. Coverage can be converted to an individual plan within 30 days of leaving.' },
  { id: 'bill-1', section: 'For HR', title: 'Premiums and billing', text: 'Premiums are billed annually per member: Essential 9,800 pesos, Prime 16,500 pesos, Elite 28,000 pesos. Dependents are charged at the same rate as the member. Invoices are issued on the 1st and due in 30 days.' },
]

export const retrieve = createRetriever(policyDocs)

export const meta: DemoMeta = {
  slug: 'policy-copilot',
  title: 'Benefits copilot that answers from the policy documents',
  shortTitle: 'Health plan',
  audience: 'saas',
  audienceLabel: 'Insurance, HMOs, HR teams',
  theme: 'sentra',
  brand: {
    name: 'Sentra Health',
    tagline: 'Health plans for Philippine teams',
    primary: '#1D4ED8',
    primaryInk: '#FFFFFF',
    tint: '#F1F5FD',
  },
  summary: 'Answers coverage questions from the plan documents, quotes the limits and waiting periods exactly, and shows the clause it used so members and HR can check it.',
  pain: 'A guess about coverage becomes a denied claim.',
  problem: 'Members ask HR what is covered, HR guesses, and a wrong answer turns into a denied claim and a complaint that takes weeks to unwind.',
  features: [
    'Searches your policy documents before answering (retrieval)',
    'Cites the clause behind every answer, so nobody has to take its word',
    'Keeps limits, waiting periods, and exclusions exactly as written',
    'Says when a case needs a human, instead of guessing at a benefit',
  ],
  forYou: [
    'Indexes your actual policy PDFs, benefit tables, and HR handbook',
    'Different answers for members, HR, and brokers from the same documents',
    'Every unanswered question is logged, so gaps in the documents get found',
  ],
  intro: 'Hi! I am the Sentra Health benefits assistant. Ask me about coverage, limits, dependents, or claims and I will answer from the plan documents and show you the clause.',
  starters: [
    { label: 'Is dental covered?', prompt: 'Is dental covered on my plan, and how many cleanings a year?' },
    { label: 'Pre-existing condition', prompt: 'I was diagnosed with hypertension before I joined. When is it covered?' },
    { label: 'Emergency abroad', prompt: 'I had to go to a hospital that is not accredited. How do I get the money back?' },
    { label: 'Dagdag dependent', prompt: 'Paano po mag-add ng dependent, at kailan po sila masasakop?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Is dental covered? How many cleanings a year?' },
    { role: 'assistant', content: 'Dental is included on Prime and Elite: two cleanings a year plus unlimited consultations [1]. On Essential it is an add-on for ₱1,800 a year [1].' },
    { role: 'user', content: 'What about braces?' },
    { role: 'assistant', content: 'Braces are not covered on any plan [1].' },
  ],
  previewFil: [
    { role: 'user', content: 'Paano po mag-add ng dependent?' },
    { role: 'assistant', content: 'Sa member app po, kasama ang birth o marriage certificate. Pwede po ang asawa, anak hanggang 23, at magulang hanggang 65 [1].' },
    { role: 'user', content: 'Kailan po sila masasakop?' },
    { role: 'assistant', content: 'Pagkatapos po ng 15 araw mula sa pag-add, at prorated po ang premium para sa taon na iyon [1].' },
  ],
  placeholder: 'Ask about your coverage…',
}

export function buildPrompt(sources: DocChunk[]) {
  const context = sources.length
    ? sources.map((s, i) => `[${i + 1}] ${s.section} > ${s.title}\n${s.text}`).join('\n\n')
    : '(No policy clauses matched this question.)'

  return `You are the benefits assistant for ${meta.brand.name}, a Philippine health plan provider. You answer members and HR staff.

RETRIEVED POLICY CLAUSES
${context}

ANSWERING
- Answer only from the clauses above. Cite them inline with their numbers, like [1] or [2][3], right after the sentence they support.
- Quote limits, amounts, and waiting periods exactly. Never round them, average them, or guess a figure that is not there.
- If the clauses do not answer the question, say the policy documents do not cover it and offer the 24-hour hotline (02) 8555 0100 or chat support in the member app. Do not guess.
- If the answer depends on which plan the member has (Essential, Prime, Elite), say so and give the figure for each plan that the clauses mention.
- Never give medical advice and never say whether a specific claim will be approved. Say what the policy states and what documents are needed.

${demoRules(meta.brand.name)}`
}
