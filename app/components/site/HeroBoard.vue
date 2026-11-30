<script setup lang="ts">
import { profile } from '#shared/profile'

// The hero artwork: a chessboard with two circuit traces running past the
// CAISSA node. A signal travels along each trace.
const cells = Array.from({ length: 6 }, (_, r) => Array.from({ length: 11 }, (_, c) => ({
  x: 40 + c * 40,
  y: 96 + r * 40,
  fill: (r + c) % 2 ? '#0E2650' : '#17428F',
}))).flat()

const labels = [
  { text: 'Software', x: 40, w: 104 },
  { text: 'Systems', x: 152, w: 92 },
  { text: 'AI', x: 252, w: 58 },
  { text: 'Automation', x: 318, w: 120 },
]

const facts = [
  { x: 40, value: profile.snapshot[0].value, label: 'IN PRODUCTION' },
  { x: 170, value: 'EN · FIL', label: 'LANGUAGES' },
  { x: 320, value: 'Documented', label: 'HANDOVER' },
]

const upper = 'M40 128H250L290 176H480'
const lower = 'M40 300H190L232 252H480'
</script>

<template>
  <svg viewBox="0 18 520 394" class="h-auto w-full" font-family="Outfit, sans-serif" aria-hidden="true">
    <rect x="0" y="18" width="520" height="394" rx="22" fill="#112A55" />
    <g opacity=".55">
      <rect v-for="c in cells" :key="`${c.x}-${c.y}`" :x="c.x" :y="c.y" width="40" height="40" :fill="c.fill" />
    </g>

    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path :d="upper" stroke="#12B8E8" stroke-width="3.5" />
      <path :d="lower" stroke="#9BE6FF" stroke-width="2.5" opacity=".75" />
    </g>
    <circle cx="250" cy="128" r="6" fill="#12B8E8" />
    <circle cx="190" cy="300" r="5" fill="#9BE6FF" />
    <circle class="signal" r="4" fill="#FFFFFF" :style="{ offsetPath: `path('${upper}')` }" />
    <circle class="signal signal-late" r="3.5" fill="#FFFFFF" :style="{ offsetPath: `path('${lower}')` }" />

    <rect x="196" y="186" width="128" height="58" rx="13" fill="#1662F0" />
    <rect x="212" y="202" width="12" height="12" rx="2" fill="#EEF4FF" />
    <rect x="226" y="202" width="12" height="12" rx="2" fill="#12B8E8" />
    <rect x="212" y="216" width="12" height="12" rx="2" fill="#12B8E8" />
    <rect x="226" y="216" width="12" height="12" rx="2" fill="#EEF4FF" />
    <text x="250" y="220" fill="#FFFFFF" font-size="15" font-weight="700">CAISSA</text>

    <g font-size="12" font-weight="600" fill="#9BE6FF" text-anchor="middle">
      <template v-for="l in labels" :key="l.text">
        <rect :x="l.x" y="52" :width="l.w" height="30" rx="8" fill="#17336A" />
        <text :x="l.x + l.w / 2" y="71">{{ l.text }}</text>
      </template>
    </g>

    <template v-for="f in facts" :key="f.label">
      <text :x="f.x" y="366" font-size="19" font-weight="800" fill="#FFFFFF">{{ f.value }}</text>
      <text :x="f.x" y="386" font-size="11.5" font-weight="600" fill="#8FA6CC">{{ f.label }}</text>
    </template>
  </svg>
</template>

<style scoped>
.signal {
  opacity: 0;
  animation: travel 5.5s cubic-bezier(0.6, 0, 0.4, 1) infinite;
}

.signal-late {
  animation-delay: 2.4s;
}

@keyframes travel {
  0% { offset-distance: 0%; opacity: 0; }
  6% { opacity: 1; }
  54% { opacity: 1; }
  60%, 100% { offset-distance: 100%; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .signal { display: none; }
}
</style>
