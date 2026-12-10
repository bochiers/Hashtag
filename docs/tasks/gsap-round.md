# GSAP Motion & ScrollTrigger Choreography Round

Paket terpasang: `gsap` (`3.15.1`) + `@gsap/react` (`2.1.2`).
Skills wajib: `open-design:gsap-core`, `open-design:gsap-react`, `open-design:gsap-scrolltrigger`, `open-design:gsap-timeline`, `open-design:gsap-performance`, `open-design:emilkowalski-motion`.

## Prinsip Utama (Sesuai Tema Clean & Calm, Cards & Modul HASHTAG)
1. **Satu Mesin GSAP Utama**: Pindahkan animasi entrance, timeline, parallax scrub, pointer tilt/magnetic (`gsap.quickTo`), scroll progress, dan line drawing ke **GSAP + ScrollTrigger + `useGSAP()`** agar tidak bentrok antar engine.
2. **Estetika Clean & Calm**: Tidak boleh norak, melompat-lompat, atau menghalangi baca teks. Semua ease pakai `power3.out` / `power2.out` / `none` (khusus scrub).
3. **Zero Invisible Trap**: Untuk elemen reveal di bawah fold, DILARANG mengunci di `opacity: 0` tanpa jaminan tampil (`fromTo` mulai dari `opacity: 0.92, y: 18` -> `opacity: 1, y: 0`, `start: 'top 92%'`, atau segera `clearProps: 'transform,opacity'` saat selesai).
4. **Sticky & Layout Safety**: Section tetap memakai `overflow-clip` (bukan `overflow-hidden`) agar Summary Kalkulator dan kolom kiri FAQ tetap `sticky`.
5. **Aksesibilitas & Performa**: Wajib pakai `gsap.matchMedia()` untuk `(prefers-reduced-motion: reduce)` dan `(hover: hover) and (pointer: fine)`; hanya animasikan `transform` (`x`, `y`, `scaleX`, `scaleY`, `rotationX`, `rotationY`) dan `opacity`/`autoAlpha`; panggil `ScrollTrigger.refresh()` saat tab paket (`selectedTrack`) atau bahasa (`lang`) berubah.

## Koreografi GSAP per Section & Modul
1. **`src/lib/gsap.ts` (Fondasi GSAP)**:
   - Register `ScrollTrigger` dan `useGSAP` sekali di modul terpusat.
   - Set `gsap.defaults({ ease: 'power3.out', duration: 0.65 })`.
   - Export helper `GSAP_MEDIA_QUERIES` (`isDesktop`, `isMobile`, `isFinePointer`, `reduceMotion`) untuk `gsap.matchMedia()`.
2. **Global Scroll Progress (`ScrollProgressBar.tsx`)**:
   - GSAP `gsap.to(barRef, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.15 } })`.
3. **Hero (`HeroSection.tsx`)**:
   - `gsap.timeline()` saat mount (scoped `useGSAP`): headline -> subtext -> dual CTA -> classroom visual stage (`<0.12` stagger).
   - `ScrollTrigger` (`scrub: 0.5`): foto classroom bergeser halus `y: -24` berlawanan arah dengan offset frame `#1B4D3E` di belakangnya (`y: +16`).
   - `PointerTiltCard.tsx`: pakai `gsap.quickTo()` (`rotationX`, `rotationY`, maks 3.2 deg) hanya saat `(hover: hover) and (pointer: fine)` dan bukan `reduceMotion`.
4. **Metode & 7 Modul Kurikulum (`OfflineMethodSection.tsx`)**:
   - **Bento Cards**: `ScrollTrigger.batch()` / staggered `fromTo` (`y: 20 -> 0, opacity: 0.92 -> 1`, `stagger: 0.08`) + scrubbed parallax halus pada foto diskusi (`y: -14 -> +14, scale: 1.07 -> 1.01`).
   - **7 Fokus Materi (`01`–`07` Modul Kurikulum)**: `gsap.timeline` terhubung `ScrollTrigger` (`start: 'top 86%'`): tiap baris modul masuk berurutan (`x: -14 -> 0, stagger: 0.06`), nomor mono (`01`..`07`) dan garis pemisah horisontal (`scaleX: 0 -> 1`, `transformOrigin: 'left center'`) menggambar rapi; hover desktop memberi geser halus `x: 4px`.
5. **Kalkulator Paket & Kartu Harga (`PricingWorkbenchSection.tsx`)**:
   - `useGSAP` dengan `dependencies: [selectedTrack]`: transisi halus container panel saat berpindah tab (`Holiday` | `Paket Umum` | `General Class`), staggered card entrance ringan (`y: 12 -> 0, stagger: 0.05`), lalu `ScrollTrigger.refresh()` otomatis setelah layout berubah.
   - `AnimatedPrice.tsx`: interpolasi angka harga via `gsap.to` (`{ val: targetPrice }`, `duration: 0.35`, `ease: 'power2.out'`) memformat `Rp ...` secara halus tanpa flicker.
6. **Alur & 5 Slot Jadwal (`ScheduleFlowSection.tsx`)**:
   - Garis timeline horizontal (`lg:`) menggambar otomatis via `ScrollTrigger` (`scaleX: 0 -> 1`, `scrub: 0.4`), langkah `01`–`04` & 5 kartu slot jam (`07:30 - 09:00` s.d. `18:30 - 20:00`, `Khusus Kelas SD`) stagger `0.07`, plus parallax foto ruang kelas (`y: -16 -> +16`).
7. **FAQ (`FaqSection.tsx`) & Booking (`BookingSection.tsx`)**:
   - Parallax lembut foto modul FAQ (`y: -12 -> +12`), animasi halus pada frame arsitektural di belakang Selected Package Banner (`y: -10 -> +10`), serta `MagneticButton.tsx` berbasis `gsap.quickTo` (`maxPx: 8`, fine-pointer only).

## Pembagian Tugas Herdr
- `uiux` (`w9:p2`): tambahkan Section 8 (GSAP Choreography & Card/Module Motion Spec) ke `docs/design-spec.md`, cek apakah ada micro-styling di `src/index.css` untuk module divider/card lift, commit `uiux:`, lalu review visual akhir.
- `fullstack` (`w9:p3`): Phase 0 langsung bangun `src/lib/gsap.ts` + upgrade `src/components/motion/*` ke GSAP (`gsap` + `@gsap/react`), commit Phase 0; lalu Phase 1 integrasikan ke seluruh section (`HeroSection`, `OfflineMethodSection`, `PricingWorkbenchSection`, `ScheduleFlowSection`, `FaqSection`, `BookingSection`, `App.tsx`) dengan `ScrollTrigger.refresh()` saat `lang` / `selectedTrack` berubah.
