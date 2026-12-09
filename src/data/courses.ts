import { OFFICIAL_PACKAGE_RATES } from '@/lib/pricing'
import type {
  CoreTopicItem,
  GeneralClassProgram,
  InquiryPackage,
  PricedPackage,
  StudySlotOption,
} from '@/types/course'
import type { Lang, Localized } from '@/types/i18n'

const PRICED_PACKAGES_DATA: Localized<PricedPackage[]> = {
  id: [
    {
      id: 'holiday-1w',
      track: 'holiday',
      kind: 'priced',
      name: 'Program Holiday - Paket 1 Minggu',
      durationLabel: 'Paket 1 Minggu',
      durationShortLabel: '1 Minggu',
      unitCount: OFFICIAL_PACKAGE_RATES['holiday-1w'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['holiday-1w'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['holiday-1w'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['holiday-1w'].baselineSingleUnitPrice,
      includedItems: ['Modul', 'Kaos', 'Camp'],
      tagline: 'Mulai menyesuaikan waktu libur peserta.',
      description:
        'Paket singkat 1 minggu dengan fasilitas Modul, Kaos, dan Camp.',
    },
    {
      id: 'holiday-2w',
      track: 'holiday',
      kind: 'priced',
      name: 'Program Holiday - Paket 2 Minggu',
      durationLabel: 'Paket 2 Minggu',
      durationShortLabel: '2 Minggu',
      unitCount: OFFICIAL_PACKAGE_RATES['holiday-2w'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['holiday-2w'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['holiday-2w'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['holiday-2w'].baselineSingleUnitPrice,
      includedItems: ['Modul', 'Kaos', 'Camp'],
      tagline: 'Hemat Rp 50.000 dibanding tarif 1 minggu.',
      description:
        'Paket 2 minggu selama masa liburan dengan fasilitas Modul, Kaos, dan Camp.',
    },
    {
      id: 'monthly-1m',
      track: 'general-package',
      kind: 'priced',
      name: 'Program Paket Umum - Paket 1 Bulan',
      durationLabel: 'Paket 1 Bulan',
      durationShortLabel: '1 Bulan',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-1m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-1m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-1m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-1m'].baselineSingleUnitPrice,
      includedItems: ['Modul', 'Kaos', 'Camp'],
      tagline: 'Fondasi awal latihan speaking, kosakata, dan grammar.',
      description:
        'Program intensif 1 bulan di kelas tatap muka dengan fasilitas Modul, Kaos, dan Camp.',
    },
    {
      id: 'monthly-2m',
      track: 'general-package',
      kind: 'priced',
      name: 'Program Paket Umum - Paket 2 Bulan',
      durationLabel: 'Paket 2 Bulan',
      durationShortLabel: '2 Bulan',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-2m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-2m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-2m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-2m'].baselineSingleUnitPrice,
      includedItems: ['Modul', 'Kaos', 'Camp'],
      tagline: 'Hemat Rp 200.000 dibanding tarif 1 bulan.',
      description:
        'Program 2 bulan untuk pembiasaan speaking dan pelafalan dengan Modul, Kaos, dan Camp.',
    },
    {
      id: 'monthly-3m',
      track: 'general-package',
      kind: 'priced',
      name: 'Program Paket Umum - Paket 3 Bulan',
      durationLabel: 'Paket 3 Bulan',
      durationShortLabel: '3 Bulan',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-3m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-3m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-3m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-3m'].baselineSingleUnitPrice,
      includedItems: ['Modul', 'Kaos', 'Camp'],
      tagline: 'Hemat Rp 550.000 dibanding tarif 1 bulan.',
      description:
        'Program penuh 3 bulan dengan waktu pendampingan terpanjang beserta Modul, Kaos, dan Camp.',
    },
  ],
  en: [
    {
      id: 'holiday-1w',
      track: 'holiday',
      kind: 'priced',
      name: 'Holiday Program - 1-Week Package',
      durationLabel: '1-Week Package',
      durationShortLabel: '1 Week',
      unitCount: OFFICIAL_PACKAGE_RATES['holiday-1w'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['holiday-1w'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['holiday-1w'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['holiday-1w'].baselineSingleUnitPrice,
      includedItems: ['Module', 'T-shirt', 'Camp'],
      tagline: 'Start date adjusts to your holiday break.',
      description:
        'A focused 1-week offline program including Module, T-shirt, and Camp.',
    },
    {
      id: 'holiday-2w',
      track: 'holiday',
      kind: 'priced',
      name: 'Holiday Program - 2-Week Package',
      durationLabel: '2-Week Package',
      durationShortLabel: '2 Weeks',
      unitCount: OFFICIAL_PACKAGE_RATES['holiday-2w'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['holiday-2w'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['holiday-2w'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['holiday-2w'].baselineSingleUnitPrice,
      includedItems: ['Module', 'T-shirt', 'Camp'],
      tagline: 'Save Rp 50.000 compared to the 1-week rate.',
      description:
        'A 2-week holiday immersion program including Module, T-shirt, and Camp.',
    },
    {
      id: 'monthly-1m',
      track: 'general-package',
      kind: 'priced',
      name: 'General Package Program - 1-Month Package',
      durationLabel: '1-Month Package',
      durationShortLabel: '1 Month',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-1m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-1m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-1m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-1m'].baselineSingleUnitPrice,
      includedItems: ['Module', 'T-shirt', 'Camp'],
      tagline: 'First-month foundation across speaking, vocabulary, and grammar.',
      description:
        'A 1-month face-to-face course including Module, T-shirt, and Camp.',
    },
    {
      id: 'monthly-2m',
      track: 'general-package',
      kind: 'priced',
      name: 'General Package Program - 2-Month Package',
      durationLabel: '2-Month Package',
      durationShortLabel: '2 Months',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-2m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-2m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-2m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-2m'].baselineSingleUnitPrice,
      includedItems: ['Module', 'T-shirt', 'Camp'],
      tagline: 'Save Rp 200.000 compared to the 1-month rate.',
      description:
        'A 2-month plan for steady speaking and pronunciation practice with Module, T-shirt, and Camp.',
    },
    {
      id: 'monthly-3m',
      track: 'general-package',
      kind: 'priced',
      name: 'General Package Program - 3-Month Package',
      durationLabel: '3-Month Package',
      durationShortLabel: '3 Months',
      unitCount: OFFICIAL_PACKAGE_RATES['monthly-3m'].unitCount,
      unitType: OFFICIAL_PACKAGE_RATES['monthly-3m'].unitType,
      officialPrice: OFFICIAL_PACKAGE_RATES['monthly-3m'].officialPrice,
      baselineSingleUnitPrice: OFFICIAL_PACKAGE_RATES['monthly-3m'].baselineSingleUnitPrice,
      includedItems: ['Module', 'T-shirt', 'Camp'],
      tagline: 'Save Rp 550.000 compared to the 1-month rate.',
      description:
        'Our longest 3-month guided study plan including Module, T-shirt, and Camp.',
    },
  ],
}

const INQUIRY_PACKAGES_DATA: Localized<InquiryPackage[]> = {
  id: [
    {
      id: 'holiday-3w',
      track: 'holiday',
      kind: 'inquiry',
      name: 'Program Holiday - Paket 3 Minggu',
      shortLabel: 'Paket 3 Minggu',
      priceLabel: 'Konsultasi Admin',
      tagline: 'Tarif dan tanggal libur dibahas langsung lewat WhatsApp admin.',
      description:
        'Durasi libur 3 minggu dengan tanggal masuk dan tarif yang dibahas langsung bersama WhatsApp admin.',
    },
    {
      id: 'speaking-class',
      track: 'general-package',
      kind: 'inquiry',
      name: 'Program Paket Umum - Speaking Class',
      shortLabel: 'Speaking Class',
      priceLabel: 'Konsultasi Admin',
      tagline: 'Jadwal dan rincian biaya dibahas lewat WhatsApp admin.',
      description:
        'Kelas speaking tatap muka dengan jadwal dan rincian biaya yang dikonfirmasi lewat WhatsApp admin.',
    },
    {
      id: 'speaking-for-job-umum',
      track: 'general-package',
      kind: 'inquiry',
      name: 'Program Paket Umum - Speaking for Job',
      shortLabel: 'Speaking for Job',
      priceLabel: 'Konsultasi Admin',
      tagline: 'Jadwal dan rincian biaya dibahas lewat WhatsApp admin.',
      description:
        'Program speaking untuk persiapan kerja ke luar negeri dengan rincian biaya dan jadwal via WhatsApp admin.',
    },
  ],
  en: [
    {
      id: 'holiday-3w',
      track: 'holiday',
      kind: 'inquiry',
      name: 'Holiday Program - 3-Week Package',
      shortLabel: '3-Week Package',
      priceLabel: 'By Inquiry',
      tagline: 'Rates and break dates are confirmed via WhatsApp admin.',
      description:
        'A 3-week Holiday Program with start dates and rates arranged directly with WhatsApp admin.',
    },
    {
      id: 'speaking-class',
      track: 'general-package',
      kind: 'inquiry',
      name: 'General Package Program - Speaking Class',
      shortLabel: 'Speaking Class',
      priceLabel: 'By Inquiry',
      tagline: 'Confirm schedule and fee via WhatsApp admin.',
      description:
        'A focused offline speaking class with rates and intake dates confirmed via WhatsApp admin.',
    },
    {
      id: 'speaking-for-job-umum',
      track: 'general-package',
      kind: 'inquiry',
      name: 'General Package Program - Speaking for Job',
      shortLabel: 'Speaking for Job',
      priceLabel: 'By Inquiry',
      tagline: 'Confirm schedule and fee via WhatsApp admin.',
      description:
        'Practical speaking preparation for working abroad with rates and schedule confirmed via WhatsApp admin.',
    },
  ],
}

const GENERAL_CLASS_PROGRAMS_DATA: Localized<GeneralClassProgram[]> = {
  id: [
    {
      id: 'gc-speaking',
      track: 'general-class',
      name: 'Speaking',
      priceLabel: 'Konsultasi Admin',
      description:
        'Melatih keberanian berbicara lewat latihan conversation langsung bersama teman sekelas.',
    },
    {
      id: 'gc-speaking-for-job',
      track: 'general-class',
      name: 'Speaking For Job (Persiapan Kerja ke Luar Negeri)',
      priceLabel: 'Konsultasi Admin',
      description:
        'Bekal komunikasi bahasa Inggris khusus bagi peserta yang bersiap kerja ke luar negeri.',
    },
    {
      id: 'gc-vocabulary',
      track: 'general-class',
      name: 'Vocabulary',
      priceLabel: 'Konsultasi Admin',
      description:
        'Latihan hafalan kosakata harian di kelas agar lebih cepat diingat dan dipakai bicara.',
    },
    {
      id: 'gc-pronunciation',
      track: 'general-class',
      name: 'Pronunciation',
      priceLabel: 'Konsultasi Admin',
      description:
        'Mempelajari cara pengucapan kata bahasa Inggris secara tepat dan jelas.',
    },
    {
      id: 'gc-grammar-finger',
      track: 'general-class',
      name: 'Grammar Finger Method',
      priceLabel: 'Konsultasi Admin',
      description:
        'Memahami rumus kalimat positif, negatif, interogatif, dan tanya lewat Metode Jari.',
    },
    {
      id: 'gc-grammar-speaking',
      track: 'general-class',
      name: 'Grammar for Speaking',
      priceLabel: 'Konsultasi Admin',
      description:
        'Mempelajari rumus grammar inti untuk berbicara tanpa menghafal semua rumus.',
    },
    {
      id: 'gc-private',
      track: 'general-class',
      name: 'Private Class',
      priceLabel: 'Konsultasi Admin',
      description:
        'Kelas khusus bagi pekerja atau peserta sibuk dengan jadwal menyesuaikan waktu luang.',
      fullSpan: true,
    },
  ],
  en: [
    {
      id: 'gc-speaking',
      track: 'general-class',
      name: 'Speaking',
      priceLabel: 'By Inquiry',
      description:
        'Builds speaking confidence through direct conversation practice with classmates.',
    },
    {
      id: 'gc-speaking-for-job',
      track: 'general-class',
      name: 'Speaking For Job (Overseas Job Preparation)',
      priceLabel: 'By Inquiry',
      description:
        'Prepares learners planning to work abroad with practical communication readiness.',
    },
    {
      id: 'gc-vocabulary',
      track: 'general-class',
      name: 'Vocabulary',
      priceLabel: 'By Inquiry',
      description:
        'Daily vocabulary drills in class so words stick faster when speaking.',
    },
    {
      id: 'gc-pronunciation',
      track: 'general-class',
      name: 'Pronunciation',
      priceLabel: 'By Inquiry',
      description:
        'Teaches accurate and clear pronunciation of English words.',
    },
    {
      id: 'gc-grammar-finger',
      track: 'general-class',
      name: 'Grammar Finger Method',
      priceLabel: 'By Inquiry',
      description:
        'Teaches positive, negative, and question grammar formulas using the Finger Method.',
    },
    {
      id: 'gc-grammar-speaking',
      track: 'general-class',
      name: 'Grammar for Speaking',
      priceLabel: 'By Inquiry',
      description:
        'Covers core grammar patterns for speaking without memorizing every rule.',
    },
    {
      id: 'gc-private',
      track: 'general-class',
      name: 'Private Class',
      priceLabel: 'By Inquiry',
      description:
        'Flexible schedule arranged around busy work or daily routines.',
      fullSpan: true,
    },
  ],
}

const CORE_TOPICS_DATA: Localized<CoreTopicItem[]> = {
  id: [
    {
      number: '01',
      name: 'Speaking',
      description:
        'Melatih keberanian berbicara lewat latihan conversation langsung bersama teman sekelas.',
    },
    {
      number: '02',
      name: 'Speaking For Job (Persiapan Kerja ke Luar Negeri)',
      description:
        'Bekal komunikasi bahasa Inggris khusus bagi peserta yang bersiap kerja ke luar negeri.',
    },
    {
      number: '03',
      name: 'Vocabulary',
      description:
        'Latihan hafalan kosakata harian di kelas agar lebih cepat diingat dan dipakai bicara.',
    },
    {
      number: '04',
      name: 'Pronunciation',
      description:
        'Mempelajari cara pengucapan kata bahasa Inggris secara tepat dan jelas.',
    },
    {
      number: '05',
      name: 'Grammar Finger Method',
      description:
        'Memahami rumus kalimat positif, negatif, interogatif, dan tanya lewat Metode Jari.',
    },
    {
      number: '06',
      name: 'Grammar for Speaking',
      description:
        'Mempelajari rumus grammar inti untuk berbicara tanpa menghafal semua rumus.',
    },
    {
      number: '07',
      name: 'Private Class',
      description:
        'Kelas khusus bagi pekerja atau peserta sibuk dengan jadwal menyesuaikan waktu luang.',
    },
  ],
  en: [
    {
      number: '01',
      name: 'Speaking',
      description:
        'Builds speaking confidence through direct conversation practice with classmates.',
    },
    {
      number: '02',
      name: 'Speaking For Job (Overseas Job Preparation)',
      description:
        'Prepares learners planning to work abroad with practical communication readiness.',
    },
    {
      number: '03',
      name: 'Vocabulary',
      description:
        'Daily vocabulary drills in class so words stick faster when speaking.',
    },
    {
      number: '04',
      name: 'Pronunciation',
      description:
        'Teaches accurate and clear pronunciation of English words.',
    },
    {
      number: '05',
      name: 'Grammar Finger Method',
      description:
        'Teaches positive, negative, and question grammar formulas using the Finger Method.',
    },
    {
      number: '06',
      name: 'Grammar for Speaking',
      description:
        'Covers core grammar patterns for speaking without memorizing every rule.',
    },
    {
      number: '07',
      name: 'Private Class',
      description:
        'Flexible schedule arranged around busy work or daily routines.',
    },
  ],
}

const GENERAL_STUDY_SLOTS_DATA: Localized<StudySlotOption[]> = {
  id: [
    {
      value: '07:30-09:00',
      timeLabel: '07:30 - 09:00',
      periodLabel: 'Pagi awal',
      fullLabel: '07:30 - 09:00 (Pagi awal)',
    },
    {
      value: '09:30-11:00',
      timeLabel: '09:30 - 11:00',
      periodLabel: 'Pagi menjelang siang',
      fullLabel: '09:30 - 11:00 (Pagi menjelang siang)',
    },
    {
      value: '13:30-15:00',
      timeLabel: '13:30 - 15:00',
      periodLabel: 'Siang',
      fullLabel: '13:30 - 15:00 (Siang)',
    },
    {
      value: '15:00-16:30',
      timeLabel: '15:00 - 16:30',
      periodLabel: 'Khusus Kelas SD',
      fullLabel: '15:00 - 16:30 (Khusus Kelas SD)',
      isKidsSpecial: true,
    },
    {
      value: '18:30-20:00',
      timeLabel: '18:30 - 20:00',
      periodLabel: 'Malam',
      fullLabel: '18:30 - 20:00 (Malam)',
    },
  ],
  en: [
    {
      value: '07:30-09:00',
      timeLabel: '07:30 - 09:00',
      periodLabel: 'Early morning',
      fullLabel: '07:30 - 09:00 (Early morning)',
    },
    {
      value: '09:30-11:00',
      timeLabel: '09:30 - 11:00',
      periodLabel: 'Late morning',
      fullLabel: '09:30 - 11:00 (Late morning)',
    },
    {
      value: '13:30-15:00',
      timeLabel: '13:30 - 15:00',
      periodLabel: 'Afternoon',
      fullLabel: '13:30 - 15:00 (Afternoon)',
    },
    {
      value: '15:00-16:30',
      timeLabel: '15:00 - 16:30',
      periodLabel: 'Elementary School Class (Kelas SD)',
      fullLabel: '15:00 - 16:30 (Elementary School Class)',
      isKidsSpecial: true,
    },
    {
      value: '18:30-20:00',
      timeLabel: '18:30 - 20:00',
      periodLabel: 'Evening',
      fullLabel: '18:30 - 20:00 (Evening)',
    },
  ],
}

const BOOKING_FLEXIBLE_SLOT: Localized<StudySlotOption> = {
  id: {
    value: 'flexible',
    timeLabel: 'Sesuai konfirmasi admin',
    periodLabel: 'Jadwal menyusul konfirmasi',
    fullLabel: 'Sesuai konfirmasi admin',
  },
  en: {
    value: 'flexible',
    timeLabel: 'Confirm with admin',
    periodLabel: 'Confirmed directly with admin',
    fullLabel: 'Confirm with admin',
  },
}

export function getPricedPackages(lang: Lang): PricedPackage[] {
  return PRICED_PACKAGES_DATA[lang]
}

export function getInquiryPackages(lang: Lang): InquiryPackage[] {
  return INQUIRY_PACKAGES_DATA[lang]
}

export function getGeneralClassPrograms(lang: Lang): GeneralClassProgram[] {
  return GENERAL_CLASS_PROGRAMS_DATA[lang]
}

export function getCoreTopics(lang: Lang): CoreTopicItem[] {
  return CORE_TOPICS_DATA[lang]
}

export function getGeneralStudySlots(lang: Lang): StudySlotOption[] {
  return GENERAL_STUDY_SLOTS_DATA[lang]
}

export function getBookingStudySlotOptions(lang: Lang): StudySlotOption[] {
  return [BOOKING_FLEXIBLE_SLOT[lang], ...GENERAL_STUDY_SLOTS_DATA[lang]]
}
