<script setup lang="ts">
// Chessboard-and-circuit artwork. Each pattern is a 9x5 board: A is a Trust
// Blue square, n a dimmer one. `boards` joins that many side by side; the slice
// crop then keeps squares near 40px whatever the width.
const props = withDefaults(defineProps<{ pattern?: number, boards?: number }>(), { pattern: 0, boards: 2 })

const PATTERNS = [
  { rows: ['A.A...n..', '.n.A...n.', '....A...A', '.n.A.A.A.', 'n.n.n.n..'], y: 40 },
  { rows: ['..A.....A', '.n.....A.', 'n.n.A....', '...A...n.', 'n.......n'], y: 120 },
  { rows: ['A.n.....n', '.n.A.n.A.', '....n.n..', '.n.....n.', 'A.n...n.A'], y: 40 },
  { rows: ['....A.n.n', '...n...n.', 'n...A.n.n', '...n.....', 'n........'], y: 120 },
]

const at = (i: number) => PATTERNS[i % PATTERNS.length]!
const main = computed(() => at(props.pattern))
const width = computed(() => props.boards * 360)

const cells = computed(() => Array.from({ length: props.boards }, (_, b) =>
  at(props.pattern + b).rows.flatMap((row, r) => [...row].flatMap((cell, c) =>
    cell === '.' ? [] : [{ x: b * 360 + c * 40, y: r * 40, fill: cell === 'A' ? '#1662F0' : '#17428F' }],
  )),
).flat())

const node = computed(() => props.boards * 198)
const trace = computed(() => `M0 ${main.value.y}H${node.value}l61 40H${width.value}`)
</script>

<template>
  <svg :viewBox="`0 0 ${width} 200`" preserveAspectRatio="xMidYMid slice" class="block w-full" aria-hidden="true">
    <rect :width="width" height="200" fill="#0B1F44" />
    <rect v-for="c in cells" :key="`${c.x}-${c.y}`" :x="c.x" :y="c.y" width="40" height="40" :fill="c.fill" />
    <path :d="trace" fill="none" stroke="#12B8E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <circle :cx="node" :cy="main.y" r="5" fill="#12B8E8" />
  </svg>
</template>
