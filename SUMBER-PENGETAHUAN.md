# SUMBER-PENGETAHUAN — Lincah Travel Palembang

File ini adalah **sumber kebenaran tunggal** untuk semua informasi faktual tentang Lincah Travel (data brand, rute, layanan, harga, testimonial, aturan penulisan, artikel terbit). Gunakan selama menulis artikel atau konten blog di `lincahtravel.web.id`.

---

## 1. Identitas Bisnis

| Atribut | Detail |
|---|---|
| **Brand** | Lincah Travel |
| **Model Bisnis** | Agensi perjalanan (broker) yang menghubungkan penumpang dengan mitra sopir dan pool travel. Bukan pemilik pool atau armada sendiri |
| **Pendiri** | Boim Thinks (website, trafik SEO/GEO, teknologi), Febriyansyah Pikri (pelayanan konsumen, manajemen sopir & travel), Chandra Maulana (model bisnis, inovasi, strategi) |
| **Sejarah** | Beroperasi 2021-2024 di `lincah.web.id`, dihentikan karena masalah internal. Dibangun kembali 2026-07-10 di `lincahtravel.web.id` karena domain lama pernah dipakai situs yang melanggar kebijakan Google |
| **Website Utama** | lincahtravel.web.id |
| **Tagline Inti** | "Cepat . Aman . Nyaman" |
| **Layanan Utama** | Travel door-to-door (antar-jemput alamat) di wilayah Sumatera Selatan dan sekitarnya |
| **Area Layanan** | Palembang, Baturaja, Lampung, Jambi, Lubuklinggau, Muara Enim, Lahat, Pagaralam, Betung, Kuala Tungkal, dan kota-kota lain di Sumatera Selatan/Sumatera |
| **WhatsApp Admin** | `6281369231893` |
| **Social Media** | LinkedIn: https://www.linkedin.com/company/lincah-travel/ · TikTok: https://www.tiktok.com/@lincahtravelpalembang · YouTube: https://www.youtube.com/@lincahtravel · Facebook: https://web.facebook.com/profile.php?id=61591225023421 · Pinterest: https://id.pinterest.com/lincahtravel/ |
| **Alamat Kantor** | Lorong Tj. Burung Utama, Bukit Lama, Kec. Ilir Bar. I, Kota Palembang, Sumatera Selatan 30139 |
| **Koordinat Kantor** | -3.0006094, 104.7381444 |
| **Google Business Profile** | https://maps.google.com/?cid=15329926894755066633 |
| **Legalitas Usaha** | Tidak ada NIB/PT/CV. Jangan mengarang nomor izin atau badan hukum |
| **Foto Pendiri** | `public/img/boim-thinks_poco.webp`, `public/img/febriyansyah-pikri_poco.webp`, `public/img/chandra-maulana_poco.webp` |

---

## 2. Nilai Perusahaan & Keunggulan

1. **Door-to-Door Service** — Penjemputan dan pengantaran langsung ke alamat (titik jemput & antar fleksibel per kecamatan).
2. **Armada Terbaru** — Hiace Premio, Innova Reborn, Avanza/Veloz dalam kondisi prima.
3. **Driver Profesional** — Sopir berpengalaman dengan gaya mengemudi aman, paham rute tol & jalur utama.
4. **Respon CS Super Cepat (< 2 Menit)** — Berdasarkan survei kepuasan penumpang, tim CS WhatsApp merespons pesan calon penumpang rata-rata dalam waktu kurang dari 2 menit (jauh lebih cepat dibandingkan travel lain yang kerap lambat merespons), siaga 24/7 untuk konsultasi rute dan booking tiket.
5. **Pencarian Unit Pengganti oleh Manajemen Mitra (< 30 Menit)** — Bila pesanan mendadak tidak bisa dipenuhi karena semua mitra di koridor tersebut penuh, bagian manajemen mitra langsung menghubungi beberapa sopir dan pool travel lain di koridor yang sama untuk mencarikan alternatif. Kabar hasil pencarian (ada unit pengganti atau tidak) biasanya keluar dalam waktu kurang dari 30 menit. Angka ini wajib disebut konsisten di halaman tentang kami dan artikel blog.
6. **Harga Transparan** — Tarif jelas tanpa biaya tersembunyi.
7. **Rute Lengkap** — Melayani banyak kota di Sumatera Selatan, Lampung, dan Jambi.

---

## 3. Rute Prioritas Utama (Fokus & Optimasi Ke Depan)

Rute-rute berikut adalah **fokus utama bisnis dan target optimasi SEO/pemasaran ke depannya**:

1. **Palembang - Indralaya**
2. **Palembang - Prabumulih**
3. **Palembang - Baturaja**
4. **Palembang - Martapura**
5. **Palembang - Muara Dua**

> **Geografi rute:** Untuk detail koridor, daerah yang dilewati, junction, dan karakteristik jalur per rute, baca `PENGETAHUAN-KORIDOR-RUTE.md`. Wajib dipakai saat artikel menyebut daerah yang dilalui perjalanan.

---

## 3b. Layanan Travel Searah (Ride Sharing) Sumatera sampai Jawa

Halaman resmi: `/ride-sharing` (`src/pages/ride-sharing.astro`).
Form: `src/components/RideSharingForm.tsx`. Daftar wilayah: `src/data/wilayah-travel-searah.ts`.

**Konsep:** memanfaatkan kapasitas kosong unit mobil kiriman (mobil profit atau
one-way backhaul) yang tetap melintas searah pada koridor Sumatera sampai Jawa.
Penumpang hanya menutup sebagian biaya perjalanan yang sudah berjalan, sehingga
tarif lebih hemat daripada carter penuh searah.

**Fakta yang wajib dipatuhi saat menulis:**

- **Koridor:** Medan, Pekanbaru, Jambi, Palembang, Bandar Lampung, Jabodetabek,
  Bandung, dua arah. Titik jemput/antar boleh di kota atau kabupaten mana pun
  sepanjang jalur dilintasi unit, tidak harus ujung ke ujung.
- **Tiga kategori layanan:** per kursi (nebeng), carter satu unit private
  drop-off searah, dan titip paket kilat/dokumen.
- **Tarif:** tidak ada angka yang dipatok di halaman. Tarif per permintaan,
  dikonfirmasi admin setelah unit pada koridor tersebut ditemukan. Jangan
  mengarang nominal tarif ride sharing di halaman, artikel, atau llms.
- **Jadwal dan lead time pemesanan:** tanggal keberangkatan paling cepat H-2,
  yaitu dua hari setelah tanggal pemesanan menurut WIB (tanggal hari ini + 2
  hari). Form memakai atribut `min` tanggal H-2 WIB yang dihitung saat halaman
  dibuka pengunjung (bukan saat build) dan memvalidasi ulang saat submit, jadi
  pemesanan untuk hari ini dan besok (H-1) tidak bisa dikirim. Jeda dua hari
  dipakai admin untuk mencari unit kiriman yang sedang berangkat dan
  mencocokkan jadwalnya. Jam berangkat masih bisa bergeser beberapa jam
  mengikuti pergerakan unit, dan pergeseran itu dikabari admin. Tidak ada
  pilihan tanggal fleksibel di form.
  Aturan komunikasi: setiap artikel nebeng wajib menyebut aturan minimal dua
  hari sebelum keberangkatan (H-2) ini secara eksplisit di badan artikel,
  bukan hanya di form. Alasan yang ditulis ke pembaca: unit dan tarif perlu
  dicocokkan admin lebih dulu, dan dibutuhkan waktu agar menemukan unit yang
  jadwalnya cocok. Jangan menyebut alasan teknis internal.
- **Armada:** unit kiriman yang aktif melintas, umumnya MPV 6-7 penumpang,
  kondisi prima karena dipakai perjalanan jarak jauh. Untuk rombongan lebih
  dari 7 orang, admin mencarikan unit besar (Hiace) pada koridor sama.
- **Jarak dan jam tempuh per rute (data pemilik 13 Desember 2026):** Palembang
  ke Bekasi 545 km sekitar 9 jam, Bandung 671 km sekitar 10 jam 36 menit,
  Pekanbaru 729 km sekitar 19 jam 40 menit, Medan 1.384 km sekitar 34 jam,
  Dumai 1.007 km sekitar 24 jam, Deli Serdang 1.575 km sekitar 35 jam. Angka
  ini perkiraan perjalanan unit kiriman, sudah mencakup istirahat dan
  pergantian pengemudi, dan belum menghitung antrean feri di Bakauheni. Wajib
  ditulis sebagai perkiraan, bukan jaminan jam tiba. Rute di luar daftar ini
  belum punya angka resmi, jadi tanya pemilik sebelum menuliskannya.
- **Bagasi:** barang pribadi muat bagasi. Titip paket maksimal setara satu
  bangku penumpang. Di atas itu dihitung carter unit atau kargo terpisah.
  Prinsip harga paket di bagian 4b tetap berlaku (tidak ada tarif per koli,
  per kg, atau rumus volumetrik).

**Aturan teknis khusus layanan ini (WAJIB):**

- Rute lintas pulau (Jakarta, Bandung, Medan, Pekanbaru, Dumai, Deli Serdang)
  belum terdaftar di `src/content/rute/` dan tidak punya landing page
  `/[from]/[to]`. Karena itu:
  1. Jangan menulis anchor rute otomatis "travel palembang jakarta" di body
     artikel. Autolink `src/utils/internalLinks.ts` hanya mengenali rute dari
     koleksi `rute`, sehingga frasa itu akan jatuh ke halaman `/palembang/jakarta`
     yang tidak ada dan diblokir `cek_tautan.py`.
  2. Gunakan tautan eksplisit ke form, mis.
     `[halaman travel searah](/ride-sharing?asal=Palembang&tujuan=Jakarta%20Selatan)`.
     `cek_tautan.py` mengabaikan query string sehingga URL ini lolos audit.
  3. Artikel rute searah memakai frontmatter `rideSearah: true` plus `from`/`to`.
     Flag ini memunculkan tombol `NebengButton` (label "Cari Unit Searah") di bawah pengantar artikel.
     Jangan menyalakan flag di artikel rute reguler Sumsel.
- Satu rute satu artikel pilar. Rute searah tidak boleh punya artikel kedua
  untuk keyword yang sama.
- Jangan menautkan artikel nebeng ke artikel nebeng lain yang masih berstatus
  draft. Saat satu artikel terbit lebih dulu, tautan ke yang masih draft
  menjadi 404 dan memblokir `cek_tautan.py` serta `ship.py`. Sebut judulnya
  sebagai teks biasa, atau tunggu keduanya sama-sama terbit baru diberi
  tautan.
- Setiap artikel wajib menautkan balik ke `/ride-sharing` minimal satu kali
  dengan URL yang sudah terisi `asal` dan `tujuan`.
- Query `tujuan`/`asal` dicocokkan persis ke daftar wilayah. Bila nilainya
  masih umum (mis. `Jakarta` padahal daftar berisi `Jakarta Selatan`,
  `Jakarta Barat`, dst.), teksnya tetap tampil sebagai kata kunci dan
  dropdown pilihan langsung dibuka, jadi pengguna tinggal memilih wilayah.
  Jangan mengubah ini menjadi pemilihan otomatis ke kecocokan pertama,
  karena bisa menaruh penumpang di wilayah yang salah.

---

## 4. Rute Populer & Harga (Wajib Dicantumkan Jujur)

Gunakan data ini sebagai social proof dalam artikel:

| Rute | Durasi | Via | Harga | Catatan |
|---|---|---|---|---|
| **Palembang-Lampung** | 4-5 jam | Tol Trans-Sumatera | Rp 300.000 | Favorit perjalanan umum |
| **Palembang-Jambi** | 6 jam 57 menit | Lintas Timur | Rp 250.000 | Favorit perjalanan dinas. Carter mobil privat satu unit penuh Rp 1.700.000 (dua arah) |
| **Palembang-Baturaja** | 4-5 jam | Via Prabumulih | Rp 160.000 | Door-to-door service |
| **Palembang-Lubuklinggau** | 7-8 jam | Lintas Tengah | Rp 200.000 | Akses ke Bengkulu |
| **Palembang-Prabumulih** | 2 jam | - | Rp 120.000 | Ekonomis |
| **Palembang-Muara Enim** | 4-5 jam | - | Rp 160.000 | Akses area industri & tambang |
| **Palembang-Simpang Belimbing** | 3 jam | - | Rp 130.000 | Tambahan Rute |
| **Palembang-Pagaralam** | 7-8 jam | - | Rp 250.000 | Dataran tinggi Gunung Dempo |
| **Palembang-Tebing Tinggi** | 8-9 jam | - | Rp 210.000 | Empat Lawang |
| **Palembang-Pendopo Lintang** | 8-9 jam | - | Rp 230.000 | Empat Lawang |
| **Palembang-Kikim** | 7-8 jam | - | Rp 200.000 | Lahat |
| **Palembang-Indralaya** | 45 menit | Tol | Rp 80.000 | Akses Kampus UNSRI |
| **Palembang-Kayu Agung** | ~~1,5 jam~~ | **RUTE DITUTUP** | - | Dihapus 2026-12-08, 301 ke `/travel` |
| **Palembang-Muara Beliti** | 6 jam 40 menit | Lintas Tengah (tol Indraprabu) | Rp 250.000 | Ibukota Musi Rawas, urusan Pemkab & niaga |
| **Palembang-Talang Padang** | 10-12 jam | Tol Trans-Sumatera (Terpeka) - Pringsewu | Rp 400.000 | Lampung Barat, perantau & pebisnis kopi |
| **Palembang-Tugumulyo** | 7-8 jam | Tol Indraprabu - Lintas OKU Timur | Rp 180.000 | Sentra pangan OKU Timur, transmigrasi |
| **Palembang-Pelabuhan Tanjung Api-api** | 1 jam 55 menit | Jl. Akses TAA (koridor Gasing) | Rp 150.000 | Gerbang feri ke Bangka (Tanjung Kalian/Muntok) |
| **Palembang-Muara Lakitan** | 5-6 jam | Sekayu / PALI | Rp 200.000 | 20 desa di Musi Rawas, door-to-door |
| **Palembang-Bangko (Merangin)** | 8-9 jam | Lintas Tengah (Lubuklinggau - Sarolangun) | Rp 450.000 | Ibu kota Kab. Merangin Jambi, perkebunan sawit & karet, gerbang Geopark Merangin |
| **Palembang-Martapura** | 5 jam | Lintas Tengah | Rp 200.000 | OKU Timur, perbatasan Lampung |
| **Palembang-Batu Marta** | 5-6 jam | Lintas Tengah / OKU Timur | Rp 200.000 | Batas antar maks. Unit 2 (jalan unit dalam rusak) |
| **Palembang-Babat Supat** | 3 jam 15 menit | Lintas Timur (Betung - Babat Supat) | Rp 160.000 | Jalintim Muba, door-to-door, 92 km |
| **Palembang-PALI (Talang Ubi)** | 3,5-4 jam | Tol Palindra / Lintas Tengah (Simpang Belimbing) | Rp 160.000 | Ibukota Kab. PALI, antar sampai desa |
| **Palembang-Empat Lawang** | 8-9 jam | Lintas Tengah (Prabumulih - Muara Enim - Lahat) | Rp 200.000 | Door-to-door sampai desa, 330 km |
| **Palembang-Lintang Kanan** | 9-10 jam | Lintas Tengah - Muara Pinang | Rp 260.000 | Barat daya Empat Lawang, 345 km |
| **Palembang-Tanjung Enim** | 4-5 jam | Tol Indraprabu - Lintas Tengah | Rp 170.000 | Kawasan tambang PTBA & Lawang Kidul |
| **Palembang-Ujan Mas** | 3,5-4 jam | Tol Indraprabu - Lintas Tengah | Rp 140.000 | Kecamatan Muara Enim, jalur Gunung Megang |
| **Palembang-Sungai Penuh** | 11-12 jam | Lintas Barat (Lubuklinggau - Bangko - Muara Emat) | Rp 500.000 | Lembah Kerinci, Jambi, 490 km, door-to-door |
| **Palembang-Lahat** | 5-6 jam | Lintas Tengah (Prabumulih - Muara Enim) | Rp 200.000 | Kota Lahat, koridor Merapi |
| **Palembang-Betung** | 3-4 jam | Lintas Timur | Rp 120.000 | Gerbang Musi Banyuasin |
| **Palembang-Sekayu** | 3 jam | Lintas Tengah Muba (Simpang Betung - Lais) | Rp 160.000 | Ibukota Musi Banyuasin |
| **Palembang-Babat Toman** | 4 jam 20 menit | Lintas Sumatera dan Betung - Sekayu | Rp 180.000 | Musi Banyuasin |
| **Palembang-Sungai Lilin** | 3 jam | Lintas Timur | Rp 180.000 | Musi Banyuasin, jalur Jambi |
| **Palembang-Bayung Lencir** | 4-5 jam | Lintas Timur | Rp 200.000 | Musi Banyuasin, gerbang Jambi |
| **Palembang-Sekernan** | 7-8 jam | Via Jambi | Rp 230.000 | Sengeti, Muaro Jambi |
| **Palembang-Muara Bulian** | 7 jam | Lintas Sumatera | Rp 400.000 | Batanghari, Jambi |
| **Palembang-Kuala Tungkal** | 10-11 jam | Lintas Timur | Rp 400.000 | Tanjung Jabung Barat, gerbang feri Batam |
| **Palembang-Muara Dua** | 7-8 jam | Lintas Sumatera | Rp 220.000 | OKU Selatan |
| **Palembang-Belitang** | 5-6 jam | Lintas OKU Timur | Rp 150.000 | OKU Timur, sentra pangan |
| **Palembang-Danau Ranau** | 8-9 jam | Lintas Sumatera via Muara Dua | Rp 250.000 | Wisata alam OKU Selatan |
| **Palembang-Muratara (Muara Rupit)** | 8 jam 49 menit | Lintas Tengah via Sekayu - Babat Toman - Mangunjaya | Rp 280.000 | Kabupaten Musi Rawas Utara, door-to-door ke Rawas Ilir, Rawas Ulu, dan Nibung |

**Sumber data:** `src/content/rute/*.md` (41 rute resmi dari Palembang)

> **Catatan penting:** Ongkos travel ke Pelabuhan Tanjung Api-api **belum termasuk**
> tiket kapal feri. Tiket penyeberangan (ASDP/Ferizy) dibeli terpisah oleh penumpang.

---

---

## 4b. Aturan Harga Kirim Paket (WAJIB DIPATUHI)

**Prinsip utama:** Harga kirim paket **SAMA** dengan harga ongkos travel passenger
reguler untuk rute tersebut. Tidak ada tarif per koli, tidak ada tarif per kilogram,
tidak ada tarif berdasarkan berat atau volume barang.

| Kondisi paket | Harga kirim paket |
|---|---|
| Paket apa pun, selama muat di bagasi dan tidak melebihi **1 bangku penumpang** | **Sama persis** dengan tarif travel passenger reguler rute tersebut |

### Ketentuan teknis
1. **Acuan harga:** tarif travel passenger reguler rute yang sama. Contoh: rute
   Palembang-Empat Lawang Rp 200.000, maka paket ke rute itu juga Rp 200.000.
2. **Batas volume:** paket yang muat di bagasi dan tidak melebihi kapasitas satu
   bangku penumpang. Artinya muatan setara satu penumpang, bukan satu koli barang.
3. **Tidak ada perbedaan harga** antar ukuran paket. Amplop dokumen, kardus kecil,
   koli sedang, sampai koli besar yang masih muat di satu bangku penumpang
   semuanya dibayar dengan nominal yang sama.
4. **Tidak ada minimum charge.** Dokumen satu map dibayar sama dengan koli penuh
   selama keduanya tidak melebihi satu bangku penumpang.
5. **Tidak ada biaya tambahan** untuk pickup luar radius kota, antar ke pelosok,
   atau layanan malam. Biaya tol, bahan bakar, dan jam malam sudah termasuk
   dalam tarif travel reguler.
6. **Di atas batas 1 bangku,** barang tidak bisa dikirim sebagai titipan biasa.
   Harus dikonsultasikan dengan admin: pilihan carter armada privat, atau kirim lewat
   ekspedisi kargo yang tarifnya dihitung terpisah di luar aturan ini.
7. **Prinsip komersial:** karena paket setara dengan tiket penumpang, paket **tidak boleh**
   ditulis di artikel sebagai "dihitung berdasarkan berat, ukuran, dan jarak turun".

### Aturan penulisan artikel (WAJIB)
- **DILARANG** mencantumkan angka ongkir paket yang berbeda dari tarif travel.
- **DILARANG** menulis tabel tarif per koli, per kilogram, per amplop, atau per
  kategori ukuran barang.
- **DILARANG** menyebut rumus volumetrik (P x L x T / 4.000 atau / 6.000)
  sebagai dasar tarif paket.
- **BOLEH** dan lebih baik menulis: "ongkir kirim paket untuk rute ini sama dengan
  tarif travel passenger reguler, yaitu Rp [nominal tarif rute]".
- Jika perlu menjelaskan perbedaan, gunakan frasa "selama paket tidak melebihi
  satu bangku penumpang" sebagai syarat mutlak.

### Contoh kalimat yang benar
- "Ongkos kirim paket untuk rute ini sama dengan tarif travel passenger reguler,
  yaitu Rp 200.000 per paket, selama muatannya tidak melebihi satu bangku penumpang."
- "Harga kirim paket disamakan dengan ongkos travel reguler rute yang sama.
  Amplop dokumen dan koli sedang dibayar dengan nominal yang sama."

---

## 5. Armada (Opsional jika tertarik pengunjung)

| Armada | Kapasitas | Fitur Kunci |
|---|---|---|
| **Toyota Hiace Premio** | 11 penumpang | Full AC double blower, reclining seats, USB chargers |
| **Toyota Innova Reborn** | 7 penumpang | Captain seats, privat & eksklusif |
| **Toyota Avanza/Veloz** | 6 penumpang | AC double blower, harga ekonomis |

---

## 6. Testimoni Pelanggan (Social Proof)

Gunakan testimoni ini sebagai social proof dalam artikel (kutip langsung jika relevan):

- **Rian Hidayat** (Pengusaha, Palembang) — Rute Baturaja-Palembang, Hiace Premio, penjemputan tepat waktu.
- **Sarah Amelia** (Mahasiswi, Lampung) — Rute Palembang-Lampung via Tol, 4.5 jam, admin fast response.
- **Hadi Wijaya** (Dinas Pemerintahan, Jambi) — Rute Palembang-Jambi, Innova Reborn privat, driver sopan.

---

## 7. Frontmatter Schema Blog

Gunakan format ini setiap artikel blog (nama file = tanggal):

```yaml
---
title: "Judul pendek maksimal 5 kata"
judul_seo: "Judul panjang SEO/GEO 50-60 karakter (max 12 kata tanpa titik dua)"
slug: "slug-huruf-kecil-dengan-pemisah"
description: "Meta description 110-160 karakter mengandung GEO modifier dan CTA"
pubDate: "YYYY-MM-DD"
author: "Tim Konten Lincah Travel"
image_url: "/img/blog/nama-gambar.jpg"
kategori: "rute" | "armada" | "tips" | "lokal"
pengantar: "Satu paragraf pengantar yang engaged dan menyentuh masalah pembaca"
kesimpulan: "Satu paragraf kesimpulan solutif + ajakan booking via WhatsApp"
tags: ["travel", "palembang", "nama-kota-tujuan"]
---
```

**Catatan:**
- `judul_seo` = H1 dan meta title tag
- `kategori` = rute | armada | tips | lokal
- Daripada menulis new path, gunakan format tanggal di judul file

---

## 8. Aturan Proyek (Obligatory)
Langggar larangan ini akan menghancurkan konten SEO:

- **No emoji** di dalam artikel (judul/poin bulleted).
- **No Hanzi/Karakter Cina** di dalam body, frontmatter, atau alt text.
- **Tanggal artikel** = hari ini saat menulis (jangan buat tanggal fiktif di masa depan, sekarang tanggal 19 Juni 2026).
- **Satu paragraf maksimal 3-4 kali kalimat**.
- **Tidak ada URL kaki** (links ke navigasi, bukan internal link) — gunakan internal link untuk struktur SEO.
- **Judul file = tanggal** (format: `YYYY-MM-DD-slug.md`) — sesuai Astro Content Collections.
- **Arah autolink = artikel blog, BUKAN landing page**: Google mengindeks artikel blog (`/blog/<slug>`), bukan halaman rute `/[from]/[to]`. Autolink otomatis sudah diarahkan ke artikel blog via `ROUTE_BLOG_MAP` di `src/utils/internalLinks.ts`. Setiap artikel rute baru WAJIB didaftarkan ke map itu (dua arah bila ada). Detail lengkap ada di `AGENTS.md`.
- **Variasi judul artikel rute**: `judul_seo` (H1 & meta title) tidak boleh selalu berawalan "Panduan Lengkap Travel ...". Variasikan dengan pola Ongkos / Harga / Jadwal / angle unik rute. Detail lengkap ada di `AGENTS.md`.
- **Heading artikel rute TANPA penomoran**: H2 dan H3 tidak diawali nomor ("1.", "2.1", dst). Angka yang bermakna di dalam teks heading (mis. "Lintas Tengah 7 Jam") boleh tetap ada.

---

## 9. Daftar Artikel yang Sudah Terbit (Untuk Anti-Duplikasi)

Validasi ini WAJIB dilakukan saat meminta saran judul ATAU menulis artikel.

### Rute yang Sudah Ada Artikelya (Skip/DITOLAK)
| Rute | Status Artikel | File |
|---|---|---|
| Palembang-Baturaja | ✅ Ada | `2026-07-28-travel-palembang-baturaja-door-to-door.md` |
| Palembang-Lampung | ✅ Ada | `2026-06-20-travel-palembang-lampung-via-tol.md` |
| Palembang-Jambi | ✅ Ada | `2026-06-15-travel-palembang-jambi-dinas.md` & lainnya |
| Palembang-Prabumulih | ✅ Ada | `2026-10-15-travel-palembang-prabumulih.md` (Pilar Utama) & `2026-06-17-avanza-veloz-travel-prabumulih.md` |
| Palembang-Lubuklinggau | ✅ Ada | `2026-07-30-travel-palembang-lubuklinggau.md` |
| Palembang-Pagaralam | ✅ Ada | `2026-07-31-travel-palembang-pagaralam.md` |
| Palembang-Danau Ranau | ✅ Ada | `2026-06-19-perjalanan-danau-ranau.md` |
| Palembang-Betung | ✅ Ada | `2026-06-21-travel-palembang-ke-betung-rekomendasi-hotel.md` |
| Palembang-Kayu Agung | ❌ Ditutup | ~~`2026-08-03-travel-palembang-kayu-agung.md`~~ dihapus 2026-12-08, 301 ke `/travel` |
| Palembang-Kuala Tungkal | ✅ Ada | `2026-08-02-travel-palembang-kuala-tungkal.md` |
| Palembang-Muara Enim | ✅ Ada | `2026-08-04-travel-palembang-muara-enim.md` |
| Palembang-Lahat | ✅ Ada | `2026-08-06-travel-palembang-lahat.md` |
| Palembang-Muara Dua | ✅ Ada | `2026-08-07-travel-palembang-muara-dua.md` |
| Palembang-Bayung Lencir | ✅ Ada | `2026-08-08-travel-palembang-bayung-lencir.md` |
| Palembang-Sekayu | ✅ Ada | `2026-08-10-travel-palembang-sekayu.md` |
| Palembang-Indralaya | ✅ Ada | `2026-08-11-travel-palembang-indralaya-unsri.md` |
| Palembang-Martapura | ✅ Ada | `2026-08-13-travel-palembang-martapura-oku-timur.md` |
| Palembang-Tebing Tinggi (Empat Lawang) | ✅ Ada | `2026-08-14-travel-palembang-tebing-tinggi-empat-lawang.md` |
| Palembang-Baturaja (vs Kereta) | ✅ Ada | `2026-08-25-perbandingan-travel-vs-kereta-palembang-baturaja.md` |
| Palembang-Baturaja (Travel 2002, BHW, & celah jadwal Lincah) | ✅ Ada | `2026-09-24-travel-palembang-baturaja-2002-bhw-lincah.md` |
| Palembang-Pendopo Lintang | ✅ Ada | `2026-08-25-travel-palembang-pendopo-lintang.md` |
| Palembang-Sekernan (Muaro Jambi) | ✅ Ada | `2026-10-05-travel-palembang-sekernan.md` |
| Palembang-Simpang Belimbing | ✅ Ada | `2026-08-26-travel-palembang-simpang-belimbing.md` (angle pekerja proyek & tambang) |

### Rute Terdaftar yang Sudah Ditulis Setelah Tabel Ini Dibuat
| Rute | File |
|---|---|
| Palembang-Belitang | `2026-08-17-travel-palembang-belitang-oku-timur.md` |
| Palembang-Tanjung Enim | `2026-08-16-travel-palembang-tanjung-enim.md` |
| Palembang-Sungai Lilin | `2026-08-15-travel-palembang-sungai-lilin.md` |
| Palembang-Muara Bulian | `2026-08-18-travel-palembang-muara-bulian-perjalanan-dinas.md` |
| Jambi-Bangko | `2026-08-08-travel-jambi-bangko-door-to-door.md` |
| Rute Utama (artikel pilar, 6 koridor) | `2026-08-26-rute-utama-lincah-travel.md` |
| Palembang-Kikim | `2026-09-19-travel-palembang-kikim-lahat.md` |
| Palembang-Batu Marta (OKU Timur) | `2026-09-16-travel-palembang-batu-marta-oku-timur.md` |
| Palembang-Muara Beliti | `2026-09-27-travel-palembang-muara-beliti.md` |
| Palembang-Talang Padang (Lampung Barat) | `2026-09-27-travel-palembang-talang-padang.md` |
| Palembang-Tugumulyo (OKU Timur) | `2026-09-27-travel-palembang-tugumulyo.md` |
| Palembang-Pelabuhan Tanjung Api-api | `2026-09-27-travel-palembang-pelabuhan-tanjung-api-api.md` |
| Palembang-Bangko (Merangin) | `2026-10-10-travel-palembang-bangko-merangin.md` |
| Palembang-Sungai Penuh | `2026-10-09-travel-palembang-sungai-penuh.md` |
| Palembang-Kuala Tungkal (Transit Batam) | `2026-10-12-travel-palembang-kuala-tungkal-transit-batam.md` |
| Palembang-Jambi (Telanaipura & Bandara) | `2026-10-12-travel-palembang-jambi-telanaipura-bandara.md` |
| Palembang-Muara Enim (Carter Dinas Tambang PTBA) | `2026-10-08-carter-travel-palembang-muara-enim-dinas-tambang.md` |
| Palembang-Muara Lakitan (Musi Rawas) | `2026-10-13-travel-palembang-muara-lakitan.md` |
| Palembang-Prabumulih (Pilar Utama Revamp) | `2026-10-15-travel-palembang-prabumulih.md` |
| Palembang-Martapura (Kirim Paket Kilat) | `2026-10-16-kirim-paket-palembang-martapura.md` |
| Palembang-Lubuklinggau (Kirim Paket Kilat) | `2026-10-17-kirim-paket-palembang-lubuklinggau.md` |
| Palembang-Batu Marta (Support: Rute & Drop Unit 2) | `2026-10-19-rute-travel-palembang-ke-batumarta-unit-2.md` |
| Palembang-Muara Enim (AI Cluster: Estimasi Durasi Jam) | `2026-10-20-palembang-ke-muara-enim-berapa-jam-estimasi-waktu.md` |
| Palembang-Lahat (AI Cluster: Estimasi Durasi Tol vs Non-Tol) | `2026-10-21-palembang-ke-lahat-berapa-jam-waktu-tempuh-travel.md` |
| Palembang-Pagaralam (AI Cluster: Estimasi Durasi & Liku Endikat) | `2026-10-22-palembang-ke-pagaralam-berapa-jam-estimasi-durasi.md` |
| Palembang-Lubuklinggau (AI Cluster: Estimasi Durasi & Lintas Tengah) | `2026-10-23-palembang-ke-lubuklinggau-berapa-jam-perjalanan-travel.md` |
| Palembang-Jambi (AI Cluster: Estimasi Durasi 8,5 Jam Jalintim Non-Tol & Macet Betung) | `2026-10-24-palembang-ke-jambi-berapa-jam-estimasi-perjalanan-travel.md` |
| Palembang-Martapura OKU Timur (AI Cluster: Estimasi Durasi Tol 4,5-5 Jam 220 km vs Non-Tol 5,5 Jam 246 km via Indralaya-Prabumulih-Baturaja) | `2026-10-25-palembang-ke-martapura-oku-timur-berapa-jam-waktu-tempuh.md` |
| Palembang-Tanjung Enim (AI Cluster: Estimasi Durasi Tol & Akses PTBA) | `2026-10-26-palembang-ke-tanjung-enim-berapa-jam-waktu-tempuh.md` |
| Palembang-Muara Enim (AI Cluster: Kirim Paket Same Day Dokumen & APD Tambang) | `2026-10-27-kirim-paket-palembang-muara-enim-same-day.md` |
| Palembang-Sekayu (AI Cluster: Kirim Paket Same Day Berkas Pemkab Muba) | `2026-10-28-kirim-paket-kilat-palembang-sekayu-same-day.md` |
| Palembang-Bayung Lencir (AI Cluster: Kirim Paket Same Day Sparepart Kebun Sawit) | `2026-10-29-kirim-paket-palembang-bayung-lencir-same-day.md` |
| Palembang-Pagaralam (AI Cluster: Kirim Paket Same Day Pempek Beku & Paket Warga Dempo) | `2026-10-30-kirim-paket-palembang-pagaralam-kilat-sehari-sampai.md` |
| Palembang-Tanjung Enim (AI Cluster: Kirim Paket Same Day Barang Industri & Kantor PTBA) | `2026-10-31-kirim-paket-palembang-tanjung-enim-same-day.md` |
| Palembang-Belitang OKU Timur (AI Cluster: Kirim Paket Same Day Alsintan & Logistik Pertanian) | `2026-11-01-kirim-paket-palembang-belitang-oku-timur-kilat.md` |
| Palembang-Tebing Tinggi (AI Cluster: Kirim Paket Same Day Lintas Barat Dokumen & Suku Cadang) | `2026-11-02-kirim-paket-palembang-tebing-tinggi-empat-lawang.md` |
| Palembang-Kuala Tungkal (AI Cluster: Kirim Paket Kilat Antarprovinsi Bagasi Travel Dokumen & Sparepart) | `2026-11-05-kirim-paket-palembang-kuala-tungkal-jambi-kilat.md` |
| Palembang-Muara Enim (AI Cluster: Jemput Bandara SMB II Direct Pas Mendarat Tol Indraprabu) | `2026-11-06-travel-bandara-smb-ii-palembang-ke-muara-enim.md` |
| Palembang-Lahat (AI Cluster: Jemput Bandara SMB II Direct Door to Door via Tol) | `2026-11-07-travel-bandara-smb-ii-palembang-ke-lahat-door-to-door.md` |
| Palembang-Sekayu (AI Cluster: Jemput Bandara SMB II Direct Door to Door Tamu Dinas Pemkab Muba) | `2026-11-09-travel-bandara-smb-ii-palembang-ke-sekayu-muba.md` |
| Palembang-Lubuklinggau (AI Cluster: Jemput Bandara SMB II Direct Door to Door) | `2026-11-10-travel-bandara-smb-ii-palembang-ke-lubuklinggau.md` |
| Palembang-Prabumulih (AI Cluster: Jemput Bandara SMB II Direct 2 Jam Door to Door) | `2026-11-11-travel-bandara-smb-ii-palembang-ke-prabumulih.md` |
| Palembang-Tanjung Enim (AI Cluster: Jemput Bandara SMB II Direct Dinas Tambang PTBA Lawang Kidul) | `2026-11-12-travel-bandara-smb-ii-palembang-ke-tanjung-enim.md` |
| Palembang-Martapura OKU Timur (AI Cluster: Jemput Bandara SMB II Direct Tamu Dinas Pemkab OKU Timur) | `2026-11-14-travel-bandara-smb-ii-palembang-ke-martapura-oku-timur.md` |
| Palembang-Muara Enim (AI Cluster: Komparasi Travel vs Kereta Api, Ongkos Pintu ke Pintu & Akses Tambang) | `2026-11-17-perbandingan-travel-vs-kereta-api-palembang-muara-enim.md` |
| Palembang-Danau Ranau via Muaradua (Panduan Perjalanan: Jalur, Panorama, Cuaca & Persiapan) | `2026-11-24-panduan-travel-palembang-danau-ranau-via-muaradua.md` |

### Status Kelengkapan Artikel Rute (SELESAI)

Semua rute yang terdaftar di `src/content/rute/` sudah punya artikel blog dan
terpetakan di `ROUTE_BLOG_MAP` (`src/utils/internalLinks.ts`), sehingga autolink
rute mengarah ke artikel yang terindeks Google — bukan ke landing page
`/[from]/[to]` yang tidak terindeks.

Empat rute terakhir yang ditutup pada 2026-09-27: Muara Beliti, Talang Padang,
Tugumulyo, dan Pelabuhan Tanjung Api-api.

Untuk audit menyeluruh (rute yang belum punya artikel + prioritas), baca
`DAFTAR-ARTIKEL-RUTE-BELUM-DITULIS.md` di root project. File tersebut sekarang
menjadi catatan historis, bukan daftar pekerjaan aktif.

---

## 10. Topik Rekomendasi (Open)

Topik-topik ini bisa dikembangkan, belum memiliki artikel:

1. Mengapa Hiace Premio lebih nyaman untuk rute <?= "nama rute" ?> (angle armada)
2. Kirim paket / titip barang untuk rute yang belum punya artikel paket sendiri
   (mis. Muara Beliti, Talang Padang, Tugumulyo, Pelabuhan Tanjung Api-api)
3. Artikel pendukung (bukan artikel rute utama): jadwal, tips, dan referensi
   → lihat `DAFTAR-KEYWORD-GOOGLE-ADS.md` & `DAFTAR-ARTIKEL.md` untuk kandidat topik

> **Catatan:** Travel Palembang-Muara Enim dan Travel Palembang-Lahat **sudah**
> memiliki artikel (lihat daftar di Bagian 9). Jangan menulis ulang tanpa angle
> baru yang jelas.

Jika menulis topik yang sudah ada artikelnya, **dilarang** kecuali ada pembaruan signifikan (harga berubah, armada baru, pengalaman pelanggan terbaru) atau angle berbeda (misal dari sisi hotel, wisata, atau perjalanan dinas).

---

## 10a. 30 Template Judul Artikel Blog (Variabel [Dari] & [Tujuan])

Gunakan daftar template judul ini secara fleksibel untuk merencanakan artikel rute baru:

### 1. Informasi Harga & Tarif
- Berapa Harga Tiket Travel [Dari] [Tujuan] Terbaru Tahun Ini?
- Daftar Tarif Travel [Dari] [Tujuan] Lengkap Semua Operator
- Promo & Cara Dapat Tiket Travel [Dari] [Tujuan] Murah
- Rincian Ongkos Travel [Dari] [Tujuan] untuk Rombongan Keluarga
- Perbandingan Harga Tiket Travel vs Bus Rute [Dari] [Tujuan]

### 2. Rute, Jalur & Waktu Tempuh
- Berapa Jam Naik Travel [Dari] [Tujuan] Lewat Tol Terbaru?
- Panduan Rute Travel [Dari] [Tujuan] Via Tol Trans Sumatera
- Rute Jalur Utama [Dari] [Tujuan]: Kondisi Jalan & Tips Aman
- Travel [Dari] [Tujuan] Door to Door: Pengalaman & Durasi Perjalanan
- Peta Lokasi Rest Area & Spot Istirahat Travel [Dari] [Tujuan]

### 3. Jadwal Keberangkatan & Operasional
- Jadwal Keberangkatan Travel [Dari] [Tujuan] Pagi, Siang & Malam
- Rekomendasi Travel [Dari] [Tujuan] Keberangkatan Malam Hari
- Pilih Mana: Naik Travel [Dari] [Tujuan] Pagi atau Malam?
- Jadwal Travel [Dari] [Tujuan] Layanan *Door to Door* 24 Jam
- Jadwal Keberangkatan Travel [Dari] [Tujuan] Saat Mudik Lebaran

### 4. Armada & Fasilitas
- Rekomendasi Travel [Dari] [Tujuan] Mobil HiAce yang Nyaman
- Pilih Mobil Innova atau HiAce untuk Travel [Dari] [Tujuan]?
- Fasilitas Utama yang Harus Ada di Travel [Dari] [Tujuan] Modern
- Travel [Dari] [Tujuan] dengan Fasilitas Captain Seat & AC Dingin
- Rekomendasi Travel [Dari] [Tujuan] Nyaman untuk Lansia dan Anak

### 5. Layanan Khusus (Kirim Paket / Carter)
- Jasa Pengiriman Paket Kilat 1 Hari Sampai Rute [Dari] [Tujuan]
- Biaya & Syarat Kirim Barang Lewat Travel [Dari] [Tujuan]
- Sewa Mobil & Carter Drop Off Travel [Dari] [Tujuan] untuk Acara Kantor
- Jasa Kirim Dokumen Penting [Dari] [Tujuan] Lewat Travel
- Layanan Carter Travel [Dari] [Tujuan] untuk Wisata Keluarga

### 6. Panduan, Tips & Edukasi Penumpang
- 7 Tips Memilih Travel [Dari] [Tujuan] Terpercaya dan Aman
- Cara Pesan Tiket Travel [Dari] [Tujuan] Secara Online Tanpa Ribet
- Lokasi Titik Penjemputan Travel [Dari] [Tujuan] di Pusat Kota
- Barang Apa Saja yang Boleh Dibawa Saat Naik Travel [Dari] [Tujuan]?
- Hal yang Wajib Disiapkan Sebelum Perjalanan Travel [Dari] [Tujuan]

---

## 11. Lokasi Data Referensi

- **Testimoni:** `src/content/testimonials/`
- **Rute:** `src/content/rute/*.md`
- **Koridor & geografi rute:** `PENGETAHUAN-KORIDOR-RUTE.md`
- **Armada:** `src/content/vehicles/`
- **Hotel per kota:** `src/content/hotels/*`

---

## 11a. Sistem Booking & Database (Notas)

- **Supabase Table**: `notas`
- **Kolom Kunci & Default**:
  - `status_booking` (`text`): `'pending'` | `'confirmed'` | `'perjalanan'` | `'selesai'` | `'dibatalkan'`
  - `status_pembayaran` (`text`): `'belum_bayar'` | `'lunas'`
  - `jumlah_penumpang` (`integer`): Default `1`
  - `koordinat_jemput` (`text`): Menyimpan format `"latitude, longitude"` dari picker peta interaktif.
  - `vendor_id` (`uuid`): Relasi `public.vendors(id)` untuk travel partner.
  - `fee` (`integer`): Komisi bersih Lincah Travel (pendapatan).
  - `no_kursi` (`text`): Bersifat nullable (tidak wajib diisi pada booking form user).
- **Alur Form**: User input data (Step 1) -> Tentukan pin lokasi GPS peta (Step 2) -> Simpan Supabase -> Redirect chat WA Admin format bullet-point minus (`-`).

---

## 12. Cara Menulis Artikel (intinya—praktik ril via skill)

Gunakan skill `penulis-ahli` untuk seluruh penulisan artikel blog. Skill ini menggabungkan:

**(1) Humanizer** — menghilangkan pola AI (em dash, kosakata khas AI, banal kalimat).
**(2) SEO & GEO** — optimasi mesin pencari dan AI Overviews (Google AI Optimization 2026).
**(3) Konten non-komoditas** — sudut pandang unik, E-E-A-T, dan data lokal.

**Proses:**
1. Baca file ini (SUMBER-PENGETAHUAN.md) untuk data brand, rute, harga, testimonial.
2. Gunakan skill `penulis-ahli` untuk menulis—skill ini akan mengintegrasikan semua prinsip.
3. Sebelum menyimpan, cek: (a) wasmulya email mengarang data, (b) no emoji/Hanzi, (c) frontmatter schema benar, (d) panjang judul SEO 50–60 karakter & deskripsi 110–160 karakter, (e) paragraf ≤ 3-4 kalimat.

---

## 13. Data Kueri Google Search Console & Analisis Intent Riil

Data ini diambil dari laporan performa riil Google Search Console (GSC) 28 hari terakhir. Gunakan daftar ini sebagai acuan prioritas optimasi judul, meta description, sub-heading H2, FAQ schema, dan target penulisan artikel mendatang:

### A. Klaster Informasional: "Berapa Jam & Jarak Tempuh" (Peluang Featured Snippet & AI Overviews)
Kueri dalam klaster ini memiliki **tayangan sangat tinggi** namun membutuhkan *Direct Answer* (paragraf ringkas 40-50 kata dengan angka km dan jam pasti) agar merebut posisi cuplikan pilihan Google:

- **Sungai Lilin (Muba)**:
  - `sungai lilin ke palembang berapa jam` (166 tayangan, 0 klik)
  - `palembang ke sungai lilin berapa jam` (47 tayangan)
  - `palembang sungai lilin berapa jam` (38 tayangan)
  - `sungai lilin palembang berapa jam` (34 tayangan)
  - `jarak sungai lilin ke palembang` (32 tayangan)
  - `jarak palembang ke sungai lilin` (21 tayangan)
- **Sekayu (Muba)**:
  - `palembang sekayu berapa jam` (110 tayangan, 0 klik)
  - `sekayu palembang berapa jam` (83 tayangan)
  - `palembang ke sekayu berapa jam` (60 tayangan)
  - `sekayu ke palembang berapa jam` (55 tayangan)
  - `dari sekayu ke palembang berapa jam` (21 tayangan)
- **Danau Ranau (OKU Selatan)**:
  - `palembang ke danau ranau berapa jam` (46 tayangan, 0 klik)
  - `danau ranau berapa jam dari palembang` (24 tayangan)
  - `palembang danau ranau berapa jam` (20 tayangan)
- **Bayung Lencir & Indralaya**:
  - `bayung lencir ke palembang berapa jam` (32 tayangan)
  - `jarak palembang ke indralaya` (21 tayangan)

### B. Klaster Komersial & Transaksional: Rute Utama & Ongkos Travel
Kueri pencarian penumpang aktif yang mencari tiket, jadwal, atau perbandingan harga:

- **Bayung Lencir**:
  - `travel bayung lencir palembang` (11 klik, 44 tayangan)
  - `travel palembang bayung lencir` (3 klik, 21 tayangan)
  - `bayung lencir ke palembang` (1 klik, 109 tayangan)
- **Sungai Lilin**:
  - `travel palembang sungai lilin` (5 klik, 49 tayangan)
  - `travel sungai lilin palembang` (4 klik, 31 tayangan)
  - `travel sungai lilin` (2 klik, 19 tayangan)
  - `ongkos travel palembang sungai lilin` (25 tayangan)
- **Sekayu**:
  - `travel palembang sekayu` (4 klik, 133 tayangan)
  - `travel sekayu palembang` (76 tayangan)
  - `palembang sekayu` (56 tayangan)
  - `palembang ke sekayu` (31 tayangan)
  - `harga travel palembang sekayu` (28 tayangan)
  - `sekayu ke palembang` (23 tayangan)
- **Indralaya**:
  - `travel palembang indralaya` (4 klik, 53 tayangan)
  - `travel indralaya palembang` (1 klik, 23 tayangan)
  - `ongkos travel palembang indralaya` (1 klik, 15 tayangan)
- **Jambi**:
  - `travel palembang jambi` (22 tayangan)
  - `jadwal travel jambi palembang` (21 tayangan)
  - `ongkos travel jambi palembang` (20 tayangan)
- **Rute Antar Kota Lainnya**:
  - `travel palembang muara enim` (35 tayangan)
  - `travel palembang muaradua` (29 tayangan)
  - `travel palembang baturaja` (25 tayangan)
  - `travel palembang prabumulih` (1 klik, 14 tayangan)
  - `travel kuala tungkal ke palembang` (1 klik, 6 tayangan)
  - `travel palembang pagaralam` (1 klik, 2 tayangan)

### C. Klaster Transportasi Komuter & Kampus (Damri Unsri / Indralaya)
Pencari info transportasi harian mahasiswa dan dosen Unsri (potensi diarahkan ke travel door to door bagi yang membutuhkan perjalanan cepat via tol tanpa antre halte):

- `damri unsri` (4 klik, 22 tayangan)
- `jadwal damri palembang indralaya` (1 klik, 36 tayangan)
- `jadwal damri unsri palembang indralaya` (1 klik, 9 tayangan)
- `jadwal damri unsri bukit ke indralaya` (1 klik, 6 tayangan)
- `jadwal damri unsri` (1 klik, 4 tayangan)
- `jadwal damri indralaya palembang` (40 tayangan)
- `damri palembang indralaya` (25 tayangan)
- `halte damri unsri bukit` (24 tayangan)

### D. Branded Keyword
- `lincah travel` (9 klik, 14 tayangan)

---

**Catatan:** Arahkan semua riset saran judul atau penulisan artikel ke skill `penulis-ahli`. File ini FOKUS pada data/identitas brand, bukan panduan penulisan universal.