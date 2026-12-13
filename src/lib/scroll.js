import Lenis from 'lenis'

let lenis = null

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmoothScroll() {
  if (reduceMotion() || lenis) return
  lenis = new Lenis({ autoRaf: true, lerp: 0.1 })
}

// Scroll to a section by id, leaving room for the fixed navbar.
export function scrollToId(id, immediate = false) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -80, immediate })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: immediate ? 'auto' : 'smooth' })
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}
