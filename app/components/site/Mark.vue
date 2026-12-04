<script setup lang="ts">
// The Board Core mark: a C with a chessboard core and a circuit line.
//
// Geometry matches the final mark on the CAISSA logo canvas: the trace starts
// at the board's edge (x=73) rather than running under it, and the node is a
// ring with a filled centre.
//
// The mark is drawn in parts so each can move on its own:
//   body   the navy inner ring, a stroked arc (so it can be drawn on)
//   shell  the blue outer C with its notches, as one even-odd path
//   trace  the cyan circuit line, dashed so it can be drawn on
//   pawn   the node at the end of the trace
//   board  the four squares, clipped to the counter so they slide in hidden
// At rest every part sits at its finished position, so the static mark is the
// logo exactly: animation only ever layers on top, and nothing can leave a
// visitor looking at a half-built mark.
//
// `reversed` is the version for navy grounds (blue ring, Cloud notches).
// Always decorative here: the wordmark or link label next to it names it.
const props = withDefaults(defineProps<{
  size?: number
  reversed?: boolean
  /**
   * none      static (the default)
   * reveal    assembles when scrolled into view, and again on each re-entry
   * assemble  assembles once, immediately on mount, with no observer. For
   *           places the mark is known to be visible the moment it appears,
   *           such as the page loader. Remount (a changing :key) replays it.
   * scroll    never assembles: stays whole while the two rings spin against
   *           each other with the page, and the four board squares slide from
   *           cell to cell as it goes
   */
  motion?: 'none' | 'reveal' | 'assemble' | 'scroll'
}>(), { size: 32, reversed: false, motion: 'none' })

// Each instance needs its own clipPath id; duplicates would collide.
const uid = useId()
const clipId = `cm-counter-${uid}`
const cutId = `cm-cut-${uid}`
const root = ref<SVGElement | null>(null)
const playing = ref(false)

let observer: IntersectionObserver | null = null

function wantsMotion() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

onMounted(() => {
  // Respect a reduced-motion preference: leave the finished mark alone.
  if (!wantsMotion()) return

  // `assemble` needs no observer: it is already on screen. The class has to
  // land on a later frame than the first paint, or there is no change to
  // animate from.
  if (props.motion === 'assemble') {
    requestAnimationFrame(() => { playing.value = true })
    return
  }

  if (props.motion !== 'reveal') return
  if (!('IntersectionObserver' in window) || !root.value) return

  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      // Replay on every re-entry: dropping the class on exit rewinds it.
      playing.value = entry.isIntersecting
    },
    { threshold: 0.35 },
  )
  observer.observe(root.value)
})

// `scroll`: the page turns the mark. The two rings counter-rotate by the
// distance scrolled, and every STRIDE of it the board slides on a cell.
const DEG_PER_PX = 0.35
const STRIDE = 180

const spin = ref(0)
const step = ref(0)
const settling = ref(false)
let lastY = 0
let carried = 0
let queued = false
let settle: ReturnType<typeof setTimeout> | null = null

function readScroll() {
  queued = false
  const y = window.scrollY
  const delta = y - lastY
  lastY = y
  if (!delta) return

  settling.value = false
  spin.value += delta * DEG_PER_PX

  // One cell per stride, in the direction of travel. A single-cell move is
  // always along an axis, so the squares slide rather than cut corners.
  carried += delta
  while (carried >= STRIDE) { step.value = (step.value + 1) % 4; carried -= STRIDE }
  while (carried <= -STRIDE) { step.value = (step.value + 3) % 4; carried += STRIDE }

  if (settle) clearTimeout(settle)
  settle = setTimeout(() => {
    // Come to rest on a whole turn, so the mark is always itself when still.
    settling.value = true
    spin.value = Math.round(spin.value / 360) * 360
  }, 140)
}

function onScroll() {
  if (queued) return
  queued = true
  requestAnimationFrame(readScroll)
}

onMounted(() => {
  if (props.motion !== 'scroll' || !wantsMotion()) return
  lastY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  window.removeEventListener('scroll', onScroll)
  if (settle) clearTimeout(settle)
})
</script>

<template>
  <svg
    ref="root"
    :width="size"
    :height="size"
    viewBox="0 0 120 120"
    class="cmark shrink-0"
    :class="[
      reversed && 'cmark--dark',
      (motion === 'reveal' || motion === 'assemble') && 'cmark--reveal',
      motion === 'scroll' && 'cmark--scroll',
      motion === 'scroll' && `cm-step-${step}`,
      playing && 'cm-in',
      settling && 'cm-settle',
    ]"
    :style="motion === 'scroll' ? { '--cm-spin': `${spin}deg` } : undefined"
    aria-hidden="true"
  >
    <defs>
      <clipPath :id="clipId">
        <circle cx="60" cy="60" r="20" />
      </clipPath>
      <!-- The hairline between ring and notches is cut out of the artwork,
           never painted, so the gap shows whatever is behind the mark: the
           page, a tinted section, or nothing at all in a transparent export.
           The cutting path carries .cmark-core, so it turns with the notches
           and the gap stays on their edge all through the animation. It
           traces only the edges where notch meets ring: the outer circle and
           the mouth's top lip are the mark's own outline, and cutting along
           those dents the silhouette. -->
      <mask :id="cutId" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
        <rect width="120" height="120" fill="#FFFFFF" />
        <path
          class="cmark-core"
          d="M8.00 60.00L24.00 60.00A36 36 0 0 0 47.10 93.61L41.36 108.55M41.36 11.45L47.10 26.39A36 36 0 0 1 86.75 35.91"
          fill="none"
          stroke="#000000"
          stroke-width="3"
          stroke-linejoin="round"
        />
      </mask>
    </defs>
    <g :mask="`url(#${cutId})`">
    <g class="cmark-shell">
      <path class="cmark-armor" d="M98.64 94.79A52 52 0 1 1 98.64 25.21L74.86 46.62A20 20 0 1 0 74.86 73.38Z" />
    </g>
    <g class="cmark-core">
      <path class="cmark-notch" d="M41.36 108.55A52 52 0 0 1 8.00 60.00L24.00 60.00A36 36 0 0 0 47.10 93.61ZM41.36 11.45A52 52 0 0 1 98.64 25.21L86.75 35.91A36 36 0 0 0 47.10 26.39Z" />
    </g>
    <path class="cmark-trace" pathLength="100" d="M73 60H97" />
    <g class="cmark-pawn">
      <circle class="cmark-pawn-base" cx="105" cy="60" r="7.5" />
      <circle class="cmark-pawn-top" cx="105" cy="60" r="3.4" />
    </g>
    <g class="cmark-board" :clip-path="`url(#${clipId})`">
      <rect class="cmark-sq cmark-sq--1" x="47" y="47" width="13" height="13" rx="2" />
      <rect class="cmark-sq cmark-sq--2" x="60" y="47" width="13" height="13" rx="2" />
      <rect class="cmark-sq cmark-sq--3" x="47" y="60" width="13" height="13" rx="2" />
      <rect class="cmark-sq cmark-sq--4" x="60" y="60" width="13" height="13" rx="2" />
    </g>
    </g>
  </svg>
</template>
