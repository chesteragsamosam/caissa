/**
 * `v-reveal`: the element fades and rises into place when it scrolls into
 * view, and rewinds when it leaves, so the move plays again on every visit
 * to the section rather than once per page load.
 *
 *   v-reveal            the element itself moves
 *   v-reveal.stagger    its direct children move, one after another
 *   v-reveal.stagger="90"  the same, with 90ms between children
 *
 * The styling lives in main.css under `[data-reveal]`. Nothing is hidden
 * until this runs in the browser, so the server-rendered page and anyone
 * without JavaScript sees the finished section. A reduced-motion preference
 * skips the whole thing for the same reason.
 */
// Counted from the middle of the viewport outwards, so the trigger does not
// depend on how tall the section is.
const BAND = '0px 0px -10% 0px'
const STEP = 70

export default defineNuxtPlugin((nuxtApp) => {
  const observed = new WeakMap<Element, IntersectionObserver>()

  function targets(el: HTMLElement, stagger: boolean) {
    return stagger ? [...el.children] as HTMLElement[] : [el]
  }

  nuxtApp.vueApp.directive<HTMLElement, number | string | undefined>('reveal', {
    mounted(el, binding) {
      if (!('IntersectionObserver' in window)) return
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

      const stagger = Boolean(binding.modifiers.stagger)
      const step = Number(binding.value) || STEP
      const parts = targets(el, stagger)
      if (!parts.length) return

      parts.forEach((part, i) => {
        part.dataset.reveal = 'out'
        if (stagger) part.style.setProperty('--reveal-delay', `${i * step}ms`)
      })

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return
          const state = entry.isIntersecting ? 'in' : 'out'
          for (const part of parts) part.dataset.reveal = state
        },
        { threshold: 0, rootMargin: BAND },
      )
      observer.observe(el)
      observed.set(el, observer)
    },

    unmounted(el) {
      observed.get(el)?.disconnect()
      observed.delete(el)
    },
  })
})
