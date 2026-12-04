<script setup lang="ts">
import { brand } from '#shared/brand'
</script>

<template>
  <section id="process" class="section">
    <div class="section-wrap">
      <div v-reveal class="mb-10 lg:mb-14 lg:text-center">
        <p class="eyebrow">How we work</p>
        <h2 class="h2">From first conversation to long-term support.</h2>
        <p class="mt-5 max-w-[41.25rem] text-mute lg:mx-auto">
          Seven stages, each one ending in something you can see and approve. You are never
          waiting months to find out what was built.
        </p>
      </div>

      <ol v-reveal.stagger="90" class="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:gap-y-10 xl:grid-cols-4">
        <li v-for="(stage, i) in brand.process" :key="stage.step" class="flex flex-col">
          <div class="mb-4 flex items-center gap-3">
            <span class="step shrink-0">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <h3 class="h3 mb-2.5">{{ stage.step }}</h3>
          <p class="text-[0.96875rem] text-mute">{{ stage.detail }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
