<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="faq" class="section">
    <div class="section-wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-15">
      <div>
        <p class="eyebrow">Questions</p>
        <h2 class="h2">What owners ask <br class="hidden lg:block">before the first move.</h2>
      </div>

      <div class="divide-y divide-line border-y border-line">
        <details v-for="item in profile.faq" :key="item.q" class="group py-5">
          <summary class="flex list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {{ item.q }}
            <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cloud text-accent transition-transform group-open:rotate-45" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
            </span>
          </summary>
          <p class="mt-3 max-w-[62ch] text-mute">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
