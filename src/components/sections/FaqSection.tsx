import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CaretDown } from '@phosphor-icons/react'

import { ParallaxLayer } from '@/components/motion'
import { WhatsAppText } from '@/components/ui/WhatsAppText'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { refreshScrollTriggersSoon } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export function FaqSection() {
  const { lang } = useLanguage()
  const { faq } = getSiteContent(lang)
  const reduceMotion = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null)
  const sidebarPhotoRef = useRef<HTMLDivElement>(null)

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      refreshScrollTriggersSoon()
    }, 240)
    return () => window.clearTimeout(timerId)
  }, [openId])

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-clip py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="space-y-3">
              <h2
                id="faq-heading"
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {faq.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {faq.subtitle}
              </p>
            </div>

            <div
              ref={sidebarPhotoRef}
              className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] shadow-[var(--shadow-calm)]"
            >
              <ParallaxLayer targetRef={sidebarPhotoRef} zeroAt="center" maxPx={12} speed={-1}>
                <img
                  src={faq.image.src}
                  width={faq.image.width}
                  height={faq.image.height}
                  alt={faq.image.alt}
                  decoding="async"
                  className="aspect-[4/3] w-full scale-[1.06] object-cover"
                />
              </ParallaxLayer>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {faq.items.map((item) => {
                const isOpen = openId === item.id
                const buttonId = `${item.id}-btn`
                const panelId = `${item.id}-panel`

                return (
                  <div key={item.id}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <span className="text-base font-semibold leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                        {item.question}
                      </span>
                      <CaretDown
                        size={18}
                        weight="bold"
                        aria-hidden="true"
                        className={cn(
                          'shrink-0 text-[var(--color-muted)] transition-transform duration-200 ease-[var(--ease-out)]',
                          isOpen && 'rotate-180 text-[var(--color-accent)]',
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={
                            reduceMotion
                              ? { height: 0, opacity: 0, transition: { duration: 0 } }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                            <WhatsAppText text={item.answer} />
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
