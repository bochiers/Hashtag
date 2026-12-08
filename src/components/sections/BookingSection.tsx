import { useState } from 'react'
import { Check, CheckCircle, Copy, MapPin, Phone } from '@phosphor-icons/react'

import {
  Badge,
  Button,
  InputField,
  SelectField,
  TextareaField,
} from '@/components/ui'
import { COURSES, SCHEDULE_SLOTS } from '@/data/courses'
import { BOOKING_SECTION_CONTENT, SITE_INFO } from '@/data/siteContent'
import type { useBookingForm } from '@/hooks/useBookingForm'
import {
  CLASS_FORMAT_META,
  DURATION_META,
  SESSIONS_PER_WEEK_META,
  calculatePrice,
  formatRupiah,
} from '@/lib/pricing'
import type {
  ClassFormat,
  CourseId,
  DurationMonths,
  EnrollmentIntent,
  SessionsPerWeek,
  StudentLevel,
} from '@/types/course'

export interface BookingSectionProps {
  booking: ReturnType<typeof useBookingForm>
  hasAppliedFromCalculator: boolean
}

const INTENT_OPTIONS: { value: EnrollmentIntent; label: string }[] = [
  { value: 'trial-class', label: 'Daftar Trial Class Offline (Gratis)' },
  { value: 'placement-test', label: 'Jadwalkan Placement Test 15 Menit' },
  { value: 'consultation', label: 'Konsultasi Pemilihan Program' },
]

const LEVEL_OPTIONS: { value: StudentLevel; label: string }[] = [
  { value: 'unknown', label: 'Belum tahu (ikut placement test)' },
  { value: 'beginner', label: 'Pemula (dasar dari awal)' },
  { value: 'elementary', label: 'Dasar lanjut (elementary)' },
  { value: 'intermediate', label: 'Menengah (intermediate)' },
  { value: 'advanced', label: 'Lanjutan (advanced)' },
]

export function BookingSection({ booking, hasAppliedFromCalculator }: BookingSectionProps) {
  const [copied, setCopied] = useState(false)

  const selectedCourse =
    COURSES.find((item) => item.id === booking.values.courseId) ?? COURSES[0]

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

  const courseOptions = COURSES.map((course) => ({
    value: course.id,
    label: `${course.name} (${course.levelLabel})`,
  }))

  const formatOptions = selectedCourse.allowedFormats.map((format) => ({
    value: format,
    label: `${CLASS_FORMAT_META[format].label} (${CLASS_FORMAT_META[format].capacityLabel})`,
  }))

  const durationOptions = selectedCourse.allowedDurations.map((months) => ({
    value: String(months),
    label: `${DURATION_META[months].label} (${DURATION_META[months].note})`,
  }))

  const frequencyOptions = selectedCourse.allowedSessionsPerWeek.map((freq) => ({
    value: String(freq),
    label: SESSIONS_PER_WEEK_META[freq].label,
  }))

  const scheduleOptions = [
    { value: '', label: 'Pilih preferensi waktu belajar' },
    ...SCHEDULE_SLOTS.map((slot) => ({
      value: slot.id,
      label:
        slot.id === 'slot-akhir-pekan'
          ? `${slot.label} (Sabtu, 10.00 - 11.30 / 13.30 - 15.00)`
          : `${slot.label} (${slot.startTime} - ${slot.endTime})`,
    })),
  ]

  const handleCourseSelectChange = (nextCourseId: CourseId) => {
    const nextCourse = COURSES.find((c) => c.id === nextCourseId) ?? COURSES[0]
    booking.setField('courseId', nextCourseId)
    if (!nextCourse.allowedFormats.includes(booking.values.classFormat)) {
      booking.setField('classFormat', nextCourse.allowedFormats[0] ?? 'private')
    }
  }

  return (
    <section
      id="daftar"
      aria-labelledby="daftar-heading"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2
                id="daftar-heading"
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {BOOKING_SECTION_CONTENT.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base max-w-[56ch]">
                {BOOKING_SECTION_CONTENT.intro}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--color-muted)]">
                  Ringkasan Paket Pilihan
                </span>
                {hasAppliedFromCalculator ? (
                  <Badge variant="accent">Tersinkron dari kalkulator</Badge>
                ) : null}
              </div>

              <div>
                <p className="text-base font-semibold text-[var(--color-ink)]">
                  {selectedCourse.name}
                </p>
                <p className="text-xs text-[var(--color-muted)] mt-0.5">
                  {CLASS_FORMAT_META[booking.values.classFormat].label} ·{' '}
                  {DURATION_META[booking.values.durationMonths].label} ·{' '}
                  {SESSIONS_PER_WEEK_META[booking.values.sessionsPerWeek].label} (
                  {breakdown.totalSessions} sesi)
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                <span className="text-xs text-[var(--color-muted)]">Estimasi paket</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[var(--color-accent)]">
                  {formatRupiah(breakdown.total)}
                </span>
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
                <span>{SITE_INFO.addressPlaceholder}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                />
                <span>{SITE_INFO.contactPlaceholder}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 shadow-[var(--shadow-calm)]">
              {booking.isSuccess && booking.submittedPayload ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="rounded-xl border border-[var(--color-success)]/25 bg-[var(--color-accent-soft)] p-5 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-[var(--color-success)]">
                      <CheckCircle size={22} weight="fill" aria-hidden="true" />
                      <h3 className="text-base font-semibold text-[var(--color-ink)]">
                        Pengajuan Trial Tersimpan ({booking.submittedPayload.id})
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                      {BOOKING_SECTION_CONTENT.successMessage}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[var(--color-muted)]">
                      Ringkasan siap kirim ke admin
                    </p>
                    <pre className="whitespace-pre-wrap rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 font-mono text-xs leading-relaxed text-[var(--color-ink)]">
                      {booking.whatsappPreviewText}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="md" onClick={handleCopySummary}>
                      {copied ? (
                        <>
                          <Check size={16} weight="bold" aria-hidden="true" />
                          <span>{BOOKING_SECTION_CONTENT.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} weight="regular" aria-hidden="true" />
                          <span>{BOOKING_SECTION_CONTENT.copySummaryLabel}</span>
                        </>
                      )}
                    </Button>

                    <Button variant="secondary" size="md" onClick={booking.reset}>
                      Ubah atau Buat Pengajuan Baru
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={booking.handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <InputField
                      label="Nama lengkap"
                      required
                      placeholder="Contoh: Raka Pratama"
                      value={booking.values.fullName}
                      onChange={(event) => booking.setField('fullName', event.target.value)}
                      onBlur={() => booking.markTouched('fullName')}
                      error={booking.errors.fullName}
                    />

                    <InputField
                      label="Nomor WhatsApp aktif"
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={booking.values.phone}
                      onChange={(event) => booking.setField('phone', event.target.value)}
                      onBlur={() => booking.markTouched('phone')}
                      error={booking.errors.phone}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <InputField
                      label="Email aktif (opsional)"
                      type="email"
                      placeholder="Contoh: nama@email.com"
                      value={booking.values.email}
                      onChange={(event) => booking.setField('email', event.target.value)}
                      onBlur={() => booking.markTouched('email')}
                      error={booking.errors.email}
                    />

                    <SelectField
                      label="Tujuan pengajuan"
                      value={booking.values.intent}
                      onChange={(event) =>
                        booking.setField('intent', event.target.value as EnrollmentIntent)
                      }
                      options={INTENT_OPTIONS}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <SelectField
                      label="Program yang diminati"
                      required
                      value={booking.values.courseId}
                      onChange={(event) => handleCourseSelectChange(event.target.value)}
                      error={booking.errors.courseId}
                      options={courseOptions}
                    />

                    <SelectField
                      label="Format kelas"
                      value={booking.values.classFormat}
                      onChange={(event) =>
                        booking.setField('classFormat', event.target.value as ClassFormat)
                      }
                      options={formatOptions}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <SelectField
                      label="Durasi paket"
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
                      label="Jumlah pertemuan"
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
                      label="Pilihan waktu belajar"
                      value={booking.values.scheduleSlotId}
                      onChange={(event) => booking.setField('scheduleSlotId', event.target.value)}
                      options={scheduleOptions}
                    />

                    <SelectField
                      label="Perkiraan level saat ini"
                      value={booking.values.studentLevel}
                      onChange={(event) =>
                        booking.setField('studentLevel', event.target.value as StudentLevel)
                      }
                      options={LEVEL_OPTIONS}
                    />
                  </div>

                  <TextareaField
                    label="Catatan atau target belajar (opsional)"
                    placeholder="Misal: persiapan wawancara kerja bulan depan atau mulai dari dasar"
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
                      Tersimpan aman di perangkat ini sampai kontak admin resmi aktif.
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={booking.isSubmitting}
                    >
                      {BOOKING_SECTION_CONTENT.submitLabel}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
