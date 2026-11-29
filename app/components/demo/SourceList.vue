<script setup lang="ts">
import type { ChatSource } from '#shared/chat/types'

const props = defineProps<{ sources: ChatSource[], cited: Set<number> }>()
// Show the articles the answer cited; if it cited none, show what was searched.
const shown = computed(() => {
  const cited = props.sources.filter(s => props.cited.has(s.id))
  return cited.length ? cited : props.sources
})
</script>

<template>
  <div class="dc-card px-3 py-2.5 text-xs">
    <p class="font-semibold text-mute">{{ cited.size ? 'Sources used' : 'Articles searched' }}</p>
    <ol class="mt-1.5 space-y-1">
      <li v-for="s in shown" :key="s.id" class="flex gap-2">
        <span class="dc-mono grid h-4 min-w-4 place-items-center rounded px-1 font-semibold" style="background: var(--brand); color: var(--brand-ink)">{{ s.id }}</span>
        <span class="text-ink">{{ s.title }}</span>
      </li>
    </ol>
  </div>
</template>
