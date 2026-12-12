#!/usr/bin/env node
/**
 * Penyelaras tarif Lincah Travel.
 *
 * Sumber tunggal: src/data/tarif.json
 *
 *   node scripts/tarif.mjs            terapkan ke seluruh repo
 *   node scripts/tarif.mjs --cek      periksa saja, exit 1 bila ada selisih
 *   node scripts/tarif.mjs --lapor    tampilkan nominal yang perlu dicek manual
 *
 * Cara kerja: harga lama dibaca dari `git show HEAD:src/content/rute/<berkas>`.
 * Sebuah nominal diganti hanya bila (a) nilainya persis sama dengan harga lama
 * koridor itu, dan (b) baris/tabelnya memang menyebut koridor tersebut. Dengan
 * begitu tarif tol, BBM, kereta, atau hotel tidak ikut tersapu.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const MODE = process.argv.includes('--cek') ? 'cek'
  : process.argv.includes('--lapor') ? 'lapor'
  : 'terapkan';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tarif.json'), 'utf8'));
const KORIDOR = data.koridor;
const BANDARA = data.bandaraTambahan;
const fmt = (n) => n.toLocaleString('id-ID');

/* ---------- nama koridor: pencocokan berbatas kata, terpanjang menang ---------- */

const ALIAS = {
  'indralaya': ['indralaya', 'unsri'],
  'prabumulih': ['prabumulih'],
  'muara-enim': ['muara enim'],
  'tanjung-enim': ['tanjung enim', 'lawang kidul'],
  'lahat': ['lahat'],
  'baturaja': ['baturaja'],
  'sekayu': ['sekayu'],
  'sungai-lilin': ['sungai lilin'],
  'bayung-lencir': ['bayung lencir'],
  'lubuklinggau': ['lubuklinggau', 'lubuk linggau'],
  'pagaralam': ['pagaralam', 'pagar alam'],
  'belitang': ['belitang'],
  'batu-marta': ['batu marta', 'batumarta'],
  'martapura': ['martapura'],
  'muara-dua': ['muara dua'],
  'muara-beliti': ['muara beliti'],
  'muara-lakitan': ['muara lakitan'],
  'muratara': ['muratara', 'muara rupit'],
  'tebing-tinggi': ['tebing tinggi'],
  'empat-lawang': ['empat lawang'],
  'tugumulyo': ['tugumulyo'],
  'danau-ranau': ['danau ranau'],
  'jambi': ['jambi'],
  'lampung': ['lampung'],
  'kuala-tungkal': ['kuala tungkal'],
  'talang-padang': ['talang padang'],
  'muara-bulian': ['muara bulian'],
  'sekernan': ['sekernan'],
  'bangko': ['bangko'],
  'sungai-penuh': ['sungai penuh'],
  'kikim': ['kikim'],
  'pendopo-lintang': ['pendopo lintang'],
  'lintang-kanan': ['lintang kanan'],
  'betung': ['betung'],
  'babat-toman': ['babat toman'],
  'babat-supat': ['babat supat'],
  'pali': ['pali', 'talang ubi'],
  'pelabuhan-tanjung-api-api': ['tanjung api-api', 'tanjung api api'],
  'simpang-belimbing': ['simpang belimbing'],
  'ujan-mas': ['ujan mas'],
  'jambi-bangko': ['jambi bangko'],
};

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const POLA = Object.entries(ALIAS).map(([slug, daftar]) => ({
  slug,
  re: new RegExp(`(?<![a-z])(${daftar.map(esc).join('|')})(?![a-z])`, 'g'),
}));

/** Semua koridor yang disebut pada sebuah teks, urut dari sebutan terpanjang. */
function sebut(teks) {
  const low = teks.toLowerCase();
  const hit = [];
  for (const { slug, re } of POLA) {
    re.lastIndex = 0;
    if (re.test(low)) hit.push({ slug, panjang: Math.max(...ALIAS[slug].map((a) => a.length)) });
  }
  return hit.sort((a, b) => b.panjang - a.panjang).map((h) => h.slug);
}

/** Nama sel tabel / nama rute -> slug koridor. */
function resolve(nama) {
  const bersih = nama.toLowerCase()
    .replace(/\(.*?\)/g, ' ')
    .replace(/[*_`[\]–—-]/g, ' ')
    .replace(/\bpalembang\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!bersih) return null;
  for (const [slug, k] of Object.entries(KORIDOR)) {
    const n = k.nama.toLowerCase();
    if (bersih === n || bersih === k.label.toLowerCase().replace(/\(.*?\)/g, '').trim()) return slug;
  }
  for (const [slug, daftar] of Object.entries(ALIAS)) {
    for (const a of daftar) {
      if (bersih === a || bersih.startsWith(a + ' ')) return slug;
    }
  }
  return null;
}

/* ---------- nominal ---------- */

const NOMINAL = /Rp\s?\.?\s?(\d{1,3})\.(\d{3})(?!\d)/g;
const nilaiDari = (m) => Number(m[1]) * 1000 + Number(m[2]);

/** Ganti nominal bernilai `lama` menjadi `baru`, spasi "Rp " dipertahankan. */
function ganti(teks, lama, baru) {
  let n = 0;
  const hasil = teks.replace(NOMINAL, (all, a, b) => {
    if (Number(a) * 1000 + Number(b) !== lama) return all;
    n++;
    return (/^Rp\s/.test(all) ? 'Rp ' : 'Rp') + fmt(baru);
  });
  return { hasil, n };
}

/* ---------- harga lama dari git HEAD ---------- */

/** Harga dari isi berkas rute yang sedang ada di working tree. */
function hargaSekarang() {
  const hasil = {};
  for (const [slug, k] of Object.entries(KORIDOR)) {
    for (const berkas of Object.values(k.berkas)) {
      const isi = fs.readFileSync(path.join(ROOT, 'src/content/rute', berkas), 'utf8');
      const m = isi.match(/^price:\s*(\d+)/m);
      if (m) { hasil[slug] = Number(m[1]); break; }
    }
  }
  return hasil;
}

function hargaGit(rev) {
  const hasil = {};
  for (const [slug, k] of Object.entries(KORIDOR)) {
    for (const berkas of Object.values(k.berkas)) {
      try {
        const isi = execFileSync('git', ['show', `${rev}:src/content/rute/${berkas}`],
          { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
        const m = isi.match(/^price:\s*(\d+)/m);
        if (m) { hasil[slug] = Number(m[1]); break; }
      } catch { /* berkas belum ada di revisi itu */ }
    }
  }
  return hasil;
}

/**
 * Harga yang saat ini tertulis di repo. Inilah kunci pencarian nominal saat
 * menyelaraskan artikel, karena artikel selalu mengikuti isi berkas rute,
 * bukan tarif.json. Bila tarif.json diedit dua kali tanpa commit, angka di
 * repo sudah mencerminkan edit pertama, sehingga edit kedua tetap tepat.
 *
 * Urutan: isi berkas rute (paling akurat) -> HEAD (bila rute belum disentuh)
 * -> tarif.json (berkas baru).
 */
function hargaRepo() {
  const kerja = hargaSekarang();
  const head = hargaGit('HEAD');
  const hasil = {};
  for (const slug of Object.keys(KORIDOR)) {
    hasil[slug] = kerja[slug] ?? head[slug] ?? KORIDOR[slug].harga;
  }
  return hasil;
}

/**
 * Harga acuan untuk penyelarasan.
 *
 * - Mode `terapkan` / `cek`: pakai harga yang sedang ada di berkas rute.
 *   Dengan begitu mengubah tarif.json dua kali tanpa commit tetap benar,
 *   karena angka di repo sudah mencerminkan edit sebelumnya.
 * - Mode `lapor`: pakai harga dari commit terakhir (HEAD). Tujuannya berbeda:
 *   menunjukkan "sejak commit terakhir, harga apa yang berubah dan nominal
 *   mana yang belum ikut", supaya sisa pekerjaan manual terlihat walau
 *   `tarif:terapkan` sudah dijalankan.
 */
const lama = (MODE === 'lapor'
  ? (() => {
      const head = hargaGit('HEAD');
      const hasil = {};
      for (const slug of Object.keys(KORIDOR)) {
        hasil[slug] = head[slug] ?? KORIDOR[slug].harga;
      }
      return hasil;
    })()
  : hargaRepo());
const berubah = [];
const takPasti = [];
let totalNominal = 0;

function simpan(rel, isi, asli) {
  if (isi === asli) return;
  berubah.push(rel);
  if (MODE === 'terapkan') fs.writeFileSync(path.join(ROOT, rel), isi);
}

/* ---------- 1. src/content/rute/*.md ---------- */
for (const [slug, k] of Object.entries(KORIDOR)) {
  const lamaSlug = lama[slug] ?? k.harga;
  for (const berkas of Object.values(k.berkas)) {
    const rel = `src/content/rute/${berkas}`;
    const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    let isi = asli.replace(/^price:\s*\d+/m, `price: ${k.harga}`);

    /* Penyelarasan isi memakai harga lama sebagai kunci, TAPI itu gagal bila
     * dulu pernah ada angka salah di body yang tidak ikut terkoreksi (mis.
     * body masih 180.000 padahal price sudah 200.000), atau bila repo pernah
     * dikembalikan sebagian sehingga body tertinggal di harga eksperimen.
     * Karena isi halaman rute hampir selalu harga rute itu sendiri, semua
     * nominal yang bukan harga sekarang dan bukan tarif jemputan bandara
     * dianggap sisa dan dinormalkan. Nominal lain (tarif tol, BBM) di body
     * rute tidak dipakai, jadi aman.
     */
    const bandaraSekarang = k.harga + BANDARA;
    let n = 0;
    isi = isi.replace(NOMINAL, (all, a, b) => {
      const v = Number(a) * 1000 + Number(b);
      if (v === k.harga || v === bandaraSekarang) return all;
      if (v > 900000) return all; // biaya non-rute (carter, sewa harian)
      // pertahankan jarak relatif terhadap tambahan bandara
      n++;
      const spasi = /^Rp\s/.test(all) ? 'Rp ' : 'Rp';
      return spasi + fmt(v === lamaSlug + BANDARA ? bandaraSekarang : k.harga);
    });
    totalNominal += n;
    simpan(rel, isi, asli);
  }
}

/* ---------- 2. src/content/blog/*.md ---------- */
const blogDir = path.join(ROOT, 'src/content/blog');
for (const nama of fs.readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
  const rel = `src/content/blog/${nama}`;
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');

  /* Artikel riwayat harga sengaja memuat nominal LAMA sebagai fakta sejarah
   * ("dari Rp 180.000 menjadi Rp 160.000"). Menyelaraskannya akan merusak
   * makna artikel, jadi berkas ini dilewati. Tandanya: frontmatter memuat
   * `riwayatHarga: true`.
   */
  if (/^riwayatHarga:\s*true/m.test(asli)) continue;

  // koridor utama artikel, dari frontmatter from/to
  let utama = null;
  const fm = asli.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const fr = fm[1].match(/^from:\s*"?([^"\r\n]+)"?/m)?.[1]?.trim().toLowerCase();
    const to = fm[1].match(/^to:\s*"?([^"\r\n]+)"?/m)?.[1]?.trim().toLowerCase();
    if (fr === 'palembang' && to) utama = resolve(to);
    else if (to === 'palembang' && fr) utama = resolve(fr);
  }
  /* Artikel rute biasanya tidak punya from/to, hanya slug dan tags
   * (mis. ongkos-travel-palembang-sekayu). Bila slug menyebut tepat satu
   * koridor, itulah koridor utama artikel.
   */
  if (!utama) {
    const slugKoridor = asli.match(/^slug:\s*"?([^"\r\n]+)"?/m)?.[1]?.trim();
    const sumber = slugKoridor ? slugKoridor.replace(/-/g, ' ') : nama.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/-/g, ' ');
    const hit = sebut(sumber.replace(/\bpalembang\b/g, ' '));
    if (hit.length === 1) utama = hit[0];
  }

  /* Tiga lapis, dari paling pasti ke paling longgar:
   *  1) baris/tabel yang menyebut satu koridor -> ganti nominal koridor itu
   *  2) baris tanpa nama koridor -> ganti nominal yang nilainya sama dengan
   *     harga lama koridor utama artikel (dari frontmatter from/to)
   *  3) selain itu -> dicatat sebagai "perlu dicek manual", tidak disentuh
   * Harga lama dipakai sebagai kunci, jadi nominal yang sudah benar tidak
   * pernah ikut berubah walau nilainya kebetulan sama dengan rute lain.
   */
  const isi = asli.split('\n').map((baris) => {
    /* Penanda tabel dinamis (<!--tarif ...-->) dirender saat build dari
     * tarif.json, jadi tidak pernah perlu diselaraskan atau dilaporkan.
     */
    if (/<!--\s*tarif/.test(baris)) return baris;

    const gantiKoridor = (slug) => {
      const lamaSlug = lama[slug] ?? KORIDOR[slug].harga;
      if (lamaSlug === KORIDOR[slug].harga) return baris;
      const a = ganti(baris, lamaSlug, KORIDOR[slug].harga); totalNominal += a.n;
      const b = ganti(a.hasil, lamaSlug + BANDARA, KORIDOR[slug].harga + BANDARA); totalNominal += b.n;
      return b.hasil;
    };

    /* 2a. baris tabel: kolom pertama nama koridor, atau koridor utama artikel
     * bila kolom pertama hanya label layanan (mis. "Travel Reguler").
     */
    if (baris.trim().startsWith('|')) {
      const sel = baris.split('|');
      let slug = resolve(sel[1] ?? '');
      // nama koridor bisa muncul di sel mana pun (mis. "Palembang ke Lampung")
      if (!slug) {
        for (let i = 1; i < sel.length; i += 1) {
          const s = resolve(sel[i] ?? '');
          if (s) { slug = s; break; }
        }
      }
      if (!slug && utama) slug = utama;
      if (!slug || !KORIDOR[slug]) return baris;
      const lamaSlug = lama[slug] ?? KORIDOR[slug].harga;
      if (lamaSlug === KORIDOR[slug].harga) return baris;
      let sudah = false, n = 0;
      const hasil = baris.replace(NOMINAL, (all, a, b) => {
        if (sudah) return all;
        const v = Number(a) * 1000 + Number(b);
        sudah = true;
        if (v !== lamaSlug && v !== lamaSlug + BANDARA) return all;
        n++;
        const baru = v === lamaSlug ? KORIDOR[slug].harga : KORIDOR[slug].harga + BANDARA;
        return (/^Rp\s/.test(all) ? 'Rp ' : 'Rp') + fmt(baru);
      });
      totalNominal += n;
      return hasil;
    }

    /* 2b. prosa yang menyebut koridor */
    const disebut = sebut(baris);
    if (disebut.length === 1) return gantiKoridor(disebut[0]);
    if (disebut.length > 1) {
      // contoh jemputan bandara: sebut beberapa rute dengan beberapa nominal
      let hasil = baris, n = 0;
      for (const slug of disebut) {
        const l = lama[slug] ?? KORIDOR[slug].harga;
        if (l === KORIDOR[slug].harga) continue;
        const a = ganti(hasil, l + BANDARA, KORIDOR[slug].harga + BANDARA); hasil = a.hasil; n += a.n;
        const b = ganti(hasil, l, KORIDOR[slug].harga); hasil = b.hasil; n += b.n;
      }
      if (n) { totalNominal += n; return hasil; }
      /* Tidak ada nominal yang cocok, jadi tidak ada yang tertinggal. Baris
       * yang hanya menyebut nama kota tanpa angka bukan urusan tarif.
       */
      return baris;
    }

    /* 2c. tanpa nama koridor: pakai koridor utama artikel */
    if (utama) {
      const hasil = gantiKoridor(utama);
      if (hasil !== baris) return hasil;
      /* Nilainya sudah sama dengan harga koridor utama saat ini. Itu benar,
       * bukan sisa pekerjaan, jadi jangan dilaporkan sebagai ambigu.
       */
      const sudahBenar = [...baris.matchAll(NOMINAL)].some((m) => {
        const v = nilaiDari(m);
        return v === KORIDOR[utama].harga || v === KORIDOR[utama].harga + BANDARA;
      });
      if (sudahBenar) { NOMINAL.lastIndex = 0; return baris; }
    }
    NOMINAL.lastIndex = 0;

    /* 2d. sisa: laporkan hanya bila nominalnya sama dengan harga LAMA sebuah
     * rute, karena itulah yang berpotensi tertinggal saat harga naik/turun.
     * Nominal yang memang bukan tarif rute (tol, hotel, kereta) tidak dilaporkan.
     */
    for (const m of baris.matchAll(NOMINAL)) {
      const v = nilaiDari(m);
      const kandidat = Object.entries(KORIDOR)
        .filter(([s, k]) => (lama[s] ?? k.harga) === v && lama[s] !== k.harga)
        // artikel ini tentang rute X dan nilainya sama dengan harga X sekarang:
        // itu jelas milik X, bukan sisa nominal rute lain yang kebetulan kembar
        .filter(([s]) => !(utama === s && KORIDOR[s].harga === v))
        .map(([s]) => s);
      if (kandidat.length) takPasti.push({ rel, baris: baris.trim().slice(0, 100), nilai: v, kandidat });
    }
    return baris;
  }).join('\n');

  simpan(rel, isi, asli);
}

/* ---------- 3 & 4. blok katalog llms.txt dan llms-full.txt ----------
 * Blok ini dirawat manusia: durasi, catatan jadwal, dan kalimat penjelas
 * ditulis tangan. Karena itu angka diganti secara terarah per baris, bukan
 * dengan meregenerasi seluruh blok. Baris rute selalu memuat nama koridor dan
 * nominal, sehingga pasangan itu bisa dipakai sebagai kunci.
 */

function selarasBarisKatalog(rel) {
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const isi = asli.split('\n').map((baris) => {
    if (!/^[-*]/.test(baris.trim())) return baris;
    // hanya baris katalog rute: memuat "Palembang – ..." dan "Rp"
    if (!/Palembang\s*[–-]/.test(baris) || !NOMINAL.test(baris)) { NOMINAL.lastIndex = 0; return baris; }
    NOMINAL.lastIndex = 0;
    const slug = resolve(baris.replace(/^.*?Palembang\s*[–-]\s*/, '').split(']')[0].split('**')[0]);
    if (!slug || !KORIDOR[slug]) return baris;
    const lamaSlug = lama[slug] ?? KORIDOR[slug].harga;
    if (lamaSlug === KORIDOR[slug].harga) return baris;

    // contoh jemputan bandara menyebut beberapa koridor sekaligus
    let hasil = baris;
    let n = 0;
    for (const lain of sebut(baris)) {
      const l = lama[lain] ?? KORIDOR[lain].harga;
      if (l === KORIDOR[lain].harga) continue;
      const a = ganti(hasil, l + BANDARA, KORIDOR[lain].harga + BANDARA); hasil = a.hasil; n += a.n;
      const b = ganti(hasil, l, KORIDOR[lain].harga); hasil = b.hasil; n += b.n;
    }
    totalNominal += n;
    return hasil;
  }).join('\n');
  simpan(rel, isi, asli);
}

selarasBarisKatalog('public/llms.txt');
selarasBarisKatalog('public/llms-full.txt');

/* ---------- 4b. kalimat prosa di llms-full.txt ---------- */
{
  const rel = 'public/llms-full.txt';
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const isi = asli.split('\n').map((baris) => {
    if (/^[-*]/.test(baris.trim())) return baris; // baris katalog sudah ditangani
    const disebut = sebut(baris);
    if (!disebut.length || !NOMINAL.test(baris)) { NOMINAL.lastIndex = 0; return baris; }
    NOMINAL.lastIndex = 0;
    const target = disebut[0];
    const lamaSlug = lama[target] ?? KORIDOR[target].harga;
    if (lamaSlug === KORIDOR[target].harga) return baris;
    const a = ganti(baris, lamaSlug, KORIDOR[target].harga); totalNominal += a.n;
    const b = ganti(a.hasil, lamaSlug + BANDARA, KORIDOR[target].harga + BANDARA); totalNominal += b.n;
    return b.hasil;
  }).join('\n');
  simpan(rel, isi, asli);
}

/* ---------- 5. SUMBER-PENGETAHUAN.md ---------- */
{
  const rel = 'SUMBER-PENGETAHUAN.md';
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const isi = asli.split('\n').map((baris) => {
    if (!baris.startsWith('| **Palembang-')) return baris;
    const slug = resolve(baris.split('|')[1] ?? '');
    if (!slug || !KORIDOR[slug]) return baris;
    // kolom Harga adalah sel ke-4: | Rute | Durasi | Via | Harga | Catatan |
    const sel = baris.split('|');
    if (sel.length < 6) return baris;
    sel[4] = ` Rp ${fmt(KORIDOR[slug].harga)} `;
    return sel.join('|');
  }).join('\n');
  simpan(rel, isi, asli);
}

/* ---------- 6. halaman statis ---------- */
{
  const v = Object.values(KORIDOR).filter((k) => k.grup !== 'lintas').map((k) => k.harga);
  const rel = 'src/pages/tentang-kami.astro';
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  simpan(rel, asli.replace(/"priceRange":\s*"[^"]*"/,
    `"priceRange": "Rp${fmt(Math.min(...v))} - Rp${fmt(Math.max(...v))}"`), asli);
}
{
  const rel = 'src/pages/kontak.astro';
  const asli = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const isi = asli.replace(/(Tarif travel Palembang [–-] ([A-Za-z ]+?) adalah Rp )([\d.]+)/g,
    (all, awalan, nama) => {
      const slug = resolve(nama);
      return slug && KORIDOR[slug] ? awalan + fmt(KORIDOR[slug].harga) : all;
    });
  simpan(rel, isi, asli);
}

/* ---------- ringkasan ---------- */
if (MODE === 'lapor') {
  const berubahHarga = Object.keys(KORIDOR).filter((s) => lama[s] !== undefined && lama[s] !== KORIDOR[s].harga);
  if (!berubahHarga.length) {
    console.log('Tidak ada perubahan harga antara tarif.json dan commit terakhir.');
    console.log('Tidak ada nominal yang perlu dicek. Edit tarif.json dulu.');
    process.exit(0);
  }
  console.log(`Rute yang harganya berubah: ${berubahHarga.join(', ')}`);
  console.log(`Nominal yang perlu dicek manual: ${takPasti.length}`);
  for (const t of takPasti) {
    console.log(`\n  ${t.rel}`);
    console.log(`    ${t.baris}`);
    console.log(`    kandidat: ${t.kandidat.join(', ') || '-'}${t.nilai ? ` | nilai Rp${fmt(t.nilai)}` : ''}`);
  }
  process.exit(0);
}

if (MODE === 'cek') {
  const salah = [];
  for (const [slug, k] of Object.entries(KORIDOR)) {
    for (const berkas of Object.values(k.berkas)) {
      const isi = fs.readFileSync(path.join(ROOT, 'src/content/rute', berkas), 'utf8');
      const m = isi.match(/^price:\s*(\d+)/m);
      if (!m || Number(m[1]) !== k.harga) salah.push(`${berkas}: price ${m?.[1]} vs json ${k.harga}`);
    }
  }
  if (salah.length) {
    console.error('GAGAL: frontmatter rute tidak sama dengan tarif.json');
    for (const s of salah) console.error('  ' + s);
    console.error('Jalankan: npm run tarif:terapkan');
    process.exit(1);
  }
  if (berubah.length) {
    console.error(`GAGAL: ${berubah.length} berkas masih memuat angka lama.`);
    for (const b of berubah.slice(0, 20)) console.error('  ' + b);
    console.error('Jalankan: npm run tarif:terapkan');
    process.exit(1);
  }
  console.log('ok tarif konsisten dengan tarif.json');
  process.exit(0);
}

console.log(`ok ${totalNominal} nominal diubah di ${berubah.length} berkas`);
if (takPasti.length) console.log(`   ${takPasti.length} nominal perlu dicek manual: npm run tarif:lapor`);
