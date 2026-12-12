# Langkah Migrasi Database Supabase

Modul **Aset** butuh tabel `aset_btc`. Modul **Investasi** tidak butuh tabel
apa pun (murni simulasi, tidak menyimpan data).

Hasil pemeriksaan terakhir (30 Nov 2026): tabel `aset_btc` **belum ada** di
Supabase (error `PGRST205`), sedangkan `passengers` sudah ada dan berisi
72 baris.

---

## Langkah 1. Buka SQL Editor

1. Masuk ke https://supabase.com/dashboard
2. Pilih project `wrllosddilihcoqofhdr` (Lincah Travel).
3. Menu kiri: **SQL Editor** lalu **New query**.

## Langkah 2. Jalankan file struktur tabel

1. Buka file `supabase_migration_aset.sql` di folder `adminapp/`.
2. Salin **seluruh** isinya, dari baris pertama sampai terakhir. Jangan mulai
   dari tengah file, `CREATE TABLE` ada di bagian atas.
3. Tempel ke SQL Editor, lalu klik **Run** (atau Ctrl+Enter).
4. Yang benar akan muncul: `Success. No rows returned`. Pesan itu normal.

Yang dibuat: tabel `aset_btc`, 2 index, RLS + policy, dan trigger `updated_at`.
File ini aman dijalankan berulang.

Pastikan tabel sudah ada sebelum lanjut:

```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public' AND table_name = 'aset_btc';
```

Harus muncul satu baris `aset_btc`. Kalau kosong, ulangi Langkah 2.

> **Jangan menggabung Langkah 2 dan Langkah 3 dalam satu Run.** Seed memakai
> `INSERT INTO public.aset_btc`, dan bila tabel belum ada akan gagal dengan
> `ERROR 42P01: relation "public.aset_btc" does not exist`. Jalankan terpisah:
> migrasi dulu, tunggu selesai, baru seed.

## Langkah 3. Masukkan 18 data pembelian (opsional)

Ada dua cara, pilih salah satu.

**Cara A, lewat SQL.** Buka `supabase_seed_aset_btc.sql`, salin, tempel,
lalu Run. File ini melewati baris yang sudah ada, jadi aman diulang.

**Cara B, lewat aplikasi.** Lewati Langkah 3. Buka halaman Aset di aplikasi,
data 18 pembelian otomatis muncul dari mode lokal. Buka Console browser
(F12 > Console), jalankan:

```
AsetPage.pushLocalToSupabase()
```

Data lokal dipindah ke Supabase, lalu dibersihkan dari browser.

## Langkah 4. Verifikasi

Jalankan di SQL Editor:

```sql
SELECT COUNT(*) AS baris,
       SUM(jumlah_usdt) AS total_usdt,
       SUM(jumlah_btc)  AS total_btc
FROM public.aset_btc;
```

Hasil yang benar:

| baris | total_usdt | total_btc |
|---:|---:|---:|
| 18 | 58 | 0.00092651 |

## Langkah 5. Uji di aplikasi

1. Buka aplikasi, masuk dengan token seperti biasa.
2. Halaman **Aset** harus menampilkan 18 pembelian dan tulisan
   "Harga live dari CoinGecko" (bukan lagi mode lokal).
3. Tambah satu pembelian, lalu muat ulang halaman. Baris itu harus tetap ada.
   Kalau tetap ada, data sudah tersimpan di Supabase.
4. Halaman **Investasi** langsung memakai data dari Supabase.

---

## Catatan Keamanan

- Policy tabel terbuka (`USING (true)`), sama seperti tabel lain, karena
  autentikasi dijaga di frontend lewat token. Ini pilihan lama yang konsisten,
  bukan standar yang ideal. Kalau nanti aplikasi dibuka untuk banyak orang,
  policy perlu diperketat.
- Jangan menempel anon key atau service key ke file mana pun di repository.
- Anon key sudah ada di `js/config.js` dan memang begitu caranya bekerja.

## Kalau Ada Masalah

| Gejala | Penyebab | Solusi |
|---|---|---|
| `ERROR 42P01 relation "public.aset_btc" does not exist` | Seed dijalankan sebelum tabel dibuat, atau Langkah 2 belum dieksekusi | Jalankan Langkah 2 dulu sampai muncul `Success. No rows returned`, cek dengan query `information_schema`, baru jalankan Langkah 3 |
| Aplikasi masih mode lokal | Tabel belum dibuat atau belum kebaca | Jalankan ulang Langkah 2, tunggu 1 menit, muat ulang aplikasi |
| `pushLocalToSupabase` gagal | Belum login / tabel belum ada | Pastikan Langkah 2 selesai dan Anda sudah masuk aplikasi |
| Data ganda setelah seed | Seed dijalankan dua kali dengan nilai berbeda | Seed asli melewati duplikat; hapus baris ganda manual lewat Table Editor |
| Angka investasi berbeda | Harga BTC live berubah | Wajar, valuasi aset mengikuti harga pasar |

## File Terkait

| File | Fungsi |
|---|---|
| `supabase_migration_aset.sql` | Struktur tabel `aset_btc` (wajib) |
| `supabase_seed_aset_btc.sql` | 18 data pembelian awal (opsional) |
| `supabase_migration.sql` | Skema tabel lain yang sudah ada sebelumnya |
