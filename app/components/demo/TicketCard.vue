<script setup lang="ts">
import type { Ticket } from '~/utils/demoBlocks'

const props = defineProps<{ ticket: Ticket }>()

// P1 and P2 read as urgent; everything else is routine.
const urgent = computed(() => /^p[12]\b/i.test(props.ticket.priority || ''))
</script>

<template>
  <div class="dc-card p-4 text-sm" role="group" aria-label="Ticket raised">
    <div class="flex items-center justify-between gap-3">
      <p class="dc-mono font-semibold">{{ ticket.id || 'Ticket raised' }}</p>
      <p
        v-if="ticket.priority"
        class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
        :class="urgent ? 'text-white' : ''"
        :style="urgent ? 'background:#C2381F' : 'background: var(--brand); color: var(--brand-ink)'"
      >
        {{ ticket.priority }}
      </p>
    </div>
    <p v-if="ticket.category" class="mt-1 text-xs text-dim">{{ ticket.category }}</p>
    <p v-if="ticket.summary" class="mt-3 text-mute">{{ ticket.summary }}</p>
    <dl class="mt-3 space-y-2 border-t border-line pt-3">
      <div v-if="ticket.nextStep"><dt class="text-dim">Next step</dt><dd class="font-medium">{{ ticket.nextStep }}</dd></div>
      <div v-if="ticket.eta"><dt class="text-dim">Response time</dt><dd class="font-medium">{{ ticket.eta }}</dd></div>
    </dl>
    <p class="mt-3 text-xs text-dim">In a live setup this is created in your service desk and assigned to the right queue.</p>
  </div>
</template>
