# Motion & Parallax Round Brief (Clean & Calm + Emil Kowalski + Parallax Engine)

## User Request
Tambahkan efek parallax di seluruh section dan motion yang terasa hidup, modern, namun tetap Clean & Calm (terinspirasi Cal.com, Apple, Framer, dan Emil Kowalski `animations.dev`).

## Referensi Wajib (Load via `skill_view`)
- `emilkowalski-motion` + `emil-design-eng`
- `popular-web-designs` (`templates/cal.md`, `templates/apple.md`, `templates/framer.md`)
- `vanilla-parallax-scroll-engine` (`references/react-framer-motion-port.md`)

## Hard Technical Rules
1. Gunakan `motion/react` v15 (`useScroll`, `useTransform`, `useSpring`, `useMotionValue`, `useReducedMotion`, `MotionConfig`, `AnimatePresence`). DILARANG `window.addEventListener('scroll')` atau `useState` di setiap scroll/pointermove frame.
2. GPU-only (`transform` dan `opacity`). Hindari animasi `top/left/width/height`. Gunakan `:active { transform: scale(0.97) }` dan easing Emil Kowalski `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`.
3. **Sticky Safety**: Section wrapper WAJIB pakai `overflow-clip`, BUKAN `overflow-hidden` (agar `position: sticky` di Pricing Summary & FAQ tidak rusak).
4. **Never opacity:0 trap**: Section & card di bawah fold tidak boleh tersembunyi permanen pada `opacity: 0`. Gunakan offset `transform` atau `initial={{ opacity: 0.92, y: 18 }}` + `viewport={{ once: true, amount: 0.05 }}`.
5. **Hero Zero-at-Start**: Hero parallax WAJIB pakai `zeroAt: "start"` agar posisi awal di `scrollY=0` tepat `0px` (tidak bergeser saat page load).
6. **Device & Accessibility Guard**:
   - Pointer tilt (`rotateX/rotateY`), cursor spotlight, dan magnetic button aktif HANYA di `@media (hover: hover) and (pointer: fine)` dan `!useReducedMotion()`.
   - Scroll parallax di mobile (`< 768px`) memakai setengah amplitudo desktop (`maxPx * 0.5`).
   - Saat `prefers-reduced-motion: reduce`: seluruh motion transform = `0` / disabled, progress bar statis atau non-animated.
7. **Zero Text Parallax**: Jangan mem-parallax-kan blok teks paragraf/copy agar tetap nyaman dibaca; parallax hanya pada foto, frame/aksen arsitektural di belakang foto, kartu metrik, dan progress garis timeline.
8. **Footer**: Tanpa parallax (diam kokoh di dasar halaman).

## File Ownership & Split
### 1. `uiux` (`w9:p2`)
- Update `docs/design-spec.md` (Section 7: Motion & Parallax Choreography + Matrix per Section + Tabel Easing/Durasi + Pointer Spec).
- Update `src/index.css` dengan custom easing tokens (`--ease-out`, `--ease-in-out`, `--ease-drawer`), ring-shadow Cal.com style (`--shadow-calm`, `--shadow-elevated`), utility `.pressable` (`scale(0.97)`), media query `(hover: hover) and (pointer: fine)` untuk pointer spotlight sheen, dan fallback `@media (prefers-reduced-motion: reduce)`.
- Commit `uiux: add motion and parallax spec and css easing tokens` + catat di `docs/comms.md`.

### 2. `fullstack` (`w9:p3`)
- **Stage 1 (paralel sekarang, spec-independent)**: Buat primitif motion reusable tanpa menyentuh section:
  - `src/hooks/useParallax.ts` (`useScroll` + `useTransform` + `useSpring`, support `zeroAt: 'start' | 'center'`, `maxPx`, mobile half-cap, reduced-motion safe)
  - `src/hooks/usePointerMotion.ts` (1 shared `pointermove` listener + rAF smoothing ke `MotionValue` normalized `-1..1`, gated `hover:hover && pointer:fine && !reducedMotion`)
  - `src/components/motion/ScrollProgressBar.tsx` (garis `2px` di atas viewport, `scaleX` dari `useScroll`)
  - `src/components/motion/ParallaxLayer.tsx` (scroll Y + optional subtle mouse depth)
  - `src/components/motion/PointerTiltCard.tsx` (perspective 1100, spring rotateX/Y maks 3-4 deg, hanya fine pointer)
  - `src/components/motion/MagneticButton.tsx` (tarikan magnet halus maks 8px, hanya fine pointer)
  - `src/components/motion/AnimatedPrice.tsx` (transisi angka harga halus tanpa layout shift saat paket/durasi/format diubah)
  Commit Stage 1 (`fullstack: add parallax and pointer motion primitives`) + log ke `docs/comms.md`, lalu tunggu wake-up dari Lead.
- **Stage 2 (setelah `uiux` commit spec & Lead bangunkan)**: Terapkan motion & parallax ke:
  - `App.tsx` (wrap `<MotionConfig reducedMotion="user">` + `<ScrollProgressBar />`)
  - `HeroSection.tsx` (stage foto dengan `PointerTiltCard` + frame aksen arsitektural non-bulat berlawanan arah + `zeroAt: 'start'` parallax)
  - `OfflineMethodSection.tsx` (counter-parallax antara foto `method-discussion.webp` dan bento card metrik + hover sheen halus di pointer fine)
  - `PricingWorkbenchSection.tsx` (`overflow-clip` agar sticky summary aman, `AnimatedPrice`, tactile `scale(0.97)` + micro spring pada pill selection)
  - `ScheduleFlowSection.tsx` (garis timeline horizontal/vertikal yang tergambar via `useScroll`, staggered step cards, dan parallax foto `schedule-classroom.webp`)
  - `FaqSection.tsx` (sticky kiri dengan subtle parallax pada `faq-workbook.webp` + smooth accordion)
  - `BookingSection.tsx` (aksen frame arsitektural parallax + `MagneticButton` pada CTA submit + smooth state transition)
  - `Navbar.tsx` & `LanguageSwitcher.tsx` (subtle blur-fade transition saat bahasa berganti, layoutId pill spring halus)
  Commit Stage 2 (`fullstack: wire parallax and motion choreography across all sections`) + jalankan `tsc -b`, `pnpm lint`, `pnpm build` + log ke `docs/comms.md`.

### 3. `product_analyst` (`w9:p4`)
- Standby / audit cepat setelah Stage 2: pastikan tidak ada scroll cue klise ("Scroll down") atau em-dash baru yang masuk saat refactor motion, dan verifikasi ID/EN tetap konsisten.
