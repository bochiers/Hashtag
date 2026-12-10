import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({
  ease: 'power3.out',
  duration: 0.65,
})

export const GSAP_MEDIA_QUERIES = {
  // gsap.matchMedia() hanya menjalankan handler jika minimal satu kondisi cocok.
  // 'always' menjamin handler jalan di semua viewport; gunakan reduceMotion untuk membedakan perilaku.
  always: '(min-width: 0px)',
  isDesktop: '(min-width: 1024px)',
  isMobile: '(max-width: 1023px)',
  isFinePointer: '(hover: hover) and (pointer: fine)',
  reduceMotion: '(prefers-reduced-motion: reduce)',
} as const

export function refreshScrollTriggersSoon(): () => void {
  if (typeof window === 'undefined') return () => {}
  const frameId = window.requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
  return () => window.cancelAnimationFrame(frameId)
}

export { gsap, ScrollTrigger, useGSAP }
