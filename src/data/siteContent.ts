import {
  OFFICIAL_ADDRESS,
  OFFICIAL_FACEBOOK,
  OFFICIAL_INSTAGRAM,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_WHATSAPP_BASE_URL,
} from '@/lib/pricing'
import type { EnrollmentIntent, FaqItem } from '@/types/course'
import type { Lang } from '@/types/i18n'

export interface SiteContentBundle {
  siteInfo: {
    brandName: string
    brandSubtitle: string
    phoneDisplay: string
    whatsappBaseUrl: string
    address: string
    facebook: string
    instagram: string
    primaryCtaLabel: string
    copyrightText: string
  }
  floatingWhatsapp: {
    label: string
    ariaLabel: string
    defaultMessage: string
  }
  navbar: {
    links: Array<{ href: string; label: string }>
    skipToContentLabel: string
    desktopNavAriaLabel: string
    mobileNavAriaLabel: string
    openMenuAriaLabel: string
    closeMenuAriaLabel: string
    langSwitchLabelIdActive: string
    langSwitchLabelEnActive: string
  }
  hero: {
    headline: string
    subtext: string
    primaryCta: string
    secondaryCta: string
    image: {
      src: string
      width: number
      height: number
      alt: string
    }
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
    image: {
      src: string
      width: number
      height: number
      alt: string
    }
    items: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ]
    coreTopicsTitle: string
    coreTopicsSubtitle: string
  }
  pricingSection: {
    title: string
    subtitle: string
    trackStepLabel: string
    packageStepLabel: string
    generalProgramsStepLabel: string
    studySlotStepLabel: string
    participantsStepLabel: string
    decreaseParticipantsLabel: string
    increaseParticipantsLabel: string
    inclusionLabel: string
    inclusionItemsText: string
    additionalSpeakingLabel: string
    inquiryLabel: string
    generalCardCta: string
    kidsSlotBadge: string
    tracks: {
      holiday: {
        label: string
        shortLabel: string
        description: string
      }
      'general-package': {
        label: string
        shortLabel: string
        description: string
      }
      'general-class': {
        label: string
        shortLabel: string
        description: string
        rateNote: string
      }
    }
    summaryLabels: {
      total: string
      perParticipant: string
      perWeekLabel: string
      perMonthLabel: string
      weekUnit: string
      monthUnit: string
      savingsWeekLabel: string
      savingsMonthLabel: string
      noSavingsLabel: string
      savePrefix: string
      included: string
      includedValue: string
      sourceNote: string
      selectCta: string
      topicsCta: string
      whatsappCta: string
      chosenSlotLabel: string
      generalMetaNote: string
      inquiryNote: string
      inquiryCta: string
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
    steps: Array<{
      step: string
      title: string
      description: string
    }>
    slotPanelTitle: string
    slotPanelSubtitle: string
    kidsBadge: string
    holidayNote: string
    addressLabel: string
    whatsappActionLabel: string
    image: {
      src: string
      width: number
      height: number
      alt: string
    }
  }
  faq: {
    title: string
    subtitle: string
    image: {
      src: string
      width: number
      height: number
      alt: string
    }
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
    intentOptions: Array<{ value: EnrollmentIntent; label: string }>
    validation: {
      nameRequired: string
      nameTooShort: string
      nameTooLong: string
      phoneRequired: string
      phoneInvalid: string
      emailInvalid: string
      programRequired: string
      noteTooLong: string
      storageFailed: string
    }
    helperText: string
    submitLabel: string
    successHeadingPrefix: string
    successMessage: string
    previewLabel: string
    sendWhatsappLabel: string
    copySummaryLabel: string
    copiedLabel: string
    resetLabel: string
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
      phoneDisplay: OFFICIAL_PHONE_DISPLAY,
      whatsappBaseUrl: OFFICIAL_WHATSAPP_BASE_URL,
      address: OFFICIAL_ADDRESS,
      facebook: OFFICIAL_FACEBOOK,
      instagram: OFFICIAL_INSTAGRAM,
      primaryCtaLabel: 'Daftar via WhatsApp',
      copyrightText: '© 2026 HASHTAG English Course Pare.',
    },
    floatingWhatsapp: {
      label: 'Chat WhatsApp',
      ariaLabel: `Chat WhatsApp admin HASHTAG ${OFFICIAL_PHONE_DISPLAY}`,
      defaultMessage:
        'Halo Admin HASHTAG English Course Pare, saya ingin menanyakan informasi program dan pendaftaran.',
    },
    navbar: {
      links: [
        { href: '#metode', label: 'Metode & Materi' },
        { href: '#paket', label: 'Paket & Harga' },
        { href: '#jadwal', label: 'Jam & Alur' },
        { href: '#faq', label: 'FAQ' },
      ],
      skipToContentLabel: 'Lewati ke konten utama',
      desktopNavAriaLabel: 'Navigasi utama',
      mobileNavAriaLabel: 'Navigasi mobile',
      openMenuAriaLabel: 'Buka menu navigasi',
      closeMenuAriaLabel: 'Tutup menu navigasi',
      langSwitchLabelIdActive: 'Ganti bahasa ke English',
      langSwitchLabelEnActive: 'Switch language to Bahasa Indonesia',
    },
    hero: {
      headline: 'Kursus bahasa Inggris tatap muka di Pare, Kediri.',
      subtext:
        'Pilih Program Holiday, Paket Umum dengan camp, atau General Class tanpa kost, lalu cek biayanya.',
      primaryCta: 'Daftar via WhatsApp',
      secondaryCta: 'Lihat Paket & Biaya',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 900,
        alt: 'Suasana diskusi kelompok pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.',
      },
    },
    offlineMethod: {
      eyebrow: 'KELAS OFFLINE PARE, KEDIRI',
      title: 'Belajar tatap muka sesuai target Anda',
      intro:
        'Di kelas tatap muka HASHTAG di Tulungrejo, Pare, Anda langsung berlatih bicara bersama pengajar dan teman sekelas.',
      metrics: {
        capacityValue: '3 Jalur',
        capacityLabel: 'Holiday, Paket Umum, General Class',
        durationValue: 'Modul, Kaos, Camp',
        durationLabel: 'termasuk di Holiday & Bulanan',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 1000,
        height: 600,
        alt: 'Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.',
      },
      items: [
        {
          title: 'Bicara langsung di kelas',
          description: 'Latihan conversation tatap muka agar berani merespons tanpa ragu.',
        },
        {
          title: 'Daily Vocabulary & Pronunciation',
          description: 'Hafalan kosakata harian bersama di kelas disertai pembetulan pelafalan.',
        },
        {
          title: 'Grammar Finger Method',
          description:
            'Pola kalimat positif, negatif, dan tanya dipahami cepat lewat Metode Jari.',
        },
        {
          title: 'Grammar for Speaking',
          description: 'Fokus rumus grammar inti yang langsung dipakai untuk berbicara.',
        },
      ],
      coreTopicsTitle: '7 Fokus Materi & Kelas HASHTAG',
      coreTopicsSubtitle:
        'Tujuh materi dan kelas tatap muka di HASHTAG English Course Pare.',
    },
    pricingSection: {
      title: 'Pilih jalur program dan hitung biayanya',
      subtitle:
        'Bandingkan Program Holiday, Program Paket Umum, atau General Class tanpa kost di Pare.',
      trackStepLabel: '1. Pilih Jalur Program',
      packageStepLabel: '2. Pilih Paket atau Program',
      generalProgramsStepLabel: '2. Pilih Program General Class (7 Pilihan)',
      studySlotStepLabel: '3. Pilih Jam Belajar',
      participantsStepLabel: '3. Jumlah Peserta',
      decreaseParticipantsLabel: 'Kurangi jumlah peserta',
      increaseParticipantsLabel: 'Tambah jumlah peserta',
      inclusionLabel: 'Sudah termasuk',
      inclusionItemsText: 'Modul, Kaos, Camp',
      additionalSpeakingLabel: 'Kelas Speaking Tambahan (Paket Umum)',
      inquiryLabel: 'Konsultasi Admin',
      generalCardCta: 'Pilih Program Ini',
      kidsSlotBadge: 'Khusus Kelas SD',
      tracks: {
        holiday: {
          label: 'Program Holiday',
          shortLabel: 'Holiday',
          description:
            'Mulai pembelajaran menyesuaikan waktu libur peserta. Sudah termasuk Modul, Kaos, dan Camp.',
        },
        'general-package': {
          label: 'Program Paket Umum',
          shortLabel: 'Paket Umum',
          description:
            'Paket bulanan resmi sudah termasuk Modul, Kaos, dan Camp, plus kelas khusus Speaking.',
        },
        'general-class': {
          label: 'General Class (Tanpa Kost)',
          shortLabel: 'General Class',
          description:
            'Kelas tatap muka harian tanpa asrama/kost untuk area Pare, Kediri dan sekitarnya.',
          rateNote: '7 Program · 5 Slot Jam',
        },
      },
      summaryLabels: {
        total: 'Total Biaya Paket',
        perParticipant: 'Harga per peserta',
        perWeekLabel: 'Rata-rata per minggu',
        perMonthLabel: 'Rata-rata per bulan',
        weekUnit: 'minggu',
        monthUnit: 'bulan',
        savingsWeekLabel: 'Hemat dibanding paket 1 minggu',
        savingsMonthLabel: 'Hemat dibanding paket 1 bulan',
        noSavingsLabel: 'Rp 0',
        savePrefix: 'Hemat',
        included: 'Sudah termasuk',
        includedValue: 'Modul, Kaos, Camp',
        sourceNote:
          'Tarif resmi brosur HASHTAG. Konfirmasi tanggal masuk lewat WhatsApp admin.',
        selectCta: 'Pilih Paket Ini',
        topicsCta: 'Lihat 7 Materi',
        whatsappCta: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
        chosenSlotLabel: 'Pilihan jam',
        generalMetaNote: 'Area Pare, Kediri (Tanpa Kost)',
        inquiryNote:
          'Tarif dan jadwal untuk pilihan ini dikonfirmasi lewat WhatsApp admin.',
        inquiryCta: 'Pilih & Isi Form',
      },
    },
    materialsDrawer: {
      title: '7 Fokus Materi & Fasilitas Paket',
      description:
        'Materi tatap muka di HASHTAG English Course Pare serta fasilitas paket Holiday dan Paket Umum.',
      closePanelAriaLabel: 'Tutup panel materi',
      includedHeading: 'Fasilitas Paket Holiday (1-2 Minggu) & Paket Umum (1-3 Bulan)',
      includedDetail:
        'Paket utama sudah mencakup Modul belajar, Kaos resmi HASHTAG, dan asrama Camp.',
      topicsHeading: 'Daftar 7 Fokus Materi & Kelas',
      footerRateLabel: 'Pilihan aktif',
      selectCta: 'Pilih Paket Ini',
      inquiryCta: 'Pilih & Isi Form',
    },
    scheduleFlow: {
      title: 'Pilihan jam belajar dan alur daftar',
      steps: [
        {
          step: '01',
          title: 'Pilih jalur & paket',
          description:
            'Tentukan Program Holiday, Paket Umum, atau General Class di kalkulator.',
        },
        {
          step: '02',
          title: 'Atur jadwal atau slot jam',
          description:
            'Pilih durasi paket atau salah satu dari lima slot jam Pare.',
        },
        {
          step: '03',
          title: 'Kirim ke WhatsApp admin',
          description:
            'Tekan Pilih Paket Ini untuk menyiapkan pesan daftar ke admin.',
        },
        {
          step: '04',
          title: 'Mulai kelas di Pare',
          description:
            'Konfirmasi tanggal masuk lalu datang ke ruang kelas HASHTAG.',
        },
      ],
      slotPanelTitle: 'Jam Belajar General Class (Pare, Tanpa Kost)',
      slotPanelSubtitle:
        'Pilih slot harian yang sesuai untuk peserta di area Pare, Kediri:',
      kidsBadge: 'Khusus Kelas SD',
      holidayNote: 'Program Holiday mulai menyesuaikan waktu libur peserta.',
      addressLabel: OFFICIAL_ADDRESS,
      whatsappActionLabel: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1200,
        height: 500,
        alt: 'Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami.',
      },
    },
    faq: {
      title: 'Pertanyaan yang sering ditanyakan',
      subtitle:
        'Jawaban singkat soal isi paket, jam kelas SD, tarif konsultasi, dan lokasi di Pare.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 600,
        alt: 'Modul belajar dan catatan peserta di ruang kelas HASHTAG.',
      },
      items: [
        {
          id: 'faq-difference',
          question: 'Apa beda Program Holiday, Paket Umum, dan General Class?',
          answer:
            'Holiday dan Paket Umum bulanan sudah mencakup Modul, Kaos, dan Camp. General Class adalah kelas harian tanpa kost khusus area Pare, Kediri.',
        },
        {
          id: 'faq-holiday-start',
          question: 'Kapan jadwal mulai untuk Program Holiday?',
          answer: `Tanggal masuk mengikuti jadwal libur sekolah atau kuliah Anda. Konsultasikan tanggal mulai atau Paket 3 Minggu ke WhatsApp ${OFFICIAL_PHONE_DISPLAY}.`,
        },
        {
          id: 'faq-inclusions',
          question: 'Apakah paket Holiday dan Bulanan sudah termasuk camp?',
          answer:
            'Ya, Holiday 1-2 Minggu dan Paket Umum 1-3 Bulan sudah termasuk Modul, Kaos, dan Camp.',
        },
        {
          id: 'faq-general-slots',
          question: 'Jam berapa jadwal General Class dan Kelas SD?',
          answer:
            'Tersedia lima slot harian: 07:30 - 09:00, 09:30 - 11:00, 13:30 - 15:00, 15:00 - 16:30 (Khusus Kelas SD), dan 18:30 - 20:00.',
        },
        {
          id: 'faq-inquiry',
          question: 'Mengapa ada program berlabel Konsultasi Admin?',
          answer: `Holiday 3 Minggu, Speaking Class, Speaking for Job, dan General Class tanpa kost menyesuaikan kebutuhan peserta, sehingga biayanya dikonfirmasi di WhatsApp ${OFFICIAL_PHONE_DISPLAY}.`,
        },
        {
          id: 'faq-address-social',
          question: 'Di mana alamat HASHTAG dan media sosial resminya?',
          answer: `Alamat kelas berada di ${OFFICIAL_ADDRESS}. Kontak resmi tersedia di WhatsApp ${OFFICIAL_PHONE_DISPLAY}, Facebook ${OFFICIAL_FACEBOOK}, dan Instagram ${OFFICIAL_INSTAGRAM}.`,
        },
      ],
    },
    booking: {
      title: 'Siapkan pendaftaran ke WhatsApp',
      intro:
        'Lengkapi data di bawah agar ringkasan pilihan Anda siap dikirim ke WhatsApp admin.',
      selectedCardTitle: 'Ringkasan Pilihan Anda',
      syncBadge: 'Dari kalkulator',
      estimateLabel: 'Estimasi biaya',
      inquiryValueLabel: 'Konsultasi Admin',
      studySlotSummaryLabel: 'Pilihan jam',
      addressLabel: 'Alamat Pare',
      whatsappLabel: 'WhatsApp Admin',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      fields: {
        fullNameLabel: 'Nama lengkap',
        fullNamePlaceholder: 'Contoh: Raka Pratama',
        phoneLabel: 'Nomor WhatsApp aktif',
        phonePlaceholder: 'Contoh: 081234567890',
        emailLabel: 'Email aktif (opsional)',
        emailPlaceholder: 'Contoh: nama@email.com',
        intentLabel: 'Tujuan pengajuan',
        programLabel: 'Program atau paket pilihan',
        holidayGroupLabel: 'Program Holiday',
        generalPackageGroupLabel: 'Program Paket Umum',
        generalClassGroupLabel: 'General Class (Pare, Tanpa Kost)',
        participantsLabel: 'Jumlah peserta',
        studySlotLabel: 'Pilihan jam belajar',
        noteLabel: 'Catatan tambahan (opsional)',
        notePlaceholder: 'Misal: rencana tanggal masuk atau pertanyaan jadwal',
      },
      intentOptions: [
        { value: 'holiday', label: 'Daftar Program Holiday' },
        { value: 'general-package', label: 'Daftar / Konsultasi Program Paket Umum' },
        {
          value: 'general-class',
          label: 'Daftar / Konsultasi General Class Pare (Tanpa Kost)',
        },
      ],
      validation: {
        nameRequired: 'Nama lengkap wajib diisi.',
        nameTooShort: 'Nama minimal 2 karakter.',
        nameTooLong: 'Nama maksimal 80 karakter.',
        phoneRequired: 'Nomor WhatsApp aktif wajib diisi.',
        phoneInvalid:
          'Gunakan format nomor HP Indonesia yang valid (contoh: 081234567890).',
        emailInvalid: 'Format email belum valid.',
        programRequired: 'Pilih salah satu program terlebih dahulu.',
        noteTooLong: 'Catatan maksimal 400 karakter.',
        storageFailed: 'Gagal menyimpan ringkasan di perangkat ini. Silakan coba ulang.',
      },
      helperText: 'Ringkasan tersimpan di peramban sebelum membuka WhatsApp.',
      submitLabel: 'Siapkan Pesan WhatsApp',
      successHeadingPrefix: 'Ringkasan Siap Dikirim',
      successMessage:
        'Ringkasan pilihan Anda siap dikirim ke WhatsApp admin HASHTAG.',
      previewLabel: 'Pratinjau pesan WhatsApp',
      sendWhatsappLabel: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
      copySummaryLabel: 'Salin Ringkasan',
      copiedLabel: 'Ringkasan Tersalin',
      resetLabel: 'Ubah Pilihan',
    },
    footer: {
      summary:
        'HASHTAG English Course Pare menyediakan Program Holiday, Paket Umum (+Camp), dan General Class tanpa kost di Pare, Kediri.',
      navigationHeading: 'Navigasi',
      contactHeading: 'Alamat & Kontak',
      addressLabel: 'Alamat',
      contactLabel: 'WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
    },
  },
  en: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'English Course Pare',
      phoneDisplay: OFFICIAL_PHONE_DISPLAY,
      whatsappBaseUrl: OFFICIAL_WHATSAPP_BASE_URL,
      address: OFFICIAL_ADDRESS,
      facebook: OFFICIAL_FACEBOOK,
      instagram: OFFICIAL_INSTAGRAM,
      primaryCtaLabel: 'Register on WhatsApp',
      copyrightText: '© 2026 HASHTAG English Course Pare.',
    },
    floatingWhatsapp: {
      label: 'Chat WhatsApp',
      ariaLabel: `Chat with HASHTAG admin on WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
      defaultMessage:
        'Hello HASHTAG English Course Pare Admin, I would like to ask about programs and registration.',
    },
    navbar: {
      links: [
        { href: '#metode', label: 'Method & Topics' },
        { href: '#paket', label: 'Packages & Pricing' },
        { href: '#jadwal', label: 'Slots & Flow' },
        { href: '#faq', label: 'FAQ' },
      ],
      skipToContentLabel: 'Skip to main content',
      desktopNavAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      openMenuAriaLabel: 'Open navigation menu',
      closeMenuAriaLabel: 'Close navigation menu',
      langSwitchLabelIdActive: 'Ganti bahasa ke English',
      langSwitchLabelEnActive: 'Switch language to Bahasa Indonesia',
    },
    hero: {
      headline: 'Learn English offline in Pare, Kediri.',
      subtext:
        'Pick Holiday, General Package with camp, or non-boarding General Class, then check rates and slots.',
      primaryCta: 'Register on WhatsApp',
      secondaryCta: 'View Packages & Rates',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 900,
        alt: 'A group of students practicing English together in a bright HASHTAG classroom in Pare.',
      },
    },
    offlineMethod: {
      eyebrow: 'OFFLINE CLASSES IN PARE, KEDIRI',
      title: 'Learn face to face toward your goal',
      intro:
        "In HASHTAG's offline classrooms in Tulungrejo, Pare, you practice speaking directly with teachers and classmates.",
      metrics: {
        capacityValue: '3 Tracks',
        capacityLabel: 'Holiday, General Package, General Class',
        durationValue: 'Module, Shirt, Camp',
        durationLabel: 'included in Holiday & Monthly plans',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 1000,
        height: 600,
        alt: 'A teacher and students practicing pronunciation face to face at a discussion table.',
      },
      items: [
        {
          title: 'Direct speaking in class',
          description:
            'Face-to-face conversation drills so you respond naturally without hesitation.',
        },
        {
          title: 'Daily Vocabulary & Pronunciation',
          description:
            'Daily words memorized together in class alongside clear pronunciation practice.',
        },
        {
          title: 'Grammar Finger Method',
          description:
            'Positive, negative, and question patterns made easy with the Finger Method.',
        },
        {
          title: 'Grammar for Speaking',
          description: 'Core grammar formulas focused directly on everyday speech.',
        },
      ],
      coreTopicsTitle: '7 Core Programs & Topics',
      coreTopicsSubtitle:
        'Seven offline subjects and class tracks at HASHTAG English Course Pare.',
    },
    pricingSection: {
      title: 'Choose a program track and check rates',
      subtitle:
        'Compare Holiday Program, General Package, or non-boarding General Class in Pare.',
      trackStepLabel: '1. Choose Program Track',
      packageStepLabel: '2. Choose Package or Program',
      generalProgramsStepLabel: '2. Choose General Class Program (7 Options)',
      studySlotStepLabel: '3. Choose Study Slot',
      participantsStepLabel: '3. Number of Participants',
      decreaseParticipantsLabel: 'Decrease participants',
      increaseParticipantsLabel: 'Increase participants',
      inclusionLabel: 'Included',
      inclusionItemsText: 'Module, T-shirt, Camp',
      additionalSpeakingLabel: 'Additional Speaking Programs (General Package)',
      inquiryLabel: 'By Inquiry',
      generalCardCta: 'Select Program',
      kidsSlotBadge: 'Elementary School Class (Kelas SD)',
      tracks: {
        holiday: {
          label: 'Holiday Program',
          shortLabel: 'Holiday',
          description:
            'Start date adjusts to your holiday break. Includes Module, T-shirt, and Camp.',
        },
        'general-package': {
          label: 'General Package',
          shortLabel: 'General Pkg',
          description:
            'Monthly plans include Module, T-shirt, and Camp, plus standalone Speaking tracks.',
        },
        'general-class': {
          label: 'General Class (Non-Boarding)',
          shortLabel: 'General Class',
          description:
            'Daily offline classes without boarding for students around Pare, Kediri.',
          rateNote: '7 Programs · 5 Time Slots',
        },
      },
      summaryLabels: {
        total: 'Total Package Cost',
        perParticipant: 'Rate per participant',
        perWeekLabel: 'Average per week',
        perMonthLabel: 'Average per month',
        weekUnit: 'week',
        monthUnit: 'month',
        savingsWeekLabel: 'Savings vs. 1-week rate',
        savingsMonthLabel: 'Savings vs. 1-month rate',
        noSavingsLabel: 'Rp 0',
        savePrefix: 'Save',
        included: 'Included',
        includedValue: 'Module, T-shirt, Camp',
        sourceNote:
          'Official HASHTAG brochure rates. Confirm your start date with WhatsApp admin.',
        selectCta: 'Choose This Package',
        topicsCta: 'View 7 Topics',
        whatsappCta: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
        chosenSlotLabel: 'Chosen time slot',
        generalMetaNote: 'Pare, Kediri (Non-Boarding)',
        inquiryNote:
          'Rates and schedules for this option are confirmed by WhatsApp admin.',
        inquiryCta: 'Select & Fill Form',
      },
    },
    materialsDrawer: {
      title: '7 Core Programs & Package Inclusions',
      description:
        'Offline subjects at HASHTAG English Course Pare plus Holiday and General Package inclusions.',
      closePanelAriaLabel: 'Close panel',
      includedHeading: 'Included in Holiday (1-2 Weeks) & Monthly Packages (1-3 Months)',
      includedDetail:
        'Priced brochure packages include study Module, official HASHTAG T-shirt, and Camp.',
      topicsHeading: '7 Core Programs & Topics',
      footerRateLabel: 'Active selection',
      selectCta: 'Choose This Package',
      inquiryCta: 'Select & Fill Form',
    },
    scheduleFlow: {
      title: 'Study slots and registration flow',
      steps: [
        {
          step: '01',
          title: 'Choose track and package',
          description:
            'Pick Holiday, General Package, or General Class in the calculator.',
        },
        {
          step: '02',
          title: 'Set timing or time slot',
          description:
            'Select a package length or one of five Pare time slots.',
        },
        {
          step: '03',
          title: 'Send to WhatsApp admin',
          description:
            'Click Choose This Package to prepare your registration message.',
        },
        {
          step: '04',
          title: 'Start class in Pare',
          description:
            'Confirm your start date and attend class at HASHTAG.',
        },
      ],
      slotPanelTitle: 'General Class Study Slots (Pare, Non-Boarding)',
      slotPanelSubtitle: 'Pick a daily slot that fits your routine in Pare, Kediri:',
      kidsBadge: 'Elementary School Class (Kelas SD)',
      holidayNote: 'Holiday Program start dates adjust to your break.',
      addressLabel: OFFICIAL_ADDRESS,
      whatsappActionLabel: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1200,
        height: 500,
        alt: 'A tidy face-to-face classroom with natural light.',
      },
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle:
        'Quick answers on inclusions, Elementary School slots, inquiry rates, and our Pare location.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 600,
        alt: 'A study module and notes in a HASHTAG classroom.',
      },
      items: [
        {
          id: 'faq-difference',
          question:
            'What is the difference between Holiday Program, General Package, and General Class?',
          answer:
            'Holiday and monthly General Package plans include Module, T-shirt, and Camp. General Class is a daily non-boarding class around Pare, Kediri.',
        },
        {
          id: 'faq-holiday-start',
          question: 'When does the Holiday Program start?',
          answer: `Start dates follow your school or campus holiday schedule. Message WhatsApp ${OFFICIAL_PHONE_DISPLAY} for the 3-Week package or specific break dates.`,
        },
        {
          id: 'faq-inclusions',
          question: 'Do Holiday and Monthly packages include camp?',
          answer:
            'Yes. Holiday 1-2 Weeks and General Package 1-3 Months include Module, T-shirt, and Camp.',
        },
        {
          id: 'faq-general-slots',
          question: 'What are the General Class and Elementary School time slots?',
          answer:
            'Five daily slots run at 07:30 - 09:00, 09:30 - 11:00, 13:30 - 15:00, 15:00 - 16:30 (Elementary School Class / Kelas SD), and 18:30 - 20:00.',
        },
        {
          id: 'faq-inquiry',
          question: 'Why are some programs labeled By Inquiry?',
          answer: `Holiday 3 Weeks, Speaking Class, Speaking for Job, and non-boarding General Class adapt to your goal and schedule, so rates are confirmed on WhatsApp ${OFFICIAL_PHONE_DISPLAY}.`,
        },
        {
          id: 'faq-address-social',
          question: 'Where is HASHTAG located, and what are your social accounts?',
          answer: `Our classrooms are at ${OFFICIAL_ADDRESS}. Reach us on WhatsApp ${OFFICIAL_PHONE_DISPLAY}, Facebook ${OFFICIAL_FACEBOOK}, and Instagram ${OFFICIAL_INSTAGRAM}.`,
        },
      ],
    },
    booking: {
      title: 'Prepare your WhatsApp registration',
      intro:
        'Fill in your details below to prepare your selection for WhatsApp admin.',
      selectedCardTitle: 'Your selected option',
      syncBadge: 'From calculator',
      estimateLabel: 'Estimated cost',
      inquiryValueLabel: 'By Inquiry',
      studySlotSummaryLabel: 'Study slot',
      addressLabel: 'Pare Address',
      whatsappLabel: 'WhatsApp Admin',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      fields: {
        fullNameLabel: 'Full name',
        fullNamePlaceholder: 'Example: Raka Pratama',
        phoneLabel: 'Active WhatsApp number',
        phonePlaceholder: 'Example: 081234567890',
        emailLabel: 'Active email (optional)',
        emailPlaceholder: 'Example: name@email.com',
        intentLabel: 'Request type',
        programLabel: 'Selected program or package',
        holidayGroupLabel: 'Holiday Program',
        generalPackageGroupLabel: 'General Package Program',
        generalClassGroupLabel: 'General Class (Pare, Non-Boarding)',
        participantsLabel: 'Number of participants',
        studySlotLabel: 'Preferred study slot',
        noteLabel: 'Additional notes (optional)',
        notePlaceholder: 'For example: preferred start date or schedule question',
      },
      intentOptions: [
        { value: 'holiday', label: 'Register for Holiday Program' },
        { value: 'general-package', label: 'Register / Inquire on General Package' },
        {
          value: 'general-class',
          label: 'Register / Inquire on General Class Pare (Non-Boarding)',
        },
      ],
      validation: {
        nameRequired: 'Full name is required.',
        nameTooShort: 'Name must be at least 2 characters.',
        nameTooLong: 'Name must be 80 characters or fewer.',
        phoneRequired: 'An active WhatsApp number is required.',
        phoneInvalid:
          'Use a valid Indonesian mobile number (example: 081234567890). The +62 format also works.',
        emailInvalid: 'This email format looks invalid.',
        programRequired: 'Please choose a program first.',
        noteTooLong: 'Notes must be 400 characters or fewer.',
        storageFailed:
          'We could not save your summary on this device. Please try again.',
      },
      helperText: 'Saved locally in your browser before opening WhatsApp.',
      submitLabel: 'Prepare WhatsApp Message',
      successHeadingPrefix: 'Summary Ready',
      successMessage:
        'Your summary is saved and ready to send to HASHTAG WhatsApp admin.',
      previewLabel: 'WhatsApp message preview',
      sendWhatsappLabel: `Chat WhatsApp ${OFFICIAL_PHONE_DISPLAY}`,
      copySummaryLabel: 'Copy Summary',
      copiedLabel: 'Summary Copied',
      resetLabel: 'Change Selection',
    },
    footer: {
      summary:
        'HASHTAG English Course Pare offers Holiday, General Package (+Camp), and non-boarding General Class in Pare, Kediri.',
      navigationHeading: 'Navigation',
      contactHeading: 'Address & Contact',
      addressLabel: 'Address',
      contactLabel: 'WhatsApp',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
    },
  },
}

export function getSiteContent(lang: Lang): SiteContentBundle {
  return SITE_CONTENT[lang]
}
