<script setup lang="ts">
import { brand } from '#shared/brand'

const route = useRoute()

const links = [
  { to: '/#services', label: 'Services' },
  { to: '/#work', label: 'Work', section: '/work' },
  { to: '/#process', label: 'Process' },
  { to: '/about/', label: 'About', section: '/about' },
]

const isCurrent = (section?: string) => Boolean(section && route.path.startsWith(section))

const open = ref(false)

watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <header class="on-dark sticky top-0 z-30 border-b border-navy-line">
    <div class="section-wrap flex h-16 items-center justify-between gap-6 lg:h-19.5">
      <NuxtLink to="/" class="flex" :aria-label="`${brand.fullName}, home`">
        <SiteLogo reversed />
      </NuxtLink>

      <nav class="hidden items-center gap-7.5 md:flex" aria-label="Primary">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="text-[0.96875rem] transition-colors hover:text-white"
          :class="isCurrent(item.section) ? 'font-semibold text-white' : 'font-medium text-haze'"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn btn-primary btn-s">Get a quote</NuxtLink>
      </nav>

      <button
        class="-mr-2.5 grid h-11 w-11 place-items-center rounded-full text-white md:hidden"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path v-if="!open" d="M3 7h18M3 12h18M3 17h18" />
          <path v-else d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </div>

    <div v-if="open" id="mobile-menu" class="border-t border-navy-line md:hidden">
      <nav class="section-wrap flex flex-col gap-1 pb-6 pt-3" aria-label="Mobile">
        <NuxtLink v-for="item in links" :key="item.to" :to="item.to" class="py-3 text-lg font-medium" @click="open = false">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn btn-primary mt-2" @click="open = false">Get a quote</NuxtLink>
      </nav>
    </div>
  </header>
</template>
