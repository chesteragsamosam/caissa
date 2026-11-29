<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="top" class="on-dark relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:pb-28">
    <SiteAurora particles class="-z-10" />

    <div class="section-wrap grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
      <div>
        <p class="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1.5 pr-3.5 text-sm text-white/85 ring-1 ring-white/15 backdrop-blur">
          <span class="relative grid h-5 w-5 place-items-center rounded-full bg-jade-glow/25" aria-hidden="true">
            <span class="absolute h-2 w-2 animate-ping rounded-full bg-jade-glow/70 motion-reduce:animate-none" />
            <span class="h-2 w-2 rounded-full bg-[#3EE0B0]" />
          </span>
          Taking new client projects
        </p>

        <h1 class="display text-shine mt-6 text-[clamp(2.9rem,6.8vw,5.6rem)]">
          Websites that answer, book, and sell for you.
        </h1>
        <p class="lede mt-6">
          I'm Chester. {{ profile.headline }}
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <NuxtLink to="/#demos" class="btn btn-mango !px-6 !py-3.5 text-base">Try the live demos</NuxtLink>
          <NuxtLink to="/#quote" class="btn btn-ghost-light !px-6 !py-3.5 text-base">Get a free quote</NuxtLink>
        </div>
        <p class="mt-4 text-sm text-white/60">No sign-up. Chat with a real AI assistant in English or Tagalog.</p>

        <dl class="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
          <div v-for="item in profile.snapshot" :key="item.label" class="flex flex-col">
            <dt class="text-sm leading-snug text-white/60">{{ item.label }}</dt>
            <dd class="order-first font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">{{ item.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="relative">
        <div class="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(16_163_127_/_45%),transparent)] blur-2xl" aria-hidden="true" />
        <SiteHeroPreview />
        <SiteHeroSignals />
      </div>
    </div>
  </section>
</template>
