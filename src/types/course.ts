/**
 * Domain types untuk kursus HASHTAG (kelas offline, harga dinamis).
 * Murni tipe: tidak ada runtime code (aman untuk `erasableSyntaxOnly`).
 */

/** Format kelas tatap muka. Berpengaruh langsung ke harga per sesi. */
export type ClassFormat = 'group' | 'semi-private' | 'private'

/** Durasi paket dalam bulan. Paket lebih panjang mendapat diskon. */
export type DurationMonths = 1 | 3 | 6

/** Frekuensi pertemuan per minggu. */
export type SessionsPerWeek = 2 | 3

/** ID paket bersifat string agar data di `src/data/courses.ts` mudah ditambah. */
export type CourseId = string

export type CourseLevel =
  | 'beginner'
  | 'elementary'
  | 'intermediate'
  | 'upper-intermediate'
  | 'advanced'
  | 'all-levels'

/** Level yang diisi calon murid di form; `unknown` = belum tahu, ikut placement test. */
export type StudentLevel = 'unknown' | 'beginner' | 'elementary' | 'intermediate' | 'advanced'

export type EnrollmentIntent = 'trial-class' | 'placement-test' | 'consultation'

/** Parameter dinamis yang memengaruhi harga. */
export interface PricingParams {
  classFormat: ClassFormat
  durationMonths: DurationMonths
  sessionsPerWeek: SessionsPerWeek
}

/**
 * Konfigurasi harga terpusat. Semua angka bisa diubah tanpa menyentuh logika.
 * Seluruh nilai uang dalam Rupiah (integer).
 */
export interface PricingConfig {
  /** Pengali harga per sesi berdasarkan format kelas. */
  formatMultiplier: Record<ClassFormat, number>
  /** Diskon (0 sampai 1) berdasarkan durasi paket. */
  durationDiscountRate: Record<DurationMonths, number>
  /** Jumlah minggu per bulan yang dihitung untuk total sesi. */
  weeksPerMonth: number
  /** Pembulatan ke kelipatan ini (Rp). Contoh 1000. */
  roundingStep: number
}

/** Hasil kalkulasi harga, siap ditampilkan ke UI. */
export interface PriceBreakdown {
  params: PricingParams
  totalSessions: number
  /** Harga dasar per sesi paket (sebelum pengali format). */
  basePricePerSession: number
  formatMultiplier: number
  /** Harga per sesi setelah pengali format, sebelum diskon. */
  pricePerSession: number
  subtotal: number
  discountRate: number
  discountAmount: number
  total: number
  /** Harga per sesi efektif setelah diskon. */
  effectivePricePerSession: number
  /** Total dibagi jumlah bulan, untuk perbandingan antar durasi. */
  monthlyEquivalent: number
}

export interface SyllabusModule {
  id: string
  title: string
  /** Jumlah sesi pada modul ini (dihitung dari jadwal 1 bulan, 2x seminggu). */
  sessions: number
  focus: string[]
  outcome: string
}

export interface ScheduleSlot {
  id: string
  /** 0 = Minggu ... 6 = Sabtu */
  days: number[]
  daySummary: string
  /** Format 24 jam "HH.mm - HH.mm" */
  startTime: string
  endTime: string
  label: string
  audience: string
  /** Format kelas yang tersedia pada slot ini. */
  formats: ClassFormat[]
}

export interface Course {
  id: CourseId
  name: string
  tagline: string
  description: string
  level: CourseLevel
  levelLabel: string
  /** Harga dasar per sesi (Rp) untuk format Small Group, sebelum pengali & diskon. */
  basePricePerSession: number
  sessionDurationMinutes: number
  allowedFormats: ClassFormat[]
  allowedDurations: DurationMonths[]
  allowedSessionsPerWeek: SessionsPerWeek[]
  /** Pilihan awal di kalkulator. */
  defaultParams: PricingParams
  skills: string[]
  outcomes: string[]
  syllabus: SyllabusModule[]
  scheduleSlotIds: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

/** Nilai mentah form pendaftaran (semua string agar mudah dikontrol input). */
export interface BookingFormValues {
  fullName: string
  phone: string
  email: string
  intent: EnrollmentIntent
  courseId: CourseId
  classFormat: ClassFormat
  durationMonths: DurationMonths
  sessionsPerWeek: SessionsPerWeek
  scheduleSlotId: string
  studentLevel: StudentLevel
  note: string
}

export type BookingFieldName = keyof BookingFormValues

export type BookingFormErrors = Partial<Record<BookingFieldName, string>>

export type BookingStatus = 'idle' | 'submitting' | 'success' | 'error'

/** Payload final yang dikirim (atau disimpan lokal) setelah validasi lolos. */
export interface BookingPayload {
  id: string
  submittedAt: string
  fullName: string
  phone: string
  email: string | null
  intent: EnrollmentIntent
  courseId: CourseId
  pricing: PricingParams
  scheduleSlotId: string | null
  studentLevel: StudentLevel
  note: string | null
  /** Total harga saat submit (Rp), null jika belum dihitung. */
  quotedTotal: number | null
}
