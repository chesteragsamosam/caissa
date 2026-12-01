<script setup lang="ts">
// Ordered to read as a web-and-software stack first.
const tools = ['TypeScript', 'Vue & Nuxt', 'Laravel', 'MySQL', 'Tailwind CSS', 'Cloudflare']
</script>

<template>
  <section class="section-s" aria-labelledby="tools-heading">
    <div class="section-wrap">
      <h2 id="tools-heading" class="mb-7 text-center text-[0.8125rem] font-bold uppercase tracking-[0.17em] text-dim">Built with</h2>
      <ul class="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:justify-between">
        <li v-for="tool in tools" :key="tool" class="text-[1.0625rem] font-bold tracking-[0.04em] text-[#6B7C9C]">{{ tool }}</li>
      </ul>
    </div>
  </section>
</template>
