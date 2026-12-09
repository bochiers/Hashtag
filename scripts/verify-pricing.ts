import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_WHATSAPP_BASE_URL,
  buildWhatsAppUrl,
  calculatePackageBreakdown,
  clampParticipants,
  formatParticipantCount,
  formatRupiah,
  isGeneralClassProgramId,
  isInquiryPackageId,
  isPricedPackageId,
} from '../src/lib/pricing.ts'

describe('pricing & program engine (UX Polish + Single WhatsApp Format)', () => {
  it('menghitung Program Holiday 1 Minggu dan 2 Minggu sesuai program.md', () => {
    const h1 = calculatePackageBreakdown('holiday-1w', 1)
    assert.equal(h1.unitPrice, 400_000)
    assert.equal(h1.totalPrice, 400_000)
    assert.equal(h1.savingsPerPerson, 0)
    assert.equal(h1.equivalentPerUnit, 400_000)
    assert.equal(h1.unitType, 'week')

    const h2 = calculatePackageBreakdown('holiday-2w', 1)
    assert.equal(h2.unitPrice, 750_000)
    assert.equal(h2.totalPrice, 750_000)
    assert.equal(h2.savingsPerPerson, 50_000)
    assert.equal(h2.equivalentPerUnit, 375_000)
  })

  it('menghitung Program Paket Umum 1, 2, dan 3 Bulan sesuai program.md', () => {
    const m1 = calculatePackageBreakdown('monthly-1m', 1)
    assert.equal(m1.unitPrice, 1_050_000)
    assert.equal(m1.totalPrice, 1_050_000)
    assert.equal(m1.savingsPerPerson, 0)
    assert.equal(m1.equivalentPerUnit, 1_050_000)
    assert.equal(m1.unitType, 'month')

    const m2 = calculatePackageBreakdown('monthly-2m', 1)
    assert.equal(m2.unitPrice, 1_900_000)
    assert.equal(m2.totalPrice, 1_900_000)
    assert.equal(m2.savingsPerPerson, 200_000)
    assert.equal(m2.equivalentPerUnit, 950_000)

    const m3 = calculatePackageBreakdown('monthly-3m', 1)
    assert.equal(m3.unitPrice, 2_600_000)
    assert.equal(m3.totalPrice, 2_600_000)
    assert.equal(m3.savingsPerPerson, 550_000)
    assert.equal(m3.equivalentPerUnit, 866_667)
  })

  it('mengalikan total biaya dan penghematan untuk beberapa peserta (contoh 2 peserta)', () => {
    const h2Two = calculatePackageBreakdown('holiday-2w', 2)
    assert.equal(h2Two.totalPrice, 1_500_000)
    assert.equal(h2Two.totalSavings, 100_000)

    const m2Two = calculatePackageBreakdown('monthly-2m', 2)
    assert.equal(m2Two.totalPrice, 3_800_000)
    assert.equal(m2Two.totalSavings, 400_000)
  })

  it('memformat singular/plural jumlah peserta di ID dan EN serta clamp 1..10', () => {
    assert.equal(formatParticipantCount(1, 'en'), '1 person')
    assert.equal(formatParticipantCount(2, 'en'), '2 people')
    assert.equal(formatParticipantCount(5, 'en'), '5 people')
    assert.equal(formatParticipantCount(1, 'id'), '1 orang')
    assert.equal(formatParticipantCount(2, 'id'), '2 orang')
    assert.equal(clampParticipants(0), 1)
    assert.equal(clampParticipants(99), 10)
    assert.equal(clampParticipants(Number.NaN), 1)
  })

  it('memvalidasi single display format 0857-9024-0414, paket, General Class, Rupiah, dan WhatsApp', () => {
    assert.equal(OFFICIAL_PHONE_DISPLAY, '0857-9024-0414')
    assert.equal(isPricedPackageId('holiday-1w'), true)
    assert.equal(isPricedPackageId('holiday-3w'), false)
    assert.equal(isInquiryPackageId('holiday-3w'), true)
    assert.equal(isInquiryPackageId('speaking-class'), true)
    assert.equal(isInquiryPackageId('speaking-for-job-umum'), true)
    assert.equal(isGeneralClassProgramId('gc-speaking'), true)
    assert.equal(isGeneralClassProgramId('gc-private'), true)
    assert.equal(formatRupiah(1_050_000), 'Rp 1.050.000')

    const url = buildWhatsAppUrl('Halo Admin HASHTAG English Course Pare')
    assert.ok(url.startsWith(`${OFFICIAL_WHATSAPP_BASE_URL}?text=`))
    assert.ok(url.includes('Halo%20Admin%20HASHTAG%20English%20Course%20Pare'))
  })
})
