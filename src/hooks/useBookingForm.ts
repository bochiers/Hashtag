import { useCallback, useMemo, useState } from 'react'

import { getBookingStudySlotOptions } from '@/data/courses'
import {
  buildWhatsAppUrl,
  clampParticipants,
  formatParticipantCount,
  formatRupiah,
} from '@/lib/pricing'
import type {
  BookingFormErrors,
  BookingFormValues,
  BookingPayload,
  EnrollmentIntent,
  ProgramOptionId,
  StudySlotId,
} from '@/types/course'
import { getSiteContent } from '@/data/siteContent'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.booking.submissions.v3'
const PHONE_REGEX = /^(?:\+?62|0)8[1-9][0-9]{6,11}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface UseBookingFormOptions {
  lang: Lang
  initialProgramId: ProgramOptionId
  initialParticipants: number
  resolveProgramSummary: (
    programId: ProgramOptionId,
    participants: number,
  ) => { programName: string; quotedTotal: number | null } | null
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '')
}

function validateValues(
  values: BookingFormValues,
  lang: Lang,
): BookingFormErrors {
  const { validation } = getSiteContent(lang).booking
  const errors: BookingFormErrors = {}
  const trimmedName = values.fullName.trim()

  if (!trimmedName) {
    errors.fullName = validation.nameRequired
  } else if (trimmedName.length < 2) {
    errors.fullName = validation.nameTooShort
  } else if (trimmedName.length > 80) {
    errors.fullName = validation.nameTooLong
  }

  const normalizedPhone = normalizePhone(values.phone)
  if (!normalizedPhone) {
    errors.phone = validation.phoneRequired
  } else if (!PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = validation.phoneInvalid
  }

  const trimmedEmail = values.email.trim()
  if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = validation.emailInvalid
  }

  if (!values.programId) {
    errors.programId = validation.programRequired
  }

  if (values.note.trim().length > 400) {
    errors.note = validation.noteTooLong
  }

  return errors
}

function saveSubmissionToStorage(payload: BookingPayload): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    const list = Array.isArray(parsed) ? parsed : []
    const updated = [payload, ...list].slice(0, 20)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    throw new Error('STORAGE_UNAVAILABLE')
  }
}

export function buildWhatsAppPreviewMessage(params: {
  lang: Lang
  intent: EnrollmentIntent
  fullName: string
  phone: string
  programName: string
  participants: number
  quotedTotal: number | null
  studySlotLabel: string
  note: string
}): string {
  const {
    lang,
    intent,
    fullName,
    phone,
    programName,
    participants,
    quotedTotal,
    studySlotLabel,
    note,
  } = params

  const participantText = formatParticipantCount(participants, lang)

  if (lang === 'en') {
    const intentPhrase =
      intent === 'holiday'
        ? 'register for a Holiday Program'
        : intent === 'general-package'
          ? 'register or inquire about a General Package Program'
          : 'register or inquire about General Class Pare (Non-Boarding)'
    const estimateText =
      quotedTotal !== null ? formatRupiah(quotedTotal) : 'By Inquiry'
    const cleanName = fullName.trim() || '(Your Name)'
    const cleanPhone = phone.trim() || '(WhatsApp Number)'
    const cleanNote = note.trim() || '-'

    return [
      `Hello HASHTAG English Course Pare Admin, I would like to ${intentPhrase}.`,
      '',
      `Name: ${cleanName}`,
      `WhatsApp: ${cleanPhone}`,
      `Program: ${programName}`,
      `Participants: ${participantText}`,
      `Estimated cost: ${estimateText}`,
      `Study slot: ${studySlotLabel}`,
      `Notes: ${cleanNote}`,
    ].join('\n')
  }

  const intentPhrase =
    intent === 'holiday'
      ? 'mendaftar Program Holiday'
      : intent === 'general-package'
        ? 'mendaftar / berkonsultasi mengenai Program Paket Umum'
        : 'mendaftar / berkonsultasi mengenai General Class Pare (Tanpa Kost)'
  const estimateText =
    quotedTotal !== null ? formatRupiah(quotedTotal) : 'Konsultasi Admin'
  const cleanName = fullName.trim() || '(Nama Anda)'
  const cleanPhone = phone.trim() || '(Nomor WhatsApp)'
  const cleanNote = note.trim() || '-'

  return [
    `Halo Admin HASHTAG English Course Pare, saya ingin ${intentPhrase}.`,
    '',
    `Nama: ${cleanName}`,
    `No. WhatsApp: ${cleanPhone}`,
    `Program: ${programName}`,
    `Jumlah peserta: ${participantText}`,
    `Estimasi biaya: ${estimateText}`,
    `Pilihan jam: ${studySlotLabel}`,
    `Catatan: ${cleanNote}`,
  ].join('\n')
}

export function useBookingForm({
  lang,
  initialProgramId,
  initialParticipants,
  resolveProgramSummary,
}: UseBookingFormOptions) {
  const [values, setValues] = useState<BookingFormValues>(() => ({
    fullName: '',
    phone: '',
    email: '',
    intent: 'general-package',
    programId: initialProgramId,
    participants: clampParticipants(initialParticipants),
    studySlot: 'flexible',
    note: '',
  }))

  const [touched, setTouched] = useState<
    Partial<Record<keyof BookingFormValues, boolean>>
  >({})
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedPayload, setSubmittedPayload] = useState<BookingPayload | null>(
    null,
  )

  const allErrors = useMemo(() => validateValues(values, lang), [values, lang])

  const visibleErrors = useMemo(() => {
    if (hasSubmittedOnce) return allErrors
    const filtered: BookingFormErrors = {}
    for (const key of Object.keys(allErrors) as Array<keyof BookingFormErrors>) {
      if (touched[key]) {
        filtered[key] = allErrors[key]
      }
    }
    return filtered
  }, [allErrors, hasSubmittedOnce, touched])

  const setField = useCallback(
    <K extends keyof BookingFormValues>(field: K, value: BookingFormValues[K]) => {
      setValues((prev) => ({
        ...prev,
        [field]:
          field === 'participants'
            ? (clampParticipants(value as number) as BookingFormValues[K])
            : value,
      }))
      setSubmitError(null)
    },
    [],
  )

  const markTouched = useCallback((field: keyof BookingFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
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
      setSubmittedPayload(null)
      setSubmitError(null)
    },
    [],
  )

  const studySlotLabel = useMemo(() => {
    const slots = getBookingStudySlotOptions(lang)
    return (
      slots.find((slot) => slot.value === values.studySlot)?.fullLabel ??
      slots[0].fullLabel
    )
  }, [lang, values.studySlot])

  const activeSummary = useMemo(
    () => resolveProgramSummary(values.programId, values.participants),
    [resolveProgramSummary, values.participants, values.programId],
  )

  const whatsappPreviewText = useMemo(() => {
    const programName = activeSummary?.programName ?? values.programId
    const quotedTotal = activeSummary?.quotedTotal ?? null
    return buildWhatsAppPreviewMessage({
      lang,
      intent: values.intent,
      fullName: values.fullName,
      phone: values.phone,
      programName,
      participants: values.participants,
      quotedTotal,
      studySlotLabel,
      note: values.note,
    })
  }, [
    activeSummary,
    lang,
    studySlotLabel,
    values.fullName,
    values.intent,
    values.note,
    values.participants,
    values.phone,
    values.programId,
  ])

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappPreviewText),
    [whatsappPreviewText],
  )

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setHasSubmittedOnce(true)
      setSubmitError(null)

      const currentErrors = validateValues(values, lang)
      if (Object.keys(currentErrors).length > 0) {
        return
      }

      setIsSubmitting(true)
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 180)
      })

      try {
        const payload: BookingPayload = {
          id: `HTG-${Date.now().toString(36).toUpperCase()}`,
          submittedAt: new Date().toISOString(),
          fullName: values.fullName.trim(),
          phone: normalizePhone(values.phone),
          email: values.email.trim() || null,
          intent: values.intent,
          programId: values.programId,
          participants: clampParticipants(values.participants),
          studySlot: values.studySlot,
          note: values.note.trim() || null,
          quotedTotal: activeSummary?.quotedTotal ?? null,
        }

        saveSubmissionToStorage(payload)
        setSubmittedPayload(payload)
      } catch {
        setSubmitError(getSiteContent(lang).booking.validation.storageFailed)
      } finally {
        setIsSubmitting(false)
      }
    },
    [activeSummary, lang, values],
  )

  const reset = useCallback(() => {
    setSubmittedPayload(null)
    setHasSubmittedOnce(false)
    setTouched({})
    setSubmitError(null)
  }, [])

  return {
    values,
    errors: visibleErrors,
    isSubmitting,
    submitError,
    submittedPayload,
    isSuccess: submittedPayload !== null,
    whatsappPreviewText,
    whatsappUrl,
    setField,
    markTouched,
    applyProgramSelection,
    handleSubmit,
    reset,
  }
}
