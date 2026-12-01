<script setup lang="ts">
import { demoData } from '#shared/demos'

// Vellum Talent Partners: an open-roles board set like a letterpress page.
// The brief carries the whole package; the board shows only the range.
const roles = demoData.roles.map(r => ({ ...r, pay: r.salary.split(' a month')[0] }))
</script>

<template>
  <div class="min-h-full bg-[#F4F7EF] text-[#14402F]">
    <div class="flex items-center justify-between border-b border-[#14402F]/15 px-7 py-4 text-sm">
      <p class="dc-display text-xl font-semibold tracking-[0.01em]">Vellum Talent Partners</p>
      <p class="hidden gap-5 text-[#4D6A5C] sm:flex"><span>Roles</span><span>For employers</span><span>Contact</span></p>
    </div>

    <div class="px-7 pb-6 pt-8">
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-[#7B9A5C]">Now hiring</p>
      <p class="dc-display mt-2.5 max-w-md text-[2.6rem] font-medium leading-[1.04]">Four open roles. No fees, ever, for candidates.</p>
      <p class="mt-3 max-w-sm text-[#4D6A5C]">Technology and finance teams across the Philippines. We reply to every application within two working days.</p>
    </div>

    <ul class="px-7 pb-8">
      <li v-for="r in roles" :key="r.id" class="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 border-t border-[#14402F]/15 py-4">
        <span class="dc-display text-xl font-semibold leading-tight">{{ r.title }}</span>
        <span class="dc-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#7B9A5C]">{{ r.id }}</span>
        <span class="text-sm text-[#4D6A5C]">{{ r.setup }}</span>
        <span class="text-right text-sm font-semibold">{{ r.pay }}<span class="font-normal text-[#7B9A5C]"> / month</span></span>
      </li>
      <li class="border-t border-[#14402F]/15 pt-4 text-xs text-[#4D6A5C]">
        Screening call, then the client interviews. Documents are only asked for after an offer.
      </li>
    </ul>
  </div>
</template>
