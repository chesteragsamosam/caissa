<script setup lang="ts">
import type { DemoMeta } from '#shared/demos'
import Alon from './sites/Alon.vue'
import Batis from './sites/Batis.vue'
import Bayan from './sites/Bayan.vue'
import Breeze from './sites/Breeze.vue'
import CasaVerde from './sites/CasaVerde.vue'
import Harbor from './sites/Harbor.vue'
import Kawali from './sites/Kawali.vue'
import Ledger from './sites/Ledger.vue'
import Northwind from './sites/Northwind.vue'
import Sentra from './sites/Sentra.vue'
import Trail from './sites/Trail.vue'
import Vellum from './sites/Vellum.vue'

// A pretend website for each fictional brand, each in its own visual
// identity (see demo-themes.css). Content comes from the same data the
// assistant answers from, so the page and the chat never disagree.
const props = defineProps<{ demo: DemoMeta }>()

const SITES = {
  kawali: Kawali,
  batis: Batis,
  casaverde: CasaVerde,
  breeze: Breeze,
  alon: Alon,
  trail: Trail,
  bayan: Bayan,
  ledger: Ledger,
  sentra: Sentra,
  northwind: Northwind,
  harbor: Harbor,
  vellum: Vellum,
} as const

// Each site reads the same demo data the assistant answers from, so none of
// them needs the meta passed in; the theme only picks which one to show.
const site = computed(() => SITES[props.demo.theme])
</script>

<template>
  <div class="dc h-full overflow-hidden text-[0.9375rem]" :class="`theme-${demo.theme}`" aria-hidden="true" inert>
    <component :is="site" />
  </div>
</template>
