<script setup lang="ts">
import { brand } from '#shared/brand'

/**
 * The brand transition shown on first load and on every page navigation.
 *
 * The site is prerendered, so routes resolve almost instantly: this is a
 * deliberate held moment rather than a wait for real loading. `HOLD_MS` is the
 * whole cost of it, so that is the number to change if it ever feels long.
 *
 * Three things keep it from ever trapping a visitor behind a navy screen:
 *   - it is hidden until an inline <head> script in nuxt.config marks the
 *     document `.js`, so with scripts off the page is simply never covered;
 *   - a pure-CSS failsafe fades it away after six seconds, which still runs if
 *     the inline script lands but the main bundle never arrives;
 *   - FAILSAFE_MS hides it from script even if a navigation never completes.
 */
// The mark's assemble runs for --cm-dur (820ms) below; the hold is a little
// longer so the finished logo rests for a beat before the fade starts.
const HOLD_MS = 1000
const FADE_MS = 260
const FAILSAFE_MS = 6000
/** Reduced motion gets the cover without the wait: nothing would be moving. */
const REDUCED_HOLD_MS = 240

const route = useRoute()
const router = useRouter()

// Starts visible so it is present in the prerendered HTML and covers the
// first paint and hydration.
const visible = ref(true)
const leaving = ref(false)
/** Replays the mark's assemble sequence on each navigation. */
const runId = ref(0)

let hideTimer: ReturnType<typeof setTimeout> | null = null
let fadeTimer: ReturnType<typeof setTimeout> | null = null
let failsafeTimer: ReturnType<typeof setTimeout> | null = null

function clearTimers() {
  for (const t of [hideTimer, fadeTimer, failsafeTimer]) if (t) clearTimeout(t)
  hideTimer = fadeTimer = failsafeTimer = null
}

function holdMs() {
  const reduced = import.meta.client && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return reduced ? REDUCED_HOLD_MS : HOLD_MS
}

function lockScroll(on: boolean) {
  if (!import.meta.client) return
  document.documentElement.classList.toggle('pl-locked', on)
}

function hide() {
  leaving.value = true
  fadeTimer = setTimeout(() => {
    visible.value = false
    leaving.value = false
    lockScroll(false)
  }, FADE_MS)
}

function show() {
  clearTimers()
  leaving.value = false
  visible.value = true
  runId.value += 1
  lockScroll(true)
  hideTimer = setTimeout(hide, holdMs())
  failsafeTimer = setTimeout(hide, FAILSAFE_MS)
}

onMounted(() => {
  lockScroll(true)
  hideTimer = setTimeout(hide, holdMs())
  failsafeTimer = setTimeout(hide, FAILSAFE_MS)
})

onBeforeUnmount(() => {
  clearTimers()
  lockScroll(false)
})

// Only a real page change. A hash link such as /#quote, or a query change such
// as the demo carousel's ?demo=, stays on the same page and must not be
// covered up.
const stopGuard = router.beforeEach((to, from) => {
  if (to.path !== from.path) show()
})

onBeforeUnmount(stopGuard)

const label = computed(() => `Loading ${route.path === '/' ? 'page' : route.path.replace(/^\/|\/$/g, '').replace(/[-/]/g, ' ')}`)
</script>

<template>
  <div
    v-if="visible"
    class="page-loader"
    :class="leaving && 'page-loader--out'"
    role="status"
    aria-live="polite"
  >
    <div class="page-loader__inner">
      <SiteMark :key="runId" :size="104" reversed motion="assemble" class="page-loader__mark" />
      <p class="page-loader__name">{{ brand.name }}</p>
      <p class="page-loader__descriptor">{{ brand.descriptor }}</p>
    </div>
    <span class="sr-only">{{ label }}</span>
  </div>
</template>

<style>
/* Unscoped: the overlay is teleported to <body>, and the failsafe and
   <noscript> rules have to apply to markup Vue is not managing. */
.page-loader {
  /* Hidden unless the inline head script has marked the document. With
     scripts off nothing would ever hide this, so it must never appear. */
  display: none;
  position: fixed;
  inset: 0;
  z-index: 100;
  place-items: center;
  background: var(--color-navy, #0B1F44);
  opacity: 1;
}

.js .page-loader {
  display: grid;
  /* Pure CSS, so it still runs if the main bundle never arrives. */
  animation: pl-failsafe 400ms linear 6s forwards;
}

.page-loader--out {
  opacity: 0;
  transition: opacity 260ms cubic-bezier(.4, .02, .18, 1);
}

@keyframes pl-failsafe {
  to { opacity: 0; visibility: hidden; }
}

.page-loader__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Sits slightly above centre: optically centred reads better than true
     centre when there is text below the mark. */
  transform: translateY(-4%);
}

.page-loader__mark {
  /* The assemble sequence, retimed for a page transition. */
  --cm-dur: 820ms;
}

.page-loader__name {
  margin-top: 1.375rem;
  font-family: var(--font-display, inherit);
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  line-height: 1;
  color: #fff;
  /* Indent by the tracking so the word stays optically centred. */
  text-indent: 0.16em;
}

.page-loader__descriptor {
  margin-top: 0.625rem;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  line-height: 1;
  color: var(--color-sky, #9BE6FF);
  text-indent: 0.2em;
}

.page-loader__name,
.page-loader__descriptor {
  opacity: 0;
  animation: pl-text-in 520ms cubic-bezier(.2, .9, .1, 1) 260ms forwards;
}

.page-loader__descriptor { animation-delay: 360ms; }

@keyframes pl-text-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

/* The page must not scroll behind the cover. */
.pl-locked,
.pl-locked body {
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .page-loader__name,
  .page-loader__descriptor {
    opacity: 1;
    animation: none;
  }
  .page-loader--out { transition-duration: 120ms; }
}
</style>
