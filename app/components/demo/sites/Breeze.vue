<script setup lang="ts">
import { demoData } from '#shared/demos'

// CoolBreeze: a service-van page. Rate card up front, nothing decorative.
const rates = demoData.rateCard.slice(0, 6)
const areas = demoData.serviceAreas
</script>

<template>
  <div class="min-h-full bg-[#EAF2FA] text-[#102A43]">
    <div class="flex items-center justify-between bg-[#0B6BB5] px-6 py-3 text-sm text-white">
      <p class="dc-display flex items-center gap-2 text-lg font-bold uppercase tracking-wide">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="1.5" y="4" width="17" height="8" rx="1.5" stroke="currentColor" stroke-width="1.6" />
          <path d="M4.5 14.5h11M6 17h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        CoolBreeze
      </p>
      <p class="dc-mono text-xs tracking-wide">(043) 555 0164 · Mon to Sat, 8 AM to 6 PM</p>
    </div>
    <div class="hazard" />

    <div class="px-6 pb-6 pt-6">
      <p class="dc-display text-[2.4rem] font-bold uppercase leading-[0.95]">Aircon cleaning,<br>repair, installation.</p>
      <p class="mt-3 max-w-sm text-[#486581]">Batangas, Laguna and Metro Manila. Technicians confirm the price on site before they start.</p>
      <div class="mt-5 grid gap-2 sm:grid-cols-3">
        <span class="spec">1 month workmanship warranty</span>
        <span class="spec">Same-day slots in Lipa</span>
        <span class="spec">Official receipt</span>
      </div>
    </div>

    <div class="px-6 pb-7">
      <p class="dc-display text-xs font-bold uppercase tracking-[0.12em] text-[#0B6BB5]">Rate card</p>
      <table class="mt-2.5 w-full border-collapse overflow-hidden rounded-lg bg-white text-sm">
        <tbody>
          <tr v-for="(r, i) in rates" :key="r.job" :class="i % 2 ? 'bg-[#F6F9FD]' : ''">
            <td class="px-3.5 py-2.5 align-top">
              {{ r.job }}
              <span class="dc-mono block text-[0.68rem] uppercase tracking-wide text-[#829AB1]">{{ r.mins }} min</span>
            </td>
            <td class="px-3.5 py-2.5 text-right align-top font-semibold text-[#0B6BB5]">{{ r.price }}</td>
          </tr>
        </tbody>
      </table>
      <ul class="mt-4 grid gap-1.5 text-xs text-[#486581] sm:grid-cols-2">
        <li v-for="a in areas" :key="a.area" class="flex gap-2">
          <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0B6BB5]" />
          <span>{{ a.area }} <span class="text-[#829AB1]">({{ a.fee.toLowerCase() }})</span></span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.hazard {
  height: 8px;
  background: repeating-linear-gradient(135deg, #F5B700 0 10px, #102A43 10px 20px);
}

.spec {
  background: #fff;
  border-left: 3px solid #0B6BB5;
  padding: 0.5rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #243B53;
}
</style>
