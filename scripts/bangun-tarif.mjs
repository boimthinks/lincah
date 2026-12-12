#!/usr/bin/env node
/**
 * Bangun ulang src/data/tarif.json dari sumber yang ada.
 *
 *   node scripts/bangun-tarif.mjs
 *
 * Harga diambil dari src/content/rute/*.md. Label pendek dan jadwal tampil
 * diambil dari public/llms.txt, label panjang dari public/llms-full.txt.
 * Jalankan sekali saat pertama menyiapkan mekanisme ini, atau bila berkas
 * rute ditambah/dihapus. Untuk perubahan harga harian, edit tarif.json
 * langsung lalu jalankan `npm run tarif:terapkan`.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const GRUP = {
  'sumsel-barat-tengah': ['indralaya', 'prabumulih', 'simpang-belimbing', 'muara-enim', 'ujan-mas', 'tanjung-enim', 'lahat', 'kikim', 'muara-beliti', 'lubuklinggau', 'muara-lakitan', 'muratara', 'tebing-tinggi', 'empat-lawang', 'pendopo-lintang', 'lintang-kanan'],
  'sumsel-selatan': ['baturaja', 'batu-marta', 'martapura', 'belitang', 'tugumulyo', 'muara-dua', 'danau-ranau'],
  'wisata': ['pagaralam'],
  'muba': ['betung', 'sekayu', 'babat-toman', 'babat-supat', 'sungai-lilin', 'bayung-lencir'],
  'pali': ['pali'],
  'pesisir': ['pelabuhan-tanjung-api-api'],
  'antarprovinsi': ['lampung', 'talang-padang', 'jambi', 'muara-bulian', 'sekernan', 'kuala-tungkal', 'bangko', 'sungai-penuh'],
  'lintas': ['jambi-bangko'],
};
const grupDari = Object.fromEntries(Object.entries(GRUP).flatMap(([g, ks]) => ks.map((k) => [k, g])));

const JUDUL_GRUP = {
  'sumsel-barat-tengah': 'Koridor Barat & Tengah (Sumatera Selatan)',
  'sumsel-selatan': 'Koridor Selatan & OKU Raya',
  'wisata': 'Koridor Barat Daya (Wisata Alam)',
  'muba': 'Koridor Utara & Musi Banyuasin (Lintas Timur)',
  'pali': 'Koridor Penukal Abab Lematang Ilir (PALI)',
  'pesisir': 'Koridor Tenggara & Pesisir',
  'antarprovinsi': 'Koridor Antar-Provinsi (Jambi & Lampung)',
  'lintas': 'Rute Lintas Kota (Tanpa Palembang)',
};

const baca = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const ambil = (teks, kunci) => teks.match(new RegExp(`^${kunci}: (.+)$`, 'm'))?.[1]?.trim();

/**
 * Dari ["08:00 WIB", "15:00 WIB"] menjadi "08.00, 15.00 WIB".
 * Jam keberangkatan memang selalu dari Palembang, jadi akhiran "WIB" cukup sekali.
 */
function ringkasJadwal(jadwal) {
  const jam = jadwal.map((j) => j.replace(':', '.').replace(/\s*WIB$/i, '').trim());
  return `${jam.join(', ')} WIB`;
}

/* ---------- 1. koridor dari berkas rute ---------- */
const koridor = {};
for (const berkas of fs.readdirSync(path.join(ROOT, 'src/content/rute')).filter((f) => f.endsWith('.md')).sort()) {
  const t = baca(`src/content/rute/${berkas}`);
  const from = ambil(t, 'from');
  const to = ambil(t, 'to');
  const harga = Number(ambil(t, 'price'));
  const durasi = ambil(t, 'duration');
  const jadwal = JSON.parse(ambil(t, 'departureTimes').replace(/'/g, '"'));

  let slug, arah, nama;
  if (from === 'palembang') { slug = to.replace(/ /g, '-'); arah = 'maju'; nama = to; }
  else if (to === 'palembang') { slug = from.replace(/ /g, '-'); arah = 'balik'; nama = from; }
  else { slug = `${from}-${to}`.replace(/ /g, '-'); arah = 'lintas'; nama = to; }

  const e = koridor[slug] ??= {
    nama: nama.replace(/\b\w/g, (c) => c.toUpperCase()),
    label: nama.replace(/\b\w/g, (c) => c.toUpperCase()),
    labelFull: nama.replace(/\b\w/g, (c) => c.toUpperCase()),
    harga, durasi, jadwal,
    jadwalTampil: ringkasJadwal(jadwal),
    jadwalFull: ringkasJadwal(jadwal),
    grup: grupDari[slug] ?? 'lintas',
    berkas: {},
  };
  e.berkas[arah] = berkas;
  if (e.harga !== harga) console.error(`KONFLIK harga ${slug}: ${e.harga} vs ${harga} (${berkas})`);
}

/* ---------- 2. label pendek + jadwal tampil dari llms.txt ---------- */
for (const line of baca('public/llms.txt').split('\n')) {
  const m = line.match(/^- \[Palembang – (.+?)\]\(https:\/\/lincahtravel\.web\.id\/palembang\/([^)]+)\): Rp ([\d.]+) \| (.+?) \| (.+)$/);
  if (!m) continue;
  const [, label, slug, , , sisa] = m;
  if (!koridor[slug]) continue;
  koridor[slug].label = label.trim();
  koridor[slug].jadwalTampil = sisa.trim();
}

/* ---------- 3. label panjang + jadwal panjang dari llms-full.txt ---------- */
for (const line of baca('public/llms-full.txt').split('\n')) {
  const m = line.match(/^- \*\*Palembang – (.+?)\*\*: Tarif Rp [\d.]+ \| Durasi .+? \| Jadwal (.+)$/);
  if (!m) continue;
  const label = m[1].trim();
  const jadwal = m[2].trim().replace(/\.$/, '');
  const dasar = label.split(' (')[0].toLowerCase().replace(/ /g, '-');
  let slug = koridor[dasar] ? dasar : null;
  if (!slug && dasar === 'batu-marta-unit-2') slug = 'batu-marta';
  if (!slug && dasar === 'pelabuhan-tanjung-api-api-taa') slug = 'pelabuhan-tanjung-api-api';
  if (!slug) {
    const cand = Object.entries(koridor).filter(([, k]) => k.nama.toLowerCase() === label.split(' (')[0].toLowerCase());
    if (cand.length === 1) slug = cand[0][0];
  }
  if (!slug) { console.error(`label panjang tidak cocok: ${label}`); continue; }
  koridor[slug].labelFull = label;
  koridor[slug].jadwalFull = jadwal;
}

/* ---------- 4. tambahan bandara ----------
 * Nilainya kebijakan bisnis, bukan data turunan, jadi ditulis eksplisit.
 * Nilai ini dipakai untuk menghitung tarif jemputan Bandara SMB II
 * (tarif reguler + tambahan) di seluruh artikel dan llms-full.txt.
 */
const bandara = 50000;

const out = {
  $skema: 1,
  $keterangan: 'Sumber tunggal tarif. Ubah harga di sini lalu jalankan: npm run tarif:terapkan',
  bandaraTambahan: bandara,
  grup: JUDUL_GRUP,
  koridor: Object.fromEntries(Object.entries(koridor).sort(([a], [b]) => a.localeCompare(b))),
};

fs.writeFileSync(path.join(ROOT, 'src/data/tarif.json'), JSON.stringify(out, null, 2) + '\n');
const kosong = Object.entries(out.koridor).filter(([, k]) => !k.jadwalTampil || !k.jadwalFull);
console.log(`ok ${Object.keys(out.koridor).length} koridor, bandara +${bandara}`);
if (kosong.length) console.log('jadwal kosong:', kosong.map(([s]) => s));
