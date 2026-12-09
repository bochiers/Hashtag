import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Clock, MapPin } from '@phosphor-icons/react'

import { ParallaxLayer } from '@/components/motion'
import { useLanguage } from '@/context/language-store'
import { getScheduleSlots } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export function ScheduleFlowSection() {
  const { lang } = useLanguage()
  const { scheduleFlow } = getSiteContent(lang)
  const scheduleSlots = getScheduleSlots(lang)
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
            {scheduleSlots.map((slot, idx) => (
              <motion.div
                key={slot.id}
                initial={reduceMotion ? false : { opacity: 0.92, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : Math.min(idx, 3) * 0.04,
                  ease: EASE_OUT,
                }}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-calm)]"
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
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:grid-cols-12 md:p-5">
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
