<script setup lang="ts">
import { demoData } from '#shared/demos'

// Batis Dental Studio: a calm clinic page, soft cards on mint.
const c = demoData.clinic
const services = c.services.filter(s => s.name !== 'Dental x-ray').slice(0, 5)
</script>

<template>
  <div class="batis min-h-full text-[#17322F]">
    <div class="flex items-center justify-between bg-white/80 px-7 py-4 text-sm font-medium backdrop-blur">
      <p class="flex items-center gap-2.5">
        <span class="grid h-7 w-7 place-items-center rounded-full bg-[#0E7C86] text-xs font-bold text-white">B</span>
        <span class="dc-display text-lg font-semibold tracking-tight">Batis Dental Studio</span>
      </p>
      <p class="hidden gap-5 text-[#4C6B68] sm:flex"><span>Services</span><span>Our dentists</span><span>HMO</span></p>
    </div>

    <div class="px-7 pb-7 pt-8">
      <span class="inline-flex items-center gap-2 rounded-full bg-[#DCF2EC] px-3 py-1 text-xs font-semibold text-[#0C6670]">
        <span class="h-1.5 w-1.5 rounded-full bg-[#1BA87C]" /> Open today until 6:00 PM
      </span>
      <p class="dc-display mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-tight">Dentistry that<br>does not rush you.</p>
      <p class="mt-3 max-w-sm text-[#4C6B68]">Same-day slots for toothache. Free consultation with any treatment.</p>
      <div class="mt-5 flex gap-2.5 text-sm font-semibold">
        <span class="rounded-full bg-[#0E7C86] px-5 py-2.5 text-white">Book an appointment</span>
        <span class="rounded-full bg-white px-5 py-2.5 ring-1 ring-[#CBE4E0]">(043) 555 0188</span>
      </div>
    </div>

    <div class="grid gap-4 px-7 pb-7 sm:grid-cols-[1.25fr_1fr]">
      <div class="rounded-2xl bg-white p-5 shadow-[0_8px_24px_-16px_rgb(14_124_134/35%)]">
        <p class="dc-display text-base font-semibold">Price list</p>
        <ul class="mt-3 space-y-2.5 text-sm">
          <li v-for="s in services" :key="s.name" class="flex items-baseline justify-between gap-4 border-b border-[#EAF2F0] pb-2.5 last:border-0 last:pb-0">
            <span>{{ s.name }}<span class="block text-xs text-[#7B9794]">about {{ s.mins }} minutes</span></span>
            <span class="shrink-0 font-semibold text-[#0E7C86]">{{ s.price }}</span>
          </li>
        </ul>
      </div>
      <div class="space-y-3">
        <div v-for="d in c.dentists" :key="d.name" class="flex items-center gap-3 rounded-2xl bg-white p-3.5">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DCF2EC] text-sm font-bold text-[#0C6670]">
            {{ d.name.split(' ')[1]!.charAt(0) }}
          </span>
          <span class="min-w-0 text-sm">
            <span class="block font-semibold">{{ d.name }}</span>
            <span class="block text-xs text-[#7B9794]">{{ d.focus }}</span>
          </span>
        </div>
        <div class="rounded-2xl border border-dashed border-[#9FCFC9] p-3.5 text-xs text-[#4C6B68]">
          HMO accepted: {{ c.hmos.join(', ') }}. Bring your LOA and a valid ID.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.batis {
  background:
    radial-gradient(90% 55% at 100% 0%, #D4EEEA 0%, transparent 65%),
    linear-gradient(180deg, #EAF7F6 0%, #F6FBFA 100%);
}
</style>
