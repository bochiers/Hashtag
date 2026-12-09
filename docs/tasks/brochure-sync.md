# Brochure Sync Spec: HASHTAG English Course Program

Sumber: `/Users/nadwy/Downloads/WhatsApp Image 2026-12-09 at 09.45.10.jpeg`

## Data Resmi Brosur HASHTAG (Source of Truth)

### 1. Holiday Program (Sudah termasuk: Modul, Kaos, Camp)
- **Paket 1 Minggu**: `Rp 400.000` (IDR 400k)
- **Paket 2 Minggu**: `Rp 750.000` (IDR 750k)

### 2. Monthly Program (Sudah termasuk: Modul, Kaos, Camp)
*(Catatan penulisan brosur: "MONTLY PROGRAM" dirapikan menjadi Monthly Program)*
- **Paket 1 Bulan**: `Rp 1.050.000` (IDR 1.050 K)
- **Paket 2 Bulan**: `Rp 1.900.000` (IDR 1.900 K)
- **Paket 3 Bulan**: `Rp 2.600.000` (IDR 2.600 K)

### 3. Other Programs (Program Khusus / Lainnya)
*(Catatan penulisan brosur: "OTHER'S PROGRAM" dirapikan menjadi Other Programs / Program Lainnya; harga tidak tercantum di brosur -> tampilkan "Konsultasi Admin / By Inquiry", JANGAN mengarang angka harga)*
- **Speaking For Job**
- **English For Kid**
- **Private Class**
- **Micro Teaching Class**

### 4. Materi Inti / Core Materials
*(Catatan penulisan brosur: "MATERY", "Gammar For Speaking", "Finger Metod" dirapikan ejaannya)*
1. Vocabulary
2. Memorizing
3. Speaking
4. Practicing
5. Study Club
6. Grammar For Speaking
7. Writing
8. TOEFL
9. Finger Method

### 5. Informasi Kontak Resmi
- **Contact Person (Telepon / WhatsApp)**: `+62 857-9024-0414` (`https://wa.me/6285790240414`)
- **Alamat cabang & Jam operasional detail**: belum tercantum di brosur -> pertahankan keterangan jujur `[Alamat cabang HASHTAG menyusul]` / jadwal fleksibel sesuai konfirmasi admin.

## Target Implementasi di Website
1. `product_analyst` (`w9:p4`):
   - Perbarui `docs/product-spec.md`, `docs/copy.md`, dan `docs/copy-en.md` memakai 100% paket, harga resmi brosur (`Holiday 1/2 Minggu`, `Monthly 1/2/3 Bulan` include Modul, Kaos, Camp), `Other Programs` (4 program tanpa harga mengarang), `9 Materi Inti`, dan kontak resmi `+62 857-9024-0414`.
   - Model dinamis di website kini membandingkan **Holiday Program (1 / 2 Minggu)**, **Monthly Program (1 / 2 / 3 Bulan)** dengan kalkulator total biaya + opsi tambah peserta / perbandingan hemat per minggu-bulan, serta tab/daftar **Program Lainnya (Speaking For Job, English For Kid, Private Class, Micro Teaching Class)** yang bisa langsung dikirim ke form konsultasi/WhatsApp `+62 857-9024-0414`.
2. `fullstack` (`w9:p3`):
   - Kerjakan **Motion Stage 2** sekarang berdasarkan `docs/tasks/motion-round.md` dan `docs/design-spec.md` (`5118e34`).
   - Setelah `product_analyst` commit update brosur, sinkronkan `src/data/courses.ts`, `src/data/siteContent.ts`, `src/lib/pricing.ts`, `PricingWorkbenchSection`, `OfflineMethodSection` (masukkan 9 Materi Inti), `BookingSection`, dan `Footer` dengan data resmi brosur dan link WhatsApp aktif ke `https://wa.me/6285790240414`!
