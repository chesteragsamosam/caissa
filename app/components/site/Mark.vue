<script setup lang="ts">
// The Board Core mark: a C with a chessboard core and a circuit line.
// `reversed` is the version for navy grounds (blue ring, Cloud notches).
// Always decorative here: the wordmark or link label next to it names it.
const props = withDefaults(defineProps<{ size?: number, reversed?: boolean }>(), { size: 32, reversed: false })

const ink = computed(() => props.reversed ? '#EEF4FF' : '#0B1F44')
const notchStroke = computed(() => props.reversed ? '#1662F0' : '#FFFFFF')
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 120 120" class="shrink-0" aria-hidden="true">
    <path fill="#1662F0" d="M98.64 94.79A52 52 0 1 1 98.64 25.21L74.86 46.62A20 20 0 1 0 74.86 73.38Z" />
    <g :stroke="notchStroke" stroke-width="3" stroke-linejoin="round">
      <path :fill="ink" d="M41.36 108.55A52 52 0 0 1 8.00 60.00L24.00 60.00A36 36 0 0 0 47.10 93.61ZM41.36 11.45A52 52 0 0 1 98.64 25.21L86.75 35.91A36 36 0 0 0 47.10 26.39Z" />
    </g>
    <path d="M60 60H103" stroke="#12B8E8" stroke-width="6" stroke-linecap="round" fill="none" />
    <circle cx="108" cy="60" r="6.5" fill="none" stroke="#12B8E8" stroke-width="4.5" />
    <rect x="47" y="47" width="13" height="13" rx="2" :fill="ink" />
    <rect x="60" y="47" width="13" height="13" rx="2" fill="#12B8E8" />
    <rect x="47" y="60" width="13" height="13" rx="2" fill="#12B8E8" />
    <rect x="60" y="60" width="13" height="13" rx="2" :fill="ink" />
  </svg>
</template>
