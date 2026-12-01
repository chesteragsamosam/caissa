import { computed, onMounted, onUnmounted, ref, type Ref } from 'vue'

/*
  The pets float over the whole page, so what sits behind them changes as they
  move: white paper, Cloud panels, navy sections, the brand-blue hero board.
  This composable reads that ground every tick and answers two questions:

  1. Is the ground dark? The pets' outside parts (antenna, node, cheeks) and
     their speech bubble flip to light brand tints so they never sink into it.
  2. How much of the pet is sitting on text or controls? The more it covers,
     the more it fades, so reading and clicking always win.
*/

export interface SurfaceOptions {
  posX: Ref<number>
  posY: Ref<number>
  /** Visual half-width of the pet in CSS pixels. */
  radius?: Ref<number> | number
  /** Probe the speech bubble too, but only while one is showing. */
  hasBubble?: Ref<boolean>
  /** Opacity with nothing important underneath. */
  clearOpacity?: number
  /** Opacity when the pet covers content completely. */
  coveredOpacity?: number
}

/* Anything a visitor reads, clicks, or types into. */
const CONTENT_SELECTOR = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'li', 'dt', 'dd', 'blockquote', 'figcaption', 'code', 'pre',
  'th', 'td', 'strong', 'em', 'label', 'legend', 'summary',
  'a', 'button', 'input', 'textarea', 'select', 'img', 'video',
  '[role="button"]', '[role="link"]', '[role="tab"]', '[contenteditable="true"]',
].join(', ')

/* Below this the ground counts as dark, above it as light. The gap between the
   two keeps the pets from flickering while they drift along an edge. */
const DARK_ENTER = 0.38
const DARK_EXIT = 0.55

const PROBE_INTERVAL = 140

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (value: number) => {
    const c = value / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function parseBackground(color: string): { luminance: number, alpha: number } | null {
  const parts = color.match(/-?\d*\.?\d+/g)
  if (!parts || parts.length < 3) return null
  const [r, g, b] = parts.map(Number) as [number, number, number]
  const alpha = parts.length > 3 ? Number(parts[3]) : 1
  return { luminance: relativeLuminance(r, g, b), alpha }
}

/*
  Walks the stack under one point, front to back, for the first background that
  actually covers the ground. A background image gives no colour to read, so
  the site's own `.on-dark` convention answers for it; anything still unknown
  returns null and is left out of the average.
*/
function groundLuminanceAt(stack: Element[]): number | null {
  for (const element of stack) {
    const style = getComputedStyle(element)
    const background = parseBackground(style.backgroundColor)

    if (background && background.alpha >= 0.5) return background.luminance

    if (style.backgroundImage !== 'none') {
      if (element.closest('.on-dark')) return 0.05
      return background && background.alpha > 0 ? background.luminance : null
    }
  }

  return null
}

export function usePetSurface({
  posX,
  posY,
  radius = 26,
  hasBubble,
  clearOpacity = 0.92,
  coveredOpacity = 0.3,
}: SurfaceOptions) {
  /** Fraction of the pet's probes that land on text or a control. */
  const coverage = ref(0)
  const isDarkGround = ref(false)

  let timer: ReturnType<typeof setInterval> | null = null
  let frame: number | null = null

  const opacity = computed(
    () => clearOpacity - (clearOpacity - coveredOpacity) * coverage.value,
  )

  function probePoints(): Array<[number, number]> {
    const r = typeof radius === 'number' ? radius : radius.value
    const points: Array<[number, number]> = []

    for (const dy of [-r * 0.6, 0, r * 0.6]) {
      for (const dx of [-r, 0, r]) {
        points.push([posX.value + dx, posY.value + dy])
      }
    }

    if (hasBubble?.value) {
      for (const dx of [-r * 1.6, 0, r * 1.6]) {
        points.push([posX.value + dx, posY.value - r * 1.5])
      }
    }

    return points
  }

  function measure() {
    if (document.hidden) return

    const points = probePoints()
    const width = window.innerWidth
    const height = window.innerHeight

    let probed = 0
    let covered = 0
    let luminanceTotal = 0
    let luminanceSamples = 0

    for (const [x, y] of points) {
      if (x < 0 || y < 0 || x > width || y > height) continue
      probed++

      // The pets are pointer-events-none, so they never shadow their own probes.
      const stack = document.elementsFromPoint(x, y)
      if (stack[0]?.closest(CONTENT_SELECTOR)) covered++

      const luminance = groundLuminanceAt(stack)
      if (luminance !== null) {
        luminanceTotal += luminance
        luminanceSamples++
      }
    }

    if (probed === 0) return

    coverage.value = covered / probed

    if (luminanceSamples > 0) {
      const average = luminanceTotal / luminanceSamples
      if (isDarkGround.value ? average > DARK_EXIT : average < DARK_ENTER) {
        isDarkGround.value = !isDarkGround.value
      }
    }
  }

  function scheduleMeasure() {
    if (frame !== null) return
    frame = requestAnimationFrame(() => {
      frame = null
      measure()
    })
  }

  onMounted(() => {
    measure()
    timer = setInterval(scheduleMeasure, PROBE_INTERVAL)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
    if (frame !== null) cancelAnimationFrame(frame)
  })

  return { coverage, isDarkGround, opacity }
}
