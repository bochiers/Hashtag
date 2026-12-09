import type {
  DurationUnit,
  OtherProgramId,
  PackageId,
  PriceBreakdown,
  ProgramOptionId,
} from '@/types/course'

export const OFFICIAL_WHATSAPP_NUMBER = '+62 857-9024-0414'
export const OFFICIAL_WHATSAPP_WA_ID = '6285790240414'
export const OFFICIAL_WHATSAPP_BASE_URL = `https://wa.me/${OFFICIAL_WHATSAPP_WA_ID}`

export const MIN_PARTICIPANTS = 1
export const MAX_PARTICIPANTS = 10

export interface PackageRateConfig {
  id: PackageId
  track: 'holiday' | 'monthly'
  unitCount: number
  unitType: DurationUnit
  officialPrice: number
  baselineSingleUnitPrice: number
}

/**
 * Harga resmi dari brosur HASHTAG (per 1 peserta, sudah termasuk Modul, Kaos, Camp).
 */
export const OFFICIAL_PACKAGE_RATES: Record<PackageId, PackageRateConfig> = {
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
    track: 'monthly',
    unitCount: 1,
    unitType: 'month',
    officialPrice: 1_050_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-2m': {
    id: 'monthly-2m',
    track: 'monthly',
    unitCount: 2,
    unitType: 'month',
    officialPrice: 1_900_000,
    baselineSingleUnitPrice: 1_050_000,
  },
  'monthly-3m': {
    id: 'monthly-3m',
    track: 'monthly',
    unitCount: 3,
    unitType: 'month',
    officialPrice: 2_600_000,
    baselineSingleUnitPrice: 1_050_000,
  },
}

const PACKAGE_ID_SET = new Set<string>(Object.keys(OFFICIAL_PACKAGE_RATES))

const OTHER_PROGRAM_ID_SET = new Set<OtherProgramId>([
  'speaking-for-job',
  'english-for-kid',
  'private-class',
  'micro-teaching',
])

export function isOfficialPackageId(id: string): id is PackageId {
  return PACKAGE_ID_SET.has(id)
}

export function isOtherProgramId(id: string): id is OtherProgramId {
  return OTHER_PROGRAM_ID_SET.has(id as OtherProgramId)
}

export function isValidProgramOptionId(id: string): id is ProgramOptionId {
  return isOfficialPackageId(id) || isOtherProgramId(id)
}

export function clampParticipants(value: number): number {
  if (!Number.isFinite(value)) {
    return MIN_PARTICIPANTS
  }
  const rounded = Math.round(value)
  return Math.max(MIN_PARTICIPANTS, Math.min(MAX_PARTICIPANTS, rounded))
}

/**
 * Menghitung total biaya, penghematan dibanding paket 1 unit, serta rata-rata per minggu/bulan.
 */
export function calculatePackageBreakdown(
  packageId: PackageId,
  participants = 1,
): PriceBreakdown {
  const rate = OFFICIAL_PACKAGE_RATES[packageId]
  const safeParticipants = clampParticipants(participants)
  const unitPrice = rate.officialPrice
  const totalPrice = unitPrice * safeParticipants
  const baselineUnitTotal = rate.baselineSingleUnitPrice * rate.unitCount
  const savingsPerPerson = Math.max(0, baselineUnitTotal - unitPrice)
  const totalSavings = savingsPerPerson * safeParticipants
  const equivalentPerUnit = Math.round(unitPrice / rate.unitCount)

  return {
    packageId: rate.id,
    track: rate.track,
    participants: safeParticipants,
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
 * Nominal Rupiah tetap menggunakan pemisah ribuan titik (`id-ID`) di ID dan EN
 * agar persis sama dengan nominal resmi brosur dan penawaran admin WhatsApp.
 */
export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
  return `Rp ${formatted}`
}

export function buildWhatsAppUrl(message: string): string {
  return `${OFFICIAL_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}
