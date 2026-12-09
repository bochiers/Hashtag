import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Calculator } from '@phosphor-icons/react'

import { buttonVariants } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const { lang } = useLanguage()
  const { hero } = getSiteContent(lang)
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="min-h-[calc(100dvh-4rem)] flex items-center pt-10 pb-14 md:pt-16 md:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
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
              <a
                href="#daftar"
                className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'whitespace-nowrap')}
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </a>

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
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-calm)]">
              <img
                src={hero.image.src}
                width={hero.image.width}
                height={hero.image.height}
                alt={hero.image.alt}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
