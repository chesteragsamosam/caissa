<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="process" class="section">
    <div class="section-wrap">
      <div v-reveal class="mb-10 lg:mb-14 lg:text-center">
        <p class="eyebrow">How we work</p>
        <h2 class="h2">From audit to handover.</h2>
        <p class="mt-5 max-w-[38.75rem] text-mute lg:mx-auto">
          Four phases, named after the stages of a chess game.
        </p>
      </div>

      <ol v-reveal.stagger="90" class="grid gap-9 sm:grid-cols-2 lg:gap-8.5 xl:grid-cols-4">
        <li v-for="(step, i) in profile.process" :key="step.step">
          <div class="mb-4.5 flex items-center gap-3" aria-hidden="true">
            <span class="step">0{{ i + 1 }}</span>
            <span class="h-px flex-1 bg-line" />
          </div>
          <p class="step mb-2">{{ step.phase }}</p>
          <h3 class="h3 mb-2.5">{{ step.step }}</h3>
          <p class="text-mute">{{ step.detail }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
