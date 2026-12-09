# Product Specification: HASHTAG (Kursus Bahasa Inggris Offline)

Status dokumen: Brochure Sync V2 (sumber kebenaran tunggal dari brosur resmi HASHTAG per `docs/tasks/brochure-sync.md`).
Kontak resmi: Contact Person (Telepon / WhatsApp) `+62 857-9024-0414` (`https://wa.me/6285790240414`).
Catatan keterbukaan data: Alamat cabang fisik dan jam operasional detail belum tercantum di brosur, sehingga tetap memakai keterangan jujur `[Alamat cabang HASHTAG menyusul]` serta jadwal mengikuti konfirmasi admin. Jangan mengganti placeholder dengan data fiktif.

---

## 1. Positioning dan proposisi nilai

HASHTAG adalah kursus bahasa Inggris berbasis kelas tatap muka (offline) dengan pilihan paket liburan (Holiday Program), paket bulanan (Monthly Program), dan program khusus (Other Programs).

Banyak calon peserta sudah mengenal kosakata dari aplikasi atau video, tetapi tetap berhenti di tengah kalimat saat diajak berbicara langsung. Di kelas offline HASHTAG, peserta berlatih tatap muka bersama pengajar dan teman sekelas, sekaligus mendapatkan fasilitas pendukung belajar:
- Paket utama (Holiday Program dan Monthly Program) sudah termasuk **Modul, Kaos, dan Camp**.
- Kurikulum mencakup **9 Materi Inti** dari penguatan kosakata (`Vocabulary`, `Memorizing`), praktik lisan (`Speaking`, `Practicing`, `Study Club`, `Grammar For Speaking`, `Finger Method`), hingga `Writing` dan `TOEFL`.
- Tarif paket Holiday dan Monthly ditampilkan terbuka sejak awal beserta perbandingan hemat durasi dan kalkulator jumlah peserta.
- Jalur pendaftaran dan konsultasi terhubung langsung ke Contact Person resmi `+62 857-9024-0414` (`https://wa.me/6285790240414`).

---

## 2. Struktur paket kursus resmi (Data Brosur)

### 2.1 Holiday Program
Sudah termasuk: **Modul, Kaos, Camp**.
- **Paket 1 Minggu** (`holiday-1w`): **Rp 400.000** (per 1 peserta)
  - Rata-rata per minggu: Rp 400.000 / minggu.
- **Paket 2 Minggu** (`holiday-2w`): **Rp 750.000** (per 1 peserta)
  - Rata-rata per minggu: Rp 375.000 / minggu.
  - Perbandingan hemat: **hemat Rp 50.000** per peserta dibanding mengambil 2 kali Paket 1 Minggu (Rp 800.000).

### 2.2 Monthly Program
Sudah termasuk: **Modul, Kaos, Camp**.
*(Penulisan pada brosur "MONTLY PROGRAM" dirapikan menjadi Monthly Program.)*
- **Paket 1 Bulan** (`monthly-1m`): **Rp 1.050.000** (per 1 peserta)
  - Rata-rata per bulan: Rp 1.050.000 / bulan.
- **Paket 2 Bulan** (`monthly-2m`): **Rp 1.900.000** (per 1 peserta)
  - Rata-rata per bulan: Rp 950.000 / bulan.
  - Perbandingan hemat: **hemat Rp 200.000** per peserta dibanding mengambil 2 kali Paket 1 Bulan (Rp 2.100.000).
- **Paket 3 Bulan** (`monthly-3m`): **Rp 2.600.000** (per 1 peserta)
  - Rata-rata per bulan: Rp 866.667 / bulan.
  - Perbandingan hemat: **hemat Rp 550.000** per peserta dibanding mengambil 3 kali Paket 1 Bulan (Rp 3.150.000).

### 2.3 Other Programs (Program Lainnya)
*(Penulisan pada brosur "OTHER'S PROGRAM" dirapikan menjadi Other Programs / Program Lainnya.)*
Harga keempat program di bawah tidak tercantum di brosur, sehingga ditampilkan sebagai **`Konsultasi Admin`** (ID) / **`By Inquiry`** (EN). Dilarang mengarang angka harga.

1. **Speaking For Job** (`speaking-for-job`)
   - Fokus: latihan berbicara untuk kebutuhan kerja, wawancara, dan komunikasi profesional.
   - Harga: `Konsultasi Admin` / `By Inquiry`.
2. **English For Kid** (`english-for-kid`)
   - Fokus: pengenalan dan latihan bahasa Inggris untuk anak dengan pendekatan bertahap sesuai usia.
   - Harga: `Konsultasi Admin` / `By Inquiry`.
3. **Private Class** (`private-class`)
   - Fokus: bimbingan tatap muka personal yang menyesuaikan target belajar dan jadwal peserta.
   - Harga: `Konsultasi Admin` / `By Inquiry`.
4. **Micro Teaching Class** (`micro-teaching`)
   - Fokus: kelas latihan mengajar bahasa Inggris dengan praktik penyampaian materi dan umpan balik langsung.
   - Harga: `Konsultasi Admin` / `By Inquiry`.

Setiap pilihan di Other Programs memiliki tombol aksi yang langsung membawa nama program tersebut ke form pendaftaran dan template WhatsApp `+62 857-9024-0414`.

---

## 3. Sembilan Materi Inti (Core Materials)

*(Ejaan brosur "MATERY", "Gammar For Speaking", dan "Finger Metod" dirapikan menjadi ejaan standar.)*

1. **Vocabulary**: penguasaan kosakata aktif untuk percakapan harian, bacaan, dan konteks kerja.
2. **Memorizing**: teknik mengingat kosakata dan ungkapan inti agar siap dipakai saat berbicara.
3. **Speaking**: latihan berbicara tatap muka untuk melatih kelancaran dan keberanian merespons.
4. **Practicing**: praktik langsung bersama pengajar dan sesama peserta agar terbiasa merespons tanpa jeda panjang.
5. **Study Club**: sesi belajar dan diskusi kelompok di luar jam materi utama.
6. **Grammar For Speaking**: tata bahasa praktis yang langsung diterapkan ke dalam kalimat lisan.
7. **Writing**: latihan menyusun kalimat dan paragraf tertulis dengan struktur yang rapi.
8. **TOEFL**: pengenalan pola soal, strategi pengerjaan, dan latihan materi persiapan TOEFL.
9. **Finger Method**: metode bantu visual menggunakan jari untuk melatih pola kalimat, tenses, dan pengucapan.

Catatan: 9 Materi Inti ditampilkan pada section metode belajar (`#metode`) serta dirujuk sebagai cakupan materi pada program reguler.

---

## 4. Model harga dinamis di website

Seluruh tarif terpusat di config (`src/data/courses.ts` dan `src/lib/pricing.ts`) dan diformat dengan Rupiah Indonesia (`Intl.NumberFormat('id-ID')`, contoh: `Rp 1.050.000`) di kedua bahasa.

### 4.1 Kategori & Parameter Kalkulator
Pengunjung memilih kategori di workbench kalkulator (`#paket`):

1. **Tab / Kategori Program**:
   - `Holiday Program` (durasi: `1 Minggu`, `2 Minggu`)
   - `Monthly Program` (durasi: `1 Bulan`, `2 Bulan`, `3 Bulan`)
   - `Program Lainnya` / `Other Programs` (4 program dengan status tarif `Konsultasi Admin` / `By Inquiry`)
2. **Durasi Paket** (pada Holiday dan Monthly):
   - Holiday: `1 Minggu` (`Rp 400.000`) atau `2 Minggu` (`Rp 750.000`)
   - Monthly: `1 Bulan` (`Rp 1.050.000`), `2 Bulan` (`Rp 1.900.000`), atau `3 Bulan` (`Rp 2.600.000`)
3. **Jumlah Peserta** (`participants`: bilangan bulat `1` sampai `10`, dengan tombol `-` / `+` atau pilihan cepat `1`, `2`, `3`, `5` peserta):
   - Dipakai untuk menghitung estimasi biaya bila mendaftar sendiri maupun bersama teman/rekan.

### 4.2 Rumus perhitungan transparan (Holiday & Monthly)

```text
unitPrice            = officialPackagePrice
totalPrice           = unitPrice * participants
baselineUnitTotal    = baselineSingleUnitPrice * baseUnitsInPackage
savingsPerPerson     = max(0, baselineUnitTotal - unitPrice)
totalSavings         = savingsPerPerson * participants
equivalentPerUnit    = round(unitPrice / baseUnitsInPackage)
```

Keterangan variabel:
- Pada **Holiday Program**: `baselineSingleUnitPrice = 400_000` (Paket 1 Minggu), `baseUnitsInPackage` = `1` atau `2` minggu.
- Pada **Monthly Program**: `baselineSingleUnitPrice = 1_050_000` (Paket 1 Bulan), `baseUnitsInPackage` = `1`, `2`, atau `3` bulan.

### 4.3 Tabel verifikasi output angka resmi

| Program | Durasi | Harga / Peserta | Setara / Minggu atau Bulan | Hemat / Peserta vs Paket 1 Unit | Contoh 2 Peserta |
|---|---|---:|---:|---:|---:|
| Holiday Program | 1 Minggu | Rp 400.000 | Rp 400.000 / minggu | Rp 0 | Rp 800.000 |
| Holiday Program | 2 Minggu | Rp 750.000 | Rp 375.000 / minggu | Rp 50.000 | Rp 1.500.000 |
| Monthly Program | 1 Bulan | Rp 1.050.000 | Rp 1.050.000 / bulan | Rp 0 | Rp 2.100.000 |
| Monthly Program | 2 Bulan | Rp 1.900.000 | Rp 950.000 / bulan | Rp 200.000 | Rp 3.800.000 |
| Monthly Program | 3 Bulan | Rp 2.600.000 | Rp 866.667 / bulan | Rp 550.000 | Rp 5.200.000 |

Fasilitas yang selalu tampil pada ringkasan Holiday & Monthly:
- **Sudah termasuk**: `Modul, Kaos, Camp`.

---

## 5. Alur pengguna, jadwal, dan konversi

1. **Hero**:
   Pengunjung langsung melihat bahwa HASHTAG adalah kursus bahasa Inggris offline dengan Holiday Program (mulai Rp 400.000), Monthly Program (mulai Rp 1.050.000), fasilitas Modul + Kaos + Camp, dan kontak WhatsApp resmi `+62 857-9024-0414`.
2. **Metode Belajar & 9 Materi Inti (`#metode`)**:
   Menjelaskan mengapa kelas tatap muka dan camp membantu latihan berbicara, lalu menampilkan daftar **9 Materi Inti** resmi dari brosur.
3. **Kalkulator Paket & Program Lainnya (`#paket`)**:
   Pengunjung membandingkan Holiday (1 / 2 Minggu), Monthly (1 / 2 / 3 Bulan), mengatur jumlah peserta, melihat penghematan per durasi, atau memilih salah satu dari 4 Other Programs (`Konsultasi Admin` / `By Inquiry`). Tombol `Pilih Paket Ini` langsung menyalin pilihan ke form di bawah.
4. **Alur Pendaftaran & Info Lokasi (`#jadwal`)**:
   Menjelaskan 4 langkah dari memilih paket hingga konfirmasi jadwal masuk kelas bersama admin `+62 857-9024-0414`. Untuk preferensi waktu belajar di form, tersedia opsi umum (`Pagi`, `Siang / Sore`, `Malam`, `Akhir Pekan`) sambil menunggu konfirmasi jam kelas resmi dari admin. Alamat cabang tetap memakai `[Alamat cabang HASHTAG menyusul]`.
5. **FAQ (`#faq`)**:
   Menjawab 6 pertanyaan kunci soal fasilitas Modul/Kaos/Camp, 9 Materi Inti, perbedaan Holiday vs Monthly, tarif Other Programs, pendaftaran lebih dari 1 peserta, serta info alamat & kontak WhatsApp resmi `+62 857-9024-0414`.
6. **Konversi via Form & WhatsApp (`#daftar`)**:
   Pengunjung mengisi form singkat, memilih paket (tersinkron dari kalkulator), lalu dapat mengirim langsung pesan terformat ke **WhatsApp resmi `+62 857-9024-0414`** (`https://wa.me/6285790240414`) atau menyalin ringkasan pengajuan.

---

## 6. FAQ (Pertanyaan umum calon peserta)

1. **Apa saja yang sudah termasuk dalam biaya Holiday Program dan Monthly Program?**
   Biaya paket Holiday Program (1 dan 2 minggu) maupun Monthly Program (1, 2, dan 3 bulan) sudah termasuk Modul belajar, Kaos HASHTAG, dan fasilitas Camp.
2. **Materi apa saja yang dipelajari di HASHTAG?**
   Peserta mempelajari 9 materi inti: Vocabulary, Memorizing, Speaking, Practicing, Study Club, Grammar For Speaking, Writing, TOEFL, dan Finger Method.
3. **Apa bedanya memilih paket 2 minggu atau 2-3 bulan dibanding memperpanjang per minggu/bulan?**
   Mengambil paket lebih panjang lebih hemat: Holiday 2 Minggu (Rp 750.000) hemat Rp 50.000 dibanding dua kali paket 1 Minggu, Monthly 2 Bulan (Rp 1.900.000) hemat Rp 200.000, dan Monthly 3 Bulan (Rp 2.600.000) hemat Rp 550.000.
4. **Berapa biaya untuk Speaking For Job, English For Kid, Private Class, atau Micro Teaching Class?**
   Keempat program di kategori Other Programs menyesuaikan kebutuhan peserta dan jadwal pengajar, sehingga rincian biayanya dikonfirmasi langsung melalui konsultasi admin di WhatsApp +62 857-9024-0414.
5. **Apakah bisa mendaftar lebih dari satu orang sekaligus?**
   Bisa. Anda dapat menghitung estimasi total biaya untuk beberapa peserta sekaligus di kalkulator paket, lalu mengirim rincian jumlah peserta tersebut saat menghubungi admin.
6. **Di mana alamat cabang HASHTAG dan bagaimana cara menghubungi admin?**
   Kontak resmi admin HASHTAG aktif melalui telepon dan WhatsApp di +62 857-9024-0414. Alamat detail ruang kelas dan camp saat ini masih menunggu pembaruan (`[Alamat cabang HASHTAG menyusul]`) dan akan diinformasikan admin saat konfirmasi pendaftaran.
