import type {
  EnrollmentIntent,
  FaqItem,
  StudentLevel,
} from '@/types/course'
import type { Lang } from '@/types/i18n'

export interface NavLinkItem {
  label: string
  href: string
}

export interface OfflineAdvantageItem {
  id: string
  title: string
  description: string
}

export interface LearningStepItem {
  step: number
  title: string
  description: string
}

export interface SiteContentBundle {
  siteInfo: {
    brandName: string
    brandSubtitle: string
    primaryCtaLabel: string
    secondaryHeroCtaLabel: string
    addressPlaceholder: string
    contactPlaceholder: string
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
    items: OfflineAdvantageItem[]
  }
  pricingSection: {
    title: string
    subtitle: string
    labels: {
      program: string
      format: string
      duration: string
      frequency: string
    }
    summaryLabels: {
      total: string
      monthly: string
      perSession: string
      totalSessions: string
      discount: string
      included: string
      includedValue: string
      includedNote: string
      baselineNote: string
      selectCta: string
      syllabusCta: string
      customFormatLockNote: string
      cardFromPrefix: string
      sessionUnit: string
      sessionsPerMonthUnit: string
      sessionsWord: string
      hoursWord: string
      saveWord: string
    }
  }
  syllabusDrawer: {
    titlePrefix: string
    titleSuffix: string
    minutesPerSessionText: string
    baseRateLabel: string
    sessionUnit: string
    selectCta: string
    outcomeTitle: string
    moduleListTitle: string
    moduleSessionUnit: string
    moduleOutcomePrefix: string
    closePanelAriaLabel: string
  }
  scheduleFlow: {
    title: string
    steps: LearningStepItem[]
    weekendSlotTimeLabel: string
    infoPanelTitle: string
    locationNote: string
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
    sessionUnit: string
    submitLabel: string
    copySummaryLabel: string
    copiedLabel: string
    resetLabel: string
    helperText: string
    successHeadingPrefix: string
    successMessage: string
    previewLabel: string
    fields: {
      fullNameLabel: string
      fullNamePlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      intentLabel: string
      courseLabel: string
      formatLabel: string
      durationLabel: string
      frequencyLabel: string
      scheduleLabel: string
      schedulePlaceholderOption: string
      weekendSlotTimeLabel: string
      levelLabel: string
      noteLabel: string
      notePlaceholder: string
    }
    intentOptions: { value: EnrollmentIntent; label: string }[]
    levelOptions: { value: StudentLevel; label: string }[]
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

const CONTENT_BY_LANG: Record<Lang, SiteContentBundle> = {
  id: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'Kursus Bahasa Inggris Offline',
      primaryCtaLabel: 'Daftar Trial Offline',
      secondaryHeroCtaLabel: 'Hitung Biaya Paket',
      addressPlaceholder: '[Alamat cabang HASHTAG menyusul]',
      contactPlaceholder: '[Kontak admin menyusul]',
      hoursPlaceholder: 'Menyesuaikan slot kelas (info detail menyusul)',
      copyrightText:
        '© 2026 HASHTAG. Seluruh informasi lokasi dan kontak resmi akan diperbarui di halaman ini.',
    },
    navbar: {
      links: [
        { label: 'Metode Offline', href: '#metode' },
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
      headline: 'Belajar bahasa Inggris tatap muka di kelas kecil.',
      subtext:
        'Latih pengucapan dan percakapan langsung bersama pengajar di ruang kelas HASHTAG. Hitung biaya paketmu secara terbuka sebelum mendaftar.',
      primaryCta: 'Daftar Trial Offline',
      secondaryCta: 'Hitung Biaya Paket',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-classroom/1200/900',
        width: 1200,
        height: 900,
        alt: 'Suasana diskusi kelompok kecil pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.',
      },
    },
    offlineMethod: {
      eyebrow: 'KELAS TATAP MUKA',
      title: 'Alasan belajar di ruang kelas masih sulit digantikan',
      intro:
        'Banyak orang sudah menghafal kosakata dari aplikasi, tetapi tetap berhenti di tengah kalimat saat diajak berbicara. Di kelas offline, Anda tidak punya tombol mute untuk bersembunyi dari giliran bicara.',
      metrics: {
        capacityValue: 'Maks. 6',
        capacityLabel: 'peserta per kelas',
        durationValue: '90 menit',
        durationLabel: 'durasi per sesi',
      },
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-pronunciation/900/540',
        width: 900,
        height: 540,
        alt: 'Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.',
      },
      items: [
        {
          id: 'instant-correction',
          title: 'Koreksi pelafalan saat itu juga',
          description:
            'Pengajar mendengar langsung cara Anda mengucapkan bunyi yang sering tertukar, lalu membetulkannya di tempat sebelum kebiasaan itu menetap.',
        },
        {
          id: 'small-group-turns',
          title: 'Giliran bicara merata di kelas kecil',
          description:
            'Kelas reguler dibatasi maksimal 6 orang. Dalam satu sesi 90 menit, setiap peserta tetap kebagian waktu praktik yang cukup.',
        },
        {
          id: 'natural-conversation',
          title: 'Latihan percakapan tanpa jeda audio',
          description:
            'Anda berlatih merespons lawan bicara dengan kontak mata, bahasa tubuh, dan tempo obrolan biasa seperti di kantor atau tempat umum.',
        },
        {
          id: 'printed-module',
          title: 'Modul cetak dan catatan fisik',
          description:
            'Setiap program dilengkapi buku latihan cetak yang sudah masuk ke dalam biaya paket, jadi Anda bisa mencatat langsung tanpa terdistraksi notifikasi ponsel.',
        },
      ],
    },
    pricingSection: {
      title: 'Pilih paket dan hitung biayanya sendiri',
      subtitle:
        'Biaya kelas menyesuaikan format kelompok, durasi belajar, dan jumlah pertemuan per minggu. Angka yang tampil adalah tarif dasar resmi dan dapat diperbarui melalui konfigurasi admin.',
      labels: {
        program: '1. Program Kursus',
        format: '2. Format Kelas Offline',
        duration: '3. Durasi Paket',
        frequency: '4. Jumlah Pertemuan',
      },
      summaryLabels: {
        total: 'Estimasi Total Biaya',
        monthly: 'Setara per bulan',
        perSession: 'Tarif per sesi (90 menit)',
        totalSessions: 'Total pertemuan',
        discount: 'Potongan durasi',
        included: 'Kelengkapan',
        includedValue: 'Modul cetak + Placement test (Rp 0)',
        includedNote:
          'Sudah termasuk modul cetak dan placement test awal. Tanpa biaya pendaftaran tambahan.',
        baselineNote:
          'Tarif di atas adalah simulasi baseline dan mudah disesuaikan sewaktu-waktu oleh tim HASHTAG.',
        selectCta: 'Pilih Paket Ini',
        syllabusCta: 'Lihat Silabus',
        customFormatLockNote: 'Program ini khusus menggunakan format Private 1-on-1.',
        cardFromPrefix: 'Mulai',
        sessionUnit: 'sesi',
        sessionsPerMonthUnit: 'sesi / bulan',
        sessionsWord: 'sesi',
        hoursWord: 'jam',
        saveWord: 'Hemat',
      },
    },
    syllabusDrawer: {
      titlePrefix: 'Silabus ',
      titleSuffix: '',
      minutesPerSessionText: 'menit per sesi tatap muka',
      baseRateLabel: 'Tarif dasar Small Group',
      sessionUnit: 'sesi',
      selectCta: 'Pilih Paket Ini',
      outcomeTitle: 'Target Output Belajar',
      moduleListTitle: 'Susunan Modul Ringkas',
      moduleSessionUnit: 'sesi',
      moduleOutcomePrefix: 'Fokus hasil:',
      closePanelAriaLabel: 'Tutup panel silabus',
    },
    scheduleFlow: {
      title: 'Dari tes level sampai duduk di kelas',
      steps: [
        {
          step: 1,
          title: 'Kirim minat trial offline',
          description:
            'Isi formulir singkat di bawah dengan program dan waktu belajar yang Anda inginkan.',
        },
        {
          step: 2,
          title: 'Placement test 15 menit',
          description:
            'Pengajar mengajak Anda mengobrol singkat dan mengerjakan soal ringan agar Anda masuk ke kelompok dengan kemampuan setara.',
        },
        {
          step: 3,
          title: 'Pilih slot jadwal tetap',
          description: 'Cocokkan jadwal masuk kelas dengan jam kuliah atau jam kerja Anda.',
        },
        {
          step: 4,
          title: 'Mulai sesi kelas pertama',
          description:
            'Datang ke ruang kelas HASHTAG, terima modul cetak, dan mulai berlatih bersama kelompok kecil.',
        },
      ],
      weekendSlotTimeLabel: '10.00 - 11.30 / 13.30 - 15.00',
      infoPanelTitle: 'Informasi Ruang Kelas Offline',
      locationNote:
        'Ketersediaan kursi per gelombang dan denah ruang kelas mengikuti jadwal pembukaan cabang. [Alamat cabang HASHTAG menyusul].',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-study-room/1200/500',
        width: 1200,
        height: 500,
        alt: 'Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami untuk kelompok kecil.',
      },
    },
    faq: {
      title: 'Pertanyaan yang sering ditanyakan',
      subtitle:
        'Informasi singkat seputar penempatan level, jumlah peserta per kelas, jadwal pengganti, dan kelengkapan paket.',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-notebook/800/600',
        width: 800,
        height: 600,
        alt: 'Buku modul cetak dan catatan belajar peserta di ruang kelas HASHTAG.',
      },
      items: [
        {
          id: 'faq-beginner',
          question: 'Bagaimana kalau saya merasa kemampuan bahasa Inggris saya masih dari awal sekali?',
          answer:
            'Setiap calon peserta mengikuti placement test singkat sebelum kelas dimulai. Tes ini bukan ujian kelulusan, melainkan cara kami mengelompokkan Anda bersama teman yang berada di titik awal serupa agar suasana kelas tetap nyaman.',
        },
        {
          id: 'faq-class-size',
          question: 'Berapa jumlah maksimal peserta dalam satu kelas offline?',
          answer:
            'Untuk kelas reguler Small Group, satu kelas diisi maksimal 6 orang. Jika Anda ingin lebih sedikit lagi, tersedia pilihan Semi-Private (2 sampai 3 orang) atau Private 1-on-1.',
        },
        {
          id: 'faq-makeup',
          question: 'Bagaimana jika saya berhalangan hadir karena lembur atau jadwal kuliah mendadak?',
          answer:
            'Jika Anda memberi tahu minimal H-1 sebelum kelas dimulai, Anda bisa menjadwalkan sesi pengganti pada slot lain di minggu yang sama sesuai ketersediaan kelas. Untuk peserta Private 1-on-1, jadwal dapat digeser langsung bersama pengajar.',
        },
        {
          id: 'faq-materials',
          question: 'Apakah biaya di kalkulator sudah mencakup buku dan placement test?',
          answer:
            'Ya. Modul cetak untuk kelas offline dan sesi placement test awal sudah termasuk di dalam estimasi biaya paket. Tidak ada biaya pendaftaran tersembunyi di belakang.',
        },
        {
          id: 'faq-payment',
          question: 'Apakah biaya kursus bisa dibayar per termin untuk paket 3 atau 6 bulan?',
          answer:
            'Rincian skema pembayaran per periode atau termin untuk paket jangka 3 dan 6 bulan akan dikonfirmasi langsung oleh tim admin sebelum kelas dimulai.',
        },
        {
          id: 'faq-location',
          question: 'Di mana alamat cabang HASHTAG dan nomor WhatsApp yang bisa dihubungi?',
          answer:
            'Saat ini lokasi ruang kelas fisik dan nomor resmi admin sedang dalam tahap finalisasi ([Alamat cabang HASHTAG menyusul] dan [Kontak admin menyusul]). Anda tetap dapat menyusun simulasi paket dan menyimpan pengajuan trial offline lewat formulir di halaman ini.',
        },
      ],
    },
    booking: {
      title: 'Jadwalkan sesi trial dan cek level offline',
      intro:
        'Simpan pilihan paket dan jadwal Anda lebih dulu. Begitu kontak resmi aktif, tim kami akan mengonfirmasi slot kelas dan lokasi pertemuan.',
      selectedCardTitle: 'Ringkasan Paket Pilihan',
      syncBadge: 'Tersinkron dari kalkulator',
      estimateLabel: 'Estimasi paket',
      sessionUnit: 'sesi',
      submitLabel: 'Simpan Pengajuan Trial',
      copySummaryLabel: 'Salin Ringkasan Paket',
      copiedLabel: 'Ringkasan Tersalin',
      resetLabel: 'Ubah atau Buat Pengajuan Baru',
      helperText: 'Tersimpan di perangkat ini sampai kontak admin resmi aktif.',
      successHeadingPrefix: 'Pengajuan Trial Tersimpan',
      successMessage:
        'Pengajuan trial Anda sudah tercatat di peramban ini. Karena [Kontak admin menyusul], Anda bisa menyalin ringkasan paket di bawah untuk dikirim ke admin saat nomor resmi dibuka.',
      previewLabel: 'Ringkasan siap kirim ke admin',
      fields: {
        fullNameLabel: 'Nama lengkap',
        fullNamePlaceholder: 'Contoh: Raka Pratama',
        phoneLabel: 'Nomor WhatsApp aktif',
        phonePlaceholder: 'Contoh: 081234567890',
        emailLabel: 'Email aktif (opsional)',
        emailPlaceholder: 'Contoh: nama@email.com',
        intentLabel: 'Tujuan pengajuan',
        courseLabel: 'Program yang diminati',
        formatLabel: 'Format kelas',
        durationLabel: 'Durasi paket',
        frequencyLabel: 'Jumlah pertemuan',
        scheduleLabel: 'Pilihan waktu belajar',
        schedulePlaceholderOption: 'Pilih preferensi waktu belajar',
        weekendSlotTimeLabel: 'Sabtu, 10.00 - 11.30 / 13.30 - 15.00',
        levelLabel: 'Perkiraan level saat ini',
        noteLabel: 'Catatan atau target belajar (opsional)',
        notePlaceholder: 'Misal: persiapan wawancara kerja bulan depan atau mulai dari dasar',
      },
      intentOptions: [
        { value: 'trial-class', label: 'Daftar Trial Class Offline (Gratis)' },
        { value: 'placement-test', label: 'Jadwalkan Placement Test 15 Menit' },
        { value: 'consultation', label: 'Konsultasi Pemilihan Program' },
      ],
      levelOptions: [
        { value: 'unknown', label: 'Belum tahu (ikut placement test)' },
        { value: 'beginner', label: 'Pemula (dasar dari awal)' },
        { value: 'elementary', label: 'Dasar lanjut (elementary)' },
        { value: 'intermediate', label: 'Menengah (intermediate)' },
        { value: 'advanced', label: 'Lanjutan (advanced)' },
      ],
    },
    footer: {
      summary:
        'HASHTAG adalah tempat kursus bahasa Inggris berbasis kelas tatap muka dengan ukuran kelompok kecil dan perhitungan biaya terbuka.',
      navigationHeading: 'Navigasi',
      contactHeading: 'Cabang & Kontak',
      addressLabel: 'Alamat kelas',
      contactLabel: 'Kontak admin',
      hoursLabel: 'Jam operasional',
    },
  },
  en: {
    siteInfo: {
      brandName: 'HASHTAG',
      brandSubtitle: 'Offline English Course',
      primaryCtaLabel: 'Book an Offline Trial',
      secondaryHeroCtaLabel: 'Estimate Package Cost',
      addressPlaceholder: '[Branch address to be announced]',
      contactPlaceholder: '[Admin contact to be announced]',
      hoursPlaceholder: 'Follows the class slots (details to be announced)',
      copyrightText:
        '© 2026 HASHTAG. Official location and contact details will be updated on this page.',
    },
    navbar: {
      links: [
        { label: 'Offline Method', href: '#metode' },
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
      headline: 'Learn English face to face, in a small class.',
      subtext:
        'Practice pronunciation and conversation with a teacher in the HASHTAG classroom. See your package price before you sign up.',
      primaryCta: 'Book an Offline Trial',
      secondaryCta: 'Estimate Package Cost',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-classroom/1200/900',
        width: 1200,
        height: 900,
        alt: 'A small group practicing English together in a bright HASHTAG classroom.',
      },
    },
    offlineMethod: {
      eyebrow: 'FACE-TO-FACE CLASSES',
      title: 'Why learning in a classroom is still hard to replace',
      intro:
        'Many people have memorized vocabulary from apps and still stop mid-sentence when someone talks to them. In an offline class there is no mute button to hide behind when it is your turn to speak.',
      metrics: {
        capacityValue: 'Max. 6',
        capacityLabel: 'students per class',
        durationValue: '90 min',
        durationLabel: 'per session',
      },
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-pronunciation/900/540',
        width: 900,
        height: 540,
        alt: 'A teacher and students practicing pronunciation face to face at a discussion table.',
      },
      items: [
        {
          id: 'instant-correction',
          title: 'Pronunciation corrected on the spot',
          description:
            'Your teacher hears exactly how you say the sounds you tend to mix up, and fixes them right there, before the habit sticks.',
        },
        {
          id: 'small-group-turns',
          title: 'Even speaking turns in a small class',
          description:
            'Regular classes have at most 6 students. In a 90-minute session, everyone still gets enough time to practice.',
        },
        {
          id: 'natural-conversation',
          title: 'Conversation practice with no audio lag',
          description:
            'You practice answering a real person, with eye contact, body language, and the pace of an ordinary conversation at the office or in public.',
        },
        {
          id: 'printed-module',
          title: 'Printed module and paper notes',
          description:
            'Every program comes with a printed workbook, already included in the package price, so you can write notes by hand without phone notifications pulling your attention.',
        },
      ],
    },
    pricingSection: {
      title: 'Choose a package and work out the price yourself',
      subtitle:
        'The price depends on class format, course length, and how many sessions you take each week. The figures shown are the official base rates, and the admin team can update them through the configuration.',
      labels: {
        program: '1. Course program',
        format: '2. Offline class format',
        duration: '3. Package length',
        frequency: '4. Sessions per week',
      },
      summaryLabels: {
        total: 'Estimated total',
        monthly: 'Monthly equivalent',
        perSession: 'Rate per session (90 minutes)',
        totalSessions: 'Total sessions',
        discount: 'Duration discount',
        included: 'Included',
        includedValue: 'Printed module + placement test (Rp 0)',
        includedNote:
          'The printed module and the initial placement test are included. No extra registration fee.',
        baselineNote:
          'The rates above are baseline estimates. The HASHTAG team can adjust them at any time.',
        selectCta: 'Choose This Package',
        syllabusCta: 'View Syllabus',
        customFormatLockNote: 'This program is available only as Private 1-on-1.',
        cardFromPrefix: 'From',
        sessionUnit: 'session',
        sessionsPerMonthUnit: 'sessions / month',
        sessionsWord: 'sessions',
        hoursWord: 'hours',
        saveWord: 'Save',
      },
    },
    syllabusDrawer: {
      titlePrefix: '',
      titleSuffix: ' Syllabus',
      minutesPerSessionText: 'minutes per face-to-face session',
      baseRateLabel: 'Small Group base rate',
      sessionUnit: 'session',
      selectCta: 'Choose This Package',
      outcomeTitle: 'Learning Outcome',
      moduleListTitle: 'Module Overview',
      moduleSessionUnit: 'sessions',
      moduleOutcomePrefix: 'Outcome:',
      closePanelAriaLabel: 'Close syllabus panel',
    },
    scheduleFlow: {
      title: 'From level test to your first class',
      steps: [
        {
          step: 1,
          title: 'Send your trial request',
          description: 'Fill in the short form below with the program and study time you want.',
        },
        {
          step: 2,
          title: '15-minute placement test',
          description:
            'A teacher chats with you briefly and gives you a few easy questions, so you join a group at a similar level.',
        },
        {
          step: 3,
          title: 'Pick a fixed schedule slot',
          description: 'Match the class time to your lecture or work hours.',
        },
        {
          step: 4,
          title: 'Start your first class',
          description:
            'Come to the HASHTAG classroom, pick up your printed module, and start practicing with a small group.',
        },
      ],
      weekendSlotTimeLabel: 'Saturday, 10:00 - 11:30 or 13:30 - 15:00',
      infoPanelTitle: 'Offline Classroom Information',
      locationNote:
        'Seat availability per intake and the classroom layout follow the branch opening schedule. [Branch address to be announced].',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-study-room/1200/500',
        width: 1200,
        height: 500,
        alt: 'A tidy face-to-face classroom with natural light for a small group.',
      },
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle:
        'Short answers on level placement, class size, make-up sessions, and what the package includes.',
      image: {
        src: 'https://picsum.photos/seed/hashtag-english-notebook/800/600',
        width: 800,
        height: 600,
        alt: "A printed module and a student's study notes in a HASHTAG classroom.",
      },
      items: [
        {
          id: 'faq-beginner',
          question: 'What if my English is still at the very beginning?',
          answer:
            'Every new student takes a short placement test before classes start. It is not a pass-or-fail exam. We use it to place you with people who are starting from a similar point, so the class stays comfortable.',
        },
        {
          id: 'faq-class-size',
          question: 'How many students are in one offline class?',
          answer:
            'Regular Small Group classes have at most 6 students. If you want fewer, choose Semi-Private (2 to 3 students) or Private 1-on-1.',
        },
        {
          id: 'faq-makeup',
          question: "What if I can't attend because of overtime or a sudden university schedule?",
          answer:
            'If you tell us at least one day before class, you can book a make-up session in another slot during the same week, depending on availability. Private 1-on-1 students can move the schedule directly with their teacher.',
        },
        {
          id: 'faq-materials',
          question: 'Does the price in the calculator include books and the placement test?',
          answer:
            'Yes. The printed module and the initial placement test are included in the package estimate. There are no hidden registration fees.',
        },
        {
          id: 'faq-payment',
          question: 'Can I pay in installments for the 3-month or 6-month package?',
          answer:
            'Our admin team will confirm the payment scheme for 3-month and 6-month packages, including installment options, before classes begin.',
        },
        {
          id: 'faq-location',
          question: 'Where is the HASHTAG branch, and which WhatsApp number can I contact?',
          answer:
            'The classroom address and the official admin number are still being finalized ([Branch address to be announced] and [Admin contact to be announced]). You can still build a package estimate and save your trial request through the form on this page.',
        },
      ],
    },
    booking: {
      title: 'Book a trial session and a level check',
      intro:
        'Save your package and schedule choices first. Once the official contact is live, our team will confirm the class slot and meeting location.',
      selectedCardTitle: 'Selected package',
      syncBadge: 'Synced from calculator',
      estimateLabel: 'Package estimate',
      sessionUnit: 'sessions',
      submitLabel: 'Save Trial Request',
      copySummaryLabel: 'Copy Package Summary',
      copiedLabel: 'Summary Copied',
      resetLabel: 'Edit or Start a New Request',
      helperText: 'Stored on this device until the official admin contact is live.',
      successHeadingPrefix: 'Trial Request Saved',
      successMessage:
        'Your trial request is saved in this browser. Because [Admin contact to be announced], you can copy the package summary below and send it to the admin once the official number opens.',
      previewLabel: 'Summary ready to send to admin',
      fields: {
        fullNameLabel: 'Full name',
        fullNamePlaceholder: 'Example: Raka Pratama',
        phoneLabel: 'Active WhatsApp number',
        phonePlaceholder: 'Example: 081234567890',
        emailLabel: 'Active email (optional)',
        emailPlaceholder: 'Example: name@email.com',
        intentLabel: 'Request type',
        courseLabel: 'Program you are interested in',
        formatLabel: 'Class format',
        durationLabel: 'Package length',
        frequencyLabel: 'Sessions per week',
        scheduleLabel: 'Preferred study time',
        schedulePlaceholderOption: 'Choose your preferred study time',
        weekendSlotTimeLabel: 'Saturday, 10:00 - 11:30 / 13:30 - 15:00',
        levelLabel: 'Estimated current level',
        noteLabel: 'Notes or learning goal (optional)',
        notePlaceholder:
          'For example: preparing for a job interview next month, or starting from the basics',
      },
      intentOptions: [
        { value: 'trial-class', label: 'Book an Offline Trial Class (Free)' },
        { value: 'placement-test', label: 'Schedule a 15-Minute Placement Test' },
        { value: 'consultation', label: 'Program Selection Consultation' },
      ],
      levelOptions: [
        { value: 'unknown', label: 'Not sure yet (take the placement test)' },
        { value: 'beginner', label: 'Beginner (starting from zero)' },
        { value: 'elementary', label: 'Upper beginner (elementary)' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
      ],
    },
    footer: {
      summary:
        'HASHTAG is an English course built around face-to-face classes, small groups, and open pricing.',
      navigationHeading: 'Navigation',
      contactHeading: 'Branch & Contact',
      addressLabel: 'Classroom address',
      contactLabel: 'Admin contact',
      hoursLabel: 'Opening hours',
    },
  },
}

export function getSiteContent(lang: Lang): SiteContentBundle {
  return CONTENT_BY_LANG[lang]
}

export const SITE_INFO = CONTENT_BY_LANG.id.siteInfo
export const NAV_LINKS = CONTENT_BY_LANG.id.navbar.links
export const HERO_CONTENT = CONTENT_BY_LANG.id.hero
export const OFFLINE_METHOD_CONTENT = CONTENT_BY_LANG.id.offlineMethod
export const PRICING_SECTION_CONTENT = CONTENT_BY_LANG.id.pricingSection
export const SCHEDULE_FLOW_CONTENT = CONTENT_BY_LANG.id.scheduleFlow
export const FAQ_SECTION_CONTENT = CONTENT_BY_LANG.id.faq
export const BOOKING_SECTION_CONTENT = CONTENT_BY_LANG.id.booking
