import { demoRules } from './common'
import type { DemoMeta } from './types'

export type Product = {
  sku: string
  name: string
  category: string
  price: number
  rating: number
  colors: string[]
  sizes?: string[]
  details: string
  /** Swatch color for the product tile. */
  swatch: string
}

export const products: Product[] = [
  { sku: 'TS-PK28', name: 'Ridgeline 28L Daypack', category: 'Packs', price: 89, rating: 4.7, colors: ['Moss', 'Charcoal'], details: '28 liters, padded 15" laptop sleeve, rain cover included, 1.1 kg. Good for day hikes and commuting.', swatch: '#5F7A4A' },
  { sku: 'TS-PK45', name: 'Summit 45L Trekking Pack', category: 'Packs', price: 169, rating: 4.8, colors: ['Rust', 'Slate'], sizes: ['S/M', 'M/L'], details: '45 liters, adjustable torso, hip-belt pockets, hydration ready. For 2 to 4 day trips.', swatch: '#A5532E' },
  { sku: 'TS-JK01', name: 'Stormshell Rain Jacket', category: 'Jackets', price: 139, rating: 4.6, colors: ['Ocean', 'Black', 'Sun'], sizes: ['XS', 'S', 'M', 'L', 'XL'], details: 'Waterproof 20k/20k membrane, pit zips, packs into its pocket. Runs true to size; size up to layer a fleece.', swatch: '#2D6A8E' },
  { sku: 'TS-JK02', name: 'Loft Down Jacket', category: 'Jackets', price: 189, rating: 4.9, colors: ['Black', 'Clay'], sizes: ['XS', 'S', 'M', 'L', 'XL'], details: '700-fill responsibly sourced down, 310 g, good to about -5°C. Not waterproof; pair with a shell in rain.', swatch: '#3A3A3A' },
  { sku: 'TS-FL01', name: 'Basecamp Fleece', category: 'Jackets', price: 69, rating: 4.5, colors: ['Oat', 'Forest'], sizes: ['S', 'M', 'L', 'XL'], details: 'Midweight recycled fleece, full zip. Relaxed fit.', swatch: '#C9B99A' },
  { sku: 'TS-BT01', name: 'Trailrunner Low Hiking Shoe', category: 'Footwear', price: 129, rating: 4.4, colors: ['Grey/Lime', 'Black'], sizes: ['US 6 to 13, half sizes'], details: 'Lightweight, grippy outsole, not waterproof. Runs half a size small: order half a size up.', swatch: '#8A9A3B' },
  { sku: 'TS-BT02', name: 'Highpass Waterproof Boot', category: 'Footwear', price: 179, rating: 4.7, colors: ['Brown', 'Black'], sizes: ['US 6 to 13, half sizes'], details: 'Waterproof membrane, ankle support, Vibram-style lug sole. True to size. Short break-in.', swatch: '#6B4A33' },
  { sku: 'TS-TN02', name: 'Halfdome 2P Tent', category: 'Camping', price: 249, rating: 4.6, colors: ['Sand'], details: '2-person, 3-season, 2.1 kg, two doors, sets up in about 5 minutes.', swatch: '#D3B67B' },
  { sku: 'TS-SB01', name: 'Ember 0°C Sleeping Bag', category: 'Camping', price: 119, rating: 4.5, colors: ['Teal'], details: 'Synthetic fill, comfort rating 0°C, 1.3 kg, compression sack included.', swatch: '#2F7E7A' },
  { sku: 'TS-HL01', name: 'Beacon Headlamp', category: 'Accessories', price: 39, rating: 4.8, colors: ['Black'], details: '400 lumens, USB-C rechargeable, red night mode, IPX4.', swatch: '#E0A526' },
]

export const orders = [
  { id: 'TS-1042', email: 'demo@example.com', status: 'Shipped', items: 'Stormshell Rain Jacket (M, Ocean)', detail: 'Shipped yesterday with tracking 9400 1000 0000 0000 1042. Estimated delivery in 2 to 3 business days.' },
  { id: 'TS-1043', email: 'demo@example.com', status: 'Processing', items: 'Halfdome 2P Tent, Beacon Headlamp', detail: 'Being packed at the warehouse. Ships within 1 business day.' },
  { id: 'TS-1044', email: 'demo@example.com', status: 'Delivered', items: 'Trailrunner Low Hiking Shoe (US 9)', detail: 'Delivered 3 days ago. Still inside the 30-day return window.' },
]

export const storePolicies = [
  'Free standard shipping on orders over $75; otherwise $6.95. Standard: 3 to 5 business days. Express: $14.95, 1 to 2 business days.',
  'Returns: free within 30 days for unworn items with tags. Worn footwear can be exchanged once for a different size.',
  'Warranty: 2 years on packs, tents, and jackets against manufacturing defects.',
  'Order lookup needs the order number (format TS-1234). In this demo, orders TS-1042, TS-1043, and TS-1044 exist.',
]

export const meta: DemoMeta = {
  slug: 'shop-assistant',
  title: 'Shopping assistant that recommends and tracks orders',
  shortTitle: 'Online store',
  audience: 'ecommerce',
  audienceLabel: 'Online stores',
  theme: 'trail',
  brand: {
    name: 'Trailhead Supply Co.',
    tagline: 'Outdoor gear that goes the distance',
    primary: '#F26A21',
    primaryInk: '#14201A',
    tint: '#EDE6D6',
  },
  summary: 'Helps shoppers pick the right product and size, answers shipping and return questions, and looks up orders without a support ticket.',
  problem: 'Shoppers leave when they can\'t tell which product fits, and "where is my order?" emails take over the support inbox.',
  features: [
    'Recommends products from your live catalog, with product cards',
    'Gives sizing and fit advice from your own product notes',
    'Looks up order status by order number',
    'Answers shipping, returns, and warranty questions from your policies',
  ],
  forYou: [
    'Connects to Shopify, WooCommerce, or your own store API',
    'Order lookups come from your order system, with checks on who is asking',
    'Weekly report of what shoppers ask about and can\'t find',
  ],
  intro: 'Hey! I\'m the Trailhead assistant. Tell me what you\'re planning and I\'ll help you find the right gear, or give me an order number to check on it.',
  starters: [
    { label: 'Gear for a rainy hike', prompt: 'I\'m doing a rainy day hike next week. What should I get?' },
    { label: 'Shoe sizing', prompt: 'I wear US 9 in sneakers. What size Trailrunner should I get?' },
    { label: 'Track an order', prompt: 'Where is my order TS-1042?' },
    { label: 'Jacket para sa ulan', prompt: 'Ano pong magandang jacket pang-hiking kapag umuulan?', lang: 'fil' },
  ],
  preview: [
    { role: 'user', content: 'Rainy day hike next week. What do I need?' },
    { role: 'assistant', content: 'Stay dry with the Stormshell Rain Jacket ($139) and the Highpass Waterproof Boot ($179). Want help with sizes?' },
    { role: 'user', content: 'Where\'s order TS-1042?' },
    { role: 'assistant', content: 'It shipped yesterday and should arrive in 2 to 3 business days.' },
  ],
  previewFil: [
    { role: 'user', content: 'Ano pong magandang jacket pang-hiking kapag umuulan?' },
    { role: 'assistant', content: 'Swak po ang **Stormshell Rain Jacket** ($139): waterproof at kasya pa sa sarili nitong bulsa. Anong size po kayo?' },
    { role: 'user', content: 'Medium po. Nasaan na pala order ko, TS-1043?' },
    { role: 'assistant', content: 'Pinapack na po ang TS-1043 sa warehouse at maipapadala within 1 business day.' },
  ],
  placeholder: 'Ask about gear or an order…',
}

export function buildPrompt() {
  return `You are the shopping assistant for ${meta.brand.name}, an online outdoor gear store. Prices are in US dollars.

CATALOG
${products.map(p => `- ${p.sku} | ${p.name} | ${p.category} | $${p.price} | rating ${p.rating} | colors: ${p.colors.join(', ')}${p.sizes ? ` | sizes: ${p.sizes.join(', ')}` : ''} | ${p.details}`).join('\n')}

ORDERS (demo data)
${orders.map(o => `- ${o.id}: ${o.status}. Items: ${o.items}. ${o.detail}`).join('\n')}

POLICIES
${storePolicies.map(p => `- ${p}`).join('\n')}

BEHAVIOR
- When recommending, pick at most 3 products that truly fit what the shopper said. Ask one clarifying question if the need is unclear.
- Whenever you recommend specific products, append exactly one fenced block on its own lines listing their SKUs, most relevant first:

\`\`\`products
["TS-JK01","TS-BT02"]
\`\`\`

- Only use SKUs from the catalog. Don't list the products' full details again in text; the page shows product cards from the block.
- For order questions, ask for the order number if missing. If the number is not in the order list, say you can't find it and suggest checking the confirmation email.
- Never promise discounts or stock that isn't stated.

${demoRules(meta.brand.name)}`
}
