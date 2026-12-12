# Lincah Travel Admin - Agent Instructions

## Project Overview
PWA for tracking Lincah Travel business expenses/income. Vanilla HTML/CSS/JS SPA with Supabase backend. Hosted on shared hosting.

## Tech Stack
- **Frontend:** Vanilla JS (no framework), Tailwind CSS via CDN, Chart.js, Google Material Icons
- **Backend:** Supabase (PostgreSQL + REST API)
- **PWA:** Service Worker + manifest

## Key Files
- `index.html` - Single entry point, loads all JS/CSS
- `js/config.js` - Supabase URL and anon key
- `js/auth.js` - Token authentication (SHA-256 hash)
- `js/app.js` - Main app initialization
- `js/router.js` - SPA hash-based routing
- `js/pages/*.js` - Page components (dashboard, passengers, vendors, expenses, reports, aset, logs, settings)
- `js/components/*.js` - Reusable UI components
- `sw.js` - Service worker (skip Supabase requests, network-first for JS/CSS)
- `supabase_migration.sql` - Database schema
- `supabase_migration_aset.sql` - Schema tabel `aset_btc` (modul Aset)
- `supabase_seed_aset_btc.sql` - 18 data pembelian awal (opsional, aman diulang)
- `MIGRASI-SUPABASE.md` - Langkah migrasi database Supabase (wajib dibaca sebelum deploy)

## Commands
No build step. Open `index.html` or use local server:
```bash
python3 -m http.server 8080
# or
npx serve
```

*Untuk membuka project di browser, jalankan command server di atas lalu akses `http://localhost:8080`.*

## Architecture Notes
- SPA with hash routing (`#/dashboard`, `#/vendors`, etc.)
- All pages render via `document.getElementById('app').innerHTML = ...`
- Authentication: single token `#Sederhana123`, stored as SHA-256 hash in `app_settings` table
- Data flows: pages fetch from Supabase, render to DOM, handle CRUD
- Service worker caches static assets but NOT Supabase API requests

## Supabase
- Project URL and anon key in `js/config.js`
- Database tables: `vendors`, `passengers`, `expenses`, `app_settings`, `activity_logs`, `notas`, `aset_btc`
- RLS enabled but policy allows all (auth enforced at frontend level)
- Token hash auto-initialized on first load

## Modul Aset (Portofolio BTC)
- Halaman `#/aset` (`js/pages/aset.js`), tabel Supabase `aset_btc`.
- Field: `tanggal` (DATE, bisa diubah), `jumlah_usdt`, `jumlah_btc`.
- Harga beli per BTC = `jumlah_usdt / jumlah_btc` (dihitung di frontend, tidak disimpan).
- Harga rata-rata = `SUM(jumlah_usdt) / SUM(jumlah_btc)`.
- Harga BTC diambil dari **CoinGecko** (`api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd`), dengan **cadangan CoinLore** (`api.coinlore.net/api/ticker/?id=90` → `price_usd`) bila CoinGecko menolak (429/rate limit). Binance dan Coinbase terbukti diblokir ISP Indonesia (sertifikat TLS dipotong ke halaman Internet Positif), jadi tidak dipakai. Cache 1 menit di `localStorage` (`lincah_btc_price`), tombol "Harga" untuk refresh manual.
- **Jangan pernah masukkan respons API harga/kurs ke cache service worker.** `sw.js` wajib mengecualikan `coingecko.com`, `coinlore.net`, `er-api.com`, dan `exchangerate-api.com` di handler `fetch`. Sebelum 12 Des 2026 hanya `supabase.co` yang dikecualikan, sehingga respons harga masuk ke cabang *cache-first* dan harga beku selamanya di perangkat yang sudah membuka halaman Aset (gejala: versi live menampilkan harga BTC tidak berubah meski tombol Harga ditekan).
- `PRICE_STALE` (15 menit) menentukan apakah harga masih dianggap live. Bila pengambilan gagal dan cache lebih tua dari itu, label berubah menjadi "Harga tersimpan ... Harga belum bisa diperbarui" dengan tanggal dan jam, bukan pura-pura "live".
- Harga CoinGecko bersifat agregat dengan cache 30-60 detik, jadi ini near-realtime (bukan tick-by-tick), cukup untuk valuasi.
- Laba/rugi = `(harga_sekarang - harga_rata_rata) / harga_rata_rata * 100` persen, nominal = `BTC x harga_sekarang - total modal`.
- Kartu Ringkasan tidak lagi memakai angka besar di atas. Nilai dan laba/rugi sekarang jadi baris di dalam tabel ringkasan: blok `Nilai Sekarang` berisi nilai USDT di baris pertama dan "Rugi/Untung x USDT (y%)" di bawahnya (merah bila rugi, hijau bila untung). Harga Rata-rata dan Harga BTC Sekarang ditampilkan tanpa label `USDT/BTC` dan dibulatkan tanpa desimal lewat `fmtHarga()`.
- Daftar riwayat memakai layout dua kolom gaya Binance: kolom 1 "3 USDT" dengan tanggal `2026-11-30` di bawahnya (tanpa jam, tanpa harga beli), kolom 2 jumlah BTC, kolom 3 hanya ikon pensil (edit). Tidak ada aksi hapus di UI; `AsetPage.confirmDelete('<id>')` masih bisa dipanggil dari Console bila benar-benar perlu.
- Form Catat/Edit Pembelian tampil sebagai popup bottom-sheet (`Modal.show`, sudah slide dari bawah) yang dibuka lewat tombol melayang (FAB `+`, class `.fab`) di kanan bawah. Ikon pensil memanggil `AsetPage.edit(id)` → `AsetPage.openForm(item)`. Simpan lewat `AsetPage.save()` yang memanggil `requestSubmit()` dari tombol modal.

### Kartu Target Jual (estimasi USDT)
- Kartu `Target Jual` di halaman Aset menjawab pertanyaan "kalau saya jual sebagian BTC di harga tertentu, dapat USDT berapa". Default 50% aset di harga 150.000 USD per BTC, bisa diubah lewat tombol **Ubah** (modal `openTargetForm()`).
- Angka yang ditampilkan: BTC yang dijual (`totalBtc x porsi`), sisa BTC, modal porsi yang dijual (`avgPrice x btcDijual`), lalu blok total **Estimasi USDT diterima** (`btcDijual x harga target`) plus untung/rugi nominal dan persen terhadap modal porsi itu.
- Porsi disimpan sebagai **persen**, bukan nominal BTC, supaya angkanya ikut menyesuaikan saat ada pembelian baru. Disimpan di `localStorage` kunci `lincah_aset_target` (`{ porsi, harga }`); bukan data Supabase, karena ini cuma target pribadi.
- Konstanta default: `TARGET_PORSI = 50`, `TARGET_HARGA = 150000`.
- Input harga memakai pemisah ribuan otomatis (`Helpers.formatThousands` / `unformatThousands`), porsi dibatasi 1 sampai 100 persen.
- Estimasi belum memotong biaya jual bursa dan belum memperhitungkan slippage, dan teks di kartu menyatakan hal itu.

### Halaman Aset tidak lagi memuat simulasi
- Kartu Simulasi Valuasi (`#aset-simulation`), `renderSimulation()`, `revenueStats()`, dan `loadPassengers()` sudah **dihapus** dari `aset.js` atas permintaan pemilik. Halaman Aset murni untuk mencatat dan menghitung aset BTC: ringkasan portofolio, harga live, dan riwayat pembelian.
- Semua proyeksi valuasi (aset + pendapatan) dan bagi hasil sekarang hanya ada di halaman Investasi. `aset.js` tidak lagi menyentuh tabel `passengers`.
- `loadKurs()` masih ada karena kurs dipakai bersama (cache `lincah_usd_idr` dibaca halaman Investasi), tetapi tidak lagi memicu render apa pun di halaman Aset.
- Belum ada ringkasan aset di Dashboard (keputusan pemilik, sementara cukup di halaman Aset).

## Modul Investasi (Simulasi Bagi Hasil)
- Halaman `#/investasi` (`js/pages/investasi.js`), kartu menu `savings` "Investasi" di Dashboard. **Halaman ini murni simulasi**: tidak membaca/menulis tabel apa pun, tidak ada daftar investor, tidak ada tombol simpan. Data investor akan dibuat sebagai modul terpisah nanti.
- Sumber data simulasi: `AsetPage.items` (aset BTC) dan tabel `passengers` (`fee_vendor`) yang dimuat sendiri lewat `loadPassengers()` di halaman ini (tidak lagi bergantung pada `AsetPage.passengers`). Harga BTC + kurs memakai cache yang sama (`lincah_btc_price`, `lincah_usd_idr`).
- **Patokan valuasi aset = BTC**, bukan USDT yang disetor: `Proyeksi aset = btcPerDay × 730 × harga BTC × kurs`. Alasannya, jumlah USDT adalah modal beli masa lalu, sedangkan nilai aset hari ini mengikuti jumlah BTC yang dipegang dikali harga pasar. Rumus USDT lama sudah dihapus dari kode.
- `Proyeksi pendapatan = feePerDay × 730` (hari kalender, tanggal penumpang pertama sampai terakhir). Label di kartu sengaja ringkas: "Proyeksi aset" dan "Proyeksi pendapatan".
- Blok **Total valuasi** hanya berisi label dan nominal. Rincian "Rp X dari BTC + Rp Y dari pendapatan" dan baris asumsi kurs/harga BTC sudah dihapus atas permintaan pemilik, jadi jangan ditambahkan lagi.
- Pemilihan porsi **Persen** (chip 10/20/30/40/50, maksimum 50%) atau **Rupiah** (nominal bebas; porsi = nominal ÷ valuasi). Nominal yang menghasilkan porsi di atas 50% ditolak dan input menampilkan batas maksimumnya.
- Bagi hasil diambil dari **pendapatan penumpang saja**, bukan dari BTC. `perHari = feePerDay × porsi`, `perBulan = perHari × 30` (asumsi 30 hari). Bagi hasil dibayar berjalan mengikuti pendapatan riil, tetapi **berhenti otomatis setelah total diterima = 100% modal investor**. Total pembayaran tidak pernah melebihi modal.
- **Jadwal pembayaran bersifat perkiraan, bukan angka flat.** Asumsi kenaikan pendapatan per bulan diatur lewat konstanta `InvestasiPage.PERTUMBUHAN = 3` (persen). Setiap bulan pembayaran dikalikan `(1 + PERTUMBUHAN/100)`, sehingga cap 100% tercapai lebih cepat (contoh porsi 10%: 30 bulan 11 hari, bukan 48 bulan seperti versi flat). Tanggal hanya ditampilkan untuk 24 bulan pertama; setelah itu kolom tanggal kosong karena terlalu jauh untuk dipercaya. Teks di kartu menegaskan angka sebenarnya mengikuti pendapatan riil bulan berjalan.
- `bulanPenuh` = jumlah baris jadwal dikurangi 1 (baris terakhir adalah pembayaran tersisa yang dipotong). `sisaHari` dihitung dari sisa saldo dibagi tarif harian bulan terakhir. Helper `addMonth()` mencegah tanggal 29-31 melompati bulan.

### Mode Uji Lokal (localStorage)
- Jika query ke `aset_btc` gagal (tabel belum dibuat), halaman otomatis masuk mode lokal: data dibaca/ditulis ke `localStorage` kunci `lincah_aset_btc`, CRUD tidak menyentuh Supabase.
- Saat pertama dibuka dan data lokal masih kosong, 18 transaksi uji (riwayat Convert Binance 13-30 Nov 2026) otomatis di-seed ke localStorage. Penanda seed: `lincah_aset_seed_v1`.
- Tidak ada panel/banner mode uji di UI. Untuk memindahkan data lokal ke Supabase setelah tabel dibuat, jalankan di Console browser:
  `AsetPage.pushLocalToSupabase()` — baris yang sudah ada dilewati (dibandingkan lewat tanggal + jumlah USDT + jumlah BTC), data lokal dihapus setelah berhasil.

## Gotchas
- Service worker version is in `sw.js` `CACHE_NAME`. Increment when deploying changes.
- `sw.js` skips caching for `supabase.co` hostname - do NOT cache API responses.
- Number inputs use thousand separators (dots) via `Helpers.formatThousands()` / `Helpers.unformatThousands()`
- All card list titles/subtitles use `text-transform: uppercase` via CSS
- WhatsApp links auto-normalize phone numbers (08xx -> 628xx)
- Delete flow: edit form shows "Hapus" button, closes form, then shows confirmation dialog
- Deploy langsung dari folder `adminapp/` ini lewat `deploy_admin.py` (lihat bagian Deployment).

## Deployment
- **Target produksi:** `https://plg.web.id/lincah/` → folder server `/home/apitowpc/plg.web.id/lincah` (cPanel DomaiNesia, addon domain `plg.web.id`).
- **Cara deploy:** jalankan dari folder ini:
  ```bash
  python3 deploy_admin.py --dry-run   # cek koneksi + target
  python3 deploy_admin.py             # backup -> upload -> ekstrak -> verifikasi
  ```
  Skrip `deploy_admin.py` khusus aplikasi admin ini (bukan Astro `dist/`). Alurnya: backup folder server jadi `lincah-backup-<stamp>.zip`, zip 41 file project (mengecualikan `pack.zip`, file backup milik owner, `MIGRASI-SUPABASE.md`, dan skrip ini), upload, ekstrak menimpa, hapus zip sementara, lalu verifikasi `index.html`, `sw.js`, `js/pages/aset.js`, `js/pages/investasi.js`, `js/router.js`.
- **Jangan pakai skill `cpanel-domainesia`** untuk project ini; skill itu khusus Astro `dist/`.
- Kredensial cPanel dibaca dari `/home/abah/.config/opencode/credentials/domainesia-cpanel.json`. Jangan menyalin password/token ke file project.
- Setiap deploy menaikkan `CACHE_NAME` di `sw.js` (sekarang `lincah-travel-v42`) agar service worker lama diganti.
- **Riwayat deploy:** 12 Des 2026 (`lincah-backup-20261212-171731.zip`) menambah kartu Target Jual; (`lincah-backup-20261212-164707.zip`) memperbaiki cache harga BTC. 30 Nov 2026, backup `lincah-backup-20261130-165131.zip`, isi server 11 halaman (sudah termasuk `aset.js` dan `investasi.js`). Deploy kedua 30 Nov 2026 (`lincah-backup-20261130-165704.zip`) membawa grafik 30 hari.

## Grafik Dashboard
- Kartu "Pendapatan 30 Hari Terakhir" (`js/pages/dashboard.js` → `loadMonthChart()` + `renderDayRatio()`) menggantikan grafik 7 hari lama. Sumbu X = tanggal (1..31), satu batang per hari.
- Warna batang: **hijau** hari dengan pendapatan tertinggi, **merah** hari terendah yang ada pendapatannya, **biru** hari biasa, **abu-abu** hari tanpa pendapatan.
- Di bawah grafik ada daftar **rata-rata pendapatan per hari** (Senin sampai Minggu) berupa bar horizontal. Rata-rata memakai 30 hari sebagai penyebut, jadi hari tanpa pendapatan ikut menurunkan angka. Inilah yang menjawab hari apa pendapatan banyak dan hari apa sedikit.
- Tanggal dihitung dengan `dateKey()` (tanggal lokal), bukan `toISOString()`, supaya tidak bergeser satu hari karena zona UTC.
- `Charts.bar()` sekarang meneruskan `dataIndex` ke `tooltipFormat(nilai, index)`, dipakai untuk menampilkan tanggal lengkap di tooltip.