import type {
  DurationUnit,
  GeneralClassProgramId,
  InquiryPackageId,
  PricedPackageId,
  PriceBreakdown,
  ProgramOptionId,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

export const OFFICIAL_PHONE_DISPLAY = '0857-9024-0414'
export const OFFICIAL_WHATSAPP_BASE_URL = 'https://wa.me/6285790240414'
export const OFFICIAL_ADDRESS =
  'Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur'
export const OFFICIAL_FACEBOOK = 'Hashtag English Course Pare'
export const OFFICIAL_INSTAGRAM = '@Hashtag_Englishcourse'

export const MIN_PARTICIPANTS = 1
export const MAX_PARTICIPANTS = 10

export interface OfficialPackageRateMeta {
  track: 'holiday' | 'general-package'
  unitCount: number
  unitType: DurationUnit
  officialPrice: number
  baselineSingleUnitPrice: number
}

export const OFFICIAL_PACKAGE_RATES: Record<PricedPackageId, OfficialPackageRateMeta> = {
  'holiday-1w': {
    track: 'holiday',
    unitCount: 1,
    unitType: 'week',
    officialPrice: 400_000,
    baselineSingleUnitPrice: 400_000,
  },
  'holiday-2w': {
    track: 'holiday',
    unitCount: 2,
    unitType: 'week',
    officialPrice: 750_000,
    baselineSingleUnitPrice: 400_000,
  },
  'monthly-1m': {
    track: 'general-package',
    unitCount: 1,
    unitType: 'month',
    officialPrice: 1_050_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-2m': {
    track: 'general-package',
    unitCount: 2,
    unitType: 'month',
    officialPrice: 1_900_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-3m': {
    track: 'general-package',
    unitCount: 3,
    unitType: 'month',
    officialPrice: 2_600_000,
    baselineSingleUnitPrice: 1_050_000,
  },
}

export const INQUIRY_PACKAGE_IDS: ReadonlySet<InquiryPackageId> = new Set([
  'holiday-3w',
  'speaking-class',
  'speaking-for-job-umum',
])

export const GENERAL_CLASS_PROGRAM_IDS: ReadonlySet<GeneralClassProgramId> = new Set([
  'gc-speaking',
  'gc-speaking-for-job',
  'gc-vocabulary',
  'gc-pronunciation',
  'gc-grammar-finger',
  'gc-grammar-speaking',
  'gc-private',
])

export function isPricedPackageId(id: ProgramOptionId): id is PricedPackageId {
  return Object.prototype.hasOwnProperty.call(OFFICIAL_PACKAGE_RATES, id)
}

export function isInquiryPackageId(id: ProgramOptionId): id is InquiryPackageId {
  return INQUIRY_PACKAGE_IDS.has(id as InquiryPackageId)
}

export function isGeneralClassProgramId(id: ProgramOptionId): id is GeneralClassProgramId {
  return GENERAL_CLASS_PROGRAM_IDS.has(id as GeneralClassProgramId)
}

export function clampParticipants(value: number): number {
  if (!Number.isFinite(value)) return MIN_PARTICIPANTS
  const rounded = Math.round(value)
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
    packageId,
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

export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
  return `Rp ${formatted}`
}

export function buildWhatsAppUrl(message: string): string {
  return `${OFFICIAL_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}
