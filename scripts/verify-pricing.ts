import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  OFFICIAL_WHATSAPP_BASE_URL,
  buildWhatsAppUrl,
  calculatePackageBreakdown,
  clampParticipants,
  formatRupiah,
  isOfficialPackageId,
  isOtherProgramId,
} from '../src/lib/pricing.ts'

describe('pricing calculation engine (sinkron brosur resmi HASHTAG)', () => {
  it('menghitung Holiday Program 1 Minggu dan 2 Minggu sesuai brosur resmi', () => {
    const h1 = calculatePackageBreakdown('holiday-1w', 1)
    assert.equal(h1.unitPrice, 400_000)
    assert.equal(h1.totalPrice, 400_000)
    assert.equal(h1.equivalentPerUnit, 400_000)
    assert.equal(h1.savingsPerPerson, 0)

    const h2 = calculatePackageBreakdown('holiday-2w', 1)
    assert.equal(h2.unitPrice, 750_000)
    assert.equal(h2.totalPrice, 750_000)
    assert.equal(h2.equivalentPerUnit, 375_000)
    assert.equal(h2.savingsPerPerson, 50_000)
  })

  it('menghitung Monthly Program 1, 2, dan 3 Bulan sesuai brosur resmi', () => {
    const m1 = calculatePackageBreakdown('monthly-1m', 1)
    assert.equal(m1.unitPrice, 1_050_000)
    assert.equal(m1.equivalentPerUnit, 1_050_000)
    assert.equal(m1.savingsPerPerson, 0)

    const m2 = calculatePackageBreakdown('monthly-2m', 1)
    assert.equal(m2.unitPrice, 1_900_000)
    assert.equal(m2.equivalentPerUnit, 950_000)
    assert.equal(m2.savingsPerPerson, 200_000)

    const m3 = calculatePackageBreakdown('monthly-3m', 1)
    assert.equal(m3.unitPrice, 2_600_000)
    assert.equal(m3.equivalentPerUnit, 866_667)
    assert.equal(m3.savingsPerPerson, 550_000)
  })

  it('mengalikan total biaya dan penghematan untuk beberapa peserta (contoh 2 peserta)', () => {
    const h2x2 = calculatePackageBreakdown('holiday-2w', 2)
    assert.equal(h2x2.totalPrice, 1_500_000)
    assert.equal(h2x2.totalSavings, 100_000)

    const m2x2 = calculatePackageBreakdown('monthly-2m', 2)
    assert.equal(m2x2.totalPrice, 3_800_000)
    assert.equal(m2x2.totalSavings, 400_000)

    const m3x2 = calculatePackageBreakdown('monthly-3m', 2)
    assert.equal(m3x2.totalPrice, 5_200_000)
    assert.equal(m3x2.totalSavings, 1_100_000)
  })

  it('membatasi jumlah peserta di rentang 1..10 secara aman', () => {
    assert.equal(clampParticipants(0), 1)
    assert.equal(clampParticipants(-4), 1)
    assert.equal(clampParticipants(Number.NaN), 1)
    assert.equal(clampParticipants(2.6), 3)
    assert.equal(clampParticipants(25), 10)
  })

  it('memvalidasi ID paket utama dan Other Programs serta memformat Rupiah & link WhatsApp resmi', () => {
    assert.equal(isOfficialPackageId('monthly-2m'), true)
    assert.equal(isOfficialPackageId('speaking-for-job'), false)
    assert.equal(isOtherProgramId('speaking-for-job'), true)
    assert.equal(isOtherProgramId('micro-teaching'), true)

    assert.equal(formatRupiah(400_000), 'Rp 400.000')
    assert.equal(formatRupiah(2_600_000), 'Rp 2.600.000')

    const waUrl = buildWhatsAppUrl('Halo Admin HASHTAG')
    assert.equal(waUrl, `${OFFICIAL_WHATSAPP_BASE_URL}?text=Halo%20Admin%20HASHTAG`)
  })
})
