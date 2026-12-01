<script setup lang="ts">
import { demoData } from '#shared/demos'

// Trailhead Supply: topo lines, trail markers and gear tags.
const products = demoData.products.slice(0, 6)
</script>

<template>
  <div class="trail min-h-full">
    <div class="flex items-center justify-between bg-[#1F3B2D] px-6 py-3.5 text-[#EDE6D6]">
      <p class="flex items-center gap-2.5">
        <span class="h-4 w-4 rotate-45 rounded-[2px] bg-[#F26A21]" />
        <span class="dc-display text-lg font-bold uppercase tracking-wide">Trailhead Supply Co.</span>
      </p>
      <p class="dc-display hidden gap-5 text-sm font-semibold uppercase tracking-wide sm:flex">
        <span>Packs</span><span>Shells</span><span>Boots</span><span>Camp</span><span class="text-[#F26A21]">Cart 0</span>
      </p>
    </div>
    <div class="topo-dark relative overflow-hidden bg-[#1F3B2D] px-6 pb-8 pt-6 text-[#EDE6D6]">
      <p class="dc-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F26A21]">Elev. 0 to 3,000 m</p>
      <p class="dc-display mt-1 text-[3.1rem] font-bold uppercase leading-[0.92]">Rain season<br>essentials</p>
      <div class="mt-5 flex flex-wrap gap-2 text-xs">
        <span class="gear-tag">Free shipping $75+</span>
        <span class="gear-tag">30-day returns</span>
        <span class="gear-tag">2-yr warranty</span>
      </div>
    </div>
    <ul class="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3">
      <li v-for="p in products" :key="p.sku" class="product-tag">
        <div class="relative grid aspect-[4/3] place-items-center" :style="{ background: p.swatch }">
          <span class="dc-display text-4xl font-bold text-white/85">{{ p.name.charAt(0) }}</span>
          <span class="absolute left-2 top-2 rounded-[2px] bg-[#EDE6D6] px-1.5 py-0.5 font-mono text-[10px] text-[#1F3B2D]">{{ p.sku }}</span>
        </div>
        <div class="p-2.5">
          <p class="dc-display text-[0.95rem] font-semibold uppercase leading-tight tracking-wide text-[#1F3B2D]">{{ p.name }}</p>
          <p class="mt-1 flex justify-between text-sm"><span class="font-semibold text-[#1F3B2D]">${{ p.price }}</span><span class="text-[#6B7A70]">★ {{ p.rating }}</span></p>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.trail {
  background-color: #EDE6D6;
}

.topo-dark {
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260' viewBox='0 0 260 260' fill='none' stroke='%23EDE6D6' stroke-opacity='.12' stroke-width='1.2'><path d='M130 38c46 0 84 28 78 78s-44 82-90 76-72-40-66-84 32-70 78-70z'/><path d='M130 62c32 0 58 20 54 54s-31 58-62 54-50-28-46-58 22-50 54-50z'/><path d='M130 86c18 0 33 12 31 32s-18 33-35 30-29-16-27-33 13-29 31-29z'/><path d='M-20 214c44-22 88 12 142-6s96-42 160-10'/><path d='M-20 240c54-16 98 16 152 0s92-38 150-8'/><path d='M-20 14c54 22 98-10 152 6s96 32 150 6'/></svg>");
}

.gear-tag {
  border: 1.5px solid #F26A21;
  color: #EDE6D6;
  border-radius: 3px;
  padding: 0.25rem 0.55rem;
  font-family: "Barlow Condensed", sans-serif;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.product-tag {
  position: relative;
  background: #FBF8F1;
  border: 1px solid rgb(31 59 45 / 30%);
  border-radius: 4px;
  overflow: hidden;
}

.product-tag::after {
  content: "";
  position: absolute;
  right: 8px;
  top: 8px;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #EDE6D6;
  box-shadow: inset 0 0 0 1.5px rgb(31 59 45 / 50%);
}
</style>
