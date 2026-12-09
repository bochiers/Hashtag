import { type RefObject, useEffect, useState } from 'react'
import {
  type MotionValue,
  motionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'

export type ParallaxZeroAt = 'start' | 'center'

export interface UseParallaxOptions {
  /** 'start' mengunci offset = 0px saat scrollY = 0 (wajib untuk Hero); 'center' = 0px saat elemen di tengah viewport. */
  zeroAt?: ParallaxZeroAt
  /** Amplitudo maksimum pada desktop (px). Mobile (< 768px) otomatis memakai setengahnya. */
  maxPx?: number
  /** Pengali arah/kecepatan (-1..1 atau kelipatan halus). Nilai negatif membalik arah gerak. */
  speed?: number
  /** Nonaktifkan smoothing spring bila butuh respons 1:1. */
  smooth?: boolean
}

const ZERO_MOTION_VALUE = motionValue(0)

function readIsMobileViewport(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(max-width: 767px)').matches
}

export function useParallax<T extends HTMLElement = HTMLElement>(
  targetRef: RefObject<T | null>,
  options: UseParallaxOptions = {},
): MotionValue<number> {
  const {
    zeroAt = 'center',
    maxPx = 24,
    speed = 1,
    smooth = true,
  } = options

  const reduceMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState<boolean>(readIsMobileViewport)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const syncViewport = () => setIsMobile(mediaQuery.matches)
    syncViewport()
    mediaQuery.addEventListener('change', syncViewport)
    return () => {
      mediaQuery.removeEventListener('change', syncViewport)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: zeroAt === 'start' ? ['start start', 'end start'] : ['start end', 'end start'],
  })

  const amplitude = (isMobile ? maxPx * 0.5 : maxPx) * speed

  const rawY = useTransform(scrollYProgress, (progress) => {
    if (reduceMotion || amplitude === 0) {
      return 0
    }
    if (zeroAt === 'start') {
      return progress * amplitude
    }
    // Di center viewport (progress = 0.5), simpangan tepat 0px.
    return (progress - 0.5) * 2 * amplitude
  })

  const springY = useSpring(rawY, {
    stiffness: 220,
    damping: 32,
    mass: 0.35,
  })

  if (reduceMotion) {
    return ZERO_MOTION_VALUE
  }

  return smooth ? springY : rawY
}
