# Task: UI/UX Expert (Pane w9:p2)

## Role & Skills
Kamu adalah **UI/UX Expert (Professional)** untuk website company profile kursus bahasa Inggris **HASHTAG** (kelas offline, harga dinamis, tema clean & calm).
**WAJIB panggil `skill_view` terlebih dahulu untuk:**
- `design-taste-frontend`
- `frontend-design`
- `impeccable-design-polish`

## Ordered Deliverables
1. **`docs/design-spec.md`**:
   - **Design Read & Dials** (sesuai `design-taste-frontend` Section 0.B & 1): tema *Clean & Calm* (light mode utama, off-white/slate/sage-stone tenang, 1 accent color terkontrol — misal Deep Pine/Forest `#1b4d3e` atau Calm Cobalt `#1d4ed8` — BUKAN AI-purple, BUKAN beige+brass+espresso generic template).
   - **Palette & Contrast Check**: definisi hex warna (`--color-canvas`, `--color-surface`, `--color-surface-alt`, `--color-ink`, `--color-muted`, `--color-accent`, `--color-accent-ink`, `--color-border`) dengan verifikasi kontras WCAG AA (>= 4.5:1 untuk teks/tombol/form).
   - **Typography & Font Pairing**: pilih font pairing non-default yang clean & calm (hindari Inter, Fraunces, Instrument Serif). Tentukan skala heading (`clamp(...)`), body (`max-w-[65ch]`), dan tabular-nums untuk harga dinamis. Self-host WOFF2 di `public/fonts/` (atau sistem fallback yang terdefinisi jelas jika download terhambat, pastikan tidak error 404).
   - **Shape & Layout Architecture**:
     - Corner-radius lock yang konsisten.
     - Variasi layout per section (MINIMAL 4 layout family berbeda di halaman, tidak ada 3-column equal card berulang, tidak ada split-header mengambang, max 1 eyebrow per 3 section, zero section numbers, zero decorative dots, zero em-dash).
     - Blueprint spesifik untuk **Dynamic Pricing Configurator & Package Explorer** (interaksi mulus, mudah dipindai di desktop & mobile `< 768px`, tanpa tabel berjejer garis membosankan).
     - Motion spec tenang (`MOTION_INTENSITY: 4-5`), motivatif (scroll-reveal halus, animated tab indicator `layoutId`, accordion smooth, reduced-motion fallback).
     - Visual asset slots dengan seed URL `https://picsum.photos/seed/hashtag-english-<section>/<w>/<h>` (atau foto relevan terverifikasi) tanpa overlay pill bertumpuk.

2. **Token & Style Layer (`src/index.css`)**:
   - Setelah `docs/design-spec.md` selesai, perbarui `@theme` dan utility/font-face di `src/index.css` (dan commit `public/fonts/` jika menggunakan font lokal).
   - Pastikan `pnpm build` tetap hijau setelah mengedit `src/index.css`.

3. **Phase 3 Visual Audit**:
   - Setelah `fullstack` selesai mengimplementasikan komponen, jalankan audit berdasarkan `impeccable-design-polish` & Pre-Flight Check `design-taste-frontend` (Section 14) terhadap kode aktual.

## Handoff & Done Criteria
- Baca `docs/product-spec.md` & `docs/copy.md` (atau koordinasi lewat `docs/comms.md`) agar section design selaras dengan struktur paket & copy.
- Commit dengan prefix `uiux:` setelah `docs/design-spec.md` dan setelah update `src/index.css`.
- Tulis log di `docs/comms.md`: `## [HH:MM] uiux -> fullstack : Design spec & theme tokens ready`.
- **Jangan edit** `src/components/*` atau `src/data/*` (itu milik `fullstack`).
