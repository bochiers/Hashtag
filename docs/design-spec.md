# Design Specification: HASHTAG (Kursus Bahasa Inggris Offline)

Status: Baseline V1 (mengacu pada `docs/BRIEF.md`, `docs/product-spec.md`, dan `docs/copy.md`).
Aturan keras lintas dokumen: **zero em-dash dan zero en-dash** di seluruh UI, token komentar, copy, alt text, maupun spesifikasi.

---

## 1. Design Read & Dials

- **Design Read**:
  `Reading this as: offline English course company profile and dynamic pricing showcase for Indonesian students and young professionals, with a clean and calm architectural-editorial language, leaning toward Tailwind v4 CSS tokens + Plus Jakarta Sans + restrained Motion.`
- **Dials**:
  - `DESIGN_VARIANCE: 6` (offset dan asimetris terkendali antar section; seluruh layout multi-kolom collapse ke single-column `w-full` pada viewport `< 768px`)
  - `MOTION_INTENSITY: 5` (transisi fluid bermakna via `motion/react`: hero entrance, scroll-reveal `whileInView` sekali, `layoutId` tab/format indicator, accordion smooth, tactile `:active` scale; tanpa loop tak terbatas, tanpa `window.addEventListener('scroll')`, wajib hormati `useReducedMotion()`)
  - `VISUAL_DENSITY: 3` (lega, ruang bernapas luas `py-16 md:py-24`, body `max-w-[65ch]`, kontras jelas tanpa clutter)
- **Page Theme Lock**: Light mode utama (`#F6F8F6`) terkunci konsisten dari Navbar hingga Footer. Tidak ada section gelap mendadak di tengah halaman atau footer hitam pekat.

---

## 2. Palette & WCAG AA Contrast Verification

Tema visual **Clean & Calm** dibangun di atas mineral off-white bernuansa sage tipis dan satu warna aksen **Deep Pine Forest** (`#1B4D3E`). Pilihan ini secara sadar menghindari AI-purple gradient, beige+brass+espresso template, serta hitam murni `#000000`.

### 2.1 Color Tokens (`@theme` di `src/index.css`)

| Token | Hex | Peran |
|---|---|---|
| `--color-canvas` | `#F6F8F6` | Latar belakang halaman utama (light off-white mineral sage) |
| `--color-surface` | `#FFFFFF` | Permukaan panel utama (kalkulator summary, kartu form, drawer silabus) |
| `--color-surface-alt` | `#EDF1ED` | Permukaan lembut sekunder (bento tint, band pendaftaran, footer) |
| `--color-ink` | `#141A17` | Teks utama, heading, nilai harga (slate-forest gelap, bukan `#000000`) |
| `--color-muted` | `#4B5751` | Teks pendukung, subjudul, deskripsi sekunder, caption |
| `--color-placeholder` | `#58655E` | Teks placeholder form input |
| `--color-accent` | `#1B4D3E` | Aksen tunggal utama (Deep Pine Forest) untuk CTA, active state, focus ring |
| `--color-accent-hover` | `#143B2F` | State hover tombol primary CTA |
| `--color-accent-soft` | `#E3EDE8` | Wash lembut untuk pilihan aktif, highlight bento cell, banner paket |
| `--color-accent-ink` | `#FFFFFF` | Teks kontras tinggi di atas `--color-accent` |
| `--color-border` | `#D8E0DB` | Garis pemisah tipis dan border panel netral |
| `--color-border-strong` | `#B8C5BD` | Border form input agar batas field jelas |
| `--color-success` | `#166534` | Status sukses pengajuan trial & tersalin |
| `--color-danger` | `#B91C1C` | Pesan error validasi form inline |

### 2.2 Verifikasi Rasio Kontras (WCAG AA >= 4.5:1)

Seluruh pasangan warna di bawah sudah diverifikasi secara matematis:
- `ink` (`#141A17`) di atas `canvas` (`#F6F8F6`): **16.54:1** (AAA)
- `ink` (`#141A17`) di atas `surface` (`#FFFFFF`): **17.65:1** (AAA)
- `ink` (`#141A17`) di atas `surface-alt` (`#EDF1ED`): **15.47:1** (AAA)
- `muted` (`#4B5751`) di atas `canvas` (`#F6F8F6`): **7.07:1** (AAA)
- `muted` (`#4B5751`) di atas `surface-alt` (`#EDF1ED`): **6.62:1** (AA+)
- `accent-ink` (`#FFFFFF`) di atas `accent` (`#1B4D3E`): **9.64:1** (AAA)
- `accent` (`#1B4D3E`) di atas `canvas` (`#F6F8F6`): **9.04:1** (AAA)
- `accent` (`#1B4D3E`) di atas `accent-soft` (`#E3EDE8`): **8.06:1** (AAA)
- `placeholder` (`#58655E`) di atas `surface` (`#FFFFFF`): **6.11:1** (AA+)
- `danger` (`#B91C1C`) di atas `surface` (`#FFFFFF`): **6.47:1** (AA+)
- `success` (`#166534`) di atas `surface` (`#FFFFFF`): **7.13:1** (AAA)

**Color Consistency Lock**: Hanya `--color-accent` (`#1B4D3E`) yang dipakai sebagai warna aksi dan sorotan aktif di seluruh halaman. Tidak ada warna biru, ungu, atau amber kompetitor di section lain.

---

## 3. Typography & Self-Hosted Font Pairing

Menghindari font default LLM (`Inter`, `Fraunces`, `Instrument Serif`). Menggunakan pasangan humanist-geometric sans dan mono teknis yang di-self-host dalam format `.woff2` di `public/fonts/` dengan `font-display: swap`:

- **Display & UI / Body (`--font-sans`)**: `Plus Jakarta Sans` (weights `400`, `400 italic`, `500`, `600`, `700`) dengan fallback `'Segoe UI', system-ui, -apple-system, sans-serif`.
- **Tabular Numbers & Slot Waktu (`--font-mono`)**: `IBM Plex Mono` (weights `400`, `500`) dengan fallback `ui-monospace, SFMono-Regular, monospace`. Dipakai untuk nominal `Rp` di kalkulator, durasi `90 menit`, dan jam slot kelas (`09.00 - 10.30`).

### Skala Typografi

| Peran | Ukuran & Skala | Line Height | Tracking | Catatan |
|---|---|---|---|---|
| Hero H1 | `clamp(2.25rem, 4.2vw, 3.5rem)` | `1.12` | `-0.025em` | Max 2 baris di desktop; weight `600` |
| Section H2 | `clamp(1.75rem, 3vw, 2.5rem)` | `1.15` | `-0.02em` | Weight `600` |
| Card / Sub H3 | `1.125rem` - `1.25rem` | `1.3` | `-0.01em` | Weight `600` |
| Body Copy | `1rem` (`16px`) | `1.65` | `0` | Batas lebar `max-w-[65ch]` |
| Dynamic Price | `clamp(1.875rem, 2.6vw, 2.25rem)` | `1.1` | `-0.02em` | Wajib `tabular-nums`, weight `600` |
| Small / Helper | `0.875rem` (`14px`) / `0.75rem` (`12px`) | `1.5` | `0` | Kontras tetap >= 4.5:1 (`--color-muted`) |

Aturan **Italic Descender Clearance**: apabila ada penekanan italic pada display headline yang mengandung huruf `y, g, j, p, q`, `line-height` minimal `1.15` dengan padding bawah `pb-1`. Penekanan memakai italic/bold dari keluarga font yang sama (`Plus Jakarta Sans`), bukan mencampur font serif.

---

## 4. Shape Consistency & Iconography Lock

### 4.1 Corner-Radius System
- **Panel Besar & Media** (Hero photo container, Configurator summary card, Form panel, Syllabus drawer): `rounded-2xl` (`16px`).
- **Kartu Bento, Program Selector, Accordion, Input & Select, Button**: `rounded-xl` (`12px`).
- **Tag / Chip Kecil Non-Interaktif** (misal tag `Hemat 10%`, badge `90 menit`): `rounded-full`.
- Tidak ada pencampuran sudut `0px` tajam dengan komponen membulat di luar garis pemisah hairline horizontal.

### 4.2 Iconography
- Satu keluarga icon: `@phosphor-icons/react` (default `weight="regular"` atau `"duotone"` seperlunya untuk aksen tenang, dan `"bold"` untuk logo mark `Hash`).
- Dilarang mencampur Lucide atau membuat SVG dekoratif besar manual.
- Dilarang status dot dekoratif berwarna di depan nav link, list item, atau judul section.

---

## 5. Section Layout Architecture (6 Layout Families Berbeda)

Untuk menghindari pengulangan kartu 3-kolom atau pola zigzag berulang, setiap section memakai keluarga layout yang berbeda.

### 5.0 Sticky Navbar (`h-16` = 64px, max 80px)
- Single-line di desktop (`lg` 1024px ke atas) dengan background `bg-[var(--color-canvas)]/90 backdrop-blur-md border-b border-[var(--color-border)]`.
- Kiri: Brand `HASHTAG` dengan icon `Hash` (`@phosphor-icons/react`) dalam square rounded-lg aksen `#1B4D3E`.
- Tengah: 4 anchor link 1 baris (`Metode Offline`, `Paket & Harga`, `Alur & Jadwal`, `FAQ`).
- Kanan: 1 CTA button `Daftar Trial Offline` (`whitespace-nowrap`, `bg-[var(--color-accent)] text-white`).
- Mobile `< 768px`: Brand + tombol menu (`List`/`X`) yang membuka panel drawer vertikal bersih.

### 5.1 Hero Section (`Asymmetric Split Hero`, `min-h-[100dvh]`, `pt-20 md:pt-24 pb-16`)
- **Layout Family**: Asymmetric 12-column split (`lg:grid-cols-12 gap-10 lg:gap-12 items-center`).
- **Stack Discipline**: 0 eyebrow di hero (hemat kuota eyebrow), 1 Headline H1 (`lg:col-span-6`, max 2 baris), 1 Subtext (`18` kata, `max-w-[52ch]`), dan 1 CTA group (`Daftar Trial Offline` primary + `Hitung Biaya Paket` secondary outline).
- **Visual**: Foto kelas tatap muka (`lg:col-span-6`) dengan `aspect-[4/3]`, `object-cover`, `rounded-2xl`, border tipis `border-[var(--color-border)]`, tanpa overlay pill/badge di atas foto.
- **Mobile Collapse `< 768px`**: Stack vertikal (`grid-cols-1`), teks dan CTA tampil paling atas agar langsung terlihat di viewport awal tanpa scroll, foto tepat di bawahnya.

### 5.2 Section Keunggulan Kelas Offline (`#metode` - `Asymmetric Bento Grid`)
- **Layout Family**: Vertical section header + 4-cell Asymmetric Bento Grid (`grid-cols-1 md:grid-cols-12 gap-5`).
- **Header Discipline**: Eyebrow tunggal di seluruh halaman (`KELAS TATAP MUKA` dengan `text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]`), H2, dan 1 paragraf pengantar ditumpuk vertikal (bukan split-header mengambang).
- **Bento Diversity (4 item = 4 cell, 0 cell kosong)**:
  1. Cell 1 (`md:col-span-7`, `bg-[var(--color-surface)] border border-[var(--color-border)]`): **Koreksi pelafalan saat itu juga** dilengkapi foto pendukung di sisi kanan/bawah cell (`aspect-[16/10]`, `object-cover`, `rounded-xl`).
  2. Cell 2 (`md:col-span-5`, `bg-[var(--color-accent-soft)] border border-[var(--color-accent)]/15`): **Giliran bicara merata di kelas kecil** dengan sorotan tipografi angka jelas (`Maks. 6 orang` dan `90 menit`).
  3. Cell 3 (`md:col-span-5`, `bg-[var(--color-surface-alt)] border border-[var(--color-border)]`): **Latihan percakapan tanpa jeda audio**.
  4. Cell 4 (`md:col-span-7`, `bg-[var(--color-surface)] border border-[var(--color-border)]`): **Modul cetak dan catatan fisik** dengan komposisi horizontal internal (icon block + copy).
- **Mobile Collapse `< 768px`**: `grid-cols-1 gap-4`.

### 5.3 Section Paket & Kalkulator Harga Dinamis (`#paket` - `Interactive Workbench Split`)
- **Layout Family**: Vertical section header (tanpa eyebrow) + 2-Panel Interactive Workbench (`grid-cols-1 lg:grid-cols-12 gap-8 items-start`).
- **Panel Kontrol Kiri (`lg:col-span-7`, `space-y-8`)**:
  1. **1. Program Kursus**: Grid 2 kolom (`grid-cols-1 sm:grid-cols-2 gap-3`; item ke-5 `Custom Private Intensive` membentang penuh `sm:col-span-2` agar tidak menyisakan lubang di grid!). Setiap pilihan adalah tombol radio-card interaktif yang menampilkan:
     - Nama program, rentang level (`A1-B1`, dll.), ringkasan 1 kalimat, serta baseline tarif per sesi (`tabular-nums`).
     - Status aktif: border `2px solid var(--color-accent)`, latar `bg-[var(--color-accent-soft)]/55`, dan indikator checkmark halus.
     - Tombol link inline `Lihat Silabus` (menggunakan `stopPropagation` agar tidak membingungkan seleksi, atau tombol terpisah di footer kartu) untuk membuka Drawer Silabus.
  2. **2. Format Kelas Offline**: Segmented selector 3 kolom (`grid-cols-1 sm:grid-cols-3 gap-3`) untuk `Small Group` (1.0x), `Semi-Private` (1.5x), dan `Private 1-on-1` (2.2x). Menggunakan `motion` `layoutId="active-format-bg"` saat berpindah pilihan. Jika program `custom-intensive` dipilih, opsi `Small Group` dan `Semi-Private` menjadi disabled (`opacity-45 cursor-not-allowed`) disertai catatan pendek jujur: `Program ini khusus menggunakan format Private 1-on-1.`
  3. **3. Durasi Paket**: Segmented control 3 kolom (`grid-cols-3 gap-3`): `1 Bulan` (tanpa ikatan panjang), `3 Bulan` (badge `Hemat 10%`), `6 Bulan` (badge `Hemat 15%`).
  4. **4. Jumlah Pertemuan**: 2-option toggle (`grid-cols-1 sm:grid-cols-2 gap-3`): `2x / minggu` (`8 sesi/bln`) dan `3x / minggu` (`12 sesi/bln`).
- **Panel Output Kanan (`lg:col-span-5`, `lg:sticky lg:top-24`)**:
  - Kartu putih `bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-[0_10px_30px_-15px_rgba(20,26,23,0.08)]` dengan accent top bar `h-1.5 bg-[var(--color-accent)]`.
  - Isi panel (tanpa tabel bergaris kaku):
    - Header ringkas: Nama program terpilih + Format kelas + Level.
    - Blok harga utama: label `Estimasi Total Biaya`, nominal besar `Rp X.XXX.XXX` (`tabular-nums`), dan sub-baris `Setara per bulan: Rp XXX.XXX`.
    - Daftar metrik 4 baris dengan pemisah `divide-y divide-[var(--color-border)]` ringan:
      - `Tarif per sesi (90 menit)`: `Rp XXX.XXX` (jika ada diskon, tampilkan tarif final per sesi)
      - `Total pertemuan`: `XX sesi (XX jam)`
      - `Potongan durasi`: `0%` atau `-Rp XXX.XXX (Hemat 10%/15%)`
      - `Kelengkapan`: `Modul cetak + Placement test (Rp 0)`
    - Catatan keterbukaan tarif (`text-xs text-[var(--color-muted)]`).
    - Action Stack:
      - Primary CTA (`w-full`, 1 baris): `Pilih Paket Ini` -> menyimpan state pilihan, mengisi form `#daftar`, dan smooth scroll ke `#daftar`.
      - Secondary CTA (`w-full`, 1 baris): `Lihat Silabus` -> membuka accessible Drawer/Modal silabus program yang sedang aktif.
- **Mobile Collapse `< 768px`**: Stack vertikal (`lg:sticky` dinonaktifkan otomatis di bawah `lg`), kontrol di atas dan panel estimasi tepat di bawahnya.

### 5.4 Syllabus Drawer / Modal (Sub-view interaktif dari `#paket`)
- Slide-over drawer di kanan pada desktop (`max-w-lg w-full h-full`) atau bottom/full sheet di mobile, dengan backdrop overlay `bg-[#141A17]/35 backdrop-blur-[2px]`.
- Mengimplementasikan `Escape` key handler, close button (`X` dari `@phosphor-icons/react`), `role="dialog"`, `aria-modal="true"`, dan `AnimatePresence`.
- Menampilkan: Nama program, level awal, target output belajar, daftar 3-4 blok silabus bernomor urut, serta CTA `Pilih Paket Ini` di footer drawer.

### 5.5 Section Alur Belajar & Slot Jadwal Offline (`#jadwal` - `Stepped Timeline + Schedule Matrix`)
- **Layout Family**: Two-band chronological flow (`py-16 md:py-24`).
- **Band 1 (4 Langkah Pendaftaran)**: Horizontal 4-column steps (`grid-cols-1 md:grid-cols-4 gap-6`) dengan garis konektor horizontal halus di desktop (`hidden md:block`). Nomor langkah `1` sampai `4` diletakkan sebagai circular step badge fungsional di dalam alur, bukan eyebrow section.
- **Band 2 (4 Slot Waktu Kelas Offline + Foto Ruang Kelas)**:
  - Grid 2x2 atau 4 kolom (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`) di atas surface tenang (`bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-5`), menampilkan nama slot, jam dalam `--font-mono` (`09.00 - 10.30`), dan keterangan audiens.
  - Strip informasi lokasi di bawah jadwal menampilkan foto ruang kelas tenang (`aspect-[21/9]` di desktop, `aspect-[16/9]` di mobile) berdampingan dengan catatan jujur: `[Alamat cabang HASHTAG menyusul]`.

### 5.6 Section FAQ (`#faq` - `Two-Column Editorial Disclosure`)
- **Layout Family**: Sticky Sidebar + Accordion Stack (`grid-cols-1 lg:grid-cols-12 gap-10 items-start`).
- **Kolom Kiri (`lg:col-span-4`)**: H2 `Pertanyaan yang sering ditanyakan`, subteks pendek, dan foto pendukung ruang belajar (`aspect-[4/3] rounded-2xl object-cover`, tanpa badge overlay).
- **Kolom Kanan (`lg:col-span-8`)**: 6 item Accordion dengan divider tipis (`border-b border-[var(--color-border)]`), tombol full-width dengan icon `CaretDown` yang berotasi 180 derajat saat terbuka, serta konten jawaban menggunakan `AnimatePresence` + `motion.div` (height/opacity, fallback instan saat `useReducedMotion()` aktif).

### 5.7 Section Pendaftaran Trial Offline (`#daftar` - `Focused Conversion Band`) & Footer
- **Layout Family**: Tinted Surface Conversion Split (`bg-[var(--color-surface-alt)] border-y border-[var(--color-border)]`) diikuti Light Footer 3 kolom.
- **Kolom Kiri (`lg:col-span-5`)**: H2, paragraf pengantar jujur, dan **Selected Package Banner** (menampilkan ringkasan paket jika user klik `Pilih Paket Ini` dari kalkulator, lengkap dengan total estimasi dan format kelas). Di bawahnya terdapat info jujur status pembukaan: `[Alamat cabang HASHTAG menyusul]` dan `[Kontak admin menyusul]`.
- **Kolom Kanan (`lg:col-span-7`)**: Form card putih (`bg-[var(--color-surface)] rounded-2xl p-6 md:p-8 border border-[var(--color-border)]`).
  - Setiap field block memakai `flex flex-col gap-2`: `<label>` di atas input, `<input>` / `<select>` / `<textarea>` dengan border `#B8C5BD`, focus ring `2px` `#1B4D3E`, placeholder `#58655E` (6.11:1), dan error inline `#B91C1C` di bawah input.
  - **Success State**: Mengganti atau menampilkan panel konfirmasi hijau tenang (`#166534` / `#E3EDE8`) berisi pesan status penyimpanan lokal dan tombol `Salin Ringkasan Paket` dengan feedback status tersalin.
- **Footer**: Latar `#EDF1ED` konsisten (Page Theme Lock), 3 kolom (`Brand HASHTAG`, `Navigasi`, `Cabang & Kontak` dengan placeholder `[Alamat cabang HASHTAG menyusul]` dan `[Kontak admin menyusul]`), serta baris copyright `© 2026 HASHTAG. Seluruh informasi lokasi dan kontak resmi akan diperbarui di halaman ini.` Tanpa version stamp, tanpa city/weather strip.

---

## 6. Motion Specification (`MOTION_INTENSITY: 5`)

Seluruh animasi wajib:
1. Menggunakan `motion/react` (hanya properti `transform` dan `opacity`, ditambah height reveal yang aman pada accordion).
2. Membaca `useReducedMotion()` atau dibungkus `<MotionConfig reducedMotion="user">` di root aplikasi, ditambah fallback `@media (prefers-reduced-motion: reduce)` di `src/index.css`.
3. Tidak pernah memanggil `window.addEventListener('scroll')` atau mengubah React `useState` pada setiap scroll frame.

| Momen | Animasi & Parameter | Alasan Komunikatif |
|---|---|---|
| Hero Entrance | `opacity: 0 -> 1`, `y: 16 -> 0`, durasi `0.45s`, easing `[0.16, 1, 0.3, 1]` | Memandu fokus awal ke headline, CTA, dan visual ruang kelas |
| Section Reveal | `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2 }}` | Memberi ritme baca tenang per section tanpa berulang saat scroll balik |
| Format & Durasi Tab | `motion.span` dengan `layoutId` spring (`stiffness: 380, damping: 32`) | Menunjukkan perpindahan parameter harga secara fisik dan jelas |
| Harga Output Update | Transisi halus `key` atau `opacity` ringan saat angka berubah (`duration: 0.18`) | Memberi umpan balik bahwa kalkulator menghitung ulang nilai baru |
| Syllabus Drawer | Slide-in `x: '100%' -> 0` (desktop) / `y: 24 -> 0` (mobile), `duration: 0.28s` | Memisahkan konteks katalog ringkas dan detail kurikulum tanpa pindah halaman |
| FAQ Accordion | `AnimatePresence` + expand/collapse `opacity` dan `height` `0.24s` | Menjaga halaman tetap ringkas sambil membuka jawaban secara nyaman |
| Button Tactile Push | `active:scale-[0.98] transition-transform duration-150` | Memberi respons tekan nyata pada semua CTA dan kontrol kalkulator |

---

## 7. Visual Asset Slots (Real Photography)

Seluruh slot menggunakan URL foto realistis `https://picsum.photos/seed/<deskriptif>/<w>/<h>` dengan `object-cover`, `loading` yang sesuai (`eager` untuk hero agar LCP cepat, `lazy` untuk section bawah), dan dimensi `width`/`height` eksplisit untuk mencegah CLS (`< 0.1`):

1. **Hero Classroom** (`src/components/sections/HeroSection.tsx`):
   - URL: `https://picsum.photos/seed/hashtag-english-classroom/1200/900`
   - Dimensi: `1200x900` (`aspect-[4/3]`)
   - Alt: `Suasana diskusi kelompok kecil pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.`
2. **Metode Offline Bento Cell 1** (`src/components/sections/OfflineMethodSection.tsx`):
   - URL: `https://picsum.photos/seed/hashtag-english-pronunciation/900/540`
   - Dimensi: `900x540` (`aspect-[5/3]`)
   - Alt: `Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.`
3. **Jadwal & Ruang Belajar Strip** (`src/components/sections/ScheduleFlowSection.tsx`):
   - URL: `https://picsum.photos/seed/hashtag-english-study-room/1200/500`
   - Dimensi: `1200x500` (`aspect-[12/5]`)
   - Alt: `Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami untuk kelompok kecil.`
4. **FAQ Sidebar Photo** (`src/components/sections/FaqSection.tsx`):
   - URL: `https://picsum.photos/seed/hashtag-english-notebook/800/600`
   - Dimensi: `800x600` (`aspect-[4/3]`)
   - Alt: `Buku modul cetak dan catatan belajar peserta di ruang kelas HASHTAG.`

Catatan keras gambar: Dilarang menaruh pill/label/tag di atas foto, dan dilarang menambahkan caption credit palsu.

---

## 8. Pre-Flight Checklist untuk Implementasi & Audit Fase 3

Sebelum Phase 3 dinyatakan selesai, `uiux` dan `lead` memverifikasi:
1. Nol karakter em-dash (`U+2014`) dan en-dash (`U+2013`) di seluruh `src/`.
2. Maksimal `ceil(6 / 3) = 2` eyebrow `uppercase tracking` di seluruh section halaman (rencana awal: tepat 1 eyebrow di `#metode`).
3. Tidak ada 2 CTA dengan intent sama yang memakai label berbeda (`Daftar Trial Offline` konsisten di Navbar dan Hero; `Pilih Paket Ini`, `Lihat Silabus`, `Hitung Biaya Paket`, dan `Simpan Pengajuan Trial` memiliki intent masing-masing dan seluruhnya muat 1 baris di desktop).
4. Semua label form berada di atas input, kontras tombol & form >= 4.5:1.
5. `pnpm lint` (`oxlint`), `npx tsc -b`, dan `pnpm build` hijau dengan 0 error.
