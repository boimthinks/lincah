# Rencana Konten Layanan Travel Searah (Ride Sharing) Lincah Travel

Rencana artikel pendukung untuk halaman layanan `/ride-sharing`, yaitu layanan
travel searah (nebeng unit kirim) koridor Medan sampai Bandung dan sebaliknya.

**Aturan wajib sebelum menulis artikel dari daftar ini:**

1. Baca `SUMBER-PENGETAHUAN.md` bagian 3b (fakta layanan travel searah) dan
   `PENGETAHUAN-KORIDOR-RUTE.md` (geografi rute).
2. Jalankan `pakar-entity-seo` lalu `penulis-ahli` seperti alur standar project.
3. Rute lintas pulau belum terdaftar di `src/content/rute/`. Jangan memakai
   anchor rute otomatis "travel palembang jakarta" di body artikel, karena
   autolink akan menunjuk `/palembang/jakarta` yang tidak ada. Tautan wajib
   memakai URL eksplisit, mis.
   `[halaman travel searah](/ride-sharing?asal=Palembang&tujuan=Jakarta%20Selatan)`.
4. Artikel rute searah wajib memakai frontmatter `rideSearah: true` plus
   `from`/`to` agar tombol `NebengButton` (label "Cari Unit Searah") tampil di
   bawah pengantar artikel.
5. Satu rute satu artikel pilar. Rute yang sudah ditulis tidak boleh diulang
   dengan sudut keyword yang sama.
6. Status awal selalu `draft: true`. Terbitkan satu per hari lewat `terbit.py`.
7. Jangan menulis nominal tarif ride sharing. Tarif per permintaan, dikonfirmasi
   admin.
8. Setiap artikel nebeng wajib menyebut aturan lead time: pemesanan paling
   lambat H-2, yaitu dua hari sebelum keberangkatan menurut tanggal WIB
   (tanggal hari ini dan besok tidak dilayani). Tulis di badan artikel, bukan
   hanya mengandalkan keterangan di form.
9. Angka jarak dan jam tempuh per rute (data pemilik, 13 Desember 2026):
   Bekasi 545 km / 9 jam, Bandung 671 km / 10 jam 36 menit, Pekanbaru 729 km /
   19 jam 40 menit, Medan 1.384 km / 34 jam, Dumai 1.007 km / 24 jam, Deli
   Serdang 1.575 km / 35 jam. Selalu tulis sebagai perkiraan, bukan jadwal
   pasti. Rute baru di luar daftar ini wajib tanya pemilik dulu.

---

## Tahap 1 - Rute Prioritas (berbasis Palembang)

| No | Judul SEO (maks 12 kata, 50-60 karakter) | Slug | Status |
|---|---|---|---|
| 01 | Travel Searah Palembang Jakarta Hemat Naik Unit Baru | `travel-searah-palembang-jakarta-nebeng-unit-baru` | [x] terbit 2026-12-13 |
| 02 | Travel Searah Palembang Bekasi Hemat via Tol Cikampek | `travel-searah-palembang-bekasi-murah` | [x] ditulis 2026-12-14 (draft) |
| 03 | Travel Searah Palembang Bandung Lewat Cipularang Hemat | `travel-searah-palembang-bandung-cipularang` | [x] ditulis 2026-12-15 (draft) |
| 04 | Travel Searah Palembang Pekanbaru Jalur Lintas Timur | `travel-searah-palembang-pekanbaru-lintas-timur` | [x] ditulis 2026-12-16 (draft) |
| 05 | Travel Searah Palembang Medan Rute Terjauh Sumatera | `travel-searah-palembang-medan-lintas-sumatera` | [x] ditulis 2026-12-17 (draft) |
| 06 | Travel Searah Palembang Dumai Pesisir Riau Lewat Tol Permai | `travel-searah-palembang-dumai-permai` | [x] ditulis 2026-12-18 (draft) |
| 07 | Travel Searah Palembang Deli Serdang Sampai Kualanamu | `travel-searah-palembang-deli-serdang-kualanamu` | [x] ditulis 2026-12-19 (draft) |

## Tahap 2 - Backlog

Arah balik dan koridor lain, dikerjakan setelah Tahap 1 terindeks:

- Jakarta ke Palembang, Bandung ke Palembang, Medan ke Palembang, Pekanbaru ke Palembang
- Deli Serdang ke Pekanbaru, Medan ke Pekanbaru, Medan ke Jambi
- Padang ke Bandung, Padang ke Jakarta
- Palembang ke Jambi, Palembang ke Bandar Lampung, Pekanbaru ke Jambi, Bandung ke Bandar Lampung

## Artikel Pendukung Non-Rute (ide, belum masuk antrean)

- Cara membaca jadwal unit kiriman dan kenapa tanggal bisa bergeser 1-2 hari.
- Perbedaan nebeng per kursi, carter searah, dan titip paket pada unit kiriman.
- Persiapan perjalanan lintas pulau Palembang-Bandung lewat feri Bakauheni-Merak.
- Titip dokumen dan paket lewat unit kiriman lintas pulau, apa yang perlu dicek.

Sudah ditulis sebagai draf:

- [x] `2026-12-21-bukti-permintaan-travel-searah-lincah-travel.md` — catatan lapangan dua permintaan berjalan (Solok ke Bekasi 3 orang, KM.9 Palembang ke Siborong-borong 4 orang) dan dua permintaan tertunda karena jadwal (Jakarta-Palembang dan Palembang-Jakarta), video tersemat. Status: terbit 2026-12-21 (`draft: false`).

> Catatan kanibalisasi: artikel pendukung di atas tidak boleh menargetkan
> keyword rute yang sudah punya pilar (mis. "travel searah palembang jakarta").
> Sudutnya harus edukatif soal mekanisme layanan, bukan soal rute tertentu.
