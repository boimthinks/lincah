# Rencana Konten Klaster Tambang Batubara: Lincah Travel

Status: rencana, belum dieksekusi
Dibuat: 2026-12-04
Project: lincahtravel.web.id (ID 9)
Ruang lingkup: artikel blog, pengayaan pilar rute, dan kesiapan teknis SEO/GEO

---

## 1. Kesimpulan Utama

Permintaan perjalanan ke kawasan tambang batubara Sumatera Selatan nyata, tetapi
tidak boleh dijawab dengan membuat 25 halaman kecamatan. Dari 25 kata kunci yang
diusulkan, sekitar 18 sudah punya halaman yang relevan, 6 cukup di-enrich ke pilar
yang ada, dan hanya Muratara yang benar-benar belum punya pilar rute.

Prioritas kerja yang disarankan:

1. **Enrich 8 pilar rute** yang sudah ada dengan bagian kecamatan, desa, dan
   titik antar tambang. Tanpa URL baru, tanpa risiko kanibalisasi.
2. **Tulis 3 artikel baru non-rute** yang menargetkan niat B2B dan GEO, bukan
   kata kunci rute penumpang.
3. **Buka 1 pilar baru Muratara.** Tarif Rp 280.000, jarak 286 km, dan durasi
   8 jam 49 menit sudah dikonfirmasi pemilik pada 2026-12-04, sehingga rute dua
   arah sudah dibuat. Sisa pekerjaan: artikel pilar dan `ROUTE_BLOG_MAP`.
4. **Rapikan data tarif dan schema** sebelum artikel baru terbit. Harga, durasi,
   dan jadwal di `llms.txt`, `llms-full.txt`, dan `SUMBER-PENGETAHUAN.md` sudah
   disamakan dengan halaman rute pada 2026-12-04. Sisa pekerjaan: perbaikan
   schema dan `areaServed`.

---

## 2. Koreksi Asumsi Berita Investasi China

Berita yang beredar pada November 2026 bukan penandatanganan kontrak investasi
tambang baru. Yang terverifikasi:

- Pemerintah Indonesia menawarkan kerja sama hilirisasi batubara kepada China,
  termasuk coal upgrading, briket, kokas, dan likuifikasi. Sumatera Selatan
  disebut sebagai salah satu lokasi bersama Kalimantan dan Jambi.
- Ada penjajakan kerja sama senilai sekitar US$2 miliar untuk mengolah batubara
  kalori rendah menjadi etanol. Statusnya masih tahap awal, belum kontrak, dan
  masih perlu kajian kelayakan.
- Forum ICEE 2026 menjadi ajang pertemuan industri batubara China dan Indonesia.

Implikasi untuk konten: jangan menulis "China sudah menandatangani investasi
tambang di Sumsel" atau "permintaan travel akan naik X persen". Itu klaim yang
belum bisa dibuktikan dan berisiko merusak kepercayaan pembaca. Yang aman adalah
menulis tentang aktivitas yang sudah berjalan: rotasi pekerja, kunjungan vendor,
perjalanan dinas, dan logistik dokumen ke site yang sudah beroperasi.

Sentimen investasi boleh menjadi konteks editorial di artikel panduan, tetapi
bukan menjadi fakta utama, bukan di judul, dan bukan di meta description.

---

## 3. Audit Konten yang Sudah Ada

| Klaster | Aset yang sudah terbit | Cakupan tambang | Celah |
|---|---|---|---|
| Tanjung Enim | Pilar `travel-palembang-tanjung-enim`, artikel berapa jam, jemput bandara, kirim paket, carter Muara Enim/Tanjung Enim | Lawang Kidul, PTBA, mess, barang industri | Tanjung Agung belum dibahas sebagai titik antar |
| Muara Enim | Pilar `travel-palembang-muara-enim-door-to-door`, pilar Ujan Mas, artikel Gelumbang, berapa jam, bandara, kirim paket, komparasi kereta | Gunung Megang, Ujan Mas, Gelumbang, koridor tol | Rambang Niru dan site barat Muara Enim belum eksplisit |
| Lahat | Pilar `travel-palembang-lahat-door-to-door`, artikel Kikim, berapa jam, bandara, komparasi kereta | Merapi sudah disebut 4 kali | Merapi Barat, Merapi Timur, Merapi Selatan, Muara Lawai belum jadi bagian khusus |
| PALI | Pilar `travel-palembang-pali-talang-ubi`. Belum ada artikel paket atau carter khusus | Talang Ubi, Pendopo, Abab, Penukal | Tanah Abang dan jalur hauling ke pelabuhan belum dibahas |
| Muba | Pilar Bayung Lencir, pilar Sungai Lilin, paket Bayung Lencir, paket Sungai Lilin, carter Hiace Muba | Sungai Lilin, Bayung Lencir, Betung, Sekayu | Mangsang, Tungkal Jaya, Beji Mulyo belum eksplisit |
| Musi Rawas | Pilar Muara Lakitan, pilar Muara Beliti, paket Sekayu | Muara Lakitan, Muara Beliti | Muara Kelingi dan BTS Ulu belum ada, butuh verifikasi mitra |
| Muratara | Rute dua arah sudah dibuat (`palembang-muratara`, `muratara-palembang`), artikel pilar belum ditulis | Nibung, Rawas Ilir, Rawas Ulu, Muara Rupit | Tarif Rp 280.000, 8 jam 49 menit, 286 km sudah terpasang di halaman rute |
| Simpang Belimbing | Pilar `travel-palembang-simpang-belimbing` | Sudah ber-angle pekerja proyek dan tambang | Perlu dihubungkan ke pilar Tanjung Enim dan Muara Enim |

Catatan penting: pilar Tanjung Enim, Muara Enim, dan Lahat sudah menyebut
kecamatan tambang di dalam body, tetapi belum dalam bentuk bagian khusus, tabel
jangkauan, atau FAQ. Itu celah yang paling murah diperbaiki.

---

## 4. Peta 25 Kata Kunci Usulan ke Aset yang Tepat

Aturan: kata kunci kecamatan yang berada di koridor pilar yang sudah ada tidak
dibuatkan URL baru. Kata kunci itu masuk sebagai bagian H2, tabel jangkauan, dan
FAQ di pilar induknya.

| Kata kunci usulan | Status | Tindakan |
|---|---|---|
| Travel Palembang Tanjung Enim | Sudah ada pilar | Enrich, jangan buat baru |
| Travel Palembang Lawang Kidul | Kecamatan dari Tanjung Enim | Masukkan ke pilar Tanjung Enim |
| Travel Palembang Tanjung Agung Muara Enim | Koridor Tanjung Enim | Masukkan ke pilar Tanjung Enim |
| Travel Palembang Gunung Megang | Koridor Muara Enim dan Ujan Mas | Masukkan ke pilar Muara Enim, tautkan Ujan Mas |
| Travel Palembang Merapi Barat Lahat | Koridor Lahat | Masukkan ke pilar Lahat |
| Travel Palembang Merapi Timur | Koridor Lahat | Masukkan ke pilar Lahat |
| Travel Palembang Muara Lawai | Koridor Lahat | Masukkan ke pilar Lahat |
| Travel Palembang Merapi Area | Koridor Lahat | Masukkan ke pilar Lahat |
| Travel Palembang Bayung Lencir | Sudah ada pilar | Enrich |
| Travel Palembang Tungkal Jaya | Koridor Bayung Lencir dan Sungai Lilin | Masukkan ke pilar Bayung Lencir |
| Travel Palembang Mangsang Muba | Koridor Bayung Lencir | Masukkan ke pilar Bayung Lencir |
| Travel Palembang Sungai Lilin | Sudah ada pilar | Enrich |
| Travel Palembang Muara Lakitan | Sudah ada pilar | Enrich |
| Travel Palembang Muara Kelingi | Belum ada pilar, mitra belum jelas | Tunda, butuh verifikasi |
| Travel Palembang BTS Ulu Cecar | Belum ada pilar, mitra belum jelas | Tunda, butuh verifikasi |
| Travel Palembang Pendopo PALI | Sudah ada di pilar PALI | Cek dan perkuat bagian Pendopo |
| Travel Palembang Talang Ubi | Sudah ada pilar PALI | Enrich |
| Travel Palembang Tanah Abang PALI | Koridor PALI | Masukkan ke pilar PALI |
| Travel Palembang Rawas Ilir | Rute Muratara sudah ada, pilar belum ditulis | Tulis pilar Muratara lalu masukkan sebagai bagian khusus |
| Travel Palembang Beringin Makmur Muratara | Koridor Muratara | Masukkan ke pilar Muratara |
| Travel Palembang Rawas Ulu | Koridor Muratara | Masukkan ke pilar Muratara |
| Travel Palembang Nibung Muratara | Koridor Muratara | Masukkan ke pilar Muratara |
| Travel Palembang Muara Rupit | Ibu kota Muratara | Masukkan ke pilar Muratara |
| Carter mobil Palembang [kecamatan] | Niat B2B | Tangkap lewat artikel sewa mobil site dan halaman rental |
| Shuttle Palembang [site] | Niat B2B | Tangkap lewat panduan transportasi pekerja tambang |

---

## 5. Prinsip Anti-Kanibalisasi dan Anti-Doorway

1. **Satu rute penumpang tetap satu artikel pilar.** Tidak ada artikel terpisah
   untuk "jadwal", "berapa jam", atau "jemput bandara" pada rute yang sudah punya
   pilar. Aturan ini sudah tertulis di `AGENTS.md` dan tetap berlaku.
2. **Kecamatan di dalam koridor pilar bukan rute baru.** Lawang Kidul, Merapi,
   Tanah Abang, Tungkal Jaya, dan Mangsang masuk sebagai bagian pilar induk.
3. **URL baru hanya dibuka bila empat syarat terpenuhi:** kabupaten atau koridor
   berbeda, ada tarif resmi, ada mitra yang siap, dan ada bukti permintaan atau
   data GSC. Tanpa empat syarat itu, cukup enrich.
4. **Maksimal satu pilar tambang baru per kuartal.** Ini membatasi risiko
   doorway page dan menjaga kualitas.
5. **Jangan memakai nama perusahaan tambang di H1 atau judul SEO.** Nama PTBA
   boleh muncul di body sebagai patokan lokasi, tetapi tidak boleh memberi kesan
   afiliasi resmi. Lincah Travel adalah agensi, bukan transporter resmi perusahaan.

---

## 6. Riset Kata Kunci dan Entitas

### 6a. Ekstraksi Kata Kunci

Primary Keywords:
1. travel tambang palembang
2. carter mobil tambang palembang
3. sewa mobil ke site tambang sumsel
4. travel palembang tanjung enim

Secondary Keywords:
- travel palembang muara enim tambang
- travel palembang lahat merapi
- transportasi pekerja tambang sumsel
- antar jemput karyawan tambang
- travel palembang muratara
- sewa hiace rombongan tambang
- perjalanan dinas tambang palembang

Long-Tail Keywords:
- carter mobil palembang ke tanjung enim untuk vendor tambang
- biaya sewa hiace ke site tambang muara enim
- travel palembang ke lawang kidul antar sampai mess
- transportasi ke merapi timur dari palembang
- travel palembang ke tanah abang pali
- travel palembang ke nibung muratara
- jalan khusus batubara sumsel kapan selesai
- berapa jam palembang ke tanjung enim lewat tol
- kirim dokumen tender tambang dari palembang
- sewa mobil bulanan untuk karyawan tambang palembang

Entity Keywords:
PT Bukit Asam (PTBA), Tanjung Enim, Lawang Kidul, Muara Enim, Gunung Megang,
Rambang Niru, Merapi Barat, Merapi Timur, Muara Lawai, Lahat, Talang Ubi, Tanah
Abang, PALI, Bayung Lencir, Mangsang, Tungkal Jaya, Sungai Lilin, Muara Lakitan,
Muara Kelingi, BTS Ulu, Muara Rupit, Rawas Ilir, Nibung, Muratara, jalan khusus
batubara, kereta babaranjang, Tol Indraprabu, Lintas Tengah Sumatera, Bandara
SMB II.

### 6b. Pemetaan Entitas dan Knowledge Graph

Primary Entity: TravelAgency "Lincah Travel" dengan perluasan `areaServed` ke
kabupaten tambang.

Secondary Entity: Service "Travel door to door", Service "Carter mobil privat",
Service "Titip paket same-day", Place "Tanjung Enim", Place "Muara Enim", Place
"Lahat", Place "Talang Ubi", Place "Bayung Lencir", Place "Muara Rupit".

Supporting Entity: Infrastructure "jalan khusus batubara", Train "babaranjang",
Road "Tol Indraprabu", Road "Lintas Tengah Sumatera", Airport "Bandara SMB II".

Related Entity: Organization "PT Bukit Asam", GovernmentOrganization "Pemerintah
Provinsi Sumatera Selatan", AdministrativeArea "Kabupaten Muara Enim",
"Kabupaten Lahat", "Kabupaten Musi Banyuasin", "Kabupaten Musi Rawas",
"Kabupaten Penukal Abab Lematang Ilir", "Kabupaten Musi Rawas Utara".

| Subject | Predicate | Object |
|---|---|---|
| Lincah Travel | areaServed | Kabupaten Muara Enim |
| Lincah Travel | areaServed | Kabupaten Lahat |
| Lincah Travel | areaServed | Kabupaten Musi Banyuasin |
| Lincah Travel | areaServed | Kabupaten Musi Rawas |
| Lincah Travel | areaServed | Kabupaten PALI |
| Lincah Travel | areaServed | Kabupaten Muratara |
| Travel Palembang Tanjung Enim | about | Place Tanjung Enim |
| Travel Palembang Tanjung Enim | mentions | Organization PT Bukit Asam |
| Travel Palembang Tanjung Enim | mentions | AdministrativeArea Lawang Kidul |
| Carter mobil tambang | provider | Lincah Travel |
| Carter mobil tambang | areaServed | Place Tanjung Enim |
| Jalan Khusus Batubara Sumsel | about | Infrastructure jalan khusus batubara |
| Jalan Khusus Batubara Sumsel | mentions | GovernmentOrganization Pemerintah Provinsi Sumatera Selatan |

---

## 7. Rencana Eksekusi

### 7a. Gelombang 1: Enrich Pilar Prioritas Tinggi

Tidak ada URL baru. Tidak memakai antrean terbit. Bisa dikerjakan lebih dulu.

| Pilar | Tambahan bagian | Entitas yang masuk | FAQ baru | Tautan wajib |
|---|---|---|---|---|
| `travel-palembang-tanjung-enim` | H2 "Lawang Kidul, Tanjung Agung, dan Titik Antar Kawasan Tambang", tabel jangkauan, paragraf direct answer 40-50 kata | Lawang Kidul, Tanjung Agung, mess PTBA, Darmo | 3 | Muara Enim, carter Muara Enim, bandara Tanjung Enim |
| `travel-palembang-muara-enim-door-to-door` | H2 "Gunung Megang, Rambang Niru, dan Akses Site di Barat Muara Enim" | Gunung Megang, Rambang Niru, Ujan Mas | 2 | Ujan Mas, Simpang Belimbing, Tanjung Enim |
| `travel-palembang-lahat-door-to-door` | H2 "Merapi Barat, Merapi Timur, dan Muara Lawai", tabel jarak tambahan | Merapi Barat, Merapi Timur, Merapi Selatan, Muara Lawai | 3 | Kikim, Pagaralam, Tanjung Enim |

### 7b. Gelombang 2: Enrich Pilar Prioritas Sedang

| Pilar | Tambahan bagian | Entitas yang masuk | FAQ baru | Tautan wajib |
|---|---|---|---|---|
| `travel-palembang-pali-talang-ubi` | H2 "Tanah Abang dan Jalur Hauling ke Pelabuhan" | Tanah Abang, Benuang, Talang Akar, Talang Ubi | 2 | Muara Enim, Tanjung Enim |
| `travel-palembang-bayung-lencir-door-to-door` | H2 "Mangsang, Tungkal Jaya, dan Beji Mulyo" | Mangsang, Tungkal Jaya, Beji Mulyo | 3 | Sungai Lilin, Jambi |
| `travel-palembang-sungai-lilin-door-to-door` | H2 "Stockpile dan Titik Jemput di Utara Sungai Lilin" | Sungai Lilin, Tungkal Jaya, Bayung Lencir | 2 | Bayung Lencir, Sekayu |
| `carter-travel-palembang-muara-enim-dinas-tambang` | H2 "Kebutuhan Vendor: Kunjungan Tender, Audit Site, dan Rotasi Tim" | vendor, tender, audit site, mess | 2 | Pilar Tanjung Enim, Muara Enim, artikel sewa mobil site |

### 7c. Gelombang 3: Enrich Pilar Musi Rawas

Dikerjakan hanya setelah pemilik mengonfirmasi mitra dan titik antar.

| Pilar | Tambahan bagian | Catatan |
|---|---|---|
| `travel-palembang-muara-lakitan` | H2 "Cakupan Musi Rawas: Muara Kelingi dan BTS Ulu" | Jangan klaim antar sampai desa yang belum diverifikasi |
| `travel-palembang-muara-beliti` | H2 "Akses Musi Rawas dari Lintas Tengah" dan tautan ke Muara Lakitan | BTS Ulu cukup disebut sebagai area yang dikonsultasikan |

### 7d. Gelombang 4: Empat Artikel Baru (Antrean Final)

Antrean mulai 2026-12-26, setelah gelombang artikel nebeng 14-19 Desember
dan draf 30 hari sampai 2026-12-23. Slot 1 adalah
pilar rute Muratara karena rutenya sudah live tetapi belum punya artikel,
sehingga autolink rute saat ini jatuh ke landing page. Tiga slot berikutnya
adalah artikel non-rute yang tidak menargetkan kata kunci rute penumpang.

Semua artikel ditulis `draft: true`. `kategori` mengikuti tabel. Slot 4 bersifat
bersyarat, lihat catatan di bawah tabel.

| Slot | Tanggal rencana | Jenis | Judul SEO (50-60 karakter) | Slug | Kata kunci utama |
|---|---|---|---|---|---|
| 1 | 2026-12-26 | Pilar rute | Travel Palembang Muratara Rawas Ilir dan Nibung Door to Door | `travel-palembang-muratara-rawas-ilir-nibung` | travel palembang muratara |
| 2 | 2026-12-27 | Non-rute, tips | Panduan Transportasi Pekerja Tambang di Sumatera Selatan | `panduan-transportasi-pekerja-tambang-sumsel` | transportasi pekerja tambang sumsel |
| 3 | 2026-12-28 | Non-rute, tips | Sewa Mobil ke Site Tambang Sumsel untuk Rombongan Kerja | `sewa-mobil-ke-site-tambang-sumsel` | sewa mobil ke site tambang |
| 4 | 2026-12-29 | Non-rute, lokal | Jalan Khusus Batubara Sumsel dan Dampaknya ke Travel | `jalan-khusus-batubara-sumsel` | jalan khusus batubara sumsel |

Pembagian kata kunci di atas sengaja dibuat saling lepas. Slot 2 memegang niat
informasional pekerja dan rotasi shift, slot 3 memegang niat komersial carter
rombongan, slot 4 memegang topik kebijakan jalan. Tidak ada artikel yang
menargetkan "travel palembang [kecamatan]" karena kata kunci itu milik pilar
rute yang sudah ada.

Slot 4 hanya dikerjakan bila minimal dua sumber berita resmi tentang kebijakan
dan ruas jalan khusus batubara berhasil diverifikasi ulang. Kalau tidak,
slot 4 diganti artikel tahan lama: panduan persiapan kunjungan kerja ke mess
dan site tambang (kategori `lokal`), tanpa kata kunci rute penumpang.

Tanggal di atas adalah slot antrean. Kalau terbitan harian bergeser, tanggal
final tetap mengikuti `terbit.py`, bukan tanggal di tabel ini.

### 7e. Status Pilar Muratara

| Item | Nilai |
|---|---|
| Judul SEO | Travel Palembang Muratara Rawas Ilir dan Nibung Door to Door (60 karakter) |
| Slug | `travel-palembang-muratara-rawas-ilir-nibung` |
| Kategori | `rute` |
| Status | Siap ditulis. Rute dua arah sudah live sejak 2026-12-04. Tarif Rp 280.000, jarak 286 km, durasi 8 jam 49 menit, jadwal 08.00 dan 20.00 WIB |
| Prasyarat | Rute `palembang-muratara.md` dan `muratara-palembang.md` sudah ada. Saat menulis: daftarkan dua arah di `ROUTE_BLOG_MAP` |
| Gambar | `/img/travel-palembang-muratara-rawas-ilir-nibung.webp` (gambar artikel, terpisah dari gambar rute) |

---

## 8. Detail Empat Artikel Baru

Pembagian target agar tidak saling makan:

| Artikel | Primary keyword | Entitas wajib disebut | Anchor internal wajib |
|---|---|---|---|
| Muratara | travel palembang muratara | Muara Rupit, Rawas Ilir, Rawas Ulu, Nibung, Lintas Tengah | pilar Lubuklinggau, pilar Bangko, halaman rute Muratara |
| Pekerja tambang | transportasi pekerja tambang sumsel | rotasi shift, mess, vendor, APD, Tanjung Enim, Muara Enim | pilar Tanjung Enim, Muara Enim, Lahat, PALI |
| Sewa mobil site | sewa mobil ke site tambang | Hiace Premio, Innova Reborn, rombongan, tol, BBM | artikel carter Muara Enim, carter Hiace Muba, `/rental` |
| Jalan khusus | jalan khusus batubara sumsel | hauling, jalan nasional, Pemerintah Provinsi Sumsel | pilar Tanjung Enim, Muara Enim, titik macet Betung |

### Artikel 0: Travel Palembang Muratara Rawas Ilir dan Nibung Door to Door

- `title`: Travel Palembang Muratara
- `judul_seo`: Travel Palembang Muratara Rawas Ilir dan Nibung Door to Door
- `slug`: `travel-palembang-muratara-rawas-ilir-nibung`
- `description`: Travel Palembang ke Muratara Rp 280.000, 8 jam 49 menit. Door
  to door ke Muara Rupit, Rawas Ilir, Rawas Ulu, dan Nibung. Booking WA
  0813-6923-1893. (147 karakter)
- `kategori`: rute
- `tags`: travel palembang muratara, travel muara rupit, travel rawas ilir,
  travel nibung, travel lintas tengah sumatera

Outline H2:
1. Tarif dan ringkasan rute Palembang ke Muratara
2. Jadwal keberangkatan dan estimasi waktu tiba
3. Jalur Lintas Tengah via Sekayu, Babat Toman, dan Mangunjaya
4. Titik antar di Muratara: Muara Rupit, Rawas Ilir, Rawas Ulu, dan Nibung
5. Pilihan armada untuk perjalanan hampir sembilan jam
6. Untuk siapa rute ini cocok
7. Cara booking

Tautan internal: pilar Lubuklinggau, pilar Bangko, artikel Sarolangun, pilar
Muara Lakitan, halaman rute `/palembang/muratara`, dan homepage lewat frasa
"travel palembang".

FAQ 6 butir: tarif dan isi harga, durasi nyata, jadwal, antar sampai rumah,
penjemputan dari Nibung atau Rawas Ilir, batas bagasi.

Wajib saat menulis: daftarkan `palembang-muratara` dan `muratara-palembang` di
`ROUTE_BLOG_MAP`, pastikan tidak ada artikel lain yang memakai kata kunci
"travel palembang muratara", dan bedakan gambar artikel dari gambar rute.

### Artikel 1: Panduan Transportasi Pekerja Tambang di Sumatera Selatan

- `title`: Transportasi Pekerja Tambang
- `judul_seo`: Panduan Transportasi Pekerja Tambang di Sumatera Selatan
- `slug`: `panduan-transportasi-pekerja-tambang-sumsel`
- `description`: Panduan transportasi pekerja tambang di Sumatera Selatan:
  rotasi shift, kunjungan vendor, carter rombongan, dan titik jemput dari
  Palembang. (140 karakter)
- `kategori`: tips
- `tags`: transportasi pekerja tambang, travel tambang palembang, carter
  rombongan tambang, perjalanan dinas tambang, sumatera selatan

Outline H2:
1. Empat pola perjalanan pekerja tambang
2. Koridor tambang dari Palembang dan kota yang dilayani
3. Kenapa travel door to door lebih masuk akal daripada bus atau kereta
4. Cara memilih titik jemput dan jam berangkat
5. Carter rombongan atau tiket satuan
6. Checklist sebelum berangkat ke site
7. Cara booking

Tautan internal: pilar Tanjung Enim, Muara Enim, Lahat, PALI, Bayung Lencir,
Muara Lakitan, dan homepage lewat frasa "travel palembang".

FAQ 6 butir: antar sampai mess, jemput malam, durasi, carter, bawa APD,
alamat site yang tidak ada di peta.

### Artikel 2: Sewa Mobil ke Site Tambang Sumsel untuk Rombongan Kerja

- `title`: Sewa Mobil ke Site Tambang
- `judul_seo`: Sewa Mobil ke Site Tambang Sumsel untuk Rombongan Kerja
- `slug`: `sewa-mobil-ke-site-tambang-sumsel`
- `description`: Panduan sewa mobil ke site tambang Sumsel: pilihan Hiace,
  Innova, Avanza, estimasi durasi, titik jemput, dan cara menghitung rombongan.
  (135 karakter)
- `kategori`: tips
- `tags`: sewa mobil tambang, carter mobil tambang palembang, hiace rombongan,
  site tambang sumsel, vendor tambang

Outline H2:
1. Kapan sewa mobil lebih hemat daripada tiket satuan
2. Armada berdasarkan jumlah orang dan bagasi
3. Durasi dan titik jemput ke site utama
4. Dokumen dan data yang perlu disiapkan sebelum masuk site
5. Cara menghitung biaya rombongan
6. Kesalahan yang sering terjadi saat carter ke site
7. Cara booking

Tautan internal: artikel carter Muara Enim/Tanjung Enim, carter Hiace Muba,
carter Lahat, pilar Tanjung Enim, pilar Muara Enim, halaman `/rental`.

FAQ 6 butir: harga carter, kapasitas Hiace, bolehkah berhenti di dua site,
apakah termasuk tol dan BBM, apakah bisa jemput di bandara, berapa lama
konfirmasi unit.

### Artikel 3: Jalan Khusus Batubara Sumsel dan Dampaknya ke Travel

- `title`: Jalan Khusus Batubara Sumsel
- `judul_seo`: Jalan Khusus Batubara Sumsel dan Dampaknya ke Travel
- `slug`: `jalan-khusus-batubara-sumsel`
- `description`: Mengapa Sumsel membangun jalan khusus batubara, ruas mana yang
  terdampak, dan bagaimana perubahan jalur memengaruhi waktu tempuh travel.
  (136 karakter)
- `kategori`: lokal
- `tags`: jalan khusus batubara, hauling batubara sumsel, lalu lintas tanjung
  enim, travel tambang, lintas tengah sumatera

Outline H2:
1. Apa yang dimaksud jalan khusus batubara
2. Alasan pemerintah mewajibkan jalur khusus
3. Ruas dan kabupaten yang terdampak
4. Dampak ke waktu tempuh travel dan jadwal jemput
5. Yang perlu dicek penumpang sebelum berangkat
6. Skenario 2027 dan hal yang belum pasti
7. Cara booking

Syarat sebelum menulis: verifikasi minimal dua sumber berita resmi tentang
kebijakan jalan khusus batubara dan proyek ruas yang sedang berjalan. Jangan
menulis angka target penyelesaian atau nama proyek tanpa sumber. Bagian
"Skenario 2027" wajib diberi label sebagai perkiraan, bukan fakta.

Tautan internal: pilar Tanjung Enim, Muara Enim, Lahat, Bayung Lencir, dan
artikel titik macet Betung.

FAQ 6 butir: apakah travel masih lewat jalur lama, apakah tarif naik, apakah
macet, apa itu hauling, apakah jalan umum tertutup, kapan kebijakan berlaku.

---

## 9. Kesiapan Teknis SEO dan GEO

### 9a. Wajib Sebelum Terbit

1. **Tarif sudah disamakan (2026-12-04).** Harga di `public/llms.txt`,
   `public/llms-full.txt`, dan `SUMBER-PENGETAHUAN.md` kini mengikuti halaman
   rute. Contoh koreksi: Tanjung Enim Rp 170.000, Simpang Belimbing Rp 130.000,
   Babat Toman Rp 180.000, Muara Bulian Rp 400.000, Sekernan Rp 230.000, dan
   Baturaja Rp 160.000. Katalog di `public/llms-full.txt` dan tabel di
   `SUMBER-PENGETAHUAN.md` juga sudah disamakan penuh dengan 41 rute Palembang
   di `src/content/rute/` pada 2026-12-04, termasuk menambahkan Ujan Mas, Muara
   Lakitan, PALI, Babat Supat, Lintang Kanan, dan Muratara. Tidak ada lagi
   selisih tarif atau durasi di ketiga sumber data.
2. **Perluas `areaServed`.** Tambahkan kabupaten Muara Enim, Lahat, Musi
   Banyuasin, Musi Rawas, PALI, dan Muratara ke schema `TravelAgency` di
   `src/pages/tentang-kami.astro`. Jangan tambahkan kecamatan sebelum rutenya
   benar-benar dilayani.
3. **Tambahkan `mentions` pada BlogPosting.** Untuk artikel tambang, daftarkan
   entitas PTBA, Lawang Kidul, Merapi, Tanah Abang, atau Muratara sesuai isi.
   Ini membantu mesin AI memahami hubungan entitas, bukan sekadar kata kunci.
4. **Direct answer 40-50 kata.** Setiap pilar yang di-enrich wajib punya paragraf
   pembuka yang menjawab langsung: tarif, durasi, jarak, dan titik antar.
5. **Tabel jangkauan.** Satu tabel per pilar berisi kecamatan, estimasi tambahan
   waktu, dan status titik antar. Tabel mudah dikutip AI dan mudah dibaca manusia.

### 9b. Setelah Artikel Terbit

1. Perbarui `public/llms.txt` dan `public/llms-full.txt` dengan bagian "Kawasan
   tambang yang dilayani" dan tautan artikel yang sudah benar-benar terbit.
2. Tambahkan bagian "Carter ke site tambang" di halaman `/rental` yang
   menautkan artikel sewa mobil dan pilar terkait.
3. Daftarkan pilar Muratara di `ROUTE_BLOG_MAP` dua arah setelah artikel pilarnya ditulis.
4. Jangan menambahkan slug draft ke `llms.txt`. Berkas itu selalu publik.

---

## 10. Urutan Kerja dan Ukuran Keberhasilan

Urutan yang disarankan:

1. Perbaikan schema dan `areaServed`, karena harga, durasi, dan jadwal sudah
   disamakan.
2. Tulis pilar Muratara pada slot 2026-12-26. Rute sudah live, artikelnya belum
   ada, jadi ini yang paling mendesak.
3. Tulis tiga artikel non-rute pada slot 2026-12-27 sampai 2026-12-29 sesuai
   urutan di bagian 7d. Slot 4 hanya jalan bila verifikasi berita selesai.
4. Enrich pilar Tanjung Enim, Muara Enim, dan Lahat. Tidak ada URL baru dan
   tidak memakai slot antrean.
5. Enrich pilar PALI, Bayung Lencir, Sungai Lilin, dan artikel carter Muara
   Enim.
6. Enrich pilar Musi Rawas hanya setelah mitra Muara Kelingi dan BTS Ulu
   dikonfirmasi.
7. Audit 60 hari.

Ukuran keberhasilan:

- 60 hari: tayangan klaster tambang naik minimal 30 persen dibanding baseline
  28 hari sebelum pekerjaan dimulai.
- 90 hari: minimal tiga kata kunci B2B masuk 20 besar, misalnya "carter mobil
  tambang palembang" dan "sewa mobil ke site tambang".
- Minimal satu pilar kecamatan menerima klik dari kata kunci baru, bukan hanya
  tayangan.
- Chat WhatsApp yang menyebut site atau perusahaan tambang dicatat manual untuk
  mengukur kualitas trafik, bukan hanya volume.

Aturan berhenti: jika artikel baru tidak mendapat 50 tayangan dalam 60 hari,
jangan buat artikel sejenis. Gabungkan isinya ke pilar induk dan perkuat tautan
internal. Jangan menambah halaman kecamatan baru hanya karena ada daftar kata
kunci.

---

## 11. Keputusan yang Menunggu Pemilik

1. **Mitra untuk Muara Kelingi, BTS Ulu, dan Tanah Abang.** Kalau tidak ada
   mitra, jangan buat pilar. Cukup sebut sebagai area konsultasi.
2. **Apakah artikel jalan khusus batubara dilanjutkan?** Artikel ini butuh
   verifikasi berita dan bisa cepat kedaluwarsa. Kalau tidak ingin mengambil
   risiko itu, ganti dengan panduan kunjungan kerja ke mess dan site tambang.
3. **Gambar artikel Muratara.** Artikel pilar butuh gambar sendiri di
   `/img/travel-palembang-muratara-rawas-ilir-nibung.webp`, terpisah dari
   gambar rute.
4. **Prioritas bisnis.** Rekomendasi: dahulukan carter dan perjalanan dinas
   karena nilainya lebih tinggi daripada mengejar 20 kata kunci kecamatan
   bervolume rendah.

---

## 12. Sumber yang Perlu Dicek Saat Menulis

- Kementerian ESDM, penawaran hilirisasi batubara kepada China:
  https://www.esdm.go.id/en/media-center/news-archives/indonesia-tawarkan-hilirisasi-batubara-kepada-tiongkok
- Republika, ICEE 2026 dan kerja sama energi batubara China-Indonesia:
  https://republika.co.id/berita//teyeua456/icee-2026-membuka-jendela-baru-kerja-sama-energi-batu-bara-china%E2%80%93indonesia
- Antara Sumsel, pemberitaan September 2026 tentang kewajiban jalan khusus
  angkutan batubara dan proyek jalan layang di Desa Darmo. Cari ulang di
  sumsel.antaranews.com saat menulis, jangan memakai tautan lama yang sudah
  bergeser.
- Data rute dan tarif internal: `src/content/rute/*.md`
- Aturan brand dan penulisan: `SUMBER-PENGETAHUAN.md`
- Koridor dan geografi: `PENGETAHUAN-KORIDOR-RUTE.md`

Catatan: tautan berita dipakai untuk verifikasi konteks, bukan untuk dikutip
mentah di artikel. Setiap klaim kebijakan wajib dicek ulang pada saat menulis.
