import data from '../data/tarif.json';

export interface Koridor {
  nama: string;
  label: string;
  harga: number;
  durasi: string;
  jadwal: string[];
  jadwalTampil: string;
  grup: string;
  berkas: Record<string, string>;
}

export const bandaraTambahan: number = data.bandaraTambahan;
export const labelGrup: Record<string, string> = data.grup;
export const koridor = data.koridor as unknown as Record<string, Koridor>;

/** Daftar koridor yang berangkat dari Palembang (dua arah, bukan lintas kota). */
export const koridorPalembang = Object.entries(koridor)
  .filter(([, k]) => k.grup !== 'lintas')
  .map(([slug, k]) => ({ slug, ...k }));

/** Format angka menjadi "Rp 160.000" (tanpa spasi ganda, gaya artikel). */
export function rupiah(nilai: number): string {
  return 'Rp ' + nilai.toLocaleString('id-ID');
}

/** Format ringkas untuk tabel: "160.000" */
export function angka(nilai: number): string {
  return nilai.toLocaleString('id-ID');
}

/** Cari koridor berdasarkan slug atau nama (case-insensitive). */
export function cariKoridor(kunci: string): (Koridor & { slug: string }) | null {
  const q = kunci.toLowerCase().replace(/\s+/g, '-');
  const langsung = koridor[q];
  if (langsung) return { slug: q, ...langsung };
  const nama = Object.entries(koridor).find(
    ([, k]) => k.nama.toLowerCase() === kunci.toLowerCase()
  );
  return nama ? { slug: nama[0], ...nama[1] } : null;
}

/** Tarif jemputan bandara = tarif reguler + biaya tambahan bandara. */
export function hargaBandara(nilai: number): number {
  return nilai + bandaraTambahan;
}

/** Batas bawah dan atas tarif reguler, untuk priceRange di halaman Tentang Kami. */
export function rentangHarga(): { min: number; max: number } {
  const nilai = koridorPalembang.map((k) => k.harga);
  return { min: Math.min(...nilai), max: Math.max(...nilai) };
}
