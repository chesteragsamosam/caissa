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
   * none    static (the default)
   * reveal  plays once when scrolled into view, and again on each re-entry
   */
  motion?: 'none' | 'reveal'
  /**
   * Replay trigger for a mark that never leaves the viewport, where entering
   * view can't drive it. Change the number and the assemble plays again.
   */
  play?: number
}>(), { size: 32, reversed: false, motion: 'none', play: 0 })

// Each instance needs its own clipPath id; duplicates would collide.
const clipId = `cm-counter-${useId()}`
const root = ref<SVGElement | null>(null)
const playing = ref(false)

let observer: IntersectionObserver | null = null

function wantsMotion() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

onMounted(() => {
  // Respect a reduced-motion preference: leave the finished mark alone.
  if (props.motion !== 'reveal' || !wantsMotion()) return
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

// A mark that is always on screen is replayed by bumping `play` instead. The
// class has to come off for a frame, or the browser keeps the finished
// animation and nothing moves.
watch(() => props.play, async (next, previous) => {
  if (!next || next === previous || !wantsMotion()) return
  playing.value = false
  await nextTick()
  void root.value?.getBoundingClientRect()
  playing.value = true
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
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
      (motion === 'reveal' || play > 0) && 'cmark--reveal',
      playing && 'cm-in',
    ]"
    aria-hidden="true"
  >
    <defs>
      <clipPath :id="clipId">
        <circle cx="60" cy="60" r="20" />
      </clipPath>
    </defs>
    <path class="cmark-body" path-length="100" d="M86.75 84.09A36 36 0 1 1 86.75 35.91" />
    <path class="cmark-trace" path-length="100" d="M73 60H97" />
    <g class="cmark-shell">
      <path class="cmark-armor" fill-rule="evenodd" d="M98.64 94.79A52 52 0 1 1 98.64 25.21L74.86 46.62A20 20 0 1 0 74.86 73.38ZM41.36 108.55A52 52 0 0 1 8.00 60.00L24.00 60.00A36 36 0 0 0 47.10 93.61ZM41.36 11.45A52 52 0 0 1 98.64 25.21L86.75 35.91A36 36 0 0 0 47.10 26.39Z" />
      <path class="cmark-sep" d="M41.36 108.55A52 52 0 0 1 8.00 60.00L24.00 60.00A36 36 0 0 0 47.10 93.61ZM41.36 11.45A52 52 0 0 1 98.64 25.21L86.75 35.91A36 36 0 0 0 47.10 26.39Z" />
    </g>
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
  </svg>
</template>
