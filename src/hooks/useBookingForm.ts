import { useCallback, useMemo, useState } from 'react'

import { CLASS_FORMAT_META, DURATION_META, SESSIONS_PER_WEEK_META, formatRupiah } from '@/lib/pricing'
import type {
  BookingFieldName,
  BookingFormErrors,
  BookingFormValues,
  BookingPayload,
  BookingStatus,
  CourseId,
  DurationMonths,
  EnrollmentIntent,
  PricingParams,
  SessionsPerWeek,
  StudentLevel,
  ClassFormat,
} from '@/types/course'

const STORAGE_KEY = 'hashtag_offline_bookings_v1'

export interface UseBookingFormOptions {
  initialCourseId?: CourseId
  initialPricing?: Partial<PricingParams>
  initialIntent?: EnrollmentIntent
  /** Opsional: resolver nama paket & estimasi total harga saat submit/preview WA. */
  resolveCourseSummary?: (
    courseId: CourseId,
    pricing: PricingParams,
  ) => { courseName: string; quotedTotal: number | null } | null
}

const DEFAULT_VALUES: BookingFormValues = {
  fullName: '',
  phone: '',
  email: '',
  intent: 'trial-class',
  courseId: '',
  classFormat: 'group',
  durationMonths: 3,
  sessionsPerWeek: 2,
  scheduleSlotId: '',
  studentLevel: 'unknown',
  note: '',
}

const INTENT_LABELS: Record<EnrollmentIntent, string> = {
  'trial-class': 'Daftar Trial Class Offline',
  'placement-test': 'Jadwalkan Placement Test Offline',
  consultation: 'Konsultasi Program & Level',
}

const STUDENT_LEVEL_LABELS: Record<StudentLevel, string> = {
  unknown: 'Belum tahu (ikut placement test)',
  beginner: 'Pemula (dasar)',
  elementary: 'Dasar lanjut (elementary)',
  intermediate: 'Menengah (intermediate)',
  advanced: 'Lanjutan (advanced)',
}

export function normalizePhoneNumber(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '')
  if (digits.startsWith('+62')) return `0${digits.slice(3)}`
  if (digits.startsWith('62') && digits.length >= 10) return `0${digits.slice(2)}`
  return digits
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {}

  const trimmedName = values.fullName.trim()
  if (!trimmedName) {
    errors.fullName = 'Nama lengkap wajib diisi.'
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Nama minimal 2 karakter.'
  } else if (trimmedName.length > 80) {
    errors.fullName = 'Nama maksimal 80 karakter.'
  }

  const normalizedPhone = normalizePhoneNumber(values.phone)
  if (!values.phone.trim()) {
    errors.phone = 'Nomor WhatsApp aktif wajib diisi.'
  } else if (!/^08\d{7,12}$/.test(normalizedPhone)) {
    errors.phone = 'Gunakan format nomor HP Indonesia yang valid (contoh: 081234567890).'
  }

  const trimmedEmail = values.email.trim()
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Format email belum valid.'
  }

  if (!values.courseId.trim()) {
    errors.courseId = 'Pilih salah satu program kursus terlebih dahulu.'
  }

  if (values.note.trim().length > 400) {
    errors.note = 'Catatan maksimal 400 karakter.'
  }

  return errors
}

export function buildWhatsAppPreviewMessage(
  values: BookingFormValues,
  summary?: { courseName: string; quotedTotal: number | null } | null,
): string {
  const courseLabel = summary?.courseName || values.courseId || 'Program HASHTAG'
  const formatLabel = CLASS_FORMAT_META[values.classFormat]?.label ?? values.classFormat
  const durationLabel = DURATION_META[values.durationMonths]?.label ?? `${values.durationMonths} Bulan`
  const frequencyLabel =
    SESSIONS_PER_WEEK_META[values.sessionsPerWeek]?.label ?? `${values.sessionsPerWeek}x seminggu`
  const intentLabel = INTENT_LABELS[values.intent]
  const levelLabel = STUDENT_LEVEL_LABELS[values.studentLevel]

  const lines = [
    `Halo Admin HASHTAG, saya ingin ${intentLabel.toLowerCase()}.`,
    '',
    `Nama: ${values.fullName.trim() || '-'}`,
    `No. WhatsApp: ${values.phone.trim() || '-'}`,
    `Program: ${courseLabel}`,
    `Preferensi kelas: ${formatLabel}, ${durationLabel}, ${frequencyLabel}`,
    `Level saat ini: ${levelLabel}`,
  ]

  if (summary?.quotedTotal !== null && summary?.quotedTotal !== undefined) {
    lines.push(`Estimasi paket: ${formatRupiah(summary.quotedTotal)}`)
  }

  if (values.scheduleSlotId) {
    lines.push(`Slot jadwal diminati: ${values.scheduleSlotId}`)
  }

  if (values.note.trim()) {
    lines.push(`Catatan: ${values.note.trim()}`)
  }

  return lines.join('\n')
}

function readStoredBookings(): BookingPayload[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as BookingPayload[]) : []
  } catch {
    return []
  }
}

function saveBookingToStorage(payload: BookingPayload): void {
  if (typeof window === 'undefined') return
  try {
    const existing = readStoredBookings()
    const next = [payload, ...existing].slice(0, 10)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Abaikan error storage (misal mode private/incognito ketat)
  }
}

function createBookingId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `HTG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
  }
  return `HTG-${Date.now().toString(36).toUpperCase()}`
}

export function useBookingForm(options: UseBookingFormOptions = {}) {
  const { initialCourseId, initialPricing, initialIntent, resolveCourseSummary } = options

  const [values, setValues] = useState<BookingFormValues>(() => ({
    ...DEFAULT_VALUES,
    courseId: initialCourseId ?? DEFAULT_VALUES.courseId,
    intent: initialIntent ?? DEFAULT_VALUES.intent,
    classFormat: initialPricing?.classFormat ?? DEFAULT_VALUES.classFormat,
    durationMonths: initialPricing?.durationMonths ?? DEFAULT_VALUES.durationMonths,
    sessionsPerWeek: initialPricing?.sessionsPerWeek ?? DEFAULT_VALUES.sessionsPerWeek,
  }))

  const [touched, setTouched] = useState<Partial<Record<BookingFieldName, boolean>>>({})
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false)
  const [status, setStatus] = useState<BookingStatus>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedPayload, setSubmittedPayload] = useState<BookingPayload | null>(null)

  const allErrors = useMemo(() => validateBookingForm(values), [values])

  const visibleErrors = useMemo<BookingFormErrors>(() => {
    const result: BookingFormErrors = {}
    for (const key of Object.keys(allErrors) as BookingFieldName[]) {
      if (hasSubmittedOnce || touched[key]) {
        result[key] = allErrors[key]
      }
    }
    return result
  }, [allErrors, hasSubmittedOnce, touched])

  const setField = useCallback(
    <K extends BookingFieldName>(field: K, value: BookingFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }))
      if (status === 'error') {
        setStatus('idle')
        setSubmitError(null)
      }
    },
    [status],
  )

  const markTouched = useCallback((field: BookingFieldName) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }))
  }, [])

  const applyCourseSelection = useCallback(
    (selection: {
      courseId: CourseId
      classFormat: ClassFormat
      durationMonths: DurationMonths
      sessionsPerWeek: SessionsPerWeek
      scheduleSlotId?: string
    }) => {
      setValues((prev) => ({
        ...prev,
        courseId: selection.courseId,
        classFormat: selection.classFormat,
        durationMonths: selection.durationMonths,
        sessionsPerWeek: selection.sessionsPerWeek,
        scheduleSlotId: selection.scheduleSlotId ?? prev.scheduleSlotId,
      }))
      if (status === 'success') {
        setStatus('idle')
      }
    },
    [status],
  )

  const courseSummary = useMemo(() => {
    if (!resolveCourseSummary || !values.courseId) return null
    return resolveCourseSummary(values.courseId, {
      classFormat: values.classFormat,
      durationMonths: values.durationMonths,
      sessionsPerWeek: values.sessionsPerWeek,
    })
  }, [
    resolveCourseSummary,
    values.courseId,
    values.classFormat,
    values.durationMonths,
    values.sessionsPerWeek,
  ])

  const whatsappPreviewText = useMemo(
    () => buildWhatsAppPreviewMessage(values, courseSummary),
    [values, courseSummary],
  )

  const handleSubmit = useCallback(
    async (event?: { preventDefault?: () => void }): Promise<BookingPayload | null> => {
      event?.preventDefault?.()
      setHasSubmittedOnce(true)
      setSubmitError(null)

      const currentErrors = validateBookingForm(values)
      if (Object.keys(currentErrors).length > 0) {
        return null
      }

      setStatus('submitting')

      try {
        // Simulasi latensi jaringan ringan untuk feedback UI yang jelas
        await new Promise((resolve) => setTimeout(resolve, 450))

        const payload: BookingPayload = {
          id: createBookingId(),
          submittedAt: new Date().toISOString(),
          fullName: values.fullName.trim(),
          phone: normalizePhoneNumber(values.phone),
          email: values.email.trim() || null,
          intent: values.intent,
          courseId: values.courseId,
          pricing: {
            classFormat: values.classFormat,
            durationMonths: values.durationMonths,
            sessionsPerWeek: values.sessionsPerWeek,
          },
          scheduleSlotId: values.scheduleSlotId || null,
          studentLevel: values.studentLevel,
          note: values.note.trim() || null,
          quotedTotal: courseSummary?.quotedTotal ?? null,
        }

        saveBookingToStorage(payload)
        setSubmittedPayload(payload)
        setStatus('success')
        return payload
      } catch {
        setStatus('error')
        setSubmitError('Gagal menyimpan data pendaftaran di perangkat ini. Silakan coba ulang.')
        return null
      }
    },
    [values, courseSummary],
  )

  const reset = useCallback(() => {
    setValues((prev) => ({
      ...DEFAULT_VALUES,
      courseId: prev.courseId,
      classFormat: prev.classFormat,
      durationMonths: prev.durationMonths,
      sessionsPerWeek: prev.sessionsPerWeek,
    }))
    setTouched({})
    setHasSubmittedOnce(false)
    setStatus('idle')
    setSubmitError(null)
    setSubmittedPayload(null)
  }, [])

  return {
    values,
    errors: visibleErrors,
    allErrors,
    isValid: Object.keys(allErrors).length === 0,
    touched,
    status,
    isSubmitting: status === 'submitting',
    isSuccess: status === 'success',
    submitError,
    submittedPayload,
    whatsappPreviewText,
    setField,
    markTouched,
    applyCourseSelection,
    handleSubmit,
    reset,
    getSavedBookings: readStoredBookings,
  }
}
