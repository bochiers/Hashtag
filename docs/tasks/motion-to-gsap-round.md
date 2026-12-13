# Full Motion -> GSAP Migration Round (Drop framer-motion)

Tujuan: **lepas `motion` (framer-motion) sepenuhnya** dari bundle. Target: `motion` hilang dari `package.json`, 0 import `from 'motion/react'` di `src/`, dan chunk `motion-*.js` (~154kB) hilang dari output `pnpm build`. GSAP (`gsap` + `@gsap/react` + `ScrollTrigger`, plus `Flip` jika perlu) menjadi satu-satunya engine animasi.

Prinsip tetap sama dengan `gsap-round.md`: Clean & Calm, zero invisible trap, `overflow-clip` untuk sticky safety, `gsap.matchMedia()` untuk reduced-motion & fine-pointer, hanya animasikan `transform`/`opacity`/`autoAlpha` (plus `height` khusus accordion), ease `power3.out`/`power2.out`/`none`.

## Inventaris `motion/react` yang harus diganti (10 file)
- `src/App.tsx` -> `MotionConfig reducedMotion="user"` (hapus wrapper)
- `src/hooks/useFinePointer.ts` -> `useReducedMotion`
- `src/components/motion/FloatingWhatsAppButton.tsx` -> `motion`, `useReducedMotion`
- `src/components/motion/LangFade.tsx` -> `motion`, `useReducedMotion`
- `src/components/ui/LanguageSwitcher.tsx` -> `motion`, `useReducedMotion`, `layoutId` pill
- `src/components/sections/Navbar.tsx` -> `AnimatePresence` drawer mobile, `motion`, `useReducedMotion`
- `src/components/sections/FaqSection.tsx` -> `AnimatePresence` accordion height, `motion`, `useReducedMotion`
- `src/components/ui/Dialog.tsx` -> `AnimatePresence` overlay+panel, `motion`, `useReducedMotion`
- `src/components/sections/BookingSection.tsx` -> `AnimatePresence mode="wait"` form<->success, `motion`, `useReducedMotion`
- `src/components/sections/PricingWorkbenchSection.tsx` -> `motion`, `useReducedMotion`, 4x `layoutId` pill (`program-track-pill`, `active-holiday-bg` x2, `active-monthly-bg`)

## Pola pengganti GSAP (WAJIB diikuti, konsisten)

### 1. `useReducedMotion` -> hook lokal (prasyarat, kerjakan paling awal)
Buat `src/hooks/useReducedMotion.ts`: subscribe ke `window.matchMedia('(prefers-reduced-motion: reduce)')`, return `boolean`, SSR-safe (default `false`). API identik dengan sebelumnya sehingga call-site cukup ganti import. Ini menghapus ketergantungan `motion` dari mayoritas file.

### 2. `MotionConfig` (App.tsx)
Hapus `<MotionConfig reducedMotion="user">` wrapper sepenuhnya; GSAP menangani reduced-motion via `gsap.matchMedia()` per-animasi. Jangan tinggalkan div pembungkus kosong yang tidak perlu.

### 3. `motion.*` entrance/`whileInView` -> `useGSAP` + ScrollTrigger
Ganti `initial/animate/whileInView` dengan `fromTo` ber-ScrollTrigger di dalam `useGSAP(() => {...}, { scope })`, pola zero-invisible-trap: `fromTo(el, { autoAlpha: 0.92, y: 18 }, { autoAlpha: 1, y: 0, scrollTrigger: { trigger, start: 'top 92%' }, clearProps: 'transform,opacity' })`. Semua di dalam `gsap.matchMedia()`; cabang `reduceMotion` set state akhir langsung (`gsap.set(el, { autoAlpha: 1, clearProps: 'all' })`).

### 4. `whileHover`/`whileTap` -> CSS atau `gsap.quickTo`
Hover/press ringan pakai utility CSS yang sudah ada (`.pressable`, `.module-row-hover`) atau `gsap.quickTo`. Jangan pakai inline JS spring.

### 5. `AnimatePresence` height accordion (FaqSection) -> keep-mounted + animate height
Render panel SELALU (jangan unmount). Di `useGSAP` dengan `dependencies: [isOpen]` (atau contextSafe handler di onClick), animasikan antara `height: 0, autoAlpha: 0` dan `height: 'auto', autoAlpha: 1` via `gsap.to` (`duration 0.22`, `power3.out`); set `overflow: hidden` pada panel. Pastikan `aria-*` dan fokus tetap benar; saat tertutup, panel non-interaktif. Cabang `reduceMotion`: set height langsung tanpa durasi.

### 6. `AnimatePresence` mount/unmount (Navbar drawer, Dialog) -> keep-mounted toggle ATAU exit-then-unmount
Pilihan yang disarankan (paling robust): **render container selalu**, animasikan `autoAlpha` + `x`/`y` saat buka/tutup, dan toggle `pointer-events`/`inert` + `visibility` lewat GSAP `autoAlpha` (yang mengatur `visibility: hidden` saat opacity 0). Untuk drawer mobile Navbar: slide `x` + `autoAlpha`, ease `--ease-drawer` setara `power3.out` 260ms. Untuk Dialog: overlay `autoAlpha` fade + panel `scale 0.97 -> 1` / `y`. Fokus-trap & ESC-to-close JANGAN hilang. Jika memilih pola exit-then-unmount, gunakan `onComplete` untuk set state unmount; jangan sampai ada flash atau elemen tertinggal.

### 7. `AnimatePresence mode="wait"` form<->success (BookingSection) -> crossfade berurutan
Simpan state `view: 'form' | 'success'`. Di `useGSAP([view])`: fade/scale view keluar (`autoAlpha -> 0`, `scale 0.97`) lalu view baru masuk (`scale 0.97 -> 1`, `autoAlpha -> 1`, `power3.out` 220ms). Pertahankan `overflow-clip`. Tanpa layout shift.

### 8. `layoutId` shared pill -> single-pill measured position (TANPA framer FLIP)
Untuk tiap segmented control (`LanguageSwitcher`, 3 tab track `PricingWorkbench`, holiday/monthly active bg): render SATU pill absolut, ukur rect tombol aktif, lalu `gsap.to(pill, { x, width, duration: 0.3, power3.out })` saat pilihan berubah (via `useGSAP` dependency pada nilai aktif). `reduceMotion`: `gsap.set` tanpa durasi. Hindari plugin Flip kecuali benar-benar perlu; jika perlu, pakai `gsap/Flip` dan register di `src/lib/gsap.ts`. Jaga agar pill tidak flicker saat `lang`/`selectedTrack` berubah dan tetap benar setelah `ScrollTrigger.refresh()`.

## Pembagian Tugas Herdr
- **fullstack** (`w9:p3`): seluruh perubahan `src/` (hook baru `useReducedMotion`, ganti 10 file, hapus `motion` dari `package.json` + `pnpm install`/update lockfile). Verifikasi: `npx tsc -b` 0 error, `pnpm lint` 0 warning, `pnpm build` hijau DAN tidak ada lagi chunk `motion-*.js`, `node --experimental-strip-types --test scripts/verify-pricing.ts` pass, grep `from 'motion` di `src/` = 0. Commit `fullstack:`.
- **uiux** (`w9:p2`): perbarui `docs/design-spec.md` Section 8 (koreografi) agar menyatakan GSAP sebagai satu-satunya engine, dokumentasikan pola pengganti AnimatePresence/layoutId di atas, dan tambah/ sesuaikan utility di `src/index.css` bila drawer/dialog/accordion butuh helper (mis. `.gsap-pill`, state `inert`). JANGAN edit `src/components/*` atau `src/data/*`. Commit `uiux:`.
- **product_analyst** (`w9:p4`): setelah fullstack & uiux selesai, audit akhir: 0 `from 'motion`, 0 em-dash/en-dash, bundle tanpa chunk motion, harga/kontak `program.md` tetap utuh, dan sign-off di `docs/comms.md`.

## Done Criteria (global)
1. `grep -rn "from 'motion" src/` -> 0 hasil. `motion` hilang dari `package.json` dependencies.
2. `pnpm build` hijau, output TIDAK memuat `motion-*.js` (cek list chunk).
3. `npx tsc -b` 0 error, `pnpm lint` 0 warning, pricing test pass.
4. Perilaku UI setara: accordion FAQ, drawer mobile, Dialog, swap form/success, dan semua pill selector tetap mulus; reduced-motion & fine-pointer tetap dihormati; `overflow-clip` & sticky utuh.
5. Semua catat progres di `docs/comms.md` dengan format `## [HH:MM] <role> -> ... : <ringkasan>`.
