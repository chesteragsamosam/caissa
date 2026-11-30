<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="process" class="section">
    <div class="section-wrap">
      <div class="mb-10 lg:mb-14 lg:text-center">
        <p class="eyebrow">How we work</p>
        <h2 class="h2">Borrowed from the game <br class="hidden lg:block">we are named after.</h2>
        <p class="mt-5 max-w-[38.75rem] text-mute lg:mx-auto">
          Caissa is the goddess of chess. Her game has three phases, and so does every project we take on, plus the analysis that should come before any of them.
        </p>
      </div>

      <ol class="grid gap-9 sm:grid-cols-2 lg:gap-8.5 xl:grid-cols-4">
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
