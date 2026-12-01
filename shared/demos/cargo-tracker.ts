import { demoRules } from './common'
import type { DemoMeta } from './types'

export type Shipment = {
  reference: string
  state: string
  service: string
  from: string
  to: string
  weight: string
  steps: { label: string, at: string, done: boolean }[]
  note: string
}

export const shipments: Shipment[] = [
  {
    reference: 'BCX-77301',
    state: 'In transit',
    service: 'Sea cargo, door to door',
    from: 'Lipa City, Batangas',
    to: 'Cebu City',
    weight: '18 kg, 1 balikbayan box',
    steps: [
      { label: 'Picked up in Lipa City', at: '28 Nov', done: true },
      { label: 'Received at Batangas hub', at: '28 Nov', done: true },
      { label: 'Loaded on vessel', at: '29 Nov', done: true },
      { label: 'Arrived at Cebu hub', at: '1 Dec', done: true },
      { label: 'Out for delivery', at: 'Expected 2 Dec', done: false },
    ],
    note: 'On schedule. The rider calls the consignee before delivery.',
  },
  {
    reference: 'BCX-77418',
    state: 'Held, address needs confirming',
    service: 'Air freight, 2 to 3 days',
    from: 'Makati',
    to: 'Davao City',
    weight: '4.2 kg, 1 parcel',
    steps: [
      { label: 'Picked up in Makati', at: '29 Nov', done: true },
      { label: 'Flown to Davao', at: '30 Nov', done: true },
      { label: 'Delivery attempted, nobody at the address', at: '1 Dec', done: true },
      { label: 'Second attempt once the address is confirmed', at: 'Waiting', done: false },
    ],
    note: 'The consignee has to confirm the landmark or give a new address. Parcels are held free for 5 days, then ₱80 a day.',
  },
  {
    reference: 'BCX-77102',
    state: 'Delivered',
    service: 'Sea cargo, door to door',
    from: 'Lipa City, Batangas',
    to: 'Iloilo City',
    weight: '24 kg, 1 balikbayan box',
    steps: [
      { label: 'Picked up in Lipa City', at: '18 Nov', done: true },
      { label: 'Loaded on vessel', at: '19 Nov', done: true },
      { label: 'Arrived at Iloilo hub', at: '23 Nov', done: true },
      { label: 'Delivered, received by R. Fajardo', at: '24 Nov', done: true },
    ],
    note: 'Proof of delivery was signed on 24 Nov. Claims for damage are filed within 7 days of delivery.',
  },
]

export const lanes = [
  { lane: 'Luzon to Luzon', service: 'Trucking, 1 to 2 days', rate: '₱480 for the first 10 kg, ₱28 per extra kg' },
  { lane: 'Luzon to Visayas', service: 'Sea cargo, 4 to 6 days', rate: '₱950 for a small box (up to 20 kg), ₱1,450 medium (up to 40 kg), ₱1,950 large (up to 60 kg)' },
  { lane: 'Luzon to Mindanao', service: 'Sea cargo, 6 to 9 days', rate: '₱1,150 small, ₱1,650 medium, ₱2,250 large' },
  { lane: 'Anywhere in the Philippines', service: 'Air freight, 2 to 3 days', rate: '₱320 per kg, minimum 3 kg' },
  { lane: 'Pallet freight (Luzon)', service: 'Trucking, 2 days', rate: '₱4,500 per pallet up to 300 kg' },
]

export const courier = {
  name: 'Bayan Cargo Express',
  phone: '(043) 555 0199',
  hours: 'Pickups Monday to Saturday, 8:00 AM to 7:00 PM. Hub counters until 8:00 PM.',
  policies: [
    'Tracking numbers look like BCX-12345. In this demo, BCX-77301, BCX-77418, and BCX-77102 exist.',
    'Free pickup for shipments over ₱800, otherwise ₱150 within the city.',
    'Insurance is 1 percent of the declared value, minimum ₱100. Without it, liability is capped at ₱2,000 per shipment.',
    'Not accepted: cash, jewelry, firearms, live animals, aerosols, lithium batteries shipped loose, perishables without prior arrangement.',
    'Claims for loss or damage are filed within 7 days of delivery, with photos and the proof of delivery.',
    'Remote island and mountain barangays can add 1 to 3 days and a ₱200 handling fee.',
    'Volumetric weight (length x width x height in cm, divided by 6,000) applies to air freight when it is heavier than the actual weight.',
  ],
}

export const meta: DemoMeta = {
  slug: 'cargo-tracker',
  title: 'Logistics agent that tracks shipments and quotes lanes',
  shortTitle: 'Cargo',
  audience: 'ecommerce',
  audienceLabel: 'Logistics, couriers, delivery',
  theme: 'bayan',
  brand: {
    name: courier.name,
    tagline: 'Door to door across the Philippines',
    primary: '#1B2A3A',
    primaryInk: '#FFD23F',
    tint: '#F2F4F7',
  },
  summary: 'Answers "where is my box?" with the real timeline, quotes a lane by weight and destination, and explains what cannot be shipped before it reaches the counter.',
  pain: '"Where is my box?", all day, every day.',
  problem: 'Tracking questions arrive all day, each one needs a staff member to open the system, and held parcels sit for days because nobody chased the address.',
  features: [
    'Looks up a shipment and shows the timeline, not just a status word',
    'Says what the customer has to do when a parcel is held',
    'Quotes rates by lane, weight, and box size, including volumetric weight',
    'Explains prohibited items, insurance, and how to file a claim',
  ],
  forYou: [
    'Connects to your tracking system, with checks on who is asking before details are shared',
    'Held and failed deliveries can trigger a follow-up message automatically',
    'The same build answers in Messenger, Viber, and on your website',
  ],
  intro: 'Hello! Bayan Cargo Express here. Give me a tracking number (like BCX-77301) and I will check it, or tell me where you are shipping and I will quote it.',
  starters: [
    { label: 'Track a box', prompt: 'Where is my shipment BCX-77301?' },
    { label: 'Why is it held?', prompt: 'My tracking BCX-77418 says held. What do I need to do?' },
    { label: 'Rate to Cebu', prompt: 'How much to send a 25 kg box from Lipa to Cebu, and how long does it take?' },
    { label: 'Pwede ba ipadala?', prompt: 'Pwede po bang ipadala ang laptop at powerbank sa Davao?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Where is BCX-77301?' },
    { role: 'assistant', content: 'It reached the Cebu hub on 1 Dec and is out for delivery on 2 Dec. The rider calls before dropping it off.' },
    { role: 'user', content: 'How much for another 25 kg box to Cebu?' },
    { role: 'assistant', content: 'A medium box up to 40 kg to Visayas is ₱1,450, 4 to 6 days, with free pickup.' },
  ],
  previewFil: [
    { role: 'user', content: 'Pwede po bang ipadala ang laptop at powerbank sa Davao?' },
    { role: 'assistant', content: 'Ang laptop po pwede, pero ang nakahiwalay na powerbank o lithium battery ay hindi po namin matatanggap. Pwede po itong isama sa loob ng laptop bag kung nakakabit na sa device.' },
    { role: 'user', content: 'Magkano po ang 5 kg papuntang Davao?' },
    { role: 'assistant', content: 'Sa air freight po, ₱320 kada kilo, kaya ₱1,600 para sa 5 kg, 2 hanggang 3 araw. Sea cargo po ay ₱1,150 para sa small box.' },
  ],
  placeholder: 'Tracking number or destination…',
}

export function buildPrompt() {
  const c = courier
  return `You are the customer service assistant for ${c.name}, a Philippine cargo and courier company.

FACTS
Phone: ${c.phone}
Hours: ${c.hours}

Rates by lane (Philippine pesos):
${lanes.map(l => `- ${l.lane} | ${l.service} | ${l.rate}`).join('\n')}

Policies:
${c.policies.map(p => `- ${p}`).join('\n')}

SHIPMENTS (demo data)
${shipments.map(s => `- ${s.reference}: ${s.state}. ${s.service}, ${s.from} to ${s.to}, ${s.weight}. Timeline: ${s.steps.map(st => `${st.label} (${st.at})`).join(' > ')}. ${s.note}`).join('\n')}

TRACKING
- If the customer gives a tracking number from the list, say in one or two sentences where it is and what happens next, then append exactly one fenced block on its own lines:

\`\`\`status
{"reference":"BCX-77301","state":"In transit","steps":[{"label":"Picked up in Lipa City","at":"28 Nov","done":true},{"label":"Arrived at Cebu hub","at":"1 Dec","done":true},{"label":"Out for delivery","at":"Expected 2 Dec","done":false}],"note":"On schedule. The rider calls before delivery."}
\`\`\`

- Copy the steps from the shipment above, in order, with "done" set as given. Never invent a step or a date.
- If the number is not in the list, say you cannot find it and ask them to check the receipt, or offer the hotline.
- If a shipment is held, lead with what the customer has to do.

QUOTING
- Find out the origin, the destination, and the weight or box size. Then quote from the lane table and append exactly one fenced block:

\`\`\`quote
{"service":"Lipa City to Cebu City, sea cargo","items":[{"label":"Medium box, up to 40 kg","amount":"₱1,450"},{"label":"Pickup","amount":"Free over ₱800"}],"total":"₱1,450","note":"4 to 6 days. Insurance is 1 percent of declared value, minimum ₱100."}
\`\`\`

- Mention volumetric weight for air freight only when the parcel is bulky and light.
- Never quote a lane that is not in the table, and never promise a delivery date for a shipment that has not been picked up.

${demoRules(c.name)}`
}
