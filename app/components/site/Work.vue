<script setup lang="ts">
import { demos } from '#shared/demos'
</script>

<template>
  <section id="work" class="section bg-cloud">
    <div class="section-wrap">
      <div v-reveal class="mb-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
        <div>
          <p class="eyebrow">Demo projects</p>
          <h2 class="h2">Twelve AI assistants, <br class="hidden lg:block">twelve kinds of business.</h2>
        </div>
        <NuxtLink to="/#demos" class="btn btn-ink btn-s">Try them live</NuxtLink>
      </div>
      <div v-reveal.stagger class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <SiteWorkCard v-for="(d, i) in demos" :key="d.slug" :demo="d" :pattern="i" />
      </div>
    </div>
  </section>
</template>
