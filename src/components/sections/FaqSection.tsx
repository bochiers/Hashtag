import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CaretDown } from '@phosphor-icons/react'

import { FAQ_SECTION_CONTENT } from '@/data/siteContent'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_SECTION_CONTENT.items[0]?.id ?? null)
  const reduceMotion = useReducedMotion()

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="space-y-3">
              <h2
                id="faq-heading"
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {FAQ_SECTION_CONTENT.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {FAQ_SECTION_CONTENT.subtitle}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <img
                src={FAQ_SECTION_CONTENT.image.src}
                width={FAQ_SECTION_CONTENT.image.width}
                height={FAQ_SECTION_CONTENT.image.height}
                alt={FAQ_SECTION_CONTENT.image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {FAQ_SECTION_CONTENT.items.map((item) => {
              const isOpen = openId === item.id
              const panelId = `${item.id}-panel`

              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] rounded-xl"
                  >
                    <span className="text-base font-semibold leading-snug text-[var(--color-ink)]">
                      {item.question}
                    </span>
                    <CaretDown
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={cn(
                        'shrink-0 text-[var(--color-muted)] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[var(--color-accent)]',
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base max-w-[65ch]">
                          {item.answer}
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
    </section>
  )
}
