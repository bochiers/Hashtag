import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

import { useFinePointer } from '@/hooks/useFinePointer'
import { cn } from '@/lib/utils'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  /** Tarikan magnet maksimum dalam piksel (dibatasi maksimal 8px untuk kesan Clean & Calm). */
  maxOffsetPx?: number
  /** Proporsi jarak kursor dari pusat elemen yang diterjemahkan menjadi tarikan. */
  strength?: number
}

/** Tarikan magnet halus ke arah kursor, hanya pada fine pointer dan non reduced-motion. */
export function MagneticButton({
  children,
  className,
  maxOffsetPx = 8,
  strength = 0.28,
}: MagneticButtonProps) {
  const enabled = useFinePointer()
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
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)

    rawX.set(Math.max(-cap, Math.min(cap, dx * strength)))
    rawY.set(Math.max(-cap, Math.min(cap, dy * strength)))
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? handlePointerLeave : undefined}
      style={enabled ? { x, y } : undefined}
      className={cn('inline-flex', enabled && 'will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
