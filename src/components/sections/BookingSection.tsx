import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, CheckCircle, Copy, MapPin, Phone } from '@phosphor-icons/react'

import { AnimatedPrice, MagneticButton, ParallaxLayer } from '@/components/motion'
import {
  Badge,
  Button,
  InputField,
  SelectField,
  TextareaField,
} from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getCourses, getScheduleSlots } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import type { useBookingForm } from '@/hooks/useBookingForm'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import {
  calculatePrice,
  getClassFormatMeta,
  getDurationMeta,
  getSessionsPerWeekMeta,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type {
  ClassFormat,
  CourseId,
  DurationMonths,
  EnrollmentIntent,
  SessionsPerWeek,
  StudentLevel,
} from '@/types/course'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export interface BookingSectionProps {
  booking: ReturnType<typeof useBookingForm>
  hasAppliedFromCalculator: boolean
}

export function BookingSection({ booking, hasAppliedFromCalculator }: BookingSectionProps) {
  const { lang } = useLanguage()
  const { booking: bookingContent, siteInfo } = getSiteContent(lang)
  const courses = getCourses(lang)
  const scheduleSlots = getScheduleSlots(lang)
  const classFormatMeta = getClassFormatMeta(lang)
  const durationMeta = getDurationMeta(lang)
  const sessionsPerWeekMeta = getSessionsPerWeekMeta(lang)
  const reduceMotion = useReducedMotion()
  const sheen = usePointerSheen()
  const bannerWrapRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  const selectedCourse =
    courses.find((item) => item.id === booking.values.courseId) ?? courses[0]

  const breakdown = calculatePrice(selectedCourse.basePricePerSession, {
    classFormat: booking.values.classFormat,
    durationMonths: booking.values.durationMonths,
    sessionsPerWeek: booking.values.sessionsPerWeek,
  })

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(booking.whatsappPreviewText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const courseOptions = courses.map((course) => ({
    value: course.id,
    label: `${course.name} (${course.levelLabel})`,
  }))

  const formatOptions = selectedCourse.allowedFormats.map((format) => ({
    value: format,
    label: `${classFormatMeta[format].label} (${classFormatMeta[format].capacityLabel})`,
  }))

  const durationOptions = selectedCourse.allowedDurations.map((months) => ({
    value: String(months),
    label: `${durationMeta[months].label} (${durationMeta[months].note})`,
  }))

  const frequencyOptions = selectedCourse.allowedSessionsPerWeek.map((freq) => ({
    value: String(freq),
    label: sessionsPerWeekMeta[freq].label,
  }))

  const scheduleOptions = [
    { value: '', label: bookingContent.fields.schedulePlaceholderOption },
    ...scheduleSlots.map((slot) => ({
      value: slot.id,
      label:
        slot.id === 'slot-akhir-pekan'
          ? `${slot.label} (${bookingContent.fields.weekendSlotTimeLabel})`
          : `${slot.label} (${slot.startTime} - ${slot.endTime})`,
    })),
  ]

  const handleCourseSelectChange = (nextCourseId: CourseId) => {
    const nextCourse = courses.find((c) => c.id === nextCourseId) ?? courses[0]
    booking.setField('courseId', nextCourseId)
    if (!nextCourse.allowedFormats.includes(booking.values.classFormat)) {
      booking.setField('classFormat', nextCourse.allowedFormats[0] ?? 'private')
    }
  }

  return (
    <section
      id="daftar"
      aria-labelledby="daftar-heading"
      className="relative overflow-clip border-y border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2
                id="daftar-heading"
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {bookingContent.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base max-w-[56ch]">
                {bookingContent.intro}
              </p>
            </div>

            <div ref={bannerWrapRef} className="relative">
              {/* Frame aksen arsitektural di belakang Selected Package Banner. */}
              <ParallaxLayer
                targetRef={bannerWrapRef}
                zeroAt="center"
                maxPx={14}
                speed={1}
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5"
              >
                <div
                  aria-hidden="true"
                  className="h-full w-full rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent-soft)]/55"
                />
              </ParallaxLayer>

              <div
                onPointerMove={sheen.onPointerMove}
                className={cn(
                  'relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3 shadow-[var(--shadow-calm)]',
                  sheen.enabled && 'pointer-sheen calm-hover-elevate',
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--color-muted)]">
                    {bookingContent.selectedCardTitle}
                  </span>
                  {hasAppliedFromCalculator ? (
                    <Badge variant="accent">{bookingContent.syncBadge}</Badge>
                  ) : null}
                </div>

                <div>
                  <p className="text-base font-semibold text-[var(--color-ink)]">
                    {selectedCourse.name}
                  </p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">
                    {classFormatMeta[booking.values.classFormat].label} ·{' '}
                    {durationMeta[booking.values.durationMonths].label} ·{' '}
                    {sessionsPerWeekMeta[booking.values.sessionsPerWeek].label} (
                    {breakdown.totalSessions} {bookingContent.sessionUnit})
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                  <span className="text-xs text-[var(--color-muted)]">
                    {bookingContent.estimateLabel}
                  </span>
                  <AnimatedPrice
                    value={breakdown.total}
                    className="font-mono text-lg font-semibold text-[var(--color-accent)]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[var(--color-muted)]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <span>{siteInfo.addressPlaceholder}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <span>{siteInfo.contactPlaceholder}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 shadow-[var(--shadow-calm)]">
              <AnimatePresence mode="wait" initial={false}>
                {booking.isSuccess && booking.submittedPayload ? (
                  <motion.div
                    key="booking-success"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                    className="space-y-5"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="rounded-xl border border-[var(--color-success)]/25 bg-[var(--color-accent-soft)] p-5 space-y-2.5">
                      <div className="flex items-center gap-2.5 text-[var(--color-success)]">
                        <CheckCircle size={22} weight="fill" aria-hidden="true" />
                        <h3 className="text-base font-semibold text-[var(--color-ink)]">
                          {bookingContent.successHeadingPrefix} ({booking.submittedPayload.id})
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                        {bookingContent.successMessage}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {bookingContent.previewLabel}
                      </p>
                      <pre className="whitespace-pre-wrap rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 font-mono text-xs leading-relaxed text-[var(--color-ink)]">
                        {booking.whatsappPreviewText}
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Button
                        variant="primary"
                        size="md"
                        className="whitespace-nowrap"
                        onClick={handleCopySummary}
                      >
                        {copied ? (
                          <>
                            <Check size={16} weight="bold" aria-hidden="true" />
                            <span>{bookingContent.copiedLabel}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} weight="regular" aria-hidden="true" />
                            <span>{bookingContent.copySummaryLabel}</span>
                          </>
                        )}
                      </Button>

                      <Button
                        variant="secondary"
                        size="md"
                        className="whitespace-nowrap"
                        onClick={booking.reset}
                      >
                        {bookingContent.resetLabel}
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                    onSubmit={booking.handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <InputField
                        label={bookingContent.fields.fullNameLabel}
                        required
                        placeholder={bookingContent.fields.fullNamePlaceholder}
                        value={booking.values.fullName}
                        onChange={(event) => booking.setField('fullName', event.target.value)}
                        onBlur={() => booking.markTouched('fullName')}
                        error={booking.errors.fullName}
                      />

                      <InputField
                        label={bookingContent.fields.phoneLabel}
                        type="tel"
                        required
                        placeholder={bookingContent.fields.phonePlaceholder}
                        value={booking.values.phone}
                        onChange={(event) => booking.setField('phone', event.target.value)}
                        onBlur={() => booking.markTouched('phone')}
                        error={booking.errors.phone}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <InputField
                        label={bookingContent.fields.emailLabel}
                        type="email"
                        placeholder={bookingContent.fields.emailPlaceholder}
                        value={booking.values.email}
                        onChange={(event) => booking.setField('email', event.target.value)}
                        onBlur={() => booking.markTouched('email')}
                        error={booking.errors.email}
                      />

                      <SelectField
                        label={bookingContent.fields.intentLabel}
                        value={booking.values.intent}
                        onChange={(event) =>
                          booking.setField('intent', event.target.value as EnrollmentIntent)
                        }
                        options={bookingContent.intentOptions}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <SelectField
                        label={bookingContent.fields.courseLabel}
                        required
                        value={booking.values.courseId}
                        onChange={(event) => handleCourseSelectChange(event.target.value)}
                        error={booking.errors.courseId}
                        options={courseOptions}
                      />

                      <SelectField
                        label={bookingContent.fields.formatLabel}
                        value={booking.values.classFormat}
                        onChange={(event) =>
                          booking.setField('classFormat', event.target.value as ClassFormat)
                        }
                        options={formatOptions}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <SelectField
                        label={bookingContent.fields.durationLabel}
                        value={String(booking.values.durationMonths)}
                        onChange={(event) =>
                          booking.setField(
                            'durationMonths',
                            Number(event.target.value) as DurationMonths,
                          )
                        }
                        options={durationOptions}
                      />

                      <SelectField
                        label={bookingContent.fields.frequencyLabel}
                        value={String(booking.values.sessionsPerWeek)}
                        onChange={(event) =>
                          booking.setField(
                            'sessionsPerWeek',
                            Number(event.target.value) as SessionsPerWeek,
                          )
                        }
                        options={frequencyOptions}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <SelectField
                        label={bookingContent.fields.scheduleLabel}
                        value={booking.values.scheduleSlotId}
                        onChange={(event) => booking.setField('scheduleSlotId', event.target.value)}
                        options={scheduleOptions}
                      />

                      <SelectField
                        label={bookingContent.fields.levelLabel}
                        value={booking.values.studentLevel}
                        onChange={(event) =>
                          booking.setField('studentLevel', event.target.value as StudentLevel)
                        }
                        options={bookingContent.levelOptions}
                      />
                    </div>

                    <TextareaField
                      label={bookingContent.fields.noteLabel}
                      placeholder={bookingContent.fields.notePlaceholder}
                      value={booking.values.note}
                      onChange={(event) => booking.setField('note', event.target.value)}
                      onBlur={() => booking.markTouched('note')}
                      error={booking.errors.note}
                      rows={3}
                    />

                    {booking.submitError ? (
                      <p role="alert" className="text-sm font-medium text-[var(--color-danger)]">
                        {booking.submitError}
                      </p>
                    ) : null}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-[var(--color-muted)]">{bookingContent.helperText}</p>
                      <MagneticButton>
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          className="whitespace-nowrap"
                          isLoading={booking.isSubmitting}
                        >
                          {bookingContent.submitLabel}
                        </Button>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
