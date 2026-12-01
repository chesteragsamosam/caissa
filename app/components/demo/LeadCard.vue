<script setup lang="ts">
import type { Lead } from '~/utils/demoBlocks'

const props = withDefaults(defineProps<{ lead: Lead, title?: string }>(), {
  title: 'Lead summary for sales',
})

const score = computed(() => Math.max(0, Math.min(100, Number(props.lead.score) || 0)))
const temperature = computed(() => score.value >= 70 ? 'Hot lead' : score.value >= 40 ? 'Warm lead' : 'Early stage')
// A demo can send its own labelled rows (a course inquiry, a job
// application); otherwise the property fields are used.
const rows = computed(() => {
  const custom = props.lead.fields
  if (custom?.length) {
    return [
      ['Name', props.lead.name],
      ['Contact', props.lead.contact],
      ...custom.map(f => [f.label, f.value] as const),
    ].filter(([, value]) => value) as [string, string][]
  }
  return ([
    ['Name', props.lead.name],
    ['Contact', props.lead.contact],
    ['Goal', props.lead.goal],
    ['Looking for', props.lead.property],
    ['Budget', props.lead.budget],
    ['Timeline', props.lead.timeline],
    ['Financing', props.lead.financing],
    ['Best match', props.lead.match],
  ] as const).filter(([, value]) => value) as unknown as [string, string][]
})
</script>

<template>
  <div class="dc-card p-4 text-sm" role="group" :aria-label="title">
    <div class="flex items-center justify-between gap-3">
      <p class="font-semibold">{{ title }}</p>
      <p class="rounded-full px-2.5 py-0.5 text-xs font-semibold" style="background: var(--brand); color: var(--brand-ink)">
        {{ temperature }} · {{ score }}/100
      </p>
    </div>
    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-sunken" aria-hidden="true">
      <div class="h-full rounded-full" :style="{ width: `${score}%`, background: 'var(--brand)' }" />
    </div>
    <dl class="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
      <div v-for="[label, value] in rows" :key="label">
        <dt class="text-dim">{{ label }}</dt>
        <dd class="font-medium">{{ value }}</dd>
      </div>
    </dl>
    <p v-if="lead.summary" class="mt-3 border-t border-line pt-3 text-mute">{{ lead.summary }}</p>
    <p class="mt-2 text-xs text-dim">In a live setup this goes straight to the system your team already works in, with the full conversation attached.</p>
  </div>
</template>
