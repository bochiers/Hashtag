import { motion, useReducedMotion } from 'motion/react'
import { WhatsappLogo } from '@phosphor-icons/react'

import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { buildWhatsAppUrl } from '@/lib/pricing'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export interface FloatingWhatsAppButtonProps {
  message?: string
}

export function FloatingWhatsAppButton({ message }: FloatingWhatsAppButtonProps) {
  const { lang } = useLanguage()
  const { floatingWhatsapp, siteInfo } = getSiteContent(lang)
  const reduceMotion = useReducedMotion()

  const href = buildWhatsAppUrl(message ?? floatingWhatsapp.defaultMessage)

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWhatsapp.ariaLabel}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE_OUT }}
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)] bg-[var(--color-accent)] px-3.5 py-2.5 sm:px-4 text-xs sm:text-sm font-semibold text-[var(--color-accent-ink)] shadow-[var(--shadow-elevated)] hover:bg-[var(--color-accent-hover)] transition-colors pressable focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
    >
      <WhatsappLogo size={20} weight="fill" aria-hidden="true" className="shrink-0" />
      <span className="whitespace-nowrap">{floatingWhatsapp.label}</span>
      <span className="hidden md:inline font-mono text-xs opacity-90">
        {siteInfo.phoneLocal}
      </span>
    </motion.a>
  )
}
