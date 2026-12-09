import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Clock, MapPin, WhatsappLogo } from '@phosphor-icons/react'

import { ParallaxLayer } from '@/components/motion'
import { Badge } from '@/components/ui'
import { WhatsAppText } from '@/components/ui/WhatsAppText'
import { useLanguage } from '@/context/language-store'
import { getGeneralStudySlots } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { buildWhatsAppUrl } from '@/lib/pricing'
import { cn } from '@/lib/utils'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export function ScheduleFlowSection() {
  const { lang } = useLanguage()
  const { scheduleFlow, siteInfo } = getSiteContent(lang)
  const studySlots = getGeneralStudySlots(lang)
  const reduceMotion = useReducedMotion()

  const timelineRef = useRef<HTMLDivElement>(null)
  const photoFrameRef = useRef<HTMLDivElement>(null)

  // Garis konektor tergambar progresif mengikuti scroll timeline (transform-only).
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 55%'],
  })
  const lineProgress = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 18,
    mass: 0.8,
    restDelta: 0.001,
  })

  const whatsappDirectUrl = buildWhatsAppUrl(
    lang === 'en'
      ? `Hello HASHTAG English Course Pare Admin (${siteInfo.phoneLocal}), I would like to ask about upcoming class intakes and study slots.`
      : `Halo Admin HASHTAG English Course Pare (${siteInfo.phoneLocal}), saya ingin menanyakan jadwal masuk dan pilihan jam belajar.`,
  )

  return (
    <section
      id="jadwal"
      aria-labelledby="jadwal-heading"
      className="relative overflow-clip py-16 md:py-24 border-t border-[var(--color-border)]"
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

        <div ref={timelineRef} className="relative">
          {/* Desktop: garis horizontal (scaleX). */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-5 left-6 right-6 h-px bg-[var(--color-border)]"
          >
            <motion.div
              style={{ scaleX: reduceMotion ? 1 : lineProgress, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[var(--color-accent)]/60"
            />
          </div>
          {/* Mobile: garis vertikal (scaleY) di belakang nomor langkah. */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-5 bottom-5 left-5 w-px bg-[var(--color-border)]"
          >
            <motion.div
              style={{ scaleY: reduceMotion ? 1 : lineProgress, transformOrigin: '50% 0%' }}
              className="h-full w-full bg-[var(--color-accent)]/60"
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {scheduleFlow.steps.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={reduceMotion ? false : { opacity: 0.92, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : Math.min(idx, 3) * 0.04,
                  ease: EASE_OUT,
                }}
                className="relative space-y-3 pl-14 md:pl-0"
              >
                <span className="absolute left-0 top-0 md:relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent-soft)] font-mono text-sm font-semibold text-[var(--color-accent)]">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[var(--color-ink)] pt-2 md:pt-0">
                  <WhatsAppText text={item.title} />
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  <WhatsAppText text={item.description} />
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Band 2: 5 Slot Jam General Class Pare (6-Column Balanced Bento Matrix tanpa lubang) */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-[60ch]">
              <h3 className="text-lg font-semibold text-[var(--color-ink)] sm:text-xl">
                {scheduleFlow.slotPanelTitle}
              </h3>
              <p className="text-sm text-[var(--color-muted)]">
                {scheduleFlow.slotPanelSubtitle}
              </p>
            </div>
            <p className="text-xs font-medium text-[var(--color-accent)]">
              {scheduleFlow.holidayNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {studySlots.map((slot, index) => (
              <div
                key={slot.value}
                className={cn(
                  'rounded-xl border p-4 sm:p-5 space-y-2.5 shadow-[var(--shadow-calm)]',
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
                  slot.isKidsSpecial
                    ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-soft)]/45'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)]',
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-base font-semibold tabular-nums text-[var(--color-ink)]">
                    <Clock
                      size={16}
                      weight="duotone"
                      aria-hidden="true"
                      className="text-[var(--color-accent)] shrink-0"
                    />
                    {slot.timeLabel}
                  </span>
                  {slot.isKidsSpecial ? (
                    <Badge variant="accent">{scheduleFlow.kidsBadge}</Badge>
                  ) : null}
                </div>
                <p className="text-sm text-[var(--color-muted)]">{slot.periodLabel}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-calm)] md:grid-cols-12 md:p-5">
          <div
            ref={photoFrameRef}
            className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] md:col-span-7"
          >
            <ParallaxLayer targetRef={photoFrameRef} zeroAt="center" maxPx={18} speed={-1}>
              <img
                src={scheduleFlow.image.src}
                width={scheduleFlow.image.width}
                height={scheduleFlow.image.height}
                alt={scheduleFlow.image.alt}
                decoding="async"
                className="aspect-[16/9] md:aspect-[12/5] w-full scale-[1.12] object-cover"
              />
            </ParallaxLayer>
          </div>

          <div className="space-y-4 md:col-span-5 md:px-2">
            <div className="flex items-start gap-2.5 text-sm font-semibold text-[var(--color-ink)]">
              <MapPin
                size={18}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 text-[var(--color-accent)] shrink-0"
              />
              <span>{scheduleFlow.addressLabel}</span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--color-muted)]">
              {scheduleFlow.holidayNote}
            </p>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] px-4 py-2.5 text-xs font-semibold text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors whitespace-nowrap"
            >
              <WhatsappLogo size={16} weight="duotone" aria-hidden="true" />
              <span>
                {scheduleFlow.whatsappActionLabel} ({siteInfo.whatsappNumber})
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
