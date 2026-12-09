import { useCallback, useMemo, useState } from 'react'

import { getBookingStudySlotOptions } from '@/data/courses'
import {
  OFFICIAL_PHONE_LOCAL,
  buildWhatsAppUrl,
  clampParticipants,
  formatParticipantCount,
  formatRupiah,
  isValidProgramOptionId,
} from '@/lib/pricing'
import type {
  BookingFieldName,
  BookingFormErrors,
  BookingFormValues,
  BookingPayload,
  BookingStatus,
  EnrollmentIntent,
  ProgramOptionId,
  StudySlotId,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.booking.submissions.v3'

export interface ProgramSummary {
  programName: string
  /** Total Rupiah untuk paket bernominal resmi, atau null untuk Konsultasi Admin / By Inquiry. */
  quotedTotal: number | null
}

export interface UseBookingFormOptions {
  lang?: Lang
  initialProgramId: ProgramOptionId
  initialParticipants?: number
  resolveProgramSummary: (
    programId: ProgramOptionId,
    participants: number,
  ) => ProgramSummary | null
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
    programRequired: string
    noteTooLong: string
    saveError: string
  }
> = {
  id: {
    nameRequired: 'Nama lengkap wajib diisi.',
    nameTooShort: 'Nama minimal 2 karakter.',
    nameTooLong: 'Nama maksimal 80 karakter.',
    phoneRequired: 'Nomor WhatsApp aktif wajib diisi.',
    phoneInvalid: 'Gunakan format nomor HP Indonesia yang valid (contoh: 081234567890).',
    emailInvalid: 'Format email belum valid.',
    programRequired: 'Pilih salah satu program terlebih dahulu.',
    noteTooLong: 'Catatan maksimal 400 karakter.',
    saveError: 'Gagal menyimpan ringkasan di perangkat ini. Silakan coba ulang.',
  },
  en: {
    nameRequired: 'Full name is required.',
    nameTooShort: 'Name must be at least 2 characters.',
    nameTooLong: 'Name must be 80 characters or fewer.',
    phoneRequired: 'An active WhatsApp number is required.',
    phoneInvalid:
      'Use a valid Indonesian mobile number (example: 081234567890). The +62 format also works.',
    emailInvalid: 'This email format looks invalid.',
    programRequired: 'Please choose a program first.',
    noteTooLong: 'Notes must be 400 characters or fewer.',
    saveError: 'We could not save your summary on this device. Please try again.',
  },
}

const INTENT_WA_PHRASE: Record<Lang, Record<EnrollmentIntent, string>> = {
  id: {
    holiday: 'mendaftar Program Holiday',
    'general-package': 'mendaftar atau berkonsultasi mengenai Program Paket Umum',
    'general-class': 'mendaftar atau berkonsultasi mengenai General Class Pare (Tanpa Kost)',
  },
  en: {
    holiday: 'register for a Holiday Program',
    'general-package': 'register or inquire about a General Package Program',
    'general-class': 'register or inquire about non-boarding General Class in Pare',
  },
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '')
  if (digits.startsWith('+62')) {
    return `0${digits.slice(3)}`
  }
  if (digits.startsWith('62') && digits.length >= 10) {
    return `0${digits.slice(2)}`
  }
  return digits
}

export function isValidIndonesianPhone(raw: string): boolean {
  const normalized = normalizeIndonesianPhone(raw.trim())
  return /^08\d{7,11}$/.test(normalized)
}

export function validateBookingForm(
  values: BookingFormValues,
  lang: Lang = 'id',
): BookingFormErrors {
  const msg = VALIDATION_MESSAGES[lang]
  const errors: BookingFormErrors = {}

  const name = values.fullName.trim()
  if (!name) {
    errors.fullName = msg.nameRequired
  } else if (name.length < 2) {
    errors.fullName = msg.nameTooShort
  } else if (name.length > 80) {
    errors.fullName = msg.nameTooLong
  }

  const phone = values.phone.trim()
  if (!phone) {
    errors.phone = msg.phoneRequired
  } else if (!isValidIndonesianPhone(phone)) {
    errors.phone = msg.phoneInvalid
  }

  const email = values.email.trim()
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = msg.emailInvalid
  }

  if (!isValidProgramOptionId(values.programId)) {
    errors.programId = msg.programRequired
  }

  if (values.note.trim().length > 400) {
    errors.note = msg.noteTooLong
  }

  return errors
}

function getStudySlotLabel(studySlot: StudySlotId, lang: Lang): string {
  const options = getBookingStudySlotOptions(lang)
  return options.find((opt) => opt.value === studySlot)?.fullLabel ?? options[0].fullLabel
}

export function buildWhatsAppPreviewMessage(
  values: BookingFormValues,
  summary: ProgramSummary | null,
  lang: Lang = 'id',
): string {
  const countText = formatParticipantCount(values.participants, lang)
  const slotLabel = getStudySlotLabel(values.studySlot, lang)

  if (lang === 'en') {
    const intentText = INTENT_WA_PHRASE.en[values.intent]
    const programLine = summary?.programName ?? values.programId
    const costLine =
      summary && summary.quotedTotal !== null ? formatRupiah(summary.quotedTotal) : 'By Inquiry'
    const lines = [
      `Hello HASHTAG English Course Pare Admin (${OFFICIAL_PHONE_LOCAL}), I would like to ${intentText}.`,
      '',
      `Name: ${values.fullName.trim() || '-'}`,
      `WhatsApp: ${values.phone.trim() || '-'}`,
      `Program: ${programLine}`,
      `Participants: ${countText}`,
      `Estimated cost: ${costLine}`,
      `Study slot: ${slotLabel}`,
    ]
    if (values.note.trim()) {
      lines.push(`Notes: ${values.note.trim()}`)
    }
    return lines.join('\n')
  }

  const intentText = INTENT_WA_PHRASE.id[values.intent]
  const programLine = summary?.programName ?? values.programId
  const costLine =
    summary && summary.quotedTotal !== null ? formatRupiah(summary.quotedTotal) : 'Konsultasi Admin'
  const lines = [
    `Halo Admin HASHTAG English Course Pare (${OFFICIAL_PHONE_LOCAL}), saya ingin ${intentText}.`,
    '',
    `Nama: ${values.fullName.trim() || '-'}`,
    `No. WhatsApp: ${values.phone.trim() || '-'}`,
    `Program: ${programLine}`,
    `Jumlah peserta: ${countText}`,
    `Estimasi biaya: ${costLine}`,
    `Pilihan jam: ${slotLabel}`,
  ]
  if (values.note.trim()) {
    lines.push(`Catatan: ${values.note.trim()}`)
  }

  return lines.join('\n')
}

function createSubmissionId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5)
  return `HTG-${stamp}${rand}`
}

function persistSubmissionLocally(payload: BookingPayload): boolean {
  if (typeof window === 'undefined') {
    return true
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    const history = Array.isArray(parsed) ? (parsed as BookingPayload[]) : []
    const nextHistory = [payload, ...history].slice(0, 10)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory))
    return true
  } catch {
    return false
  }
}

export function useBookingForm({
  lang = 'id',
  initialProgramId,
  initialParticipants = 1,
  resolveProgramSummary,
}: UseBookingFormOptions) {
  const [values, setValues] = useState<BookingFormValues>({
    fullName: '',
    phone: '',
    email: '',
    intent: 'general-package',
    programId: initialProgramId,
    participants: clampParticipants(initialParticipants),
    studySlot: 'flexible',
    note: '',
  })

  const [touched, setTouched] = useState<Partial<Record<BookingFieldName, boolean>>>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [status, setStatus] = useState<BookingStatus>('idle')
  const [hasStorageError, setHasStorageError] = useState(false)
  const [submittedPayload, setSubmittedPayload] = useState<BookingPayload | null>(null)

  const allErrors = useMemo(() => validateBookingForm(values, lang), [lang, values])

  const visibleErrors = useMemo<BookingFormErrors>(() => {
    const next: BookingFormErrors = {}
    for (const key of Object.keys(allErrors) as BookingFieldName[]) {
      if (submitAttempted || touched[key]) {
        next[key] = allErrors[key]
      }
    }
    return next
  }, [allErrors, submitAttempted, touched])

  const setField = useCallback(
    <K extends BookingFieldName>(field: K, value: BookingFormValues[K]) => {
      setValues((prev) => ({
        ...prev,
        [field]: field === 'participants' ? clampParticipants(Number(value)) : value,
      }))
      if (status === 'error') {
        setStatus('idle')
        setHasStorageError(false)
      }
    },
    [status],
  )

  const markTouched = useCallback((field: BookingFieldName) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }))
  }, [])

  const applyProgramSelection = useCallback(
    (selection: {
      programId: ProgramOptionId
      participants: number
      intent: EnrollmentIntent
      studySlot?: StudySlotId
    }) => {
      setValues((prev) => ({
        ...prev,
        programId: selection.programId,
        participants: clampParticipants(selection.participants),
        intent: selection.intent,
        studySlot: selection.studySlot ?? prev.studySlot,
      }))
      if (status === 'success') {
        setStatus('idle')
        setSubmittedPayload(null)
      }
    },
    [status],
  )

  const programSummary = useMemo(
    () => resolveProgramSummary(values.programId, values.participants),
    [resolveProgramSummary, values.participants, values.programId],
  )

  const whatsappPreviewText = useMemo(
    () => buildWhatsAppPreviewMessage(values, programSummary, lang),
    [lang, programSummary, values],
  )

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(whatsappPreviewText), [whatsappPreviewText])

  const submitError = hasStorageError ? VALIDATION_MESSAGES[lang].saveError : null

  const handleSubmit = useCallback(
    (event?: { preventDefault?: () => void }) => {
      event?.preventDefault?.()
      setSubmitAttempted(true)

      const validation = validateBookingForm(values, lang)
      if (Object.keys(validation).length > 0) {
        setStatus('error')
        setHasStorageError(false)
        return false
      }

      setStatus('submitting')
      setHasStorageError(false)

      const summary = resolveProgramSummary(values.programId, values.participants)

      const payload: BookingPayload = {
        id: createSubmissionId(),
        submittedAt: new Date().toISOString(),
        fullName: values.fullName.trim(),
        phone: normalizeIndonesianPhone(values.phone.trim()),
        email: values.email.trim() || null,
        intent: values.intent,
        programId: values.programId,
        participants: clampParticipants(values.participants),
        studySlot: values.studySlot,
        note: values.note.trim() || null,
        quotedTotal: summary?.quotedTotal ?? null,
      }

      const saved = persistSubmissionLocally(payload)
      if (!saved) {
        setStatus('error')
        setHasStorageError(true)
        return false
      }

      setSubmittedPayload(payload)
      setStatus('success')
      return true
    },
    [lang, resolveProgramSummary, values],
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setSubmittedPayload(null)
    setSubmitAttempted(false)
    setTouched({})
    setHasStorageError(false)
  }, [])

  return {
    values,
    errors: visibleErrors,
    status,
    submitError,
    submittedPayload,
    whatsappPreviewText,
    whatsappUrl,
    isSubmitting: status === 'submitting',
    isSuccess: status === 'success',
    setField,
    markTouched,
    applyProgramSelection,
    handleSubmit,
    reset,
  }
}
