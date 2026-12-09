import { OFFICIAL_WHATSAPP_BASE_URL, OFFICIAL_WHATSAPP_NUMBER } from '@/lib/pricing'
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
    whatsappNumber: string
    whatsappUrl: string
    addressPlaceholder: string
    hoursPlaceholder: string
    copyrightText: string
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
    coreMaterialsTitle: string
    coreMaterialsSubtitle: string
  }
  pricingSection: {
    title: string
    subtitle: string
    trackStepLabel: string
    durationStepLabel: string
    participantsStepLabel: string
    otherProgramsStepLabel: string
    tracks: {
      holiday: { shortLabel: string; label: string; badge: string; description: string }
      monthly: { shortLabel: string; label: string; badge: string; description: string }
      other: { shortLabel: string; label: string; badge: string; description: string }
    }
    inclusionLabel: string
    inclusionItemsText: string
    participantUnit: string
    decreaseParticipantsLabel: string
    increaseParticipantsLabel: string
    otherPriceLabel: string
    otherCardCta: string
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
      sourceNote: string
      selectCta: string
      materialsCta: string
      whatsappCta: string
      otherNote: string
      otherSelectCta: string
    }
  }
  materialsDrawer: {
    title: string
    description: string
    closePanelAriaLabel: string
    includedHeading: string
    includedDetail: string
    materialsHeading: string
    footerRateLabel: string
    selectCta: string
    otherSelectCta: string
  }
  scheduleFlow: {
    title: string
    infoPanelTitle: string
    scheduleNote: string
    locationNote: string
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
    participantUnit: string
    officialWhatsappPrefix: string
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
      monthlyGroupLabel: string
      otherGroupLabel: string
      participantsLabel: string
      studyTimeLabel: string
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
    hoursLabel: string
  }
}

const SITE_CONTENT: Record<Lang, SiteContentBundle> = {
  id: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'Kursus Bahasa Inggris Offline',
      primaryCtaLabel: 'Daftar via WhatsApp',
      whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
      whatsappUrl: OFFICIAL_WHATSAPP_BASE_URL,
      addressPlaceholder: '[Alamat cabang HASHTAG menyusul]',
      hoursPlaceholder: 'Menyesuaikan jadwal kelas (konfirmasi via admin)',
      copyrightText: '© 2026 HASHTAG. Seluruh rincian paket mengikuti brosur resmi HASHTAG.',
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
      headline: 'Belajar bahasa Inggris offline di kelas dan camp.',
      subtext:
        'Pilih Holiday atau Monthly Program lengkap dengan modul, kaos, dan camp. Cek biaya resmi sebelum daftar via WhatsApp.',
      primaryCta: 'Daftar via WhatsApp',
      secondaryCta: 'Hitung Biaya Paket',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 806,
        alt: 'Suasana diskusi kelompok pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.',
      },
    },
    offlineMethod: {
      eyebrow: 'KELAS TATAP MUKA & CAMP',
      title: 'Alasan belajar di ruang kelas dan camp lebih cepat terasa',
      intro:
        'Banyak orang sudah menghafal kosakata dari aplikasi, tetapi tetap berhenti di tengah kalimat saat diajak berbicara. Di kelas offline dan camp HASHTAG, Anda berlatih langsung bersama pengajar dan teman sekelas tanpa tombol mute.',
      metrics: {
        capacityValue: '9 Materi',
        capacityLabel: 'materi inti terstruktur',
        durationValue: 'Modul, Kaos, Camp',
        durationLabel: 'sudah termasuk di paket utama',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 900,
        height: 604,
        alt: 'Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.',
      },
      items: [
        {
          title: 'Latihan bicara dan praktik langsung',
          description:
            'Pengajar mendengar langsung pelafalan dan susunan kalimat Anda di kelas, lalu membetulkannya saat itu juga.',
        },
        {
          title: 'Study Club dan lingkungan camp',
          description:
            'Di luar jam materi utama, Anda tetap punya teman berlatih melalui Study Club dan suasana camp di Holiday maupun Monthly Program.',
        },
        {
          title: 'Grammar For Speaking dan Finger Method',
          description:
            'Tata bahasa dilatih lewat contoh kalimat lisan dan bantuan visual Finger Method agar pola kalimat lebih mudah diingat.',
        },
        {
          title: 'Modul cetak dan fasilitas paket',
          description:
            'Holiday Program dan Monthly Program sudah mencakup Modul belajar, Kaos HASHTAG, dan fasilitas Camp tanpa biaya tambahan untuk perlengkapan tersebut.',
        },
      ],
      coreMaterialsTitle: '9 Materi Inti HASHTAG',
      coreMaterialsSubtitle:
        'Materi yang menjadi fokus latihan di kelas reguler untuk membangun kosakata, keberanian bicara, hingga persiapan TOEFL.',
    },
    pricingSection: {
      title: 'Paket resmi HASHTAG dan kalkulator biaya',
      subtitle:
        'Bandingkan Holiday Program (1 atau 2 minggu) dan Monthly Program (1, 2, atau 3 bulan), hitung total biaya sesuai jumlah peserta, atau pilih Program Lainnya untuk konsultasi admin.',
      trackStepLabel: '1. Pilih Kategori Program',
      durationStepLabel: '2. Pilih Durasi Paket',
      participantsStepLabel: '3. Jumlah Peserta',
      otherProgramsStepLabel: '2. Pilih Program Khusus (4 Pilihan)',
      tracks: {
        holiday: {
          shortLabel: 'Holiday',
          label: 'Holiday Program',
          badge: '1 & 2 Minggu · Modul, Kaos, Camp',
          description:
            'Program intensif jangka pendek selama masa liburan. Sudah termasuk Modul, Kaos, dan Camp.',
        },
        monthly: {
          shortLabel: 'Monthly',
          label: 'Monthly Program',
          badge: '1, 2 & 3 Bulan · Modul, Kaos, Camp',
          description:
            'Program belajar bulanan dengan pendampingan materi lebih panjang. Sudah termasuk Modul, Kaos, dan Camp.',
        },
        other: {
          shortLabel: 'Lainnya',
          label: 'Program Lainnya',
          badge: '4 Program Khusus · Konsultasi Admin',
          description:
            'Keempat program khusus di bawah menyesuaikan target dan jadwal peserta. Rincian biaya dikonsultasikan langsung bersama admin.',
        },
      },
      inclusionLabel: 'Sudah termasuk',
      inclusionItemsText: 'Modul, Kaos, Camp',
      participantUnit: 'orang',
      decreaseParticipantsLabel: 'Kurangi jumlah peserta',
      increaseParticipantsLabel: 'Tambah jumlah peserta',
      otherPriceLabel: 'Konsultasi Admin',
      otherCardCta: 'Konsultasi Program Ini',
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
        sourceNote: `Angka sesuai brosur resmi HASHTAG. Konfirmasi jadwal masuk dan kuota kelas lewat WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}.`,
        selectCta: 'Pilih Paket Ini',
        materialsCta: 'Lihat 9 Materi Inti',
        whatsappCta: `Chat WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}`,
        otherNote: `Biaya Speaking For Job, English For Kid, Private Class, dan Micro Teaching Class menyesuaikan kebutuhan dan jadwal. Kirim pilihan program Anda ke form di bawah atau hubungi ${OFFICIAL_WHATSAPP_NUMBER}.`,
        otherSelectCta: 'Konsultasi Paket Ini',
      },
    },
    materialsDrawer: {
      title: '9 Materi Inti & Fasilitas Paket',
      description:
        'Cakupan materi kelas reguler HASHTAG beserta kelengkapan resmi sesuai brosur.',
      closePanelAriaLabel: 'Tutup panel materi',
      includedHeading: 'Fasilitas Paket Utama (Holiday & Monthly)',
      includedDetail:
        'Sudah termasuk Modul belajar, Kaos HASHTAG, dan fasilitas Camp tanpa biaya perlengkapan terpisah.',
      materialsHeading: 'Daftar 9 Materi Inti',
      footerRateLabel: 'Pilihan aktif saat ini',
      selectCta: 'Pilih Paket Ini',
      otherSelectCta: 'Konsultasi Program Ini',
    },
    scheduleFlow: {
      title: 'Dari pilih paket sampai mulai kelas',
      infoPanelTitle: 'Informasi Kelas & Pendaftaran',
      scheduleNote: `Jadwal kelas dan gelombang masuk mengikuti konfirmasi admin di ${OFFICIAL_WHATSAPP_NUMBER}.`,
      locationNote:
        'Lokasi detail ruang kelas dan camp akan diinformasikan saat konfirmasi pendaftaran. [Alamat cabang HASHTAG menyusul].',
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1000,
        height: 671,
        alt: 'Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami.',
      },
      steps: [
        {
          step: '01',
          title: 'Pilih paket atau program khusus',
          description:
            'Tentukan Holiday Program, Monthly Program, atau salah satu dari 4 Program Lainnya di kalkulator.',
        },
        {
          step: '02',
          title: 'Isi form atau hubungi WhatsApp resmi',
          description: `Kirim data diri dan pilihan paket Anda ke Contact Person resmi HASHTAG di ${OFFICIAL_WHATSAPP_NUMBER}.`,
        },
        {
          step: '03',
          title: 'Konfirmasi jadwal dan penempatan',
          description:
            'Tim admin menginformasikan gelombang masuk, jam kelas yang tersedia, dan lokasi cabang.',
        },
        {
          step: '04',
          title: 'Ambil Modul, Kaos, dan mulai belajar',
          description:
            'Datang ke kelas offline HASHTAG, terima modul dan kaos untuk paket Holiday/Monthly, lalu mulai latihan bersama.',
        },
      ],
    },
    faq: {
      title: 'Pertanyaan yang sering ditanyakan',
      subtitle:
        'Informasi ringkas mengenai isi paket Holiday dan Monthly, 9 Materi Inti, Program Lainnya, dan kontak resmi admin.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 800,
        alt: 'Modul belajar dan catatan peserta di ruang kelas HASHTAG.',
      },
      items: [
        {
          id: 'faq-included',
          question: 'Apa saja yang sudah termasuk di biaya Holiday Program dan Monthly Program?',
          answer:
            'Biaya Holiday Program (1 dan 2 minggu) maupun Monthly Program (1, 2, dan 3 bulan) sudah mencakup Modul belajar, Kaos HASHTAG, dan fasilitas Camp.',
        },
        {
          id: 'faq-materials',
          question: 'Materi apa saja yang dipelajari selama program berlangsung?',
          answer:
            'Anda akan berlatih 9 materi inti HASHTAG: Vocabulary, Memorizing, Speaking, Practicing, Study Club, Grammar For Speaking, Writing, TOEFL, dan Finger Method.',
        },
        {
          id: 'faq-savings',
          question: 'Seberapa besar selisih hemat jika memilih paket 2 minggu atau 2-3 bulan?',
          answer:
            'Holiday 2 Minggu (Rp 750.000) lebih hemat Rp 50.000 dibanding dua kali paket 1 Minggu. Monthly 2 Bulan (Rp 1.900.000) hemat Rp 200.000, sedangkan Monthly 3 Bulan (Rp 2.600.000) hemat Rp 550.000 dibanding memperpanjang per bulan.',
        },
        {
          id: 'faq-other-programs',
          question:
            'Berapa biaya untuk Speaking For Job, English For Kid, Private Class, atau Micro Teaching Class?',
          answer: `Biaya keempat program di kategori Program Lainnya tidak dipukul rata karena menyesuaikan kebutuhan dan jadwal peserta. Anda bisa menanyakan rincian tarif langsung lewat WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}.`,
        },
        {
          id: 'faq-participants',
          question: 'Bisakah mendaftar untuk rombongan atau lebih dari satu peserta?',
          answer:
            'Bisa. Gunakan opsi Jumlah Peserta di kalkulator untuk melihat perkalian total biaya, lalu kirimkan jumlah peserta yang ingin didaftarkan melalui form atau WhatsApp admin.',
        },
        {
          id: 'faq-location-contact',
          question: 'Di mana alamat cabang HASHTAG dan nomor resmi yang bisa dihubungi?',
          answer: `Anda dapat menghubungi Contact Person resmi HASHTAG lewat telepon atau WhatsApp di ${OFFICIAL_WHATSAPP_NUMBER}. Untuk alamat detail ruang kelas dan camp saat ini masih diperbarui ([Alamat cabang HASHTAG menyusul]) dan akan dibagikan admin saat konfirmasi.`,
        },
      ],
    },
    booking: {
      title: 'Daftar program atau konsultasi lewat WhatsApp',
      intro: `Lengkapi data di bawah agar pilihan paket Anda langsung tersusun rapi. Anda dapat membuka chat WhatsApp ke ${OFFICIAL_WHATSAPP_NUMBER} atau menyalin ringkasannya.`,
      selectedCardTitle: 'Ringkasan Pilihan Anda',
      syncBadge: 'Tersinkron dari kalkulator',
      estimateLabel: 'Estimasi biaya',
      inquiryValueLabel: 'Konsultasi Admin',
      participantUnit: 'orang',
      officialWhatsappPrefix: 'Contact Person (WA)',
      helperText: 'Data juga tersimpan di perangkat ini sebelum Anda lanjut ke WhatsApp.',
      submitLabel: 'Siapkan Pesan WhatsApp',
      successHeadingPrefix: 'Ringkasan Pendaftaran Siap',
      successMessage: `Ringkasan paket Anda sudah tersimpan di peramban ini dan siap dikirim ke Contact Person resmi HASHTAG (${OFFICIAL_WHATSAPP_NUMBER}).`,
      previewLabel: `Pesan siap kirim ke WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}`,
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
        holidayGroupLabel: 'Holiday Program (Modul, Kaos, Camp)',
        monthlyGroupLabel: 'Monthly Program (Modul, Kaos, Camp)',
        otherGroupLabel: 'Program Lainnya (Konsultasi Admin)',
        participantsLabel: 'Jumlah peserta',
        studyTimeLabel: 'Preferensi waktu belajar',
        noteLabel: 'Catatan atau target belajar (opsional)',
        notePlaceholder:
          'Misal: ambil Monthly 2 Bulan untuk 2 orang, atau tanya jadwal Speaking For Job',
      },
      intentOptions: [
        { value: 'holiday-monthly', label: 'Daftar Holiday / Monthly Program' },
        {
          value: 'other-program',
          label: 'Konsultasi Program Lainnya (Job / Kid / Private / Micro Teaching)',
        },
        { value: 'schedule-location', label: 'Tanya Jadwal & Lokasi Cabang' },
      ],
    },
    footer: {
      summary:
        'HASHTAG adalah tempat kursus bahasa Inggris offline dengan Holiday Program, Monthly Program, Program Lainnya, serta fasilitas Modul, Kaos, dan Camp.',
      navigationHeading: 'Navigasi',
      contactHeading: 'Cabang & Kontak',
      addressLabel: 'Alamat kelas',
      contactLabel: 'Contact Person (WA)',
      hoursLabel: 'Jam operasional',
    },
  },
  en: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'Offline English Course',
      primaryCtaLabel: 'Register on WhatsApp',
      whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
      whatsappUrl: OFFICIAL_WHATSAPP_BASE_URL,
      addressPlaceholder: '[Branch address to be announced]',
      hoursPlaceholder: 'Follows class schedule (confirmed by admin)',
      copyrightText:
        '© 2026 HASHTAG. Package details and rates follow the official HASHTAG brochure.',
    },
    navbar: {
      links: [
        { label: 'Method & Materials', href: '#metode' },
        { label: 'Packages & Pricing', href: '#paket' },
        { label: 'Flow & Info', href: '#jadwal' },
        { label: 'FAQ', href: '#faq' },
      ],
      desktopNavAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      openMenuAriaLabel: 'Open navigation menu',
      closeMenuAriaLabel: 'Close navigation menu',
      skipToContentLabel: 'Skip to main content',
    },
    hero: {
      headline: 'Learn English offline in class and camp.',
      subtext:
        'Pick a Holiday or Monthly Program with module, T-shirt, and camp included. Check official pricing before messaging WhatsApp.',
      primaryCta: 'Register on WhatsApp',
      secondaryCta: 'Calculate Package Cost',
      image: {
        src: '/images/hero-classroom.webp',
        width: 1200,
        height: 806,
        alt: 'A group of students practicing English together in a bright HASHTAG classroom.',
      },
    },
    offlineMethod: {
      eyebrow: 'OFFLINE CLASSES & CAMP',
      title: 'Why learning in class and camp sticks faster',
      intro:
        "Many people memorize vocabulary from apps and still freeze mid-sentence when someone talks to them. In HASHTAG's offline classes and camp, you practice directly with teachers and classmates, with no mute button.",
      metrics: {
        capacityValue: '9 Materials',
        capacityLabel: 'core subjects covered',
        durationValue: 'Module, Shirt, Camp',
        durationLabel: 'included in main packages',
      },
      image: {
        src: '/images/method-discussion.webp',
        width: 900,
        height: 604,
        alt: 'A teacher and students practicing pronunciation face to face at a discussion table.',
      },
      items: [
        {
          title: 'Speaking and direct practice',
          description:
            'Teachers hear your pronunciation and sentence structure in class and correct mistakes on the spot.',
        },
        {
          title: 'Study Club and camp environment',
          description:
            'Outside main class hours, you keep practicing with peers through Study Club and the camp environment in Holiday and Monthly Programs.',
        },
        {
          title: 'Grammar For Speaking and Finger Method',
          description:
            'Grammar is practiced through spoken examples and the visual Finger Method so sentence patterns are easier to recall.',
        },
        {
          title: 'Printed module and package gear',
          description:
            'Both Holiday and Monthly Programs include your study Module, HASHTAG T-shirt, and Camp access with no extra gear fee.',
        },
      ],
      coreMaterialsTitle: '9 Core Materials at HASHTAG',
      coreMaterialsSubtitle:
        'Core subjects taught in our regular classes to build vocabulary, speaking habits, and TOEFL readiness.',
    },
    pricingSection: {
      title: 'Official HASHTAG packages and cost calculator',
      subtitle:
        'Compare Holiday Program (1 or 2 weeks) and Monthly Program (1, 2, or 3 months), calculate the total for your group size, or pick an Other Program for admin consultation.',
      trackStepLabel: '1. Choose Program Category',
      durationStepLabel: '2. Choose Package Length',
      participantsStepLabel: '3. Number of Participants',
      otherProgramsStepLabel: '2. Choose a Special Program (4 Options)',
      tracks: {
        holiday: {
          shortLabel: 'Holiday',
          label: 'Holiday Program',
          badge: '1 & 2 Weeks · Module, T-shirt, Camp',
          description:
            'Short intensive program during school or holiday breaks. Module, T-shirt, and Camp are included.',
        },
        monthly: {
          shortLabel: 'Monthly',
          label: 'Monthly Program',
          badge: '1, 2 & 3 Months · Module, T-shirt, Camp',
          description:
            'Monthly offline study with longer guided practice. Module, T-shirt, and Camp are included.',
        },
        other: {
          shortLabel: 'Other',
          label: 'Other Programs',
          badge: '4 Special Programs · By Inquiry',
          description:
            "These four specialized classes adapt to each student's goal and schedule. Pricing is confirmed directly with our admin.",
        },
      },
      inclusionLabel: 'Included',
      inclusionItemsText: 'Module, T-shirt, Camp',
      participantUnit: 'people',
      decreaseParticipantsLabel: 'Decrease participants',
      increaseParticipantsLabel: 'Increase participants',
      otherPriceLabel: 'By Inquiry',
      otherCardCta: 'Inquire About This Program',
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
        sourceNote: `Prices match the official HASHTAG brochure. Confirm class intake dates and seat availability on WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}.`,
        selectCta: 'Choose This Package',
        materialsCta: 'View 9 Core Materials',
        whatsappCta: `Chat on WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}`,
        otherNote: `Fees for Speaking For Job, English For Kid, Private Class, and Micro Teaching Class depend on your learning goal and schedule. Send your choice below or message ${OFFICIAL_WHATSAPP_NUMBER}.`,
        otherSelectCta: 'Inquire on This Program',
      },
    },
    materialsDrawer: {
      title: '9 Core Materials & Package Inclusions',
      description:
        'Core offline subjects at HASHTAG together with the official brochure package inclusions.',
      closePanelAriaLabel: 'Close materials panel',
      includedHeading: 'Main Package Inclusions (Holiday & Monthly)',
      includedDetail:
        'Study Module, HASHTAG T-shirt, and Camp access are already included with no separate gear fee.',
      materialsHeading: '9 Core Materials',
      footerRateLabel: 'Current selection',
      selectCta: 'Choose This Package',
      otherSelectCta: 'Inquire on This Program',
    },
    scheduleFlow: {
      title: 'From choosing a package to your first class',
      infoPanelTitle: 'Classroom & Registration Info',
      scheduleNote: `Class times and intake dates follow admin confirmation on ${OFFICIAL_WHATSAPP_NUMBER}.`,
      locationNote:
        'Exact classroom and camp directions are shared upon registration confirmation. [Branch address to be announced].',
      image: {
        src: '/images/schedule-classroom.webp',
        width: 1000,
        height: 671,
        alt: 'A tidy face-to-face classroom with natural light.',
      },
      steps: [
        {
          step: '01',
          title: 'Pick a package or special program',
          description:
            'Choose Holiday Program, Monthly Program, or one of the 4 Other Programs in the calculator.',
        },
        {
          step: '02',
          title: 'Fill the form or message WhatsApp',
          description: `Send your name and chosen package to HASHTAG's official Contact Person at ${OFFICIAL_WHATSAPP_NUMBER}.`,
        },
        {
          step: '03',
          title: 'Confirm intake dates and slot',
          description: 'Our admin confirms available class intakes, daily hours, and branch directions.',
        },
        {
          step: '04',
          title: 'Pick up your gear and start',
          description:
            'Arrive at the HASHTAG classroom, collect your Module and T-shirt for main packages, and start practicing.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle:
        'Short answers about what Holiday and Monthly packages include, the 9 core materials, Other Programs, and official contact.',
      image: {
        src: '/images/faq-workbook.webp',
        width: 800,
        height: 800,
        alt: 'A study module and notes in a HASHTAG classroom.',
      },
      items: [
        {
          id: 'faq-included',
          question: 'What is included in the Holiday Program and Monthly Program fees?',
          answer:
            'Both Holiday Program (1 and 2 weeks) and Monthly Program (1, 2, and 3 months) already include your study Module, HASHTAG T-shirt, and Camp.',
        },
        {
          id: 'faq-materials',
          question: 'What subjects are taught at HASHTAG?',
          answer:
            'Classes cover 9 core materials: Vocabulary, Memorizing, Speaking, Practicing, Study Club, Grammar For Speaking, Writing, TOEFL, and Finger Method.',
        },
        {
          id: 'faq-savings',
          question: 'How much do I save on longer Holiday or Monthly packages?',
          answer:
            'The 2-Week Holiday package (Rp 750.000) saves Rp 50.000 compared to two 1-Week packages. Monthly 2 Months (Rp 1.900.000) saves Rp 200.000, and Monthly 3 Months (Rp 2.600.000) saves Rp 550.000 compared to paying month by month.',
        },
        {
          id: 'faq-other-programs',
          question:
            'How much are Speaking For Job, English For Kid, Private Class, or Micro Teaching Class?',
          answer: `Prices for those four Other Programs are set by inquiry because they depend on your goal and schedule. Message our admin on WhatsApp at ${OFFICIAL_WHATSAPP_NUMBER} for the exact rate.`,
        },
        {
          id: 'faq-participants',
          question: 'Can I register more than one participant at once?',
          answer:
            'Yes. Adjust the Number of Participants control in the calculator to see the combined total, then submit your group request or send it directly to WhatsApp.',
        },
        {
          id: 'faq-location-contact',
          question: 'Where is the HASHTAG branch, and how do I contact the admin?',
          answer: `Reach our official Contact Person by phone or WhatsApp at ${OFFICIAL_WHATSAPP_NUMBER}. The detailed street address is still being updated ([Branch address to be announced]) and will be sent by our admin when confirming your slot.`,
        },
      ],
    },
    booking: {
      title: 'Register or ask about a program on WhatsApp',
      intro: `Fill in your details below so your package summary is ready. Send it straight to ${OFFICIAL_WHATSAPP_NUMBER} on WhatsApp or copy the text.`,
      selectedCardTitle: 'Your selected option',
      syncBadge: 'Synced from calculator',
      estimateLabel: 'Estimated cost',
      inquiryValueLabel: 'By Inquiry',
      participantUnit: 'people',
      officialWhatsappPrefix: 'Contact Person (WA)',
      helperText: 'A copy is saved on this device before you continue to WhatsApp.',
      submitLabel: 'Prepare WhatsApp Message',
      successHeadingPrefix: 'Registration Summary Ready',
      successMessage: `Your summary is saved in this browser and ready to send to HASHTAG's official Contact Person (${OFFICIAL_WHATSAPP_NUMBER}).`,
      previewLabel: `Message ready for WhatsApp ${OFFICIAL_WHATSAPP_NUMBER}`,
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
        holidayGroupLabel: 'Holiday Program (Module, T-shirt, Camp)',
        monthlyGroupLabel: 'Monthly Program (Module, T-shirt, Camp)',
        otherGroupLabel: 'Other Programs (By Inquiry)',
        participantsLabel: 'Number of participants',
        studyTimeLabel: 'Preferred study time',
        noteLabel: 'Notes or learning goal (optional)',
        notePlaceholder:
          'For example: Monthly 2 Months for 2 people, or asking about Speaking For Job schedule',
      },
      intentOptions: [
        { value: 'holiday-monthly', label: 'Register for Holiday / Monthly Program' },
        {
          value: 'other-program',
          label: 'Inquire about Other Programs (Job / Kid / Private / Micro Teaching)',
        },
        { value: 'schedule-location', label: 'Ask about Class Schedule & Branch Location' },
      ],
    },
    footer: {
      summary:
        'HASHTAG is an offline English course offering Holiday Programs, Monthly Programs, and specialized classes, with Module, T-shirt, and Camp included on main packages.',
      navigationHeading: 'Navigation',
      contactHeading: 'Branch & Contact',
      addressLabel: 'Classroom address',
      contactLabel: 'Contact Person (WA)',
      hoursLabel: 'Opening hours',
    },
  },
}

export function getSiteContent(lang: Lang): SiteContentBundle {
  return SITE_CONTENT[lang]
}
