import { type ReactNode, type RefObject, useRef } from 'react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export type ParallaxZeroAt = 'start' | 'center'

export interface ParallaxLayerProps {
  children: ReactNode
  className?: string
  /** Referensi container terpisah agar pengukuran scroll tidak ikut bergeser. */
  targetRef?: RefObject<HTMLElement | null>
  zeroAt?: ParallaxZeroAt
  maxPx?: number
  speed?: number
  /** Pergeseran horizontal halus mengikuti kursor (px), hanya aktif di hover:hover + pointer:fine. */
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

  useGSAP(
    (_context, contextSafe) => {
      const layerEl = localRef.current
      const triggerEl = targetRef?.current ?? layerEl
      if (!layerEl || !triggerEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: GSAP_MEDIA_QUERIES.isDesktop,
          isFinePointer: GSAP_MEDIA_QUERIES.isFinePointer,
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { isDesktop, isFinePointer, reduceMotion } = context.conditions ?? {}

          if (reduceMotion) {
            gsap.set(layerEl, { clearProps: 'transform' })
            return
          }

          const distance = maxPx * (isDesktop ? 1 : 0.5)
          const fromY = zeroAt === 'start' ? 0 : -speed * distance
          const toY = speed * distance

          gsap.fromTo(
            layerEl,
            { y: fromY },
            {
              y: toY,
              ease: 'none',
              scrollTrigger: {
                trigger: triggerEl,
                start: zeroAt === 'start' ? 'top top' : 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          )

          if (isFinePointer && mouseDepthPx !== 0) {
            const xTo = gsap.quickTo(layerEl, 'x', {
              duration: 0.45,
              ease: 'power3.out',
              overwrite: 'auto',
            })

            const wrapSafe = contextSafe ?? ((fn: (event: PointerEvent) => void) => fn)

            const onPointerMove = wrapSafe((event: PointerEvent) => {
              const nx = (event.clientX / window.innerWidth - 0.5) * 2
              xTo(nx * mouseDepthPx)
            })

            const onPointerLeave = () => {
              xTo(0)
            }

            window.addEventListener('pointermove', onPointerMove, { passive: true })
            document.addEventListener('mouseleave', onPointerLeave, { passive: true })

            return () => {
              window.removeEventListener('pointermove', onPointerMove)
              document.removeEventListener('mouseleave', onPointerLeave)
            }
          }

          return undefined
        },
      )

      return () => mm.revert()
    },
    {
      scope: localRef,
      dependencies: [zeroAt, maxPx, speed, mouseDepthPx],
      revertOnUpdate: true,
    },
  )

  return (
    <div ref={localRef} className={cn('parallax-layer', className)}>
      {children}
    </div>
  )
}
