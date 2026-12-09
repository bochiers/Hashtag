/**
 * Domain types untuk program resmi HASHTAG (Brochure Sync V2).
 * Murni tipe: tidak ada runtime code (aman untuk `erasableSyntaxOnly`).
 */

export type ProgramTrack = 'holiday' | 'monthly' | 'other'

export type PackageId =
  | 'holiday-1w'
  | 'holiday-2w'
  | 'monthly-1m'
  | 'monthly-2m'
  | 'monthly-3m'

export type OtherProgramId =
  | 'speaking-for-job'
  | 'english-for-kid'
  | 'private-class'
  | 'micro-teaching'

export type ProgramOptionId = PackageId | OtherProgramId

export type DurationUnit = 'week' | 'month'

export type EnrollmentIntent = 'holiday-monthly' | 'other-program' | 'schedule-location'

export type StudyTimePreference = 'flexible' | 'morning' | 'afternoon' | 'evening' | 'weekend'

export interface OfficialPackage {
  id: PackageId
  track: 'holiday' | 'monthly'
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

export interface OtherProgram {
  id: OtherProgramId
  track: 'other'
  name: string
  tagline: string
  description: string
  priceLabel: string
  highlights: string[]
}

export interface CoreMaterial {
  number: string
  name: string
  description: string
}

export interface StudyTimeOption {
  value: StudyTimePreference
  label: string
}

export interface PriceBreakdown {
  packageId: PackageId
  track: 'holiday' | 'monthly'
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
  studyTime: StudyTimePreference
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
  studyTime: StudyTimePreference
  note: string | null
  quotedTotal: number | null
}
