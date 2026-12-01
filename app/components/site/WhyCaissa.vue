<script setup lang="ts">
import { brand } from '#shared/brand'
</script>

<template>
  <section id="why" class="section bg-cloud">
    <div class="section-wrap">
      <div class="mb-8 lg:mb-12">
        <p class="eyebrow">Why {{ brand.name }}</p>
        <h2 class="h2">What working with us is actually like.</h2>
      </div>

      <ul class="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:gap-y-9 xl:grid-cols-3">
        <li v-for="reason in brand.reasons" :key="reason.title" class="flex gap-4">
          <span class="icon-tile !bg-surface"><SiteIcon :name="reason.icon" /></span>
          <div>
            <h3 class="h3">{{ reason.title }}</h3>
            <p class="mt-2 text-mute">{{ reason.detail }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
