<script setup lang="ts">
import type { Quote } from '~/utils/demoBlocks'

defineProps<{ quote: Quote }>()
</script>

<template>
  <div class="dc-card p-4 text-sm" role="group" aria-label="Price estimate">
    <div class="flex items-baseline justify-between gap-3">
      <p class="font-semibold">Estimate</p>
      <p v-if="quote.service" class="text-right text-xs text-dim">{{ quote.service }}</p>
    </div>
    <ul v-if="quote.items?.length" class="mt-3 space-y-1.5">
      <li v-for="(item, i) in quote.items" :key="i" class="flex items-baseline gap-2">
        <span class="text-mute">{{ item.label }}</span>
        <span class="flex-1 border-b border-dotted border-line-strong" aria-hidden="true" />
        <span class="font-medium">{{ item.amount }}</span>
      </li>
    </ul>
    <p v-if="quote.total" class="mt-3 flex items-baseline justify-between border-t border-line pt-3">
      <span class="font-semibold">Total</span>
      <span class="text-base font-bold" style="color: var(--brand)">{{ quote.total }}</span>
    </p>
    <p v-if="quote.note" class="mt-2 text-xs text-dim">{{ quote.note }}</p>
  </div>
</template>
