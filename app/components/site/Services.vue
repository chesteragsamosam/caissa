<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="services" class="section wash-b">
    <div class="section-wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <h2 class="h2">What I can build for you</h2>
        <p class="lede mt-4">{{ profile.summary }}</p>
      </div>

      <div class="divide-y divide-line border-y border-line">
        <article v-for="service in profile.services" :key="service.title" class="py-8">
          <h3 class="h3 text-2xl">{{ service.title }}</h3>
          <p class="mt-2 max-w-[60ch] text-mute">{{ service.outcome }}</p>
          <ul class="mt-4 flex flex-wrap gap-2" :aria-label="`Included in ${service.title}`">
            <li v-for="item in service.deliverables" :key="item" class="chip">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
