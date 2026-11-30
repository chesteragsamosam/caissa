<script setup lang="ts">
import { brand } from '#shared/brand'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const missing = computed(() => props.error.statusCode === 404)
const heading = computed(() => missing.value ? 'Page not found.' : 'Something went wrong.')

useSeoMeta({
  title: () => `${heading.value.replace('.', '')} | ${brand.name}`,
  robots: 'noindex',
})

const leave = (redirect: string) => clearError({ redirect })
</script>

<template>
  <NuxtLayout>
    <main id="main">
      <section class="on-dark relative isolate overflow-hidden">
        <SiteParticles />
        <div class="section-wrap flex min-h-[65vh] flex-col justify-center py-16">
          <div data-quiet class="w-fit">
            <p class="eyebrow">Error {{ error.statusCode }}</p>
            <h1 class="display">{{ heading }}</h1>
            <p class="lede mt-5">
              {{ missing ? 'The link may be old or mistyped.' : 'Please try again in a moment.' }}
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" class="btn btn-primary" @click="leave('/')">Go to the home page</button>
              <button type="button" class="btn btn-ghost" @click="leave('/about/')">About {{ brand.name }}</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  </NuxtLayout>
</template>
