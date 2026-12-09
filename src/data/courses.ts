import { OFFICIAL_PACKAGE_RATES } from '@/lib/pricing'
import type {
  CoreMaterial,
  OfficialPackage,
  OtherProgram,
  StudyTimeOption,
} from '@/types/course'
import type { Lang, Localized } from '@/types/i18n'

interface LocalizedPackageText {
  name: string
  durationLabel: string
  durationShortLabel: string
  includedItems: string[]
  tagline: string
  description: string
}

interface PackageBlueprint {
  id: keyof typeof OFFICIAL_PACKAGE_RATES
  text: Localized<LocalizedPackageText>
}

const PACKAGE_BLUEPRINTS: PackageBlueprint[] = [
  {
    id: 'holiday-1w',
    text: {
      id: {
        name: 'Holiday Program - Paket 1 Minggu',
        durationLabel: '1 Minggu',
        durationShortLabel: '1 mgg',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Program intensif jangka pendek selama masa liburan.',
        description:
          'Kelas offline 1 minggu untuk mengaktifkan kosakata dan keberanian bicara selama liburan, sudah termasuk Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'Holiday Program - 1-Week Package',
        durationLabel: '1 Week',
        durationShortLabel: '1 wk',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Short intensive program during school or holiday breaks.',
        description:
          'A 1-week offline program to activate daily speaking and core vocabulary during breaks, with Module, T-shirt, and Camp included.',
      },
    },
  },
  {
    id: 'holiday-2w',
    text: {
      id: {
        name: 'Holiday Program - Paket 2 Minggu',
        durationLabel: '2 Minggu',
        durationShortLabel: '2 mgg',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Waktu latihan dua kali lebih panjang dengan biaya per minggu lebih hemat.',
        description:
          'Kelas offline 2 minggu lengkap dengan Study Club dan praktik harian di camp, sudah termasuk Modul, Kaos, dan Camp.',
      },
      en: {
        name: 'Holiday Program - 2-Week Package',
        durationLabel: '2 Weeks',
        durationShortLabel: '2 wks',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Double the practice time at a lower weekly rate.',
        description:
          'A 2-week offline program with Study Club and daily camp speaking practice, with Module, T-shirt, and Camp included.',
      },
    },
  },
  {
    id: 'monthly-1m',
    text: {
      id: {
        name: 'Monthly Program - Paket 1 Bulan',
        durationLabel: '1 Bulan',
        durationShortLabel: '1 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Program bulanan terstruktur untuk membangun kebiasaan bicara dan tata bahasa.',
        description:
          'Kelas tatap muka 1 bulan dengan cakupan 9 Materi Inti, Study Club, dan fasilitas Modul, Kaos, serta Camp.',
      },
      en: {
        name: 'Monthly Program - 1-Month Package',
        durationLabel: '1 Month',
        durationShortLabel: '1 mo',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Structured 1-month study to build speaking habits and practical grammar.',
        description:
          'A 1-month offline program covering the 9 Core Materials, Study Club, and Module, T-shirt, and Camp included.',
      },
    },
  },
  {
    id: 'monthly-2m',
    text: {
      id: {
        name: 'Monthly Program - Paket 2 Bulan',
        durationLabel: '2 Bulan',
        durationShortLabel: '2 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Pendampingan dua bulan penuh dengan penghematan Rp 200.000 per peserta.',
        description:
          'Program tatap muka 2 bulan untuk memperkuat Vocabulary, Grammar For Speaking, dan Finger Method secara bertahap.',
      },
      en: {
        name: 'Monthly Program - 2-Month Package',
        durationLabel: '2 Months',
        durationShortLabel: '2 mos',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Two full months of guided practice while saving Rp 200.000 per person.',
        description:
          'A 2-month offline program to steadily build Vocabulary, Grammar For Speaking, and Finger Method fluency.',
      },
    },
  },
  {
    id: 'monthly-3m',
    text: {
      id: {
        name: 'Monthly Program - Paket 3 Bulan',
        durationLabel: '3 Bulan',
        durationShortLabel: '3 bln',
        includedItems: ['Modul', 'Kaos', 'Camp'],
        tagline: 'Paket terpanjang dan paling hemat (hemat Rp 550.000 per peserta).',
        description:
          'Pendampingan 3 bulan penuh dari penguatan dasar Speaking dan Practicing hingga Writing dan pengenalan soal TOEFL.',
      },
      en: {
        name: 'Monthly Program - 3-Month Package',
        durationLabel: '3 Months',
        durationShortLabel: '3 mos',
        includedItems: ['Module', 'T-shirt', 'Camp'],
        tagline: 'Longest monthly option with the highest savings (save Rp 550.000 per person).',
        description:
          'Three full months of offline practice from Speaking and Practicing foundations through Writing and TOEFL preparation.',
      },
    },
  },
]

interface LocalizedOtherProgramText {
  tagline: string
  description: string
  priceLabel: string
  highlights: string[]
}

interface OtherProgramBlueprint {
  id: OtherProgram['id']
  name: string
  text: Localized<LocalizedOtherProgramText>
}

const OTHER_PROGRAM_BLUEPRINTS: OtherProgramBlueprint[] = [
  {
    id: 'speaking-for-job',
    name: 'Speaking For Job',
    text: {
      id: {
        tagline: 'Latihan berbicara khusus untuk kebutuhan kerja, wawancara, dan komunikasi profesional.',
        description:
          'Program khusus bagi pencari kerja dan profesional yang ingin melatih wawancara kerja, perkenalan profil, serta komunikasi lisan di kantor.',
        priceLabel: 'Konsultasi Admin',
        highlights: ['Simulasi wawancara kerja', 'Kosakata & kalimat profesional'],
      },
      en: {
        tagline:
          'Targeted speaking practice for job interviews, workplace updates, and professional communication.',
        description:
          'A focused class for job seekers and professionals practicing interviews, self-introductions, and workplace communication.',
        priceLabel: 'By Inquiry',
        highlights: ['Job interview drills', 'Workplace vocabulary & speaking'],
      },
    },
  },
  {
    id: 'english-for-kid',
    name: 'English For Kid',
    text: {
      id: {
        tagline: 'Pengenalan dan latihan bahasa Inggris untuk anak dengan pendekatan bertahap sesuai usia.',
        description:
          'Kelas tatap muka khusus anak yang membangun pengenalan kosakata, pelafalan dasar, dan keberanian berbicara secara bertahap.',
        priceLabel: 'Konsultasi Admin',
        highlights: ['Materi bertahap sesuai usia', 'Aktivitas praktik tatap muka'],
      },
      en: {
        tagline:
          'English introduction and speaking practice designed for young learners step by step.',
        description:
          'An offline class for children focusing on early vocabulary, clear pronunciation, and confidence in speaking.',
        priceLabel: 'By Inquiry',
        highlights: ['Age-appropriate pacing', 'Interactive face-to-face drills'],
      },
    },
  },
  {
    id: 'private-class',
    name: 'Private Class',
    text: {
      id: {
        tagline: 'Kelas tatap muka personal yang menyesuaikan target belajar dan jadwal Anda.',
        description:
          'Bimbingan privat tatap muka dengan fokus materi dan penjadwalan fleksibel sesuai kesepakatan bersama admin dan pengajar.',
        priceLabel: 'Konsultasi Admin',
        highlights: ['Target belajar fleksibel', 'Jadwal disepakati bersama admin'],
      },
      en: {
        tagline: 'One-on-one or custom offline tutoring arranged around your target and schedule.',
        description:
          'Personal offline coaching tailored to your specific learning goals and preferred schedule.',
        priceLabel: 'By Inquiry',
        highlights: ['Custom learning focus', 'Flexible schedule with admin'],
      },
    },
  },
  {
    id: 'micro-teaching',
    name: 'Micro Teaching Class',
    text: {
      id: {
        tagline:
          'Kelas latihan mengajar bahasa Inggris dengan praktik penyampaian materi dan umpan balik langsung.',
        description:
          'Program latihan mengajar tatap muka untuk melatih penyusunan alur kelas, instruksi berbahasa Inggris, serta evaluasi penyampaian materi.',
        priceLabel: 'Konsultasi Admin',
        highlights: ['Praktik penyampaian kelas', 'Umpan balik langsung di ruang kelas'],
      },
      en: {
        tagline: 'English teaching practice with lesson delivery drills and direct feedback.',
        description:
          'Hands-on teaching practice focused on classroom delivery, clear English instructions, and direct constructive feedback.',
        priceLabel: 'By Inquiry',
        highlights: ['Live lesson delivery practice', 'Direct instructor feedback'],
      },
    },
  },
]

interface CoreMaterialBlueprint {
  number: string
  name: string
  description: Localized<string>
}

const CORE_MATERIAL_BLUEPRINTS: CoreMaterialBlueprint[] = [
  {
    number: '01',
    name: 'Vocabulary',
    description: {
      id: 'Memperluas kosakata aktif untuk percakapan harian, bacaan, dan keperluan kerja.',
      en: 'Expanding active vocabulary for daily conversation, reading, and work situations.',
    },
  },
  {
    number: '02',
    name: 'Memorizing',
    description: {
      id: 'Teknik menghafal kosakata dan ungkapan inti agar cepat muncul saat berbicara.',
      en: 'Memory practice for core words and expressions so they come out faster when you speak.',
    },
  },
  {
    number: '03',
    name: 'Speaking',
    description: {
      id: 'Latihan berbicara tatap muka untuk melatih kelancaran dan keberanian merespons.',
      en: 'Face-to-face speaking drills to build fluency and quick responses.',
    },
  },
  {
    number: '04',
    name: 'Practicing',
    description: {
      id: 'Praktik berpasangan dan kelompok untuk membiasakan refleks percakapan nyata.',
      en: 'Pair and group drills to turn classroom material into everyday conversation habits.',
    },
  },
  {
    number: '05',
    name: 'Study Club',
    description: {
      id: 'Sesi diskusi dan latihan bersama sesama peserta di luar jam materi utama.',
      en: 'Group practice and discussion sessions with classmates outside main lessons.',
    },
  },
  {
    number: '06',
    name: 'Grammar For Speaking',
    description: {
      id: 'Tata bahasa praktis yang langsung diterapkan ke dalam kalimat lisan.',
      en: 'Practical grammar applied directly in spoken sentences.',
    },
  },
  {
    number: '07',
    name: 'Writing',
    description: {
      id: 'Latihan menyusun kalimat dan paragraf tertulis dengan struktur yang rapi.',
      en: 'Guided practice for writing clear sentences and well-structured paragraphs.',
    },
  },
  {
    number: '08',
    name: 'TOEFL',
    description: {
      id: 'Pengenalan pola soal, strategi pengerjaan, dan latihan materi persiapan TOEFL.',
      en: 'Question pattern work, test strategies, and practice drills for TOEFL preparation.',
    },
  },
  {
    number: '09',
    name: 'Finger Method',
    description: {
      id: 'Metode bantu visual jari untuk melatih urutan pola kalimat, tenses, dan pelafalan.',
      en: 'A visual finger-guided technique for practicing sentence order, tenses, and pronunciation.',
    },
  },
]

const STUDY_TIME_BLUEPRINTS: { value: StudyTimeOption['value']; label: Localized<string> }[] = [
  {
    value: 'flexible',
    label: {
      id: 'Fleksibel (ikuti jadwal dari admin)',
      en: 'Flexible (follow admin schedule)',
    },
  },
  {
    value: 'morning',
    label: {
      id: 'Pagi',
      en: 'Morning',
    },
  },
  {
    value: 'afternoon',
    label: {
      id: 'Siang / Sore',
      en: 'Afternoon',
    },
  },
  {
    value: 'evening',
    label: {
      id: 'Malam',
      en: 'Evening',
    },
  },
  {
    value: 'weekend',
    label: {
      id: 'Akhir Pekan',
      en: 'Weekend',
    },
  },
]

export function getOfficialPackages(lang: Lang): OfficialPackage[] {
  return PACKAGE_BLUEPRINTS.map((blueprint) => {
    const rate = OFFICIAL_PACKAGE_RATES[blueprint.id]
    const copy = blueprint.text[lang]
    return {
      id: rate.id,
      track: rate.track,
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

export function getOtherPrograms(lang: Lang): OtherProgram[] {
  return OTHER_PROGRAM_BLUEPRINTS.map((blueprint) => {
    const copy = blueprint.text[lang]
    return {
      id: blueprint.id,
      track: 'other',
      name: blueprint.name,
      tagline: copy.tagline,
      description: copy.description,
      priceLabel: copy.priceLabel,
      highlights: copy.highlights,
    }
  })
}

export function getCoreMaterials(lang: Lang): CoreMaterial[] {
  return CORE_MATERIAL_BLUEPRINTS.map((item) => ({
    number: item.number,
    name: item.name,
    description: item.description[lang],
  }))
}

export function getStudyTimeOptions(lang: Lang): StudyTimeOption[] {
  return STUDY_TIME_BLUEPRINTS.map((item) => ({
    value: item.value,
    label: item.label[lang],
  }))
}
