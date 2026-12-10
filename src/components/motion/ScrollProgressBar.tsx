import { useRef } from 'react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface ScrollProgressBarProps {
  className?: string
}

export function ScrollProgressBar({ className }: ScrollProgressBarProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const barEl = barRef.current
      if (!barEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {}

          if (reduceMotion) {
            gsap.set(barEl, { autoAlpha: 0, scaleX: 0 })
            return
          }

          gsap.set(barEl, { autoAlpha: 1, scaleX: 0 })
          gsap.to(barEl, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
              invalidateOnRefresh: true,
            },
          })
        },
      )

      return () => mm.revert()
    },
    { scope: containerRef },
  )

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent',
        className,
      )}
    >
      <div
        ref={barRef}
        className="gsap-progress-bar h-full w-full bg-[var(--color-accent)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
