<script setup lang="ts">
import { demoData } from '#shared/demos'

// Kawali Kitchen: a carinderia signboard, awning and chalkboard menu.
const r = demoData.restaurant
</script>

<template>
  <div class="kawali min-h-full">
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
</template>

<style scoped>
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
</style>
