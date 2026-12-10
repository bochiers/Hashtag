import { useEffect, useRef } from 'react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { formatRupiah } from '@/lib/pricing'
import { cn } from '@/lib/utils'

export interface AnimatedPriceProps {
  value: number
  formatter?: (amount: number) => string
  className?: string
}

export function AnimatedPrice({
  value,
  formatter = formatRupiah,
  className,
}: AnimatedPriceProps) {
  const textRef = useRef<HTMLSpanElement>(null)
  const counterRef = useRef<{ val: number }>({ val: value })
  const formatterRef = useRef(formatter)

  useEffect(() => {
    formatterRef.current = formatter
  }, [formatter])

  useGSAP(
    () => {
      const el = textRef.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {}

          if (reduceMotion) {
            counterRef.current.val = value
            el.textContent = formatterRef.current(value)
            return
          }

          gsap.to(counterRef.current, {
            val: value,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
            onUpdate: () => {
              el.textContent = formatterRef.current(Math.round(counterRef.current.val))
            },
            onComplete: () => {
              el.textContent = formatterRef.current(value)
            },
          })
        },
      )

      return () => mm.revert()
    },
    { scope: textRef, dependencies: [value], revertOnUpdate: true },
  )

  return (
    <span ref={textRef} className={cn('tabular-nums', className)}>
      {formatter(value)}
    </span>
  )
}
