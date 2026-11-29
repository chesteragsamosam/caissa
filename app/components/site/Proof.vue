<script setup lang="ts">
import { profile } from '#shared/profile'

const config = useRuntimeConfig()
const portrait = `${config.app.baseURL}${profile.photo.src}`
const stack = profile.skills.flatMap(group => group.items).slice(0, 18)
</script>

<template>
  <section id="about" class="section dot-grid">
    <div class="section-wrap grid items-start gap-12 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
      <img
        :src="portrait"
        :alt="profile.photo.alt"
        width="640"
        height="800"
        loading="lazy"
        decoding="async"
        class="aspect-[4/5] w-full max-w-[320px] rounded-[1.25rem] object-cover object-[center_18%] grayscale shadow-[0_30px_60px_-25px_rgb(19_33_60_/_50%)] ring-4 ring-white"
      >

      <div>
        <h2 class="h2">You work directly with me</h2>
        <div class="mt-6 max-w-[62ch] space-y-4 text-lg text-mute">
          <p>
            I'm a software engineer from Lipa City in the Philippines. For nine years I've built production websites and apps, including five years on one of the most used digital wallets in the country, where reliability isn't optional.
          </p>
          <p>
            Now I put that experience into AI. No agency layers or handoffs: the person you talk to is the person who builds your assistant, tests it, and keeps it running.
          </p>
        </div>

        <ul class="mt-10 grid gap-6 sm:grid-cols-3">
          <li v-for="company in profile.companies" :key="company.id" class="border-t border-line pt-4">
            <p class="font-semibold">{{ company.company }}</p>
            <p class="text-sm text-dim">{{ company.roles[0]?.title }}, {{ company.roles[0]?.dates.replace('—', 'to') }}</p>
          </li>
        </ul>

        <h3 class="mt-10 text-sm font-semibold">Tools I build with</h3>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="item in stack" :key="item" class="chip">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
