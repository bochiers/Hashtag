import { useRef } from 'react'
import { ArrowRight, Calculator } from '@phosphor-icons/react'

import { MagneticButton, PointerTiltCard } from '@/components/motion'
import { buttonVariants } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { GSAP_MEDIA_QUERIES, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const { lang } = useLanguage()
  const { hero } = getSiteContent(lang)
  const sectionRef = useRef<HTMLElement>(null)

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
              '[data-hero-title], [data-hero-subtext], [data-hero-actions], [data-hero-visual], [data-hero-photo], [data-hero-frame]',
              { clearProps: 'transform,opacity' },
            )
            return
          }

          const tl = gsap.timeline()
          tl.fromTo(
            '[data-hero-title]',
            { opacity: 0.92, y: 18 },
            { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
          )
            .fromTo(
              '[data-hero-subtext]',
              { opacity: 0.92, y: 14 },
              { opacity: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity' },
              '-=0.38',
            )
            .fromTo(
              '[data-hero-actions]',
              { opacity: 0.92, y: 14 },
              { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
              '-=0.34',
            )
            .fromTo(
              '[data-hero-visual]',
              { opacity: 0.92, y: 18 },
              { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
              '<0.12',
            )

          gsap.fromTo(
            '[data-hero-photo]',
            { y: 0 },
            {
              y: isDesktop ? -24 : -12,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          )

          gsap.fromTo(
            '[data-hero-frame]',
            { y: 0 },
            {
              y: isDesktop ? 16 : 8,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          )
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-clip min-h-[calc(100dvh-4rem)] flex items-center pt-10 pb-14 md:pt-16 md:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy: zero text parallax, hanya timeline reveal sekali saat load. */}
          <div className="lg:col-span-6 space-y-6">
            <h1
              id="hero-heading"
              data-hero-title
              className="text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--color-ink)] sm:text-5xl lg:text-[2.5rem] xl:text-[2.75rem]"
            >
              {hero.headline}
            </h1>

            <p
              data-hero-subtext
              className="max-w-[52ch] text-base leading-relaxed text-[var(--color-muted)] sm:text-lg"
            >
              {hero.subtext}
            </p>

            <div data-hero-actions className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <a
                  href="#daftar"
                  className={cn(
                    buttonVariants({ variant: 'primary', size: 'lg' }),
                    'whitespace-nowrap',
                  )}
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </a>
              </MagneticButton>

              <a
                href="#paket"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'lg' }),
                  'whitespace-nowrap',
                )}
              >
                <Calculator size={18} weight="regular" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div data-hero-visual className="relative lg:col-span-6">
            {/* Frame aksen arsitektural (non-bulat) di belakang foto, bergeser berlawanan arah saat scroll. */}
            <div
              data-hero-frame
              className="parallax-layer pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5"
            >
              <div
                aria-hidden="true"
                className="h-full w-full rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent-soft)]/70"
              >
                <div className="absolute top-4 right-4 h-10 w-10 border-t border-r border-[var(--color-accent)]/35" />
                <div className="absolute bottom-4 left-4 h-10 w-10 border-b border-l border-[var(--color-accent)]/35" />
              </div>
            </div>

            <div data-hero-photo className="parallax-layer relative">
              <PointerTiltCard maxTiltDeg={3.2}>
                <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-elevated)]">
                  <img
                    src={hero.image.src}
                    width={hero.image.width}
                    height={hero.image.height}
                    alt={hero.image.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </PointerTiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
