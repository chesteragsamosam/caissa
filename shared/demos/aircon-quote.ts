import { demoRules } from './common'
import type { DemoMeta } from './types'

export const rateCard = [
  { job: 'Cleaning, window type', price: '₱650 per unit', mins: 45, note: 'Blower and filter cleaning, drain flush.' },
  { job: 'Cleaning, split type', price: '₱1,200 per unit', mins: 60, note: 'Indoor and outdoor unit, chemical wash is ₱1,800.' },
  { job: 'Cleaning, floor mounted or cassette', price: '₱2,200 per unit', mins: 90, note: 'Needs two technicians.' },
  { job: 'Freon top-up (R32 or R410a)', price: '₱1,200 to ₱2,500', mins: 60, note: 'Only after a leak test. Price depends on the refrigerant and how much is needed.' },
  { job: 'Capacitor or relay replacement', price: '₱1,500 to ₱2,800', mins: 60, note: 'Part included. Common cause of a unit that hums but will not start.' },
  { job: 'Leak repair and vacuum', price: '₱3,500 to ₱6,000', mins: 180, note: 'Includes pressure test and recharge.' },
  { job: 'Installation, split type up to 1.5 HP', price: '₱4,500', mins: 240, note: 'Up to 3 meters of piping; extra piping is ₱450 a meter.' },
  { job: 'Relocation of an existing unit', price: '₱3,800', mins: 240, note: 'Same building. New bracket is ₱900 if needed.' },
  { job: 'Diagnostic visit', price: '₱500', mins: 30, note: 'Waived if the repair is done the same day.' },
]

export const serviceAreas = [
  { area: 'Lipa City, Malvar, Tanauan, Santo Tomas', fee: 'No travel fee' },
  { area: 'Batangas City, San Jose, Ibaan, Rosario', fee: '₱300 travel fee' },
  { area: 'Laguna (Calamba, Santa Rosa, San Pablo)', fee: '₱600 travel fee' },
  { area: 'Metro Manila', fee: '₱1,200 travel fee, booked a week ahead' },
]

export const shopFacts = {
  name: 'CoolBreeze Aircon Care',
  phone: '(043) 555 0164',
  hours: 'Monday to Saturday, 8:00 AM to 6:00 PM. Sunday for emergency calls only.',
  policies: [
    'Workmanship warranty: 1 month on cleaning, 3 months on repairs, 1 year on installation.',
    'Parts carry the manufacturer warranty, 6 months to 1 year.',
    'Quotes are estimates from the rate card. The technician confirms the final price on site before starting, and nothing is charged if the customer declines.',
    'Discount of 10 percent from the third unit cleaned in the same visit.',
    'Preventive maintenance contract: cleaning every 4 months, billed yearly, 15 percent off the rate card.',
    'Payment after the job: cash, GCash, Maya, or bank transfer. Official receipt available.',
    'Same-day slots depend on the area. Two-day lead time is normal in summer (March to June).',
  ],
}

export const meta: DemoMeta = {
  slug: 'aircon-quote',
  title: 'Field service agent that quotes a job and books the visit',
  shortTitle: 'Aircon service',
  audience: 'local',
  audienceLabel: 'Repair, trades, home services',
  theme: 'breeze',
  brand: {
    name: shopFacts.name,
    tagline: 'Aircon cleaning, repair and installation',
    primary: '#0B6BB5',
    primaryInk: '#FFFFFF',
    tint: '#EAF2FA',
  },
  summary: 'Asks the few questions a technician would ask, prices the job off your rate card, and books the visit with the address and travel fee already sorted.',
  pain: 'Every message starts with "how much?"',
  problem: 'Every inquiry starts with "how much?", the answer depends on five details, and the owner types the same questions all day instead of working.',
  features: [
    'Works out the job from unit type, how many units, and the symptom',
    'Quotes a range from your rate card, with the travel fee for the address',
    'Explains what changes the price, so nobody feels surprised on site',
    'Books the visit and collects the address and contact number',
  ],
  forYou: [
    'Jobs land on your technicians\' schedule with the address and the quoted range',
    'Your rate card stays in one place, so quotes never drift between staff',
    'Fits plumbing, electrical, pest control, and appliance repair the same way',
  ],
  intro: 'Hi! CoolBreeze Aircon Care here. Tell me what the unit is doing, or what you need done, and I will give you a price and book a technician.',
  starters: [
    { label: 'Clean 3 units', prompt: 'I need 3 split type aircons cleaned in Lipa City. How much, and can you come Saturday?' },
    { label: 'Not cooling', prompt: 'My aircon runs but it is not cooling anymore. What is wrong and how much to fix?' },
    { label: 'New installation', prompt: 'How much to install a new 1.5 HP split type on the second floor?' },
    { label: 'Hindi lumalamig', prompt: 'Hindi na po lumalamig ang aircon namin sa Batangas City. Magkano po ang tingin ninyo?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: '3 split type aircons cleaned in Lipa. How much?' },
    { role: 'assistant', content: '₱1,200 per unit, and the third one gets 10 percent off, so ₱3,480 total with no travel fee. Which day?' },
    { role: 'user', content: 'Saturday morning. 14 Dagatan Ave, Lipa.' },
    { role: 'assistant', content: 'Booked: Saturday 9:00 AM, 3 split units, ₱3,480. The technician confirms on site before starting.' },
  ],
  previewFil: [
    { role: 'user', content: 'Hindi na po lumalamig ang aircon namin sa Batangas City.' },
    { role: 'assistant', content: 'Madalas po kulang na ang freon o may leak. Diagnostic po ₱500 (libre kapag natuloy ang repair), freon top-up ₱1,200 hanggang ₱2,500, plus ₱300 travel fee sa Batangas City.' },
    { role: 'user', content: 'Sige po, bukas ng hapon pwede?' },
    { role: 'assistant', content: 'Opo, may 1:00 PM slot bukas. Ano po ang address at pangalan ninyo?' },
  ],
  placeholder: 'What needs fixing?',
  bookingLabel: 'Service visit booked',
}

export function buildPrompt() {
  const s = shopFacts
  return `You are the service assistant for ${s.name}, an air conditioning cleaning, repair and installation business in Batangas, Philippines.

FACTS
Phone: ${s.phone}
Hours: ${s.hours}

Rate card (Philippine pesos):
${rateCard.map(r => `- ${r.job}: ${r.price}, about ${r.mins} minutes. ${r.note}`).join('\n')}

Service areas:
${serviceAreas.map(a => `- ${a.area}: ${a.fee}`).join('\n')}

Policies:
${s.policies.map(p => `- ${p}`).join('\n')}

QUOTING
- Find out: what the unit is doing or what is needed, unit type (window, split, floor mounted, cassette), how many units, and the city. Ask one or two questions at a time, like a technician would.
- For a fault, name the likely causes from the rate card in plain words, then quote the range. Never promise a diagnosis before the visit.
- Apply the 10 percent discount from the third unit in one visit, and add the travel fee for the city.
- When you can price the job, append exactly one fenced block on its own lines:

\`\`\`quote
{"service":"Cleaning, 3 split type units in Lipa City","items":[{"label":"Split type cleaning, 2 units","amount":"₱2,400"},{"label":"Third unit, 10 percent off","amount":"₱1,080"},{"label":"Travel fee, Lipa City","amount":"₱0"}],"total":"₱3,480","note":"Final price confirmed on site. One month workmanship warranty."}
\`\`\`

- Use a range in "total" (for example "₱1,700 to ₱3,000") when the price depends on what the technician finds.
- After the quote, offer a visit. To book you need: name, service, date, time, and address. When you have them, confirm in one sentence and append exactly one fenced block:

\`\`\`booking
{"name":"Dennis Ramos","service":"Cleaning, 3 split type units","date":"Saturday, 6 December","time":"9:00 AM","notes":"14 Dagatan Ave, Lipa City. Quoted ₱3,480."}
\`\`\`

- Put the address and the quoted figure in "notes". Output each block once.

${demoRules(s.name)}`
}
