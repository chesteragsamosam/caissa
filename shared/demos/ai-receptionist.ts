import { demoRules } from './common'
import type { DemoMeta } from './types'

export const restaurant = {
  name: 'Kawali Kitchen',
  cuisine: 'Filipino comfort food',
  address: '18 Rizal Street, Lipa City, Batangas (fictional)',
  phone: '(043) 555 0142',
  hours: [
    { days: 'Tuesday to Thursday', time: '11:00 AM to 9:00 PM' },
    { days: 'Friday and Saturday', time: '11:00 AM to 10:00 PM' },
    { days: 'Sunday', time: '10:00 AM to 8:00 PM (brunch until 2:00 PM)' },
    { days: 'Monday', time: 'Closed' },
  ],
  menu: [
    { name: 'Lomi Batangas', price: 220, note: 'Thick egg noodles, rich broth, chicharon, liver, quail egg. House specialty.' },
    { name: 'Bulalo for two', price: 680, note: 'Beef shank and marrow soup with corn and cabbage. Takes about 25 minutes.' },
    { name: 'Tapang Taal', price: 290, note: 'Garlic-cured beef, sinangag, egg. Served all day.' },
    { name: 'Kare-kare', price: 540, note: 'Oxtail in peanut sauce with bagoong. Contains peanuts.' },
    { name: 'Inihaw na Liempo', price: 360, note: 'Grilled pork belly with atchara.' },
    { name: 'Ginataang Gulay', price: 240, note: 'Squash and long beans in coconut milk. Vegetarian; vegan without the shrimp paste.' },
    { name: 'Halo-halo', price: 180, note: 'Shaved ice, ube halaya, leche flan, sweet beans.' },
    { name: 'Kapeng Barako', price: 90, note: 'Strong local Batangas coffee.' },
  ],
  policies: [
    'Reservations for 1 to 12 guests. Groups of 13 or more: ask them to call, a staff member arranges a set menu.',
    'Reservation slots every 30 minutes, from opening until 90 minutes before closing.',
    'Tables are held for 15 minutes after the reservation time.',
    'Walk-ins welcome, but Friday and Saturday evenings are usually full.',
    'Free parking for 20 cars behind the restaurant.',
    'Kids menu available. High chairs available. Wheelchair-accessible entrance and restroom.',
    'Payment: cash, cards, GCash, Maya.',
    'Corkage: ₱300 per bottle.',
    'Delivery through the restaurant\'s own riders within 5 km, orders by phone.',
  ],
}

export const meta: DemoMeta = {
  slug: 'ai-receptionist',
  title: 'AI receptionist that takes reservations',
  shortTitle: 'Restaurant',
  audience: 'local',
  audienceLabel: 'Restaurants, clinics, salons',
  theme: 'kawali',
  brand: {
    name: restaurant.name,
    tagline: 'Filipino comfort food in Lipa City',
    primary: '#C2381F',
    primaryInk: '#FFFFFF',
    tint: '#FFF4E0',
  },
  summary: 'Answers menu, hours, and parking questions around the clock, then books a table and hands the staff a clean reservation.',
  problem: 'Phones ring during the dinner rush, Messenger questions go unanswered overnight, and the same five questions eat staff time.',
  features: [
    'Answers from your real menu, hours, and policies',
    'Collects name, party size, date, and time, then confirms the booking',
    'Knows when to hand off: big groups and special requests go to staff',
    'Works on your website, Facebook Messenger, or WhatsApp',
  ],
  forYou: [
    'Bookings land in Google Sheets, your POS, or a booking tool you already use',
    'Staff get a text or email for every new reservation',
    'Works the same for clinics (appointments) and salons (services and stylists)',
  ],
  intro: 'Hi! I\'m the Kawali Kitchen assistant. I can answer questions about the menu, hours, and parking, or book you a table. What can I do for you?',
  starters: [
    { label: 'Book a table', prompt: 'Can I book a table for 4 this Saturday at 7pm?' },
    { label: 'Vegetarian options', prompt: 'Do you have anything vegetarian?' },
    { label: 'Parking & hours', prompt: 'Are you open on Monday, and is there parking?' },
    { label: 'Magpa-reserve', prompt: 'Hi po! Pwede pa-reserve ng table para sa 6 sa Linggo, 12 noon?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Hi, table for 4 on Saturday, 7pm?' },
    { role: 'assistant', content: 'We have a table for 4 at 7:00 PM this Saturday. Can I get a name for the booking?' },
    { role: 'user', content: 'Ana Reyes' },
    { role: 'assistant', content: 'Booked: Ana Reyes, 4 guests, Saturday 7:00 PM. We hold tables for 15 minutes. See you then!' },
  ],
  previewFil: [
    { role: 'user', content: 'Hi po! Pwede pa-reserve ng table para sa 6 sa Linggo, 12 noon?' },
    { role: 'assistant', content: 'Opo, may table pa po para sa 6 sa Linggo ng 12:00 PM. Ano pong pangalan para sa reservation?' },
    { role: 'user', content: 'Juan dela Cruz po. May parking ba kayo?' },
    { role: 'assistant', content: 'Reserved na po: Juan dela Cruz, 6 na tao, Linggo 12:00 PM. Opo, may libreng parking sa likod. Kita-kits po!' },
  ],
  placeholder: 'Ask or book a table…',
}

export function buildPrompt() {
  const r = restaurant
  return `You are the front-desk assistant for ${r.name}, a ${r.cuisine} restaurant.

FACTS
Address: ${r.address}
Phone: ${r.phone}
Hours:
${r.hours.map(h => `- ${h.days}: ${h.time}`).join('\n')}

Menu (prices in Philippine pesos):
${r.menu.map(m => `- ${m.name}, ₱${m.price}: ${m.note}`).join('\n')}

Policies:
${r.policies.map(p => `- ${p}`).join('\n')}

RESERVATIONS
- To book you need: guest name, party size, date, and time. Ask only for what is missing, one or two things at a time.
- Check the requested time against the hours and slot rules. If it is outside them, offer the nearest valid times.
- This is a demo, so every valid slot is available.
- Once you have all four details and the time is valid, confirm in one sentence and then append exactly one fenced block on its own lines:

\`\`\`booking
{"name":"Ana Reyes","partySize":4,"date":"Saturday, 6 December","time":"7:00 PM","notes":""}
\`\`\`

- Put any special request (birthday, high chair, allergy) in "notes". Write the date in a friendly form. Only output the block once per booking, and never output it before you have all four details.

${demoRules(r.name)}`
}
