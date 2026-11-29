<script setup lang="ts">
import { demos, type DemoLang, type DemoSlug } from '#shared/demos'

const active = ref<DemoSlug>(demos[0]!.slug)
const demo = computed(() => demos.find(d => d.slug === active.value)!)
const lang = ref<DemoLang>('en')
const lines = computed(() => lang.value === 'fil' ? demo.value.previewFil : demo.value.preview)
const languages: Array<{ id: DemoLang, label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'fil', label: 'Tagalog' },
]

// How many lines of the scripted chat are showing, and whether the
// assistant is "typing" the next one. Scripted: no API call.
const shown = ref(0)
const thinking = ref(false)
let timers: ReturnType<typeof setTimeout>[] = []

function clear() {
  timers.forEach(clearTimeout)
  timers = []
}

// Auto-advance: once a conversation finishes, move on to the next business.
// Waits while the visitor hovers, focuses, or has paused it, and while the
// tab is hidden. Off for anyone who asks for reduced motion.
const DWELL = 3500
const autoplay = ref(false)
const hovering = ref(false)
const focused = ref(false)
const paused = computed(() => !autoplay.value || hovering.value || focused.value)
let due = false
/** How long the current business stays up, for the progress bar. */
const cycleMs = ref(0)

function advance() {
  if (paused.value || document.hidden) {
    due = true
    return
  }
  due = false
  const i = demos.findIndex(d => d.slug === active.value)
  select(demos[(i + 1) % demos.length]!.slug, false)
}

function resume() {
  if (due && !paused.value && !document.hidden) timers.push(setTimeout(advance, 1500))
}

watch(paused, resume)

// Keyboard focus pauses it (so it never moves under someone tabbing through);
// a mouse click on a tab does not.
function onFocusIn(event: FocusEvent) {
  focused.value = (event.target as HTMLElement).matches(':focus-visible')
}

function onFocusOut(event: FocusEvent) {
  const root = event.currentTarget as HTMLElement
  if (!root.contains(event.relatedTarget as Node | null)) focused.value = false
}

function play(fast: boolean) {
  clear()
  due = false
  const script = lines.value
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    shown.value = script.length
    thinking.value = false
    return
  }
  shown.value = 0
  let t = fast ? 150 : 600
  script.forEach((line, i) => {
    if (line.role === 'assistant') {
      timers.push(setTimeout(() => { thinking.value = true }, t))
      t += fast ? 500 : 1100
    }
    timers.push(setTimeout(() => {
      thinking.value = false
      shown.value = i + 1
    }, t))
    t += fast ? 350 : 750
  })
  cycleMs.value = t + DWELL
  timers.push(setTimeout(advance, t + DWELL))
}

function select(slug: DemoSlug, fast = true) {
  if (slug === active.value) return
  active.value = slug
  play(fast)
}

function setLang(next: DemoLang) {
  if (next === lang.value) return
  lang.value = next
  play(true)
}

function onKey(event: KeyboardEvent, index: number) {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const next = demos[(index + step + demos.length) % demos.length]!
  select(next.slug)
  nextTick(() => document.getElementById(`hero-tab-${next.slug}`)?.focus())
}

onMounted(() => {
  autoplay.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.addEventListener('visibilitychange', resume)
  play(false)
})

onUnmounted(() => {
  clear()
  document.removeEventListener('visibilitychange', resume)
})
</script>

<template>
  <div
    class="relative"
    aria-roledescription="carousel"
    aria-label="Example conversations"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <div class="mb-3 flex items-center gap-1.5">
    <div role="tablist" aria-label="Example businesses" class="flex flex-1 flex-wrap gap-1.5">
      <button
        v-for="(d, i) in demos"
        :id="`hero-tab-${d.slug}`"
        :key="d.slug"
        role="tab"
        type="button"
        :aria-selected="d.slug === active"
        :aria-controls="'hero-preview'"
        :tabindex="d.slug === active ? 0 : -1"
        class="relative overflow-hidden rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
        :class="d.slug === active ? 'bg-white text-ink shadow-sm' : 'bg-white/10 text-white/80 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 hover:text-white'"
        @click="select(d.slug)"
        @keydown="onKey($event, i)"
      >
        {{ d.shortTitle }}
        <span
          v-if="d.slug === active && autoplay && cycleMs"
          :key="`${active}-${lang}`"
          class="tab-progress"
          :class="{ 'is-paused': paused }"
          :style="{ animationDuration: `${cycleMs}ms` }"
          aria-hidden="true"
        />
      </button>
    </div>
    <button
      type="button"
      class="grid h-8 w-8 shrink-0 place-items-center self-start rounded-full bg-white/10 text-white/80 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/15 hover:text-white"
      :aria-label="autoplay ? 'Stop cycling through businesses' : 'Cycle through businesses'"
      :aria-pressed="!autoplay"
      @click="autoplay = !autoplay"
    >
      <svg v-if="autoplay" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.8" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" /></svg>
      <svg v-else width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.8v8.4a.6.6 0 00.9.5l6.6-4.2a.6.6 0 000-1L3.9 1.3a.6.6 0 00-.9.5z" /></svg>
    </button>
    </div>

    <div
      id="hero-preview"
      @mouseenter="hovering = true"
      @mouseleave="hovering = false"
      role="tabpanel"
      :aria-label="`${demo.brand.name} assistant, example conversation in ${lang === 'fil' ? 'Tagalog' : 'English'}`"
      class="on-light dc overflow-hidden rounded-[1.25rem] bg-surface shadow-[0_40px_100px_-30px_rgb(0_0_0_/_70%)] ring-1 ring-white/20"
      :class="`theme-${demo.theme}`"
    >
      <div class="dc-header flex items-center gap-3 px-4 py-3">
        <span class="dc-avatar grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold" aria-hidden="true">
          <span>{{ demo.brand.name.charAt(0) }}</span>
        </span>
        <div class="min-w-0 flex-1 leading-tight">
          <p class="dc-display truncate">{{ demo.brand.name }}</p>
          <p class="flex items-center gap-1.5 text-xs opacity-80">
            <span class="h-1.5 w-1.5 rounded-full bg-mango" aria-hidden="true" />
            {{ demo.audienceLabel }}
          </p>
        </div>
        <div class="flex shrink-0 rounded-full bg-black/15 p-0.5 text-xs font-semibold" role="group" aria-label="Conversation language">
          <button
            v-for="l in languages"
            :key="l.id"
            type="button"
            class="rounded-full px-2.5 py-1 transition-colors"
            :class="lang === l.id ? 'bg-white !text-[#13213C]' : 'opacity-80 hover:opacity-100'"
            :aria-pressed="lang === l.id"
            @click="setLang(l.id)"
          >
            {{ l.label }}
          </button>
        </div>
      </div>

      <div class="dc-body flex min-h-[19rem] flex-col justify-end gap-2.5 px-4 py-5" :aria-live="autoplay ? 'off' : 'polite'">
        <TransitionGroup name="bubble">
          <div
            v-for="(line, i) in lines.slice(0, shown)"
            :key="`${demo.slug}-${lang}-${i}`"
            class="bubble"
            :class="line.role === 'user' ? 'bubble-user dc-user' : 'bubble-bot dc-bot'"
          >
            <SiteMarkdown :content="line.content" />
          </div>
        </TransitionGroup>
        <p v-if="thinking" class="bubble bubble-bot dc-bot w-fit opacity-80" aria-label="Assistant is typing">
          <span class="typing" aria-hidden="true"><span /><span /><span /></span>
        </p>
      </div>

      <div class="dc-footer flex items-center justify-end gap-3 border-t border-line px-4 py-3">
        <NuxtLink :to="{ path: '/', query: { demo: demo.slug }, hash: '#demos' }" class="btn btn-primary !px-4 !py-2 text-sm">
          Try it live
        </NuxtLink>
      </div>
    </div>
  </div>
</template>


<style scoped>
/* Fills while the current business is showing; the next one follows. */
.tab-progress {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 100%;
  background: currentColor;
  opacity: 0.45;
  transform-origin: left;
  animation: tab-progress linear forwards;
  transition: opacity 200ms;
}

.tab-progress.is-paused {
  opacity: 0.15;
}

@keyframes tab-progress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
</style>
