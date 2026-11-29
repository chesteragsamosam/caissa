<script setup lang="ts">
// Particle field for the dark "night" sections: small message pings that
// drift upward, link to their neighbours, and reach toward the visitor's
// pointer. Pauses when off screen; draws one still frame for reduced motion.
const props = withDefaults(defineProps<{ density?: number }>(), { density: 1 })

const canvas = ref<HTMLCanvasElement | null>(null)

type P = { x: number, y: number, r: number, vx: number, vy: number, phase: number, color: string }
const COLORS = ['255,201,77', '16,163,127', '255,255,255', '120,190,255', '242,92,154']

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let w = 0
  let h = 0
  let particles: P[] = []
  let raf = 0
  let visible = true
  const pointer = { x: -9999, y: -9999 }

  function seed() {
    const count = Math.round(Math.min(110, Math.max(28, (w * h) / 13000)) * props.density)
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(0.08 + Math.random() * 0.32),
      phase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
    }))
  }

  function resize() {
    const rect = el!.getBoundingClientRect()
    w = rect.width
    h = rect.height
    el!.width = Math.round(w * dpr)
    el!.height = Math.round(h * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    seed()
    if (reduce) draw(0)
  }

  function draw(t: number) {
    ctx!.clearRect(0, 0, w, h)
    ctx!.globalCompositeOperation = 'lighter'

    for (const p of particles) {
      if (!reduce) {
        p.x += p.vx + Math.sin(t / 2400 + p.phase) * 0.08
        p.y += p.vy
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
      }
    }

    // Links between near neighbours.
    const LINK = 96
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i]!
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j]!
        const dx = a.x - b.x
        const dy = a.y - b.y
        const d2 = dx * dx + dy * dy
        if (d2 < LINK * LINK) {
          ctx!.strokeStyle = `rgba(160,210,255,${0.09 * (1 - Math.sqrt(d2) / LINK)})`
          ctx!.lineWidth = 0.6
          ctx!.beginPath()
          ctx!.moveTo(a.x, a.y)
          ctx!.lineTo(b.x, b.y)
          ctx!.stroke()
        }
      }
      // Reach toward the pointer.
      const px = a.x - pointer.x
      const py = a.y - pointer.y
      const pd = Math.sqrt(px * px + py * py)
      if (pd < 150) {
        ctx!.strokeStyle = `rgba(255,201,77,${0.35 * (1 - pd / 150)})`
        ctx!.lineWidth = 0.8
        ctx!.beginPath()
        ctx!.moveTo(a.x, a.y)
        ctx!.lineTo(pointer.x, pointer.y)
        ctx!.stroke()
      }
    }

    for (const p of particles) {
      const twinkle = 0.55 + 0.45 * Math.sin(t / 900 + p.phase)
      ctx!.fillStyle = `rgba(${p.color},${0.18 * twinkle})`
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2)
      ctx!.fill()
      ctx!.fillStyle = `rgba(${p.color},${0.85 * twinkle})`
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx!.fill()
    }
    ctx!.globalCompositeOperation = 'source-over'
  }

  function loop(t: number) {
    draw(t)
    raf = requestAnimationFrame(loop)
  }

  function start() {
    if (reduce || raf || !visible || document.hidden) return
    raf = requestAnimationFrame(loop)
  }

  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
  }

  function onPointer(event: PointerEvent) {
    const rect = el!.getBoundingClientRect()
    pointer.x = event.clientX - rect.left
    pointer.y = event.clientY - rect.top
  }

  function onLeave() {
    pointer.x = -9999
    pointer.y = -9999
  }

  function onVisibility() {
    if (document.hidden) stop()
    else start()
  }

  const ro = new ResizeObserver(resize)
  ro.observe(el)
  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting)
    if (visible) start()
    else stop()
  })
  io.observe(el)

  const host = el.parentElement?.parentElement ?? el
  host.addEventListener('pointermove', onPointer)
  host.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', onVisibility)

  resize()
  start()

  onBeforeUnmount(() => {
    stop()
    ro.disconnect()
    io.disconnect()
    host.removeEventListener('pointermove', onPointer)
    host.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', onVisibility)
  })
})
</script>

<template>
  <canvas ref="canvas" class="absolute inset-0 h-full w-full" aria-hidden="true" />
</template>
