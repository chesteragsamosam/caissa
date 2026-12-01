<script setup lang="ts">
import { brand } from '#shared/brand'

// The full-size reversed lockup from the brand sheet, for navy heroes.
</script>

<template>
  <span class="flex items-center gap-3.5 sm:gap-6">
    <SiteMark reversed motion="reveal" class="h-auto w-[4.25rem] max-[359px]:w-13 sm:w-26" />
    <span class="flex flex-col gap-2 sm:gap-2.25">
      <span class="text-[clamp(2.75rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-[0.06em] text-white">{{ brand.name }}</span>
      <span class="sr-only">&nbsp;</span>
      <span class="whitespace-nowrap text-[0.5625rem] font-semibold uppercase leading-none tracking-[0.1em] text-sky sm:text-[0.75rem] sm:tracking-[0.2em]">{{ brand.descriptor }}</span>
    </span>
  </span>
</template>
