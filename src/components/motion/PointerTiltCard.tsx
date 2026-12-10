import { type PointerEvent as ReactPointerEvent, type ReactNode, useRef } from 'react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface PointerTiltCardProps {
  children: ReactNode
  className?: string
  /** Batas sudut rotasi maksimum (derajat), default 3.2 deg agar tetap Clean & Calm. */
  maxTiltDeg?: number
}

/** Tilt 3D halus berbasis gsap.quickTo (perspective 1100, origin center bottom), fine-pointer only. */
export function PointerTiltCard({
  children,
  className,
  maxTiltDeg = 3.2,
}: PointerTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const quickTiltRef = useRef<{
    rotateX: gsap.QuickToFunc
    rotateY: gsap.QuickToFunc
  } | null>(null)

  useGSAP(
    () => {
      const cardEl = cardRef.current
      if (!cardEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isFinePointer: GSAP_MEDIA_QUERIES.isFinePointer,
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { isFinePointer, reduceMotion } = context.conditions ?? {}

          if (!isFinePointer || reduceMotion) {
            quickTiltRef.current = null
            gsap.set(cardEl, { clearProps: 'transform,transformPerspective,transformOrigin' })
            return
          }

          gsap.set(cardEl, {
            transformPerspective: 1100,
            transformOrigin: '50% 100%',
            rotationX: 0,
            rotationY: 0,
          })

          quickTiltRef.current = {
            rotateX: gsap.quickTo(cardEl, 'rotationX', {
              duration: 0.35,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
            rotateY: gsap.quickTo(cardEl, 'rotationY', {
              duration: 0.35,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
          }

          return () => {
            quickTiltRef.current = null
          }
        },
      )

      return () => mm.revert()
    },
    { scope: cardRef },
  )

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const tilt = quickTiltRef.current
    if (!tilt) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))

    tilt.rotateX(-ny * maxTiltDeg)
    tilt.rotateY(nx * maxTiltDeg)
  }

  const handlePointerLeave = () => {
    const tilt = quickTiltRef.current
    if (!tilt) return
    tilt.rotateX(0)
    tilt.rotateY(0)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('parallax-layer', className)}
    >
      {children}
    </div>
  )
}
