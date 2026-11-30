<script setup lang="ts">
// The line icons from the CAISSA brand sheet.
const paths = {
  code: ['M9 7 3 13l6 6', 'M15 7l6 6-6 6'],
  server: ['M5 4h14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M5 14h14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z', 'M7 7h.01M7 17h.01'],
  nodes: ['M14.4 5a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0z', 'M7.4 17a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0z', 'M21.4 17a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0z', 'M12 7.4 6.6 14.9M12 7.4l5.4 7.5M7.4 17h9.2'],
  cycle: ['M20 11a8 8 0 0 0-13.7-5.3L4 8', 'M4 4v4h4', 'M4 13a8 8 0 0 0 13.7 5.3L20 16', 'M20 20v-4h-4'],
  shield: ['M12 3l7 3v6c0 4.2-2.9 7.9-7 9-4.1-1.1-7-4.8-7-9V6z', 'M9 12l2 2 4-4'],
  clock: ['M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0z', 'M12 7.5V12l3 2'],
  bars: ['M4 20V10M10 20V4M16 20v-7M22 20H2'],
  people: ['M12.2 8a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0z', 'M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5', 'M16.5 5.2a3.2 3.2 0 0 1 0 5.6M18 19c0-2.4-.9-4.1-2.2-5.2'],
  mail: ['M5.5 5.5h13A2.5 2.5 0 0 1 21 8v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16V8a2.5 2.5 0 0 1 2.5-2.5z', 'M3.8 7 12 13l8.2-6'],
  phone: ['M5 3.8h3.8l1.7 4.2-2.3 1.6a11 11 0 0 0 5.2 5.2l1.6-2.3 4.2 1.7V18c0 1.3-1 2.3-2.3 2.2C9.4 19.6 4.4 14.6 3.8 6.1 3.7 4.8 4.7 3.8 5 3.8z'],
  pin: ['M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z', 'M14.6 10a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0z'],
} as const

withDefaults(defineProps<{ name: 'code' | 'server' | 'nodes' | 'cycle' | 'shield' | 'clock' | 'bars' | 'people' | 'mail' | 'phone' | 'pin', size?: number, weight?: number }>(), { size: 23, weight: 1.9 })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="weight" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
    <path v-for="d in paths[name]" :key="d" :d="d" />
  </svg>
</template>
