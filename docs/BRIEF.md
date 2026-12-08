# BRIEF: HASHTAG - Kursus Bahasa Inggris Offline

## 1. Goal & Audience
Membangun website company profile untuk kursus bahasa Inggris **HASHTAG** yang menekankan kepercayaan, kejelasan paket kursus, serta transparansi harga dinamis untuk calon murid (pelajar/mahasiswa, profesional muda/karyawan, dan peserta persiapan ujian bahasa Inggris).

## 2. Stack (Sudah Terpasang & Build Hijau)
- Framework: Vite 8 + React 19 + TypeScript
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` tokens di `src/index.css`)
- Motion: `motion` (`import { motion } from 'motion/react'`)
- Icons: `@phosphor-icons/react` (SATU family icon, JANGAN campur lucide atau hand-roll SVG icon)
- Utilities: `clsx`, `tailwind-merge`, `class-variance-authority` (`@/lib/utils.ts` -> `cn()`)
- Package manager: `pnpm` (jangan jalankan Docker; verifikasi lokal via `pnpm dev` / `pnpm build` / `pnpm preview`)

## 3. Verified Facts (ONLY These)
- Nama Brand: **HASHTAG**
- Bidang: Kursus Bahasa Inggris
- Format Kelas: **Offline** (tatap muka langsung di ruang kelas HASHTAG)
- Daftar Paket & Harga: **Dinamis** (harga bisa dikonfigurasi/dihitung dinamis berdasarkan pilihan paket, durasi/periode, frekuensi pertemuan, atau ukuran kelas seperti Regular Group vs Small Group vs Private 1-on-1; data sumber terpusat di file data/config agar mudah diubah kapan saja)
- Tema Visual: **Clean and Calm** (terang, tenang, lega, kontras jelas, tanpa clutter)
- Kontak, Alamat Cabang, Nomor WhatsApp, Media Sosial: **MENYUSUL** (BELUM ADA DATA FINAL)

## 4. Open Placeholders (Harus Jujur, Jangan Mengarang Fakta)
- Alamat fisik ruang kelas HASHTAG: tulis jelas sebagai `[Alamat cabang HASHTAG menyusul]`
- Nomor WhatsApp / email / jam buka spesifik: tulis `[Kontak admin menyusul]`
- Data testimoni atau angka alumni: jika dipakai sebagai contoh struktur, tandai dengan jelas atau hindari klaim statistik palsu seperti `99,4% lulus` atau `10.000+ alumni`. Fokus pada kejelasan kurikulum, metode kelas offline, dan kalkulator harga dinamis.

## 5. Hard Rules (Anti-Slop & Quality Gates)
1. **ZERO Em-Dash / En-Dash**: DILARANG menggunakan `—` atau `–` di mana pun pada UI, copy, headline, caption, maupun atribut alt. Gunakan `-`, koma, atau titik.
2. **Anti-AI-Writing**: Dilarang klise AI ("Elevate", "Seamless", "Revolusioner", "Di era modern ini", "Membuka potensi tanpa batas", "Tanpa basa-basi"). Gunakan Bahasa Indonesia yang lugas, hangat, natural, dan spesifik untuk kelas bahasa Inggris offline.
3. **Clean & Calm Aesthetic (Anti-Slop Design)**:
   - Light mode sebagai dasar utama (`clean and calm`), off-white + neutral slate/forest/sage atau cobalt tenang, MAX 1 accent color konsisten di seluruh halaman. JANGAN pakai AI-purple gradient atau beige+brass+espresso template default.
   - Hero muat 1 viewport (`min-h-[100dvh]`), max 4 elemen teks, headline max 2 baris, subtext max 20 kata, CTA terlihat tanpa scroll, top padding max `pt-24`.
   - Navigation desktop 1 baris, tinggi <= 80px.
   - Dilarang 3 kartu fitur sejajar yang berulang-ulang di setiap section. Tiap section harus memakai keluarga layout yang berbeda (asymmetric split hero, bento/modular grid, interactive pricing configurator, horizontal/stepped syllabus atau accordion FAQ, clean footer).
   - Eyebrow dibatasi: maksimal 1 eyebrow per 3 section (`uppercase tracking`). Dilarang section numbering (`01 / ...`), dilarang decorative status dots, dilarang scroll cue (`Scroll down`), dilarang pills/badge menumpuk di atas foto, dilarang split-header kiri-judul kanan-paragraf-kecil mengambang.
   - CTA satu intent yang konsisten (misal: "Jadwalkan Konsultasi" atau "Daftar Trial Offline"), teks tombol 1 baris (tidak wrap).
   - Kontras WCAG AA minimal 4.5:1 pada semua tombol, form input, placeholder, dan teks.
4. **Motion & Accessibility**:
   - Semua animasi lewat `motion/react` (hanya `transform` & `opacity`, NEVER `window.addEventListener('scroll')`).
   - Wajib hormati `useReducedMotion()` dan `@media (prefers-reduced-motion: reduce)`.
5. **Images & Assets**:
   - Pakai foto realistis (`https://picsum.photos/seed/<deskriptif>/<w>/<h>` atau aset lokal terkompresi di `public/images/`) dengan `object-cover` dan dimensi eksplisit. Dilarang fake UI screenshot dari `<div>` atau hand-rolled decorative SVG besar.
   - Self-host font di `public/fonts/` atau sistem font stack bersih; jika pakai font lokal, pastikan ter-commit.

## 6. File Ownership & Commit Prefix
- `w9:p1` (`lead`): `package.json`, `vite.config.ts`, `tsconfig*.json`, `docs/BRIEF.md`, `docs/tasks/*`, `docs/comms.md`, verifikasi akhir & integration fixes. Prefix: `lead:`
- `w9:p4` (`product_analyst`): `docs/product-spec.md`, `docs/copy.md`. Prefix: `product:`
- `w9:p2` (`uiux`): `docs/design-spec.md`, `src/index.css` (`@theme` & base tokens), `public/fonts/*` (jika ada). Prefix: `uiux:`
- `w9:p3` (`fullstack`): `src/data/*`, `src/hooks/*`, `src/components/*`, `src/App.tsx`, `index.html`. Prefix: `fullstack:`

## 7. Comms Protocol
- Catat progres & handoff di `docs/comms.md` dengan format:
  `## [HH:MM] <from> -> <to> : <subject>`
- Pekerja commit hasil kerjanya sendiri (jangan lupa track file baru di `public/` atau `docs/`). Jangan `git push` tanpa izin Lead/User.
- Setelah selesai satu fase atau butuh input, tulis ringkas di `docs/comms.md` lalu berhenti/tunggu Lead membangunkan agent berikutnya.
