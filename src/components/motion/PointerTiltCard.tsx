import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

import { useFinePointer } from '@/hooks/useFinePointer'
import { cn } from '@/lib/utils'

export interface PointerTiltCardProps {
  children: ReactNode
  className?: string
  /** Batas sudut rotasi maksimum (derajat), default 3.5 deg agar tetap tenang. */
  maxTiltDeg?: number
}

/** Tilt 3D halus (perspective 1100, origin center bottom), hanya pada fine pointer. */
export function PointerTiltCard({
  children,
  className,
  maxTiltDeg = 3.5,
}: PointerTiltCardProps) {
  const enabled = useFinePointer()

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, { stiffness: 130, damping: 18 })
  const rotateY = useSpring(rawRotateY, { stiffness: 130, damping: 18 })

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

    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))

    rawRotateX.set(-ny * maxTiltDeg)
    rawRotateY.set(nx * maxTiltDeg)
  }

  const handlePointerLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.div
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? handlePointerLeave : undefined}
      style={
        enabled
          ? {
              transformPerspective: 1100,
              transformOrigin: '50% 100%',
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
