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
