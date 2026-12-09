import type {
  ClassFormat,
  DurationMonths,
  PriceBreakdown,
  PricingConfig,
  PricingParams,
  SessionsPerWeek,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

/**
 * Konfigurasi baseline harga dinamis HASHTAG.
 * Sinkron dengan docs/product-spec.md Section 3:
 * - Small Group: 1.0x
 * - Semi-Private: 1.5x
 * - Private 1-on-1: 2.2x
 * - Diskon durasi: 1 bulan 0%, 3 bulan 10%, 6 bulan 15%
 * - Asumsi: 4 minggu efektif per bulan, pembulatan Rp 500
 */
export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  formatMultiplier: {
    group: 1.0,
    'semi-private': 1.5,
    private: 2.2,
  },
  durationDiscountRate: {
    1: 0,
    3: 0.1,
    6: 0.15,
  },
  weeksPerMonth: 4,
  roundingStep: 500,
}

export interface ClassFormatMeta {
  label: string
  capacityLabel: string
  summary: string
}

export interface DurationMeta {
  label: string
  shortLabel: string
  note: string
}

export interface SessionsPerWeekMeta {
  label: string
  shortLabel: string
  detail: string
}

const CLASS_FORMAT_META_BY_LANG: Record<Lang, Record<ClassFormat, ClassFormatMeta>> = {
  id: {
    group: {
      label: 'Small Group',
      capacityLabel: 'Maks. 6 orang',
      summary: 'Belajar bersama teman selevel dengan porsi latihan bicara seimbang.',
    },
    'semi-private': {
      label: 'Semi-Private',
      capacityLabel: '2-3 orang',
      summary: 'Cocok untuk mendaftar bersama rekan kerja, pasangan, atau sahabat.',
    },
    private: {
      label: 'Private 1-on-1',
      capacityLabel: '1 orang',
      summary: 'Satu pengajar khusus untuk satu peserta dengan jadwal lebih luwes.',
    },
  },
  en: {
    group: {
      label: 'Small Group',
      capacityLabel: 'Max. 6 people',
      summary: 'Learn with classmates at your level, with an even share of speaking practice.',
    },
    'semi-private': {
      label: 'Semi-Private',
      capacityLabel: '2-3 people',
      summary: 'A good fit if you sign up with a coworker, partner, or close friend.',
    },
    private: {
      label: 'Private 1-on-1',
      capacityLabel: '1 person',
      summary: 'One teacher dedicated to one student, with a more flexible schedule.',
    },
  },
}

const DURATION_META_BY_LANG: Record<Lang, Record<DurationMonths, DurationMeta>> = {
  id: {
    1: { label: '1 Bulan', shortLabel: '1 bln', note: 'Tanpa ikatan panjang' },
    3: { label: '3 Bulan', shortLabel: '3 bln', note: 'Hemat 10%' },
    6: { label: '6 Bulan', shortLabel: '6 bln', note: 'Hemat 15%' },
  },
  en: {
    1: { label: '1 Month', shortLabel: '1 mo', note: 'No long commitment' },
    3: { label: '3 Months', shortLabel: '3 mo', note: 'Save 10%' },
    6: { label: '6 Months', shortLabel: '6 mo', note: 'Save 15%' },
  },
}

const SESSIONS_PER_WEEK_META_BY_LANG: Record<Lang, Record<SessionsPerWeek, SessionsPerWeekMeta>> = {
  id: {
    2: {
      label: '2x / minggu',
      shortLabel: '2x/mgg',
      detail: '8 sesi per bulan (90 menit per sesi)',
    },
    3: {
      label: '3x / minggu',
      shortLabel: '3x/mgg',
      detail: '12 sesi per bulan (90 menit per sesi)',
    },
  },
  en: {
    2: {
      label: '2x / week',
      shortLabel: '2x/wk',
      detail: '8 sessions per month (90 minutes each)',
    },
    3: {
      label: '3x / week',
      shortLabel: '3x/wk',
      detail: '12 sessions per month (90 minutes each)',
    },
  },
}

export const CLASS_FORMAT_META = CLASS_FORMAT_META_BY_LANG.id
export const DURATION_META = DURATION_META_BY_LANG.id
export const SESSIONS_PER_WEEK_META = SESSIONS_PER_WEEK_META_BY_LANG.id

export function getClassFormatMeta(lang: Lang): Record<ClassFormat, ClassFormatMeta> {
  return CLASS_FORMAT_META_BY_LANG[lang]
}

export function getDurationMeta(lang: Lang): Record<DurationMonths, DurationMeta> {
  return DURATION_META_BY_LANG[lang]
}

export function getSessionsPerWeekMeta(lang: Lang): Record<SessionsPerWeek, SessionsPerWeekMeta> {
  return SESSIONS_PER_WEEK_META_BY_LANG[lang]
}

/**
 * Memformat jam slot HH:mm sesuai konvensi lokal:
 * - ID memakai titik (09.00)
 * - EN memakai titik dua (09:00)
 */
export function formatTimeByLang(hhmm: string, lang: Lang): string {
  return lang === 'id' ? hhmm.replace(':', '.') : hhmm.replace('.', ':')
}

export function formatSlotTimeRange(startTime: string, endTime: string, lang: Lang): string {
  return `${formatTimeByLang(startTime, lang)} - ${formatTimeByLang(endTime, lang)}`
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
 * Format angka Rupiah dengan Intl.NumberFormat('id-ID') di kedua bahasa
 * agar konsisten dengan kuotasi admin HASHTAG.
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
