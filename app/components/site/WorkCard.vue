<script setup lang="ts">
import { DEMO_DISCIPLINES } from '#shared/brand'
import type { DemoMeta } from '#shared/demos'
import { profile } from '#shared/profile'

const props = withDefaults(defineProps<{ demo: DemoMeta, pattern?: number, compact?: boolean }>(), { pattern: 0, compact: false })

const audience = computed(() => profile.audiences.find(a => a.id === props.demo.audience)!)
</script>

<template>
  <article class="work-card relative flex flex-col overflow-hidden rounded-[1.0625rem] border border-line bg-surface transition-shadow lg:rounded-[1.25rem]">
    <SiteBoardThumb :pattern="pattern" class="h-42 lg:h-50" />
    <div class="flex flex-1 flex-col px-6 pb-6.5 pt-5.5 lg:px-7 lg:pb-7 lg:pt-6.5">
      <ul class="mb-3.5 flex flex-wrap gap-1.75" aria-label="Disciplines">
        <li v-for="d in DEMO_DISCIPLINES[demo.slug]" :key="d" class="pill">{{ d }}</li>
      </ul>
      <h3 class="h3">
        <NuxtLink :to="`/work/${demo.slug}/`" class="after:absolute after:inset-0 after:content-['']">{{ demo.title }}</NuxtLink>
      </h3>
      <template v-if="!compact">
        <p class="mt-2.5 text-mute">{{ demo.summary }}</p>
        <div class="mt-auto pt-5.5">
          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-4.5">
            <span class="text-lg font-extrabold text-accent">{{ audience.title }}</span>
            <span class="text-sm text-dim">{{ demo.audienceLabel }}</span>
          </div>
        </div>
      </template>
    </div>
  </article>
</template>

<style scoped>
.work-card:hover {
  box-shadow: 0 10px 28px rgb(11 31 68 / 12%);
}
</style>
