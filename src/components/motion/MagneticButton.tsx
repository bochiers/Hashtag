import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

import { cn } from '@/lib/utils'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  /** Tarikan magnet maksimum dalam piksel (dibatasi maksimal 8px untuk kesan Clean & Calm). */
  maxOffsetPx?: number
}

function readFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function MagneticButton({
  children,
  className,
  maxOffsetPx = 8,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(readFinePointer)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncPointer = () => setHasFinePointer(mediaQuery.matches)
    syncPointer()
    mediaQuery.addEventListener('change', syncPointer)
    return () => {
      mediaQuery.removeEventListener('change', syncPointer)
    }
  }, [])

  const enabled = hasFinePointer && !reduceMotion
  const cap = Math.min(8, Math.max(0, maxOffsetPx))

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.25 })
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.25 })

  useEffect(() => {
    if (!enabled) {
      rawX.set(0)
      rawY.set(0)
    }
  }, [enabled, rawX, rawY])

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || cap === 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    const clampedX = Math.max(-1, Math.min(1, nx))
    const clampedY = Math.max(-1, Math.min(1, ny))

    rawX.set(clampedX * cap)
    rawY.set(clampedY * cap)
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={enabled ? { x, y } : undefined}
      className={cn('inline-block', enabled && 'will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
