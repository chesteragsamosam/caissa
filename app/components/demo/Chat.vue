<script setup lang="ts">
import type { DemoMeta } from '#shared/demos'
import { citedIds, hasBlocks } from '~/utils/demoBlocks'

const props = defineProps<{ demo: DemoMeta }>()

const chat = useChatSession({ demo: props.demo.slug, intro: props.demo.intro })
const { messages, draft, pending, typing, error, ready, canSend, started } = chat
const list = ref<HTMLElement | null>(null)
const input = ref<HTMLTextAreaElement | null>(null)

function scrollToEnd() {
  nextTick(() => {
    const el = list.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

watch(() => messages.value.map(m => m.content.length + (m.blocks ? 1 : 0)).join(), scrollToEnd)
watch(pending, scrollToEnd)

function ask(prompt: string) {
  void chat.send(prompt)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    void chat.send()
  }
}

function restart() {
  chat.reset()
  input.value?.focus()
}
</script>

<template>
  <section class="dc flex h-full min-h-[34rem] flex-col" :class="`theme-${demo.theme}`" :aria-label="`${demo.brand.name} assistant`">
    <header class="dc-header flex items-center gap-3 px-4 py-3">
      <span class="dc-avatar grid h-9 w-9 shrink-0 place-items-center rounded-full font-bold" aria-hidden="true">
        <span>{{ demo.brand.name.charAt(0) }}</span>
      </span>
      <div class="min-w-0 flex-1 leading-tight">
        <p class="dc-display truncate">{{ demo.brand.name }}</p>
        <p class="flex items-center gap-1.5 text-xs opacity-80">
          <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          Live AI demo
        </p>
      </div>
      <button v-if="started" type="button" class="rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-current/40 hover:bg-black/10" @click="restart">
        Start over
      </button>
    </header>

    <div ref="list" class="dc-body flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-5" aria-live="polite">
      <template v-for="(message, i) in messages" :key="i">
        <div
          v-if="message.content"
          class="bubble"
          :class="message.role === 'user' ? 'bubble-user dc-user' : 'bubble-bot dc-bot'"
        >
          <SiteMarkdown :content="message.content" />
        </div>

        <template v-if="message.role === 'assistant' && hasBlocks(message.blocks)">
          <DemoQuoteCard v-if="message.blocks?.quote" :quote="message.blocks.quote" />
          <DemoStatusCard v-if="message.blocks?.status" :status="message.blocks.status" />
          <DemoTicketCard v-if="message.blocks?.ticket" :ticket="message.blocks.ticket" />
          <DemoLeadCard
            v-if="message.blocks?.lead"
            :lead="message.blocks.lead"
            :title="demo.leadLabel || 'Lead summary for sales'"
          />
          <DemoBookingCard
            v-if="message.blocks?.booking"
            :booking="message.blocks.booking"
            :brand="demo.brand.name"
            :label="demo.bookingLabel || 'Booking confirmed'"
          />
          <DemoProductCards v-if="message.blocks?.products?.length" :skus="message.blocks.products" />
        </template>
        <DemoSourceList
          v-if="message.role === 'assistant' && message.sources?.length && !(typing && i === messages.length - 1)"
          :sources="message.sources"
          :cited="citedIds(message.content)"
        />
      </template>

      <div v-if="pending" class="bubble bubble-bot dc-bot w-fit opacity-80" aria-label="Assistant is typing">
        <span class="typing" aria-hidden="true"><span /><span /><span /></span>
      </div>
    </div>

    <div class="dc-footer p-3">
      <div v-if="!started" class="mb-3 flex flex-wrap gap-2">
        <button
          v-for="starter in demo.starters"
          :key="starter.label"
          type="button"
          class="dc-chip px-3 py-1.5 text-sm transition-colors disabled:opacity-50"
          :disabled="pending || !ready"
          @click="ask(starter.prompt)"
        >
          {{ starter.label }}
          <span v-if="starter.lang === 'fil'" class="ml-1 opacity-60">(Tagalog)</span>
        </button>
      </div>
      <p v-if="error" role="alert" class="mb-2 text-sm text-danger">{{ error }}</p>
      <form class="flex items-end gap-2" @submit.prevent="chat.send()">
        <label :for="`demo-input-${demo.slug}`" class="sr-only">Message {{ demo.brand.name }}</label>
        <textarea
          :id="`demo-input-${demo.slug}`"
          ref="input"
          v-model="draft"
          rows="1"
          class="dc-input field max-h-32 min-h-[2.875rem] resize-none !py-2.5"
          :placeholder="demo.placeholder"
          :disabled="pending"
          maxlength="1000"
          @keydown="onKeydown"
        />
        <button
          type="submit"
          class="dc-send grid h-[2.875rem] w-[2.875rem] shrink-0 place-items-center rounded-full transition-opacity disabled:opacity-40"
          :disabled="!canSend"
          aria-label="Send message"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 9h11M9.5 4.5L14 9l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </form>
    </div>
  </section>
</template>

