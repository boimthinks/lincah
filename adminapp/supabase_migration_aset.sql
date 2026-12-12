-- ============================================================
-- Lincah Travel Admin - Migrasi Modul Aset BTC (Portofolio BTC)
-- Jalankan di Supabase SQL Editor, sekali saja. Aman diulang.
--
-- Isi:
--   1. Tabel aset_btc (catatan pembelian BTC)
--   2. Index untuk urutan tanggal
--   3. RLS + policy (akses tetap dijaga di level aplikasi/token)
--   4. Trigger updated_at otomatis
--   5. Migrasi data dari localStorage (OPSIONAL, lihat bagian bawah)
-- ============================================================

-- ------------------------------------------------------------
-- 1. Tabel
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.aset_btc (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tanggal     DATE NOT NULL DEFAULT CURRENT_DATE,
  jumlah_usdt NUMERIC(20, 8) NOT NULL CHECK (jumlah_usdt > 0),
  jumlah_btc  NUMERIC(24, 12) NOT NULL CHECK (jumlah_btc > 0),
  catatan     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE  public.aset_btc IS 'Catatan pembelian BTC (Convert USDT -> BTC)';
COMMENT ON COLUMN public.aset_btc.jumlah_usdt IS 'Nilai pembelian dalam USDT';
COMMENT ON COLUMN public.aset_btc.jumlah_btc  IS 'Jumlah BTC yang diterima';

-- ------------------------------------------------------------
-- 2. Index
-- ------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_aset_btc_tanggal    ON public.aset_btc (tanggal DESC);
CREATE INDEX IF NOT EXISTS idx_aset_btc_created_at ON public.aset_btc (created_at DESC);

-- ------------------------------------------------------------
-- 3. RLS
-- Pola sama dengan tabel lain: RLS aktif, tetapi policy terbuka.
-- Autentikasi dijaga di frontend lewat token, bukan di level baris.
-- ------------------------------------------------------------
ALTER TABLE public.aset_btc ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all aset_btc" ON public.aset_btc;
CREATE POLICY "Allow all aset_btc" ON public.aset_btc
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------
-- 4. updated_at otomatis
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_aset_btc_updated_at ON public.aset_btc;
CREATE TRIGGER trg_aset_btc_updated_at
  BEFORE UPDATE ON public.aset_btc
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ------------------------------------------------------------
-- 5. Migrasi data lama (OPSIONAL)
-- Hanya jalankan bila sudah ada data di aplikasi mode lokal.
-- Cara paling aman: buka Console browser di halaman Aset, jalankan
--   AsetPage.pushLocalToSupabase()
-- lalu lewati bagian ini.
--
-- Bila ingin lewat SQL, ambil isi localStorage kunci 'lincah_aset_btc'
-- (DevTools > Application > Local Storage), lalu tempel sebagai VALUES.
-- Baris di bawah hanyalah contoh, hapus tanda komentar bila dipakai.
-- ------------------------------------------------------------
-- INSERT INTO public.aset_btc (tanggal, jumlah_usdt, jumlah_btc)
-- SELECT * FROM (VALUES
--   ('2026-11-30'::date, 3::numeric, 0.00004961::numeric),
--   ('2026-11-29'::date, 3::numeric, 0.00005118::numeric)
-- ) AS v(tanggal, jumlah_usdt, jumlah_btc)
-- WHERE NOT EXISTS (
--   SELECT 1 FROM public.aset_btc a
--   WHERE a.tanggal = v.tanggal
--     AND a.jumlah_usdt = v.jumlah_usdt
--     AND a.jumlah_btc = v.jumlah_btc
-- );

-- ------------------------------------------------------------
-- 6. Verifikasi
-- ------------------------------------------------------------
-- SELECT COUNT(*) AS jumlah_pembelian, SUM(jumlah_usdt) AS total_usdt, SUM(jumlah_btc) AS total_btc
-- FROM public.aset_btc;
--
-- Harus memakai 18 baris: total_usdt 58, total_btc 0.00092651
