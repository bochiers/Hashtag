# Task: Product Analyst (Pane w9:p4)

## Role & Skills
Kamu adalah **Product Analyst** untuk website company profile kursus bahasa Inggris **HASHTAG** (kelas offline, harga dinamis, tema clean & calm).
**WAJIB panggil `skill_view` terlebih dahulu untuk:**
- `avoid-ai-writing`
- `humanizer`

## Ordered Deliverables
1. **`docs/product-spec.md`**:
   - Positioning & Value Proposition kursus offline HASHTAG (mengapa tatap muka langsung di kelas lebih efektif: feedback pengucapan real-time, simulasi percakapan natural, kelompok kecil terfokus).
   - **Struktur Paket & Model Harga Dinamis**:
     Desain 4-5 paket kursus yang realistis untuk kursus bahasa Inggris offline di Indonesia (contoh: *Daily Conversation*, *General English Foundation*, *Career & Business English*, *IELTS / TOEFL Prep*, *1-on-1 Private Intensive*), lengkap dengan:
     - Parameter dinamis yang memengaruhi harga (misal: **Format Kelas** [Small Group max 6 orang / Semi-Private 2-3 orang / Private 1-on-1], **Durasi Paket** [1 Bulan / 3 Bulan / 6 Bulan dengan penyesuaian tarif], **Intensitas** [2x atau 3x pertemuan per minggu]).
     - Rumus harga transparan & angka realistis dalam Rupiah (`Rp`) yang masuk akal, ditandai jelas sebagai `baseline pricing (mudah diubah via config)`.
     - Silabus ringkas per paket (jumlah sesi, fokus skill, output belajar, jadwal slot offline).
   - User Journey & Conversion Flow (dari landing -> pilih/simulasi paket dinamis -> cek silabus -> daftar trial class offline / konsultasi).
   - FAQ yang menjawab keraguan nyata calon peserta kelas offline (penentuan level awal/placement test, jadwal ganti jika berhalangan, ukuran kelas, metode bayar, info lokasi/WA yang menyusul).

2. **`docs/copy.md`** (sudah lolos audit `avoid-ai-writing` & `humanizer`):
   - Copywriting lengkap dalam Bahasa Indonesia yang bersih, tenang, meyakinkan, dan bebas klise AI:
     - Navbar links (singkat, 1 baris).
     - Hero section (Headline max 2 baris, Subtext max 20 kata, 1 CTA utama + max 1 sekunder).
     - Section Keunggulan Kelas Offline (bukan buzzword).
     - Section Paket & Kalkulator Harga Dinamis (label, deskripsi, benefit, catatan transparan).
     - Section Alur Belajar & Simulasi Jadwal Offline.
     - Section FAQ (5-6 tanya jawab relevan).
     - Section CTA Penutup & Form Pendaftaran Trial Offline (placeholder jujur untuk alamat & WA yang menyusul).
   - Sertakan catatan hasil self-audit `avoid-ai-writing` (pastikan ZERO `—` em-dash dan zero kata terlarang).

## Handoff & Done Criteria
- Commit dengan prefix `product:` untuk `docs/product-spec.md` dan `docs/copy.md`.
- Catat ringkasan singkat di `docs/comms.md`: `## [HH:MM] product_analyst -> uiux, fullstack : Product spec & anti-slop copy ready`.
- Fase akhir nanti: ikut audit copy di UI running app bila diminta Lead.
- **Jangan edit** `src/*`, `package.json`, atau `vite.config.ts`.
