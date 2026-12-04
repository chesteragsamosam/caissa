<script setup lang="ts">
import { demos } from '#shared/demos'

// The AI assistant demonstrations. Used on the AI service page, not the home
// page: on the home page this grid made the practice read as an AI shop.
</script>

<template>
  <section id="demo-writeups" class="section bg-cloud">
    <div class="section-wrap">
      <div v-reveal class="mb-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
        <div>
          <p class="eyebrow">Demonstrations</p>
          <h2 class="h2">Twelve assistants, <br class="hidden lg:block">twelve kinds of business.</h2>
          <p class="mt-4.5 max-w-[38.75rem] text-mute">
            Each one is working software built around a fictional business, which is what lets us
            publish it in full. Try one live above, or read how it was put together.
          </p>
        </div>
        <NuxtLink to="#demos" class="btn btn-ink btn-s shrink-0">Try them live</NuxtLink>
      </div>
      <div v-reveal.stagger class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <SiteWorkCard v-for="(d, i) in demos" :key="d.slug" :demo="d" :pattern="i" />
      </div>
    </div>
  </section>
</template>
