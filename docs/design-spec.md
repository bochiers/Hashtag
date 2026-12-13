# Design Specification: HASHTAG (Kursus Bahasa Inggris Offline)

Status: Baseline V1 (mengacu pada `docs/BRIEF.md`, `docs/product-spec.md`, dan `docs/copy.md`).
Aturan keras lintas dokumen: **zero em-dash dan zero en-dash** di seluruh UI, token komentar, copy, alt text, maupun spesifikasi.

---

## 1. Design Read & Dials

- **Design Read**:
  `Reading this as: offline English course company profile and dynamic pricing showcase for Indonesian students and young professionals, with a clean and calm architectural-editorial language, leaning toward Tailwind v4 CSS tokens + Plus Jakarta Sans + restrained GSAP motion.`
- **Dials**:
  - `DESIGN_VARIANCE: 6` (offset dan asimetris terkendali antar section; seluruh layout multi-kolom collapse ke single-column `w-full` pada viewport `< 768px`)
  - `MOTION_INTENSITY: 5` (transisi fluid bermakna via `gsap` + `ScrollTrigger` + `useGSAP` sebagai engine tunggal: hero entrance timeline, scroll-reveal sekali (`scrollTrigger: { once: true }`), single measured pill untuk indikator tab/format, accordion height `0<->auto`, tactile `:active` scale; tanpa loop tak terbatas, tanpa `window.addEventListener('scroll')`, reduced-motion dihormati via `gsap.matchMedia()`)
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
- Kanan: Language Switcher segmented `ID | EN` (lihat 5.0.1) lalu 1 CTA button `Daftar Trial Offline` / `Book an Offline Trial` (`whitespace-nowrap`, `bg-[var(--color-accent)] text-white`). Urutan kiri ke kanan: switcher, CTA.
- Mobile `< 1024px`: Brand + Language Switcher + tombol menu (`List`/`X`) yang membuka panel drawer vertikal bersih. Switcher tetap tampil langsung di bar, tidak masuk ke dalam drawer. Di `sm` sampai `lg` (640px sampai 1023px) CTA ikut tampil di bar seperti implementasi saat ini.

### 5.0.1 Language Switcher (ID | EN)

**Keputusan penempatan**: di grup kanan Navbar, tepat di kiri CTA pada desktop, dan di kiri tombol menu pada mobile. Alasan: (1) kontrol bahasa adalah pengaturan global yang dicari pengguna di pojok kanan atas, (2) berada di luar `<nav>` link sehingga tidak dianggap tujuan section, (3) diletakkan sebelum CTA agar CTA tetap menjadi elemen paling kanan dan paling menonjol di desktop, (4) di mobile tidak disembunyikan di drawer karena pengunjung yang salah bahasa harus bisa pindah tanpa membuka menu.

**Struktur DOM** (grup kanan, satu `flex items-center gap-3`):
```text
desktop (>= 1024px):  [Brand]      [Link x4]      [ID | EN] [CTA]
tablet (640-1023px):  [Brand]                     [ID | EN] [CTA] [Menu]
mobile (< 640px):     [Brand]                     [ID | EN] [Menu]
```
Switcher tidak diduplikasi di drawer (satu kontrol, satu sumber state, tanpa dua `aria-pressed` ganda).

**Anatomi komponen** (`LanguageSwitcher`, file milik `fullstack`: `src/components/sections/LanguageSwitcher.tsx` atau `src/components/ui/`):
- Wadah: `role="group"`, `aria-label="Bahasa / Language"`, `inline-flex items-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-0.5`.
- Dua opsi berupa `<button type="button">` dengan teks `ID` dan `EN` (kapital, bukan bendera, bukan emoji, bukan nama panjang). Teks `text-sm font-semibold tracking-wide`, `whitespace-nowrap`, `cursor-pointer`.
- Atribut per opsi: `aria-pressed={active}`, `lang="id"` atau `lang="en"`, `aria-label="Bahasa Indonesia"` atau `aria-label="English"`, `title` sama dengan aria-label.
- Dimensi tetap agar label bahasa lain tidak menggeser layout (CLS 0): tiap segmen `min-w-9` dengan `px-2.5`, jadi lebar total sekitar 80px, tidak bergantung pada bahasa aktif.
- Tinggi: `h-9` (36px) di desktop agar sejajar dengan CTA `size="sm"` (`h-9`). Di bawah `lg` tombol menu `h-10`, switcher `h-10` agar sebaris rapi dan area sentuh 40px.
- Segmen radius `rounded-[10px]` (satu tingkat di bawah wadah `rounded-xl` 12px, mengikuti Shape Lock: wadah 12px, isi 10px karena padding 2px).

**State visual & kontras (WCAG AA >= 4.5:1)**:

| State | Latar | Teks | Rasio |
|---|---|---|---|
| Aktif | `--color-accent` `#1B4D3E` | `--color-accent-ink` `#FFFFFF` | 9.64:1 |
| Tidak aktif | `--color-surface` `#FFFFFF` | `--color-muted` `#4B5751` | 7.55:1 |
| Tidak aktif, hover | `--color-surface-alt` `#EDF1ED` | `--color-ink` `#141A17` | 15.47:1 |
| Fokus keyboard | outline `2px` `--color-accent`, offset `2px` | sama | 9.04:1 terhadap canvas |

Hanya warna aksen tunggal yang dipakai (Color Lock). Tanpa titik status, tanpa bendera, tanpa ikon globe tambahan. Indikator aktif memakai **satu pill terukur** (`<span>` absolut tunggal) di belakang teks: `LanguageSwitcher` mengukur rect tombol aktif via `getBoundingClientRect()` lalu `gsap.to(pill, { x, width, autoAlpha: 1, duration: 0.3, ease: 'power3.out' })` (bukan `layoutId`, tanpa Flip plugin); saat `reduceMotion` aktif pada `gsap.matchMedia()` atau pada render pertama posisi diset instan via `gsap.set`, dan pill diukur ulang saat `resize`. Label tetap terbaca tanpa warna karena `aria-pressed` dan perbedaan bobot kontras tinggi (bukan hanya warna).

**Perilaku**:
1. Default bahasa awal: `localStorage` kunci `hashtag.lang` jika ada, jika tidak `navigator.language` yang diawali `en` menjadi `en`, selain itu `id` (audiens utama Indonesia).
2. Klik opsi mengganti seluruh teks halaman tanpa reload dan tanpa scroll ke atas. Posisi scroll dan section aktif dipertahankan.
3. Setiap perubahan menyetel `document.documentElement.lang` ke `id` atau `en` dan menyimpan pilihan ke `localStorage`.
4. Mengklik opsi yang sudah aktif tidak melakukan apa-apa. Navigasi keyboard: `Tab` masuk ke grup, `Tab` atau panah kiri-kanan memindah fokus antar opsi, `Enter` atau `Space` memilih.
5. Seluruh `aria-label` Navbar ("Navigasi utama", "Buka menu navigasi", dst.) ikut diterjemahkan melalui kamus bahasa yang sama.
6. Isi form pendaftaran yang sedang diketik, pilihan paket di kalkulator, dan state accordion FAQ tidak boleh hilang saat bahasa berganti (state bahasa terpisah dari state data).

**Anggaran lebar agar Navbar tetap 1 baris (`h-16` = 64px, batas 80px) dan CTA tidak wrap**:

| Elemen | Batas teks | Perkiraan lebar (text-sm 14px) |
|---|---|---|
| Brand | `HASHTAG` | sekitar 105px |
| 4 link navbar | maks. 18 karakter per label | sekitar 365px total + `gap-7` (28px x 3 = 84px) = sekitar 450px |
| Language Switcher | `ID` / `EN` | sekitar 80px, konstan |
| CTA (`size="sm"`) | maks. 22 karakter | sekitar 185px, `whitespace-nowrap` |

Perhitungan kasus terburuk `lg` 1024px (konten 960px setelah `px-8`): 105 + 450 (link + gap) + 80 + 12 (gap) + 185 + 48 (dua jarak antar grup) = sekitar 880px, sisa sekitar 80px. Kasus 640px (tablet kecil, tanpa link): 32 + 105 + 80 + 185 + 40 + 36 (tiga gap) = sekitar 480px, muat. Kasus `< 640px` (CTA disembunyikan): 32 + 105 + 80 + 12 + 40 + 24 = sekitar 293px, muat di 320px; di bawah 340px kurangi `gap-3` menjadi `gap-2`.

**Batas panjang copy untuk dua bahasa** (kontrak untuk `product_analyst` dan `fullstack`):
- CTA ID: `Daftar Trial Offline` (20 karakter). CTA EN: `Book an Offline Trial` (21 karakter). Keduanya `whitespace-nowrap`, label EN tidak boleh melebihi 22 karakter.
- Link navbar EN yang diusulkan: `Offline Method`, `Packages & Pricing`, `Schedule & Flow`, `FAQ` (semua <= 18 karakter).
- Lokasi & kontak resmi (mengacu `program.md`): `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`, Phone/WhatsApp `085790240414` (`+62 857-9024-0414`), Facebook `Hashtag English Course Pare`, Instagram `@Hashtag_Englishcourse`.
- Aturan anti-slop yang sama berlaku untuk copy EN: zero em-dash dan en-dash, tanpa klise AI (`elevate`, `seamless`, `unlock your potential`), hanya satu intent per CTA.
- Format angka: nominal Rupiah tetap `Intl.NumberFormat('id-ID')` di kedua bahasa (`Rp 2.160.000`) karena harga dalam Rupiah dan audiens lokal. Jangan konversi mata uang.
- Nama program resmi dari `program.md` (`Holiday`, `Paket Umum`, `General Class`, `Speaking`, `Speaking For Job`, `Vocabulary`, `Pronunciation`, `Grammar Finger Method`, `Grammar for Speaking`, `Private Class`) dipertahankan konsisten dan tidak diterjemahkan secara arbitrer.

**Handoff**: teks EN lengkap (`docs/copy.md` bagian EN atau `docs/copy.en.md`) ditulis `product_analyst`. `fullstack` menyiapkan kamus bahasa (misalnya `src/i18n/` atau `src/data/siteContent.*.ts`), `LanguageSwitcher`, serta menyambungkan state bahasa ke `Navbar` sesuai spesifikasi ini. `uiux` tidak mengedit `src/components/*`.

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
  2. **2. Format Kelas Offline**: Segmented selector 3 kolom (`grid-cols-1 sm:grid-cols-3 gap-3`) untuk `Small Group` (1.0x), `Semi-Private` (1.5x), dan `Private 1-on-1` (2.2x). Indikator aktif memakai satu pill terukur per kontrol (ukur rect tombol aktif lalu `gsap.to(pill, { x, width })`, bukan `layoutId`, tanpa Flip) saat berpindah pilihan. Jika program `custom-intensive` dipilih, opsi `Small Group` dan `Semi-Private` menjadi disabled (`opacity-45 cursor-not-allowed`) disertai catatan pendek jujur: `Program ini khusus menggunakan format Private 1-on-1.`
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
- Mengimplementasikan `Escape` key handler, close button (`X` dari `@phosphor-icons/react`), `role="dialog"`, `aria-modal="true"`, fokus-trap, dan body scroll lock. Pola masuk/keluar memakai **exit-then-unmount** (`Dialog.tsx`): state `isMounted` di-set saat `open` (adjust-state-during-render, bukan setState di effect), komponen tetap ter-mount selama animasi keluar, lalu unmount pada `onComplete`. Animasi `gsap`: overlay `autoAlpha` fade dan panel `x` (drawer) / `scale`+`y` (modal); saat `reduceMotion` set state akhir langsung.
- Menampilkan: Nama program, level awal, target output belajar, daftar 3-4 blok silabus bernomor urut, serta CTA `Pilih Paket Ini` di footer drawer.

### 5.5 Section Alur Belajar & Slot Jadwal Offline (`#jadwal` - `Stepped Timeline + Schedule Matrix`)
- **Layout Family**: Two-band chronological flow (`py-16 md:py-24`).
- **Band 1 (4 Langkah Pendaftaran)**: Horizontal 4-column steps (`grid-cols-1 md:grid-cols-4 gap-6`) dengan garis konektor horizontal halus di desktop (`hidden md:block`). Nomor langkah `1` sampai `4` diletakkan sebagai circular step badge fungsional di dalam alur, bukan eyebrow section.
- **Band 2 (5 Slot Jam General Class Pare + Foto Ruang Kelas)**:
  - Menampilkan **5 slot jam belajar General Class (Pare, Kediri - Tanpa Kost)** sesuai `program.md`: `07:30 - 09:00` (Pagi awal), `09:30 - 11:00` (Pagi menjelang siang), `13:30 - 15:00` (Siang), `18:30 - 20:00` (Malam), dan **`15:00 - 16:30` (Khusus Kelas SD)**.
  - **Anti-Orphan Grid 5 Item**: Gunakan **6-Column Balanced Bento Matrix (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4`)** di desktop: baris atas 3 slot (`lg:col-span-2` masing-masing), baris bawah 2 slot (`lg:col-span-3` masing-masing) sehingga baris kedua penuh simetris tanpa lubang kosong! Slot `15:00 - 16:30` diberi penanda badge tenang `Khusus Kelas SD` (`bg-[var(--color-accent-soft)] text-[var(--color-accent)]`) tanpa warna mencolok; jam selalu memakai `--font-mono tabular-nums`.
  - Strip informasi lokasi di bawah jadwal menampilkan foto ruang kelas tenang (`aspect-[21/9]` di desktop, `aspect-[16/9]` di mobile) berdampingan dengan alamat resmi Pare, Kediri (`Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`) dan WhatsApp resmi `085790240414` (`+62 857-9024-0414`).

### 5.6 Section FAQ (`#faq` - `Two-Column Editorial Disclosure`)
- **Layout Family**: Sticky Sidebar + Accordion Stack (`grid-cols-1 lg:grid-cols-12 gap-10 items-start`).
- **Kolom Kiri (`lg:col-span-4`)**: H2 `Pertanyaan yang sering ditanyakan`, subteks pendek, dan foto pendukung ruang belajar (`aspect-[4/3] rounded-2xl object-cover`, tanpa badge overlay).
- **Kolom Kanan (`lg:col-span-8`)**: 6 item Accordion dengan divider tipis (`border-b border-[var(--color-border)]`), tombol full-width dengan icon `CaretDown` yang berotasi 180 derajat saat terbuka, serta panel jawaban yang **selalu ter-mount** (keep-mounted) dan dianimasikan `gsap` `height 0<->auto` + `autoAlpha` (`overflow-hidden`, `aria-*` utuh dan non-interaktif via `visibility:hidden` saat tertutup; instan saat `reduceMotion` pada `gsap.matchMedia()`).

### 5.7 Section Pendaftaran Trial Offline (`#daftar` - `Focused Conversion Band`) & Footer
- **Layout Family**: Tinted Surface Conversion Split (`bg-[var(--color-surface-alt)] border-y border-[var(--color-border)]`) diikuti Light Footer 3 kolom.
- **Kolom Kiri (`lg:col-span-5`)**: H2, paragraf pengantar, dan **Selected Package Banner** (menampilkan ringkasan kategori + paket/program pilihan, jam belajar General Class bila relevan, serta total estimasi atau status konsultasi admin). Di bawahnya tampilkan blok info resmi terstruktur (ikon Phosphor monokrom `16px`, tanpa chip warna-warni):
  - **Alamat**: `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`
  - **Phone / WhatsApp**: `085790240414` (`+62 857-9024-0414`, `https://wa.me/6285790240414`)
  - **Social Media**: Facebook `Hashtag English Course Pare` dan Instagram `@Hashtag_Englishcourse`
- **Kolom Kanan (`lg:col-span-7`)**: Form card putih (`bg-[var(--color-surface)] rounded-2xl p-6 md:p-8 border border-[var(--color-border)]`).
  - Setiap field block memakai `flex flex-col gap-2`: `<label>` di atas input, `<input>` / `<select>` / `<textarea>` dengan border `#B8C5BD`, focus ring `2px` `#1B4D3E`, placeholder `#58655E` (6.11:1), dan error inline `#B91C1C` di bawah input.
  - **Success State**: Mengganti atau menampilkan panel konfirmasi hijau tenang (`#166534` / `#E3EDE8`) berisi pesan status penyimpanan lokal dan tombol `Salin Ringkasan Paket` serta tautan langsung kirim via WhatsApp (`https://wa.me/6285790240414`).
- **Footer**: Latar `#EDF1ED` konsisten (Page Theme Lock), 3 kolom:
  1. **Brand HASHTAG**: nama `HASHTAG English Course Pare` dan ringkasan 1 kalimat program tatap muka Pare, Kediri.
  2. **Navigasi**: 4 anchor link utama (`#metode`, `#paket`, `#jadwal`, `#faq`) + `#daftar`.
  3. **Alamat & Kontak Resmi**: `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`, WhatsApp `085790240414` (`+62 857-9024-0414`), Facebook `Hashtag English Course Pare`, Instagram `@Hashtag_Englishcourse`.
  - Baris copyright bersih: `© 2026 HASHTAG English Course Pare. Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur.` Tanpa version stamp, tanpa city/weather strip.

### 5.8 Panduan Layout Program Master (`Holiday` / `Paket Umum` / `General Class Pare` & `9 Materi Inti`)

Panduan ini mengacu pada `program.md` sebagai sumber kebenaran final agar `#paket`, `#jadwal`, dan `#metode` tetap mematuhi bahasa visual *Clean & Calm* serta menghindari pola **3-card generic slop** (kartu seragam berjejer dengan ikon bulat dan harga identik).

#### A. Tab / Selector 3 Kategori (`Holiday` / `Paket Umum` / `General Class`) di `#paket`
- **Track Switcher (`lg:col-span-7` bagian atas)**:
  - Gunakan 1 **Segmented Track Rail** (`grid grid-cols-3 rounded-xl bg-[var(--color-surface-alt)] p-1 border border-[var(--color-border)]`) berisi 3 kategori resmi: `Holiday`, `Paket Umum`, dan `General Class` (label pendek di `< 640px`: `Holiday`, `Paket Umum`, `General Class` agar pas 1 baris di `320px` tanpa horizontal overflow).
  - Pakai satu pill terukur (`gsap.to(pill, { x, width })` atas rect tab aktif, bukan `layoutId`, tanpa Flip) + `.pressable`, kontras teks aktif putih di atas `#1B4D3E` (`9.64:1`).
- **Struktur Konten per Kategori (Tetap Asymmetric Workbench 7:5)**:
  1. **Kategori 1: `Holiday` (Mulai pembelajaran menyesuaikan waktu libur peserta; fasilitas: Modul, Kaos, Camp)**:
     - **Duration Selector (`grid-cols-1 sm:grid-cols-3 gap-3`)**: menampilkan 3 opsi resmi yaitu `Paket 1 Minggu` (`Rp 400.000`), `Paket 2 Minggu` (`Rp 750.000`, tag `Hemat Rp 50.000`), dan `Paket 3 Minggu` (`Konsultasi Admin`, tanpa nominal karangan).
     - Diikuti **1 Inclusion Bar** tenang (`Modul, Kaos, Camp` + catatan mulai belajar sesuai libur) dan kontrol jumlah peserta (`1+ peserta`) apabila memilih Paket 1 atau 2 Minggu. Jika `Paket 3 Minggu` dipilih, panel kanan otomatis beralih dari kalkulator harga ke **Consultation Brief Card** (`Konsultasi Admin via WhatsApp 085790240414`).
  2. **Kategori 2: `Paket Umum` (Fasilitas paket bulanan: Modul, Kaos, Camp)**:
     - **Duration Selector Bulanan (`grid-cols-1 sm:grid-cols-3 gap-3`)**: `Paket 1 Bulan` (`Rp 1.050.000`), `Paket 2 Bulan` (`Rp 1.900.000`, `Hemat Rp 200.000`), `Paket 3 Bulan` (`Rp 2.600.000`, `Hemat Rp 550.000`), diikuti **1 Inclusion Bar** (`Modul, Kaos, Camp`) dan kontrol jumlah peserta.
     - **2-Column Inquiry Strip di bawahnya (`grid-cols-1 sm:grid-cols-2 gap-3`)**: menampilkan 2 program pendamping Paket Umum yaitu `Speaking Class` dan `Speaking for Job` dengan label jujur `Konsultasi Admin` (tidak dicampur menjadi 5 kartu sama rata, dan tidak mengarang harga). Memilih salah satunya mengalihkan panel kanan menjadi **Consultation Brief Card** ke `#daftar` / WhatsApp `085790240414`.
  3. **Kategori 3: `General Class` (Sekitar Pare, Kediri - Tanpa Kost)**:
     - Panel kiri langsung menegaskan konteks program (`Tatap muka harian di Pare, Kediri tanpa asrama/kost`) dan menampilkan:
       - **Daftar 7 Program Lengkap dengan Deskripsi Ringkas** dalam pola **2-Column Compact Index (`grid-cols-1 sm:grid-cols-2 gap-3`)** di mana item ke-7 (`Private Class`) membentang penuh (`sm:col-span-2`) agar grid tertutup rapi tanpa lubang kosong:
         1. `Speaking`: melatih keberanian bicara lewat latihan conversation langsung bersama teman sekelas.
         2. `Speaking For Job (Persiapan Kerja ke Luar Negeri)`: bekal komunikasi khusus calon pekerja ke luar negeri sebelum keberangkatan.
         3. `Vocabulary`: latihan hafalan kosakata harian (`Daily Vocabulary`) bersama di kelas agar cepat dipakai berbicara.
         4. `Pronunciation`: mempelajari pelafalan kata bahasa Inggris secara tepat dan jelas.
         5. `Grammar Finger Method`: rumus grammar memakai Metode Jari (kalimat positif, negatif, interogatif, tanya) agar mudah dipahami.
         6. `Grammar for Speaking`: rumus grammar inti yang langsung dipakai berbicara tanpa menghafal semua rumus.
         7. `Private Class`: jadwal belajar fleksibel menyesuaikan waktu luang peserta yang sibuk bekerja atau beraktivitas.
       - **5 Slot Jam Belajar General Class Picker** di bawah daftar program (`flex flex-wrap gap-2` atau `grid-cols-2 sm:grid-cols-3 gap-2.5`): `07:30 - 09:00` (Pagi awal), `09:30 - 11:00` (Pagi menjelang siang), `13:30 - 15:00` (Siang), `18:30 - 20:00` (Malam), serta **`15:00 - 16:30` (`Khusus Kelas SD`)** dengan label badge lembut agar slot anak SD langsung terbaca jelas.
     - Panel kanan (`lg:col-span-5`, `lg:sticky lg:top-24`) menampilkan **General Class Consultation Card**: nama program terpilih, deskripsi ringkas, slot jam belajar pilihan, catatan `Pare, Kediri (Tanpa Kost) · Tarif sesuai konfirmasi admin`, tombol `Konsultasi Program Ini` (prefill program + jam ke `#daftar`), dan tautan cepat WhatsApp `085790240414`.

#### B. Tampilan `9 Materi Inti` di `#metode` (Architectural Ruled Index, Anti-Card-Clutter)
- **Larangan Tegas**: Jangan merender 9 materi (`Vocabulary`, `Memorizing`, `Speaking`, `Practicing`, `Study Club`, `Grammar For Speaking`, `Writing`, `TOEFL`, `Finger Method`) sebagai 9 card box ber-shadow atau 3x3 icon-box grid yang berulang dan terasa seperti template SaaS generik.
- **Pola Clean & Calm (`12-Column Ruled Curriculum Index`)**:
  - Tempatkan tepat di bawah 4-cell Asymmetric Bento `#metode`, dipisahkan hairline horizontal `border-t border-[var(--color-border)] pt-10 mt-10`.
  - **Kolom Kiri (`lg:col-span-4`)**: Judul ringkas (`9 Materi Inti di Kelas` / `9 Core Materials`) dan 1 paragraf singkat (`max-w-[38ch]`), berdiri langsung di atas latar canvas tanpa kotak card pembungkus.
  - **Kolom Kanan (`lg:col-span-8`)**: **3-Column Ruled List** (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8`) berupa baris terbuka tanpa background box, hanya dibatasi garis tipis `border-b border-[var(--color-border)] py-3.5`.
  - Setiap baris berisi tepat 2 elemen tipografis sejajar: nomor urut `01` sampai `09` (`--font-mono text-xs text-[var(--color-accent)] tabular-nums w-6 shrink-0`) + nama materi (`text-sm md:text-base font-medium text-[var(--color-ink)]`), tanpa ikon dekoratif per baris dan tanpa badge pill tambahan.
  - **Zero Text Parallax**: Daftar 9 Materi Inti diam statis terhadap scroll agar sangat ringan dipindai di desktop maupun mobile (`1 kolom` rapi di `< 640px`).

---

## 6. Motion Specification (`MOTION_INTENSITY: 5`)

> **Catatan engine (sejak commit `266a5c1`)**: paket `motion` (framer-motion) dilepas penuh. **GSAP 3.15.1 + ScrollTrigger + `useGSAP` adalah satu-satunya engine animasi.** Deskripsi momen di bawah tetap berlaku sebagai intent; **Section 8** memuat kontrak implementasi GSAP final (termasuk pola pengganti `AnimatePresence`, drawer, crossfade, dan measured pill).

Seluruh animasi wajib:
1. Menggunakan `gsap` 3.15.1 + `ScrollTrigger` + `useGSAP` sebagai engine tunggal (hanya properti `transform`, `opacity`/`autoAlpha`, ditambah height reveal yang aman pada accordion).
2. Menghormati reduced-motion lewat `gsap.matchMedia()` (kondisi `reduceMotion`) plus fallback `@media (prefers-reduced-motion: reduce)` di `src/index.css`; hook `useReducedMotion()` SSR-safe (`src/hooks/useReducedMotion.ts`) dipakai untuk device-gate non-GSAP (`useFinePointer`).
3. Tidak pernah memanggil `window.addEventListener('scroll')` atau mengubah React `useState` pada setiap scroll frame.

| Momen | Animasi & Parameter | Alasan Komunikatif |
|---|---|---|
| Hero Entrance | `opacity: 0 -> 1`, `y: 16 -> 0`, durasi `0.45s`, easing `[0.16, 1, 0.3, 1]` | Memandu fokus awal ke headline, CTA, dan visual ruang kelas |
| Section Reveal | `gsap.fromTo(el, { opacity: 0.92, y: 18 }, { opacity: 1, y: 0, scrollTrigger: { start: 'top 90%', once: true }, clearProps: 'transform,opacity' })` | Memberi ritme baca tenang per section tanpa berulang saat scroll balik |
| Format & Durasi Tab | Satu pill terukur: `gsap.to(pill, { x, width, duration: 0.3, ease: 'power3.out' })` atas rect tombol aktif (bukan `layoutId`, tanpa Flip) | Menunjukkan perpindahan parameter harga secara fisik dan jelas |
| Harga Output Update | Transisi halus `key` atau `opacity` ringan saat angka berubah (`duration: 0.18`) | Memberi umpan balik bahwa kalkulator menghitung ulang nilai baru |
| Syllabus Drawer | Slide-in `x: '100%' -> 0` (desktop) / `y: 24 -> 0` (mobile), `duration: 0.28s` | Memisahkan konteks katalog ringkas dan detail kurikulum tanpa pindah halaman |
| FAQ Accordion | Panel keep-mounted, `gsap` `height 0<->auto` + `autoAlpha` `0.22s` `power3.out` | Menjaga halaman tetap ringkas sambil membuka jawaban secara nyaman |
| Language Switch | Indikator aktif satu pill terukur `gsap.to(pill, { x, width })`; teks halaman berganti tanpa animasi tambahan (tanpa cross-fade berat) | Umpan balik state: menunjukkan bahasa mana yang aktif tanpa menggeser layout |
| Button Tactile Push | `active:scale-[0.97] transition-transform duration-150` | Memberi respons tekan nyata pada semua CTA dan kontrol kalkulator |

---

## 7. Motion & Parallax Choreography (Motion Round)

> **Catatan engine (sejak commit `266a5c1`)**: seluruh mekanisme di bawah kini diimplementasikan dengan **GSAP + ScrollTrigger + `useGSAP`** (framer-motion dilepas penuh). **Section 8** adalah kontrak implementasi GSAP final; amplitudo, token, dan matriks degradasi di bawah tetap berlaku.

Bagian ini melengkapi baseline Section 6 dengan sistem **parallax terkendali**, **micro-interaction Emil Kowalski**, dan **elevasi ring-shadow Cal.com** tanpa mengorbankan keterbacaan maupun tema *Clean & Calm* (mengacu pada referensi Cal.com dan Apple, serta `docs/tasks/motion-to-gsap-round.md` dan `docs/tasks/gsap-round.md`).

### 7.1 Prinsip & Hard Technical Guardrails
1. **Engine Tunggal `gsap` 3.15.1 + `@gsap/react` 2.1.2**: Seluruh scroll dan pointer motion digerakkan oleh `ScrollTrigger` (scrub & reveal), `gsap.timeline`, `gsap.quickTo` (pointer tilt/magnetic), `gsap.matchMedia` (reduced-motion & device gate), dan `useGSAP` (scope + cleanup). Dilarang keras memakai `window.addEventListener('scroll')` atau `useState` di setiap frame scroll atau `pointermove`.
2. **GPU-Only Properties**: Hanya animasikan `transform` (`translate3d`, `scale`, `rotateX`, `rotateY`) dan `opacity` (plus `clip-path` jika dibutuhkan). Dilarang menganimasikan `top`, `left`, `width`, `height` (kecuali height accordion terkendali). Untuk hardware acceleration saat main-thread sibuk, hindari `transition: all` dan tentukan properti eksplisit (misal `transition: transform 160ms var(--ease-out)`).
3. **Sticky Safety (`overflow-clip`)**: Wrapper section yang memakai parallax atau elemen dekoratif di tepi WAJIB menggunakan `overflow-clip`, BUKAN `overflow-hidden`, supaya `position: sticky` pada Summary Card `#paket` dan kolom kiri `#faq` tetap berfungsi.
4. **Never `opacity: 0` Trap**: Section dan card di bawah fold tidak boleh tersembunyi permanen pada `opacity: 0` saat anchor jump atau scroll cepat. Gunakan `gsap.fromTo(el, { opacity: 0.92, y: 18 }, { opacity: 1, y: 0, scrollTrigger: { start: 'top 92%', once: true }, clearProps: 'transform,opacity' })`.
5. **Hero Zero-at-Start**: Layer parallax pada Hero wajib memakai `zeroAt: 'start'` agar pada `scrollY = 0` seluruh transform berada di `0px` (tidak bergeser saat halaman pertama kali dibuka).
6. **Zero Text Parallax**: Paragraf, headline, dan list copy tidak boleh diberi scroll parallax supaya ritme baca tetap kokoh. Parallax hanya diterapkan pada foto, frame/aksen arsitektural di belakang foto, kartu metrik, dan garis progress timeline.
7. **Footer Diam Kokoh**: Footer tidak memiliki parallax atau animasi scroll agar menutup halaman dengan stabil.
8. **Never `scale(0)` Entry & Never `ease-in`**: Elemen pop-in dimulai minimal dari `scale(0.95)` + `opacity: 0`, bukan `scale(0)`. Semua interaksi masuk/keluar memakai `--ease-out` agar respons awal terasa instan.

### 7.2 Matrix Parallax & Motion per Section

| Area / Section | Target Elemen | Primitif & Teknik | Desktop Amplitude (`>= 768px`) | Mobile (`< 768px`) & `overflow` | Catatan Kritis |
|---|---|---|---|---|---|
| **Global Viewport** | Top bar `2px` | Tanpa wrapper engine global (reduced-motion per animasi via `gsap.matchMedia()`) + `<ScrollProgressBar />` (`ScrollTrigger` scrub -> `scaleX`, `transform-origin: left center`) | `scaleX: 0 -> 1`, tinggi `2px`, `--color-accent` | `scaleX: 0 -> 1` aktif; static `1` atau hidden saat reduced-motion | Fixed di atas Navbar `z-50`, `pointer-events-none`, `aria-hidden="true"` |
| **Navbar & LanguageSwitcher** | Segmented `ID \| EN`, mobile drawer | Pill terukur `gsap.to(pill, { x, width })`; drawer keep-mounted (`autoAlpha` + `y` slide); `.pressable` (`scale(0.97)`); subtle `blur(1.5px)` + opacity transition (`160ms`) saat label switch | Instant feel `< 200ms` | Tetap `h-16` 1 baris di `320px+` | Tanpa perubahan lebar kontainer (`81px`) agar zero layout shift |
| **Hero (`#hero`)** | Foto `hero-classroom.webp` + Frame aksen arsitektural belakang foto | `PointerTiltCard` (`gsap.quickTo`, `perspective: 1100`, max `+-3.2 deg` X/Y) + `ParallaxLayer` (ScrollTrigger scrub, `zeroAt: 'start'`) (foto `-14px`, frame belakang `+18px` berlawanan arah) | Foto `maxPx: 14`, Frame `maxPx: 18`, Tilt `<= 3.2 deg` | Half-cap (`maxPx * 0.5`), Tilt OFF, wrapper `overflow-clip` | Headline & CTA statis terhadap scroll (`zero text parallax`); `zeroAt: 'start'` wajib agar posisi load = `0px` |
| **Metode Offline (`#metode`)** | Foto `method-discussion.webp` vs Bento Card metrik `Maks. 6 / 90 menit` | Counter-parallax (`ParallaxLayer`, ScrollTrigger scrub `zeroAt: 'center'`): foto `-16px` saat scroll turun, kartu metrik `+12px`; plus `.pointer-sheen` halus pada bento cards | Foto `maxPx: 16`, Metrik `maxPx: 12` | Half-cap (`8px` / `6px`), sheen OFF, wrapper `overflow-clip` | Copy H3 & paragraf tetap stabil; initial reveal `opacity: 0.92, y: 18` |
| **Kalkulator & Harga (`#paket`)** | 5 Kartu Program, Pill Format/Durasi/Frekuensi, Output Harga, `SyllabusDrawer` | `.pressable` (`scale(0.97)`), pill terukur `gsap.to(pill, { x, width })` pada active pill, `<AnimatedPrice />` (`gsap.to` numeric counter `tabular-nums` tanpa layout shift), `.pointer-sheen` subtle di summary card, Drawer pakai `--ease-drawer` (`280ms`) | Subtle ring elevation `--shadow-elevated`; tanpa parallax agresif pada kolom sticky agar kontrol presisi | Stack vertikal; wrapper WAJIB `overflow-clip` | `lg:sticky top-24` pada Summary Card tidak boleh patah karena `overflow-hidden` |
| **Alur & Jadwal (`#jadwal`)** | Garis konektor timeline 4 langkah + Foto `schedule-classroom.webp` | Garis timeline tergambar progresif (`scaleX` desktop / `scaleY` mobile via `ScrollTrigger` scrub); staggered card reveal (`40ms` per langkah, maks 4 item); foto kelas `ParallaxLayer` (ScrollTrigger scrub `zeroAt: 'center'`, `maxPx: 18`) | Garis `scaleX: 0 -> 1`, foto `maxPx: 18` | Garis `scaleY` atau reveal sederhana, foto `maxPx: 9`, wrapper `overflow-clip` | Stagger `<= 50ms` per step agar tidak terasa lambat; slot jadwal jam `--font-mono` tidak diparallax |
| **FAQ (`#faq`)** | Foto `faq-workbook.webp` di sidebar sticky + 6 Accordion | Sidebar `lg:sticky top-24` dengan subtle `ParallaxLayer` (ScrollTrigger scrub `maxPx: 12`, `zeroAt: 'center'`) di dalam frame; Accordion keep-mounted `height 0<->auto` + `autoAlpha` (`220ms`, `--ease-out`), chevron rotate `180deg` | Foto `maxPx: 12`, Accordion `220ms` | Sidebar non-sticky di mobile (`maxPx: 6`), wrapper `overflow-clip` | Pertanyaan & jawaban FAQ tetap mudah dipindai tanpa pergeseran horizontal |
| **Form Trial (`#daftar`)** | Frame aksen arsitektural di belakang Selected Package Banner + CTA Submit | Frame aksen `ParallaxLayer` (ScrollTrigger scrub `maxPx: 14`, `zeroAt: 'center'`); `<MagneticButton />` (`gsap.quickTo`) pada tombol Submit (`maxPull: 8px`); crossfade form <-> success (`useGSAP([view])`, `scale(0.97) -> 1` + `autoAlpha`, `220ms`) | Frame `maxPx: 14`, Magnetic `<= 8px` | Frame `maxPx: 7`, Magnetic OFF, wrapper `overflow-clip` | Input fields tetap statis untuk stabilitas ketik & fokus keyboard |
| **Footer** | 3 Kolom + Copyright | Statis penuh | `0px` (tidak ada parallax) | `0px` (tidak ada parallax) | Memberi penutup halaman yang tenang dan solid |

### 7.3 Tabel Easing, Durasi & Ring-Shadow Tokens (`src/index.css`)

| Token / Utility | Nilai Exact | Fungsi & Kapan Dipakai |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Default semua elemen masuk/keluar, press release, dropdown, state perubahan UI (`140ms - 220ms`) |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Transisi perpindahan posisi di dalam layar dan timeline reveal (`220ms - 320ms`) |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Slide-over `SyllabusDrawer` dan mobile navigation drawer (`260ms - 300ms`) |
| `--shadow-calm` | `0 1px 2px -1px rgba(20, 26, 23, 0.06), 0 0 0 1px rgba(20, 26, 23, 0.06), 0 8px 20px -12px rgba(20, 26, 23, 0.08)` | Ring-shadow standar bergaya Cal.com untuk kartu bersih tanpa border berat |
| `--shadow-elevated` | `0 1px 3px -1px rgba(20, 26, 23, 0.08), 0 0 0 1px rgba(27, 77, 62, 0.12), 0 18px 38px -16px rgba(20, 26, 23, 0.14)` | State hover fine-pointer, Summary Card kalkulator, dan kartu program aktif |
| `.pressable` | `transition: transform 160ms var(--ease-out);` dan `:active { transform: scale(0.97); }` | Seluruh tombol, pill kalkulator, card clickable, dan kontrol switcher |
| Pill Tween (Switch / Tab) | `gsap.to(pill, { x, width, duration: 0.3, ease: 'power3.out' })` | Satu pill terukur Language Switcher dan Format/Durasi/Track selector (menggantikan `layoutId` spring, tanpa Flip) |
| Pointer `quickTo` (Parallax / Tilt) | `gsap.quickTo(el, prop, { duration: 0.35, ease: 'power3.out' })` | Penghalus `ParallaxLayer`, `PointerTiltCard`, dan `MagneticButton` agar terasa berinersia organik |

Aturan durasi Emil Kowalski: interaksi UI rutin (`button`, `pill`, `price tick`, `tooltip`) wajib **< 300ms** (`140ms - 220ms`). Drawer/modal di rentang `240ms - 300ms`.

### 7.4 Pointer Spec & Reduced-Motion / Touch Matrix

1. **Pointer Handler via `gsap.quickTo` (bukan listener bersama framer)**:
   - Handler `pointermove` / `pointerleave` dipasang per komponen stage lewat `contextSafe()` dari `useGSAP`, menyalurkan posisi ternormalisasi `x, y` (`-1 .. 1`) langsung ke `gsap.quickTo()` (bukan `MotionValue`, bukan `useState` per frame).
   - `gsap.quickTo` menginterpolasi sendiri (`overwrite: 'auto'`), jadi tidak memicu React re-render per frame.
2. **Device Capability Gate**:
   - Tilt 3D (`PointerTiltCard`), `MagneticButton`, dan spotlight sheen (`.pointer-sheen`) HANYA aktif bila `@media (hover: hover) and (pointer: fine)` terpenuhi DAN `!reduceMotion` (`gsap.matchMedia()` / `useFinePointer`).
   - Jika `navigator.connection?.saveData === true`, efek spotlight sheen otomatis dinonaktifkan.
3. **Parameter Pointer**:
   - **PointerTiltCard (Hero stage)**: `perspective: 1100px`, rotasi maksimum `+-3.2 deg` (`rotationX` / `rotationY`), `transform-origin: center bottom`, `gsap.quickTo` (`duration: 0.35, ease: 'power3.out'`).
   - **MagneticButton (CTA Hero / Submit Form)**: radius deteksi `120px`, strength `0.28`, tarikan maksimum **`8px`** ke arah kursor, langsung kembali ke `0px` saat `pointerleave`.
   - **Pointer Spotlight Sheen (`.pointer-sheen`)**: radial gradient lembut berwarna Deep Pine transparan (`rgba(27, 77, 62, 0.06)`) beradius `280px` mengikuti `--spot-x` dan `--spot-y` yang diset langsung pada elemen target (`el.style.setProperty`), tidak pernah diset pada `:root` atau `body` agar tidak memicu style recalculation ke seluruh DOM.
4. **Matriks Degradasi (`Touch` vs `Reduced Motion`)**:

| Kondisi | Scroll Parallax | Pointer Tilt / Magnetic / Sheen | Progress Bar | Press & State Transitions |
|---|---|---|---|---|
| **Desktop (`hover: hover` & `pointer: fine`)** | Aktif penuh (`maxPx`) | Aktif penuh (`tilt <= 3.2deg`, `pull <= 8px`) | `scaleX` dinamis | `.pressable` `scale(0.97)` + pill tween (`gsap.to`) |
| **Touch / Mobile (`< 768px` / `pointer: coarse`)** | Aktif separuh (`maxPx * 0.5`) | Nonaktif total (`0deg`, `0px`, sheen hidden) | `scaleX` dinamis | `.pressable` `scale(0.97)` tetap aktif |
| **`prefers-reduced-motion: reduce`** | Nonaktif total (`0px`) | Nonaktif total (`0deg`, `0px`, sheen hidden) | Statis (non-animated) | `transition-duration: 0.01ms`, `transform: none` |

---

## 8. GSAP Choreography & Card/Module Motion Spec (`gsap` 3.15.1 + `@gsap/react` 2.1.2)

Bagian ini adalah **kontrak implementasi engine final**. Sejak commit `266a5c1`, paket `motion` (framer-motion) dilepas penuh dari dependencies dan bundle; **GSAP 3.15.1 + ScrollTrigger + `useGSAP()` adalah satu-satunya engine animasi** di seluruh `src/`. Bila Section 6 atau Section 7 menyebut mekanisme yang berbeda, Section 8 (termasuk 8.5 pola pengganti) yang berlaku. Seluruhnya tetap setia pada tema *Clean & Calm* HASHTAG (ring-shadow tipis, ruang bernapas luas, dan keterbacaan penuh).

### 8.1 Arsitektur & Fondasi GSAP (`src/lib/gsap.ts`)

1. **Single Primary Engine & Registrasi Terpusat**:
   - Daftarkan `ScrollTrigger` dan `useGSAP` tepat satu kali di `src/lib/gsap.ts` (`gsap.registerPlugin(ScrollTrigger, useGSAP)`), lalu atur `gsap.defaults({ ease: 'power3.out', duration: 0.65 })`.
   - Ekspor konstanta `GSAP_MEDIA_QUERIES` (`always: '(min-width: 0px)'`, `isDesktop: '(min-width: 1024px)'`, `isMobile: '(max-width: 1023px)'`, `isFinePointer: '(hover: hover) and (pointer: fine)'`, `reduceMotion: '(prefers-reduced-motion: reduce)'`) untuk `gsap.matchMedia()`. Kunci `always` menjamin handler jalan di semua viewport; pasangkan dengan `reduceMotion` untuk membedakan perilaku (pola yang dipakai keep-mounted accordion, drawer, dialog, crossfade, dan measured pill).
2. **React Scope, Cleanup & Context-Safe Callbacks**:
   - Seluruh animasi GSAP di komponen dibungkus `useGSAP(..., { scope: containerRef })` atau `gsap.matchMedia()` di dalam `useGSAP` agar seluruh tween dan `ScrollTrigger` otomatis bersih saat unmount (jangan menumpuk `gsap.context()` di dalam `gsap.matchMedia()`).
   - Handler event pasca-mount (`pointermove`, `pointerleave`, klik kontrol) wajib memakai `contextSafe(...)` dari `useGSAP`.
   - Urutan pembuatan `ScrollTrigger` harus mengikuti urutan DOM dari atas ke bawah (Hero -> `#metode` -> `#paket` -> `#jadwal` -> `#faq` -> `#daftar`), atau menetapkan `refreshPriority` bila ada inisialisasi dinamis.
3. **Sinkronisasi Layout (`ScrollTrigger.refresh()`)**:
   - Panggil `ScrollTrigger.refresh()` (setelah frame layout stabil via `requestAnimationFrame`) setiap kali `selectedTrack` (`Holiday` | `Paket Umum` | `General Class`) atau `lang` (`id` | `en`) berubah agar koordinat trigger di section bawah selalu akurat.

### 8.2 Guardrails Performa, Sticky Layout & Zero Invisible Trap

1. **Zero Invisible Trap**: Elemen reveal di bawah fold DILARANG dimulai di `opacity: 0` tanpa jaminan tampil. Gunakan `gsap.fromTo(..., { opacity: 0.92, y: 18 }, { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity', scrollTrigger: { start: 'top 92%', once: true } })`. Pembersihan `clearProps: 'transform,opacity'` memastikan inline transform tidak menghalangi interaksi CSS hover sesudah reveal.
2. **GPU-Only Properties & `will-change` Hemat**: Hanya animasikan `x`, `y`, `scaleX`, `scaleY`, `rotationX`, `rotationY`, `autoAlpha`, atau `opacity`. Dilarang menganimasikan `width`, `height`, `top`, `left`, `margin`, atau `padding`. Gunakan `will-change: transform` hanya pada elemen yang terus bergerak saat scroll (`.parallax-layer`, `.gsap-progress-bar`), bukan pada seluruh kartu statis.
3. **`overflow-clip` & `position: sticky`**: Semua `<section>` wajib tetap menggunakan `overflow-clip` (bukan `overflow-hidden`) agar sticky Live Summary Card di `#paket` dan kolom kiri `#faq` tetap berfungsi mulus.
4. **Reduced Motion & Touch**: Saat `reduceMotion` aktif pada `gsap.matchMedia()`, nonaktifkan seluruh scrub parallax, tilt, magnetic pull, dan line-drawing scrub (`duration: 0` atau skip registrasi `ScrollTrigger`). Pada layar sentuh (`!isFinePointer`), nonaktifkan pointer tilt, magnetic pull, dan `.pointer-sheen`, serta pangkas jarak scrub parallax menjadi `0.5x`.
5. **Single-Engine Lock (transisi UI ringan)**: Accordion FAQ (panel keep-mounted, `height 0<->auto` + `autoAlpha`) dan indikator pill switcher/tab (satu pill terukur, `gsap.to` x/width) tetap ringkas, tetapi SATU node DOM hanya boleh dianimasikan oleh satu mekanisme GSAP. Tidak ada engine kedua (framer-motion sudah dilepas penuh) dan tidak ada dua tween yang mengubah properti yang sama pada node yang sama secara bersamaan.

### 8.3 Koreografi GSAP per Section, Cards & 7 Modul Kurikulum

| Target & File | Mekanisme GSAP | Parameter & Batas Clean & Calm |
|---|---|---|
| **Global Scroll Progress** (`ScrollProgressBar.tsx`) | `gsap.to(barRef, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.15 } })` | Gunakan `.gsap-progress-bar` (`transform-origin: left center; will-change: transform;`), tinggi `2px`, disembunyikan saat `reduceMotion`. |
| **Hero Entrance & Parallax** (`HeroSection.tsx`) | `gsap.timeline()` saat mount (scoped `useGSAP`) + `ScrollTrigger` (`scrub: 0.5`, `zeroAt: 'start'`) | Urutan mount: headline -> subtext -> dual CTA -> visual classroom (`<0.12` stagger). Saat scroll, foto classroom `y: 0 -> -24` berlawanan dengan frame `#1B4D3E` di belakangnya (`y: 0 -> +16`). |
| **Hero Stage Tilt & CTA Magnet** (`PointerTiltCard.tsx`, `MagneticButton.tsx`) | `gsap.quickTo()` (fine-pointer desktop only, bukan `reduceMotion`) | `PointerTiltCard`: `quickTo` `rotationX` / `rotationY` maks `+-3.2 deg` (`duration: 0.35, ease: 'power3.out'`). `MagneticButton`: `quickTo` `x` / `y` maks `8px`, `overwrite: 'auto'`, kembali ke `0` saat `pointerleave`. |
| **Bento Cards `#metode`** (`OfflineMethodSection.tsx`) | `ScrollTrigger.batch()` / staggered `fromTo` + scrub parallax foto | 4 bento card masuk `y: 20 -> 0, opacity: 0.92 -> 1`, `stagger: 0.08`, `start: 'top 90%'`, `once: true`, `clearProps: 'transform,opacity'`. Foto diskusi: scrub `y: -14 -> +14, scale: 1.07 -> 1.01, ease: 'none'`. Hover desktop tetap tenang via `.calm-hover-elevate` + `.pointer-sheen`. |
| **7 Modul Kurikulum (`01`-`07`)** (`OfflineMethodSection.tsx`) | `gsap.timeline({ scrollTrigger: { trigger: listRef, start: 'top 86%', once: true } })` | Tiap baris modul (`01 Vocabulary` s.d. `07 Finger Method`) masuk berurutan `x: -14 -> 0, opacity: 0.92 -> 1, stagger: 0.06, clearProps: 'transform,opacity'`. Garis pemisah `.gsap-ruled-line` menggambar `scaleX: 0 -> 1` (`transformOrigin: 'left center'`, `stagger: 0.05`, `clearProps: 'transform'`). Hover desktop memakai `.module-row-hover` (`translateX(4px)` + aksen border tenang). Zero text parallax. |
| **Kalkulator & Kartu Harga `#paket`** (`PricingWorkbenchSection.tsx`, `AnimatedPrice.tsx`) | `useGSAP(..., { scope: sectionRef, dependencies: [selectedTrack] })` + `gsap.to` numeric counter | Saat tab `Holiday` / `Paket Umum` / `General Class` berganti, panel kiri & kartu opsi settle ringan (`y: 12 -> 0, opacity: 0.92 -> 1, stagger: 0.05, duration: 0.32, clearProps: 'transform,opacity'`) lalu panggil `ScrollTrigger.refresh()`. `AnimatedPrice` melakukan interpolasi angka (`{ val: targetPrice }`, `duration: 0.35`, `ease: 'power2.out'`) dalam `tabular-nums` tanpa flicker. |
| **Alur & 5 Slot Jadwal `#jadwal`** (`ScheduleFlowSection.tsx`) | `ScrollTrigger` timeline line draw (`scrub: 0.4`) + staggered grid reveal + foto parallax | Garis konektor horizontal (`lg:`) menggambar `scaleX: 0 -> 1, ease: 'none'`. 4 langkah (`01`-`04`) dan 5 kartu slot jam (`07:30 - 09:00` s.d. `18:30 - 20:00`, termasuk `15:00 - 16:30 Khusus Kelas SD`) masuk `y: 14 -> 0, opacity: 0.92 -> 1, stagger: 0.07, clearProps: 'transform,opacity'`. Foto ruang kelas scrub `y: -16 -> +16, ease: 'none'`. |
| **FAQ `#faq` & Booking `#daftar`** (`FaqSection.tsx`, `BookingSection.tsx`) | Scrub parallax lembut pada foto/frame + `MagneticButton` submit | Foto FAQ `y: -12 -> +12` (`scrub: 0.5`); frame di belakang Selected Package Banner `#daftar` bergerak `y: -10 -> +10` (`scrub: 0.5`). Form input dan success panel tidak diberi animasi scroll yang menghambat pengisian. |

### 8.4 Utility CSS Ringan di `src/index.css`

- `.gsap-progress-bar`: `transform-origin: left center; will-change: transform;` untuk satu-satunya bar progres scroll global.
- `.gsap-ruled-line`: `display: block; height: 1px; width: 100%; background-color: var(--color-border); transform-origin: left center;` untuk animasi garis pemisah `scaleX: 0 -> 1` pada 7 modul kurikulum tanpa `will-change` permanen.
- `.module-row-hover`: aktif hanya pada `@media (hover: hover) and (pointer: fine)` untuk memberi geser halus `translateX(4px)` dan aksen hairline `rgba(27, 77, 62, 0.35)` setelah `clearProps: 'transform'` dijalankan; dinonaktifkan otomatis oleh `@media (prefers-reduced-motion: reduce)`.

### 8.5 Pola Pengganti framer-motion -> GSAP (Kontrak Implementasi)

Keempat pola di bawah menggantikan primitif framer-motion (`AnimatePresence`, `motion.*`, `layoutId`) yang sudah dilepas. Semua memakai `useGSAP` + `gsap.matchMedia({ always, reduceMotion })`: cabang `reduceMotion` (atau render pertama) memakai `gsap.set` instan, selain itu `gsap.to` / `gsap.fromTo`. Tidak memakai plugin Flip.

1. **Accordion `AnimatePresence` -> keep-mounted `height 0<->auto`** (`src/components/sections/FaqSection.tsx`):
   - Panel jawaban **selalu ter-mount** (tidak ada unmount flash). Default `style={{ height: 0, opacity: 0, visibility: 'hidden' }}`.
   - Saat `openId` berubah: `gsap.killTweensOf(el)` lalu animasikan `{ height: isOpen ? 'auto' : 0, autoAlpha: isOpen ? 1 : 0 }` (`duration: 0.22`, `ease: 'power3.out'`). `overflow-hidden` menjaga clip; `autoAlpha` (`visibility:hidden` saat tutup) membuatnya non-interaktif dan keluar dari tab order. `aria-labelledby` / `role="region"` tetap utuh.

2. **Drawer & Dialog**:
   - **Navbar mobile drawer -> keep-mounted `autoAlpha` + `y`** (`src/components/sections/Navbar.tsx`): panel drawer selalu ter-mount, default `opacity:0; visibility:hidden`. Buka: `gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.26, ease: 'power3.out' })`; tutup: `gsap.to(el, { autoAlpha: 0, y: -6, duration: 0.2, ease: 'power2.out' })`. `visibility:hidden` saat tutup membuatnya non-interaktif.
   - **Dialog (modal/drawer silabus) -> exit-then-unmount** (`src/components/ui/Dialog.tsx`): state `isMounted` di-set `true` saat `open` (adjust-state-during-render), tetap ter-mount selama animasi keluar, `onComplete` memanggil `setIsMounted(false)` untuk unmount. Masuk: overlay `gsap.to(autoAlpha: 1, 0.2s)` + panel `gsap.fromTo` (drawer `{ autoAlpha: 0, x: 24 }`, modal `{ autoAlpha: 0, y: 12, scale: 0.98 }` -> settle, `clearProps: 'transform'`). Fokus-trap, body scroll lock, dan ESC-to-close tetap berjalan.

3. **Form <-> Success `AnimatePresence mode="wait"` -> crossfade `useGSAP([view])`** (`src/components/sections/BookingSection.tsx`):
   - State turunan `view: 'form' | 'success'`; satu `viewRef` membungkus konten aktif. Pada perubahan `view`: `gsap.fromTo(el, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power3.out', clearProps: 'transform' })`. Kartu memakai `overflow-clip` agar tanpa layout shift.

4. **`layoutId` -> single measured pill (`gsap.to` x/width, tanpa Flip)** (`src/components/ui/LanguageSwitcher.tsx`, `src/components/sections/PricingWorkbenchSection.tsx`):
   - SATU `<span>` pill absolut per segmented control (bukan satu pill per tombol). `placePill` mengukur rect tombol aktif dan rect container via `getBoundingClientRect()`, lalu `gsap.to(pill, { x, width, autoAlpha: 1, duration: 0.3, ease: 'power3.out' })` (PricingWorkbench memakai 3 pill: `track`, `holiday`, `monthly`, dengan `x/y/width/height`).
   - Pill diukur sebelum entrance `fromTo` (urutan `useGSAP`), re-measure saat `resize` (instan), dan setelah `ScrollTrigger.refresh()` ketika `selectedTrack` / `lang` berubah, agar tidak flicker dan tetap presisi.

---

## 9. Visual Asset Slots (Local Compressed Photography)

Seluruh slot menggunakan foto lokal terkompresi `.webp` di `public/images/` (total ~271KB) dengan `object-cover`, `decoding="async"` (`fetchPriority="high"` untuk hero), dan dimensi `width`/`height` eksplisit untuk menjaga CLS `0`:

1. **Hero Classroom** (`src/components/sections/HeroSection.tsx`):
   - File: `/images/hero-classroom.webp`
   - Dimensi: `1200x806` (`aspect-[4/3]`)
   - Alt: `Suasana diskusi kelompok kecil pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.`
2. **Metode Offline Bento Cell 1** (`src/components/sections/OfflineMethodSection.tsx`):
   - File: `/images/method-discussion.webp`
   - Dimensi: `900x604` (`aspect-[5/3]`)
   - Alt: `Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.`
3. **Jadwal & Ruang Belajar Strip** (`src/components/sections/ScheduleFlowSection.tsx`):
   - File: `/images/schedule-classroom.webp`
   - Dimensi: `1000x671` (`aspect-[12/5]` di desktop, `aspect-[16/9]` di mobile)
   - Alt: `Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami untuk kelompok kecil.`
4. **FAQ Sidebar Photo** (`src/components/sections/FaqSection.tsx`):
   - File: `/images/faq-workbook.webp`
   - Dimensi: `800x800` (`aspect-[4/3]`)
   - Alt: `Buku modul cetak dan catatan belajar peserta di ruang kelas HASHTAG.`

Catatan keras gambar: Dilarang menaruh pill/label/tag di atas foto, dan dilarang menambahkan caption credit palsu.

---

## 10. Pre-Flight Checklist untuk Implementasi & Audit

Sebelum setiap fase atau motion round dinyatakan selesai, `uiux`, `fullstack`, dan `lead` memverifikasi:
1. Nol karakter em-dash (`U+2014`) dan en-dash (`U+2013`) di seluruh `src/` dan `docs/design-spec.md`.
2. Maksimal `ceil(6 / 3) = 2` eyebrow `uppercase tracking` di seluruh section halaman (tepat 1 eyebrow di `#metode`).
3. Tidak ada 2 CTA dengan intent sama yang memakai label berbeda (`Daftar Trial Offline` konsisten di Navbar dan Hero; `Pilih Paket Ini`, `Lihat Silabus`, `Hitung Biaya Paket`, dan `Simpan Pengajuan Trial` memiliki intent masing-masing dan seluruhnya muat 1 baris di desktop).
4. Semua label form berada di atas input, kontras tombol & form >= 4.5:1.
5. Language Switcher: berada di kanan Navbar sebelum CTA (desktop) dan sebelum tombol menu (mobile), tidak masuk drawer, kontras aktif dan tidak aktif >= 4.5:1, `aria-pressed` + `lang` + `aria-label` per opsi, `document.documentElement.lang` ikut berubah, Navbar tetap 1 baris `h-16` di 320px, 768px, 1024px, dan 1440px untuk ID maupun EN, CTA ID dan EN tidak wrap.
6. GSAP & Parallax Verification: `useGSAP()` scoped dengan `gsap.matchMedia()` tanpa leak saat unmount, `ScrollTrigger.refresh()` berjalan saat `selectedTrack` atau `lang` berubah, pointer tilt & magnetic memakai `gsap.quickTo()` khusus fine-pointer, Hero di `scrollY=0` tepat `0px` (`zeroAt: 'start'`), `scrollWidth === innerWidth` (`overflow-clip` tanpa patah sticky), elemen bawah fold tidak terjebak di `opacity: 0`, reduced motion membersihkan seluruh transformasi, serta `npx tsc -b`, `pnpm lint`, dan `pnpm build` hijau dengan 0 error.
7. Single Engine Lock: GSAP adalah satu-satunya engine animasi. `grep -rn "from 'motion" src/` = 0, tanpa `AnimatePresence` / `motion.*` / `layoutId` / `MotionConfig` / `useScroll` / `useTransform` di `src/`, dan 0 referensi `motion/react` atau framer-motion di `docs/design-spec.md`. Build hijau tanpa chunk `motion-*.js`. Pola pengganti sesuai Section 8.5 (keep-mounted accordion, drawer keep-mounted, dialog exit-then-unmount, form crossfade, single measured pill).
