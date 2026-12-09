import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

import { cn } from '@/lib/utils'

export interface PointerTiltCardProps {
  children: ReactNode
  className?: string
  /** Batas sudut rotasi maksimum (derajat), default 3.5 deg agar tetap tenang. */
  maxTiltDeg?: number
}

function readFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function PointerTiltCard({
  children,
  className,
  maxTiltDeg = 3.5,
}: PointerTiltCardProps) {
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

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 28, mass: 0.4 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (!enabled) {
      rawRotateX.set(0)
      rawRotateY.set(0)
    }
  }, [enabled, rawRotateX, rawRotateY])

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    const clampedX = Math.max(-1, Math.min(1, nx))
    const clampedY = Math.max(-1, Math.min(1, ny))

    rawRotateX.set(-clampedY * maxTiltDeg)
    rawRotateY.set(clampedX * maxTiltDeg)
  }

  const handlePointerLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enabled
          ? {
              transformPerspective: 1100,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={cn(enabled && 'will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
