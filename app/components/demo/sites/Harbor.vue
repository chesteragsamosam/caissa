<script setup lang="ts">
import { demoData } from '#shared/demos'

// Harbor & Pine: a concierge in editorial type.
const listings = demoData.listings
</script>

<template>
  <div class="min-h-full bg-[#F6F2EA] text-[#14243B]">
    <div class="flex items-center justify-between border-b border-[#A8824C]/50 px-7 py-4 text-sm">
      <p class="hidden gap-5 sm:flex"><span>Buy</span><span>Rent</span></p>
      <p class="dc-display text-2xl font-semibold tracking-wide">Harbor &amp; Pine</p>
      <p class="hidden gap-5 sm:flex"><span>Sell</span><span>Advisors</span></p>
    </div>
    <div class="grid items-stretch gap-0 sm:grid-cols-2">
      <div class="px-7 py-9">
        <p class="text-sm text-[#A8824C]">Homes and condos across Luzon</p>
        <p class="dc-display mt-3 text-[2.9rem] font-medium leading-[1.02]">Find the place that fits your life.</p>
        <p class="mt-4 max-w-xs text-[#4A5568]">A private advisor for every search, from first viewing to keys in hand.</p>
        <div class="mt-6 flex max-w-xs items-center border-b border-[#14243B] pb-2 text-sm text-[#6B7280]">
          <span class="flex-1">City, area, or project</span>
          <span class="bg-[#A8824C] px-3 py-1.5 font-semibold text-[#14243B]">Search</span>
        </div>
      </div>
      <div class="harbor-photo min-h-[15rem]">
        <svg viewBox="0 0 300 200" class="absolute inset-x-0 bottom-0 w-full" preserveAspectRatio="none">
          <path d="M0 150 Q75 140 150 148 T300 142 V200 H0z" fill="#14243B" opacity=".9" />
          <path d="M40 150 v-34 l26-20 26 20 v34z M170 148 v-46 l34-26 34 26 v46z" fill="#0C1626" />
          <rect x="180" y="112" width="10" height="12" fill="#F2C879" /><rect x="206" y="112" width="10" height="12" fill="#F2C879" /><rect x="52" y="124" width="8" height="10" fill="#F2C879" />
        </svg>
      </div>
    </div>
    <ul class="divide-y divide-[#A8824C]/40 border-t border-[#A8824C]/40 px-7">
      <li v-for="l in listings" :key="l.id" class="grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 py-4">
        <span class="font-mono text-xs text-[#A8824C]">{{ l.id }}</span>
        <span>
          <span class="dc-display block text-xl font-semibold leading-tight">{{ l.title }}</span>
          <span class="text-sm text-[#6B7280]">{{ l.area.replace(' (fictional listing)', '') }}, {{ l.type.toLowerCase() }} for {{ l.mode.toLowerCase() }}</span>
        </span>
        <span class="dc-display text-lg font-semibold text-[#A8824C]">{{ l.price }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.harbor-photo {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #2B4468 0%, #C98F5A 62%, #F2C879 78%, #14243B 79%);
}
</style>
