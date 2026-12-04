<script setup lang="ts">
import { brand } from '#shared/brand'
import { profile } from '#shared/profile'

const config = useRuntimeConfig()
const portrait = `${config.app.baseURL}${profile.photo.src}`
</script>

<template>
  <section class="section bg-cloud" aria-label="About the name">
    <div class="section-wrap">
      <div v-reveal class="mx-auto grid max-w-[56.25rem] gap-6 sm:grid-cols-[4.75rem_1fr] sm:gap-8.5">
        <SiteMark :size="66" />
        <div>
          <p class="statement">
            You talk directly to the engineer who designs, builds and supports your system, from
            the first conversation through to the years after launch.
          </p>
          <p class="mt-4 text-mute">
            Named after Caissa, the goddess of chess. Every system we build is meant to hold up a few
            moves later, not only on launch day.
          </p>
          <p class="name-phrase name-phrase-s mt-5">
            <span class="sr-only">{{ brand.name }} stands for {{ brand.meaning }}.</span>
            <span v-for="l in brand.letters" :key="l.word" aria-hidden="true"><b>{{ l.letter }}</b>{{ l.word.slice(1) }}</span>
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div class="flex items-center gap-3.25">
              <img :src="portrait" alt="" width="44" height="44" loading="lazy" decoding="async" class="h-11 w-11 rounded-full object-cover object-[50%_30%]">
              <div class="leading-tight">
                <p class="font-bold">{{ profile.name }}</p>
                <p class="mt-1 text-sm text-dim">{{ brand.founderTitle }}</p>
              </div>
            </div>
            <NuxtLink to="/about/" class="link">About CAISSA</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
