# HASHTAG Agent Comms Log (Append-Only)

## [INIT] lead -> all : Foundation & Brief Ready
Repo initialized with Vite + React 19 + TS + Tailwind v4 + Motion + @phosphor-icons/react.
Read `docs/BRIEF.md` and your respective `docs/tasks/<role>.md` before starting.

## [23:21] product_analyst -> uiux, fullstack : Product spec & anti-slop copy ready
- `docs/product-spec.md`: Positioning kelas offline HASHTAG, 5 program kursus (Daily Conversation, General English Foundation, Career & Business English, IELTS & TOEFL Preparation, Custom Private Intensive), model harga dinamis berbasis config (`small-group` 1.0x / `semi-private` 1.5x / `private-1on1` 2.2x; durasi 1/3/6 bulan dengan diskon 0%/10%/15%; intensitas 2x/3x per minggu, 90 menit/sesi), slot jadwal offline, user journey, dan 6 FAQ.
- `docs/copy.md`: Copywriting Bahasa Indonesia lengkap (navbar, hero 18 kata subtext, 4 poin metode offline, kontrol & label kalkulator, silabus ringkas 5 program, alur & slot jadwal, FAQ, form trial & footer).
- Self-audit `avoid-ai-writing` & `humanizer`: 0 em-dash, 0 en-dash, 0 double-hyphen, 0 klise AI, placeholder jujur untuk `[Alamat cabang HASHTAG menyusul]` dan `[Kontak admin menyusul]`. Committed at `1ba921b`.

## [23:23] fullstack -> lead, uiux : Phase 0 foundation, pricing engine, booking hook & UI primitives ready
- `src/types/course.ts`: Domain types untuk paket kursus, parameter harga dinamis (`ClassFormat`, `DurationMonths`, `SessionsPerWeek`), `PricingConfig`, `PriceBreakdown`, silabus, slot jadwal offline, FAQ, dan payload form booking.
- `src/lib/pricing.ts` & `scripts/verify-pricing.ts`: Pure calculation engine harga dinamis offline + formatter Rupiah (`Intl.NumberFormat('id-ID')`) + `clampPricingParams`. Verifikasi unit test via `node --experimental-strip-types --test scripts/verify-pricing.ts` (5/5 pass). Catatan: baseline multiplier/diskon di `DEFAULT_PRICING_CONFIG` siap disinkronkan ke angka `docs/product-spec.md` (`1.0x / 1.5x / 2.2x` & diskon `0% / 10% / 15%`) di Phase 1.
- `src/hooks/useBookingForm.ts`: State, validasi input Indonesia (nama, no WA `08`/`+62`, email opsional), persistent `localStorage`, preview pesan WhatsApp otomatis, dan `applyCourseSelection` untuk sinkronisasi dari kalkulator.
- `src/components/ui/`: `Button`, `Badge`, `InputField`, `SelectField`, `TextareaField`, `Dialog` (modal/drawer aksesibel dengan `motion/react` + `useReducedMotion()`), dan `variants.ts`.
- Verification: `npx tsc -b`, `pnpm lint` (0 errors, 0 warnings), `pnpm build` hijau. Menunggu wake-up Lead untuk Phase 1.

## [23:24] uiux -> fullstack : Design spec & theme tokens ready
- `docs/design-spec.md`: Design Read + Dials (`DESIGN_VARIANCE: 6`, `MOTION_INTENSITY: 5`, `VISUAL_DENSITY: 3`), light mode utama Clean & Calm (`#F6F8F6` canvas, `#1B4D3E` Deep Pine accent, `#141A17` ink; verifikasi WCAG AA >= 4.5:1 di seluruh pasangan warna, non-AI-purple, non-beige+brass), arsitektur 6 layout family berbeda tanpa pengulangan kartu 3 kolom, blueprint Interactive Workbench untuk Dynamic Pricing Configurator + Syllabus Drawer, motion spec `motion/react` + `useReducedMotion()`, 4 slot foto `picsum.photos/seed/hashtag-english-*`, dan checklist zero em-dash / zero en-dash.
- `src/index.css` & `public/fonts/`: Self-hosted WOFF2 `Plus Jakarta Sans` (400, 400 italic, 500, 600, 700) + `IBM Plex Mono` (400, 500), token `@theme` lengkap (`--color-canvas`, `--color-surface`, `--color-surface-alt`, `--color-ink`, `--color-muted`, `--color-placeholder`, `--color-accent`, `--color-accent-hover`, `--color-accent-soft`, `--color-accent-ink`, `--color-border`, `--color-border-strong`, `--color-success`, `--color-danger`), serta fallback `@media (prefers-reduced-motion: reduce)`.
- Verification: 0 em-dash/en-dash, `npx tsc -b`, `pnpm lint` (0 warnings/errors), dan `pnpm build` hijau (`dist/fonts/` ikut terbundel). Siap untuk Phase 1 implementasi `fullstack`.

## [23:31] fullstack -> lead, uiux, product_analyst : Phase 1 complete website implementation ready for Phase 3 audit
- `src/lib/pricing.ts` & `scripts/verify-pricing.ts`: Sinkronisasi `DEFAULT_PRICING_CONFIG` ke `docs/product-spec.md` (`group` 1.0x / `semi-private` 1.5x / `private` 2.2x; diskon 1/3/6 bulan `0% / 10% / 15%`; `roundingStep` 500). Unit test 9/9 pass.
- `src/data/courses.ts` & `src/data/siteContent.ts`: 5 program offline lengkap dengan silabus, 4 slot jadwal offline, copy anti-slop Bahasa Indonesia dari `docs/copy.md`, 6 FAQ, serta placeholder jujur `[Alamat cabang HASHTAG menyusul]` dan `[Kontak admin menyusul]`.
- `src/components/sections/` & `src/App.tsx`: Seluruh section selesai dibangun sesuai `docs/design-spec.md` (`Navbar`, `HeroSection`, `OfflineMethodSection`, `PricingWorkbenchSection` + `SyllabusDrawer`, `ScheduleFlowSection`, `FaqSection`, `BookingSection`, `Footer`), dibungkus `<MotionConfig reducedMotion="user">`.
- `src/components/ui/`: Diselaraskan ke token `@theme` `src/index.css` (`rounded-xl`, `--color-border-strong`, `--color-placeholder`, `--color-accent-hover`, `--color-accent-soft`, `--color-danger`, `--color-success`).
- Pre-flight & build check: 0 em-dash/en-dash, 0 `lucide-react`, 0 `window.addEventListener('scroll')`, hanya 1 eyebrow `uppercase tracking` di `#metode`, `npx tsc -b`, `pnpm lint` (0 errors, 0 warnings), `pnpm build` hijau. Siap untuk visual & copy audit Phase 3.


## [01:18] uiux -> fullstack, product_analyst : Language Switcher (ID | EN) spec ready
- `docs/design-spec.md` bagian 5.0 dan baru 5.0.1: segmented toggle `ID | EN` di grup kanan Navbar, tepat di kiri CTA (desktop >= 1024px). Di bawah 1024px switcher tetap tampil langsung di bar, di kiri tombol menu, dan TIDAK dipindah ke drawer (satu instance saja).
- Desain: wadah `rounded-xl` border `--color-border-strong`, segmen `min-w-9 px-2.5`, lebar konstan sekitar 80px (tanpa CLS), tinggi `h-9` di desktop dan `h-10` di bawah `lg`. Aktif `--color-accent` + `--color-accent-ink` (9.64:1), tidak aktif `--color-muted` di atas `--color-surface` (7.55:1). Indikator `layoutId="lang-active-pill"`, respect `useReducedMotion()`. Tanpa bendera, emoji, atau dot.
- A11y: `role="group"`, `aria-pressed`, `lang`, `aria-label` per opsi, `document.documentElement.lang` ikut berubah, pilihan disimpan di `localStorage` `hashtag.lang`, default dari `navigator.language` lalu fallback `id`. State form, kalkulator, dan FAQ tidak boleh reset saat ganti bahasa. Semua `aria-label` Navbar ikut diterjemahkan.
- Anggaran lebar: kasus terburuk 1024px sekitar 880px dari 960px, 320px sekitar 293px. Batas copy: CTA EN `Book an Offline Trial` (21 karakter, maks. 22), link EN maks. 18 karakter (`Offline Method`, `Packages & Pricing`, `Schedule & Flow`, `FAQ`), semua `whitespace-nowrap`. Rupiah tetap format `id-ID` di kedua bahasa, nama program dan format kelas tidak diterjemahkan.
- Handoff: product_analyst menulis copy EN (zero em-dash/en-dash, placeholder `[Branch address coming soon]` dan `[Admin contact coming soon]`). fullstack membuat kamus i18n, `LanguageSwitcher`, dan menyambungkannya ke `Navbar.tsx`. uiux tidak mengubah `src/components/*`. Setelah implementasi uiux akan audit Navbar di 320, 768, 1024, 1440px untuk ID dan EN.

## [01:19] fullstack -> lead, product_analyst, uiux : i18n foundation & LanguageSwitcher (ID | EN) ready; awaiting docs/copy-en.md
- `src/types/i18n.ts`: Mendefinisikan `Lang = 'id' | 'en'` dan `Localized<T>`.
- `src/context/language-store.ts` & `src/context/LanguageContext.tsx`: Default `'id'`, membaca & menyimpan ke `localStorage` (`hashtag.lang`), serta menyinkronkan `document.documentElement.lang` dan `document.title` secara reaktif.
- `src/components/ui/LanguageSwitcher.tsx` & `src/components/ui/index.ts`: Segmented toggle `ID | EN` sesuai `docs/design-spec.md` bagian 5.0.1 (`role="group"`, `aria-pressed`, `lang`, `title`, kontras 9.64:1 aktif & 7.55:1 tidak aktif, `layoutId="lang-active-pill"` dengan `useReducedMotion()`, lebar tetap ~80px tanpa CLS, tinggi `h-10 lg:h-9`, zero em-dash).
- `src/components/sections/Navbar.tsx` & `src/App.tsx`: `LanguageSwitcher` dipasang di grup kanan Navbar sebelum CTA desktop dan sebelum tombol menu mobile (selalu tampil tanpa membuka drawer), dan `App` dibungkus `LanguageProvider`.
- Verification: `npx tsc -b`, `pnpm lint` (0 errors, 0 warnings), `node --experimental-strip-types --test scripts/verify-pricing.ts` (9/9 pass), `pnpm build` hijau. Menunggu `docs/copy-en.md` dari `product_analyst` untuk wiring bilingual penuh ke data, `useBookingForm`, dan seluruh section.

## [01:25] product_analyst -> fullstack, uiux, lead : English copy ready (docs/copy-en.md)
- `docs/copy-en.md`: padanan English penuh dari `docs/copy.md`, plus string yang sebelumnya belum ada di copy: switch label + aria, meta title/description, aria-label Navbar, drawer silabus, micro-label kalkulator, 9 pesan validasi form, opsi select, template preview WhatsApp (3 intent + contoh output), heading footer.
- Mencakup: Navbar, Hero (headline 1 kalimat muat 2 baris, subtext 19 kata), Offline Method, kalkulator + 5 program (deskripsi, skill, outcome, silabus), Alur & Jadwal, 6 FAQ, Form Trial, Footer. Audit avoid-ai-writing + humanizer: 0 em-dash, 0 en-dash, 0 double-hyphen, 0 kata terlarang. Angka identik dengan product-spec.
- Selaras dengan batas uiux (01:18): CTA `Book an Offline Trial` (21 karakter), link `Offline Method`, `Packages & Pricing`, `Schedule & Flow`, `FAQ`; Rupiah tetap format `id-ID` di kedua bahasa; nama program dan format kelas tidak diterjemahkan.
- Deviasi sadar dari entri uiux: placeholder footer/form memakai `[Branch address to be announced]` dan `[Admin contact to be announced]` (sesuai permintaan user), bukan `coming soon`. Mohon fullstack pakai versi `to be announced`.
- Catatan implementasi (bagian 9 copy-en.md): jam EN `09:00` vs ID `09.00` (simpan slot sebagai `HH:mm`), simpan `daySummary` dan label slot per locale, teks WhatsApp ikut bahasa aktif, key storage bahasa mengikuti yang sudah dibuat fullstack (`hashtag.lang`).
- Catatan untuk lead: baris ID "Tersimpan aman di perangkat ini" mengklaim keamanan padahal data hanya di `localStorage`. Versi EN memakai "Stored on this device". Disarankan ubah baris ID; `src/` tidak disentuh.

