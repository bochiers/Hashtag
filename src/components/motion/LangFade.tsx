import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { useLanguage } from '@/context/language-store'

export interface LangFadeProps {
  children: ReactNode
  className?: string
}

/**
 * Blur-fade halus (160ms, --ease-out) saat bahasa berganti. Hanya opacity + filter,
 * tanpa animasi ukuran sehingga tidak memicu layout shift.
 */
export function LangFade({ children, className }: LangFadeProps) {
  const { lang } = useLanguage()
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      key={lang}
      initial={reduceMotion ? false : { opacity: 0.35, filter: 'blur(1.5px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: reduceMotion ? 0 : 0.16, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.span>
  )
}
