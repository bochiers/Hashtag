import { formatTimeByLang } from '@/lib/pricing'
import type { Course, CourseId, ScheduleSlot, SyllabusModule } from '@/types/course'
import type { Lang, Localized } from '@/types/i18n'

interface LocalizedScheduleSlot {
  id: string
  days: number[]
  daySummary: Localized<string>
  startTime: string
  endTime: string
  label: Localized<string>
  audience: Localized<string>
  formats: ScheduleSlot['formats']
}

interface LocalizedSyllabusModule {
  id: string
  title: Localized<string>
  sessions: number
  focus: Localized<string[]>
  outcome: Localized<string>
}

interface LocalizedCourse {
  id: CourseId
  name: string
  tagline: Localized<string>
  description: Localized<string>
  level: Course['level']
  levelLabel: Localized<string>
  basePricePerSession: number
  sessionDurationMinutes: number
  allowedFormats: Course['allowedFormats']
  allowedDurations: Course['allowedDurations']
  allowedSessionsPerWeek: Course['allowedSessionsPerWeek']
  defaultParams: Course['defaultParams']
  skills: Localized<string[]>
  outcomes: Localized<string[]>
  syllabus: LocalizedSyllabusModule[]
  scheduleSlotIds: string[]
}

const LOCALIZED_SCHEDULE_SLOTS: LocalizedScheduleSlot[] = [
  {
    id: 'slot-pagi',
    days: [1, 3, 5],
    daySummary: { id: 'Senin - Jumat', en: 'Mon - Fri' },
    startTime: '09:00',
    endTime: '10:30',
    label: { id: 'Slot Pagi', en: 'Morning Slot' },
    audience: {
      id: 'Cocok untuk mahasiswa kelas siang, freelancer, dan peserta intensif',
      en: 'For students with afternoon classes, freelancers, and intensive learners',
    },
    formats: ['group', 'semi-private', 'private'],
  },
  {
    id: 'slot-sore',
    days: [1, 2, 4, 5],
    daySummary: { id: 'Senin - Jumat', en: 'Mon - Fri' },
    startTime: '16:00',
    endTime: '17:30',
    label: { id: 'Slot Sore', en: 'Afternoon Slot' },
    audience: {
      id: 'Cocok untuk pelajar dan mahasiswa sepulang kuliah',
      en: 'For school and university students after class',
    },
    formats: ['group', 'semi-private', 'private'],
  },
  {
    id: 'slot-malam',
    days: [1, 2, 3, 4],
    daySummary: { id: 'Senin - Jumat', en: 'Mon - Fri' },
    startTime: '19:00',
    endTime: '20:30',
    label: { id: 'Slot Malam', en: 'Evening Slot' },
    audience: {
      id: 'Cocok untuk karyawan selepas jam kerja',
      en: 'For employees after work',
    },
    formats: ['group', 'semi-private', 'private'],
  },
  {
    id: 'slot-akhir-pekan',
    days: [6],
    daySummary: { id: 'Sabtu', en: 'Saturday' },
    startTime: '10:00',
    endTime: '15:00',
    label: { id: 'Slot Akhir Pekan', en: 'Weekend Slot' },
    audience: {
      id: 'Sabtu 10.00 - 11.30 atau 13.30 - 15.00 untuk kelas tambahan, Semi-Private, dan Private',
      en: 'For extra classes, Semi-Private, and Private',
    },
    formats: ['group', 'semi-private', 'private'],
  },
]

const LOCALIZED_COURSES: LocalizedCourse[] = [
  {
    id: 'daily-conversation',
    name: 'Daily Conversation',
    tagline: {
      id: 'Lancar berbicara dan mendengar untuk percakapan harian.',
      en: 'Speak and listen more fluently in everyday conversation.',
    },
    description: {
      id: 'Melatih kelancaran berbicara dan mendengar untuk percakapan harian, perjalanan, dan obrolan santai.',
      en: 'Builds fluent speaking and listening for daily conversation, travel, and casual chat.',
    },
    level: 'beginner',
    levelLabel: {
      id: 'Dasar - Menengah (A1-B1)',
      en: 'Beginner to Intermediate (A1-B1)',
    },
    basePricePerSession: 95_000,
    sessionDurationMinutes: 90,
    allowedFormats: ['group', 'semi-private', 'private'],
    allowedDurations: [1, 3, 6],
    allowedSessionsPerWeek: [2, 3],
    defaultParams: {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 2,
    },
    skills: {
      id: ['Speaking', 'Listening', 'Pengucapan', 'Kosakata situasional'],
      en: ['Speaking', 'Listening', 'Pronunciation', 'Situational vocabulary'],
    },
    outcomes: {
      id: [
        'Mampu memulai obrolan, bertanya, dan merespons lawan bicara tanpa menerjemahkan kata per kata di kepala.',
      ],
      en: [
        'You can start a conversation, ask questions, and respond without translating word by word in your head.',
      ],
    },
    syllabus: [
      {
        id: 'dc-1',
        title: {
          id: 'Sesi 1-2: Bunyi kata dan intonasi dasar',
          en: 'Sessions 1-2: Word sounds and basic intonation',
        },
        sessions: 2,
        focus: {
          id: ['Bunyi vokal-konsonan yang sering keliru', 'Intonasi kalimat tanya', 'Perkenalan wajar'],
          en: [
            'Vowel and consonant sounds that are often confused',
            'Question intonation',
            'Natural introductions',
          ],
        },
        outcome: {
          id: 'Lebih sadar terhadap pelafalan yang sering tertukar saat membuka percakapan.',
          en: 'More aware of the sounds you tend to mix up when opening a conversation.',
        },
      },
      {
        id: 'dc-2',
        title: {
          id: 'Sesi 3-4: Percakapan layanan harian',
          en: 'Sessions 3-4: Everyday service conversations',
        },
        sessions: 2,
        focus: {
          id: ['Situasi di kafe dan transportasi', 'Membuat janji temu', 'Meminta penjelasan ulang dengan sopan'],
          en: [
            'Situations at cafes and on public transport',
            'Making appointments',
            'Politely asking someone to repeat or explain',
          ],
        },
        outcome: {
          id: 'Berani menanyakan detail layanan dan merespons balik tanpa ragu.',
          en: 'Ask about service details and answer back without hesitating.',
        },
      },
      {
        id: 'dc-3',
        title: {
          id: 'Sesi 5-6: Bercerita secara runtut',
          en: 'Sessions 5-6: Telling a story in order',
        },
        sessions: 2,
        focus: {
          id: ['Rutinitas harian', 'Pengalaman lampau', 'Rencana ke depan'],
          en: ['Daily routines', 'Past experiences', 'Future plans'],
        },
        outcome: {
          id: 'Mampu menyusun cerita singkat dengan alur waktu yang jelas.',
          en: 'Tell a short story with a clear timeline.',
        },
      },
      {
        id: 'dc-4',
        title: {
          id: 'Sesi 7-8: Diskusi ringan dan evaluasi',
          en: 'Sessions 7-8: Light discussion and review',
        },
        sessions: 2,
        focus: {
          id: ['Simulasi diskusi kelompok topik ringan', 'Evaluasi pengucapan individu bersama pengajar'],
          en: [
            'Simulated small-group discussion on easy topics',
            'Individual pronunciation review with the teacher',
          ],
        },
        outcome: {
          id: 'Mendapat catatan perbaikan pribadi untuk sesi atau level berikutnya.',
          en: 'Leave with personal improvement notes for the next sessions or level.',
        },
      },
    ],
    scheduleSlotIds: ['slot-pagi', 'slot-sore', 'slot-malam', 'slot-akhir-pekan'],
  },
  {
    id: 'general-foundation',
    name: 'General English Foundation',
    tagline: {
      id: 'Fondasi tata bahasa, baca tulis, dan bicara seimbang.',
      en: 'A balanced base in grammar, reading, writing, and speaking.',
    },
    description: {
      id: 'Memperkuat tata bahasa, kosakata, membaca, menulis, dan berbicara dari pondasi awal.',
      en: 'Strengthens grammar, vocabulary, reading, writing, and speaking from the ground up.',
    },
    level: 'all-levels',
    levelLabel: {
      id: 'Pemula - Menengah Atas (A1-B2)',
      en: 'Beginner to Upper Intermediate (A1-B2)',
    },
    basePricePerSession: 100_000,
    sessionDurationMinutes: 90,
    allowedFormats: ['group', 'semi-private', 'private'],
    allowedDurations: [1, 3, 6],
    allowedSessionsPerWeek: [2, 3],
    defaultParams: {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 2,
    },
    skills: {
      id: ['Grammar in context', 'Reading', 'Writing', 'Listening & Speaking'],
      en: ['Grammar in context', 'Reading', 'Writing', 'Listening & Speaking'],
    },
    outcomes: {
      id: [
        'Memahami pola kalimat inti dalam konteks nyata serta mampu menulis paragraf pendek dengan struktur benar.',
      ],
      en: [
        'You understand core sentence patterns in real contexts and can write a short paragraph with correct structure.',
      ],
    },
    syllabus: [
      {
        id: 'gf-1',
        title: {
          id: 'Sesi 1-2: Pola kalimat dasar dan tenses inti',
          en: 'Sessions 1-2: Basic sentence patterns and core tenses',
        },
        sessions: 2,
        focus: {
          id: ['Struktur kalimat inti', 'Penggunaan tenses dalam percakapan nyata', 'Kosakata kerja harian'],
          en: ['Core sentence structure', 'Using tenses in real conversation', 'Everyday work vocabulary'],
        },
        outcome: {
          id: 'Memakai pola kalimat tanpa harus menghafal rumus kaku.',
          en: 'Use sentence patterns without memorizing rigid formulas.',
        },
      },
      {
        id: 'gf-2',
        title: {
          id: 'Sesi 3-4: Membaca teks dan tanya jawab aktif',
          en: 'Sessions 3-4: Reading texts and active Q&A',
        },
        sessions: 2,
        focus: {
          id: ['Menangkap gagasan utama teks pendek', 'Latihan kalimat tanya-jawab aktif di kelas'],
          en: ['Finding the main idea of short texts', 'Active question-and-answer practice in class'],
        },
        outcome: {
          id: 'Lebih cepat memahami bacaan pendek sekaligus mengomentarinya secara lisan.',
          en: 'Understand short readings faster and comment on them out loud.',
        },
      },
      {
        id: 'gf-3',
        title: {
          id: 'Sesi 5-6: Menulis paragraf singkat',
          en: 'Sessions 5-6: Writing short paragraphs',
        },
        sessions: 2,
        focus: {
          id: ['Kata penghubung yang tepat', 'Penyusunan paragraf singkat', 'Koreksi kesalahan penulisan umum'],
          en: ['Choosing the right linking words', 'Building a short paragraph', 'Correcting common writing mistakes'],
        },
        outcome: {
          id: 'Menghasilkan tulisan singkat yang rapi dan mudah dibaca.',
          en: 'Produce short pieces of writing that are tidy and easy to read.',
        },
      },
      {
        id: 'gf-4',
        title: {
          id: 'Sesi 7-8: Praktik terpadu dan tinjauan level',
          en: 'Sessions 7-8: Combined practice and level review',
        },
        sessions: 2,
        focus: {
          id: ['Membaca teks lalu mendiskusikannya secara lisan', 'Umpan balik kemajuan level'],
          en: ['Reading a text, then discussing it aloud', 'Feedback on your level progress'],
        },
        outcome: {
          id: 'Mengetahui kesiapan naik ke level atau program spesialisasi berikutnya.',
          en: 'Know whether you are ready for the next level or a specialized program.',
        },
      },
    ],
    scheduleSlotIds: ['slot-pagi', 'slot-sore', 'slot-malam', 'slot-akhir-pekan'],
  },
  {
    id: 'career-business',
    name: 'Career & Business English',
    tagline: {
      id: 'Rapat kerja, email kantor, presentasi, dan wawancara.',
      en: 'Work meetings, office email, presentations, and interviews.',
    },
    description: {
      id: 'Latihan khusus untuk rapat kantor, korespondensi email, presentasi singkat, dan wawancara kerja.',
      en: 'Focused practice for office meetings, email correspondence, short presentations, and job interviews.',
    },
    level: 'intermediate',
    levelLabel: {
      id: 'Pra-Menengah ke atas (A2+)',
      en: 'Pre-Intermediate and above (A2+)',
    },
    basePricePerSession: 120_000,
    sessionDurationMinutes: 90,
    allowedFormats: ['group', 'semi-private', 'private'],
    allowedDurations: [1, 3, 6],
    allowedSessionsPerWeek: [2, 3],
    defaultParams: {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 2,
    },
    skills: {
      id: ['Rapat kantor', 'Email profesional', 'Presentasi 5 menit', 'Wawancara kerja'],
      en: ['Office meetings', 'Professional email', '5-minute presentation', 'Job interviews'],
    },
    outcomes: {
      id: [
        'Menyampaikan pendapat dalam rapat dengan lebih tenang, menulis email kerja yang jelas, dan siap menghadapi wawancara berbahasa Inggris.',
      ],
      en: [
        'You speak up in meetings more calmly, write clear work emails, and feel ready for an interview in English.',
      ],
    },
    syllabus: [
      {
        id: 'cb-1',
        title: {
          id: 'Sesi 1-2: Penulisan email dan ringkasan rapat',
          en: 'Sessions 1-2: Writing emails and meeting summaries',
        },
        sessions: 2,
        focus: {
          id: ['Email permintaan dan tindak lanjut', 'Penolakan sopan', 'Ringkasan hasil rapat'],
          en: ['Request and follow-up emails', 'Polite refusals', 'Summaries of meeting results'],
        },
        outcome: {
          id: 'Menulis korespondensi kantor yang ringkas dan profesional.',
          en: 'Write concise, professional office correspondence.',
        },
      },
      {
        id: 'cb-2',
        title: {
          id: 'Sesi 3-4: Komunikasi rapat kerja',
          en: 'Sessions 3-4: Communicating in work meetings',
        },
        sessions: 2,
        focus: {
          id: ['Bahasa rapat luring dan daring', 'Cara menyela dengan sopan', 'Menyampaikan perbedaan pendapat'],
          en: ['Meeting language, in person and online', 'Interrupting politely', 'Expressing disagreement'],
        },
        outcome: {
          id: 'Tetap aktif dalam diskusi tim tanpa terdengar kaku atau terlalu keras.',
          en: 'Stay active in team discussions without sounding stiff or too blunt.',
        },
      },
      {
        id: 'cb-3',
        title: {
          id: 'Sesi 5-6: Presentasi singkat dan tanya jawab',
          en: 'Sessions 5-6: Short presentations and Q&A',
        },
        sessions: 2,
        focus: {
          id: ['Menyusun presentasi 5 menit', 'Membaca angka sederhana', 'Menangani pertanyaan audiens'],
          en: ['Building a 5-minute presentation', 'Reading simple figures aloud', 'Handling audience questions'],
        },
        outcome: {
          id: 'Mampu membawakan poin utama presentasi secara terstruktur.',
          en: 'Deliver the main points of a presentation in a clear structure.',
        },
      },
      {
        id: 'cb-4',
        title: {
          id: 'Sesi 7-8: Simulasi wawancara atau negosiasi',
          en: 'Sessions 7-8: Interview or negotiation simulation',
        },
        sessions: 2,
        focus: {
          id: ['Simulasi wawancara kerja', 'Negosiasi klien sesuai bidang kerja peserta'],
          en: ['Job interview simulation', "Client negotiation based on each student's field"],
        },
        outcome: {
          id: 'Lebih siap menjawab pertanyaan kritis dalam skenario kerja nyata.',
          en: 'Better prepared to answer tough questions in realistic work scenarios.',
        },
      },
    ],
    scheduleSlotIds: ['slot-malam', 'slot-akhir-pekan', 'slot-pagi'],
  },
  {
    id: 'ielts-toefl-prep',
    name: 'IELTS & TOEFL Preparation',
    tagline: {
      id: 'Strategi empat bagian tes, koreksi esai, dan mock test.',
      en: 'Strategies for all four test sections, essay feedback, and mock tests.',
    },
    description: {
      id: 'Pendalaman strategi empat bagian tes, bedah pola soal, koreksi esai, dan simulasi berbatas waktu.',
      en: 'Deeper work on strategies for the four test sections, question pattern analysis, essay feedback, and timed simulations.',
    },
    level: 'upper-intermediate',
    levelLabel: {
      id: 'Menengah ke atas (B1+)',
      en: 'Intermediate and above (B1+)',
    },
    basePricePerSession: 135_000,
    sessionDurationMinutes: 90,
    allowedFormats: ['group', 'semi-private', 'private'],
    allowedDurations: [1, 3, 6],
    allowedSessionsPerWeek: [2, 3],
    defaultParams: {
      classFormat: 'group',
      durationMonths: 3,
      sessionsPerWeek: 3,
    },
    skills: {
      id: ['Listening', 'Reading', 'Writing Task 1 & 2', 'Speaking / Structure'],
      en: ['Listening', 'Reading', 'Writing Task 1 & 2', 'Speaking / Structure'],
    },
    outcomes: {
      id: [
        'Memahami rubrik penilaian penguji dan terbiasa mengatur waktu pada bagian Listening, Reading, Writing, dan Speaking.',
      ],
      en: [
        'You understand how examiners score and get used to managing your time in Listening, Reading, Writing, and Speaking.',
      ],
    },
    syllabus: [
      {
        id: 'it-1',
        title: {
          id: 'Sesi 1-2: Pemetaan skor dan teknik Reading',
          en: 'Sessions 1-2: Score mapping and Reading techniques',
        },
        sessions: 2,
        focus: {
          id: ['Pemetaan skor awal', 'Pengenalan format ujian', 'Teknik skimming dan scanning Reading'],
          en: ['Baseline score mapping', 'Introduction to the test format', 'Skimming and scanning techniques for Reading'],
        },
        outcome: {
          id: 'Menemukan informasi kunci bacaan panjang lebih cepat sesuai batas waktu.',
          en: 'Find key information in long passages faster, within the time limit.',
        },
      },
      {
        id: 'it-2',
        title: {
          id: 'Sesi 3-4: Pola pengecoh Listening dan tata bahasa ujian',
          en: 'Sessions 3-4: Listening distractor patterns and exam grammar',
        },
        sessions: 2,
        focus: {
          id: ['Pola pengecoh Listening', 'Penguatan struktur kalimat ujian'],
          en: ['Listening distractor patterns', 'Strengthening exam sentence structure'],
        },
        outcome: {
          id: 'Mengurangi kehilangan poin akibat perubahan informasi di audio soal.',
          en: 'Lose fewer points when information changes in the audio.',
        },
      },
      {
        id: 'it-3',
        title: {
          id: 'Sesi 5-6: Kerangka Writing Task 1 dan Task 2',
          en: 'Sessions 5-6: Writing Task 1 and Task 2 frameworks',
        },
        sessions: 2,
        focus: {
          id: ['Struktur esai Task 1 dan Task 2', 'Pemeriksaan tata bahasa per kalimat'],
          en: ['Essay structure for Task 1 and Task 2', 'Sentence-by-sentence grammar checks'],
        },
        outcome: {
          id: 'Menyusun argumen dan ringkasan data sesuai kriteria penilai.',
          en: 'Build arguments and data summaries that match the scoring criteria.',
        },
      },
      {
        id: 'it-4',
        title: {
          id: 'Sesi 7-8: Simulasi Speaking 1-on-1 dan mini mock test',
          en: 'Sessions 7-8: 1-on-1 Speaking simulation and mini mock test',
        },
        sessions: 2,
        focus: {
          id: ['Simulasi wawancara Speaking 1-on-1', 'Latihan mini mock test berbatas waktu'],
          en: ['1-on-1 Speaking interview simulation', 'Timed mini mock test practice'],
        },
        outcome: {
          id: 'Terbiasa menghadapi ritme dan tekanan waktu ujian resmi.',
          en: 'Get used to the pace and time pressure of the official exam.',
        },
      },
    ],
    scheduleSlotIds: ['slot-sore', 'slot-malam', 'slot-akhir-pekan'],
  },
  {
    id: 'custom-intensive',
    name: 'Custom Private Intensive',
    tagline: {
      id: 'Program khusus 1-on-1 mengikuti tenggat dan materi Anda.',
      en: 'A 1-on-1 program built around your deadline and your materials.',
    },
    description: {
      id: 'Kelas tatap muka 1-on-1 dengan materi dan jadwal yang disusun khusus mengikuti target tenggat Anda.',
      en: 'Face-to-face 1-on-1 classes with content and schedule built around your target deadline.',
    },
    level: 'all-levels',
    levelLabel: {
      id: 'Semua level (asesmen awal)',
      en: 'All levels (initial assessment)',
    },
    basePricePerSession: 125_000,
    sessionDurationMinutes: 90,
    allowedFormats: ['private'],
    allowedDurations: [1, 3, 6],
    allowedSessionsPerWeek: [2, 3],
    defaultParams: {
      classFormat: 'private',
      durationMonths: 1,
      sessionsPerWeek: 3,
    },
    skills: {
      id: ['Kurikulum kustom', 'Speaking 1-on-1', 'Dokumen nyata peserta', 'Jadwal fleksibel'],
      en: ['Custom curriculum', '1-on-1 speaking', 'Your real documents', 'Flexible schedule'],
    },
    outcomes: {
      id: [
        'Kemajuan terarah untuk kebutuhan mendesak seperti wawancara beasiswa, presentasi pimpinan, atau pindah tugas kerja.',
      ],
      en: [
        'Focused progress for urgent needs such as a scholarship interview, a presentation to leadership, or a work relocation.',
      ],
    },
    syllabus: [
      {
        id: 'ci-1',
        title: {
          id: 'Tahap 1: Asesmen kemampuan awal dan pemetaan target',
          en: 'Stage 1: Initial assessment and target mapping',
        },
        sessions: 2,
        focus: {
          id: ['Asesmen 1-on-1', 'Pemetaan celah kemampuan', 'Penetapan target mingguan bersama pengajar'],
          en: ['1-on-1 assessment', 'Mapping skill gaps', 'Setting weekly targets with the teacher'],
        },
        outcome: {
          id: 'Rencana belajar tertulis yang selaras dengan tenggat waktu Anda.',
          en: 'A written study plan that fits your deadline.',
        },
      },
      {
        id: 'ci-2',
        title: {
          id: 'Tahap 2: Latihan memakai bahan nyata Anda',
          en: 'Stage 2: Practice with your own materials',
        },
        sessions: 4,
        focus: {
          id: ['Draf esai beasiswa', 'Dek presentasi kantor', 'Skenario wawancara atau rapat khusus'],
          en: ['Scholarship essay drafts', 'Office presentation decks', 'Interview or meeting scenarios tailored to you'],
        },
        outcome: {
          id: 'Materi latihan langsung terpakai untuk kebutuhan nyata di luar kelas.',
          en: 'Practice material you can use right away for real needs outside class.',
        },
      },
      {
        id: 'ci-3',
        title: {
          id: 'Tahap 3: Evaluasi rutin setiap pekan',
          en: 'Stage 3: Weekly evaluation',
        },
        sessions: 2,
        focus: {
          id: ['Evaluasi progres mingguan', 'Penyesuaian fokus latihan dan simulasi akhir'],
          en: ['Weekly progress evaluation', 'Adjusting practice focus and a final simulation'],
        },
        outcome: {
          id: 'Target spesifik tercapai dalam rentang waktu yang disepakati.',
          en: 'Your specific target is reached within the agreed timeframe.',
        },
      },
    ],
    scheduleSlotIds: ['slot-pagi', 'slot-sore', 'slot-malam', 'slot-akhir-pekan'],
  },
]

export function getScheduleSlots(lang: Lang): ScheduleSlot[] {
  return LOCALIZED_SCHEDULE_SLOTS.map((slot) => ({
    id: slot.id,
    days: slot.days,
    daySummary: slot.daySummary[lang],
    startTime: formatTimeByLang(slot.startTime, lang),
    endTime: formatTimeByLang(slot.endTime, lang),
    label: slot.label[lang],
    audience: slot.audience[lang],
    formats: slot.formats,
  }))
}

export function getCourses(lang: Lang): Course[] {
  return LOCALIZED_COURSES.map((course) => {
    const syllabus: SyllabusModule[] = course.syllabus.map((mod) => ({
      id: mod.id,
      title: mod.title[lang],
      sessions: mod.sessions,
      focus: mod.focus[lang],
      outcome: mod.outcome[lang],
    }))

    return {
      id: course.id,
      name: course.name,
      tagline: course.tagline[lang],
      description: course.description[lang],
      level: course.level,
      levelLabel: course.levelLabel[lang],
      basePricePerSession: course.basePricePerSession,
      sessionDurationMinutes: course.sessionDurationMinutes,
      allowedFormats: course.allowedFormats,
      allowedDurations: course.allowedDurations,
      allowedSessionsPerWeek: course.allowedSessionsPerWeek,
      defaultParams: course.defaultParams,
      skills: course.skills[lang],
      outcomes: course.outcomes[lang],
      syllabus,
      scheduleSlotIds: course.scheduleSlotIds,
    }
  })
}

export const SCHEDULE_SLOTS: ScheduleSlot[] = getScheduleSlots('id')
export const COURSES: Course[] = getCourses('id')
