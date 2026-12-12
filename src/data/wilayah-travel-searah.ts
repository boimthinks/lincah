/**
 * Data wilayah koridor Travel Searah (ride sharing) lintas Sumatera - Jawa.
 *
 * Dipakai oleh form /ride-sharing untuk autocomplete kota asal dan tujuan.
 * Daftar ini mengikuti koridor operasional mitra: Sumatera Utara -> Riau ->
 * Sumatera Barat -> Jambi -> Sumatera Selatan -> Lampung -> Banten, DKI
 * Jakarta, Jawa Barat.
 *
 * Aturan: jangan menambah kota di luar koridor tanpa konfirmasi pemilik,
 * karena form yang menerima rute tak terlayani hanya menghasilkan permintaan
 * yang tidak bisa dipenuhi admin.
 */

export interface WilayahProvinsi {
  provinsi: string;
  kota: string[];
}

export const WILAYAH_TRAVEL_SEARAH: WilayahProvinsi[] = [
  {
    provinsi: 'Sumatera Utara',
    kota: [
      'Kota Medan',
      'Kab. Deli Serdang',
      'Kota Tebing Tinggi',
      'Kab. Serdang Bedagai',
      'Kab. Batu Bara',
      'Kab. Simalungun',
      'Kab. Asahan',
      'Kota Tanjungbalai',
      'Kab. Labuhanbatu Utara',
      'Kab. Labuhanbatu',
      'Kab. Labuhanbatu Selatan',
    ],
  },
  {
    provinsi: 'Riau',
    kota: [
      'Kab. Rokan Hilir',
      'Kota Dumai',
      'Kab. Bengkalis',
      'Kab. Siak',
      'Kota Pekanbaru',
      'Kab. Pelalawan',
      'Kab. Indragiri Hulu',
      'Kab. Indragiri Hilir',
    ],
  },
  {
    provinsi: 'Sumatera Barat',
    kota: [
      'Kota Padang',
      'Kota Bukittinggi',
      'Kota Padang Panjang',
      'Kab. Dharmasraya',
      'Kab. Sijunjung',
    ],
  },
  {
    provinsi: 'Jambi',
    kota: [
      'Kab. Tanjung Jabung Barat',
      'Kota Jambi',
      'Kab. Muaro Jambi',
      'Kab. Bungo',
      'Kab. Merangin',
    ],
  },
  {
    provinsi: 'Sumatera Selatan',
    kota: [
      'Kota Palembang',
      'Kab. Banyuasin',
      'Kab. Musi Banyuasin',
      'Kab. Ogan Ilir',
      'Kab. Ogan Komering Ilir',
    ],
  },
  {
    provinsi: 'Lampung',
    kota: [
      'Kab. Mesuji',
      'Kab. Tulang Bawang Barat',
      'Kab. Lampung Tengah',
      'Kota Bandar Lampung',
      'Kab. Lampung Selatan',
    ],
  },
  {
    provinsi: 'Banten, DKI Jakarta & Jawa Barat',
    kota: [
      'Kota Cilegon',
      'Kab. Serang',
      'Kota Serang',
      'Kab. Tangerang',
      'Kota Tangerang',
      'Jakarta Barat',
      'Jakarta Pusat',
      'Jakarta Selatan',
      'Jakarta Timur',
      'Jakarta Utara',
      'Kota Bekasi',
      'Kab. Bekasi',
      'Kab. Karawang',
      'Kab. Purwakarta',
      'Kab. Bandung Barat',
      'Kota Bandung',
      'Kab. Bandung',
    ],
  },
];

/** Daftar datar seluruh kota/kabupaten, dipakai untuk pencarian autocomplete. */
export const SEMUA_KOTA_TRAVEL_SEARAH: { kota: string; provinsi: string }[] =
  WILAYAH_TRAVEL_SEARAH.flatMap((grup) =>
    grup.kota.map((kota) => ({ kota, provinsi: grup.provinsi }))
  );

/**
 * Cari kota berdasarkan potongan kata, maksimal `batas` hasil.
 * Pencocokan tidak peka huruf besar/kecil dan mengabaikan awalan "Kota"/"Kab.".
 */
export function cariKotaTravelSearah(
  kata: string,
  batas: number = 40
): { kota: string; provinsi: string }[] {
  const q = kata.trim().toLowerCase();
  if (!q) return SEMUA_KOTA_TRAVEL_SEARAH.slice(0, batas);

  const bersih = (teks: string) =>
    teks.toLowerCase().replace(/^(kota|kab\.|kabupaten)\s+/, '');

  const cocok = SEMUA_KOTA_TRAVEL_SEARAH.filter(
    (item) => bersih(item.kota).includes(q) || item.kota.toLowerCase().includes(q)
  );

  // Hasil yang diawali kata kunci ditaruh lebih dulu (mis. "bandung" memunculkan
  // "Kota Bandung" sebelum "Kab. Bandung Barat"). Antara kota dan kabupaten dengan
  // nama sama, kota diprioritaskan karena lebih sering jadi tujuan perjalanan.
  cocok.sort((a, b) => {
    const aAwal = bersih(a.kota).startsWith(q) ? 0 : 1;
    const bAwal = bersih(b.kota).startsWith(q) ? 0 : 1;
    if (aAwal !== bAwal) return aAwal - bAwal;
    const aKab = /^kab\./i.test(a.kota) ? 1 : 0;
    const bKab = /^kab\./i.test(b.kota) ? 1 : 0;
    if (aKab !== bKab) return aKab - bKab;
    return a.kota.localeCompare(b.kota, 'id');
  });

  return cocok.slice(0, batas);
}
