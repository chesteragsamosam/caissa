<script setup lang="ts">
import { profile } from '#shared/profile'

const chat = useChatSession({ intro: profile.chat.intro })
const { messages, draft, pending, error, ready, canSend, started } = chat

const open = ref(false)
const list = ref<HTMLElement | null>(null)

// The launcher's mark plays its assemble as the visitor moves down the page.
// It runs each time they cross into a new quarter of the page, and re-arms
// when they scroll back above that mark, so going up and down plays it again.
// Between runs the button shows the finished logo, never a half-built one.
const STEPS = 4
const markPlay = ref(0)
let lastStep = 0
let queued = false

function readDepth() {
  queued = false
  const max = document.documentElement.scrollHeight - window.innerHeight
  const read = max > 0 ? window.scrollY / max : 0
  const step = Math.min(Math.floor(read * STEPS), STEPS - 1)
  if (step > lastStep) markPlay.value += 1
  lastStep = step
}

function onScroll() {
  // Coalesce to one read a frame: scroll fires far faster than we need.
  if (queued) return
  queued = true
  requestAnimationFrame(readDepth)
}

onMounted(() => {
  // Static mark for anyone who asked for less motion.
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

function scrollToEnd() {
  nextTick(() => {
    const el = list.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

watch(open, (value) => {
  if (value) scrollToEnd()
})
watch(() => messages.value.map(m => m.content.length).join(), scrollToEnd)
watch(pending, scrollToEnd)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    void chat.send()
  }
  if (event.key === 'Escape') open.value = false
}
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-end p-4 sm:p-6">
    <div class="pointer-events-auto flex w-full max-w-[23rem] flex-col items-end gap-3">
      <section
        v-if="open"
        id="digital-twin-chat"
        class="flex max-h-[min(34rem,calc(100svh-7rem))] w-full flex-col overflow-hidden rounded-[var(--radius-panel)] bg-surface shadow-[var(--shadow-float)] ring-1 ring-line"
        aria-label="Chat with Chester's AI twin"
      >
        <header class="flex items-center gap-3 bg-ink px-4 py-3 text-white">
          <SiteMark :size="34" reversed />
          <div class="min-w-0 flex-1 leading-tight">
            <p class="font-semibold">Ask Chester's AI twin</p>
            <p class="text-xs text-haze">Answers about my work, services, and process</p>
          </div>
          <button
            type="button"
            class="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"
            aria-label="Close chat"
            @click="open = false"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
          </button>
        </header>

        <div ref="list" class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-cloud px-4 py-4" aria-live="polite">
          <template v-for="(message, index) in messages" :key="index">
            <div
              v-if="message.content"
              class="bubble"
              :class="message.role === 'user' ? 'bubble-user bg-accent text-accent-ink' : 'bubble-bot bg-surface text-ink ring-1 ring-line'"
            >
              <SiteMarkdown :content="message.content" />
            </div>
          </template>
          <div v-if="pending" class="bubble bubble-bot w-fit bg-surface text-dim ring-1 ring-line" aria-label="Assistant is typing">
            <span class="typing" aria-hidden="true"><span /><span /><span /></span>
          </div>
        </div>

        <div class="border-t border-line p-3">
          <div v-if="!started" class="mb-3 flex flex-wrap gap-2">
            <button
              v-for="starter in profile.chat.starters"
              :key="starter.label"
              type="button"
              class="rounded-full bg-surface px-3 py-1.5 text-sm font-medium ring-1 ring-line-strong transition-colors hover:ring-accent disabled:opacity-50"
              :disabled="pending || !ready"
              @click="chat.send(starter.prompt)"
            >
              {{ starter.label }}
              <span v-if="'lang' in starter && starter.lang === 'fil'" class="ml-1 text-dim">(Tagalog)</span>
            </button>
          </div>
          <p v-if="error" role="alert" class="mb-2 text-sm text-danger">{{ error }}</p>
          <form class="flex items-end gap-2" @submit.prevent="chat.send()">
            <label for="twin-input" class="sr-only">Message Chester's AI twin</label>
            <textarea
              id="twin-input"
              v-model="draft"
              rows="1"
              class="field max-h-28 min-h-[2.75rem] resize-none !rounded-2xl !py-2.5 text-[0.9375rem]"
              placeholder="Tell me about your business…"
              :disabled="pending"
              maxlength="1000"
              @keydown="onKeydown"
            />
            <button
              type="submit"
              class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-opacity disabled:opacity-40"
              :disabled="!canSend"
              aria-label="Send message"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 9h11M9.5 4.5L14 9l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </form>
        </div>
      </section>

      <button
        type="button"
        class="flex h-12 items-center gap-2.5 rounded-full bg-accent pl-2 pr-5 font-semibold text-white shadow-[var(--shadow-float)] transition-colors hover:bg-accent-deep"
        :aria-expanded="open"
        aria-controls="digital-twin-chat"
        @click="open = !open"
      >
        <span class="grid h-9 w-9 place-items-center rounded-full bg-white" aria-hidden="true">
          <SiteMark :size="26" :play="markPlay" />
        </span>
        {{ open ? 'Close chat' : 'Ask my AI twin' }}
      </button>
    </div>
  </div>
</template>

