<script setup lang="ts">
import { solutions } from '#shared/solutions'

// On the home page this is a trimmed set; the full list lives on /solutions/.
const props = withDefaults(defineProps<{ limit?: number, showLink?: boolean }>(), {
  limit: 0,
  showLink: false,
})

const shown = computed(() => (props.limit > 0 ? solutions.slice(0, props.limit) : solutions))
</script>

<template>
  <section id="solutions" class="section bg-cloud">
    <div class="section-wrap">
      <div class="mb-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
        <div>
          <p class="eyebrow">Solutions</p>
          <h2 class="h2">The problems we get called about.</h2>
          <p class="mt-4.5 max-w-[38.75rem] text-mute">
            Most projects start with an operational headache rather than a technology choice.
            These are the ones that come up most.
          </p>
        </div>
        <NuxtLink v-if="showLink" to="/solutions/" class="btn btn-ink btn-s shrink-0">All solutions</NuxtLink>
      </div>

      <ul class="grid gap-4 md:grid-cols-2 lg:gap-5.5 xl:grid-cols-3">
        <li v-for="item in shown" :key="item.id" class="card !bg-surface flex flex-col">
          <span class="icon-tile"><SiteIcon :name="item.icon" /></span>
          <h3 class="h3 mt-5">{{ item.problem }}</h3>
          <p class="mt-3 text-mute">{{ item.build }}</p>
          <p class="mt-auto flex items-start gap-2.5 border-t border-line pt-4.5 text-[0.9375rem] font-semibold text-ink">
            <svg class="mt-1 shrink-0 text-accent" width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            {{ item.outcome }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
