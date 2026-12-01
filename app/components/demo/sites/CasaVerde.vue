<script setup lang="ts">
import { demoData } from '#shared/demos'

// Casa Verde Resort: a cove at golden hour, rooms as postcards.
const r = demoData.resort
</script>

<template>
  <div class="min-h-full bg-[#FBF3E4] text-[#1B3A33]">
    <div class="cove relative px-7 pb-24 pt-5 text-[#FFF8EC]">
      <div class="relative flex items-center justify-between text-sm">
        <p class="dc-display text-2xl tracking-wide">Casa Verde</p>
        <p class="hidden gap-5 sm:flex"><span>Rooms</span><span>Day tour</span><span>Getting here</span></p>
      </div>
      <p class="dc-display relative mt-10 max-w-sm text-[2.9rem] font-medium leading-[1.03]">A quiet cove in Laiya.</p>
      <p class="relative mt-3 max-w-xs text-[#EBD9BD]">Four rooms, one long shoreline, breakfast with the tide out.</p>
      <div class="relative mt-6 inline-flex items-stretch overflow-hidden rounded-full bg-[#FFF8EC] text-sm text-[#5C6E62]">
        <span class="px-4 py-2.5">Arrive</span>
        <span class="border-x border-[#E4D6BD] px-4 py-2.5">Depart</span>
        <span class="px-4 py-2.5">2 guests</span>
        <span class="bg-[#1F6F5C] px-5 py-2.5 font-semibold text-[#FFF8EC]">Check rates</span>
      </div>
    </div>

    <div class="-mt-16 px-7 pb-8">
      <ul class="grid gap-3.5 sm:grid-cols-2">
        <li v-for="room in r.rooms" :key="room.name" class="overflow-hidden rounded-xl bg-white shadow-[0_14px_30px_-22px_rgb(27_58_51/55%)]">
          <div class="h-20" :style="{ background: `linear-gradient(135deg, ${room.swatch}, #0F2F2A)` }" />
          <div class="p-4">
            <p class="dc-display text-xl font-medium leading-tight">{{ room.name }}</p>
            <p class="mt-1 text-xs uppercase tracking-[0.08em] text-[#8C9A8F]">Sleeps {{ room.sleeps }}</p>
            <p class="mt-2.5 text-sm text-[#5C6E62]">{{ room.note }}</p>
            <p class="dc-display mt-3 text-lg font-semibold text-[#1F6F5C]">{{ room.rate }}</p>
          </div>
        </li>
      </ul>
      <div class="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#1F6F5C]">
        <span class="rounded-full bg-[#E4EFE6] px-3 py-1.5">Island hopping ₱3,500 / boat</span>
        <span class="rounded-full bg-[#E4EFE6] px-3 py-1.5">Day tour ₱800 / person</span>
        <span class="rounded-full bg-[#E4EFE6] px-3 py-1.5">Check-in {{ r.checkIn }}</span>
        <span class="rounded-full bg-[#E4EFE6] px-3 py-1.5">Free parking</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Sunset over the water, with a palm silhouette at the edge. */
.cove {
  background:
    radial-gradient(60% 40% at 78% 18%, rgb(255 214 140 / 75%), transparent 70%),
    linear-gradient(180deg, #11403E 0%, #1F6F5C 45%, #C8794A 82%, #E8A765 100%);
}

/* The shoreline: a soft band of surf where the sand begins. */
.cove::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 54px;
  background: linear-gradient(180deg, transparent, rgb(251 243 228 / 85%));
}
</style>
