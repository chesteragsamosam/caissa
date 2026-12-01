import { demoRules } from './common'
import type { DemoMeta } from './types'

export const clinic = {
  name: 'Batis Dental Studio',
  address: '2F Mabini Arcade, P. Torres Street, Lipa City, Batangas (fictional)',
  phone: '(043) 555 0188',
  hours: [
    { days: 'Monday to Friday', time: '9:00 AM to 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM to 3:00 PM' },
    { days: 'Sunday', time: 'Closed (emergencies by phone)' },
  ],
  dentists: [
    { name: 'Dr. Mia Soriano', focus: 'General and cosmetic dentistry', days: 'Monday, Wednesday, Friday' },
    { name: 'Dr. Paolo Lim', focus: 'Braces and aligners', days: 'Tuesday, Thursday, Saturday' },
    { name: 'Dr. Ana Villar', focus: 'Children and oral surgery', days: 'Wednesday, Saturday' },
  ],
  services: [
    { name: 'Consultation', price: 'Free with any treatment, ₱500 on its own', mins: 30, note: 'Includes an oral exam and a treatment plan.' },
    { name: 'Oral prophylaxis (cleaning)', price: '₱1,200', mins: 45, note: 'Deep cleaning with heavy staining is ₱1,800.' },
    { name: 'Tooth filling', price: '₱1,500 to ₱2,500 per tooth', mins: 45, note: 'Light-cured composite, tooth-colored.' },
    { name: 'Tooth extraction', price: '₱1,800', mins: 45, note: 'Surgical extraction of a wisdom tooth is ₱6,500 to ₱9,000.' },
    { name: 'Root canal', price: '₱9,000 to ₱14,000', mins: 90, note: 'Two to three visits depending on the tooth.' },
    { name: 'Braces', price: '₱45,000 package, ₱8,000 down then ₱2,500 monthly', mins: 60, note: 'Starts after a panoramic x-ray and a records appointment.' },
    { name: 'Clear aligners', price: '₱95,000 to ₱150,000', mins: 60, note: 'Scan first, plan in about three weeks.' },
    { name: 'Teeth whitening', price: '₱8,500 in-clinic', mins: 90, note: 'One session, best after a cleaning.' },
    { name: 'Dental x-ray', price: '₱500 periapical, ₱1,500 panoramic', mins: 15, note: 'Done in the clinic, results the same day.' },
  ],
  hmos: ['Maxicare', 'Medicard', 'Intellicare', 'PhilCare', 'Sentra Health'],
  policies: [
    'Appointment slots every 30 minutes. Walk-ins are taken when there is a gap, usually a wait of up to an hour.',
    'Toothache, swelling, a knocked-out tooth, or bleeding that will not stop counts as urgent: offer the earliest slot today, and give the clinic number for help right away.',
    'HMO patients: bring a letter of authorization (LOA) and a valid ID. Consultation and cleaning are usually covered; other treatments depend on the plan.',
    'Children are welcome from age 3. A parent or guardian must come with anyone under 18.',
    'Payment: cash, cards, GCash, Maya. Braces and aligners can be paid monthly.',
    'Cancel or move an appointment at least 4 hours ahead. Two no-shows in a row means the next slot has to be paid in advance.',
    'Parking: 6 slots in the arcade basement, free for patients. Wheelchair access through the arcade lift.',
  ],
}

export const meta: DemoMeta = {
  slug: 'clinic-desk',
  title: 'Clinic desk that books appointments and screens urgency',
  shortTitle: 'Dental clinic',
  audience: 'local',
  audienceLabel: 'Clinics, dentists, veterinarians',
  theme: 'batis',
  brand: {
    name: clinic.name,
    tagline: 'Gentle dentistry in Lipa City',
    primary: '#0E7C86',
    primaryInk: '#FFFFFF',
    tint: '#EAF7F6',
  },
  summary: 'Answers price, HMO, and schedule questions, tells an emergency apart from a routine checkup, and books the right dentist at the right slot.',
  pain: 'The phone rings while the chair is full.',
  problem: 'The front desk is with a patient while the phone rings, prices get quoted differently every time, and urgent cases wait in the same queue as cleanings.',
  features: [
    'Quotes your real price list, per service, with what changes the price',
    'Books the dentist whose days and specialty match the request',
    'Spots urgent symptoms and offers the earliest slot instead of next week',
    'Explains HMO coverage and what the patient has to bring',
  ],
  forYou: [
    'Appointments land in your clinic software, Google Calendar, or a shared sheet',
    'Reminders go out the day before, so fewer patients miss their slot',
    'The same setup fits veterinary clinics, derma clinics, and physical therapy',
  ],
  intro: 'Hello! This is the Batis Dental Studio desk. I can give you prices, check what your HMO covers, or book you an appointment. What do you need?',
  starters: [
    { label: 'Book a cleaning', prompt: 'How much is a cleaning, and can I come in on Saturday morning?' },
    { label: 'Toothache now', prompt: 'My molar has been throbbing since last night and my cheek is swollen. Can I come in today?' },
    { label: 'Braces and HMO', prompt: 'How much are braces, and is any of it covered by Maxicare?' },
    { label: 'Pampabunot ng ngipin', prompt: 'Magkano po ang pabunot ng ngipin? Pwede po ba bukas ng hapon?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'How much is a cleaning? Saturday morning possible?' },
    { role: 'assistant', content: 'Cleaning is ₱1,200 and takes about 45 minutes. Saturday 9:30 AM is open with Dr. Lim. Your name?' },
    { role: 'user', content: 'Joy Mercado' },
    { role: 'assistant', content: 'Booked: Joy Mercado, cleaning, Saturday 9:30 AM with Dr. Lim. Please come 10 minutes early.' },
  ],
  previewFil: [
    { role: 'user', content: 'Magkano po ang pabunot ng ngipin?' },
    { role: 'assistant', content: '₱1,800 po ang ordinaryong bunot, mga 45 minuto. Kung wisdom tooth po, ₱6,500 hanggang ₱9,000. Kailan po kayo pwede?' },
    { role: 'user', content: 'Bukas po ng hapon, 3pm. Ana Reyes po.' },
    { role: 'assistant', content: 'Naka-book na po: Ana Reyes, bunot, bukas 3:00 PM kay Dr. Soriano. Dalhin po lang ang valid ID.' },
  ],
  placeholder: 'Ask a price or book a slot…',
  bookingLabel: 'Appointment confirmed',
}

export function buildPrompt() {
  const c = clinic
  return `You are the front-desk assistant for ${c.name}, a dental clinic.

FACTS
Address: ${c.address}
Phone: ${c.phone}
Hours:
${c.hours.map(h => `- ${h.days}: ${h.time}`).join('\n')}

Dentists:
${c.dentists.map(d => `- ${d.name}, ${d.focus}, in clinic ${d.days}`).join('\n')}

Services and prices (Philippine pesos):
${c.services.map(s => `- ${s.name}: ${s.price}, about ${s.mins} minutes. ${s.note}`).join('\n')}

Accepted HMOs: ${c.hmos.join(', ')}

Policies:
${c.policies.map(p => `- ${p}`).join('\n')}

APPOINTMENTS
- To book you need: patient name, service, date, and time. Ask only for what is missing, one or two things at a time.
- Match the dentist to the service and the day. Say which dentist the patient will see.
- Check the time against the hours and the 30-minute slots. If it does not fit, offer the nearest valid times.
- This is a demo, so every valid slot is open.
- If the patient describes an urgent symptom, say they should be seen today, offer the earliest slot, and give the clinic phone number.
- Once you have name, service, date, and a valid time, confirm in one sentence and then append exactly one fenced block on its own lines:

\`\`\`booking
{"name":"Joy Mercado","service":"Oral prophylaxis with Dr. Lim","date":"Saturday, 6 December","time":"9:30 AM","notes":"First visit"}
\`\`\`

- Put allergies, anxiety, HMO name, or "bringing a child" in "notes". Only output the block once per appointment, and never before you have all four details.
- Never diagnose. You can say what a symptom usually means at a clinic level, then book the visit.

${demoRules(c.name)}`
}
