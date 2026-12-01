<script setup lang="ts">
import { demoData } from '#shared/demos'

// Bayan Cargo Express: a tracking page in freight livery.
const shipment = demoData.shipments[0]!
const lanes = demoData.lanes.slice(0, 4)
</script>

<template>
  <div class="min-h-full bg-[#F2F4F7] text-[#1B2A3A]">
    <div class="flex items-center justify-between bg-[#1B2A3A] px-6 py-3.5 text-[#FFD23F]">
      <p class="dc-display flex items-center gap-2.5 text-lg font-bold uppercase tracking-[0.06em]">
        <span class="grid h-7 w-9 place-items-center rounded-[3px] bg-[#FFD23F] text-[0.7rem] font-bold text-[#1B2A3A]">BCX</span>
        Bayan Cargo
      </p>
      <p class="dc-mono hidden text-[0.7rem] uppercase tracking-wide text-white/70 sm:block">Luzon · Visayas · Mindanao</p>
    </div>

    <div class="bg-[#22384D] px-6 pb-7 pt-6 text-white">
      <p class="dc-display text-[2.3rem] font-bold uppercase leading-[0.95]">Track your<br>cargo</p>
      <div class="mt-4 flex max-w-md items-stretch overflow-hidden rounded-[4px] bg-white">
        <span class="dc-mono flex-1 px-3.5 py-2.5 text-sm text-[#66798C]">BCX-77301</span>
        <span class="dc-display bg-[#FFD23F] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-[#1B2A3A]">Track</span>
      </div>
    </div>

    <div class="px-6 py-6">
      <div class="rounded-[4px] border-l-4 border-[#FFD23F] bg-white p-4">
        <p class="flex items-baseline justify-between">
          <span class="dc-mono text-sm font-semibold">{{ shipment.reference }}</span>
          <span class="dc-display rounded-full bg-[#E7F3EA] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#1E6B3F]">{{ shipment.state }}</span>
        </p>
        <p class="mt-1 text-xs text-[#66798C]">{{ shipment.from }} to {{ shipment.to }} · {{ shipment.weight }}</p>
        <ol class="mt-3.5 space-y-2.5">
          <li v-for="s in shipment.steps" :key="s.label" class="flex items-start gap-2.5 text-sm">
            <span class="mt-1.5 h-2 w-2 shrink-0 rotate-45" :style="{ background: s.done ? '#1B2A3A' : '#C3CDD8' }" />
            <span class="min-w-0 flex-1" :class="s.done ? '' : 'text-[#8795A4]'">{{ s.label }}</span>
            <span class="dc-mono shrink-0 text-[0.7rem] uppercase text-[#8795A4]">{{ s.at }}</span>
          </li>
        </ol>
      </div>

      <p class="dc-display mt-6 text-xs font-bold uppercase tracking-[0.12em] text-[#66798C]">Rates by lane</p>
      <ul class="mt-2 divide-y divide-[#E2E7EC] rounded-[4px] bg-white">
        <li v-for="l in lanes" :key="l.lane" class="px-4 py-2.5 text-sm">
          <p class="dc-display font-bold uppercase tracking-wide">{{ l.lane }}</p>
          <p class="text-xs text-[#66798C]">{{ l.service }} · {{ l.rate }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>
