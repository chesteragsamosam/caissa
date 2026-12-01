<script setup lang="ts">
import { brand } from '#shared/brand'

// The headline carries the positioning, so the brand lockup is deliberately not
// the h1 here: the wordmark is already in the header, and a visitor needs to
// learn what we build before they learn what we are called.
const assurances = [
  { icon: 'clock', text: 'Fixed quote before work starts' },
  { icon: 'shield', text: 'You own the code and the data' },
  { icon: 'cycle', text: 'Support and maintenance after launch' },
] as const
</script>

<template>
  <section id="top" class="on-dark relative isolate overflow-hidden">
    <SiteParticles />
    <div class="section-wrap grid items-center gap-14 pb-15 pt-13 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-26 lg:pt-23 xl:gap-20">
      <div data-quiet>
        <p class="eyebrow">{{ brand.positioning }}</p>
        <h1 class="display">We build software that moves your business forward.</h1>
        <p class="lede mt-5.5 !max-w-[35rem] lg:mt-6.5">
          We design and develop custom web applications, business systems and digital solutions
          tailored to how your business actually runs. From first concept through to deployment,
          we turn ideas and day-to-day operational problems into practical software.
        </p>

        <div class="mt-7.5 flex flex-col gap-3 sm:flex-row sm:gap-3.5 lg:mt-9.5">
          <NuxtLink to="/#quote" class="btn btn-primary">Start a project</NuxtLink>
          <NuxtLink to="/services/" class="btn btn-ghost">Explore our services</NuxtLink>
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
