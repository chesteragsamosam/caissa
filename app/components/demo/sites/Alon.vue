<script setup lang="ts">
import { demoData } from '#shared/demos'

// Alon Coding School: a cohort page, bright and plainly priced.
const programs = demoData.programs
</script>

<template>
  <div class="min-h-full bg-[#F3F0FF] text-[#1A1240]">
    <div class="flex items-center justify-between px-7 py-4 text-sm font-semibold">
      <p class="flex items-center gap-2.5">
        <span class="grid h-8 w-8 place-items-center rounded-xl bg-[#4C35D9] text-white">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 11c2-4 4 4 6 0s4-4 6 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
        </span>
        <span class="dc-display text-lg">Alon Coding School</span>
      </p>
      <p class="hidden gap-5 font-medium text-[#5B4FA8] sm:flex"><span>Courses</span><span>Scholarships</span><span>Apply</span></p>
    </div>

    <div class="px-7 pb-6 pt-5">
      <p class="dc-display text-[2.6rem] font-bold leading-[1.02] tracking-tight">
        Learn to build software.<br><span class="text-[#4C35D9]">Online or in Lipa City.</span>
      </p>
      <p class="mt-3 max-w-md text-[#574B8C]">Live classes, small cohorts, code review from a mentor every week. No degree needed to start.</p>
      <div class="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
        <span class="rounded-full bg-[#4C35D9] px-3.5 py-1.5 text-white">0 percent instalment plans</span>
        <span class="rounded-full bg-white px-3.5 py-1.5 text-[#4C35D9]">30 percent off for fresh graduates</span>
        <span class="rounded-full bg-white px-3.5 py-1.5 text-[#4C35D9]">2 full scholarships per cohort</span>
      </div>
    </div>

    <ul class="grid gap-3 px-7 pb-8 sm:grid-cols-2">
      <li v-for="p in programs" :key="p.code" class="rounded-2xl bg-white p-4 ring-1 ring-[#E3DDFB]">
        <p class="dc-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#8A7FD0]">{{ p.code }}</p>
        <p class="dc-display mt-1 text-base font-bold leading-tight">{{ p.name }}</p>
        <p class="mt-1.5 text-xs text-[#6F64A8]">{{ p.length }}</p>
        <p class="dc-display mt-2.5 text-xl font-bold text-[#4C35D9]">{{ p.tuition }}</p>
        <p class="mt-2 inline-block rounded-md bg-[#F3F0FF] px-2 py-1 text-[0.7rem] font-semibold text-[#4C35D9]">{{ p.next }}</p>
      </li>
    </ul>
  </div>
</template>
