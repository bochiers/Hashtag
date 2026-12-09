import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, BookOpenText, CheckCircle, Lock } from '@phosphor-icons/react'

import { Badge, Button } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getCourses } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import {
  calculatePrice,
  formatDiscountPercent,
  formatRupiah,
  getClassFormatMeta,
  getDurationMeta,
  getSessionsPerWeekMeta,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type {
  ClassFormat,
  Course,
  CourseId,
  DurationMonths,
  PricingParams,
  SessionsPerWeek,
} from '@/types/course'

const ALL_FORMATS: ClassFormat[] = ['group', 'semi-private', 'private']
const ALL_DURATIONS: DurationMonths[] = [1, 3, 6]
const ALL_FREQUENCIES: SessionsPerWeek[] = [2, 3]

export interface PricingWorkbenchSectionProps {
  selectedCourseId: CourseId
  pricingParams: PricingParams
  onSelectCourseId: (courseId: CourseId) => void
  onChangeParams: (next: PricingParams) => void
  onOpenSyllabus: (course: Course) => void
  onApplyToBooking: (course: Course, params: PricingParams) => void
}

export function PricingWorkbenchSection({
  selectedCourseId,
  pricingParams,
  onSelectCourseId,
  onChangeParams,
  onOpenSyllabus,
  onApplyToBooking,
}: PricingWorkbenchSectionProps) {
  const { lang } = useLanguage()
  const { pricingSection } = getSiteContent(lang)
  const courses = getCourses(lang)
  const classFormatMeta = getClassFormatMeta(lang)
  const durationMeta = getDurationMeta(lang)
  const sessionsPerWeekMeta = getSessionsPerWeekMeta(lang)
  const reduceMotion = useReducedMotion()

  const selectedCourse = courses.find((course) => course.id === selectedCourseId) ?? courses[0]

  const breakdown = calculatePrice(selectedCourse.basePricePerSession, pricingParams)
  const totalHours = Math.round(
    (breakdown.totalSessions * selectedCourse.sessionDurationMinutes) / 60,
  )
  const isPrivateOnly =
    selectedCourse.allowedFormats.length === 1 && selectedCourse.allowedFormats[0] === 'private'

  const springTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 380, damping: 32 }

  return (
    <section
      id="paket"
      aria-labelledby="paket-heading"
      className="py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-4 max-w-[65ch]">
          <h2
            id="paket-heading"
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {pricingSection.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {pricingSection.subtitle}
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {pricingSection.labels.program}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {courses.map((course, index) => {
                  const isSelected = course.id === selectedCourse.id
                  const isFullSpan = courses.length % 2 === 1 && index === courses.length - 1
                  const displaySessionBase =
                    course.allowedFormats.length === 1 && course.allowedFormats[0] === 'private'
                      ? calculatePrice(course.basePricePerSession, {
                          classFormat: 'private',
                          durationMonths: 1,
                          sessionsPerWeek: 2,
                        }).pricePerSession
                      : course.basePricePerSession

                  return (
                    <div
                      key={course.id}
                      className={cn(
                        'flex flex-col justify-between rounded-xl border transition-colors duration-150',
                        isFullSpan && 'sm:col-span-2',
                        isSelected
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/55 ring-1 ring-[var(--color-accent)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectCourseId(course.id)}
                        aria-pressed={isSelected}
                        className="w-full flex-1 text-left p-4 pb-3 cursor-pointer rounded-t-xl focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="inline-block text-xs font-medium text-[var(--color-muted)]">
                              {course.levelLabel}
                            </span>
                            <h3 className="text-base font-semibold text-[var(--color-ink)]">
                              {course.name}
                            </h3>
                          </div>

                          <CheckCircle
                            size={20}
                            weight={isSelected ? 'fill' : 'regular'}
                            aria-hidden="true"
                            className={cn(
                              'shrink-0 mt-0.5 transition-colors',
                              isSelected
                                ? 'text-[var(--color-accent)]'
                                : 'text-[var(--color-border-strong)]',
                            )}
                          />
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                          {course.tagline}
                        </p>
                      </button>

                      <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border)]/80 px-4 py-2.5">
                        <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-ink)]">
                          {pricingSection.summaryLabels.cardFromPrefix}{' '}
                          {formatRupiah(displaySessionBase)} /{' '}
                          {pricingSection.summaryLabels.sessionUnit}
                        </span>

                        <button
                          type="button"
                          onClick={() => onOpenSyllabus(course)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <BookOpenText size={15} weight="regular" aria-hidden="true" />
                          <span>{pricingSection.summaryLabels.syllabusCta}</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {pricingSection.labels.format}
                </p>
                {isPrivateOnly ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)]">
                    <Lock size={14} weight="bold" aria-hidden="true" />
                    <span>{pricingSection.summaryLabels.customFormatLockNote}</span>
                  </span>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-1.5 sm:grid-cols-3">
                {ALL_FORMATS.map((format) => {
                  const meta = classFormatMeta[format]
                  const isAllowed = selectedCourse.allowedFormats.includes(format)
                  const isActive = pricingParams.classFormat === format

                  return (
                    <button
                      key={format}
                      type="button"
                      disabled={!isAllowed}
                      aria-pressed={isActive}
                      onClick={() =>
                        onChangeParams({
                          ...pricingParams,
                          classFormat: format,
                        })
                      }
                      className={cn(
                        'relative rounded-xl p-3.5 text-left transition-colors duration-150',
                        isAllowed ? 'cursor-pointer' : 'cursor-not-allowed opacity-45',
                        !isActive && isAllowed && 'hover:bg-[var(--color-surface)]/60',
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId={reduceMotion ? undefined : 'active-format-bg'}
                          transition={springTransition}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl border border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)]/25 shadow-xs"
                        />
                      ) : null}

                      <div className="relative z-10 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              'text-sm font-semibold',
                              isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]',
                            )}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-[var(--color-muted)]">
                          {meta.capacityLabel}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                          {meta.summary}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {pricingSection.labels.duration}
                </p>

                <div className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-1.5">
                  {ALL_DURATIONS.map((months) => {
                    const meta = durationMeta[months]
                    const isAllowed = selectedCourse.allowedDurations.includes(months)
                    const isActive = pricingParams.durationMonths === months

                    return (
                      <button
                        key={months}
                        type="button"
                        disabled={!isAllowed}
                        aria-pressed={isActive}
                        onClick={() =>
                          onChangeParams({
                            ...pricingParams,
                            durationMonths: months,
                          })
                        }
                        className={cn(
                          'relative rounded-xl px-2.5 py-3 text-center transition-colors duration-150',
                          isAllowed ? 'cursor-pointer' : 'cursor-not-allowed opacity-45',
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId={reduceMotion ? undefined : 'active-duration-bg'}
                            transition={springTransition}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl border border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)]/25 shadow-xs"
                          />
                        ) : null}

                        <div className="relative z-10 space-y-1">
                          <span
                            className={cn(
                              'block text-sm font-semibold whitespace-nowrap',
                              isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]',
                            )}
                          >
                            {meta.label}
                          </span>
                          <span className="block text-[11px] font-medium text-[var(--color-muted)]">
                            {meta.note}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {pricingSection.labels.frequency}
                </p>

                <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-1.5">
                  {ALL_FREQUENCIES.map((freq) => {
                    const meta = sessionsPerWeekMeta[freq]
                    const isAllowed = selectedCourse.allowedSessionsPerWeek.includes(freq)
                    const isActive = pricingParams.sessionsPerWeek === freq

                    return (
                      <button
                        key={freq}
                        type="button"
                        disabled={!isAllowed}
                        aria-pressed={isActive}
                        onClick={() =>
                          onChangeParams({
                            ...pricingParams,
                            sessionsPerWeek: freq,
                          })
                        }
                        className={cn(
                          'relative rounded-xl px-3 py-3 text-left transition-colors duration-150',
                          isAllowed ? 'cursor-pointer' : 'cursor-not-allowed opacity-45',
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId={reduceMotion ? undefined : 'active-frequency-bg'}
                            transition={springTransition}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl border border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)]/25 shadow-xs"
                          />
                        ) : null}

                        <div className="relative z-10 space-y-0.5">
                          <span
                            className={cn(
                              'block text-sm font-semibold whitespace-nowrap',
                              isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]',
                            )}
                          >
                            {meta.label}
                          </span>
                          <span className="block text-[11px] text-[var(--color-muted)]">
                            {freq * 4} {pricingSection.summaryLabels.sessionsPerMonthUnit}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-calm)]">
              <div className="h-1.5 w-full bg-[var(--color-accent)]" aria-hidden="true" />

              <div className="p-6 md:p-7 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                      {selectedCourse.name}
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      {classFormatMeta[pricingParams.classFormat].label} ·{' '}
                      {durationMeta[pricingParams.durationMonths].label} ·{' '}
                      {sessionsPerWeekMeta[pricingParams.sessionsPerWeek].label}
                    </p>
                  </div>
                  <Badge variant="accent">{selectedCourse.levelLabel}</Badge>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-1.5">
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    {pricingSection.summaryLabels.total}
                  </p>
                  <motion.div
                    key={`${selectedCourse.id}-${breakdown.total}`}
                    initial={reduceMotion ? false : { opacity: 0.65 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                    className="space-y-1"
                  >
                    <p className="font-mono text-[clamp(1.875rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] tabular-nums text-[var(--color-ink)]">
                      {formatRupiah(breakdown.total)}
                    </p>
                    <p className="text-xs text-[var(--color-muted)] tabular-nums">
                      {pricingSection.summaryLabels.monthly}:{' '}
                      <span className="font-mono font-medium text-[var(--color-ink)]">
                        {formatRupiah(breakdown.monthlyEquivalent)}
                      </span>
                    </p>
                  </motion.div>
                </div>

                <dl className="divide-y divide-[var(--color-border)] text-sm">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[var(--color-muted)]">
                      {pricingSection.summaryLabels.perSession}
                    </dt>
                    <dd className="font-mono font-medium tabular-nums text-[var(--color-ink)]">
                      {formatRupiah(breakdown.effectivePricePerSession)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[var(--color-muted)]">
                      {pricingSection.summaryLabels.totalSessions}
                    </dt>
                    <dd className="font-mono font-medium tabular-nums text-[var(--color-ink)]">
                      {breakdown.totalSessions} {pricingSection.summaryLabels.sessionsWord} (
                      {totalHours} {pricingSection.summaryLabels.hoursWord})
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[var(--color-muted)]">
                      {pricingSection.summaryLabels.discount}
                    </dt>
                    <dd
                      className={cn(
                        'font-mono font-medium tabular-nums',
                        breakdown.discountAmount > 0
                          ? 'text-[var(--color-success)]'
                          : 'text-[var(--color-muted)]',
                      )}
                    >
                      {breakdown.discountAmount > 0
                        ? `-${formatRupiah(breakdown.discountAmount)} (${pricingSection.summaryLabels.saveWord} ${formatDiscountPercent(breakdown.discountRate)})`
                        : '0%'}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[var(--color-muted)]">
                      {pricingSection.summaryLabels.included}
                    </dt>
                    <dd className="text-right font-medium text-[var(--color-ink)]">
                      {pricingSection.summaryLabels.includedValue}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                  {pricingSection.summaryLabels.baselineNote}
                </p>

                <div className="space-y-2.5">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full whitespace-nowrap"
                    onClick={() => onApplyToBooking(selectedCourse, pricingParams)}
                  >
                    <span>{pricingSection.summaryLabels.selectCta}</span>
                    <ArrowRight size={18} weight="bold" aria-hidden="true" />
                  </Button>

                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full whitespace-nowrap"
                    onClick={() => onOpenSyllabus(selectedCourse)}
                  >
                    <BookOpenText size={18} weight="regular" aria-hidden="true" />
                    <span>{pricingSection.summaryLabels.syllabusCta}</span>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
