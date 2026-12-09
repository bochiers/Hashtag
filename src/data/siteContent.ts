import {
  OFFICIAL_ADDRESS,
  OFFICIAL_FACEBOOK,
  OFFICIAL_INSTAGRAM,
  OFFICIAL_PHONE_LOCAL,
  OFFICIAL_WHATSAPP_BASE_URL,
  OFFICIAL_WHATSAPP_NUMBER,
} from '@/lib/pricing'
import type { EnrollmentIntent, FaqItem } from '@/types/course'
import type { Lang } from '@/types/i18n'

export interface NavLinkItem {
  label: string
  href: string
}

export interface ImageAsset {
  src: string
  width: number
  height: number
  alt: string
}

export interface SiteContentBundle {
  siteInfo: {
    brandName: string
    brandSubtitle: string
    primaryCtaLabel: string
    phoneLocal: string
    whatsappNumber: string
    whatsappUrl: string
    address: string
    facebook: string
    instagram: string
    copyrightText: string
  }
  floatingWhatsapp: {
    label: string
    ariaLabel: string
    defaultMessage: string
  }
  navbar: {
    links: NavLinkItem[]
    desktopNavAriaLabel: string
    mobileNavAriaLabel: string
    openMenuAriaLabel: string
    closeMenuAriaLabel: string
    skipToContentLabel: string
  }
  hero: {
    headline: string
    subtext: string
    primaryCta: string
    secondaryCta: string
    image: ImageAsset
  }
  offlineMethod: {
    eyebrow: string
    title: string
    intro: string
    metrics: {
      capacityValue: string
      capacityLabel: string
      durationValue: string
      durationLabel: string
    }
    image: ImageAsset
    items: {
      title: string
      description: string
    }[]
    coreTopicsTitle: string
    coreTopicsSubtitle: string
  }
  pricingSection: {
    title: string
    subtitle: string
    trackStepLabel: string
    packageStepLabel: string
    generalProgramsStepLabel: string
    participantsStepLabel: string
    studySlotStepLabel: string
    additionalSpeakingLabel: string
    tracks: {
      holiday: {
        shortLabel: string
        label: string
        badge: string
        description: string
        startNote: string
      }
      'general-package': {
        shortLabel: string
        label: string
        badge: string
        description: string
      }
      'general-class': {
        shortLabel: string
        label: string
        badge: string
        description: string
        rateNote: string
      }
    }
    inclusionLabel: string
    inclusionItemsText: string
    decreaseParticipantsLabel: string
    increaseParticipantsLabel: string
    inquiryLabel: string
    generalCardCta: string
    kidsSlotBadge: string
    summaryLabels: {
      total: string
      perParticipant: string
      perWeekLabel: string
      perMonthLabel: string
      weekUnit: string
      monthUnit: string
      savingsWeekLabel: string
      savingsMonthLabel: string
      savePrefix: string
      noSavingsLabel: string
      included: string
      includedValue: string
      holidayStartLine: string
      sourceNote: string
      selectCta: string
      topicsCta: string
      whatsappCta: string
      inquiryNote: string
      inquiryCta: string
      chosenSlotLabel: string
      generalMetaNote: string
    }
  }
  materialsDrawer: {
    title: string
    description: string
    closePanelAriaLabel: string
    includedHeading: string
    includedDetail: string
    topicsHeading: string
    footerRateLabel: string
    selectCta: string
    inquiryCta: string
  }
  scheduleFlow: {
    title: string
    slotPanelTitle: string
    slotPanelSubtitle: string
    kidsBadge: string
    holidayNote: string
    addressLabel: string
    whatsappActionLabel: string
    image: ImageAsset
    steps: {
      step: string
      title: string
      description: string
    }[]
  }
  faq: {
    title: string
    subtitle: string
    image: ImageAsset
    items: FaqItem[]
  }
  booking: {
    title: string
    intro: string
    selectedCardTitle: string
    syncBadge: string
    estimateLabel: string
    inquiryValueLabel: string
    studySlotSummaryLabel: string
    addressLabel: string
    whatsappLabel: string
    facebookLabel: string
    instagramLabel: string
    helperText: string
    submitLabel: string
    successHeadingPrefix: string
    successMessage: string
    previewLabel: string
    sendWhatsappLabel: string
    copySummaryLabel: string
    copiedLabel: string
    resetLabel: string
    fields: {
      fullNameLabel: string
      fullNamePlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      intentLabel: string
      programLabel: string
      holidayGroupLabel: string
      generalPackageGroupLabel: string
      generalClassGroupLabel: string
      participantsLabel: string
      studySlotLabel: string
      noteLabel: string
      notePlaceholder: string
    }
    intentOptions: { value: EnrollmentIntent; label: string }[]
  }
  footer: {
    summary: string
    navigationHeading: string
    contactHeading: string
    addressLabel: string
    contactLabel: string
    facebookLabel: string
    instagramLabel: string
  }
}

const SITE_CONTENT: Record<Lang, SiteContentBundle> = {
  id: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'English Course Pare',
      primaryCtaLabel: 'Daftar via WhatsApp',
      phoneLocal: OFFICIAL_PHONE_LOCAL,
      whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
      whatsappUrl: OFFICIAL_WHATSAPP_BASE_URL,
      address: OFFICIAL_ADDRESS,
      facebook: OFFICIAL_FACEBOOK,
      instagram: OFFICIAL_INSTAGRAM,
      copyrightText: `© 2026 HASHTAG English Course Pare. ${OFFICIAL_ADDRESS}.`,
    },
    floatingWhatsapp: {
      label: 'Chat WhatsApp',
      ariaLabel: `Chat langsung ke WhatsApp resmi HASHTAG ${OFFICIAL_PHONE_LOCAL}`,
      defaultMessage: `Halo Admin HASHTAG English Course Pare (${OFFICIAL_PHONE_LOCAL}), saya ingin tanya informasi program dan jadwal kelas.`,
    },
    navbar: {
      links: [
        { label: 'Metode & Materi', href: '#metode' },
        { label: 'Paket & Harga', href: '#paket' },
        { label: 'Alur & Jadwal', href: '#jadwal' },
        { label: 'FAQ', href: '#faq' },
      ],
      desktopNavAriaLabel: 'Navigasi utama',
      mobileNavAriaLabel: 'Navigasi mobile',
      openMenuAriaLabel: 'Buka menu navigasi',
      closeMenuAriaLabel: 'Tutup menu navigasi',
      skipToContentLabel: 'Langsung ke konten utama',
    },
    hero: {
      headline: 'Belajar bahasa Inggris tatap muka di Pare, Kediri.',
      subtext:
        'Pilih Program Holiday, Paket Umum dengan camp, atau General Class tanpa kost di Pare sebelum Anda mendaftar.',
      primaryCta: 'Daftar via WhatsApp',
      secondaryCta: 'Lihat Paket & Biaya',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 806,
        alt: 'Suasana diskusi kelompok pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.',
      },
    },
    offlineMethod: {
      eyebrow: 'KELAS OFFLINE PARE, KEDIRI',
      title: 'Belajar tatap muka sesuai ritme dan target Anda',
      intro:
        'Banyak orang sudah menghafal kosakata dari aplikasi, tetapi tetap berhenti di tengah kalimat saat diajak berbicara. Di kelas offline HASHTAG di Tulungrejo, Pare, Anda berlatih langsung bersama pengajar dan teman sekelas tanpa tombol mute.',
      metrics: {
        capacityValue: '3 Kategori',
        capacityLabel: 'Holiday, Paket Umum, General Class',
        durationValue: 'Modul, Kaos, Camp',
        durationLabel: 'termasuk di paket Holiday & Bulanan',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 900,
        height: 604,
        alt: 'Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.',
      },
      items: [
        {
          title: 'Latihan bicara langsung bersama teman sekelas',
          description:
            'Pada program Speaking dan Speaking For Job, Anda berlatih conversation langsung agar lebih berani berbicara sebelum bekerja maupun kuliah.',
        },
        {
          title: 'Hafalan Daily Vocabulary dan Pronunciation di kelas',
          description:
            'Kosakata harian dihafalkan bersama-sama di kelas sambil memperbaiki pengucapan kata agar lebih cepat dipakai saat berbicara.',
        },
        {
          title: 'Grammar Finger Method dan Grammar for Speaking',
          description:
            'Rumus grammar dipahami lewat Metode Jari untuk kalimat positif, negatif, interogatif, dan tanya, atau fokus ke rumus inti yang langsung dipakai bicara.',
        },
        {
          title: 'Pilihan dengan Camp atau General Class Tanpa Kost',
          description:
            'Peserta dari luar kota dapat memilih Program Holiday maupun Paket Umum dengan fasilitas Modul, Kaos, Camp, sedangkan warga sekitar Pare bisa ikut General Class harian tanpa kost.',
        },
      ],
      coreTopicsTitle: '7 Pilihan Materi & Fokus Kelas HASHTAG',
      coreTopicsSubtitle:
        'Materi kelas tatap muka di HASHTAG English Course Pare, mulai dari latihan berbicara harian hingga persiapan kerja ke luar negeri dan kelas privat.',
    },
    pricingSection: {
      title: 'Tiga kategori program dan estimasi biaya resmi',
      subtitle:
        'Bandingkan Program Holiday (1, 2, atau 3 minggu), Program Paket Umum (1, 2, atau 3 bulan, Speaking Class, Speaking for Job), dan General Class tanpa kost di Pare.',
      trackStepLabel: '1. Pilih Kategori Program',
      packageStepLabel: '2. Pilih Paket atau Program',
      generalProgramsStepLabel: '2. Pilih Program General Class (7 Pilihan)',
      participantsStepLabel: '3. Jumlah Peserta',
      studySlotStepLabel: '3. Pilih Jam Belajar (Sesuai Keinginan)',
      additionalSpeakingLabel: 'Pilihan Kelas Speaking Tambahan (Paket Umum)',
      tracks: {
        holiday: {
          shortLabel: 'Holiday',
          label: 'Program Holiday',
          badge: '1, 2 & 3 Minggu · Modul, Kaos, Camp',
          description:
            'Mulai pembelajaran menyesuaikan waktu libur peserta. Fasilitas paket resmi: Modul, Kaos, Camp.',
          startNote: 'Mulai pembelajaran menyesuaikan waktu libur peserta.',
        },
        'general-package': {
          shortLabel: 'Paket Umum',
          label: 'Program Paket Umum',
          badge: '1, 2 & 3 Bulan + Speaking',
          description:
            'Paket bulanan resmi sudah termasuk Modul, Kaos, dan Camp, ditambah pilihan kelas khusus Speaking Class dan Speaking for Job.',
        },
        'general-class': {
          shortLabel: 'General Class',
          label: 'General Class (Tanpa Kost)',
          badge: '7 Program · 5 Slot Jam Pare',
          description:
            'Program kelas tatap muka harian tanpa asrama/kost, khusus untuk peserta di area Pare, Kediri dan sekitarnya dengan pilihan jam belajar fleksibel sesuai kebutuhan.',
          rateNote: `Tarif General Class tanpa kost mengikuti konfirmasi admin via WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
      },
      inclusionLabel: 'Sudah termasuk',
      inclusionItemsText: 'Modul, Kaos, Camp',
      decreaseParticipantsLabel: 'Kurangi jumlah peserta',
      increaseParticipantsLabel: 'Tambah jumlah peserta',
      inquiryLabel: 'Konsultasi Admin',
      generalCardCta: 'Pilih & Konsultasi Program Ini',
      kidsSlotBadge: 'Khusus Kelas SD',
      summaryLabels: {
        total: 'Total Biaya Paket',
        perParticipant: 'Harga per peserta',
        perWeekLabel: 'Rata-rata per minggu',
        perMonthLabel: 'Rata-rata per bulan',
        weekUnit: 'minggu',
        monthUnit: 'bulan',
        savingsWeekLabel: 'Hemat dibanding paket 1 minggu',
        savingsMonthLabel: 'Hemat dibanding paket 1 bulan',
        savePrefix: 'Hemat',
        noSavingsLabel: 'Rp 0 (tarif 1 periode)',
        included: 'Sudah termasuk',
        includedValue: 'Modul, Kaos, Camp',
        holidayStartLine: 'Mulai belajar menyesuaikan waktu libur peserta.',
        sourceNote: `Nominal sesuai brosur resmi HASHTAG. Konfirmasi tanggal masuk via WhatsApp ${OFFICIAL_PHONE_LOCAL} (${OFFICIAL_WHATSAPP_NUMBER}).`,
        selectCta: 'Pilih Paket Ini',
        topicsCta: 'Lihat Daftar Materi',
        whatsappCta: `Chat WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
        inquiryNote: `Rincian biaya dan penyesuaian jadwal untuk pilihan ini dikonfirmasi langsung lewat WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        inquiryCta: 'Konsultasi Program Ini',
        chosenSlotLabel: 'Pilihan jam',
        generalMetaNote: 'Pare, Kediri (Tanpa Kost) · Tarif sesuai konfirmasi admin',
      },
    },
    materialsDrawer: {
      title: 'Daftar Program & Materi Kelas HASHTAG',
      description:
        'Ringkasan 7 fokus materi kelas tatap muka di HASHTAG English Course Pare serta fasilitas paket Holiday & Bulanan.',
      closePanelAriaLabel: 'Tutup panel materi',
      includedHeading: 'Fasilitas Paket Holiday & Bulanan',
      includedDetail:
        'Paket Holiday (1 & 2 minggu) dan Paket Umum bulanan (1, 2, & 3 bulan) sudah termasuk Modul belajar, Kaos HASHTAG, dan fasilitas Camp.',
      topicsHeading: '7 Fokus Materi & Program General Class',
      footerRateLabel: 'Pilihan aktif saat ini',
      selectCta: 'Pilih Paket Ini',
      inquiryCta: 'Konsultasi Program Ini',
    },
    scheduleFlow: {
      title: 'Pilihan jam belajar dan alur pendaftaran',
      slotPanelTitle: 'Pilihan Jam Belajar General Class (Pare, Tanpa Kost)',
      slotPanelSubtitle:
        'Khusus area Pare, Kediri dan sekitarnya. Pilih slot jam yang sesuai dengan waktu luang Anda:',
      kidsBadge: 'Khusus Kelas SD',
      holidayNote: 'Program Holiday mulai menyesuaikan waktu libur peserta.',
      addressLabel: OFFICIAL_ADDRESS,
      whatsappActionLabel: `WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1000,
        height: 671,
        alt: 'Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami.',
      },
      steps: [
        {
          step: '01',
          title: 'Pilih kategori dan paket belajar',
          description:
            'Tentukan Program Holiday, Program Paket Umum, atau General Class tanpa kost sesuai kebutuhan Anda.',
        },
        {
          step: '02',
          title: 'Tentukan waktu mulai atau slot jam',
          description:
            'Peserta Holiday menyesuaikan waktu libur, sedangkan peserta General Class di Pare memilih salah satu dari 5 slot jam belajar.',
        },
        {
          step: '03',
          title: `Kirim pilihan ke form atau WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
          description:
            'Klik Pilih Paket Ini agar rincian program langsung terisi di form dan siap dikirim ke WhatsApp admin.',
        },
        {
          step: '04',
          title: 'Datang ke Jl. Flamboyan No. 128, Pare',
          description:
            'Konfirmasi tanggal masuk bersama admin, lalu mulai kelas tatap muka di lokasi HASHTAG English Course Pare.',
        },
      ],
    },
    faq: {
      title: 'Pertanyaan yang sering ditanyakan',
      subtitle:
        'Ringkasan fasilitas Modul, Kaos, Camp, jadwal Holiday dan General Class, pilihan jam Kelas SD, serta kontak resmi di Pare.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 800,
        alt: 'Modul belajar dan catatan peserta di ruang kelas HASHTAG.',
      },
      items: [
        {
          id: 'faq-tracks',
          question:
            'Apa perbedaan Program Holiday, Program Paket Umum, dan General Class (Tanpa Kost)?',
          answer:
            'Program Holiday (1, 2, dan 3 minggu) dan paket bulanan Program Paket Umum (1, 2, dan 3 bulan) sudah mencakup Modul, Kaos, dan Camp. General Class ditujukan untuk peserta di sekitar Pare, Kediri yang mengikuti kelas harian tatap muka tanpa kost.',
        },
        {
          id: 'faq-holiday-start',
          question: 'Kapan jadwal mulai untuk Program Holiday?',
          answer: `Waktu mulai pembelajaran Program Holiday menyesuaikan waktu libur peserta. Untuk Paket 3 Minggu atau pengaturan tanggal libur sekolah/kampus, silakan hubungi WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
        {
          id: 'faq-included',
          question:
            'Apa saja fasilitas yang termasuk pada Program Holiday dan Paket Bulanan?',
          answer:
            'Paket Holiday (1 dan 2 minggu) serta paket bulanan Program Paket Umum (1, 2, dan 3 bulan) sudah termasuk Modul belajar, Kaos HASHTAG, dan fasilitas Camp.',
        },
        {
          id: 'faq-general-slots',
          question:
            'Jam berapa saja jadwal General Class dan apakah tersedia kelas untuk anak SD?',
          answer:
            'General Class memiliki 5 slot jam belajar: 07:30 - 09:00 (Pagi awal), 09:30 - 11:00 (Pagi menjelang siang), 13:30 - 15:00 (Siang), 15:00 - 16:30 (Khusus Kelas SD), dan 18:30 - 20:00 (Malam).',
        },
        {
          id: 'faq-inquiry',
          question: 'Mengapa beberapa program menampilkan label Konsultasi Admin?',
          answer: `Holiday 3 Minggu, Speaking Class, Speaking for Job, serta seluruh 7 program General Class tanpa kost menyesuaikan target peserta dan jadwal, sehingga tarif pastinya dikonfirmasi langsung oleh admin di WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
        {
          id: 'faq-address-social',
          question:
            'Di mana alamat HASHTAG English Course Pare dan akun media sosial resminya?',
          answer: `Alamat kelas kami berada di ${OFFICIAL_ADDRESS}. Anda bisa menghubungi WhatsApp/telepon ${OFFICIAL_PHONE_LOCAL} (${OFFICIAL_WHATSAPP_NUMBER}), Facebook ${OFFICIAL_FACEBOOK}, atau Instagram ${OFFICIAL_INSTAGRAM}.`,
        },
      ],
    },
    booking: {
      title: 'Daftar program atau konsultasi lewat WhatsApp',
      intro: `Lengkapi data di bawah agar pilihan paket atau kelas Anda tersusun rapi sebelum dikirim ke WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
      selectedCardTitle: 'Ringkasan Pilihan Anda',
      syncBadge: 'Tersinkron dari kalkulator',
      estimateLabel: 'Estimasi biaya',
      inquiryValueLabel: 'Konsultasi Admin',
      studySlotSummaryLabel: 'Pilihan jam',
      addressLabel: 'Alamat Resmi',
      whatsappLabel: 'Phone / WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      helperText: 'Data juga tersimpan di perangkat ini sebelum Anda lanjut ke WhatsApp.',
      submitLabel: 'Siapkan Pesan WhatsApp',
      successHeadingPrefix: 'Ringkasan Pendaftaran Siap',
      successMessage: `Ringkasan pilihan Anda siap dikirim ke Contact Person resmi HASHTAG English Course Pare (${OFFICIAL_PHONE_LOCAL}).`,
      previewLabel: `Pesan siap kirim ke WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
      sendWhatsappLabel: 'Kirim via WhatsApp',
      copySummaryLabel: 'Salin Ringkasan',
      copiedLabel: 'Ringkasan Tersalin',
      resetLabel: 'Ubah atau Buat Pengajuan Baru',
      fields: {
        fullNameLabel: 'Nama lengkap',
        fullNamePlaceholder: 'Contoh: Raka Pratama',
        phoneLabel: 'Nomor WhatsApp aktif',
        phonePlaceholder: 'Contoh: 081234567890',
        emailLabel: 'Email aktif (opsional)',
        emailPlaceholder: 'Contoh: nama@email.com',
        intentLabel: 'Tujuan pengajuan',
        programLabel: 'Program atau paket pilihan',
        holidayGroupLabel: 'Program Holiday (Start menyesuaikan libur)',
        generalPackageGroupLabel: 'Program Paket Umum',
        generalClassGroupLabel: 'General Class - Pare, Kediri (Tanpa Kost)',
        participantsLabel: 'Jumlah peserta',
        studySlotLabel: 'Pilihan jam belajar',
        noteLabel: 'Catatan atau rencana masuk (opsional)',
        notePlaceholder:
          'Misal: mulai tanggal 20 Juni untuk Holiday 2 Minggu, atau ikut General Class jam 15:00 - 16:30',
      },
      intentOptions: [
        { value: 'holiday', label: 'Daftar Program Holiday' },
        { value: 'general-package', label: 'Daftar / Konsultasi Program Paket Umum' },
        {
          value: 'general-class',
          label: 'Daftar / Konsultasi General Class Pare (Tanpa Kost)',
        },
      ],
    },
    footer: {
      summary:
        'HASHTAG English Course Pare menyediakan Program Holiday, Program Paket Umum dengan Modul, Kaos, dan Camp, serta General Class harian tanpa kost di Pare, Kediri.',
      navigationHeading: 'Navigasi',
      contactHeading: 'Alamat & Kontak Resmi',
      addressLabel: 'Alamat',
      contactLabel: 'Phone / WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
    },
  },
  en: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'English Course Pare',
      primaryCtaLabel: 'Register on WhatsApp',
      phoneLocal: OFFICIAL_PHONE_LOCAL,
      whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
      whatsappUrl: OFFICIAL_WHATSAPP_BASE_URL,
      address: OFFICIAL_ADDRESS,
      facebook: OFFICIAL_FACEBOOK,
      instagram: OFFICIAL_INSTAGRAM,
      copyrightText: `© 2026 HASHTAG English Course Pare. ${OFFICIAL_ADDRESS}.`,
    },
    floatingWhatsapp: {
      label: 'Chat on WhatsApp',
      ariaLabel: `Chat directly on official HASHTAG WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
      defaultMessage: `Hello HASHTAG English Course Pare Admin (${OFFICIAL_PHONE_LOCAL}), I would like to ask about programs and class schedules.`,
    },
    navbar: {
      links: [
        { label: 'Method & Topics', href: '#metode' },
        { label: 'Packages & Pricing', href: '#paket' },
        { label: 'Schedule & Flow', href: '#jadwal' },
        { label: 'FAQ', href: '#faq' },
      ],
      desktopNavAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      openMenuAriaLabel: 'Open navigation menu',
      closeMenuAriaLabel: 'Close navigation menu',
      skipToContentLabel: 'Skip to main content',
    },
    hero: {
      headline: 'Learn English offline in Pare, Kediri.',
      subtext:
        'Choose a Holiday Program, General Package with camp, or non-boarding General Class in Pare, Kediri before registering.',
      primaryCta: 'Register on WhatsApp',
      secondaryCta: 'View Packages & Rates',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 806,
        alt: 'A group of students practicing English together in a bright HASHTAG classroom in Pare.',
      },
    },
    offlineMethod: {
      eyebrow: 'OFFLINE CLASSES IN PARE, KEDIRI',
      title: 'Learn face to face at your pace and goal',
      intro:
        'Many people memorize vocabulary from apps and still pause mid-sentence when someone speaks to them. In our offline classrooms in Tulungrejo, Pare, you practice face to face with teachers and classmates, with no mute button.',
      metrics: {
        capacityValue: '3 Tracks',
        capacityLabel: 'Holiday, General Package, Daily Class',
        durationValue: 'Module, Shirt, Camp',
        durationLabel: 'included in Holiday & Monthly plans',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 900,
        height: 604,
        alt: 'A teacher and students practicing pronunciation face to face at a discussion table.',
      },
      items: [
        {
          title: 'Direct conversation with classmates',
          description:
            'In Speaking and Speaking For Job classes, you practice conversation face to face so speaking becomes natural before work or study.',
        },
        {
          title: 'Daily Vocabulary and clear Pronunciation',
          description:
            'Daily words are memorized together in class alongside pronunciation practice so new vocabulary shows up faster in speech.',
        },
        {
          title: 'Grammar Finger Method and Grammar for Speaking',
          description:
            'Learn grammar formulas visually using the Finger Method for positive, negative, and question forms, or focus only on core patterns needed for speaking.',
        },
        {
          title: 'Camp packages or non-boarding daily classes',
          description:
            'Out-of-town students can pick Holiday or General Package plans with Module, T-shirt, and Camp, while Pare residents can join non-boarding General Class.',
        },
      ],
      coreTopicsTitle: '7 Core Programs & Focus Areas',
      coreTopicsSubtitle:
        'Offline class subjects at HASHTAG English Course Pare, from daily speaking drills to overseas job readiness and private scheduling.',
    },
    pricingSection: {
      title: 'Three program tracks and official pricing',
      subtitle:
        'Compare Program Holiday (1, 2, or 3 weeks), General Package Program (1, 2, or 3 months, Speaking Class, Speaking for Job), and non-boarding General Class in Pare.',
      trackStepLabel: '1. Choose Program Track',
      packageStepLabel: '2. Choose Package or Program',
      generalProgramsStepLabel: '2. Choose a General Class Program (7 Options)',
      participantsStepLabel: '3. Number of Participants',
      studySlotStepLabel: '3. Choose Preferred Study Slot',
      additionalSpeakingLabel: 'Standalone Speaking Classes (General Package)',
      tracks: {
        holiday: {
          shortLabel: 'Holiday',
          label: 'Holiday Program',
          badge: '1, 2 & 3 Weeks · Module, T-shirt, Camp',
          description:
            'Start dates adjust to your school or holiday break. Official brochure packages include Module, T-shirt, and Camp.',
          startNote: 'Start date adjusts to your holiday schedule.',
        },
        'general-package': {
          shortLabel: 'General Package',
          label: 'General Package',
          badge: '1, 2 & 3 Months + Speaking',
          description:
            'Monthly packages include Module, T-shirt, and Camp, alongside standalone Speaking Class and Speaking for Job options.',
        },
        'general-class': {
          shortLabel: 'General Class',
          label: 'General Class (Non-Boarding)',
          badge: '7 Programs · 5 Pare Time Slots',
          description:
            'Daily face-to-face classes without boarding or camp, for students in Pare, Kediri and surrounding areas with flexible study slots.',
          rateNote: `Non-boarding General Class fees are confirmed with admin on WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
      },
      inclusionLabel: 'Included',
      inclusionItemsText: 'Module, T-shirt, Camp',
      decreaseParticipantsLabel: 'Decrease participants',
      increaseParticipantsLabel: 'Increase participants',
      inquiryLabel: 'By Inquiry',
      generalCardCta: 'Select & Inquire',
      kidsSlotBadge: 'Elementary School Class (Kelas SD)',
      summaryLabels: {
        total: 'Total Package Cost',
        perParticipant: 'Rate per participant',
        perWeekLabel: 'Average per week',
        perMonthLabel: 'Average per month',
        weekUnit: 'week',
        monthUnit: 'month',
        savingsWeekLabel: 'Savings vs. 1-week rate',
        savingsMonthLabel: 'Savings vs. 1-month rate',
        savePrefix: 'Save',
        noSavingsLabel: 'Rp 0 (single-period rate)',
        included: 'Included',
        includedValue: 'Module, T-shirt, Camp',
        holidayStartLine: 'Start date adjusts to your holiday schedule.',
        sourceNote: `Official HASHTAG brochure rates. Confirm start dates on WhatsApp ${OFFICIAL_PHONE_LOCAL} (${OFFICIAL_WHATSAPP_NUMBER}).`,
        selectCta: 'Choose This Package',
        topicsCta: 'View Program Topics',
        whatsappCta: `Chat on WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
        inquiryNote: `Rates and schedules for this option are confirmed directly by admin on WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        inquiryCta: 'Inquire About This Option',
        chosenSlotLabel: 'Chosen time slot',
        generalMetaNote: 'Pare, Kediri (Non-Boarding) · Rates confirmed by admin',
      },
    },
    materialsDrawer: {
      title: 'Program Topics & Package Inclusions',
      description:
        'Overview of the 7 offline class programs at HASHTAG English Course Pare plus Holiday and Monthly inclusions.',
      closePanelAriaLabel: 'Close program topics panel',
      includedHeading: 'Holiday & Monthly Inclusions',
      includedDetail:
        'Holiday packages (1 & 2 weeks) and General Package monthly plans (1, 2, & 3 months) include your Module, HASHTAG T-shirt, and Camp.',
      topicsHeading: '7 Core Topics & General Class Programs',
      footerRateLabel: 'Current selection',
      selectCta: 'Choose This Package',
      inquiryCta: 'Inquire About This Option',
    },
    scheduleFlow: {
      title: 'Study time slots and registration flow',
      slotPanelTitle: 'General Class Study Slots (Pare, Non-Boarding)',
      slotPanelSubtitle:
        'For students in Pare, Kediri and nearby areas. Pick the daily slot that fits your routine:',
      kidsBadge: 'Elementary School Class (Kelas SD)',
      holidayNote: 'Holiday Program start dates adjust to your holiday break.',
      addressLabel: OFFICIAL_ADDRESS,
      whatsappActionLabel: `WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1000,
        height: 671,
        alt: 'A tidy face-to-face classroom with natural light.',
      },
      steps: [
        {
          step: '01',
          title: 'Choose a track and program',
          description:
            'Select Holiday Program, General Package, or non-boarding General Class in the calculator.',
        },
        {
          step: '02',
          title: 'Pick your start timing or time slot',
          description:
            'Holiday students align with their break dates; General Class students in Pare pick from 5 daily time slots.',
        },
        {
          step: '03',
          title: `Submit or message WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
          description:
            'Click Choose This Package to pre-fill the registration form and generate a ready-to-send WhatsApp message.',
        },
        {
          step: '04',
          title: 'Visit Jl. Flamboyan No. 128, Pare',
          description:
            'Confirm your start date with admin and begin face-to-face classes at HASHTAG English Course Pare.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle:
        'Short answers about Module, T-shirt, and Camp inclusions, Holiday and General Class schedules, the Elementary School slot, and official contacts in Pare.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 800,
        alt: 'A study module and notes in a HASHTAG classroom.',
      },
      items: [
        {
          id: 'faq-tracks',
          question:
            'What is the difference between Holiday Program, General Package, and General Class?',
          answer:
            'Holiday Program (1, 2, and 3 weeks) and monthly plans in General Package (1, 2, and 3 months) include Module, T-shirt, and Camp. General Class is for students around Pare, Kediri taking daily offline classes without boarding.',
        },
        {
          id: 'faq-holiday-start',
          question: 'When does the Holiday Program start?',
          answer: `Holiday Program start dates adjust to your holiday break. For the 3-Week package or custom break dates, message our admin on WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
        {
          id: 'faq-included',
          question: 'Are Module, T-shirt, and Camp included in Holiday and Monthly packages?',
          answer:
            'Yes. Official Holiday packages (1 and 2 weeks) and monthly packages in General Package (1, 2, and 3 months) include your Module, T-shirt, and Camp.',
        },
        {
          id: 'faq-general-slots',
          question:
            'What are the General Class time slots, and is there a class for elementary students?',
          answer:
            'General Class runs in 5 daily slots: 07:30 - 09:00 (Early morning), 09:30 - 11:00 (Late morning), 13:30 - 15:00 (Afternoon), 15:00 - 16:30 (Elementary School Class / Kelas SD), and 18:30 - 20:00 (Evening).',
        },
        {
          id: 'faq-inquiry',
          question: 'Why do some options show By Inquiry instead of a fixed price?',
          answer: `Holiday 3 Weeks, Speaking Class, Speaking for Job, and the 7 non-boarding General Class programs adapt to your learning goal and schedule, so rates are confirmed directly on WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
        },
        {
          id: 'faq-address-social',
          question:
            'Where is HASHTAG English Course Pare located, and what are your official social accounts?',
          answer: `Our classrooms are at ${OFFICIAL_ADDRESS}. Reach us on WhatsApp or phone at ${OFFICIAL_PHONE_LOCAL} (${OFFICIAL_WHATSAPP_NUMBER}), Facebook ${OFFICIAL_FACEBOOK}, and Instagram ${OFFICIAL_INSTAGRAM}.`,
        },
      ],
    },
    booking: {
      title: 'Register or ask about a class on WhatsApp',
      intro: `Fill in your details below to format your package or class choice before sending it to WhatsApp ${OFFICIAL_PHONE_LOCAL}.`,
      selectedCardTitle: 'Your selected option',
      syncBadge: 'Synced from calculator',
      estimateLabel: 'Estimated cost',
      inquiryValueLabel: 'By Inquiry',
      studySlotSummaryLabel: 'Study slot',
      addressLabel: 'Official Address',
      whatsappLabel: 'Phone / WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      helperText: 'A copy is saved on this device before you continue to WhatsApp.',
      submitLabel: 'Prepare WhatsApp Message',
      successHeadingPrefix: 'Registration Summary Ready',
      successMessage: `Your summary is ready to send to HASHTAG English Course Pare's official WhatsApp (${OFFICIAL_PHONE_LOCAL}).`,
      previewLabel: `Message ready for WhatsApp ${OFFICIAL_PHONE_LOCAL}`,
      sendWhatsappLabel: 'Send via WhatsApp',
      copySummaryLabel: 'Copy Summary',
      copiedLabel: 'Summary Copied',
      resetLabel: 'Edit or Start a New Request',
      fields: {
        fullNameLabel: 'Full name',
        fullNamePlaceholder: 'Example: Raka Pratama',
        phoneLabel: 'Active WhatsApp number',
        phonePlaceholder: 'Example: 081234567890',
        emailLabel: 'Active email (optional)',
        emailPlaceholder: 'Example: name@email.com',
        intentLabel: 'Request type',
        programLabel: 'Selected program or package',
        holidayGroupLabel: 'Holiday Program (Starts around your holiday break)',
        generalPackageGroupLabel: 'General Package Program',
        generalClassGroupLabel: 'General Class - Pare, Kediri (Non-Boarding)',
        participantsLabel: 'Number of participants',
        studySlotLabel: 'Preferred study slot',
        noteLabel: 'Notes or start date plan (optional)',
        notePlaceholder:
          'For example: starting June 20 for 2-Week Holiday, or General Class 15:00 - 16:30',
      },
      intentOptions: [
        { value: 'holiday', label: 'Register for Holiday Program' },
        { value: 'general-package', label: 'Register / Inquire on General Package Program' },
        {
          value: 'general-class',
          label: 'Register / Inquire on General Class Pare (Non-Boarding)',
        },
      ],
    },
    footer: {
      summary:
        'HASHTAG English Course Pare offers Holiday Programs, General Package plans with Module, T-shirt, and Camp, and daily non-boarding General Classes in Pare, Kediri.',
      navigationHeading: 'Navigation',
      contactHeading: 'Address & Official Contact',
      addressLabel: 'Address',
      contactLabel: 'Phone / WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
    },
  },
}

export function getSiteContent(lang: Lang): SiteContentBundle {
  return SITE_CONTENT[lang]
}
