# PRD & Instruksi Pengembangan: Fitur Layanan Ride Sharing (`lincahtravel.web.id`)

> **Catatan untuk AI Agent:**
> Dokumen ini adalah spesifikasi lengkap pengembangan fitur **Ride Sharing** pada proyek website **Lincah Travel** berbasis **AstroJS**. Eksekusi tugas ini secara bertahap sesuai instruksi user (jangan membuat seluruh artikel blog sekaligus kecuali diminta secara eksplisit). Pertahankan konsistensi desain, komponen UI, dan arsitektur yang sudah ada pada halaman `/booking` dan `/blog`.

---

## 1. Konsep Bisnis & Arsitektur Sistem

* **Nama Layanan:** Ride Sharing Lincah Travel (Travel Searah / *One-Way Trip*).
* **Konsep Operasional:** Memanfaatkan kapasitas kosong pada unit kendaraan baru / mobil kiriman (*mobil profit*) yang melintas secara reguler maupun terjadwal di koridor **Lintas Sumatera – Jawa (Medan hingga Bandung dan sebaliknya)**.
* **Value Proposition (USP):**
  1. Armada menggunakan unit kendaraan tahun terbaru / kondisi prima.
  2. Tarif jauh lebih hemat dibandingkan carter reguler atau travel antarpulau konvensional karena bersifat searah (*one-way backhaul*).
  3. Melayani penjemputan/pengantaran *door-to-door* di kota-kota yang dilintasi rute utama (tidak harus dari titik ujung ke ujung).
* **Arsitektur SEO & Halaman:**
  * **1 Halaman Aplikasi/Booking Utama (`/ride-sharing`):** Berfungsi sebagai *Money Page* dan form interaktif penampung permintaan (*demand capture*) yang terhubung ke WhatsApp Admin.
  * **Artikel Pendukung Berkala (`/blog/...`):** Artikel panduan perjalanan rute spesifik untuk menjaring kata kunci *long-tail* (contoh: *"Travel Palembang Jakarta Murah dengan Layanan Ride Sharing"*) dan mengarahkan trafik ke `/ride-sharing` menggunakan URL Query Parameters.

---

## 2. Spesifikasi Teknis Halaman Utama (`/ride-sharing`)

Buat halaman baru di `src/pages/ride-sharing.astro` (atau sesuaikan dengan struktur routing AstroJS proyek ini) dengan mengacu pada gaya visual dan UX halaman `/booking`.

### A. Komponen & Struktur Halaman
1. **Hero Section & Value Proposition:**
   * Headline jelas: *Layanan Ride Sharing Antar Kota & Pulau — Hemat, Nyaman dengan Armada Unit Terbaru*.
   * Sub-headline menjelaskan cakupan rute utama (Koridor Medan – Pekanbaru – Jambi – Palembang – Lampung – Jabodetabek – Bandung & sebaliknya).
2. **Aplikasi Form Pemesanan Interaktif (Core Feature):**
   * **Kota/Kabupaten Asal (`origin`):** Input dengan fitur *searchable dropdown / autocomplete* yang memuat daftar seluruh kota/kabupaten di koridor Sumatera–Jawa (lihat Referensi Wilayah di Bagian 4).
   * **Kota/Kabupaten Tujuan (`destination`):** Input *searchable dropdown / autocomplete* yang sama.
   * **Kategori Layanan (`serviceType`):**
     * *Penumpang Perorangan (Nebeng / Per Kursi)*
     * *Carter 1 Unit (Private Drop-Off Searah)*
     * *Titip Paket Kilat / Dokumen*
   * **Jumlah Penumpang / Muatan (`pax`):** Dropdown/Stepper (1–6 orang atau keterangan barang).
   * **Tanggal Keberangkatan (`date`):** Date picker.
   * **Fleksibilitas Jadwal (`flexibility`):** Pilihan radio/select (*Tanggal Pasti* atau *Fleksibel ±2 Hari* — penting karena jadwal mengikuti pergerakan unit pengiriman).
   * **Data Pemesan:** Nama Lengkap (`name`) dan Nomor WhatsApp aktif (`whatsapp`).
   * **Tombol Submit:** Mengarahkan pengguna ke WhatsApp Admin Lincah Travel dengan format pesan terstruktur otomatis yang berisi seluruh isian form.
3. **Logika URL Query Parameters (Wajib untuk Integrasi Blog):**
   * Halaman `/ride-sharing` **harus** membaca parameter URL saat dimuat (menggunakan client-side script ringan atau Astro island):
     * `?asal=Palembang&tujuan=Jakarta` $\rightarrow$ otomatis mengisi field `Kota Asal` dengan "Palembang" dan `Kota Tujuan` dengan "Jakarta".
     * `?layanan=carter` (opsional) $\rightarrow$ otomatis memilih kategori layanan.
   * Tujuannya agar pembaca dari artikel blog langsung mendapatkan form yang sudah terisi sesuai rute yang mereka baca.
4. **Section Edukasi & FAQ ("Cara Kerja Ride Sharing Lincah"):**
   * Penjelasan 3 langkah mudah: *Isi Form Rute $\rightarrow$ Konfirmasi Kecocokan Jadwal Armada oleh Admin $\rightarrow$ Penjemputan Door-to-Door*.
   * FAQ khusus membahas: jenis unit mobil yang digunakan, sistem bagasi, fleksibilitas jadwal keberangkatan, dan keamanan perjalanan.
5. **SEO & Schema Markup:**
   * Pasang JSON-LD Schema (`Service` + `FAQPage` + `BreadcrumbList`) yang menjelaskan cakupan koridor Sumatera–Jawa.
   * Pastikan file `public/llms.txt` (atau endpoint `llms.txt`) diperbarui untuk mencantumkan `/ride-sharing` sebagai layanan resmi Lincah Travel.

---

## 3. Perencanaan & Roadmap Artikel Blog (`/blog`)

Artikel blog dibuat **secara bertahap (tidak sekaligus)**. Setiap artikel harus ditulis dengan gaya informatif, mengutamakan E-E-A-T (pengalaman rute nyata, estimasi jarak, kondisi tol/jalur lintas, titik penyeberangan jika lintas pulau), dan **tidak boleh** sekadar duplikasi templat (*thin content*).

### Standar Wajib Setiap Artikel Rute:
* **Target Kata Kunci Utama:** `Travel [Kota Asal] [Kota Tujuan] Murah dengan Layanan Ride Sharing` (atau variasi naturalnya).
* **Konten Unik per Rute:**
  * Estimasi jarak tempuh (km) dan durasi perjalanan riil.
  * Jalur yang dilalui (misal: Tol Trans Sumatera, Jalintim, penyeberangan Bakauheni–Merak, Tol Cipularang, dll.) beserta kota-kota transit di antaranya.
  * Perbandingan ringkas antara Bus AKAP, Travel Reguler, dan *Ride Sharing* unit baru.
* **Call to Action (CTA) Dinamis:**
  * Minimal 2 tombol/banner CTA (di tengah dan akhir artikel) yang mengarah langsung ke:
    `/ride-sharing?asal=[KotaAsal]&tujuan=[KotaTujuan]`
* **Internal Linking:**
  * Tautkan ke halaman utama `/ride-sharing` dan 2–3 artikel rute terdekat lainnya.

### Tahap 1: Prioritas Utama (Rute Awal Berbasis Palembang)
*AI Agent hanya mengerjakan rute di daftar ini satu per satu saat diminta oleh user:*

1. **Palembang – Jakarta** (`/blog/travel-palembang-jakarta-ride-sharing`)
   * *Konteks Rute:* Via Tol Trans Sumatera (Palembang – Kayu Agung – Terbanggi Besar – Bakauheni), feri Selat Sunda ke Merak, lanjut Tol Tangerang–Merak menuju Jakarta.
2. **Palembang – Bekasi** (`/blog/travel-palembang-bekasi-ride-sharing`)
   * *Konteks Rute:* Koridor lintas pulau menuju gerbang timur Jabodetabek (Cikarang, Tambun, Kota/Kab. Bekasi) via Tol Jakarta–Cikampek.
3. **Palembang – Bandung** (`/blog/travel-palembang-bandung-ride-sharing`)
   * *Konteks Rute:* Lintas pulau penuh via Merak – Jakarta – Tol Cipularang menuju Bandung Raya.
4. **Palembang – Pekanbaru** (`/blog/travel-palembang-pekanbaru-ride-sharing`)
   * *Konteks Rute:* Jalur Lintas Timur Sumatera via Banyuasin – Musi Banyuasin – Jambi – Indragiri Hulu/Hilir – Pelalawan – Pekanbaru.
5. **Palembang – Medan** (`/blog/travel-palembang-medan-ride-sharing`)
   * *Konteks Rute:* Perjalanan lintas Sumatera jarak jauh (±1.350+ km) via Jambi – Pekanbaru – Dumai/Rokan Hilir – Labuhanbatu – Kisaran – Tebing Tinggi – Medan.
6. **Palembang – Dumai** (`/blog/travel-palembang-dumai-ride-sharing`)
   * *Konteks Rute:* Jalintim Sumatera dilanjutkan masuk ruas Tol Pekanbaru–Dumai (Permai).
7. **Palembang – Deli Serdang** (`/blog/travel-palembang-deli-serdang-ride-sharing`)
   * *Konteks Rute:* Fokus pengantaran area penyangga Medan (Lubuk Pakam, Tanjung Morawa, Bandara Kualanamu, Percut Sei Tuan).

### Tahap 2: Rencana Pengembangan Rute Berikutnya (Backlog)
*Dikerjakan setelah Tahap 1 selesai dan terindeks:*
* **Rute Arah Sebaliknya (Return Trips):** Jakarta – Palembang, Bandung – Palembang, Medan – Palembang, Pekanbaru – Palembang.
* **Rute Koridor Sumatera Bagian Utara & Tengah:** Deli Serdang – Pekanbaru, Medan – Pekanbaru, Medan – Jambi, Padang – Bandung, Padang – Jakarta.
* **Rute Jarak Menengah Antar-Provinsi:** Palembang – Jambi, Palembang – Bandar Lampung, Pekanbaru – Jambi, Bandung – Bandar Lampung.

---

## 4. Database Wilayah Cakupan Koridor (Untuk Autocomplete Form)

Gunakan daftar wilayah berikut sebagai data JSON/array pada komponen form `/ride-sharing` agar pengguna dapat memilih titik jemput maupun titik turun di sepanjang jalur lintas:

* **Sumatera Utara:** Kota Medan, Kab. Deli Serdang, Kota Tebing Tinggi, Kab. Serdang Bedagai, Kab. Batu Bara, Kab. Simalungun, Kab. Asahan, Kota Tanjungbalai, Kab. Labuhanbatu Utara, Kab. Labuhanbatu, Kab. Labuhanbatu Selatan.
* **Riau:** Kab. Rokan Hilir, Kota Dumai, Kab. Bengkalis, Kab. Siak, Kota Pekanbaru, Kab. Pelalawan, Kab. Indragiri Hulu, Kab. Indragiri Hilir.
* **Sumatera Barat (Jalur Lintas Tengah):** Kota Padang, Kota Bukittinggi, Kota Padang Panjang, Kab. Dharmasraya, Kab. Sijunjung.
* **Jambi:** Kab. Tanjung Jabung Barat, Kota Jambi, Kab. Muaro Jambi, Kab. Bungo, Kab. Merangin.
* **Sumatera Selatan:** Kab. Musi Banyuasin, Kab. Banyuasin, Kota Palembang, Kab. Ogan Ilir, Kab. Ogan Komering Ilir (Kayu Agung).
* **Lampung:** Kab. Mesuji, Kab. Tulang Bawang Barat, Kab. Lampung Tengah, Kota Bandar Lampung, Kab. Lampung Selatan (Bakauheni).
* **Banten, DKI Jakarta & Jawa Barat:** Kota Cilegon (Merak), Kab. Serang, Kota Serang, Kab. Tangerang, Kota Tangerang, DKI Jakarta (Jakarta Barat, Pusat, Selatan, Timur, Utara), Kota Bekasi, Kab. Bekasi, Kab. Karawang, Kab. Purwakarta, Kab. Bandung Barat, Kota Bandung, Kab. Bandung.

---

## 5. Instruksi Eksekusi untuk AI Agent

1. **Langkah 1 (Fokus Utama Saat Ini):**
   * Bangun halaman `/ride-sharing` (`src/pages/ride-sharing.astro`) beserta komponen form interaktifnya, daftar wilayah *autocomplete*, dukungan URL query parameter (`?asal=...&tujuan=...`), integrasi tombol WhatsApp, dan update `llms.txt`.
   * Pastikan tampilan responsif (*mobile-first*) dan selaras dengan desain `lincahtravel.web.id`.
2. **Langkah 2 (Eksekusi Artikel Bertahap):**
   * Setelah halaman `/ride-sharing` selesai dan diuji, tunggu instruksi user mengenai artikel mana dari **Tahap 1** yang akan ditulis terlebih dahulu.
   * Pastikan komponen blog mendukung sisipan kotak CTA otomatis atau komponen `<RideSharingCTA asal="..." tujuan="..." />` agar konsisten di semua artikel mendatang.