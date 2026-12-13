import { useEffect, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function readFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(FINE_POINTER_QUERY).matches
}

/** True hanya pada perangkat `(hover: hover) and (pointer: fine)` dan reduced-motion nonaktif. */
export function useFinePointer(): boolean {
  const reduceMotion = useReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(readFinePointer)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia(FINE_POINTER_QUERY)
    const syncPointer = () => setHasFinePointer(mediaQuery.matches)
    mediaQuery.addEventListener('change', syncPointer)
    return () => {
      mediaQuery.removeEventListener('change', syncPointer)
    }
  }, [])

  return hasFinePointer && !reduceMotion
}
