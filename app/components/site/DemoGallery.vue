<script setup lang="ts">
import { demos, isDemoSlug } from '#shared/demos'

// The live demos, one per slide, right on the home page. A slide is built
// the first time it comes into view and then stays mounted, so a
// conversation survives switching away and back without mounting all twelve
// fictional websites up front. Slides other than the current one are inert
// so focus and screen readers skip them. The neighbours peek in at the edges
// to show there is more to swipe to.
const route = useRoute()
const index = ref(0)
const active = computed(() => demos[index.value]!)
const prev = computed(() => demos[index.value - 1])
const next = computed(() => demos[index.value + 1])
// Where the current slide sits in the spare width: 0 left, 0.5 middle, 1 right.
const at = computed(() => !prev.value ? 0 : !next.value ? 1 : 0.5)

// Which slides have been built: the current one and its neighbours, plus
// every slide visited so far.
const built = ref(new Set<number>())
watchEffect(() => {
  for (const i of [index.value - 1, index.value, index.value + 1]) {
    if (i >= 0 && i < demos.length) built.value.add(i)
  }
})

function domainOf(name: string) {
  return `${name.toLowerCase().replace(/[^a-z]+/g, '')}.example`
}

const tabs = ref<HTMLElement | null>(null)

// On narrow screens the tabs are one scrolling line, so the chosen one has
// to be brought into view.
function revealTab(focus: boolean) {
  nextTick(() => {
    const tab = document.getElementById(`demo-tab-${active.value.slug}`)
    if (!tab) return
    if (focus) tab.focus()
    if (tabs.value && tabs.value.scrollWidth > tabs.value.clientWidth) {
      tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    }
  })
}

function go(to: number, focusTab = false) {
  index.value = (to + demos.length) % demos.length
  revealTab(focusTab)
}

function onTabKey(event: KeyboardEvent) {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  event.preventDefault()
  go(index.value + step, true)
}

// Links elsewhere on the site open a given demo with `/?demo=<slug>#demos`.
// Read on mount, not during render, so the prerendered page hydrates cleanly.
function selectFromQuery() {
  const slug = route.query.demo
  if (!isDemoSlug(slug)) return
  index.value = demos.findIndex(d => d.slug === slug)
  revealTab(false)
}

onMounted(selectFromQuery)
watch(() => route.query.demo, selectFromQuery)

// Touch swipe: the track follows the finger, then settles on a slide. The
// track only claims horizontal gestures (touch-action: pan-y), so scrolling
// the page or a chat still works.
const track = ref<HTMLElement | null>(null)
const viewport = ref<HTMLElement | null>(null)
const drag = ref(0)
const dragging = ref(false)
let startX = 0
let startY = 0
let tracking = false

function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'touch' || !event.isPrimary) return
  if ((event.target as HTMLElement).closest('textarea, input, pre, table')) return
  tracking = true
  startX = event.clientX
  startY = event.clientY
}

function onPointerMove(event: PointerEvent) {
  if (!tracking || !event.isPrimary) return
  const dx = event.clientX - startX
  const dy = event.clientY - startY
  if (!dragging.value) {
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return
    dragging.value = true
    track.value?.setPointerCapture(event.pointerId)
  }
  const atEnd = dx > 0 ? !prev.value : !next.value
  drag.value = atEnd ? dx * 0.25 : dx
}

function endDrag(event: PointerEvent) {
  if (!tracking || !event.isPrimary) return
  const moved = drag.value
  tracking = false
  dragging.value = false
  drag.value = 0
  if (event.type === 'pointercancel') return
  if (moved < -50 && next.value) go(index.value + 1)
  else if (moved > 50 && prev.value) go(index.value - 1)
}

// One sideways nudge when the demos first come into view.
onMounted(() => {
  const el = viewport.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    io.disconnect()
    if (!next.value || dragging.value) return
    el.animate(
      ['none', 'translateX(-3.5rem)', 'none', 'translateX(-1.75rem)', 'none'].map(transform => ({ transform, easing: 'ease-in-out' })),
      { duration: 1700, delay: 350 },
    )
  }, { threshold: 0.35 })
  io.observe(el)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <section
    id="demos"
    class="on-dark section overflow-clip"
    aria-roledescription="carousel"
    aria-label="Live AI demos"
  >
    <div class="section-wrap">
      <p class="eyebrow">Live demos</p>
      <h2 class="h2 max-w-2xl">Chat as if you were the customer.</h2>
      <p class="lede mt-4">
        Twelve assistants, twelve made-up businesses, real replies. English, Filipino and Taglish all work.
      </p>

      <div class="mt-10">
        <div ref="tabs" role="tablist" aria-label="Choose a demo" class="tab-row flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-x-visible">
          <button
            v-for="(d, i) in demos"
            :id="`demo-tab-${d.slug}`"
            :key="d.slug"
            role="tab"
            type="button"
            :aria-selected="i === index"
            :aria-controls="`demo-slide-${d.slug}`"
            :tabindex="i === index ? 0 : -1"
            class="min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors"
            :class="i === index ? 'bg-white text-ink' : 'bg-navy-3 text-sky hover:bg-navy-line hover:text-white'"
            @click="go(i)"
            @keydown="onTabKey"
          >
            {{ d.shortTitle }}
          </button>
        </div>
      </div>

      <div class="mt-7 flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h3 class="h3 text-[clamp(1.5rem,2.6vw,2rem)] !text-white">{{ active.title }}</h3>
        <a href="#quote" class="btn btn-primary shrink-0">Get this for my business</a>
      </div>

      <p class="swipe-hint mt-6 items-center justify-center gap-3 text-[0.9375rem] font-semibold text-sky" aria-hidden="true">
        <svg class="swipe-left" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 4.5L6.5 9 11 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        Swipe to switch demos
        <svg class="swipe-right" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M7 4.5L11.5 9 7 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </p>

      <div ref="viewport" class="carousel relative mt-4 lg:mt-6" :style="{ '--i': index, '--at': at, '--drag': `${drag}px` }">
        <div
          ref="track"
          class="carousel-track flex"
          :class="{ dragging }"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="endDrag"
          @pointercancel="endDrag"
        >
          <article
            v-for="(d, i) in demos"
            :id="`demo-slide-${d.slug}`"
            :key="d.slug"
            role="tabpanel"
            aria-roledescription="slide"
            :aria-labelledby="`demo-tab-${d.slug}`"
            :aria-hidden="i !== index || undefined"
            class="carousel-slide shrink-0"
            :class="i === index ? 'opacity-100' : 'cursor-pointer opacity-45'"
            @click="i !== index && go(i)"
          >
            <div :inert="i !== index || undefined" class="on-light overflow-hidden rounded-[1.25rem] bg-surface">
              <div class="flex items-center gap-3 border-b border-line bg-sunken px-4 py-2.5" aria-hidden="true">
                <span class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /></span>
                <span class="mx-auto rounded-md bg-surface px-3 py-1 text-xs text-dim ring-1 ring-line">{{ domainOf(d.brand.name) }}</span>
              </div>
              <div class="grid lg:h-[40rem] lg:grid-cols-[1fr_400px]">
                <div class="hidden min-h-0 overflow-y-auto lg:block">
                  <DemoSite v-if="built.has(i)" :demo="d" />
                </div>
                <div class="h-[36rem] min-h-0 border-line lg:h-auto lg:border-l">
                  <DemoChat v-if="built.has(i)" :demo="d" />
                  <p v-else class="grid h-full place-items-center px-4 text-center text-sm text-dim">{{ d.brand.name }}</p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <button v-if="prev" type="button" class="side-arrow side-prev" :aria-label="`Previous demo: ${prev.shortTitle}`" @click="go(index - 1)">
          <svg width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M11 4.5L6.5 9 11 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        <button v-if="next" type="button" class="side-arrow side-next" :aria-label="`Next demo: ${next.shortTitle}`" @click="go(index + 1)">
          <svg width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4.5L11.5 9 7 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </div>

      <div class="mt-5 flex justify-center gap-2.5" aria-hidden="true">
        <span v-for="(d, i) in demos" :key="d.slug" class="h-2.5 rounded-full transition-all duration-300" :class="i === index ? 'w-7 bg-cyan' : 'w-2.5 bg-navy-line'" />
      </div>

      <div class="mt-4 flex justify-between gap-2.5 lg:hidden">
        <button v-if="prev" type="button" class="step-btn" :aria-label="`Previous demo: ${prev.shortTitle}`" @click="go(index - 1)">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M11 4.5L6.5 9 11 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          {{ prev.shortTitle }}
        </button>
        <button v-if="next" type="button" class="step-btn ml-auto" :aria-label="`Next demo: ${next.shortTitle}`" @click="go(index + 1)">
          {{ next.shortTitle }}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4.5L11.5 9 7 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </div>

      <ul class="mt-7 grid gap-x-8 gap-y-2.5 text-haze sm:grid-cols-2">
        <li v-for="f in active.features" :key="f" class="flex gap-3">
          <svg class="mt-1 shrink-0 text-cyan" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
          <span>{{ f }}</span>
        </li>
      </ul>

      <p class="mt-6 text-sm text-haze-dim">
        These demos run on free AI models, so replies can take a few seconds.
      </p>
    </div>
  </section>
</template>

<style scoped>
/* One scrolling line of tabs on narrow screens, wrapped rows from lg up. */
.tab-row {
  scrollbar-width: none;
  scroll-padding-inline: 1rem;
}

.tab-row::-webkit-scrollbar {
  display: none;
}

/* --peek is the width left over for the neighbouring slides. */
.carousel {
  --peek: 1.25rem;
  --gap: 0.625rem;
  --shift: var(--at);
}

.carousel-track {
  gap: var(--gap);
  touch-action: pan-y pinch-zoom;
  transform: translateX(calc(var(--i) * -1 * (100% - var(--peek) + var(--gap)) + var(--shift) * var(--peek) + var(--drag)));
  transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* Scrollers inside a slide would otherwise take the sideways gesture back. */
.carousel-track :deep(*) {
  touch-action: pan-y pinch-zoom;
}

.carousel-track :deep(:is(pre, table, textarea)) {
  touch-action: auto;
}

.carousel-track.dragging {
  transition: none;
  user-select: none;
}

.carousel-slide {
  width: calc(100% - var(--peek));
  transition: opacity 400ms;
}

.side-arrow {
  display: none;
  position: absolute;
  top: 50%;
  width: 3.5rem;
  height: 3.5rem;
  margin-top: -1.75rem;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  color: var(--color-accent);
  box-shadow: 0 10px 30px rgb(0 0 0 / 35%);
  transition: background-color 150ms, color 150ms;
}

.side-arrow:hover {
  background: var(--color-accent);
  color: #fff;
}

/* Just outside the current slide, over the peeking neighbour. */
.side-prev { left: calc(var(--peek) / 2 - 4.25rem); }
.side-next { right: calc(var(--peek) / 2 - 4.25rem); }

.step-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.875rem;
  padding: 0 1.125rem;
  border-radius: 999px;
  background: #fff;
  color: var(--color-ink);
  font-size: 0.9375rem;
  font-weight: 600;
}

.swipe-hint { display: none; }

@media (pointer: coarse) {
  .swipe-hint { display: flex; }
}

.swipe-left { animation: hint-left 1.5s ease-in-out infinite; }
.swipe-right { animation: hint-right 1.5s ease-in-out infinite; }

@keyframes hint-left { 50% { transform: translateX(-6px); } }
@keyframes hint-right { 50% { transform: translateX(6px); } }

@media (width >= 64rem) {
  .carousel {
    --peek: 6rem;
    --gap: 1.5rem;
    --shift: 0.5;
  }

  .side-arrow { display: grid; }
}

/* Wide screens have enough page margin for the neighbours. */
@media (width >= 87.5rem) {
  .carousel { --peek: 0rem; }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track,
  .carousel-slide {
    transition: none;
  }

  .swipe-left,
  .swipe-right {
    animation: none;
  }
}
</style>
