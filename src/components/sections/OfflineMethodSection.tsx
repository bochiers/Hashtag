import { useRef } from 'react'
import { ChatsCircle, Notebook } from '@phosphor-icons/react'

import { useLanguage } from '@/context/language-store'
import { getCoreTopics } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import { GSAP_MEDIA_QUERIES, ScrollTrigger, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function OfflineMethodSection() {
  const { lang } = useLanguage()
  const { offlineMethod } = getSiteContent(lang)
  const coreTopics = getCoreTopics(lang)
  const sheen = usePointerSheen()

  const sectionRef = useRef<HTMLElement>(null)
  const photoFrameRef = useRef<HTMLDivElement>(null)
  const metricsCardRef = useRef<HTMLDivElement>(null)
  const curriculumListRef = useRef<HTMLOListElement>(null)
  const [firstItem, secondItem, thirdItem, fourthItem] = offlineMethod.items

  useGSAP(
    () => {
      const sectionEl = sectionRef.current
      if (!sectionEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: GSAP_MEDIA_QUERIES.isDesktop,
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {}

          if (reduceMotion) {
            gsap.set(
              '[data-method-header], .bento-card, [data-method-photo], [data-method-metrics], .curriculum-row, .gsap-ruled-line',
              { clearProps: 'transform,opacity' },
            )
            return
          }

          gsap.fromTo(
            '[data-method-header]',
            { opacity: 0.92, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top 90%',
                once: true,
              },
            },
          )

          // Hanya kartu yang belum melewati garis start (top 90%) yang diberi posisi awal,
          // supaya kartu di atas fold tidak melompat. Posisi awal 0.92/y20 tetap terbaca (zero invisible trap).
          const revealLine = window.innerHeight * 0.9
          const bentoCards = gsap.utils
            .toArray<HTMLElement>('.bento-card', sectionEl)
            .filter((card) => card.getBoundingClientRect().top > revealLine)
          if (bentoCards.length > 0) {
            gsap.set(bentoCards, { opacity: 0.92, y: 20 })
            ScrollTrigger.batch(bentoCards, {
              start: 'top 90%',
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, {
                  opacity: 1,
                  y: 0,
                  stagger: 0.08,
                  duration: 0.55,
                  clearProps: 'transform,opacity',
                  overwrite: 'auto',
                })
              },
            })
          }

          if (photoFrameRef.current) {
            gsap.fromTo(
              '[data-method-photo]',
              { y: isDesktop ? -14 : -7, scale: 1.07 },
              {
                y: isDesktop ? 14 : 7,
                scale: 1.01,
                ease: 'none',
                scrollTrigger: {
                  trigger: photoFrameRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              },
            )
          }

          if (metricsCardRef.current) {
            gsap.fromTo(
              '[data-method-metrics]',
              { y: isDesktop ? -8 : -4 },
              {
                y: isDesktop ? 8 : 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: metricsCardRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              },
            )
          }

          if (curriculumListRef.current) {
            const rows = gsap.utils.toArray<HTMLElement>('.curriculum-row', curriculumListRef.current)
            const lines = gsap.utils.toArray<HTMLElement>('.gsap-ruled-line', curriculumListRef.current)

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: curriculumListRef.current,
                start: 'top 86%',
                once: true,
              },
            })

            if (rows.length > 0) {
              tl.fromTo(
                rows,
                { x: -14, opacity: 0.92 },
                {
                  x: 0,
                  opacity: 1,
                  stagger: 0.06,
                  duration: 0.45,
                  clearProps: 'transform,opacity',
                },
              )
            }

            if (lines.length > 0) {
              tl.fromTo(
                lines,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  transformOrigin: 'left center',
                  stagger: 0.05,
                  duration: 0.45,
                  clearProps: 'transform',
                },
                '<0.08',
              )
            }
          }
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const cardSheen = sheen.enabled ? 'pointer-sheen calm-hover-elevate' : undefined

  return (
    <section
      ref={sectionRef}
      id="metode"
      aria-labelledby="metode-heading"
      className="relative overflow-clip py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header data-method-header className="space-y-4 max-w-[65ch]">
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
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <article
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'bento-card md:col-span-7 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7',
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
              <div data-method-photo className="parallax-layer">
                <img
                  src={offlineMethod.image.src}
                  width={offlineMethod.image.width}
                  height={offlineMethod.image.height}
                  alt={offlineMethod.image.alt}
                  decoding="async"
                  className="aspect-[5/3] w-full object-cover"
                />
              </div>
            </div>
          </article>

          <article
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'bento-card md:col-span-5 flex flex-col justify-start gap-6 rounded-xl border border-[var(--color-accent)]/15 bg-[var(--color-accent-soft)] p-6 md:p-7',
              cardSheen,
            )}
          >
            <div ref={metricsCardRef}>
              <div
                data-method-metrics
                className="parallax-layer relative flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-[var(--color-accent)]/15 pb-5"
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
              </div>
            </div>

            <div className="relative space-y-2.5">
              <h3 className="text-lg font-semibold leading-snug text-[var(--color-ink)] sm:text-xl">
                {secondItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {secondItem.description}
              </p>
            </div>
          </article>

          <article
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'bento-card md:col-span-5 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 md:p-7',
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
          </article>

          <article
            onPointerMove={sheen.onPointerMove}
            className={cn(
              'bento-card md:col-span-7 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7 sm:flex-row sm:items-center',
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
          </article>
        </div>

        {/* 12-Column Ruled Curriculum Index (Section 5.8B & Section 8.3): zero text parallax. */}
        <div className="border-t border-[var(--color-border)] pt-10 mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <h3 className="text-xl font-semibold leading-snug tracking-[-0.015em] text-[var(--color-ink)]">
              {offlineMethod.coreTopicsTitle}
            </h3>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--color-muted)]">
              {offlineMethod.coreTopicsSubtitle}
            </p>
          </div>

          <ol ref={curriculumListRef} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            {coreTopics.map((topic, idx) => (
              <li
                key={topic.number}
                className={cn(
                  'curriculum-row module-row-hover relative pt-3.5 space-y-1',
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
                <p className="pl-8 pb-3 text-xs leading-relaxed text-[var(--color-muted)]">
                  {topic.description}
                </p>
                <span aria-hidden="true" className="gsap-ruled-line" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
