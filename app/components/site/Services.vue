<script setup lang="ts">
import { primaryService, secondaryServices } from '#shared/services'
</script>

<template>
  <section id="services" class="section">
    <div class="section-wrap">
      <div v-reveal class="mb-7 grid gap-6 lg:mb-13 lg:grid-cols-2 lg:items-end lg:gap-15">
        <div>
          <p class="eyebrow">What we do</p>
          <h2 class="h2">Software built around your business.</h2>
        </div>
        <p class="max-w-[35rem] text-mute">
          Development is the core of the practice. Infrastructure, integrations and consulting
          keep it running, and AI adds intelligent features on top.
        </p>
      </div>

      <!-- The primary offer gets a full-width panel; the rest sit underneath it. -->
      <article v-reveal class="rounded-[1.0625rem] bg-cloud p-6 ring-1 ring-line-strong lg:rounded-[1.25rem] lg:p-10">
        <div class="grid gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <div class="flex items-center gap-3.5">
              <span class="icon-tile !h-13 !w-13 !bg-accent !text-white">
                <SiteIcon :name="primaryService.icon" :size="26" />
              </span>
              <span class="pill !bg-accent/12 !text-accent">Primary service</span>
            </div>
            <h3 class="h2 mt-5 !text-[clamp(1.5rem,2.4vw,2rem)]">
              <NuxtLink :to="`/services/${primaryService.slug}/`" class="transition-colors hover:text-accent">
                {{ primaryService.title }}
              </NuxtLink>
            </h3>
            <p class="mt-3.5 text-[1.0625rem] text-mute">{{ primaryService.outcome }}</p>
            <NuxtLink :to="`/services/${primaryService.slug}/`" class="btn btn-primary btn-s mt-6.5">
              What we build
            </NuxtLink>
          </div>

          <ul class="grid gap-x-7 gap-y-2.5 sm:grid-cols-2 lg:self-center" :aria-label="`${primaryService.title} capabilities`">
            <li v-for="item in primaryService.items" :key="item" class="flex items-start gap-2.5 text-[0.96875rem] font-medium">
              <svg class="mt-1.5 shrink-0 text-accent" width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              {{ item }}
            </li>
          </ul>
        </div>
      </article>

      <div v-reveal.stagger class="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5.5 lg:gap-5.5 xl:grid-cols-3">
        <article v-for="service in secondaryServices" :key="service.slug" class="card flex flex-col">
          <div class="flex items-center gap-3.5 sm:block">
            <span class="icon-tile"><SiteIcon :name="service.icon" /></span>
            <h3 class="h3 sm:mt-5">
              <NuxtLink :to="`/services/${service.slug}/`" class="transition-colors hover:text-accent">{{ service.title }}</NuxtLink>
            </h3>
          </div>
          <p class="mt-3 text-mute">{{ service.outcome }}</p>
          <ul class="mt-auto flex flex-wrap gap-1.75 pt-5" :aria-label="`Included in ${service.title}`">
            <li v-for="item in service.items" :key="item" class="pill">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
