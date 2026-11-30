<script setup lang="ts">
import { demos } from '#shared/demos'
</script>

<template>
  <section id="work" class="section bg-cloud">
    <div class="section-wrap">
      <div class="mb-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
        <div>
          <p class="eyebrow">Selected work</p>
          <h2 class="h2">Problems we solve, <br class="hidden lg:block">built and running.</h2>
        </div>
        <NuxtLink to="/#demos" class="btn btn-ink btn-s">Try all four live</NuxtLink>
      </div>
      <div class="grid gap-4 md:grid-cols-2 lg:gap-6">
        <SiteWorkCard v-for="(d, i) in demos" :key="d.slug" :demo="d" :pattern="i" />
      </div>
      <p class="mt-6 text-sm text-dim">These are working demos for made-up businesses, so you can test them before you hire us.</p>
    </div>
  </section>
</template>
