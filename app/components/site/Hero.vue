<script setup lang="ts">
import { brand } from '#shared/brand'

const assurances = [
  { icon: 'shield', text: 'Security-first delivery' },
  { icon: 'clock', text: 'Fixed quote before work starts' },
  { icon: 'bars', text: 'Outcomes you can measure' },
] as const
</script>

<template>
  <section id="top" class="on-dark relative isolate overflow-hidden">
    <SiteParticles />
    <div class="section-wrap grid items-center gap-14 pb-15 pt-13 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-26 lg:pt-23 xl:gap-20">
      <div data-quiet>
        <h1>
          <SiteBrandLockup />
          <span class="sr-only">: </span>
          <span class="h2 mt-8 block lg:mt-10">{{ brand.tagline }}</span>
        </h1>
        <p class="lede mt-4.5 !max-w-[33.75rem] lg:mt-5">{{ brand.description }}</p>

        <div class="mt-7.5 flex flex-col gap-3 sm:flex-row sm:gap-3.5 lg:mt-9.5">
          <NuxtLink to="/#quote" class="btn btn-primary">Get a free quote</NuxtLink>
          <NuxtLink to="/#work" class="btn btn-ghost">See our work</NuxtLink>
        </div>

        <ul class="mt-9 flex flex-wrap gap-x-7.5 gap-y-3 lg:mt-11">
          <li v-for="a in assurances" :key="a.text" class="flex items-center gap-2.5 text-[0.90625rem] font-medium text-haze">
            <SiteIcon :name="a.icon" :size="19" :weight="2" class="text-sky" />
            {{ a.text }}
          </li>
        </ul>
      </div>

      <SiteHeroBoard class="hidden lg:block" />
    </div>
  </section>
</template>
