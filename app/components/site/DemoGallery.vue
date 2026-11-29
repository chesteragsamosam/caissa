<script setup lang="ts">
import { demos, isDemoSlug } from '#shared/demos'

// The live demos, one per slide, right on the home page. Every slide stays
// mounted so a conversation survives switching away and back; slides that
// are off screen are inert so focus and screen readers skip them.
const route = useRoute()
const index = ref(0)
const active = computed(() => demos[index.value]!)

const extras = 'Replies in English, Filipino, or Taglish, matching how the customer writes'

function domainOf(name: string) {
  return `${name.toLowerCase().replace(/[^a-z]+/g, '')}.example`
}

function go(next: number, focusTab = false) {
  index.value = (next + demos.length) % demos.length
  if (focusTab) nextTick(() => document.getElementById(`demo-tab-${active.value.slug}`)?.focus())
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
}

onMounted(selectFromQuery)
watch(() => route.query.demo, selectFromQuery)

// Touch swipe between slides. The track only claims horizontal gestures
// (touch-action: pan-y), so scrolling the page or a chat still works.
let startX = 0
let startY = 0
let tracking = false

function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'touch') return
  const target = event.target as HTMLElement
  if (target.closest('textarea, input')) return
  tracking = true
  startX = event.clientX
  startY = event.clientY
}

function onPointerUp(event: PointerEvent) {
  if (!tracking) return
  tracking = false
  const dx = event.clientX - startX
  const dy = event.clientY - startY
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index.value + (dx < 0 ? 1 : -1))
}
</script>

<template>
  <section
    id="demos"
    class="section on-dark relative isolate overflow-hidden"
    aria-roledescription="carousel"
    aria-label="Live AI demos"
  >
    <SiteAurora calm class="-z-10" />
    <div class="section-wrap">
      <h2 class="h2 max-w-2xl">Try it before you buy it</h2>
      <p class="lede mt-4">
        Four working assistants, each set up for a pretend business. Chat with them like a customer would, in English or Tagalog. Any of them can be rebuilt around your business.
      </p>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Choose a demo" class="flex flex-wrap gap-1.5">
          <button
            v-for="(d, i) in demos"
            :id="`demo-tab-${d.slug}`"
            :key="d.slug"
            role="tab"
            type="button"
            :aria-selected="i === index"
            :aria-controls="`demo-slide-${d.slug}`"
            :tabindex="i === index ? 0 : -1"
            class="rounded-full px-4 py-2 text-sm font-medium transition-colors"
            :class="i === index ? 'bg-white text-ink shadow-sm' : 'bg-white/10 text-white/80 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 hover:text-white'"
            @click="go(i)"
            @keydown="onTabKey"
          >
            {{ d.shortTitle }}
          </button>
        </div>

        <div class="flex items-center gap-3">
          <p class="text-sm tabular-nums text-white/60" aria-hidden="true">{{ index + 1 }} / {{ demos.length }}</p>
          <button type="button" class="carousel-arrow" aria-label="Previous demo" @click="go(index - 1)">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M11 4.5L6.5 9 11 13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <button type="button" class="carousel-arrow" aria-label="Next demo" @click="go(index + 1)">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4.5L11.5 9 7 13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div class="mt-6 overflow-hidden">
        <div
          class="carousel-track flex"
          :style="{ transform: `translateX(-${index * 100}%)` }"
          @pointerdown="onPointerDown"
          @pointerup="onPointerUp"
          @pointercancel="tracking = false"
        >
          <article
            v-for="(d, i) in demos"
            :id="`demo-slide-${d.slug}`"
            :key="d.slug"
            role="tabpanel"
            aria-roledescription="slide"
            :aria-labelledby="`demo-tab-${d.slug}`"
            :aria-hidden="i !== index || undefined"
            :inert="i !== index || undefined"
            class="w-full shrink-0 transition-opacity duration-500"
            :class="i === index ? 'opacity-100' : 'opacity-0'"
          >
            <div class="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p class="text-sm text-white/65">{{ d.audienceLabel }}</p>
                <h3 class="h3 mt-1 text-[clamp(1.5rem,2.6vw,2rem)] !text-white">{{ d.title }}</h3>
                <p class="mt-2 max-w-[60ch] text-white/75">{{ d.summary }}</p>
              </div>
              <div class="flex flex-col items-start gap-2 lg:items-end">
                <a href="#quote" class="btn btn-mango">Get this for my business</a>
                <p class="text-sm text-white/55">{{ d.brand.name }} is a made-up business. The AI is real.</p>
              </div>
            </div>

            <div class="on-light mt-6 overflow-hidden rounded-[1.25rem] bg-surface shadow-[0_50px_120px_-40px_rgb(0_0_0_/_70%)] ring-1 ring-white/20">
              <div class="flex items-center gap-3 border-b border-line bg-sunken px-4 py-2.5" aria-hidden="true">
                <span class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /><span class="h-2.5 w-2.5 rounded-full bg-line-strong" /></span>
                <span class="mx-auto rounded-md bg-surface px-3 py-1 text-xs text-dim ring-1 ring-line">{{ domainOf(d.brand.name) }}</span>
              </div>
              <div class="grid lg:h-[40rem] lg:grid-cols-[1fr_400px]">
                <div class="hidden min-h-0 overflow-y-auto lg:block">
                  <DemoSite :demo="d" />
                </div>
                <div class="h-[36rem] min-h-0 border-line lg:h-auto lg:border-l">
                  <DemoChat :demo="d" />
                </div>
              </div>
            </div>

            <ul class="mt-6 grid gap-x-8 gap-y-2.5 text-white/80 sm:grid-cols-2">
              <li v-for="f in [...d.features, extras]" :key="f" class="flex gap-3">
                <svg class="mt-1 shrink-0 text-mango" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
                <span>{{ f }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>

      <p class="mt-6 text-sm text-white/50">
        Free AI models power these demos, so replies can take a few seconds. Production builds use faster models.
      </p>
    </div>
  </section>
</template>

<style scoped>
.carousel-track {
  touch-action: pan-y;
  transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
}

.carousel-arrow {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  color: #fff;
  background: rgb(255 255 255 / 8%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 25%);
  transition: background-color 150ms;
}

.carousel-arrow:hover {
  background: rgb(255 255 255 / 16%);
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track,
  .carousel-track > * {
    transition: none;
  }
}
</style>
