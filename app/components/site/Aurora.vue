<script setup lang="ts">
// Night-sky background for dark sections: drifting colour light, grain, and
// optionally the particle field. Purely decorative.
withDefaults(defineProps<{ particles?: boolean, density?: number, calm?: boolean }>(), {
  particles: false,
  density: 1,
  calm: false,
})
</script>

<template>
  <div class="aurora" :class="{ 'aurora-calm': calm }" aria-hidden="true">
    <div class="blob blob-jade" />
    <div class="blob blob-sky" />
    <div class="blob blob-mango" />
    <div class="blob blob-rose" />
    <div class="grid-lines" />
    <ClientOnly>
      <SiteSparks v-if="particles" :density="density" />
    </ClientOnly>
    <div class="grain" />
  </div>
</template>

<style scoped>
.aurora {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 50% -10%, #1B3766 0%, #0E1A33 55%, #0A1428 100%);
}

.blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(80px);
  mix-blend-mode: screen;
  will-change: transform;
  animation: drift 22s ease-in-out infinite alternate;
}

.blob-jade {
  width: 46rem;
  height: 34rem;
  left: -12rem;
  top: -10rem;
  background: #10A37F;
  opacity: 0.55;
}

.blob-sky {
  width: 38rem;
  height: 30rem;
  right: -10rem;
  top: -6rem;
  background: #3BA7FF;
  opacity: 0.38;
  animation-duration: 26s;
  animation-delay: -6s;
}

.blob-mango {
  width: 26rem;
  height: 22rem;
  right: 12%;
  bottom: -9rem;
  background: #FFC94D;
  opacity: 0.32;
  animation-duration: 19s;
  animation-delay: -3s;
}

.blob-rose {
  width: 30rem;
  height: 24rem;
  left: 28%;
  bottom: -14rem;
  background: #F25C9A;
  opacity: 0.3;
  animation-duration: 24s;
  animation-delay: -10s;
}

.aurora-calm .blob {
  opacity: 0.26;
}

.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgb(255 255 255 / 5%) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(255 255 255 / 5%) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, black 10%, transparent 75%);
}

.grain {
  position: absolute;
  inset: 0;
  opacity: 0.09;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

@keyframes drift {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(6%, 8%, 0) scale(1.12); }
  100% { transform: translate3d(-5%, 3%, 0) scale(0.94); }
}

/* On phones the same glow would cover the whole screen; keep it to the edges. */
@media (max-width: 640px) {
  .blob-jade { width: 22rem; height: 18rem; left: -9rem; top: -7rem; opacity: 0.45; }
  .blob-sky { width: 18rem; height: 16rem; right: -8rem; opacity: 0.32; }
  .blob-mango { width: 14rem; height: 12rem; opacity: 0.26; }
  .blob-rose { width: 16rem; height: 14rem; opacity: 0.24; }
}

@media (prefers-reduced-motion: reduce) {
  .blob { animation: none; }
}
</style>
