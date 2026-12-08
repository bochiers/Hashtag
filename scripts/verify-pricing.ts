import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  DEFAULT_PRICING_CONFIG,
  calculatePrice,
  calculateTotalSessions,
  clampPricingParams,
  formatDiscountPercent,
  formatRupiah,
} from '../src/lib/pricing.ts'

describe('pricing calculation engine', () => {
  it('menghitung total sesi sesuai durasi dan frekuensi mingguan', () => {
    assert.equal(calculateTotalSessions({ durationMonths: 1, sessionsPerWeek: 2 }), 8)
    assert.equal(calculateTotalSessions({ durationMonths: 3, sessionsPerWeek: 3 }), 36)
    assert.equal(calculateTotalSessions({ durationMonths: 6, sessionsPerWeek: 2 }), 48)
  })

  it('menghitung harga paket 1 bulan group tanpa diskon', () => {
    const result = calculatePrice(90_000, {
      classFormat: 'group',
      durationMonths: 1,
      sessionsPerWeek: 2,
    })

    assert.equal(result.totalSessions, 8)
    assert.equal(result.pricePerSession, 90_000)
    assert.equal(result.subtotal, 720_000)
    assert.equal(result.discountRate, 0)
    assert.equal(result.discountAmount, 0)
    assert.equal(result.total, 720_000)
  })

  it('menerapkan pengali format semi-private/private dan diskon durasi 3/6 bulan', () => {
    const semiPrivate3m = calculatePrice(100_000, {
      classFormat: 'semi-private',
      durationMonths: 3,
      sessionsPerWeek: 2,
    })

    assert.equal(semiPrivate3m.pricePerSession, 155_000)
    assert.equal(semiPrivate3m.totalSessions, 24)
    assert.equal(semiPrivate3m.subtotal, 3_720_000)
    assert.equal(semiPrivate3m.discountRate, DEFAULT_PRICING_CONFIG.durationDiscountRate[3])
    assert.equal(semiPrivate3m.discountAmount, 372_000)
    assert.equal(semiPrivate3m.total, 3_348_000)

    const private6m = calculatePrice(100_000, {
      classFormat: 'private',
      durationMonths: 6,
      sessionsPerWeek: 3,
    })

    assert.equal(private6m.pricePerSession, 235_000)
    assert.equal(private6m.totalSessions, 72)
    assert.equal(private6m.subtotal, 16_920_000)
    assert.equal(private6m.discountAmount, 3_046_000)
    assert.equal(private6m.total, 13_874_000)
  })

  it('memformat Rupiah dan persentase diskon dengan rapi', () => {
    assert.equal(formatRupiah(1_250_000), 'Rp 1.250.000')
    assert.equal(formatRupiah(1_500_000, { compact: true }), 'Rp1,5 jt')
    assert.equal(formatRupiah(95_000, { compact: true }), 'Rp95 rb')
    assert.equal(formatDiscountPercent(0.18), '18%')
  })

  it('menjaga parameter tetap valid saat constraint paket berubah', () => {
    const clamped = clampPricingParams(
      { classFormat: 'group', durationMonths: 1, sessionsPerWeek: 3 },
      {
        allowedFormats: ['semi-private', 'private'],
        allowedDurations: [3, 6],
        allowedSessionsPerWeek: [2],
      },
    )

    assert.deepEqual(clamped, {
      classFormat: 'semi-private',
      durationMonths: 3,
      sessionsPerWeek: 2,
    })
  })
})
