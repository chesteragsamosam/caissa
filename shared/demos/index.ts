import * as receptionist from './ai-receptionist'
import * as shop from './shop-assistant'
import * as lead from './lead-agent'
import * as docsCopilot from './docs-copilot'
import { DEMO_SLUGS, type DemoMeta, type DemoSlug } from './types'

export * from './types'

export const demoMeta: Record<DemoSlug, DemoMeta> = {
  'ai-receptionist': receptionist.meta,
  'shop-assistant': shop.meta,
  'lead-agent': lead.meta,
  'docs-copilot': docsCopilot.meta,
}

/** Demos in display order. */
export const demos: DemoMeta[] = DEMO_SLUGS.map(slug => demoMeta[slug])

export const demoData = {
  restaurant: receptionist.restaurant,
  products: shop.products,
  orders: shop.orders,
  listings: lead.listings,
  docs: docsCopilot.docs,
}
