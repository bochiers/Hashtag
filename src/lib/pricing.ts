import type {
  ClassFormat,
  DurationMonths,
  PriceBreakdown,
  PricingConfig,
  PricingParams,
  SessionsPerWeek,
} from '@/types/course'

/**
 * Konfigurasi baseline harga dinamis HASHTAG.
 * Semua pengali, diskon, dan pembulatan terpusat di sini agar mudah diubah.
 */
export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  formatMultiplier: {
    group: 1,
    'semi-private': 1.55,
    private: 2.35,
  },
  durationDiscountRate: {
    1: 0,
    3: 0.1,
    6: 0.18,
  },
  weeksPerMonth: 4,
  roundingStep: 1000,
}

export const CLASS_FORMAT_META: Record<
  ClassFormat,
  { label: string; capacityLabel: string; summary: string }
> = {
  group: {
    label: 'Regular Group',
    capacityLabel: 'Maks. 6 peserta',
    summary: 'Belajar dalam kelompok kecil di kelas dengan interaksi dua arah.',
  },
  'semi-private': {
    label: 'Semi-Private',
    capacityLabel: '2-3 peserta',
    summary: 'Ritme lebih personal bersama teman belajar atau rekan kerja.',
  },
  private: {
    label: 'Private 1-on-1',
    capacityLabel: '1 peserta',
    summary: 'Fokus penuh dari pengajar dengan jadwal dan target khusus.',
  },
}

export const DURATION_META: Record<DurationMonths, { label: string; shortLabel: string }> = {
  1: { label: '1 Bulan', shortLabel: '1 bln' },
  3: { label: '3 Bulan', shortLabel: '3 bln' },
  6: { label: '6 Bulan', shortLabel: '6 bln' },
}

export const SESSIONS_PER_WEEK_META: Record<SessionsPerWeek, { label: string; shortLabel: string }> = {
  2: { label: '2x seminggu', shortLabel: '2x/mgg' },
  3: { label: '3x seminggu', shortLabel: '3x/mgg' },
}

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const compactRupiahFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 1,
})

/**
 * Format angka Rupiah dengan Intl.NumberFormat('id-ID').
 * Menghilangkan spasi tak putus agar konsisten di semua browser/terminal.
 */
export function formatRupiah(amount: number, options?: { compact?: boolean }): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0

  if (options?.compact) {
    if (safeAmount >= 1_000_000) {
      return `Rp${compactRupiahFormatter.format(safeAmount / 1_000_000)} jt`
    }
    if (safeAmount >= 1_000) {
      return `Rp${compactRupiahFormatter.format(safeAmount / 1_000)} rb`
    }
  }

  return rupiahFormatter.format(safeAmount).replace(/\u00a0/g, ' ')
}

export function formatDiscountPercent(rate: number): string {
  if (!Number.isFinite(rate) || rate <= 0) return '0%'
  return `${Math.round(rate * 100)}%`
}

export function roundToStep(amount: number, step: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0
  if (!Number.isFinite(step) || step <= 1) return Math.round(amount)
  return Math.round(amount / step) * step
}

export function calculateTotalSessions(
  params: Pick<PricingParams, 'durationMonths' | 'sessionsPerWeek'>,
  weeksPerMonth: number = DEFAULT_PRICING_CONFIG.weeksPerMonth,
): number {
  const safeMonths = Math.max(1, params.durationMonths)
  const safeWeekly = Math.max(1, params.sessionsPerWeek)
  const safeWeeks = Math.max(1, weeksPerMonth)
  return safeMonths * safeWeekly * safeWeeks
}

/**
 * Pure calculation engine untuk harga kursus offline HASHTAG.
 * Urutan hitung:
 * 1. pricePerSession = roundToStep(basePricePerSession * formatMultiplier, roundingStep)
 * 2. subtotal = pricePerSession * totalSessions
 * 3. discountAmount = roundToStep(subtotal * discountRate, roundingStep)
 * 4. total = Math.max(0, subtotal - discountAmount)
 */
export function calculatePrice(
  basePricePerSession: number,
  params: PricingParams,
  config: PricingConfig = DEFAULT_PRICING_CONFIG,
): PriceBreakdown {
  const safeBase = Number.isFinite(basePricePerSession) ? Math.max(0, basePricePerSession) : 0
  const formatMultiplier = config.formatMultiplier[params.classFormat] ?? 1
  const discountRate = config.durationDiscountRate[params.durationMonths] ?? 0
  const totalSessions = calculateTotalSessions(params, config.weeksPerMonth)

  const pricePerSession = roundToStep(safeBase * formatMultiplier, config.roundingStep)
  const subtotal = pricePerSession * totalSessions
  const discountAmount = roundToStep(subtotal * discountRate, config.roundingStep)
  const total = Math.max(0, subtotal - discountAmount)
  const effectivePricePerSession =
    totalSessions > 0 ? Math.round(total / totalSessions) : pricePerSession
  const monthlyEquivalent =
    params.durationMonths > 0 ? Math.round(total / params.durationMonths) : total

  return {
    params,
    totalSessions,
    basePricePerSession: safeBase,
    formatMultiplier,
    pricePerSession,
    subtotal,
    discountRate,
    discountAmount,
    total,
    effectivePricePerSession,
    monthlyEquivalent,
  }
}

/**
 * Menjaga parameter tetap valid saat user berpindah antar paket
 * yang memiliki batasan format/durasi/intensitas berbeda.
 */
export function clampPricingParams(
  current: PricingParams,
  constraints: {
    allowedFormats: readonly ClassFormat[]
    allowedDurations: readonly DurationMonths[]
    allowedSessionsPerWeek: readonly SessionsPerWeek[]
  },
): PricingParams {
  const classFormat = constraints.allowedFormats.includes(current.classFormat)
    ? current.classFormat
    : (constraints.allowedFormats[0] ?? 'group')

  const durationMonths = constraints.allowedDurations.includes(current.durationMonths)
    ? current.durationMonths
    : (constraints.allowedDurations[0] ?? 1)

  const sessionsPerWeek = constraints.allowedSessionsPerWeek.includes(current.sessionsPerWeek)
    ? current.sessionsPerWeek
    : (constraints.allowedSessionsPerWeek[0] ?? 2)

  return {
    classFormat,
    durationMonths,
    sessionsPerWeek,
  }
}
