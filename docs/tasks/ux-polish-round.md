# UX Clarity, Single WhatsApp Format & Anti-Fluff Copy Round

## Masalah yang Dilaporkan User
1. **Double nomor WhatsApp di tampilan**: banyak tempat menampilkan dua format sekaligus (`085790240414 (+62 857-9024-0414)`) atau menaruh nomor telepon di teks pengantar tepat di atas tombol `Chat WhatsApp 085790240414`.
2. **Terlalu banyak wording berulang / tidak perlu**: visitor perlu langsung paham tujuan website dalam sekali scroll tanpa membaca paragraf panjang atau informasi yang diulang 3-4 kali antar section.

## Aturan Wajib Round Ini
1. **SATU Format Nomor WhatsApp di Seluruh UI**:
   - Tampilan konsisten di semua tempat: **`0857-9024-0414`** (tetap auto-click menuju `https://wa.me/6285790240414?text=...`).
   - DILARANG menulis `085790240414 (+62 857-9024-0414)` atau menggandakan nomor dalam 1 blok/kartu.
   - Jika sudah ada tombol CTA `Chat WhatsApp 0857-9024-0414` di kartu/section yang sama, teks penjelas di atasnya cukup menyebut `WhatsApp admin` tanpa mengulang angka nomor.
   - `FloatingWhatsAppButton`: tampilkan label ringkas `Chat WhatsApp` (tanpa angka nomor panjang).
2. **Buang Wording Berulang & Tajamkan Objective Pengunjung**:
   - Pengunjung baru harus langsung menangkap dalam 5 detik: **(a) Ini lembaga kursus bahasa Inggris tatap muka HASHTAG di Pare, Kediri**, **(b) Pilih 1 dari 3 jalur: Holiday, Paket Umum (+Camp), atau General Class (Tanpa Kost)**, **(c) Lihat biaya/slot lalu langsung daftar atau chat WhatsApp**.
   - Pangkas pengulangan: catatan "Mulai menyesuaikan waktu libur" cukup di 1 tempat pada track Holiday dan 1 baris ringkas di `#jadwal` (jangan diulang 4 kali); deskripsi 7 program cukup 1 kalimat padat per kartu; FAQ jawab 1-2 kalimat lugas; Step 01-04 di `#jadwal` maks 10-12 kata per deskripsi; intro section maks 1 kalimat singkat.
   - Seluruh fakta dari `program.md` (3 track, semua harga resmi Rp 400k/750k dan Rp 1.050k/1.900k/2.600k, Paket 3 Minggu/Speaking/General Class berlabel Konsultasi Admin, 5 slot jam termasuk 15:00-16:30 Khusus Kelas SD, Jl. Flamboyan No. 128 Tulungrejo Pare, FB, IG) wajib tetap utuh 100%.
   - Tetap nol em-dash (`—`), nol en-dash (`–`), dual bahasa `ID | EN` sinkron penuh.

## Pembagian Tugas Herdr
- `product_analyst` (`w9:p4`): rapikan `docs/copy.md` dan `docs/copy-en.md` sesuai standar copy ringkas di atas (satukan format `0857-9024-0414`, buang pengulangan), commit `product:`.
- `uiux` (`w9:p2`): review alur visual & kepadatan copy di `docs/design-spec.md` bila perlu, lalu audit visual setelah `fullstack` commit.
- `fullstack` (`w9:p3`): terapkan `OFFICIAL_PHONE_DISPLAY = '0857-9024-0414'`, hapus semua tampilan double nomor di `PricingWorkbenchSection`, `ScheduleFlowSection`, `BookingSection`, `Footer`, `FloatingWhatsAppButton`, `WhatsAppText`, dan `siteContent.ts` / `courses.ts`; sinkronkan copy ringkas dari `product_analyst`.
