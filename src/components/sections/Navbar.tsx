import { useEffect, useRef, useState } from 'react'
import { Hash, List, X } from '@phosphor-icons/react'

import { LangFade } from '@/components/motion'
import { LanguageSwitcher, buttonVariants } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { lang } = useLanguage()
  const content = getSiteContent(lang)
  const [mobileOpen, setMobileOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = panelRef.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {}

          if (mobileOpen) {
            if (reduceMotion) {
              gsap.set(el, { autoAlpha: 1, y: 0 })
              return
            }
            gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.26, ease: 'power3.out' })
          } else {
            if (reduceMotion) {
              gsap.set(el, { autoAlpha: 0, y: -8 })
              return
            }
            gsap.to(el, { autoAlpha: 0, y: -6, duration: 0.2, ease: 'power2.out' })
          }
        },
      )
      return () => mm.revert()
    },
    { scope: panelRef, dependencies: [mobileOpen] },
  )

  useEffect(() => {
    if (!mobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
            <Hash size={18} weight="bold" aria-hidden="true" />
          </span>
          <span>{content.siteInfo.brandName}</span>
        </a>

        <nav
          aria-label={content.navbar.desktopNavAriaLabel}
          className="hidden lg:flex items-center gap-7"
        >
          {content.navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors duration-150 whitespace-nowrap"
            >
              <LangFade className="inline-block">{link.label}</LangFade>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitcher />

          <a
            href="#daftar"
            className={cn(
              buttonVariants({ variant: 'primary', size: 'sm' }),
              'hidden sm:inline-flex whitespace-nowrap',
            )}
          >
            <LangFade className="inline-block">{content.siteInfo.primaryCtaLabel}</LangFade>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileOpen ? content.navbar.closeMenuAriaLabel : content.navbar.openMenuAriaLabel
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100 lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X size={20} weight="bold" aria-hidden="true" />
            ) : (
              <List size={20} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        id="mobile-nav-panel"
        style={{ opacity: 0, visibility: 'hidden' }}
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 lg:hidden"
      >
        <nav aria-label={content.navbar.mobileNavAriaLabel} className="flex flex-col gap-1">
          {content.navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-[var(--color-border)]">
            <a
              href="#daftar"
              onClick={handleLinkClick}
              className={cn(
                buttonVariants({ variant: 'primary', size: 'md' }),
                'w-full whitespace-nowrap',
              )}
            >
              {content.siteInfo.primaryCtaLabel}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
