import type {
  DurationUnit,
  GeneralClassProgramId,
  InquiryPackageId,
  PricedPackageId,
  PriceBreakdown,
  ProgramOptionId,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

export const OFFICIAL_PHONE_LOCAL = '085790240414'
export const OFFICIAL_WHATSAPP_NUMBER = '+62 857-9024-0414'
export const OFFICIAL_WHATSAPP_BASE_URL = 'https://wa.me/6285790240414'
export const OFFICIAL_ADDRESS =
  'Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur'
export const OFFICIAL_FACEBOOK = 'Hashtag English Course Pare'
export const OFFICIAL_INSTAGRAM = '@Hashtag_Englishcourse'

export const MIN_PARTICIPANTS = 1
export const MAX_PARTICIPANTS = 10

export interface OfficialPackageRate {
  id: PricedPackageId
  track: 'holiday' | 'general-package'
  unitCount: number
  unitType: DurationUnit
  officialPrice: number
  baselineSingleUnitPrice: number
}

export const OFFICIAL_PACKAGE_RATES: Record<PricedPackageId, OfficialPackageRate> = {
  'holiday-1w': {
    id: 'holiday-1w',
    track: 'holiday',
    unitCount: 1,
    unitType: 'week',
    officialPrice: 400_000,
    baselineSingleUnitPrice: 400_000,
  },
  'holiday-2w': {
    id: 'holiday-2w',
    track: 'holiday',
    unitCount: 2,
    unitType: 'week',
    officialPrice: 750_000,
    baselineSingleUnitPrice: 400_000,
  },
  'monthly-1m': {
    id: 'monthly-1m',
    track: 'general-package',
    unitCount: 1,
    unitType: 'month',
    officialPrice: 1_050_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-2m': {
    id: 'monthly-2m',
    track: 'general-package',
    unitCount: 2,
    unitType: 'month',
    officialPrice: 1_900_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-3m': {
    id: 'monthly-3m',
    track: 'general-package',
    unitCount: 3,
    unitType: 'month',
    officialPrice: 2_600_000,
    baselineSingleUnitPrice: 1_050_000,
  },
}

const INQUIRY_PACKAGE_IDS: ReadonlySet<InquiryPackageId> = new Set([
  'holiday-3w',
  'speaking-class',
  'speaking-for-job-umum',
])

const GENERAL_CLASS_PROGRAM_IDS: ReadonlySet<GeneralClassProgramId> = new Set([
  'gc-speaking',
  'gc-speaking-for-job',
  'gc-vocabulary',
  'gc-pronunciation',
  'gc-grammar-finger',
  'gc-grammar-speaking',
  'gc-private',
])

export function isPricedPackageId(value: string): value is PricedPackageId {
  return Object.prototype.hasOwnProperty.call(OFFICIAL_PACKAGE_RATES, value)
}

export function isInquiryPackageId(value: string): value is InquiryPackageId {
  return INQUIRY_PACKAGE_IDS.has(value as InquiryPackageId)
}

export function isGeneralClassProgramId(value: string): value is GeneralClassProgramId {
  return GENERAL_CLASS_PROGRAM_IDS.has(value as GeneralClassProgramId)
}

export function isValidProgramOptionId(value: string): value is ProgramOptionId {
  return (
    isPricedPackageId(value) ||
    isInquiryPackageId(value) ||
    isGeneralClassProgramId(value)
  )
}

export function clampParticipants(raw: number): number {
  if (!Number.isFinite(raw)) {
    return MIN_PARTICIPANTS
  }
  const rounded = Math.round(raw)
  return Math.min(MAX_PARTICIPANTS, Math.max(MIN_PARTICIPANTS, rounded))
}

export function formatParticipantCount(count: number, lang: Lang): string {
  const safeCount = clampParticipants(count)
  if (lang === 'en') {
    return `${safeCount} ${safeCount === 1 ? 'person' : 'people'}`
  }
  return `${safeCount} orang`
}

export function calculatePackageBreakdown(
  packageId: PricedPackageId,
  participants = 1,
): PriceBreakdown {
  const rate = OFFICIAL_PACKAGE_RATES[packageId]
  const count = clampParticipants(participants)

  const unitPrice = rate.officialPrice
  const totalPrice = unitPrice * count
  const baselineUnitTotal = rate.baselineSingleUnitPrice * rate.unitCount
  const savingsPerPerson = Math.max(0, baselineUnitTotal - unitPrice)
  const totalSavings = savingsPerPerson * count
  const equivalentPerUnit = Math.round(unitPrice / rate.unitCount)

  return {
    packageId: rate.id,
    track: rate.track,
    participants: count,
    unitPrice,
    totalPrice,
    baselineUnitTotal,
    savingsPerPerson,
    totalSavings,
    equivalentPerUnit,
    unitType: rate.unitType,
  }
}

/**
 * Format Rupiah Indonesia (`Rp 400.000`) agar konsisten pada tampilan ID maupun EN.
 */
export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount)
  return `Rp ${new Intl.NumberFormat('id-ID').format(rounded)}`
}

export function buildWhatsAppUrl(message: string): string {
  return `${OFFICIAL_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}
