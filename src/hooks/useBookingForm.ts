import { useCallback, useMemo, useState } from 'react'

import {
  formatRupiah,
  getClassFormatMeta,
  getDurationMeta,
  getSessionsPerWeekMeta,
} from '@/lib/pricing'
import type {
  BookingFieldName,
  BookingFormErrors,
  BookingFormValues,
  BookingPayload,
  BookingStatus,
  ClassFormat,
  CourseId,
  DurationMonths,
  EnrollmentIntent,
  PricingParams,
  SessionsPerWeek,
  StudentLevel,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag_offline_bookings_v1'

export interface ResolvedCourseSummary {
  courseName: string
  quotedTotal: number | null
  scheduleSlotLabel?: string
}

export interface UseBookingFormOptions {
  lang?: Lang
  initialCourseId?: CourseId
  initialPricing?: Partial<PricingParams>
  initialIntent?: EnrollmentIntent
  /** Opsional: resolver nama paket, estimasi total harga, & label slot saat submit/preview WA. */
  resolveCourseSummary?: (
    courseId: CourseId,
    pricing: PricingParams,
    scheduleSlotId: string,
  ) => ResolvedCourseSummary | null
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

const INTENT_PHRASES: Record<Lang, Record<EnrollmentIntent, string>> = {
  id: {
    'trial-class': 'daftar trial class offline',
    'placement-test': 'jadwalkan placement test offline',
    consultation: 'konsultasi program & level',
  },
  en: {
    'trial-class': 'book an offline trial class',
    'placement-test': 'schedule an offline placement test',
    consultation: 'get advice on the right program and level',
  },
}

const STUDENT_LEVEL_LABELS: Record<Lang, Record<StudentLevel, string>> = {
  id: {
    unknown: 'Belum tahu (ikut placement test)',
    beginner: 'Pemula (dasar)',
    elementary: 'Dasar lanjut (elementary)',
    intermediate: 'Menengah (intermediate)',
    advanced: 'Lanjutan (advanced)',
  },
  en: {
    unknown: 'Not sure yet (take the placement test)',
    beginner: 'Beginner (starting from zero)',
    elementary: 'Upper beginner (elementary)',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  },
}

const VALIDATION_MESSAGES: Record<
  Lang,
  {
    nameRequired: string
    nameTooShort: string
    nameTooLong: string
    phoneRequired: string
    phoneInvalid: string
    emailInvalid: string
    courseRequired: string
    noteTooLong: string
    saveFailure: string
  }
> = {
  id: {
    nameRequired: 'Nama lengkap wajib diisi.',
    nameTooShort: 'Nama minimal 2 karakter.',
    nameTooLong: 'Nama maksimal 80 karakter.',
    phoneRequired: 'Nomor WhatsApp aktif wajib diisi.',
    phoneInvalid: 'Gunakan format nomor HP Indonesia yang valid (contoh: 081234567890).',
    emailInvalid: 'Format email belum valid.',
    courseRequired: 'Pilih salah satu program kursus terlebih dahulu.',
    noteTooLong: 'Catatan maksimal 400 karakter.',
    saveFailure: 'Gagal menyimpan data pendaftaran di perangkat ini. Silakan coba ulang.',
  },
  en: {
    nameRequired: 'Full name is required.',
    nameTooShort: 'Name must be at least 2 characters.',
    nameTooLong: 'Name must be 80 characters or fewer.',
    phoneRequired: 'An active WhatsApp number is required.',
    phoneInvalid:
      'Use a valid Indonesian mobile number (example: 081234567890). The +62 format also works.',
    emailInvalid: 'This email format looks invalid.',
    courseRequired: 'Please choose a course program first.',
    noteTooLong: 'Notes must be 400 characters or fewer.',
    saveFailure: 'We could not save your request on this device. Please try again.',
  },
}

export function normalizePhoneNumber(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '')
  if (digits.startsWith('+62')) return `0${digits.slice(3)}`
  if (digits.startsWith('62') && digits.length >= 10) return `0${digits.slice(2)}`
  return digits
}

export function validateBookingForm(
  values: BookingFormValues,
  lang: Lang = 'id',
): BookingFormErrors {
  const errors: BookingFormErrors = {}
  const msg = VALIDATION_MESSAGES[lang]

  const trimmedName = values.fullName.trim()
  if (!trimmedName) {
    errors.fullName = msg.nameRequired
  } else if (trimmedName.length < 2) {
    errors.fullName = msg.nameTooShort
  } else if (trimmedName.length > 80) {
    errors.fullName = msg.nameTooLong
  }

  const normalizedPhone = normalizePhoneNumber(values.phone)
  if (!values.phone.trim()) {
    errors.phone = msg.phoneRequired
  } else if (!/^08\d{7,12}$/.test(normalizedPhone)) {
    errors.phone = msg.phoneInvalid
  }

  const trimmedEmail = values.email.trim()
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = msg.emailInvalid
  }

  if (!values.courseId.trim()) {
    errors.courseId = msg.courseRequired
  }

  if (values.note.trim().length > 400) {
    errors.note = msg.noteTooLong
  }

  return errors
}

export function buildWhatsAppPreviewMessage(
  values: BookingFormValues,
  summary?: ResolvedCourseSummary | null,
  lang: Lang = 'id',
): string {
  const formatMeta = getClassFormatMeta(lang)
  const durationMeta = getDurationMeta(lang)
  const frequencyMeta = getSessionsPerWeekMeta(lang)

  const courseLabel =
    summary?.courseName || values.courseId || (lang === 'en' ? 'HASHTAG Program' : 'Program HASHTAG')
  const formatLabel = formatMeta[values.classFormat]?.label ?? values.classFormat
  const durationLabel =
    durationMeta[values.durationMonths]?.label ??
    `${values.durationMonths} ${lang === 'en' ? 'Months' : 'Bulan'}`
  const frequencyLabel =
    frequencyMeta[values.sessionsPerWeek]?.label ??
    `${values.sessionsPerWeek}x / ${lang === 'en' ? 'week' : 'minggu'}`
  const intentPhrase = INTENT_PHRASES[lang][values.intent]
  const levelLabel = STUDENT_LEVEL_LABELS[lang][values.studentLevel]
  const slotDisplay = summary?.scheduleSlotLabel || values.scheduleSlotId

  if (lang === 'en') {
    const lines = [
      `Hello HASHTAG Admin, I would like to ${intentPhrase}.`,
      '',
      `Name: ${values.fullName.trim() || '-'}`,
      `WhatsApp: ${values.phone.trim() || '-'}`,
      `Program: ${courseLabel}`,
      `Class preference: ${formatLabel}, ${durationLabel}, ${frequencyLabel}`,
      `Current level: ${levelLabel}`,
    ]

    if (summary?.quotedTotal !== null && summary?.quotedTotal !== undefined) {
      lines.push(`Package estimate: ${formatRupiah(summary.quotedTotal)}`)
    }

    if (slotDisplay) {
      lines.push(`Preferred slot: ${slotDisplay}`)
    }

    if (values.note.trim()) {
      lines.push(`Notes: ${values.note.trim()}`)
    }

    return lines.join('\n')
  }

  const lines = [
    `Halo Admin HASHTAG, saya ingin ${intentPhrase}.`,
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

  if (slotDisplay) {
    lines.push(`Slot jadwal diminati: ${slotDisplay}`)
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
  const {
    lang = 'id',
    initialCourseId,
    initialPricing,
    initialIntent,
    resolveCourseSummary,
  } = options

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
  const [hasSaveFailure, setHasSaveFailure] = useState(false)
  const [submittedPayload, setSubmittedPayload] = useState<BookingPayload | null>(null)

  const allErrors = useMemo(() => validateBookingForm(values, lang), [values, lang])

  const visibleErrors = useMemo<BookingFormErrors>(() => {
    const result: BookingFormErrors = {}
    for (const key of Object.keys(allErrors) as BookingFieldName[]) {
      if (hasSubmittedOnce || touched[key]) {
        result[key] = allErrors[key]
      }
    }
    return result
  }, [allErrors, hasSubmittedOnce, touched])

  const submitError = useMemo(() => {
    if (!hasSaveFailure) return null
    return VALIDATION_MESSAGES[lang].saveFailure
  }, [hasSaveFailure, lang])

  const setField = useCallback(
    <K extends BookingFieldName>(field: K, value: BookingFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }))
      if (status === 'error') {
        setStatus('idle')
        setHasSaveFailure(false)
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
    return resolveCourseSummary(
      values.courseId,
      {
        classFormat: values.classFormat,
        durationMonths: values.durationMonths,
        sessionsPerWeek: values.sessionsPerWeek,
      },
      values.scheduleSlotId,
    )
  }, [
    resolveCourseSummary,
    values.courseId,
    values.classFormat,
    values.durationMonths,
    values.sessionsPerWeek,
    values.scheduleSlotId,
  ])

  const whatsappPreviewText = useMemo(
    () => buildWhatsAppPreviewMessage(values, courseSummary, lang),
    [values, courseSummary, lang],
  )

  const handleSubmit = useCallback(
    async (event?: { preventDefault?: () => void }): Promise<BookingPayload | null> => {
      event?.preventDefault?.()
      setHasSubmittedOnce(true)
      setHasSaveFailure(false)

      const currentErrors = validateBookingForm(values, lang)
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
        setHasSaveFailure(true)
        return null
      }
    },
    [values, courseSummary, lang],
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
    setHasSaveFailure(false)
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
