<script setup lang="ts">
import { demoData, type DemoMeta } from '#shared/demos'

// A pretend website for each fictional brand, each in its own visual
// identity (see demo-themes.css). Content comes from the same data the
// assistant answers from.
defineProps<{ demo: DemoMeta }>()

const r = demoData.restaurant
const products = demoData.products.slice(0, 6)
const docSections = [...new Set(demoData.docs.map(d => d.section))]
const doc = demoData.docs.find(d => d.id === 'inv-3')!
</script>

<template>
  <div class="dc h-full overflow-hidden text-[0.9375rem]" :class="`theme-${demo.theme}`" aria-hidden="true" inert>
    <!-- Kawali Kitchen: carinderia signboard -->
    <div v-if="demo.theme === 'kawali'" class="kawali min-h-full">
      <div class="awning" />
      <div class="relative px-7 pb-8 pt-5">
        <div class="flex items-center justify-between text-sm font-semibold text-[#2A1A12]">
          <p class="dc-display text-xl text-[#C2381F]">{{ r.name }}</p>
          <p class="hidden gap-5 sm:flex"><span>Menu</span><span>Visit us</span><span>Reserve</span></p>
        </div>

        <div class="mt-8 grid items-center gap-6 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <span class="inline-flex items-center gap-2 rounded-full border-2 border-[#2A1A12] bg-[#2E6B3F] px-3 py-1 text-xs font-bold text-white">
              <span class="h-2 w-2 rounded-full bg-[#9BE27A]" /> Bukas na! Open today
            </span>
            <p class="dc-display mt-4 text-[2.6rem] leading-[1.02] text-[#2A1A12]">Lola's recipes, cooked to order.</p>
            <p class="mt-3 max-w-xs text-[#5A4636]">Lomi, bulalo, and kapeng barako from a Batangas kitchen.</p>
            <span class="mt-5 inline-block rounded-full border-2 border-[#2A1A12] bg-[#C2381F] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#2A1A12]">Book a table</span>
          </div>
          <div class="plate mx-auto">
            <div class="plate-inner">
              <p class="dc-display text-lg leading-tight text-[#2A1A12]">Lomi<br>Batangas</p>
              <p class="mt-1 text-sm font-bold text-[#C2381F]">₱220</p>
            </div>
            <span class="stamp dc-display">House special</span>
          </div>
        </div>
      </div>

      <div class="grid gap-5 px-7 pb-8 sm:grid-cols-[1.4fr_1fr]">
        <div class="chalkboard">
          <p class="dc-display text-2xl text-[#FFF4E0]">Ulam ngayon</p>
          <ul class="mt-3 space-y-2.5">
            <li v-for="m in r.menu.slice(0, 5)" :key="m.name" class="flex items-baseline gap-2 text-[#F4EBDD]">
              <span>{{ m.name }}</span>
              <span class="flex-1 border-b-2 border-dotted border-white/25" />
              <span class="font-semibold text-[#F2B12E]">₱{{ m.price }}</span>
            </li>
          </ul>
        </div>
        <div class="ticket">
          <p class="dc-display text-xl text-[#2A1A12]">Hours</p>
          <ul class="mt-2 space-y-1.5 text-sm text-[#5A4636]">
            <li v-for="h in r.hours" :key="h.days"><span class="font-semibold text-[#2A1A12]">{{ h.days }}</span><br>{{ h.time }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Trailhead Supply: trail map and gear tags -->
    <div v-else-if="demo.theme === 'trail'" class="trail min-h-full">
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

    <!-- Harbor & Pine: concierge editorial -->
    <div v-else-if="demo.theme === 'harbor'" class="min-h-full bg-[#F6F2EA] text-[#14243B]">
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
        <li v-for="l in demoData.listings" :key="l.id" class="grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 py-4">
          <span class="font-mono text-xs text-[#A8824C]">{{ l.id }}</span>
          <span>
            <span class="dc-display block text-xl font-semibold leading-tight">{{ l.title }}</span>
            <span class="text-sm text-[#6B7280]">{{ l.area.replace(' (fictional listing)', '') }}, {{ l.type.toLowerCase() }} for {{ l.mode.toLowerCase() }}</span>
          </span>
          <span class="dc-display text-lg font-semibold text-[#A8824C]">{{ l.price }}</span>
        </li>
      </ul>
    </div>

    <!-- Ledgerloop: dark docs -->
    <div v-else class="min-h-full bg-[#0F0D1A] text-[#E6E3F5]">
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
  </div>
</template>

<style scoped>
/* Kawali */
.kawali {
  background-color: #FFF4E0;
  background-image:
    repeating-linear-gradient(45deg, rgb(194 56 31 / 5%) 0 7px, transparent 7px 14px),
    repeating-linear-gradient(-45deg, rgb(46 107 63 / 5%) 0 7px, transparent 7px 14px);
}

.awning {
  position: relative;
  height: 22px;
  background: repeating-linear-gradient(90deg, #C2381F 0 26px, #FFF4E0 26px 52px);
}

.awning::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -12px;
  height: 12px;
  background:
    radial-gradient(circle at 13px 0, #C2381F 12.5px, transparent 13px) 0 0 / 52px 12px repeat-x,
    radial-gradient(circle at 39px 0, #FFF4E0 12.5px, transparent 13px) 0 0 / 52px 12px repeat-x;
}

.plate {
  position: relative;
  width: 11rem;
  height: 11rem;
  border-radius: 999px;
  background: radial-gradient(circle, #fff 55%, #F2B12E 56%, #F2B12E 62%, #fff 63%);
  border: 2px solid #2A1A12;
  box-shadow: 5px 5px 0 #2A1A12;
  display: grid;
  place-items: center;
}

.plate-inner {
  text-align: center;
}

.stamp {
  position: absolute;
  right: -1.25rem;
  top: -0.5rem;
  transform: rotate(12deg);
  background: #2E6B3F;
  color: #fff;
  font-size: 0.8rem;
  padding: 0.3rem 0.65rem;
  border: 2px solid #2A1A12;
  border-radius: 6px;
}

.chalkboard {
  background: #22382B;
  background-image: radial-gradient(ellipse at 30% 20%, rgb(255 255 255 / 8%), transparent 60%);
  border: 6px solid #8A5A35;
  border-radius: 6px;
  padding: 1rem 1.15rem;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 30%);
}

.ticket {
  background: #fff;
  padding: 1rem 1.1rem 1.3rem;
  border: 2px solid #2A1A12;
  box-shadow: 3px 3px 0 #2A1A12;
  transform: rotate(-1.5deg);
  -webkit-mask: radial-gradient(circle at 8px 100%, transparent 6px, #000 6.5px) 0 0 / 16px 100% repeat-x;
  mask: radial-gradient(circle at 8px 100%, transparent 6px, #000 6.5px) 0 0 / 16px 100% repeat-x;
}

/* Trail */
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

/* Harbor */
.harbor-photo {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #2B4468 0%, #C98F5A 62%, #F2C879 78%, #14243B 79%);
}
</style>
