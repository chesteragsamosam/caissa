<script setup lang="ts">
import { brand } from '#shared/brand'
import { services } from '#shared/services'

const route = useRoute()

const links = [
  { to: '/solutions/', label: 'Solutions', section: '/solutions' },
  { to: '/portfolio/', label: 'Portfolio', section: '/portfolio' },
  { to: '/about/', label: 'About', section: '/about' },
]

const isCurrent = (section?: string) => Boolean(section && route.path.startsWith(section))
const onServices = computed(() => route.path.startsWith('/services'))

const open = ref(false)
/** Desktop dropdown. Opens on hover or focus, closes on route change or Escape. */
const servicesOpen = ref(false)

watch(() => route.fullPath, () => {
  open.value = false
  servicesOpen.value = false
})
</script>

<template>
  <header class="on-dark sticky top-0 z-30 border-b border-navy-line">
    <div class="section-wrap flex h-16 items-center justify-between gap-6 lg:h-19.5">
      <NuxtLink to="/" class="flex" :aria-label="`${brand.fullName}, home`">
        <SiteLogo reversed />
      </NuxtLink>

      <nav class="hidden items-center gap-7.5 md:flex" aria-label="Primary">
        <div
          class="relative"
          @mouseenter="servicesOpen = true"
          @mouseleave="servicesOpen = false"
          @focusin="servicesOpen = true"
          @focusout="servicesOpen = false"
        >
          <NuxtLink
            to="/services/"
            class="flex items-center gap-1.5 text-[0.96875rem] transition-colors hover:text-white"
            :class="onServices ? 'font-semibold text-white' : 'font-medium text-haze'"
            :aria-expanded="servicesOpen"
            @keydown.escape="servicesOpen = false"
          >
            Services
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" class="transition-transform" :class="servicesOpen && 'rotate-180'">
              <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>

          <div v-show="servicesOpen" class="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
            <ul class="overflow-hidden rounded-[1rem] border border-navy-line bg-navy-2 py-2 shadow-float">
              <li v-for="service in services" :key="service.slug">
                <NuxtLink
                  :to="`/services/${service.slug}/`"
                  class="block px-4 py-2.5 text-[0.9375rem] font-medium text-haze transition-colors hover:bg-navy-3 hover:text-white"
                >
                  {{ service.navLabel }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="text-[0.96875rem] transition-colors hover:text-white"
          :class="isCurrent(item.section) ? 'font-semibold text-white' : 'font-medium text-haze'"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn btn-primary btn-s">Start a project</NuxtLink>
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

    <div v-if="open" id="mobile-menu" class="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy-line md:hidden">
      <nav class="section-wrap flex flex-col gap-1 pb-6 pt-3" aria-label="Mobile">
        <NuxtLink to="/services/" class="py-3 text-lg font-medium" @click="open = false">Services</NuxtLink>
        <ul class="mb-1 border-l border-navy-line pl-4">
          <li v-for="service in services" :key="service.slug">
            <NuxtLink
              :to="`/services/${service.slug}/`"
              class="block py-2.5 text-[0.9375rem] text-haze"
              @click="open = false"
            >
              {{ service.navLabel }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink v-for="item in links" :key="item.to" :to="item.to" class="py-3 text-lg font-medium" @click="open = false">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn btn-primary mt-2" @click="open = false">Start a project</NuxtLink>
      </nav>
    </div>
  </header>
</template>
