# Copywriting Final: HASHTAG (Kursus Bahasa Inggris Offline)

Dokumen ini berisi seluruh teks UI dan halaman website HASHTAG dalam Bahasa Indonesia, diselaraskan 100% dengan brosur resmi HASHTAG (`docs/tasks/brochure-sync.md`). Seluruh copy melewati pemeriksaan `avoid-ai-writing` dan `humanizer`: bebas em-dash, bebas en-dash, bebas klise AI, tanpa klaim atau harga karangan, serta memakai Contact Person resmi `+62 857-9024-0414` dan placeholder jujur `[Alamat cabang HASHTAG menyusul]`.

---

## 0. Switch Bahasa & Meta

- Kontrol switch (1 baris, di Navbar): `ID | EN`
- Aria-label saat ID aktif: `Ganti bahasa ke English`
- Aria-label saat EN aktif: `Switch language to Bahasa Indonesia`
- `<html lang>`: `id`
- Page title: `HASHTAG - Kursus Bahasa Inggris Offline`
- Meta description: `Kursus bahasa Inggris offline dengan Holiday Program, Monthly Program, 9 Materi Inti, serta fasilitas Modul, Kaos, dan Camp. Konsultasi dan daftar via WhatsApp +62 857-9024-0414.`

---

## 1. Navbar

- Brand: `HASHTAG`
- Brand subtitle: `Kursus Bahasa Inggris Offline`
- Link 1: `Metode & Materi` (`#metode`)
- Link 2: `Paket & Harga` (`#paket`)
- Link 3: `Alur & Jadwal` (`#jadwal`)
- Link 4: `FAQ` (`#faq`)
- Tombol CTA (1 baris): `Daftar via WhatsApp` (`#daftar`)
- Aria-label nav desktop: `Navigasi utama`
- Aria-label nav mobile: `Navigasi mobile`
- Aria-label buka menu: `Buka menu navigasi`
- Aria-label tutup menu: `Tutup menu navigasi`

---

## 2. Hero Section

- Headline (max 2 baris):
  `Belajar bahasa Inggris offline di kelas dan camp.`
- Subtext (19 kata, batas 20 kata):
  `Pilih Holiday atau Monthly Program lengkap dengan modul, kaos, dan camp. Cek biaya resmi sebelum daftar via WhatsApp.`
- CTA Utama (1 baris):
  `Daftar via WhatsApp`
- CTA Sekunder (1 baris):
  `Hitung Biaya Paket`
- Alt teks foto hero:
  `Suasana diskusi kelompok pada kelas bahasa Inggris offline HASHTAG di ruang kelas yang terang.`

---

## 3. Section Metode Belajar & 9 Materi Inti (`#metode`)

- Eyebrow (max 1 per 3 section):
  `KELAS TATAP MUKA & CAMP`
- Judul Section:
  `Alasan belajar di ruang kelas dan camp lebih cepat terasa`
- Paragraf pengantar:
  `Banyak orang sudah menghafal kosakata dari aplikasi, tetapi tetap berhenti di tengah kalimat saat diajak berbicara. Di kelas offline dan camp HASHTAG, Anda berlatih langsung bersama pengajar dan teman sekelas tanpa tombol mute.`
- Metrik ringkas pada bento card:
  - Kartu 1: `9 Materi` / `materi inti terstruktur`
  - Kartu 2: `Modul, Kaos, Camp` / `sudah termasuk di paket utama`
- Alt teks foto metode:
  `Pengajar dan peserta berlatih pelafalan secara tatap muka di meja diskusi.`

### Empat Pilar Kelas Offline
1. **Latihan bicara dan praktik langsung**
   `Pengajar mendengar langsung pelafalan dan susunan kalimat Anda di kelas, lalu membetulkannya saat itu juga.`
2. **Study Club dan lingkungan camp**
   `Di luar jam materi utama, Anda tetap punya teman berlatih melalui Study Club dan suasana camp di Holiday maupun Monthly Program.`
3. **Grammar For Speaking dan Finger Method**
   `Tata bahasa dilatih lewat contoh kalimat lisan dan bantuan visual Finger Method agar pola kalimat lebih mudah diingat.`
4. **Modul cetak dan fasilitas paket**
   `Holiday Program dan Monthly Program sudah mencakup Modul belajar, Kaos HASHTAG, dan fasilitas Camp tanpa biaya tambahan untuk perlengkapan tersebut.`

### 9 Materi Inti (Core Materials)
- Judul sub-blok: `9 Materi Inti HASHTAG`
- Subjudul sub-blok: `Materi yang menjadi fokus latihan di kelas reguler untuk membangun kosakata, keberanian bicara, hingga persiapan TOEFL.`
1. `Vocabulary`: `Memperluas kosakata aktif untuk percakapan harian, bacaan, dan keperluan kerja.`
2. `Memorizing`: `Teknik menghafal kosakata dan ungkapan inti agar cepat muncul saat berbicara.`
3. `Speaking`: `Latihan berbicara tatap muka untuk melatih kelancaran dan keberanian merespons.`
4. `Practicing`: `Praktik berpasangan dan kelompok untuk membiasakan refleks percakapan nyata.`
5. `Study Club`: `Sesi diskusi dan latihan bersama sesama peserta di luar jam materi utama.`
6. `Grammar For Speaking`: `Tata bahasa praktis yang langsung diterapkan ke dalam kalimat lisan.`
7. `Writing`: `Latihan menyusun kalimat dan paragraf tertulis dengan struktur yang rapi.`
8. `TOEFL`: `Pengenalan pola soal, strategi pengerjaan, dan latihan materi persiapan TOEFL.`
9. `Finger Method`: `Metode bantu visual jari untuk melatih urutan pola kalimat, tenses, dan pelafalan.`

---

## 4. Section Paket & Kalkulator Harga Dinamis (`#paket`)

- Judul Section:
  `Paket resmi HASHTAG dan kalkulator biaya`
- Subjudul:
  `Bandingkan Holiday Program (1 atau 2 minggu) dan Monthly Program (1, 2, atau 3 bulan), hitung total biaya sesuai jumlah peserta, atau pilih Program Lainnya untuk konsultasi admin.`

### Tab Kategori Program
1. `Holiday Program` (`1 & 2 Minggu · Modul, Kaos, Camp`)
2. `Monthly Program` (`1, 2 & 3 Bulan · Modul, Kaos, Camp`)
3. `Program Lainnya` (`4 Program Khusus · Konsultasi Admin`)

### Label Kontrol Kalkulator
- Kategori Program: `1. Pilih Kategori Program`
- Durasi Paket: `2. Pilih Durasi Paket`
- Jumlah Peserta: `3. Jumlah Peserta` (tombol `-` / `+` dan preset `1`, `2`, `3`, `5 orang`)
- Info bawaan paket utama: `Sudah termasuk: Modul, Kaos, Camp`

### Data Paket Resmi Holiday Program
- Deskripsi kategori: `Program intensif jangka pendek selama masa liburan. Sudah termasuk Modul, Kaos, dan Camp.`
- Pilihan 1: **Paket 1 Minggu**: Harga resmi `Rp 400.000` / peserta (`Rp 400.000 / minggu`)
- Pilihan 2: **Paket 2 Minggu**: Harga resmi `Rp 750.000` / peserta (`Rp 375.000 / minggu`, `Hemat Rp 50.000`)

### Data Paket Resmi Monthly Program
- Deskripsi kategori: `Program belajar bulanan dengan pendampingan materi lebih panjang. Sudah termasuk Modul, Kaos, dan Camp.`
- Pilihan 1: **Paket 1 Bulan**: Harga resmi `Rp 1.050.000` / peserta (`Rp 1.050.000 / bulan`)
- Pilihan 2: **Paket 2 Bulan**: Harga resmi `Rp 1.900.000` / peserta (`Rp 950.000 / bulan`, `Hemat Rp 200.000`)
- Pilihan 3: **Paket 3 Bulan**: Harga resmi `Rp 2.600.000` / peserta (`Rp 866.667 / bulan`, `Hemat Rp 550.000`)

### Data Resmi Program Lainnya (Other Programs)
- Deskripsi kategori: `Keempat program khusus di bawah menyesuaikan target dan jadwal peserta. Rincian biaya dikonsultasikan langsung bersama admin.`
- Label harga resmi: `Konsultasi Admin`
- Tombol per kartu: `Konsultasi Program Ini`
1. **Speaking For Job**: `Latihan berbicara khusus untuk kebutuhan kerja, wawancara, dan komunikasi profesional.`
2. **English For Kid**: `Pengenalan dan latihan bahasa Inggris untuk anak dengan pendekatan bertahap sesuai usia.`
3. **Private Class**: `Kelas tatap muka personal yang menyesuaikan target belajar dan jadwal Anda.`
4. **Micro Teaching Class**: `Kelas latihan mengajar bahasa Inggris dengan praktik penyampaian materi dan umpan balik langsung.`

### Panel Ringkasan Kalkulator (Holiday & Monthly)
- Label total biaya: `Total Biaya Paket`
- Label harga per peserta: `Harga per peserta`
- Label setara per periode: `Rata-rata per minggu` (Holiday) / `Rata-rata per bulan` (Monthly)
- Label perbandingan hemat: `Hemat dibanding paket 1 minggu` / `Hemat dibanding paket 1 bulan` (nilai `Rp 0` atau `Rp 50.000` / `Rp 200.000` / `Rp 550.000` per peserta, atau total sesuai jumlah peserta)
- Label fasilitas: `Sudah termasuk` -> `Modul, Kaos, Camp`
- Catatan sumber harga: `Angka sesuai brosur resmi HASHTAG. Konfirmasi jadwal masuk dan kuota kelas lewat WhatsApp +62 857-9024-0414.`
- Tombol CTA utama (1 baris): `Pilih Paket Ini`
- Tombol pendukung (1 baris): `Lihat 9 Materi Inti` (membuka drawer ringkas 9 Materi Inti & rincian paket)

### Panel Ringkasan Saat Tab Program Lainnya Aktif
- Label tarif: `Konsultasi Admin`
- Catatan: `Biaya Speaking For Job, English For Kid, Private Class, dan Micro Teaching Class menyesuaikan kebutuhan dan jadwal. Kirim pilihan program Anda ke form di bawah atau hubungi +62 857-9024-0414.`
- Tombol CTA utama (1 baris): `Konsultasi Paket Ini`

---

## 5. Section Alur Pendaftaran & Informasi Kelas (`#jadwal`)

- Judul Section:
  `Dari pilih paket sampai mulai kelas`
- Empat langkah pendaftaran:
  1. **Pilih paket atau program khusus**
     `Tentukan Holiday Program, Monthly Program, atau salah satu dari 4 Program Lainnya di kalkulator.`
  2. **Isi form atau hubungi WhatsApp resmi**
     `Kirim data diri dan pilihan paket Anda ke Contact Person resmi HASHTAG di +62 857-9024-0414.`
  3. **Konfirmasi jadwal dan penempatan**
     `Tim admin menginformasikan gelombang masuk, jam kelas yang tersedia, dan lokasi cabang.`
  4. **Ambil Modul, Kaos, dan mulai belajar**
     `Datang ke kelas offline HASHTAG, terima modul dan kaos untuk paket Holiday/Monthly, lalu mulai latihan bersama.`

- Catatan jadwal & lokasi jujur:
  - Info jadwal: `Jadwal kelas dan gelombang masuk mengikuti konfirmasi admin di +62 857-9024-0414.`
  - Info lokasi: `Lokasi detail ruang kelas dan camp akan diinformasikan saat konfirmasi pendaftaran. [Alamat cabang HASHTAG menyusul].`
- Judul panel informasi: `Informasi Kelas & Pendaftaran`
- Alt teks foto kelas: `Ruang kelas tatap muka yang tertata rapi dengan pencahayaan alami.`

---

## 6. Section FAQ (`#faq`)

- Judul Section:
  `Pertanyaan yang sering ditanyakan`
- Subjudul:
  `Informasi ringkas mengenai isi paket Holiday dan Monthly, 9 Materi Inti, Program Lainnya, dan kontak resmi admin.`
- Alt teks foto FAQ: `Modul belajar dan catatan peserta di ruang kelas HASHTAG.`

1. **Apa saja yang sudah termasuk di biaya Holiday Program dan Monthly Program?**
   `Biaya Holiday Program (1 dan 2 minggu) maupun Monthly Program (1, 2, dan 3 bulan) sudah mencakup Modul belajar, Kaos HASHTAG, dan fasilitas Camp.`
2. **Materi apa saja yang dipelajari selama program berlangsung?**
   `Anda akan berlatih 9 materi inti HASHTAG: Vocabulary, Memorizing, Speaking, Practicing, Study Club, Grammar For Speaking, Writing, TOEFL, dan Finger Method.`
3. **Seberapa besar selisih hemat jika memilih paket 2 minggu atau 2-3 bulan?**
   `Holiday 2 Minggu (Rp 750.000) lebih hemat Rp 50.000 dibanding dua kali paket 1 Minggu. Monthly 2 Bulan (Rp 1.900.000) hemat Rp 200.000, sedangkan Monthly 3 Bulan (Rp 2.600.000) hemat Rp 550.000 dibanding memperpanjang per bulan.`
4. **Berapa biaya untuk Speaking For Job, English For Kid, Private Class, atau Micro Teaching Class?**
   `Biaya keempat program di kategori Program Lainnya tidak dipukul rata karena menyesuaikan kebutuhan dan jadwal peserta. Anda bisa menanyakan rincian tarif langsung lewat WhatsApp +62 857-9024-0414.`
5. **Bisakah mendaftar untuk rombongan atau lebih dari satu peserta?**
   `Bisa. Gunakan opsi Jumlah Peserta di kalkulator untuk melihat perkalian total biaya, lalu kirimkan jumlah peserta yang ingin didaftarkan melalui form atau WhatsApp admin.`
6. **Di mana alamat cabang HASHTAG dan nomor resmi yang bisa dihubungi?**
   `Anda dapat menghubungi Contact Person resmi HASHTAG lewat telepon atau WhatsApp di +62 857-9024-0414. Untuk alamat detail ruang kelas dan camp saat ini masih diperbarui ([Alamat cabang HASHTAG menyusul]) dan akan dibagikan admin saat konfirmasi.`

---

## 7. Section Form Pendaftaran & Kontak WhatsApp (`#daftar`)

- Judul Section:
  `Daftar program atau konsultasi lewat WhatsApp`
- Paragraf pengantar:
  `Lengkapi data di bawah agar pilihan paket Anda langsung tersusun rapi. Anda dapat membuka chat WhatsApp ke +62 857-9024-0414 atau menyalin ringkasannya.`
- Judul kartu ringkasan pilihan: `Ringkasan Pilihan Anda`
- Badge sinkron: `Tersinkron dari kalkulator`
- Label estimasi: `Estimasi biaya` (atau `Konsultasi Admin` untuk Other Programs)
- Baris alamat: `[Alamat cabang HASHTAG menyusul]`
- Baris kontak resmi: `+62 857-9024-0414` (tautan `https://wa.me/6285790240414`)

### Label & Placeholder Form
- Nama lengkap: `Nama lengkap` / placeholder `Contoh: Raka Pratama`
- Nomor WhatsApp: `Nomor WhatsApp aktif` / placeholder `Contoh: 081234567890`
- Email: `Email aktif (opsional)` / placeholder `Contoh: nama@email.com`
- Tujuan pengajuan: `Tujuan pengajuan`
  - Opsi 1: `Daftar Holiday / Monthly Program`
  - Opsi 2: `Konsultasi Program Lainnya (Job / Kid / Private / Micro Teaching)`
  - Opsi 3: `Tanya Jadwal & Lokasi Cabang`
- Program yang diminati: `Program atau paket pilihan`
- Jumlah peserta: `Jumlah peserta`
- Preferensi waktu (opsional): `Preferensi waktu belajar`
  - Opsi: `Fleksibel (ikuti jadwal dari admin)`, `Pagi`, `Siang / Sore`, `Malam`, `Akhir Pekan`
- Catatan (opsional): `Catatan atau target belajar (opsional)` / placeholder `Misal: ambil Monthly 2 Bulan untuk 2 orang, atau tanya jadwal Speaking For Job`

### Pesan Validasi Form
- Nama kosong: `Nama lengkap wajib diisi.`
- Nama terlalu pendek: `Nama minimal 2 karakter.`
- Nama terlalu panjang: `Nama maksimal 80 karakter.`
- Nomor HP kosong: `Nomor WhatsApp aktif wajib diisi.`
- Nomor HP tidak valid: `Gunakan format nomor HP Indonesia yang valid (contoh: 081234567890).`
- Email tidak valid: `Format email belum valid.`
- Program kosong: `Pilih salah satu program terlebih dahulu.`
- Catatan terlalu panjang: `Catatan maksimal 400 karakter.`
- Gagal simpan lokal: `Gagal menyimpan ringkasan di perangkat ini. Silakan coba ulang.`

### Aksi & Status Submit
- Teks bantu di sebelah tombol submit: `Data juga tersimpan di perangkat ini sebelum Anda lanjut ke WhatsApp.`
- Tombol Submit (1 baris): `Siapkan Pesan WhatsApp`
- Judul sukses: `Ringkasan Pendaftaran Siap ({id})`
- Pesan sukses: `Ringkasan paket Anda sudah tersimpan di peramban ini dan siap dikirim ke Contact Person resmi HASHTAG (+62 857-9024-0414).`
- Label preview pesan: `Pesan siap kirim ke WhatsApp +62 857-9024-0414`
- Tombol buka WhatsApp langsung (1 baris): `Kirim via WhatsApp` (mengarah ke `https://wa.me/6285790240414?text=...`)
- Tombol salin (1 baris): `Salin Ringkasan`
- Status tersalin: `Ringkasan Tersalin`
- Tombol reset (1 baris): `Ubah atau Buat Pengajuan Baru`

### Template Pesan WhatsApp (Bahasa Indonesia)
```text
Halo Admin HASHTAG (+62 857-9024-0414), saya ingin {frasa tujuan}.

Nama: {nama}
No. WhatsApp: {no hp}
Program: {nama paket / program}
Jumlah peserta: {jumlah} orang
Estimasi biaya: {total Rupiah atau Konsultasi Admin}
Preferensi waktu: {preferensi waktu}
Catatan: {catatan}
```

Contoh output:
```text
Halo Admin HASHTAG (+62 857-9024-0414), saya ingin mendaftar Holiday / Monthly Program.

Nama: Raka Pratama
No. WhatsApp: 081234567890
Program: Monthly Program - Paket 2 Bulan (Modul, Kaos, Camp)
Jumlah peserta: 2 orang
Estimasi biaya: Rp 3.800.000
Preferensi waktu: Fleksibel (ikuti jadwal dari admin)
Catatan: Rencana masuk bulan depan
```

---

## 8. Footer

- Deskripsi brand singkat:
  `HASHTAG adalah tempat kursus bahasa Inggris offline dengan Holiday Program, Monthly Program, Program Lainnya, serta fasilitas Modul, Kaos, dan Camp.`
- Heading Kolom 1: `Navigasi`
- Heading Kolom 2: `Cabang & Kontak`
  - `Alamat kelas`: `[Alamat cabang HASHTAG menyusul]`
  - `Contact Person (WA)`: `+62 857-9024-0414` (`https://wa.me/6285790240414`)
  - `Jam operasional`: `Menyesuaikan jadwal kelas (konfirmasi via admin)`
- Copyright:
  `© 2026 HASHTAG. Seluruh rincian paket mengikuti brosur resmi HASHTAG.`

---

## 9. Catatan Self-Audit (`avoid-ai-writing` & `humanizer`)

1. **Pemeriksaan em-dash / en-dash / double-hyphen**:
   Nol kemunculan karakter em-dash (U+2014), nol kemunculan en-dash (U+2013), dan nol kemunculan tanda hubung ganda di seluruh teks UI. Rentang dan pemisah memakai tanda hubung tunggal `-`, koma, titik, atau tanda kurung.
2. **Pemeriksaan klise AI**:
   Nol kata terlarang (`elevate`, `seamless`, `revolusioner`, `di era modern`, `membuka potensi`, `tanpa basa-basi`, `komprehensif`, `holistik`, `ekosistem`, `transformasi`, `bukan sekadar X melainkan Y`) dan nol scroll cue klise (`Scroll down`).
3. **Kesesuaian 100% brosur resmi**:
   - Holiday Program: 1 Minggu `Rp 400.000`, 2 Minggu `Rp 750.000` (include Modul, Kaos, Camp).
   - Monthly Program: 1 Bulan `Rp 1.050.000`, 2 Bulan `Rp 1.900.000`, 3 Bulan `Rp 2.600.000` (include Modul, Kaos, Camp).
   - Other Programs: `Speaking For Job`, `English For Kid`, `Private Class`, `Micro Teaching Class` dengan tarif `Konsultasi Admin` (tanpa angka karangan).
   - 9 Materi Inti: `Vocabulary`, `Memorizing`, `Speaking`, `Practicing`, `Study Club`, `Grammar For Speaking`, `Writing`, `TOEFL`, `Finger Method`.
   - Contact Person resmi `+62 857-9024-0414` dan alamat tetap memakai `[Alamat cabang HASHTAG menyusul]`.
