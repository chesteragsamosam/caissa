<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="process" class="section on-dark relative isolate overflow-hidden bg-[linear-gradient(135deg,#0B7A63_0%,#0C5E6B_45%,#13213C_100%)] text-white">
    <div class="absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-mango/25 blur-3xl" aria-hidden="true" />
    <div class="absolute -bottom-48 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky/25 blur-3xl" aria-hidden="true" />
    <div class="section-wrap">
      <h2 class="h2">How a project works</h2>
      <p class="lede mt-4">No long proposals or surprise invoices. You test a working version on your own content early, and the price is fixed before work starts.</p>

      <ol class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(step, i) in profile.process" :key="step.step" class="relative rounded-[1.25rem] bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur">
          <span class="grid h-10 w-10 place-items-center rounded-full bg-mango font-display text-lg font-bold text-ink" aria-hidden="true">
            {{ i + 1 }}
          </span>
          <h3 class="mt-5 font-display text-xl font-semibold tracking-tight">{{ step.step }}</h3>
          <p class="mt-2 text-white/70">{{ step.detail }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
