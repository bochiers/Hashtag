import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChatsCircle, Notebook } from '@phosphor-icons/react'

import { ParallaxLayer } from '@/components/motion'
import { useLanguage } from '@/context/language-store'
import { getCoreTopics } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import { cn } from '@/lib/utils'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export function OfflineMethodSection() {
  const { lang } = useLanguage()
  const { offlineMethod } = getSiteContent(lang)
  const coreTopics = getCoreTopics(lang)
  const reduceMotion = useReducedMotion()
  const sheen = usePointerSheen()
  const photoFrameRef = useRef<HTMLDivElement>(null)
  const metricsCardRef = useRef<HTMLDivElement>(null)
  const [firstItem, secondItem, thirdItem, fourthItem] = offlineMethod.items

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0.92, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.05 },
    transition: { duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : delay, ease: EASE_OUT },
  })

  const cardSheen = sheen.enabled ? 'pointer-sheen calm-hover-elevate' : undefined

  return (
    <section
      id="metode"
      aria-labelledby="metode-heading"
      className="relative overflow-clip py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.header {...reveal()} className="space-y-4 max-w-[65ch]">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {offlineMethod.eyebrow}
          </p>
          <h2
            id="metode-heading"
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {offlineMethod.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {offlineMethod.intro}
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <motion.article
            {...reveal()}
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'md:col-span-7 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7',
              cardSheen,
            )}
          >
            <div className="relative space-y-2.5 max-w-[54ch]">
              <h3 className="text-lg font-semibold leading-snug text-[var(--color-ink)] sm:text-xl">
                {firstItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {firstItem.description}
              </p>
            </div>
            <div
              ref={photoFrameRef}
              className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)]"
            >
              <ParallaxLayer targetRef={photoFrameRef} zeroAt="center" maxPx={16} speed={-1}>
                <img
                  src={offlineMethod.image.src}
                  width={offlineMethod.image.width}
                  height={offlineMethod.image.height}
                  alt={offlineMethod.image.alt}
                  decoding="async"
                  className="aspect-[5/3] w-full scale-[1.08] object-cover"
                />
              </ParallaxLayer>
            </div>
          </motion.article>

          <motion.article
            {...reveal(0.05)}
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'md:col-span-5 flex flex-col justify-start gap-6 rounded-xl border border-[var(--color-accent)]/15 bg-[var(--color-accent-soft)] p-6 md:p-7',
              cardSheen,
            )}
          >
            <div ref={metricsCardRef}>
              <ParallaxLayer
                targetRef={metricsCardRef}
                zeroAt="center"
                maxPx={12}
                speed={1}
                className="relative flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-[var(--color-accent)]/15 pb-5"
              >
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-[var(--color-accent)] sm:text-2xl">
                    {offlineMethod.metrics.capacityValue}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    {offlineMethod.metrics.capacityLabel}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-[var(--color-accent)] sm:text-2xl">
                    {offlineMethod.metrics.durationValue}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    {offlineMethod.metrics.durationLabel}
                  </p>
                </div>
              </ParallaxLayer>
            </div>

            <div className="relative space-y-2.5">
              <h3 className="text-lg font-semibold leading-snug text-[var(--color-ink)] sm:text-xl">
                {secondItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {secondItem.description}
              </p>
            </div>
          </motion.article>

          <motion.article
            {...reveal()}
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'md:col-span-5 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 md:p-7',
              cardSheen,
            )}
          >
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent)]">
              <ChatsCircle size={22} weight="duotone" aria-hidden="true" />
            </span>

            <div className="relative space-y-2.5">
              <h3 className="text-lg font-semibold leading-snug text-[var(--color-ink)] sm:text-xl">
                {thirdItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {thirdItem.description}
              </p>
            </div>
          </motion.article>

          <motion.article
            {...reveal(0.05)}
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'md:col-span-7 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7 sm:flex-row sm:items-center',
              cardSheen,
            )}
          >
            <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
              <Notebook size={28} weight="duotone" aria-hidden="true" />
            </span>

            <div className="relative space-y-2 max-w-[52ch]">
              <h3 className="text-lg font-semibold leading-snug text-[var(--color-ink)] sm:text-xl">
                {fourthItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {fourthItem.description}
              </p>
            </div>
          </motion.article>
        </div>

        {/* 12-Column Ruled Curriculum Index (Section 5.8B): 0 card clutter, zero text parallax. */}
        <div className="border-t border-[var(--color-border)] pt-10 mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <h3 className="text-xl font-semibold leading-snug tracking-[-0.015em] text-[var(--color-ink)]">
              {offlineMethod.coreTopicsTitle}
            </h3>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--color-muted)]">
              {offlineMethod.coreTopicsSubtitle}
            </p>
          </div>

          <ol className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            {coreTopics.map((topic, idx) => (
              <li
                key={topic.number}
                className={cn(
                  'border-b border-[var(--color-border)] py-3.5 space-y-1',
                  idx === coreTopics.length - 1 && 'sm:col-span-2',
                )}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="w-6 shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--color-accent)]">
                    {topic.number}
                  </span>
                  <span className="text-sm md:text-base font-medium text-[var(--color-ink)]">
                    {topic.name}
                  </span>
                </div>
                <p className="pl-8 text-xs leading-relaxed text-[var(--color-muted)]">
                  {topic.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
