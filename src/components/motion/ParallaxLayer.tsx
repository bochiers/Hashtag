import { type ReactNode, type RefObject, useRef } from 'react'
import { motion, useTransform } from 'motion/react'

import { type ParallaxZeroAt, useParallax } from '@/hooks/useParallax'
import { usePointerMotion } from '@/hooks/usePointerMotion'
import { cn } from '@/lib/utils'

export interface ParallaxLayerProps {
  children: ReactNode
  className?: string
  /** Referensi container terpisah agar pengukuran scroll tidak ikut bergeser. */
  targetRef?: RefObject<HTMLElement | null>
  zeroAt?: ParallaxZeroAt
  maxPx?: number
  speed?: number
  /** Pergeseran halus mengikuti kursor (px), hanya aktif di hover:hover + pointer:fine. */
  mouseDepthPx?: number
}

export function ParallaxLayer({
  children,
  className,
  targetRef,
  zeroAt = 'center',
  maxPx = 24,
  speed = 1,
  mouseDepthPx = 0,
}: ParallaxLayerProps) {
  const localRef = useRef<HTMLDivElement>(null)
  const effectiveTarget = targetRef ?? localRef

  const scrollY = useParallax(effectiveTarget, { zeroAt, maxPx, speed })
  const pointer = usePointerMotion()

  const pointerX = useTransform(pointer.x, (val) =>
    pointer.enabled && mouseDepthPx !== 0 ? val * mouseDepthPx : 0,
  )
  const pointerY = useTransform(pointer.y, (val) =>
    pointer.enabled && mouseDepthPx !== 0 ? val * mouseDepthPx : 0,
  )

  const combinedY = useTransform([scrollY, pointerY], ([sy, py]) => {
    return (typeof sy === 'number' ? sy : 0) + (typeof py === 'number' ? py : 0)
  })

  return (
    <motion.div
      ref={localRef}
      style={{
        x: pointerX,
        y: combinedY,
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
