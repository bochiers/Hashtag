import { type PointerEvent as ReactPointerEvent, type ReactNode, useRef } from 'react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  /** Tarikan magnet maksimum dalam piksel (dibatasi maksimal 8px untuk kesan Clean & Calm). */
  maxOffsetPx?: number
  /** Proporsi jarak kursor dari pusat elemen yang diterjemahkan menjadi tarikan. */
  strength?: number
}

/** Tarikan magnet halus berbasis gsap.quickTo, hanya pada fine pointer dan non reduced-motion. */
export function MagneticButton({
  children,
  className,
  maxOffsetPx = 8,
  strength = 0.28,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const quickMoveRef = useRef<{
    x: gsap.QuickToFunc
    y: gsap.QuickToFunc
  } | null>(null)
  const cap = Math.min(8, Math.max(0, maxOffsetPx))

  useGSAP(
    () => {
      const wrapEl = wrapRef.current
      if (!wrapEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isFinePointer: GSAP_MEDIA_QUERIES.isFinePointer,
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { isFinePointer, reduceMotion } = context.conditions ?? {}

          if (!isFinePointer || reduceMotion || cap === 0) {
            quickMoveRef.current = null
            gsap.set(wrapEl, { clearProps: 'transform' })
            return
          }

          quickMoveRef.current = {
            x: gsap.quickTo(wrapEl, 'x', {
              duration: 0.28,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
            y: gsap.quickTo(wrapEl, 'y', {
              duration: 0.28,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
          }

          return () => {
            quickMoveRef.current = null
          }
        },
      )

      return () => mm.revert()
    },
    { scope: wrapRef, dependencies: [cap], revertOnUpdate: true },
  )

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const move = quickMoveRef.current
    if (!move || cap === 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)

    move.x(Math.max(-cap, Math.min(cap, dx * strength)))
    move.y(Math.max(-cap, Math.min(cap, dy * strength)))
  }

  const handlePointerLeave = () => {
    const move = quickMoveRef.current
    if (!move) return
    move.x(0)
    move.y(0)
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('inline-flex', className)}
    >
      {children}
    </div>
  )
}
