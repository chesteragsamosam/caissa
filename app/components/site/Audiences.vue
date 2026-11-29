<script setup lang="ts">
import { profile } from '#shared/profile'

// Simple line icons that say who each group is.
const icons: Record<string, { path: string, color: string }> = {
  local: { path: 'M4 9.5L6 4h12l2 5.5M4 9.5h16M4 9.5a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0M5.5 12v8h13v-8M10 20v-4.5h4V20', color: '#10A37F' },
  ecommerce: { path: 'M6 7h12l1 13H5L6 7zM9 7a3 3 0 016 0', color: '#E0A526' },
  saas: { path: 'M4 5h16v11H4zM8 20h8M12 16v4M8 9.5l2 1.5-2 1.5M12.5 12.5H16', color: '#3BA7FF' },
  agency: { path: 'M4 8l8-4 8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4', color: '#F25C9A' },
}
</script>

<template>
  <section id="who" class="section wash-a dot-grid">
    <div class="section-wrap">
      <h2 class="h2 max-w-2xl">Who I build for</h2>
      <p class="lede mt-4">Different businesses lose customers in different places. Here's where AI helps first.</p>

      <div class="mt-12 grid gap-5 md:grid-cols-2">
        <article v-for="a in profile.audiences" :key="a.id" class="relative overflow-hidden rounded-[1.25rem] bg-surface/80 p-7 ring-1 ring-line backdrop-blur">
          <span class="absolute inset-x-0 top-0 h-1" :style="{ background: icons[a.id]?.color }" aria-hidden="true" />
          <span class="grid h-12 w-12 place-items-center rounded-2xl text-white" :style="{ background: icons[a.id]?.color }" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path :d="icons[a.id]?.path" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </span>
          <h3 class="h3 mt-5 text-2xl">{{ a.title }}</h3>
          <p class="mt-1 text-sm text-dim">{{ a.who }}</p>
          <p class="mt-5 font-medium">{{ a.pain }}</p>
          <p class="mt-2 text-mute">{{ a.build }}</p>
          <NuxtLink :to="{ path: '/', query: { demo: a.demo }, hash: '#demos' }" class="link mt-5 inline-block">
            {{ a.demoLink }}
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>
