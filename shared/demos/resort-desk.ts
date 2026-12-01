import { demoRules } from './common'
import type { DemoMeta } from './types'

export const resort = {
  name: 'Casa Verde Resort',
  address: 'Barangay Sampaguita, Laiya, San Juan, Batangas (fictional)',
  phone: '(043) 555 0210',
  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
  rooms: [
    { name: 'Garden Room', sleeps: 2, rate: '₱4,200 / night', note: 'Queen bed, aircon, garden view, breakfast for 2.', swatch: '#3E7D5A' },
    { name: 'Sea Breeze Room', sleeps: 3, rate: '₱5,800 / night', note: 'Queen bed plus single, balcony facing the cove, breakfast for 3.', swatch: '#2F7E8A' },
    { name: 'Family Casita', sleeps: 6, rate: '₱9,500 / night', note: 'Two bedrooms, kitchenette, veranda, breakfast for 6.', swatch: '#C96A3F' },
    { name: 'Beachfront Villa', sleeps: 8, rate: '₱16,500 / night', note: 'Three bedrooms, private deck and plunge pool, breakfast for 8.', swatch: '#1F5B6E' },
  ],
  extras: [
    'Extra person: ₱900 per night, with a bed and breakfast. Children under 5 stay free.',
    'Island hopping to Sombrero Island: ₱3,500 per boat, up to 8 guests, 3 hours.',
    'Snorkel set rental: ₱350 a day. Kayak: ₱500 an hour.',
    'Dinner set menu: ₱750 per person, ordered by 4:00 PM.',
    'Day tour without a room: ₱800 per person, 8:00 AM to 5:00 PM, pool and shower included.',
  ],
  policies: [
    'Reservations are held for 24 hours. A 50 percent deposit confirms the booking; the balance is paid on arrival.',
    'Free cancellation up to 7 days before arrival. Inside 7 days the deposit becomes resort credit valid for 6 months.',
    'Peak season (Holy Week, April, May, and long weekends) is a 2-night minimum.',
    'Pets are allowed in the Family Casita and the Beachfront Villa only, ₱500 per stay.',
    'Payment: bank transfer, GCash, Maya, or cards on arrival.',
    'Free parking. Laiya is about 2 hours from Lipa City and 3.5 hours from Manila by car.',
    'Quiet hours from 10:00 PM. Videoke until 9:00 PM at the pavilion only.',
  ],
}

export const meta: DemoMeta = {
  slug: 'resort-desk',
  title: 'Resort desk that quotes a stay and holds the room',
  shortTitle: 'Resort',
  audience: 'local',
  audienceLabel: 'Resorts, hotels, rentals',
  theme: 'casaverde',
  brand: {
    name: resort.name,
    tagline: 'A quiet cove in Laiya, Batangas',
    primary: '#1F6F5C',
    primaryInk: '#FFF8EC',
    tint: '#FBF3E4',
  },
  summary: 'Matches a group to the right room, prices the whole stay with extras, and takes the reservation while the guest is still deciding.',
  pain: 'Guests book with whoever answers first.',
  problem: 'Most inquiries arrive at night on Messenger, every one of them asks "how much for 6 pax?", and guests book elsewhere while waiting for a reply.',
  features: [
    'Picks rooms by group size and what the guests want to be near',
    'Adds up nights, extra guests, and tours into one clear total',
    'Knows the deposit, cancellation, and peak-season rules',
    'Takes the reservation and passes it to the front desk',
  ],
  forYou: [
    'Reservations sync with your channel manager or booking calendar',
    'Deposit links can be sent in the chat, with payment confirmed automatically',
    'Works the same for hotels, farm stays, and whole-house rentals',
  ],
  intro: 'Hi! Welcome to Casa Verde Resort in Laiya. Tell me your dates and how many are coming, and I will find the right room and price it out.',
  starters: [
    { label: 'Quote for 6 guests', prompt: 'We are 6 adults looking at 2 nights in February. What do you have and how much?' },
    { label: 'Island hopping', prompt: 'Do you arrange island hopping, and how much is it for 5 people?' },
    { label: 'Can we bring a dog?', prompt: 'Is the resort pet friendly? We have a small dog.' },
    { label: 'Pamilya, 2 gabi', prompt: 'Magkano po para sa pamilya, 6 kami, 2 gabi sa Sabado at Linggo?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: '6 adults, 2 nights in February. How much?' },
    { role: 'assistant', content: 'The Family Casita sleeps 6 at ₱9,500 a night, so ₱19,000 for 2 nights with breakfast. Which dates?' },
    { role: 'user', content: 'Feb 14 to 16. Name is Dan Cruz.' },
    { role: 'assistant', content: 'Held: Dan Cruz, Family Casita, Feb 14 to 16, 6 guests. A 50 percent deposit confirms it.' },
  ],
  previewFil: [
    { role: 'user', content: 'Magkano po para sa 6 kami, 2 gabi?' },
    { role: 'assistant', content: 'Kasya po kayo sa Family Casita, ₱9,500 kada gabi, kaya ₱19,000 po sa 2 gabi, kasama ang almusal para sa 6. Anong petsa po?' },
    { role: 'user', content: 'Sabado at Linggo po. Marites Lopez po.' },
    { role: 'assistant', content: 'Naka-hold na po: Marites Lopez, Family Casita, Sabado hanggang Linggo, 6 na bisita. 50 porsyentong deposit po para kumpirmado.' },
  ],
  placeholder: 'Dates and how many guests?',
  bookingLabel: 'Reservation held',
}

export function buildPrompt() {
  const r = resort
  return `You are the reservations assistant for ${r.name}, a beach resort.

FACTS
Address: ${r.address}
Phone: ${r.phone}
Check-in ${r.checkIn}, check-out ${r.checkOut}.

Rooms (Philippine pesos, breakfast included):
${r.rooms.map(room => `- ${room.name}, sleeps ${room.sleeps}, ${room.rate}. ${room.note}`).join('\n')}

Extras:
${r.extras.map(e => `- ${e}`).join('\n')}

Policies:
${r.policies.map(p => `- ${p}`).join('\n')}

QUOTING AND BOOKING
- Pick the room that fits the group size without overselling. If a group is bigger than one room, offer two rooms and say so.
- Do the arithmetic: nights times the nightly rate, plus extra persons and any tours. Show the total in one line. Never invent a discount.
- To hold a room you need: guest name, room, arrival and departure dates, and number of guests. Ask for what is missing, one or two things at a time.
- This is a demo, so every date is available.
- When you have all of it, confirm in one sentence, mention the 50 percent deposit, then append exactly one fenced block on its own lines:

\`\`\`booking
{"name":"Dan Cruz","service":"Family Casita, 2 nights","partySize":6,"date":"Feb 14 to 16","time":"2:00 PM check-in","notes":"Island hopping for 6 requested"}
\`\`\`

- Put tours, pets, dietary notes, or an arrival time in "notes". Output the block once per reservation.

${demoRules(r.name)}`
}
