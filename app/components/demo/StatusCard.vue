<script setup lang="ts">
import type { Status } from '~/utils/demoBlocks'

const props = defineProps<{ status: Status }>()
const steps = computed(() => props.status.steps?.slice(0, 6) || [])
</script>

<template>
  <div class="dc-card p-4 text-sm" role="group" aria-label="Shipment status">
    <div class="flex items-center justify-between gap-3">
      <p class="dc-mono font-semibold">{{ status.reference }}</p>
      <p v-if="status.state" class="rounded-full px-2.5 py-0.5 text-xs font-semibold" style="background: var(--brand); color: var(--brand-ink)">
        {{ status.state }}
      </p>
    </div>
    <ol v-if="steps.length" class="mt-3.5 space-y-0">
      <li v-for="(step, i) in steps" :key="i" class="relative flex gap-3 pb-3.5 last:pb-0">
        <span
          v-if="i < steps.length - 1"
          class="absolute left-[0.3125rem] top-3 h-full w-px"
          :style="{ background: step.done ? 'var(--brand)' : 'var(--color-line-strong)' }"
          aria-hidden="true"
        />
        <span
          class="relative mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
          :style="step.done ? 'background: var(--brand)' : 'background: var(--color-surface); box-shadow: inset 0 0 0 1.5px var(--color-line-strong)'"
          aria-hidden="true"
        />
        <span class="min-w-0 flex-1 leading-snug">
          <span class="block" :class="step.done ? 'font-medium' : 'text-mute'">{{ step.label }}</span>
          <span v-if="step.at" class="text-xs text-dim">{{ step.at }}</span>
        </span>
      </li>
    </ol>
    <p v-if="status.note" class="mt-2 border-t border-line pt-3 text-xs text-dim">{{ status.note }}</p>
  </div>
</template>
