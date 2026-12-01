import * as receptionist from './ai-receptionist'
import * as clinic from './clinic-desk'
import * as resort from './resort-desk'
import * as aircon from './aircon-quote'
import * as school from './school-advisor'
import * as shop from './shop-assistant'
import * as cargo from './cargo-tracker'
import * as docsCopilot from './docs-copilot'
import * as policy from './policy-copilot'
import * as helpdesk from './it-helpdesk'
import * as lead from './lead-agent'
import * as hr from './hr-screener'
import { DEMO_SLUGS, type DemoMeta, type DemoSlug } from './types'

export * from './types'

export const demoMeta: Record<DemoSlug, DemoMeta> = {
  'ai-receptionist': receptionist.meta,
  'clinic-desk': clinic.meta,
  'resort-desk': resort.meta,
  'aircon-quote': aircon.meta,
  'school-advisor': school.meta,
  'shop-assistant': shop.meta,
  'cargo-tracker': cargo.meta,
  'docs-copilot': docsCopilot.meta,
  'policy-copilot': policy.meta,
  'it-helpdesk': helpdesk.meta,
  'lead-agent': lead.meta,
  'hr-screener': hr.meta,
}

/** Demos in display order. */
export const demos: DemoMeta[] = DEMO_SLUGS.map(slug => demoMeta[slug])

/** The content each fictional website is built from. */
export const demoData = {
  restaurant: receptionist.restaurant,
  clinic: clinic.clinic,
  resort: resort.resort,
  rateCard: aircon.rateCard,
  serviceAreas: aircon.serviceAreas,
  programs: school.programs,
  products: shop.products,
  orders: shop.orders,
  shipments: cargo.shipments,
  lanes: cargo.lanes,
  docs: docsCopilot.docs,
  policyDocs: policy.policyDocs,
  runbook: helpdesk.runbook,
  priorities: helpdesk.deskFacts.priorities,
  listings: lead.listings,
  roles: hr.roles,
}
