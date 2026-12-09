import { motion, useReducedMotion } from 'motion/react'
import { Clock, MapPin } from '@phosphor-icons/react'

import { useLanguage } from '@/context/language-store'
import { getScheduleSlots } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'

export function ScheduleFlowSection() {
  const { lang } = useLanguage()
  const { scheduleFlow } = getSiteContent(lang)
  const scheduleSlots = getScheduleSlots(lang)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="jadwal"
      aria-labelledby="jadwal-heading"
      className="py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-4 max-w-[65ch]">
          <h2
            id="jadwal-heading"
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {scheduleFlow.title}
          </h2>
        </header>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-5 left-6 right-6 h-px bg-[var(--color-border)]"
          />
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {scheduleFlow.steps.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={reduceMotion ? false : { opacity: 0.96, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative space-y-3"
              >
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent-soft)] font-mono text-sm font-semibold text-[var(--color-accent)]">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="space-y-6 pt-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scheduleSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--color-ink)]">
                      {slot.label}
                    </h3>
                    <Clock size={18} weight="regular" aria-hidden="true" className="text-[var(--color-accent)]" />
                  </div>
                  <p className="font-mono text-sm font-medium tabular-nums text-[var(--color-accent)]">
                    {slot.id === 'slot-akhir-pekan'
                      ? scheduleFlow.weekendSlotTimeLabel
                      : `${slot.startTime} - ${slot.endTime}`}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    {slot.daySummary}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[var(--color-muted)] border-t border-[var(--color-border)] pt-3">
                  {slot.audience}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:grid-cols-12 md:p-5">
            <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] md:col-span-7">
              <img
                src={scheduleFlow.image.src}
                width={scheduleFlow.image.width}
                height={scheduleFlow.image.height}
                alt={scheduleFlow.image.alt}
                decoding="async"
                className="aspect-[16/9] md:aspect-[12/5] w-full object-cover"
              />
            </div>

            <div className="space-y-2.5 md:col-span-5 md:px-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                <MapPin size={18} weight="duotone" aria-hidden="true" className="text-[var(--color-accent)] shrink-0" />
                <span>{scheduleFlow.infoPanelTitle}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {scheduleFlow.locationNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
