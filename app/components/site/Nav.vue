<script setup lang="ts">
const route = useRoute()

const links = [
  { to: '/#demos', label: 'Demos' },
  { to: '/#services', label: 'Services' },
  { to: '/#process', label: 'How it works' },
  { to: '/#faq', label: 'FAQ' },
]

const open = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(() => route.fullPath, () => {
  open.value = false
})

// Pages with a dark hero ask for a light-on-dark nav until the visitor scrolls.
const onDark = computed(() => route.meta.heroTone === 'dark' && !scrolled.value && !open.value)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 transition-[background-color,box-shadow]"
    :class="[
      scrolled || open ? 'bg-paper/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : '',
      onDark ? 'text-white' : 'text-ink',
    ]"
  >
    <div class="section-wrap flex h-16 items-center justify-between gap-6">
      <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Chester Agsamosam, home">
        <span class="grid h-8 w-8 place-items-center rounded-[10px] font-display text-sm font-bold transition-colors" :class="onDark ? 'bg-white text-ink' : 'bg-ink text-white'" aria-hidden="true">
          ca
        </span>
        <span class="font-display text-[1.05rem] font-semibold tracking-tight">Chester Agsamosam</span>
      </NuxtLink>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Primary">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="onDark ? '!text-white/75 hover:!text-white' : ''"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn !py-2.5" :class="onDark ? 'btn-mango' : 'btn-ink'">
          Get a quote
        </NuxtLink>
      </nav>

      <button
        class="grid h-10 w-10 place-items-center rounded-full border md:hidden"
        :class="onDark ? 'border-white/30 bg-white/10 text-white' : 'border-line-strong bg-surface text-ink'"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path v-if="!open" d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          <path v-else d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <div v-if="open" id="mobile-menu" class="border-t border-line bg-paper md:hidden">
      <nav class="section-wrap flex flex-col gap-1 py-4" aria-label="Mobile">
        <NuxtLink v-for="item in links" :key="item.to" :to="item.to" class="rounded-lg px-2 py-3 text-lg font-medium">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#quote" class="btn btn-ink mt-2">
          Get a quote
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
