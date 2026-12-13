import { useCallback, useEffect, useRef } from 'react'

import { LangFade } from '@/components/motion'
import { useLanguage } from '@/context/language-store'
import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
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
  const groupRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const buttonRefs = useRef<Partial<Record<Lang, HTMLButtonElement | null>>>({})
  const didInitRef = useRef(false)

  const placePill = useCallback((instant: boolean) => {
    const group = groupRef.current
    const pill = pillRef.current
    const activeBtn = buttonRefs.current[lang]
    if (!group || !pill || !activeBtn) return

    const groupRect = group.getBoundingClientRect()
    const btnRect = activeBtn.getBoundingClientRect()
    const vars = {
      x: btnRect.left - groupRect.left,
      width: btnRect.width,
      autoAlpha: 1,
    }

    if (instant) {
      gsap.set(pill, vars)
    } else {
      gsap.to(pill, { ...vars, duration: 0.3, ease: 'power3.out' })
    }
  }, [lang])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion: isReduced } = context.conditions ?? {}
          placePill(Boolean(isReduced) || !didInitRef.current)
          didInitRef.current = true
        },
      )
      return () => mm.revert()
    },
    { scope: groupRef, dependencies: [lang, placePill] },
  )

  // Jaga posisi pill tetap benar saat viewport berubah.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onResize = () => placePill(true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [placePill])

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label="Bahasa / Language"
      className={cn(
        'relative inline-flex h-10 lg:h-9 items-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-0.5 shrink-0',
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[10px] bg-[var(--color-accent)]"
        style={{ opacity: 0 }}
      />

      {LANG_OPTIONS.map((option) => {
        const isActive = lang === option.code

        return (
          <button
            key={option.code}
            ref={(node) => {
              buttonRefs.current[option.code] = node
            }}
            type="button"
            lang={option.code}
            title={option.ariaLabel}
            aria-label={option.ariaLabel}
            aria-pressed={isActive}
            onClick={() => setLang(option.code)}
            className={cn(
              'relative z-10 inline-flex h-full min-w-9 items-center justify-center rounded-[10px] px-2.5 text-sm font-semibold tracking-wide whitespace-nowrap cursor-pointer select-none',
              'transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
              isActive
                ? 'text-[var(--color-accent-ink)]'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
            )}
          >
            <LangFade className="relative z-10 inline-block">{option.label}</LangFade>
          </button>
        )
      })}
    </div>
  )
}
