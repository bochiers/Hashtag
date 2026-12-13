import { useRef } from 'react'
import { WhatsappLogo } from '@phosphor-icons/react'

import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { buildWhatsAppUrl } from '@/lib/pricing'

export interface FloatingWhatsAppButtonProps {
  message?: string
}

export function FloatingWhatsAppButton({ message }: FloatingWhatsAppButtonProps) {
  const { lang } = useLanguage()
  const { floatingWhatsapp } = getSiteContent(lang)
  const linkRef = useRef<HTMLAnchorElement>(null)

  const href = buildWhatsAppUrl(message ?? floatingWhatsapp.defaultMessage)

  useGSAP(
    () => {
      const el = linkRef.current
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
            gsap.set(el, { autoAlpha: 1, clearProps: 'transform' })
            return
          }

          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 12, scale: 0.96 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.28,
              ease: 'power3.out',
              clearProps: 'transform',
            },
          )
        },
      )

      return () => mm.revert()
    },
    { scope: linkRef },
  )

  return (
    <a
      ref={linkRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWhatsapp.ariaLabel}
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-accent-ink)] shadow-[var(--shadow-elevated)] hover:bg-[var(--color-accent-hover)] transition-colors pressable focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
    >
      <WhatsappLogo size={20} weight="fill" aria-hidden="true" className="shrink-0" />
      <span className="whitespace-nowrap">{floatingWhatsapp.label}</span>
    </a>
  )
}
