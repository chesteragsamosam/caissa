<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePetPhysics, type InteractionType } from '~/composables/usePetPhysics'
import { usePetBehavior } from '~/composables/usePetBehavior'
import { usePetSurface } from '~/composables/usePetSurface'

interface Props {
  /** Brand colour for the shell and its features. */
  color: string
  /** Lighter tint of the same colour, for the parts that touch a dark ground. */
  colorLight: string
  size?: number
  targetX: number
  targetY: number
  phrases: string[]
  repelX?: number
  repelY?: number
  hasFlower?: boolean
  isPrimary?: boolean
  autoSpeech?: boolean
}

const props = defineProps<Props>()

/* Brand palette (see app/assets/css/main.css). */
const NAVY = '#0B1F44'   // Navy Ink
const CLOUD = '#EEF4FF'  // Cloud
const SKY = '#9BE6FF'    // Sky
const CYAN = '#12B8E8'   // Signal Cyan
const BLUE = '#1662F0'   // Trust Blue
const NAVY_LINE = '#1D3B6E'
const LINE = '#E3ECFB'

const targetX = computed(() => props.targetX)
const targetY = computed(() => props.targetY)
const repelX = computed(() => props.repelX)
const repelY = computed(() => props.repelY)

const {
  posX,
  posY,
  scaleX,
  scaleY,
  bob,
  trickRotation,
  trickJump,
  distance,
  triggerInteraction: triggerPhysics
} = usePetPhysics({
  targetX,
  targetY,
  repelX,
  repelY,
  isPrimary: props.isPrimary
})

const {
  emotion,
  displayedSpeech,
  say,
  clearSpeech
} = usePetBehavior({
  phrases: props.phrases,
  distance: distance,
  autoSpeech: computed(() => props.autoSpeech !== false)
})

const { isDarkGround, opacity } = usePetSurface({
  posX,
  posY,
  radius: computed(() => 26 * (props.size || 1)),
  hasBubble: computed(() => Boolean(displayedSpeech.value)),
})

/* The shell stays paper-white: it reads against navy sections and the brand
   blues alike, and on white it is carried by its outline and shadow. Only the
   parts that touch the ground switch to the lighter tint. */
const groundColor = computed(() => (isDarkGround.value ? props.colorLight : props.color))

/* A soft navy shadow lifts the pet off light grounds; a sky glow does the same
   on dark ones, so the silhouette never disappears into the page. */
const halo = computed(() => (isDarkGround.value
  ? `drop-shadow(0 0 10px rgb(155 230 255 / 45%)) drop-shadow(0 4px 10px rgb(11 31 68 / 35%))`
  : `drop-shadow(0 6px 14px rgb(11 31 68 / 22%))`))

const bubbleStyle = computed(() => (isDarkGround.value
  ? { background: NAVY, color: CLOUD, boxShadow: `inset 0 0 0 1px ${NAVY_LINE}`, borderBottom: `2px solid ${props.colorLight}` }
  : { background: '#FFFFFF', color: NAVY, boxShadow: `inset 0 0 0 1px ${LINE}`, borderBottom: `2px solid ${props.color}` }))

const cheekColor = computed(() => (props.hasFlower ? SKY : groundColor.value))

/* A bubble that runs off the edge of the window cannot be read, so it slides
   back inside instead of being clipped. */
const bubbleEl = ref<HTMLElement | null>(null)
const bubbleWidth = ref(0)
const viewportWidth = ref(0)
const BUBBLE_MARGIN = 12

function measureViewport() {
  viewportWidth.value = window.innerWidth
}

watch(displayedSpeech, async () => {
  await nextTick()
  bubbleWidth.value = bubbleEl.value?.offsetWidth ?? 0
})

onMounted(() => {
  measureViewport()
  window.addEventListener('resize', measureViewport)
})

onUnmounted(() => {
  window.removeEventListener('resize', measureViewport)
})

const bubbleShift = computed(() => {
  if (!bubbleWidth.value || !viewportWidth.value) return 0
  const scale = props.size || 1
  const half = (bubbleWidth.value * scale) / 2
  const left = posX.value - half
  const right = posX.value + half
  // The bubble lives inside the scaled wrapper, so undo the scale on the shift.
  if (left < BUBBLE_MARGIN) return (BUBBLE_MARGIN - left) / scale
  if (right > viewportWidth.value - BUBBLE_MARGIN) {
    return (viewportWidth.value - BUBBLE_MARGIN - right) / scale
  }
  return 0
})

let lastPlayfulRemarkAt = 0
const PLAYFUL_REMARK_COOLDOWN = 30000

function triggerInteraction(type: InteractionType) {
  triggerPhysics(type)
  const now = Date.now()
  if (now - lastPlayfulRemarkAt > PLAYFUL_REMARK_COOLDOWN && Math.random() < 0.25) {
    lastPlayfulRemarkAt = now
    say(type === 'bump' ? 'Boop!' : 'Wheee!')
  }
}

defineExpose({
  posX,
  posY,
  triggerInteraction,
  say,
  clearSpeech
})
</script>

<template>
  <div
    class="pet-layer fixed top-0 left-0 pointer-events-none"
    :style="{
      transform: `translate3d(${posX}px, ${posY}px, 0)`,
      opacity,
      filter: halo,
    }"
  >
    <div
      class="relative"
      :style="{
        transform: `scale(${props.size || 1})`,
        marginLeft: '-30px',
        marginTop: '-30px'
      }"
    >
      <div
        class="relative"
        :style="{ transform: `translateY(${bob + trickJump}px) scale(${scaleX}, ${scaleY}) rotate(${trickRotation}deg)` }"
      >
        <svg
          width="60"
          height="60"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8" y="12" width="24" height="20" rx="8" fill="#FFFFFF" :stroke="color" stroke-width="2" />
          <template v-if="emotion !== 'blink'">
            <circle cx="15" cy="20" r="3" :fill="color" />
            <circle cx="15" cy="19" r="1" fill="white" opacity="0.6" />
            <circle cx="25" cy="20" r="3" :fill="color" />
            <circle cx="25" cy="19" r="1" fill="white" opacity="0.6" />
            <circle
              cx="15" cy="20" r="1" fill="white" opacity="0.8"
              :style="{ transform: `translate(${(targetX - posX)/50}px, ${(targetY - posY)/50}px)` }"
            />
            <circle
              cx="25" cy="20" r="1" fill="white" opacity="0.8"
              :style="{ transform: `translate(${(targetX - posX)/50}px, ${(targetY - posY)/50}px)` }"
            />
            <template v-if="emotion === 'angry'">
              <line x1="12" y1="17" x2="17" y2="19" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
              <line x1="28" y1="17" x2="23" y2="19" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
            </template>
          </template>
          <template v-else>
            <line x1="13" y1="20" x2="17" y2="20" :stroke="color" stroke-width="2" stroke-linecap="round" />
            <line x1="23" y1="20" x2="27" y2="20" :stroke="color" stroke-width="2" stroke-linecap="round" />
          </template>
          <path
            v-if="emotion === 'happy'"
            d="M17 24 Q20 26 23 24"
            :stroke="color" stroke-width="1.5" stroke-linecap="round"
          />
          <path
            v-if="emotion === 'surprised'"
            d="M19 25 A1 1 0 1 1 21 25 A1 1 0 1 1 19 25"
            :stroke="color" stroke-width="1.5" fill="none"
          />
          <path
            v-if="emotion === 'excited'"
            d="M16 25 Q20 28 24 25"
            :stroke="color" stroke-width="1.5" stroke-linecap="round"
          />
          <path
            v-if="emotion === 'angry'"
            d="M17 25 L23 25"
            :stroke="color" stroke-width="1.5" stroke-linecap="round"
          />
          <path
            v-if="emotion === 'blink'"
            d="M18 25 L22 25"
            :stroke="color" stroke-width="1" stroke-linecap="round"
          />
          <line x1="20" y1="12" x2="20" y2="6" :stroke="groundColor" stroke-width="2" />
          <circle cx="20" cy="5" r="2" :fill="groundColor" />
          <circle
            cx="11" cy="22" r="1.5" :fill="cheekColor" :opacity="props.hasFlower ? '0.65' : '0.35'"
          />
          <circle
            cx="29" cy="22" r="1.5" :fill="cheekColor" :opacity="props.hasFlower ? '0.65' : '0.35'"
          />
          <g v-if="props.hasFlower" transform="translate(26, 10)">
            <line x1="4" y1="4" x2="4" y2="8" :stroke="CYAN" stroke-width="1" />
            <circle cx="4" cy="2" r="1.5" :fill="SKY" />
            <circle cx="6" cy="3" r="1.5" :fill="SKY" />
            <circle cx="6" cy="5" r="1.5" :fill="SKY" />
            <circle cx="4" cy="6" r="1.5" :fill="SKY" />
            <circle cx="2" cy="5" r="1.5" :fill="SKY" />
            <circle cx="2" cy="3" r="1.5" :fill="SKY" />
            <circle cx="4" cy="4" r="1.2" :fill="BLUE" />
          </g>
        </svg>
      </div>
      <div
        v-if="displayedSpeech"
        ref="bubbleEl"
        class="pet-bubble absolute -top-9 left-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium"
        :style="{ ...bubbleStyle, transform: `translateX(calc(-50% + ${bubbleShift}px))` }"
      >
        {{ displayedSpeech }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.pet-layer {
  will-change: transform, opacity, filter;
  transition: opacity 450ms ease, filter 450ms ease;
}

.pet-bubble {
  transition: background 450ms ease, color 450ms ease, box-shadow 450ms ease;
}
</style>
