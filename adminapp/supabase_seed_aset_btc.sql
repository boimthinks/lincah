-- ============================================================
-- Lincah Travel Admin - Migrasi Modul Aset BTC (data awal)
-- Sumber: riwayat order Convert Binance, 18 pembelian 13-30 Nov 2026
--
-- Jalankan SETELAH supabase_migration_aset.sql.
-- OPSIONAL: lewati bila data akan diinput manual lewat aplikasi,
-- atau bila akan memakai AsetPage.pushLocalToSupabase() dari Console.
--
-- Aman diulang: baris yang sama (tanggal + USDT + BTC) dilewati.
-- ============================================================

INSERT INTO public.aset_btc (tanggal, jumlah_usdt, jumlah_btc)
SELECT v.tanggal, v.jumlah_usdt, v.jumlah_btc
FROM (VALUES
  ('2026-11-13'::date,  3::numeric, 0.00004355::numeric),
  ('2026-11-13'::date,  3::numeric, 0.00004366::numeric),
  ('2026-11-14'::date,  3::numeric, 0.00004384::numeric),
  ('2026-11-15'::date,  3::numeric, 0.00004617::numeric),
  ('2026-11-16'::date,  3::numeric, 0.00004592::numeric),
  ('2026-11-17'::date,  3::numeric, 0.00004592::numeric),
  ('2026-11-18'::date,  3::numeric, 0.00004602::numeric),
  ('2026-11-19'::date,  6::numeric, 0.00009553::numeric),
  ('2026-11-20'::date,  3::numeric, 0.00004818::numeric),
  ('2026-11-20'::date,  4::numeric, 0.00006659::numeric),
  ('2026-11-21'::date,  3::numeric, 0.00005262::numeric),
  ('2026-11-22'::date,  3::numeric, 0.00004951::numeric),
  ('2026-11-23'::date,  3::numeric, 0.00004896::numeric),
  ('2026-11-24'::date,  3::numeric, 0.00004943::numeric),
  ('2026-11-25'::date,  3::numeric, 0.00004966::numeric),
  ('2026-11-28'::date,  3::numeric, 0.00005016::numeric),
  ('2026-11-29'::date,  3::numeric, 0.00005118::numeric),
  ('2026-11-30'::date,  3::numeric, 0.00004961::numeric)
) AS v(tanggal, jumlah_usdt, jumlah_btc)
WHERE NOT EXISTS (
  SELECT 1 FROM public.aset_btc a
  WHERE a.tanggal     = v.tanggal
    AND a.jumlah_usdt = v.jumlah_usdt
    AND a.jumlah_btc  = v.jumlah_btc
);

-- Hasil yang diharapkan:
--   18 baris | 58 USDT | 0.00092651 BTC | rata-rata 62.600,51 USDT per BTC

-- Verifikasi:
-- SELECT COUNT(*) AS baris, SUM(jumlah_usdt) AS total_usdt, SUM(jumlah_btc) AS total_btc
-- FROM public.aset_btc;
