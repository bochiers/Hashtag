/**
 * Domain types untuk program resmi HASHTAG English Course Pare (Master Program Sync V3).
 * Murni tipe: tidak ada runtime code (aman untuk `erasableSyntaxOnly`).
 */

export type ProgramTrack = 'holiday' | 'general-package' | 'general-class'

export type PricedPackageId =
  | 'holiday-1w'
  | 'holiday-2w'
  | 'monthly-1m'
  | 'monthly-2m'
  | 'monthly-3m'

export type InquiryPackageId =
  | 'holiday-3w'
  | 'speaking-class'
  | 'speaking-for-job-umum'

export type GeneralClassProgramId =
  | 'gc-speaking'
  | 'gc-speaking-for-job'
  | 'gc-vocabulary'
  | 'gc-pronunciation'
  | 'gc-grammar-finger'
  | 'gc-grammar-speaking'
  | 'gc-private'

export type ProgramOptionId =
  | PricedPackageId
  | InquiryPackageId
  | GeneralClassProgramId

export type DurationUnit = 'week' | 'month'

export type StudySlotId =
  | 'flexible'
  | '07:30-09:00'
  | '09:30-11:00'
  | '13:30-15:00'
  | '15:00-16:30'
  | '18:30-20:00'

export type EnrollmentIntent = 'holiday' | 'general-package' | 'general-class'

export interface PricedPackage {
  id: PricedPackageId
  track: 'holiday' | 'general-package'
  kind: 'priced'
  name: string
  durationLabel: string
  durationShortLabel: string
  unitCount: number
  unitType: DurationUnit
  officialPrice: number
  baselineSingleUnitPrice: number
  includedItems: string[]
  tagline: string
  description: string
}

export interface InquiryPackage {
  id: InquiryPackageId
  track: 'holiday' | 'general-package'
  kind: 'inquiry'
  name: string
  shortLabel: string
  priceLabel: string
  tagline: string
  description: string
}

export interface GeneralClassProgram {
  id: GeneralClassProgramId
  track: 'general-class'
  name: string
  priceLabel: string
  description: string
  fullSpan?: boolean
}

export interface StudySlotOption {
  value: StudySlotId
  timeLabel: string
  periodLabel: string
  fullLabel: string
  isKidsSpecial?: boolean
}

export interface CoreTopicItem {
  number: string
  name: string
  description: string
}

export interface PriceBreakdown {
  packageId: PricedPackageId
  track: 'holiday' | 'general-package'
  participants: number
  unitPrice: number
  totalPrice: number
  baselineUnitTotal: number
  savingsPerPerson: number
  totalSavings: number
  equivalentPerUnit: number
  unitType: DurationUnit
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface BookingFormValues {
  fullName: string
  phone: string
  email: string
  intent: EnrollmentIntent
  programId: ProgramOptionId
  participants: number
  studySlot: StudySlotId
  note: string
}

export type BookingFieldName = keyof BookingFormValues

export type BookingFormErrors = Partial<Record<BookingFieldName, string>>

export type BookingStatus = 'idle' | 'submitting' | 'success' | 'error'

export interface BookingPayload {
  id: string
  submittedAt: string
  fullName: string
  phone: string
  email: string | null
  intent: EnrollmentIntent
  programId: ProgramOptionId
  participants: number
  studySlot: StudySlotId
  note: string | null
  quotedTotal: number | null
}
