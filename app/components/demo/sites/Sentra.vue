<script setup lang="ts">
import { demoData } from '#shared/demos'

// Sentra Health: the member portal, plan tiers and the policy library.
const plans = [
  { name: 'Essential', limit: '₱150,000 a year', premium: '₱9,800', extras: 'Dental as an add-on' },
  { name: 'Prime', limit: '₱300,000 a year', premium: '₱16,500', extras: 'Dental included' },
  { name: 'Elite', limit: '₱500,000 a year', premium: '₱28,000', extras: 'Dental and optical, no room cap' },
]
const sections = [...new Set(demoData.policyDocs.map(d => d.section))]
const clause = demoData.policyDocs.find(d => d.id === 'lim-2')!
</script>

<template>
  <div class="min-h-full bg-[#F1F5FD] text-[#0F1B33]">
    <div class="flex items-center justify-between border-b border-[#DCE5F5] bg-white px-6 py-3.5 text-sm">
      <p class="flex items-center gap-2.5 font-semibold">
        <span class="grid h-7 w-7 place-items-center rounded-md bg-[#1D4ED8] text-white">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1.5l4.5 2v4c0 2.5-2 4.4-4.5 5-2.5-.6-4.5-2.5-4.5-5v-4L7 1.5z" stroke="currentColor" stroke-width="1.4" /><path d="M5.2 7l1.4 1.4L9 5.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
        </span>
        Sentra Health
      </p>
      <p class="hidden gap-5 text-[#5A6A88] sm:flex"><span>Benefits</span><span>Claims</span><span>Network</span><span class="font-semibold text-[#1D4ED8]">Member app</span></p>
    </div>

    <div class="px-6 pb-6 pt-6">
      <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]">Plan documents</p>
      <p class="dc-display mt-2 text-[2.1rem] font-semibold leading-[1.08] tracking-tight">Know what is covered<br>before you need it.</p>
      <ul class="mt-5 grid gap-2.5 sm:grid-cols-3">
        <li v-for="p in plans" :key="p.name" class="rounded-xl border border-[#DCE5F5] bg-white p-3.5">
          <p class="text-sm font-bold">{{ p.name }}</p>
          <p class="mt-1 text-lg font-bold text-[#1D4ED8]">{{ p.limit }}</p>
          <p class="mt-1 text-xs text-[#5A6A88]">{{ p.premium }} per member a year</p>
          <p class="mt-2 border-t border-[#EEF2FA] pt-2 text-xs text-[#5A6A88]">{{ p.extras }}</p>
        </li>
      </ul>
    </div>

    <div class="grid gap-4 px-6 pb-7 sm:grid-cols-[9rem_1fr]">
      <ul class="space-y-0.5 text-sm text-[#5A6A88]">
        <li
          v-for="s in sections"
          :key="s"
          class="rounded-md px-2.5 py-1.5"
          :class="s === clause.section ? 'bg-white font-semibold text-[#1D4ED8] shadow-[inset_2px_0_0_#1D4ED8]' : ''"
        >
          {{ s }}
        </li>
      </ul>
      <article class="rounded-xl border border-[#DCE5F5] bg-white p-4">
        <p class="dc-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#8494B0]">{{ clause.section }} · clause {{ clause.id }}</p>
        <p class="mt-1.5 text-base font-semibold">{{ clause.title }}</p>
        <p class="mt-2 text-sm leading-relaxed text-[#44536F]">{{ clause.text }}</p>
        <p class="mt-3 rounded-lg bg-[#F1F5FD] p-3 text-xs text-[#44536F]">
          Not sure how a clause applies to you? Ask the assistant. Every answer shows the clause it came from.
        </p>
      </article>
    </div>
  </div>
</template>
