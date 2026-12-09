import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Check,
  CheckCircle,
  Copy,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  WhatsappLogo,
} from '@phosphor-icons/react'

import { AnimatedPrice, MagneticButton, ParallaxLayer } from '@/components/motion'
import {
  Badge,
  Button,
  InputField,
  SelectField,
  TextareaField,
} from '@/components/ui'
import { WhatsAppText } from '@/components/ui/WhatsAppText'
import { useLanguage } from '@/context/language-store'
import {
  getBookingStudySlotOptions,
  getGeneralClassPrograms,
  getInquiryPackages,
  getPricedPackages,
} from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import type { useBookingForm } from '@/hooks/useBookingForm'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import {
  MAX_PARTICIPANTS,
  MIN_PARTICIPANTS,
  calculatePackageBreakdown,
  formatParticipantCount,
  isGeneralClassProgramId,
  isPricedPackageId,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type {
  EnrollmentIntent,
  ProgramOptionId,
  StudySlotId,
} from '@/types/course'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export interface BookingSectionProps {
  booking: ReturnType<typeof useBookingForm>
  hasAppliedFromCalculator: boolean
}

export function BookingSection({ booking, hasAppliedFromCalculator }: BookingSectionProps) {
  const { lang } = useLanguage()
  const { booking: bookingContent, siteInfo } = getSiteContent(lang)
  const pricedPackages = getPricedPackages(lang)
  const inquiryPackages = getInquiryPackages(lang)
  const generalPrograms = getGeneralClassPrograms(lang)
  const studySlotOptions = getBookingStudySlotOptions(lang)

  const reduceMotion = useReducedMotion()
  const sheen = usePointerSheen()
  const bannerWrapRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  const selectedPriced = isPricedPackageId(booking.values.programId)
    ? pricedPackages.find((item) => item.id === booking.values.programId) ?? pricedPackages[0]
    : null
  const selectedInquiry = !selectedPriced
    ? inquiryPackages.find((item) => item.id === booking.values.programId) ?? null
    : null
  const selectedGeneral =
    !selectedPriced && !selectedInquiry
      ? generalPrograms.find((item) => item.id === booking.values.programId) ?? generalPrograms[0]
      : null

  const breakdown = selectedPriced
    ? calculatePackageBreakdown(selectedPriced.id, booking.values.participants)
    : null

  const participantText = formatParticipantCount(booking.values.participants, lang)
  const activeSlotLabel =
    studySlotOptions.find((slot) => slot.value === booking.values.studySlot)?.fullLabel ??
    studySlotOptions[0].fullLabel

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(booking.whatsappPreviewText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const holidayPriced = pricedPackages.filter((pkg) => pkg.track === 'holiday')
  const holidayThreeWeeks = inquiryPackages.find((pkg) => pkg.id === 'holiday-3w')!
  const generalPackagePriced = pricedPackages.filter((pkg) => pkg.track === 'general-package')
  const generalPackageSpeaking = inquiryPackages.filter(
    (pkg) => pkg.track === 'general-package',
  )

  const participantOptions = Array.from(
    { length: MAX_PARTICIPANTS - MIN_PARTICIPANTS + 1 },
    (_, index) => {
      const count = MIN_PARTICIPANTS + index
      return {
        value: String(count),
        label: formatParticipantCount(count, lang),
      }
    },
  )

  const selectSlotOptions = studySlotOptions.map((slot) => ({
    value: slot.value,
    label: slot.fullLabel,
  }))

  const activeTitle = selectedPriced
    ? selectedPriced.name
    : selectedInquiry
      ? selectedInquiry.name
      : selectedGeneral?.name ?? ''

  const activeSubtitle = selectedPriced
    ? `${selectedPriced.includedItems.join(', ')} · ${participantText}`
    : selectedInquiry
      ? `${selectedInquiry.priceLabel} · ${participantText}`
      : `${selectedGeneral?.priceLabel ?? bookingContent.inquiryValueLabel} · ${participantText}`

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
                <WhatsAppText text={bookingContent.intro} message={booking.whatsappPreviewText} />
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
                  <p className="text-base font-semibold text-[var(--color-ink)]">{activeTitle}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">{activeSubtitle}</p>
                  {booking.values.studySlot !== 'flexible' ? (
                    <p className="text-xs text-[var(--color-accent)] font-mono mt-1">
                      {bookingContent.studySlotSummaryLabel}: {activeSlotLabel}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                  <span className="text-xs text-[var(--color-muted)]">
                    {bookingContent.estimateLabel}
                  </span>
                  {breakdown ? (
                    <AnimatedPrice
                      value={breakdown.totalPrice}
                      className="font-mono text-lg font-semibold text-[var(--color-accent)]"
                    />
                  ) : (
                    <span className="font-mono text-sm font-semibold text-[var(--color-accent)]">
                      {bookingContent.inquiryValueLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <dl className="space-y-3 text-sm text-[var(--color-muted)]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <div>
                  <dt className="text-xs font-semibold text-[var(--color-ink)]">
                    {bookingContent.addressLabel}
                  </dt>
                  <dd>{siteInfo.address}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <WhatsappLogo
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <div>
                  <dt className="text-xs font-semibold text-[var(--color-ink)]">
                    {bookingContent.whatsappLabel}
                  </dt>
                  <dd>
                    <a
                      href={booking.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)]"
                    >
                      {siteInfo.phoneLocal} ({siteInfo.whatsappNumber})
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <FacebookLogo
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <div>
                  <dt className="text-xs font-semibold text-[var(--color-ink)]">
                    {bookingContent.facebookLabel}
                  </dt>
                  <dd>{siteInfo.facebook}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <InstagramLogo
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <div>
                  <dt className="text-xs font-semibold text-[var(--color-ink)]">
                    {bookingContent.instagramLabel}
                  </dt>
                  <dd className="font-mono">{siteInfo.instagram}</dd>
                </div>
              </div>
            </dl>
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
                        <WhatsAppText
                          text={bookingContent.successMessage}
                          message={booking.whatsappPreviewText}
                        />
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
                      <a
                        href={booking.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 text-sm font-medium text-[var(--color-accent-ink)] shadow-[var(--shadow-calm)] hover:bg-[var(--color-accent-hover)] transition-colors whitespace-nowrap"
                      >
                        <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                        <span>{bookingContent.sendWhatsappLabel}</span>
                      </a>

                      <Button
                        variant="secondary"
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
                        variant="ghost"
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

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="booking-program-select"
                        className="text-sm font-medium text-[var(--color-ink)]"
                      >
                        {bookingContent.fields.programLabel}{' '}
                        <span className="text-[var(--color-accent)]">*</span>
                      </label>
                      <select
                        id="booking-program-select"
                        value={booking.values.programId}
                        onChange={(event) => {
                          const nextId = event.target.value as ProgramOptionId
                          booking.setField('programId', nextId)
                          if (isGeneralClassProgramId(nextId)) {
                            booking.setField('intent', 'general-class')
                          } else if (
                            nextId.startsWith('holiday-')
                          ) {
                            booking.setField('intent', 'holiday')
                          } else {
                            booking.setField('intent', 'general-package')
                          }
                        }}
                        className="h-11 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                      >
                        <optgroup label={bookingContent.fields.holidayGroupLabel}>
                          {holidayPriced.map((pkg) => (
                            <option key={pkg.id} value={pkg.id}>
                              {pkg.name}
                            </option>
                          ))}
                          <option value={holidayThreeWeeks.id}>
                            {holidayThreeWeeks.name} ({holidayThreeWeeks.priceLabel})
                          </option>
                        </optgroup>

                        <optgroup label={bookingContent.fields.generalPackageGroupLabel}>
                          {generalPackagePriced.map((pkg) => (
                            <option key={pkg.id} value={pkg.id}>
                              {pkg.name}
                            </option>
                          ))}
                          {generalPackageSpeaking.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} ({item.priceLabel})
                            </option>
                          ))}
                        </optgroup>

                        <optgroup label={bookingContent.fields.generalClassGroupLabel}>
                          {generalPrograms.map((prog) => (
                            <option key={prog.id} value={prog.id}>
                              {prog.name} ({prog.priceLabel})
                            </option>
                          ))}
                        </optgroup>
                      </select>
                      {booking.errors.programId ? (
                        <p className="text-xs font-medium text-[var(--color-danger)]">
                          {booking.errors.programId}
                        </p>
                      ) : null}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <SelectField
                        label={bookingContent.fields.participantsLabel}
                        value={String(booking.values.participants)}
                        onChange={(event) =>
                          booking.setField('participants', Number(event.target.value))
                        }
                        options={participantOptions}
                      />

                      <SelectField
                        label={bookingContent.fields.studySlotLabel}
                        value={booking.values.studySlot}
                        onChange={(event) =>
                          booking.setField('studySlot', event.target.value as StudySlotId)
                        }
                        options={selectSlotOptions}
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
                      <p className="text-xs text-[var(--color-muted)]">
                        {bookingContent.helperText}
                      </p>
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
