<script setup lang="ts">
import { demoData } from '#shared/demos'

// Northwind IT Service Desk: the internal portal staff open when something breaks.
const articles = demoData.runbook.slice(0, 5)
const queue = [
  { id: 'NW-48217', what: 'Warehouse VPN access, Lipa City', priority: 'P2', state: 'Waiting for approval' },
  { id: 'NW-48206', what: 'Power BI Pro licence', priority: 'P3', state: 'In progress' },
  { id: 'NW-48199', what: 'Printer offline, 3F Ortigas', priority: 'P3', state: 'Resolved' },
]
</script>

<template>
  <div class="min-h-full bg-[#EEF2F8] text-[#16202E]">
    <div class="flex items-center gap-4 border-b border-[#D5DEEA] bg-[#16202E] px-5 py-3 text-sm text-white">
      <p class="flex items-center gap-2 font-semibold">
        <span class="grid h-6 w-6 place-items-center rounded bg-[#2F6FED] text-[0.65rem] font-bold">NW</span>
        Northwind <span class="font-normal text-[#9AA8BC]">Service Desk</span>
      </p>
      <div class="dc-mono ml-auto hidden w-60 items-center justify-between rounded-md bg-white/10 px-3 py-1.5 text-xs text-[#9AA8BC] sm:flex">
        Search the runbook <span class="rounded border border-white/25 px-1.5">/</span>
      </div>
      <span class="rounded-md bg-[#2F6FED] px-3 py-1 text-xs font-semibold">New ticket</span>
    </div>

    <div class="px-5 pb-5 pt-5">
      <p class="dc-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6A7B93]">Internal support</p>
      <p class="mt-1.5 text-[1.9rem] font-semibold leading-tight tracking-tight">What do you need help with?</p>
      <div class="mt-4 grid gap-2 sm:grid-cols-3">
        <span v-for="t in ['Reset my password', 'Request software', 'Report phishing']" :key="t" class="rounded-lg border border-[#D5DEEA] bg-white px-3.5 py-2.5 text-sm font-medium">
          {{ t }}
        </span>
      </div>
    </div>

    <div class="grid gap-4 px-5 pb-6 sm:grid-cols-[1.2fr_1fr]">
      <div>
        <p class="dc-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6A7B93]">Runbook</p>
        <ul class="mt-2 divide-y divide-[#E3E9F2] rounded-lg border border-[#D5DEEA] bg-white">
          <li v-for="a in articles" :key="a.topic" class="px-3.5 py-2.5 text-sm">
            <p class="font-medium">{{ a.topic }}</p>
            <p class="line-clamp-1 text-xs text-[#6A7B93]">{{ a.text }}</p>
          </li>
        </ul>
      </div>
      <div>
        <p class="dc-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6A7B93]">My tickets</p>
        <ul class="mt-2 space-y-2">
          <li v-for="t in queue" :key="t.id" class="rounded-lg border border-[#D5DEEA] bg-white p-3">
            <p class="flex items-center justify-between gap-2">
              <span class="dc-mono text-xs font-semibold">{{ t.id }}</span>
              <span
                class="rounded px-1.5 py-0.5 text-[0.65rem] font-bold"
                :class="t.priority === 'P2' ? 'bg-[#FDECEA] text-[#B4281A]' : 'bg-[#EDF1F8] text-[#4C5E78]'"
              >{{ t.priority }}</span>
            </p>
            <p class="mt-1 text-sm">{{ t.what }}</p>
            <p class="text-xs text-[#6A7B93]">{{ t.state }}</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
