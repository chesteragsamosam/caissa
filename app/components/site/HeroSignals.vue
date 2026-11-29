<script setup lang="ts">
// One notification that cycles through what the assistants produce for the
// (fictional) demo businesses. Sits on the chat card's bottom-left corner.
const signals = [
  {
    title: 'New reservation',
    detail: 'Ana Reyes, 4 guests, Sat 7:00 PM',
    color: '#10A37F',
    icon: 'M4 6.5h12M6 3v2.5M14 3v2.5M4.5 5h11a.5.5 0 01.5.5v10a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-10a.5.5 0 01.5-.5zM7 10.5l2 2 4-4',
  },
  {
    title: 'Hot lead, 82/100',
    detail: 'Family home, ₱10M, moving in 6 months',
    color: '#F25C9A',
    icon: 'M10 3c.5 2.5 3.5 4 3.5 7.5a3.5 3.5 0 01-7 0c0-1.3.6-2.2 1.3-2.9.2 1 .8 1.6 1.4 1.9C9 7.5 9.3 5 10 3zM6 16.5h8',
  },
  {
    title: 'Answered at 2:14 AM',
    detail: 'Order TS-1042 shipped, arriving Thursday',
    color: '#E0A526',
    icon: 'M10 4a6 6 0 100 12 6 6 0 000-12zM10 7v3.2l2.2 1.4',
  },
  {
    title: 'Replied in Tagalog',
    detail: '"Opo, may table pa po para sa 6."',
    color: '#3BA7FF',
    icon: 'M4 5.5h12v7H9l-3.5 3v-3H4v-7z',
  },
]

const index = ref(0)
const shown = ref(false)
const current = computed(() => signals[index.value]!)
let timer: ReturnType<typeof setInterval> | undefined
let start: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    shown.value = true
    return
  }
  start = setTimeout(() => {
    shown.value = true
    timer = setInterval(() => {
      index.value = (index.value + 1) % signals.length
    }, 3800)
  }, 2400)
})

onUnmounted(() => {
  clearTimeout(start)
  clearInterval(timer)
})
</script>

<template>
  <div class="pointer-events-none absolute -bottom-7 left-3 z-10 sm:-left-8" aria-hidden="true">
    <Transition name="signal" mode="out-in">
      <div
        v-if="shown"
        :key="current.title"
        class="flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 shadow-[0_22px_50px_-14px_rgb(5_10_25_/_60%)] ring-1 ring-black/5"
      >
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" :style="{ background: current.color }">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path :d="current.icon" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </span>
        <span class="leading-tight">
          <span class="block text-sm font-semibold text-ink">{{ current.title }}</span>
          <span class="block text-xs text-mute">{{ current.detail }}</span>
        </span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.signal-enter-active {
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.25);
}

.signal-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.signal-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.92);
}

.signal-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}
</style>
