<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="services" class="section">
    <div class="section-wrap">
      <div class="mb-7 grid gap-6 lg:mb-13 lg:grid-cols-2 lg:items-end lg:gap-15">
        <div>
          <p class="eyebrow">What we do</p>
          <h2 class="h2">Four disciplines, <br class="hidden lg:block">one accountable team.</h2>
        </div>
        <p class="max-w-[35rem] text-mute">
          The letters of CAISSA are the work: <strong class="text-ink">I</strong>ntelligent <strong class="text-ink">S</strong>oftware, <strong class="text-ink">S</strong>ystems and <strong class="text-ink">A</strong>utomation. You get one point of contact across all of it, not four vendors pointing at each other.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:gap-5.5 xl:grid-cols-4">
        <article v-for="service in profile.services" :key="service.title" class="card flex flex-col">
          <div class="flex items-center gap-3.5 sm:block">
            <span class="icon-tile"><SiteIcon :name="service.icon" /></span>
            <h3 class="h3 sm:mt-5">{{ service.title }}</h3>
          </div>
          <p class="mt-3 text-mute">{{ service.outcome }}</p>
          <ul class="mt-auto flex flex-wrap gap-1.75 pt-5" :aria-label="`Included in ${service.title}`">
            <li v-for="item in service.deliverables" :key="item" class="pill">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
