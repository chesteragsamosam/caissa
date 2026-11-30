<script setup lang="ts">
// Particle field for the navy heroes: small board squares and circuit nodes
// that drift, link to their neighbours with right-angled traces, and reach
// toward the pointer. Pauses off screen; one still frame for reduced motion.
// Place it as a direct child of a `relative isolate` section; particles fade
// behind any `data-quiet` block there so its text stays easy to read.
const canvas = ref<HTMLCanvasElement | null>(null)

type Particle = { x: number, y: number, size: number, vx: number, vy: number, phase: number, square: boolean, color: string }

// Trust Blue, Signal Cyan, Sky, Cloud.
const COLORS = ['58,123,245', '18,184,232', '155,230,255', '238,244,255']
const LINK = 120
const REACH = 170
const QUIET = 0.22

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  const host = el?.parentElement
  if (!el || !ctx || !host) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const pointer = { x: -9999, y: -9999 }
  let w = 0
  let h = 0
  let raf = 0
  let visible = true
  let particles: Particle[] = []
  let quiet: { x1: number, y1: number, x2: number, y2: number }[] = []

  function measure() {
    const origin = host!.getBoundingClientRect()
    quiet = [...host!.querySelectorAll('[data-quiet]')].map((block) => {
      const r = block.getBoundingClientRect()
      return { x1: r.left - origin.left, y1: r.top - origin.top, x2: r.right - origin.left, y2: r.bottom - origin.top }
    })
  }

  // 1 in open space, easing down to QUIET over a 40px edge around text.
  function strength(p: Particle) {
    let s = 1
    for (const q of quiet) {
      const away = Math.max(q.x1 - p.x, p.x - q.x2, q.y1 - p.y, p.y - q.y2, 0)
      s = Math.min(s, QUIET + (1 - QUIET) * Math.min(1, away / 40))
    }
    return s
  }

  function seed() {
    const count = Math.round(Math.min(90, Math.max(26, (w * h) / 11000)))
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 1.6 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.26,
      vy: -(0.06 + Math.random() * 0.22),
      phase: Math.random() * Math.PI * 2,
      square: Math.random() < 0.6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
    }))
  }

  // Circuit style: run along x, then turn toward the other node.
  function traceLine(x1: number, y1: number, x2: number, y2: number, stroke: string) {
    ctx!.strokeStyle = stroke
    ctx!.beginPath()
    ctx!.moveTo(x1, y1)
    const run = Math.max(0, Math.abs(x2 - x1) - Math.abs(y2 - y1)) * Math.sign(x2 - x1)
    ctx!.lineTo(x1 + run, y1)
    ctx!.lineTo(x2, y2)
    ctx!.stroke()
  }

  function draw(t: number) {
    ctx!.clearRect(0, 0, w, h)
    ctx!.lineWidth = 1

    for (const p of particles) {
      if (reduce) continue
      p.x += p.vx
      p.y += p.vy
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w }
      if (p.x < -8) p.x = w + 8
      if (p.x > w + 8) p.x = -8
    }

    for (let i = 0; i < particles.length; i++) {
      const a = particles[i]!
      const s = strength(a)
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j]!
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < LINK) traceLine(a.x, a.y, b.x, b.y, `rgba(18,184,232,${0.22 * s * (1 - d / LINK)})`)
      }
      const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y)
      if (pd < REACH) traceLine(a.x, a.y, pointer.x, pointer.y, `rgba(155,230,255,${0.45 * s * (1 - pd / REACH)})`)
    }

    for (const p of particles) {
      const alpha = strength(p) * (reduce ? 0.6 : 0.55 + 0.3 * Math.sin(t / 1100 + p.phase))
      ctx!.fillStyle = `rgba(${p.color},${alpha})`
      if (p.square) {
        ctx!.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2)
      }
      else {
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2)
        ctx!.fill()
      }
    }
  }

  function resize() {
    measure()
    const width = host!.clientWidth
    const height = host!.clientHeight
    if (width === w && height === h) return
    // Phones resize a little as the address bar hides; only reseed for real changes.
    const reseed = width !== w || !particles.length
    w = width
    h = height
    el!.width = Math.round(w * dpr)
    el!.height = Math.round(h * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (reseed) seed()
    draw(0)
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
    if (reduce || event.pointerType === 'touch') return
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
  ro.observe(host)
  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting)
    if (visible) start()
    else stop()
  })
  io.observe(el)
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
  <canvas ref="canvas" class="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
</template>
