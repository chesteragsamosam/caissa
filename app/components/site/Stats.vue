<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section class="on-dark section-s" aria-label="CAISSA in numbers">
    <div class="section-wrap">
      <dl class="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        <div v-for="item in profile.snapshot" :key="item.label" class="flex flex-col">
          <dt class="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-haze-dim">{{ item.label }}</dt>
          <dd class="stat order-first">{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
