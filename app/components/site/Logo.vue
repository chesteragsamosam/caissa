<script setup lang="ts">
import { brand } from '#shared/brand'

// Horizontal lockup: mark and wordmark, optionally with the descriptor below.
withDefaults(defineProps<{ size?: number, reversed?: boolean, descriptor?: boolean }>(), {
  size: 32,
  reversed: false,
  descriptor: false,
})
</script>

<template>
  <span class="inline-flex items-center gap-2.75">
    <SiteMark :size="size" :reversed="reversed" />
    <span class="flex flex-col">
      <span class="text-[1.3125rem] font-extrabold leading-none tracking-[0.06em]" :class="reversed ? 'text-white' : 'text-ink'">{{ brand.name }}</span>
      <span v-if="descriptor" class="mt-1.5 text-[0.5625rem] font-semibold uppercase leading-none tracking-[0.17em]" :class="reversed ? 'text-sky' : 'text-accent'">{{ brand.descriptor }}</span>
    </span>
  </span>
</template>
