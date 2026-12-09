import { motion, useReducedMotion } from 'motion/react'

import { LangFade } from '@/components/motion'
import { useLanguage } from '@/context/language-store'
import { cn } from '@/lib/utils'
import type { Lang } from '@/types/i18n'

const LANG_OPTIONS: { code: Lang; label: string; ariaLabel: string }[] = [
  { code: 'id', label: 'ID', ariaLabel: 'Bahasa Indonesia' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
]

export interface LanguageSwitcherProps {
  className?: string
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage()
  const reduceMotion = useReducedMotion()

  return (
    <div
      role="group"
      aria-label="Bahasa / Language"
      className={cn(
        'inline-flex h-10 lg:h-9 items-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-0.5 shrink-0',
        className,
      )}
    >
      {LANG_OPTIONS.map((option) => {
        const isActive = lang === option.code

        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            title={option.ariaLabel}
            aria-label={option.ariaLabel}
            aria-pressed={isActive}
            onClick={() => setLang(option.code)}
            className={cn(
              'relative inline-flex h-full min-w-9 items-center justify-center rounded-[10px] px-2.5 text-sm font-semibold tracking-wide whitespace-nowrap cursor-pointer select-none',
              'transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
              isActive
                ? 'text-[var(--color-accent-ink)]'
                : 'text-[var(--color-muted)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-ink)]',
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={reduceMotion ? undefined : 'lang-active-pill'}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 380, damping: 32 }
                }
                aria-hidden="true"
                className="absolute inset-0 rounded-[10px] bg-[var(--color-accent)]"
              />
            ) : null}
            <LangFade className="relative z-10 inline-block">{option.label}</LangFade>
          </button>
        )
      })}
    </div>
  )
}
