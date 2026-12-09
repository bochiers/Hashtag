import { OFFICIAL_PACKAGE_RATES } from '@/lib/pricing'
import type {
  CoreTopicItem,
  GeneralClassProgram,
  InquiryPackage,
  PricedPackage,
  StudySlotOption,
} from '@/types/course'
import type { Lang, Localized } from '@/types/i18n'

interface LocalizedPricedPackageText {
  name: string
  durationLabel: string
  durationShortLabel: string
  includedItems: string[]
  tagline: string
  description: string
}

interface PricedPackageBlueprint {
  id: keyof typeof OFFICIAL_PACKAGE_RATES
  text: Localized<LocalizedPricedPackageText>
}

const PRICED_PACKAGE_BLUEPRINTS: PricedPackageBlueprint[] = [
  {
    id: 'holiday-1w',
    text: {
      id: {
        name: 'Program Holiday - Paket 1 Minggu',
        durationLabel: 'Paket 1 Minggu',
        durationShortLabel: '1 mgg',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Mulai pembelajaran menyesuaikan waktu libur peserta.',
        description:
          'Program Holiday 1 minggu tatap muka di Pare, Kediri, sudah termasuk Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'Holiday Program - 1-Week Package',
        durationLabel: '1-Week Package',
        durationShortLabel: '1 wk',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Start dates adjust to your school or holiday break.',
        description:
          'A 1-week offline Holiday Program in Pare, Kediri with Module, T-shirt, and Camp included.',
      },
    },
  },
  {
    id: 'holiday-2w',
    text: {
      id: {
        name: 'Program Holiday - Paket 2 Minggu',
        durationLabel: 'Paket 2 Minggu',
        durationShortLabel: '2 mgg',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Hemat Rp 50.000 dibanding tarif mingguan.',
        description:
          'Program Holiday 2 minggu dengan latihan harian di kelas dan camp, sudah termasuk Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'Holiday Program - 2-Week Package',
        durationLabel: '2-Week Package',
        durationShortLabel: '2 wks',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Save Rp 50.000 compared to the weekly rate.',
        description:
          'A 2-week offline Holiday Program with daily class and camp practice, including Module, T-shirt, and Camp.',
      },
    },
  },
  {
    id: 'monthly-1m',
    text: {
      id: {
        name: 'Program Paket Umum - Paket 1 Bulan',
        durationLabel: 'Paket 1 Bulan',
        durationShortLabel: '1 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Paket bulanan resmi sudah termasuk Modul, Kaos, dan Camp.',
        description:
          'Program Paket Umum 1 bulan tatap muka di Pare dengan pendampingan kelas dan camp, sudah termasuk Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'General Package Program - 1-Month Package',
        durationLabel: '1-Month Package',
        durationShortLabel: '1 mo',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Monthly offline package with Module, T-shirt, and Camp included.',
        description:
          'A 1-month offline General Package in Pare, Kediri with classroom and camp practice, including Module, T-shirt, and Camp.',
      },
    },
  },
  {
    id: 'monthly-2m',
    text: {
      id: {
        name: 'Program Paket Umum - Paket 2 Bulan',
        durationLabel: 'Paket 2 Bulan',
        durationShortLabel: '2 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Hemat Rp 200.000 dibanding perpanjangan bulanan.',
        description:
          'Program Paket Umum 2 bulan tatap muka dengan fasilitas lengkap Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'General Package Program - 2-Month Package',
        durationLabel: '2-Month Package',
        durationShortLabel: '2 mos',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Save Rp 200.000 compared to paying month by month.',
        description:
          'A 2-month offline General Package in Pare, Kediri with Module, T-shirt, and Camp included.',
      },
    },
  },
  {
    id: 'monthly-3m',
    text: {
      id: {
        name: 'Program Paket Umum - Paket 3 Bulan',
        durationLabel: 'Paket 3 Bulan',
        durationShortLabel: '3 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Hemat Rp 550.000 dibanding tarif 1 bulan.',
        description:
          'Program Paket Umum 3 bulan tatap muka paling hemat dengan fasilitas Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'General Package Program - 3-Month Package',
        durationLabel: '3-Month Package',
        durationShortLabel: '3 mos',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Save Rp 550.000 compared to the 1-month rate.',
        description:
          'Our longest 3-month offline General Package in Pare with the highest savings, including Module, T-shirt, and Camp.',
      },
    },
  },
]

interface InquiryPackageBlueprint {
  id: InquiryPackage['id']
  track: InquiryPackage['track']
  text: Localized<Omit<InquiryPackage, 'id' | 'track' | 'kind'>>
}

const INQUIRY_PACKAGE_BLUEPRINTS: InquiryPackageBlueprint[] = [
  {
    id: 'holiday-3w',
    track: 'holiday',
    text: {
      id: {
        name: 'Program Holiday - Paket 3 Minggu',
        shortLabel: 'Paket 3 Minggu',
        priceLabel: 'Konsultasi Admin',
        tagline: 'Tanyakan tarif & penyesuaian tanggal libur via WhatsApp 085790240414.',
        description:
          'Durasi libur 3 minggu dengan tanggal masuk yang disesuaikan bersama admin via WhatsApp 085790240414.',
      },
      en: {
        name: 'Holiday Program - 3-Week Package',
        shortLabel: '3-Week Package',
        priceLabel: 'By Inquiry',
        tagline: 'Ask for rates and custom holiday dates on WhatsApp 085790240414.',
        description:
          'A 3-week Holiday Program with start dates and rates arranged directly with admin on WhatsApp 085790240414.',
      },
    },
  },
  {
    id: 'speaking-class',
    track: 'general-package',
    text: {
      id: {
        name: 'Program Paket Umum - Speaking Class',
        shortLabel: 'Speaking Class',
        priceLabel: 'Konsultasi Admin',
        tagline: 'Hubungi WhatsApp 085790240414 untuk jadwal dan rincian biaya.',
        description:
          'Kelas khusus berlatih keberanian berbicara bahasa Inggris tatap muka dengan tarif dan jadwal konfirmasi admin.',
      },
      en: {
        name: 'General Package Program - Speaking Class',
        shortLabel: 'Speaking Class',
        priceLabel: 'By Inquiry',
        tagline: 'Contact WhatsApp 085790240414 for schedules and pricing.',
        description:
          'A focused offline speaking class with rates and class intake dates confirmed by admin on WhatsApp 085790240414.',
      },
    },
  },
  {
    id: 'speaking-for-job-umum',
    track: 'general-package',
    text: {
      id: {
        name: 'Program Paket Umum - Speaking for Job',
        shortLabel: 'Speaking for Job',
        priceLabel: 'Konsultasi Admin',
        tagline: 'Hubungi WhatsApp 085790240414 untuk persiapan komunikasi kerja.',
        description:
          'Kelas persiapan komunikasi bahasa Inggris untuk kebutuhan kerja bersama pengajar tatap muka; tarif dikonfirmasi admin.',
      },
      en: {
        name: 'General Package Program - Speaking for Job',
        shortLabel: 'Speaking for Job',
        priceLabel: 'By Inquiry',
        tagline: 'Contact WhatsApp 085790240414 for workplace speaking prep.',
        description:
          'Targeted offline speaking preparation for workplace and overseas career readiness, confirmed by admin.',
      },
    },
  },
]

interface GeneralClassBlueprint {
  id: GeneralClassProgram['id']
  fullSpan?: boolean
  text: Localized<Omit<GeneralClassProgram, 'id' | 'track' | 'fullSpan'>>
}

const GENERAL_CLASS_BLUEPRINTS: GeneralClassBlueprint[] = [
  {
    id: 'gc-speaking',
    text: {
      id: {
        name: 'Speaking',
        priceLabel: 'Konsultasi Admin',
        description:
          'Melatih peserta agar lebih berani berbicara bahasa Inggris melalui latihan conversation langsung bersama teman sekelas.',
      },
      en: {
        name: 'Speaking',
        priceLabel: 'By Inquiry',
        description:
          'Trains students to speak English more confidently through direct conversation practice with classmates.',
      },
    },
  },
  {
    id: 'gc-speaking-for-job',
    text: {
      id: {
        name: 'Speaking For Job (Persiapan Kerja ke Luar Negeri)',
        priceLabel: 'Konsultasi Admin',
        description:
          'Program yang disiapkan khusus untuk peserta yang berkeinginan bekerja ke luar negeri agar memiliki bekal kesiapan komunikasi sebelum berangkat.',
      },
      en: {
        name: 'Speaking For Job (Overseas Job Preparation)',
        priceLabel: 'By Inquiry',
        description:
          'Designed specifically for learners preparing to work abroad so they have practical communication readiness before departure.',
      },
    },
  },
  {
    id: 'gc-vocabulary',
    text: {
      id: {
        name: 'Vocabulary',
        priceLabel: 'Konsultasi Admin',
        description:
          'Latihan hafalan kosakata harian (Daily Vocabulary) bersama-sama di kelas agar kosakata lebih mudah diingat dan membantu peserta berbicara bahasa Inggris lebih cepat.',
      },
      en: {
        name: 'Vocabulary',
        priceLabel: 'By Inquiry',
        description:
          'Daily Vocabulary memorization drills together in class so words stick faster and help students speak English sooner.',
      },
    },
  },
  {
    id: 'gc-pronunciation',
    text: {
      id: {
        name: 'Pronunciation',
        priceLabel: 'Konsultasi Admin',
        description: 'Mempelajari cara pengucapan kata dalam bahasa Inggris secara tepat dan jelas.',
      },
      en: {
        name: 'Pronunciation',
        priceLabel: 'By Inquiry',
        description: 'Focuses on pronouncing English words accurately and clearly.',
      },
    },
  },
  {
    id: 'gc-grammar-finger',
    text: {
      id: {
        name: 'Grammar Finger Method',
        priceLabel: 'Konsultasi Admin',
        description:
          'Mempelajari rumus-rumus grammar menggunakan Metode Jari untuk membentuk kalimat positif, negatif, interogatif, dan kalimat tanya agar rumus grammar jauh lebih mudah dipahami.',
      },
      en: {
        name: 'Grammar Finger Method',
        priceLabel: 'By Inquiry',
        description:
          'Teaches grammar structures using the Finger Method to form positive, negative, and question sentences in a way that is much easier to grasp.',
      },
    },
  },
  {
    id: 'gc-grammar-speaking',
    text: {
      id: {
        name: 'Grammar for Speaking',
        priceLabel: 'Konsultasi Admin',
        description:
          'Mempelajari rumus grammar inti yang langsung digunakan untuk berbicara saja, dengan pendekatan yang lebih cepat tanpa perlu menghafal seluruh rumus grammar.',
      },
      en: {
        name: 'Grammar for Speaking',
        priceLabel: 'By Inquiry',
        description:
          'Covers core grammar patterns used directly in speaking, using a faster approach without memorizing every grammar rule.',
      },
    },
  },
  {
    id: 'gc-private',
    fullSpan: true,
    text: {
      id: {
        name: 'Private Class',
        priceLabel: 'Konsultasi Admin',
        description:
          'Program khusus untuk peserta yang sibuk dengan pekerjaan atau aktivitas harian sehingga jadwal belajar bahasa Inggris dapat menyesuaikan waktu luang.',
      },
      en: {
        name: 'Private Class',
        priceLabel: 'By Inquiry',
        description:
          'Built for students with busy work or daily schedules so class times adjust around their free hours.',
      },
    },
  },
]

const REAL_STUDY_SLOTS: {
  value: Exclude<StudySlotOption['value'], 'flexible'>
  timeLabel: string
  periodLabel: Localized<string>
  isKidsSpecial?: boolean
}[] = [
  {
    value: '07:30-09:00',
    timeLabel: '07:30 - 09:00',
    periodLabel: { id: 'Pagi awal', en: 'Early morning' },
  },
  {
    value: '09:30-11:00',
    timeLabel: '09:30 - 11:00',
    periodLabel: { id: 'Pagi menjelang siang', en: 'Late morning' },
  },
  {
    value: '13:30-15:00',
    timeLabel: '13:30 - 15:00',
    periodLabel: { id: 'Siang', en: 'Afternoon' },
  },
  {
    value: '15:00-16:30',
    timeLabel: '15:00 - 16:30',
    periodLabel: {
      id: 'Khusus Kelas SD',
      en: 'Elementary School Class (Kelas SD)',
    },
    isKidsSpecial: true,
  },
  {
    value: '18:30-20:00',
    timeLabel: '18:30 - 20:00',
    periodLabel: { id: 'Malam', en: 'Evening' },
  },
]

const FLEXIBLE_SLOT_LABEL: Localized<string> = {
  id: 'Menyesuaikan waktu libur / konfirmasi admin',
  en: 'Flexible (holiday dates / confirm with admin)',
}

export function getPricedPackages(lang: Lang): PricedPackage[] {
  return PRICED_PACKAGE_BLUEPRINTS.map((blueprint) => {
    const rate = OFFICIAL_PACKAGE_RATES[blueprint.id]
    const copy = blueprint.text[lang]
    return {
      id: rate.id,
      track: rate.track,
      kind: 'priced',
      name: copy.name,
      durationLabel: copy.durationLabel,
      durationShortLabel: copy.durationShortLabel,
      unitCount: rate.unitCount,
      unitType: rate.unitType,
      officialPrice: rate.officialPrice,
      baselineSingleUnitPrice: rate.baselineSingleUnitPrice,
      includedItems: copy.includedItems,
      tagline: copy.tagline,
      description: copy.description,
    }
  })
}

export function getInquiryPackages(lang: Lang): InquiryPackage[] {
  return INQUIRY_PACKAGE_BLUEPRINTS.map((blueprint) => {
    const copy = blueprint.text[lang]
    return {
      id: blueprint.id,
      track: blueprint.track,
      kind: 'inquiry',
      ...copy,
    }
  })
}

export function getGeneralClassPrograms(lang: Lang): GeneralClassProgram[] {
  return GENERAL_CLASS_BLUEPRINTS.map((blueprint) => {
    const copy = blueprint.text[lang]
    return {
      id: blueprint.id,
      track: 'general-class',
      fullSpan: blueprint.fullSpan,
      ...copy,
    }
  })
}

export function getGeneralStudySlots(lang: Lang): StudySlotOption[] {
  return REAL_STUDY_SLOTS.map((slot) => {
    const periodLabel = slot.periodLabel[lang]
    return {
      value: slot.value,
      timeLabel: slot.timeLabel,
      periodLabel,
      fullLabel: `${slot.timeLabel} (${periodLabel})`,
      isKidsSpecial: slot.isKidsSpecial,
    }
  })
}

export function getBookingStudySlotOptions(lang: Lang): StudySlotOption[] {
  const realSlots = getGeneralStudySlots(lang)
  return [
    {
      value: 'flexible',
      timeLabel: FLEXIBLE_SLOT_LABEL[lang],
      periodLabel: FLEXIBLE_SLOT_LABEL[lang],
      fullLabel: FLEXIBLE_SLOT_LABEL[lang],
    },
    ...realSlots,
  ]
}

export function getCoreTopics(lang: Lang): CoreTopicItem[] {
  return GENERAL_CLASS_BLUEPRINTS.map((item, idx) => ({
    number: String(idx + 1).padStart(2, '0'),
    name: item.text[lang].name,
    description: item.text[lang].description,
  }))
}
