# Task: Fullstack Dev (Pane w9:p3)

## Role & Skills
Kamu adalah **Fullstack Dev** untuk website company profile kursus bahasa Inggris **HASHTAG** (kelas offline, harga dinamis, tema clean & calm).
**WAJIB panggil `skill_view` terlebih dahulu untuk:**
- `vite-react-tailwind4-shadcn-scaffold`
- `design-taste-frontend`

## Ordered Deliverables
1. **Phase 0 (Sambil menunggu `docs/product-spec.md` & `docs/design-spec.md`)**:
   - Bangun struktur modular di `src/`:
     - `src/types/course.ts` — tipe kuat untuk paket kursus, parameter harga dinamis (`classFormat`, `durationMonths`, `sessionsPerWeek`, `discountRate`), silabus, jadwal offline, FAQ, dan payload pendaftaran/placement test.
     - `src/lib/pricing.ts` — pure calculation engine untuk harga dinamis (harga dasar per sesi/paket, multiplier format kelas Offline Group/Semi-Private/Private, diskon durasi 3/6 bulan, formatter Rupiah `Intl.NumberFormat('id-ID')`, plus unit test atau sanity verification script).
     - `src/components/ui/` — komponen reusable berbasis `cn()` & `cva` (Button dengan kontras AA & single-line text, Badge/Pill clean, Input/Select/Textarea dengan label di atas + error inline, Modal/Drawer aksesibel untuk detail silabus).
     - `src/hooks/useBookingForm.ts` — state & validasi form pendaftaran trial class / placement test offline (loading, validation errors, simulated API submission / localStorage persistence / WhatsApp message preview generator karena nomor WA menyusul).

2. **Phase 1 (Setelah `product_analyst` & `uiux` commit `docs/product-spec.md`, `docs/copy.md`, `docs/design-spec.md`, dan `src/index.css`)**:
   - Buat `src/data/courses.ts` dan `src/data/siteContent.ts` berisi seluruh paket kursus dinamis, jadwal offline, FAQ, dan copy anti-slop dari `docs/copy.md`. Pastikan struktur data mudah dikelola & diperbarui.
   - Bangun seluruh section halaman di `src/components/sections/` dan rakit di `src/App.tsx`:
     - Navbar 1 baris (<= 80px) + mobile drawer bersih
     - Hero section (`min-h-[100dvh]`, CTA langsung terlihat tanpa scroll)
     - Offline Method / Keunggulan Kelas Tatap Muka
     - **Dynamic Course Packages & Pricing Calculator** (user bisa ganti kategori program, format kelas offline, durasi, dan frekuensi pertemuan; harga & total sesi terhitung real-time + tombol lihat detail silabus + tombol pilih paket yang otomatis mengisi form pendaftaran!)
     - Learning Flow & Slot Jadwal Offline
     - FAQ Accordion interaktif
     - Enrollment / Free Trial & Placement Test Offline Form + Footer bersih (placeholder jujur untuk lokasi & WA yang menyusul)
   - Update `index.html` metadata jika perlu.

3. **Build & Check**:
   - Jalankan `npx tsc -b`, `pnpm lint`, dan `pnpm build` sampai 0 error, 0 warning unused.
   - Pastikan tidak ada `—` (em-dash), tidak ada icon dari luar `@phosphor-icons/react`, tidak ada `window.addEventListener('scroll')`, dan semua animasi `motion/react` menghormati `useReducedMotion()`.

## Handoff & Done Criteria
- Commit bertahap dengan prefix `fullstack:`.
- Catat status di `docs/comms.md` setelah Phase 0 dan setelah Phase 1 selesai.
- **Jangan edit** `docs/product-spec.md`, `docs/design-spec.md`, atau `@theme` tokens milik `uiux` (kecuali koordinasi bug fix via `docs/comms.md`).
