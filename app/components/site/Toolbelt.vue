<script setup lang="ts">
import { stack } from '#shared/tech'
</script>

<template>
  <section class="section-s" aria-labelledby="tools-heading">
    <div class="section-wrap">
      <h2 id="tools-heading" class="mb-8 text-center text-[0.8125rem] font-bold uppercase tracking-[0.17em] text-dim">Built with</h2>
      <ul v-reveal.stagger="55" class="flex flex-wrap items-center justify-center gap-x-9 gap-y-5 lg:justify-between lg:gap-x-6">
        <li v-for="tool in stack" :key="tool.label" class="flex items-center gap-2.5">
          <SiteTechLogo :name="tool.logo" :size="26" />
          <span class="text-[1.0625rem] font-bold tracking-[0.01em] text-[#44557A]">{{ tool.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
