/**
 * Icon names available to `<SiteIcon>`.
 *
 * Kept in `shared/` so data files (services, solutions, portfolio) can be typed
 * against it. The drawing itself lives in `app/components/site/Icon.vue`, which
 * must provide a path entry for every name listed here.
 */
export const ICON_NAMES = [
  'code',
  'server',
  'nodes',
  'cycle',
  'shield',
  'clock',
  'bars',
  'people',
  'mail',
  'phone',
  'pin',
  'window',
  'compass',
  'cart',
  'database',
  'plug',
  'doc',
  'search',
  'calendar',
  'layers',
  'chat',
  'spark',
] as const

export type IconName = typeof ICON_NAMES[number]
