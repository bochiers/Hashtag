import { type ReactNode, useRef } from 'react'

import { useLanguage } from '@/context/language-store'
import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'

export interface LangFadeProps {
  children: ReactNode
  className?: string
}

/**
 * Blur-fade halus (160ms, power2.out) saat bahasa berganti. Hanya opacity + filter,
 * tanpa animasi ukuran sehingga tidak memicu layout shift.
 */
export function LangFade({ children, className }: LangFadeProps) {
  const { lang } = useLanguage()
  const spanRef = useRef<HTMLSpanElement>(null)
  const didInitRef = useRef(false)

  useGSAP(
    () => {
      const el = spanRef.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {}

          // Jangan animasi pada mount pertama; hanya saat bahasa benar-benar berganti.
          if (reduceMotion || !didInitRef.current) {
            gsap.set(el, { autoAlpha: 1, filter: 'blur(0px)', clearProps: 'filter' })
            return
          }

          gsap.fromTo(
            el,
            { opacity: 0.35, filter: 'blur(1.5px)' },
            {
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.16,
              ease: 'power2.out',
              clearProps: 'filter',
            },
          )
        },
      )

      didInitRef.current = true

      return () => mm.revert()
    },
    { scope: spanRef, dependencies: [lang] },
  )

  return (
    <span ref={spanRef} className={className}>
      {children}
    </span>
  )
}
