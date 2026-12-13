import { useEffect, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function readReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

/**
 * True saat pengguna meminta `prefers-reduced-motion: reduce`.
 * SSR-safe (default `false`) dan ikut berubah saat preferensi sistem berganti.
 * API identik dengan `useReducedMotion` dari `motion/react` sehingga call-site
 * cukup mengganti import. GSAP menangani reduced-motion via `gsap.matchMedia()`.
 */
export function useReducedMotion(): boolean {
  const [reduceMotion, setReduceMotion] = useState<boolean>(readReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    const sync = () => setReduceMotion(mediaQuery.matches)
    sync()
    mediaQuery.addEventListener('change', sync)
    return () => {
      mediaQuery.removeEventListener('change', sync)
    }
  }, [])

  return reduceMotion
}
