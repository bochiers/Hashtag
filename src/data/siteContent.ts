import type { FaqItem } from '@/types/course'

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

export const SITE_INFO = {
  brandName: 'HASHTAG',
  brandSubtitle: 'Kursus Bahasa Inggris Offline',
  primaryCtaLabel: 'Daftar Trial Offline',
  secondaryHeroCtaLabel: 'Hitung Biaya Paket',
  addressPlaceholder: '[Alamat cabang HASHTAG menyusul]',
  contactPlaceholder: '[Kontak admin menyusul]',
  hoursPlaceholder: 'Menyesuaikan slot kelas (info detail menyusul)',
  copyrightText:
    '© 2026 HASHTAG. Seluruh informasi lokasi dan kontak resmi akan diperbarui di halaman ini.',
} as const

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Metode Offline', href: '#metode' },
  { label: 'Paket & Harga', href: '#paket' },
  { label: 'Alur & Jadwal', href: '#jadwal' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO_CONTENT = {
  headline: 'Belajar bahasa Inggris tatap muka di kelas kecil.',
  subtext:
    'Latih pengucapan dan percakapan langsung bersama pengajar di ruang kelas HASHTAG. Hitung biaya paketmu secara terbuka sebelum mendaftar.',
  primaryCta: SITE_INFO.primaryCtaLabel,
  secondaryCta: SITE_INFO.secondaryHeroCtaLabel,
  image: {
    src: 'https://picsum.photos/seed/hashtag-english-classroom/1200/900',
    width: 1200,
    height: 900,
    alt: 'Suasana diskusi kelompok kecil pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.',
  },
} as const

export const OFFLINE_METHOD_CONTENT = {
  eyebrow: 'KELAS TATAP MUKA',
  title: 'Alasan belajar di ruang kelas masih sulit digantikan',
  intro:
    'Banyak orang sudah menghafal kosakata dari aplikasi, tetapi tetap berhenti di tengah kalimat saat diajak berbicara. Di kelas offline, Anda tidak punya tombol mute untuk bersembunyi dari giliran bicara.',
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
  ] satisfies OfflineAdvantageItem[],
} as const

export const PRICING_SECTION_CONTENT = {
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
  },
} as const

export const SCHEDULE_FLOW_CONTENT = {
  title: 'Dari tes level sampai duduk di kelas',
  steps: [
    {
      step: 1,
      title: 'Kirim minat trial offline',
      description: 'Isi formulir singkat di bawah dengan program dan waktu belajar yang Anda inginkan.',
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
  ] satisfies LearningStepItem[],
  locationNote:
    'Ketersediaan kursi per gelombang dan denah ruang kelas mengikuti jadwal pembukaan cabang. [Alamat cabang HASHTAG menyusul].',
  image: {
    src: 'https://picsum.photos/seed/hashtag-english-study-room/1200/500',
    width: 1200,
    height: 500,
    alt: 'Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami untuk kelompok kecil.',
  },
} as const

export const FAQ_SECTION_CONTENT = {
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
  ] satisfies FaqItem[],
} as const

export const BOOKING_SECTION_CONTENT = {
  title: 'Jadwalkan sesi trial dan cek level offline',
  intro:
    'Simpan pilihan paket dan jadwal Anda lebih dulu. Begitu kontak resmi aktif, tim kami akan mengonfirmasi slot kelas dan lokasi pertemuan.',
  submitLabel: 'Simpan Pengajuan Trial',
  copySummaryLabel: 'Salin Ringkasan Paket',
  copiedLabel: 'Ringkasan Tersalin',
  successMessage:
    'Pengajuan trial Anda sudah tercatat di peramban ini. Karena [Kontak admin menyusul], Anda bisa menyalin ringkasan paket di bawah untuk dikirim ke admin saat nomor resmi dibuka.',
  footerSummary:
    'HASHTAG adalah tempat kursus bahasa Inggris berbasis kelas tatap muka dengan ukuran kelompok kecil dan perhitungan biaya terbuka.',
} as const
