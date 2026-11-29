<script setup lang="ts">
import { demoData } from '#shared/demos'

const props = defineProps<{ skus: string[] }>()
const items = computed(() => props.skus
  .map(sku => demoData.products.find(p => p.sku === sku))
  .filter(p => p !== undefined))
</script>

<template>
  <ul v-if="items.length" class="grid gap-2" aria-label="Recommended products">
    <li v-for="p in items" :key="p.sku" class="dc-card flex items-center gap-3 p-2.5">
      <span class="grid h-14 w-14 shrink-0 place-items-center rounded-xl font-display text-lg font-bold text-white" :style="{ background: p.swatch }" aria-hidden="true">
        {{ p.name.charAt(0) }}
      </span>
      <div class="min-w-0 flex-1 text-sm">
        <p class="truncate font-semibold">{{ p.name }}</p>
        <p class="text-dim">{{ p.category }} · ★ {{ p.rating }}</p>
      </div>
      <div class="text-right text-sm">
        <p class="font-semibold">${{ p.price }}</p>
        <span class="mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold" style="background: var(--brand); color: var(--brand-ink)">Add to cart</span>
      </div>
    </li>
  </ul>
</template>
