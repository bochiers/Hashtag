import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  DEFAULT_PRICING_CONFIG,
  calculatePrice,
  calculateTotalSessions,
  clampPricingParams,
  formatDiscountPercent,
  formatRupiah,
  formatSlotTimeRange,
  getClassFormatMeta,
  getDurationMeta,
  getSessionsPerWeekMeta,
} from '../src/lib/pricing.ts'

describe('pricing calculation engine (sinkron product-spec V1)', () => {
  it('menghitung total sesi sesuai durasi dan frekuensi mingguan', () => {
    assert.equal(calculateTotalSessions({ durationMonths: 1, sessionsPerWeek: 2 }), 8)
    assert.equal(calculateTotalSessions({ durationMonths: 3, sessionsPerWeek: 3 }), 36)
    assert.equal(calculateTotalSessions({ durationMonths: 6, sessionsPerWeek: 2 }), 48)
  })

  it('menghitung Daily Conversation Small Group 1 bulan 2x/minggu', () => {
    const result = calculatePrice(95_000, {
      classFormat: 'group',
      durationMonths: 1,
      sessionsPerWeek: 2,
    })

    assert.equal(result.totalSessions, 8)
    assert.equal(result.pricePerSession, 95_000)
    assert.equal(result.subtotal, 760_000)
    assert.equal(result.discountRate, 0)
    assert.equal(result.discountAmount, 0)
    assert.equal(result.total, 760_000)
    assert.equal(result.monthlyEquivalent, 760_000)
  })

  it('menghitung General English Foundation Small Group 3 bulan 2x/minggu (diskon 10%)', () => {
    const result = calculatePrice(100_000, {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 2,
    })

    assert.equal(result.totalSessions, 24)
    assert.equal(result.subtotal, 2_400_000)
    assert.equal(result.discountRate, 0.1)
    assert.equal(result.discountAmount, 240_000)
    assert.equal(result.total, 2_160_000)
    assert.equal(result.monthlyEquivalent, 720_000)
    assert.equal(result.effectivePricePerSession, 90_000)
  })

  it('menghitung Career & Business Semi-Private (1.5x) 3 bulan 2x/minggu (diskon 10%)', () => {
    const result = calculatePrice(120_000, {
      classFormat: 'semi-private',
      durationMonths: 3,
      sessionsPerWeek: 2,
    })

    assert.equal(result.formatMultiplier, DEFAULT_PRICING_CONFIG.formatMultiplier['semi-private'])
    assert.equal(result.pricePerSession, 180_000)
    assert.equal(result.totalSessions, 24)
    assert.equal(result.subtotal, 4_320_000)
    assert.equal(result.discountAmount, 432_000)
    assert.equal(result.total, 3_888_000)
    assert.equal(result.monthlyEquivalent, 1_296_000)
    assert.equal(result.effectivePricePerSession, 162_000)
  })

  it('menghitung IELTS & TOEFL Prep Small Group 3 bulan 3x/minggu (diskon 10%)', () => {
    const result = calculatePrice(135_000, {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 3,
    })

    assert.equal(result.totalSessions, 36)
    assert.equal(result.subtotal, 4_860_000)
    assert.equal(result.discountAmount, 486_000)
    assert.equal(result.total, 4_374_000)
    assert.equal(result.monthlyEquivalent, 1_458_000)
    assert.equal(result.effectivePricePerSession, 121_500)
  })

  it('menghitung Custom Private Intensive (2.2x) 1 bulan 3x/minggu tanpa diskon', () => {
    const result = calculatePrice(125_000, {
      classFormat: 'private',
      durationMonths: 1,
      sessionsPerWeek: 3,
    })

    assert.equal(result.formatMultiplier, DEFAULT_PRICING_CONFIG.formatMultiplier.private)
    assert.equal(result.pricePerSession, 275_000)
    assert.equal(result.totalSessions, 12)
    assert.equal(result.total, 3_300_000)
  })

  it('menerapkan diskon 15% untuk paket 6 bulan', () => {
    const result = calculatePrice(100_000, {
      classFormat: 'group',
      durationMonths: 6,
      sessionsPerWeek: 2,
    })

    assert.equal(result.totalSessions, 48)
    assert.equal(result.subtotal, 4_800_000)
    assert.equal(result.discountRate, 0.15)
    assert.equal(result.discountAmount, 720_000)
    assert.equal(result.total, 4_080_000)
  })

  it('memformat Rupiah dan persentase diskon dengan rapi', () => {
    assert.equal(formatRupiah(1_250_000), 'Rp 1.250.000')
    assert.equal(formatRupiah(1_500_000, { compact: true }), 'Rp1,5 jt')
    assert.equal(formatRupiah(95_000, { compact: true }), 'Rp95 rb')
    assert.equal(formatDiscountPercent(0.15), '15%')
  })

  it('menjaga parameter tetap valid saat constraint paket berubah (custom-intensive private-only)', () => {
    const clamped = clampPricingParams(
      { classFormat: 'group', durationMonths: 1, sessionsPerWeek: 3 },
      {
        allowedFormats: ['private'],
        allowedDurations: [1, 3, 6],
        allowedSessionsPerWeek: [2, 3],
      },
    )

    assert.deepEqual(clamped, {
      classFormat: 'private',
      durationMonths: 1,
      sessionsPerWeek: 3,
    })
  })

  it('menyediakan label bilingual ID/EN dan format jam per locale dengan nominal Rp tetap id-ID', () => {
    assert.equal(getClassFormatMeta('id').group.capacityLabel, 'Maks. 6 orang')
    assert.equal(getClassFormatMeta('en').group.capacityLabel, 'Max. 6 people')
    assert.equal(getDurationMeta('en')[3].note, 'Save 10%')
    assert.equal(getSessionsPerWeekMeta('en')[2].label, '2x / week')
    assert.equal(formatSlotTimeRange('09:00', '10:30', 'id'), '09.00 - 10.30')
    assert.equal(formatSlotTimeRange('09:00', '10:30', 'en'), '09:00 - 10:30')
    assert.equal(formatRupiah(2_160_000), 'Rp 2.160.000')
  })
})
