import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Calculator } from '@phosphor-icons/react'

import { MagneticButton, ParallaxLayer, PointerTiltCard } from '@/components/motion'
import { buttonVariants } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { cn } from '@/lib/utils'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export function HeroSection() {
  const { lang } = useLanguage()
  const { hero } = getSiteContent(lang)
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-clip min-h-[calc(100dvh-4rem)] flex items-center pt-10 pb-14 md:pt-16 md:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy: zero text parallax, hanya entry reveal sekali saat load. */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT }}
            className="lg:col-span-6 space-y-6"
          >
            <h1
              id="hero-heading"
              className="text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--color-ink)] sm:text-5xl lg:text-[2.5rem] xl:text-[2.75rem]"
            >
              {hero.headline}
            </h1>

            <p className="max-w-[52ch] text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {hero.subtext}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.08,
              ease: EASE_OUT,
            }}
            className="relative lg:col-span-6"
          >
            {/* Frame aksen arsitektural (non-bulat) di belakang foto, bergerak berlawanan arah. */}
            <ParallaxLayer
              targetRef={sectionRef}
              zeroAt="start"
              maxPx={18}
              speed={1}
              mouseDepthPx={-6}
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5"
            >
              <div
                aria-hidden="true"
                className="h-full w-full rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent-soft)]/70"
              >
                <div className="absolute top-4 right-4 h-10 w-10 border-t border-r border-[var(--color-accent)]/35" />
                <div className="absolute bottom-4 left-4 h-10 w-10 border-b border-l border-[var(--color-accent)]/35" />
              </div>
            </ParallaxLayer>

            <ParallaxLayer
              targetRef={sectionRef}
              zeroAt="start"
              maxPx={14}
              speed={-1}
              mouseDepthPx={4}
              className="relative"
            >
              <PointerTiltCard maxTiltDeg={3.5}>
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
            </ParallaxLayer>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
