import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { X } from '@phosphor-icons/react'

import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  /** 'drawer' muncul dari kanan (desktop) / bawah (mobile); 'modal' di tengah layar. */
  variant?: 'modal' | 'drawer'
  closeLabel?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  variant = 'drawer',
  closeLabel = 'Tutup panel',
  children,
  footer,
  className,
}: DialogProps) {
  const titleId = useId()
  const descriptionId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // Tetap ter-mount selama animasi keluar, lalu unmount pada onComplete.
  const [isMounted, setIsMounted] = useState(open)

  const isDrawer = variant === 'drawer'

  // Mount segera saat dibuka (pola "adjust state during render"), tetap ter-mount
  // selama animasi keluar hingga onComplete memanggil setIsMounted(false).
  if (open && !isMounted) {
    setIsMounted(true)
  }

  useEffect(() => {
    if (!open || !isMounted) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 30)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus()
    }
  }, [open, isMounted, onClose])

  useGSAP(
    () => {
      const overlay = overlayRef.current
      const panel = panelRef.current
      if (!isMounted || !overlay || !panel) return

      const mm = gsap.matchMedia()
      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {}

          if (open) {
            if (reduceMotion) {
              gsap.set(overlay, { autoAlpha: 1 })
              gsap.set(panel, { autoAlpha: 1, x: 0, y: 0, scale: 1 })
              return
            }
            gsap.to(overlay, { autoAlpha: 1, duration: 0.2, ease: 'power2.out' })
            gsap.fromTo(
              panel,
              isDrawer
                ? { autoAlpha: 0, x: 24 }
                : { autoAlpha: 0, y: 12, scale: 0.98 },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.26,
                ease: 'power3.out',
                clearProps: 'transform',
              },
            )
          } else {
            if (reduceMotion) {
              setIsMounted(false)
              return
            }
            gsap.to(overlay, { autoAlpha: 0, duration: 0.2, ease: 'power2.out' })
            gsap.to(panel, {
              autoAlpha: 0,
              ...(isDrawer ? { x: 24 } : { y: 8, scale: 0.98 }),
              duration: 0.22,
              ease: 'power2.out',
              onComplete: () => setIsMounted(false),
            })
          }
        },
      )

      return () => mm.revert()
    },
    { dependencies: [open, isMounted, isDrawer] },
  )

  if (!isMounted) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex',
        isDrawer ? 'justify-end items-end md:items-stretch' : 'items-center justify-center p-4',
      )}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        onClick={onClose}
        style={{ opacity: 0, visibility: 'hidden' }}
        className="fixed inset-0 bg-[#141A17]/35 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        style={{ opacity: 0, visibility: 'hidden' }}
        className={cn(
          'relative z-10 flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]',
          'border border-[var(--color-border)] shadow-[var(--shadow-calm)]',
          isDrawer
            ? 'w-full max-h-[88dvh] md:max-h-none md:h-full md:max-w-lg rounded-t-2xl md:rounded-t-none md:rounded-l-2xl'
            : 'w-full max-w-xl max-h-[90dvh] rounded-2xl',
          className,
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] px-6 py-5 shrink-0">
          <div className="space-y-1">
            <h2 id={titleId} className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="text-sm text-[var(--color-muted)]">
                {description}
              </p>
            ) : null}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] cursor-pointer transition-colors"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer ? (
          <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]/60 px-6 py-4 shrink-0">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  )
}
