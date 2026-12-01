<script setup lang="ts">
import { demoData } from '#shared/demos'

// Ledgerloop: dark docs with a command palette.
const docSections = [...new Set(demoData.docs.map(d => d.section))]
const doc = demoData.docs.find(d => d.id === 'inv-3')!
</script>

<template>
  <div class="min-h-full bg-[#0F0D1A] text-[#E6E3F5]">
    <div class="flex items-center gap-4 border-b border-[#2E2848] px-5 py-3 text-sm">
      <p class="flex items-center gap-2 font-semibold">
        <span class="h-6 w-6 rounded-lg bg-[linear-gradient(135deg,#7C5CFF,#3CE6B4)]" /> Ledgerloop <span class="font-normal text-[#9A94BE]">Docs</span>
      </p>
      <div class="dc-mono ml-auto hidden w-56 items-center justify-between rounded-lg border border-[#2E2848] bg-[#17142A] px-3 py-1.5 text-xs text-[#9A94BE] sm:flex">
        Search docs <span class="rounded border border-[#3A3260] px-1.5">Ctrl K</span>
      </div>
      <span class="rounded-lg bg-[#7C5CFF] px-3 py-1 text-xs font-semibold text-white">Sign in</span>
    </div>
    <div class="grid grid-cols-[10.5rem_1fr]">
      <ul class="space-y-0.5 border-r border-[#2E2848] p-3 text-sm text-[#9A94BE]">
        <li v-for="s in docSections" :key="s" class="rounded-md px-2.5 py-1.5" :class="s === doc.section ? 'bg-[#7C5CFF]/15 font-medium text-[#E6E3F5] shadow-[inset_2px_0_0_#7C5CFF]' : ''">{{ s }}</li>
      </ul>
      <article class="p-6">
        <p class="dc-mono text-xs text-[#9A94BE]">docs / {{ doc.section.toLowerCase() }} / recurring</p>
        <p class="mt-2 text-[1.85rem] font-semibold tracking-tight">{{ doc.title }}</p>
        <p class="mt-3 max-w-[52ch] leading-relaxed text-[#C3BEDD]">{{ doc.text }}</p>
        <pre class="dc-mono mt-5 overflow-hidden rounded-xl border border-[#2E2848] bg-[#17142A] p-4 text-[0.78rem] leading-relaxed"><span class="text-[#9A94BE]"># Create a monthly invoice</span>
<span class="text-[#3CE6B4]">curl</span> -X POST api.ledgerloop.example/v1/invoices \
  -d client=<span class="text-[#F2C879]">"acme"</span> \
  -d repeat=<span class="text-[#F2C879]">"monthly"</span></pre>
        <div class="mt-5 rounded-xl border border-[#7C5CFF]/50 bg-[#7C5CFF]/10 p-3.5 text-sm text-[#C9C2F2]">
          Can't find it? Ask the assistant. It reads every article and cites its sources.
        </div>
      </article>
    </div>
  </div>
</template>
