/**
 * Tabel tarif dinamis untuk artikel markdown.
 *
 * Markdown tidak bisa mengimpor komponen Astro, jadi artikel menulis penanda
 * HTML komentar yang lolos proses render, lalu diganti di sini:
 *
 *   <!--tarif grup="sumsel-selatan" urut="harga" kolom="harga"-->
 *   <!--tarif hanya="prabumulih,sekayu,baturaja"-->
 *   <!--tarif tabel-->            seluruh rute dari Palembang, urut harga
 *
 * Atribut yang didukung: grup, hanya, urut (harga|nama), kolom (harga|lengkap).
 */
import { koridor } from './tarif';

interface Opsi {
  grup?: string;
  hanya?: string;
  urut?: 'harga' | 'nama';
  kolom?: 'harga' | 'lengkap';
}

const rp = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

function parseAtribut(teks: string): Opsi {
  const opsi: Opsi = {};
  for (const m of teks.matchAll(/(\w+)\s*=\s*"([^"]*)"/g)) {
    const [, kunci, nilai] = m;
    if (kunci === 'grup' || kunci === 'hanya' || kunci === 'urut' || kunci === 'kolom') {
      (opsi as Record<string, string>)[kunci] = nilai;
    }
  }
  return opsi;
}

export function htmlTarifTabel(opsi: Opsi): string {
  const grup = (opsi.grup ?? 'semua').split(',').map((g) => g.trim()).filter(Boolean);
  const hanya = opsi.hanya ? opsi.hanya.split(',').map((s) => s.trim()).filter(Boolean) : null;

  let baris = Object.entries(koridor)
    .filter(([, k]) => k.grup !== 'lintas')
    .map(([slug, k]) => ({ slug, ...k }))
    .filter((k) => grup.includes('semua') || grup.includes(k.grup))
    .filter((k) => !hanya || hanya.includes(k.slug));

  baris = opsi.urut === 'nama'
    ? baris.sort((a, b) => a.nama.localeCompare(b.nama, 'id'))
    : baris.sort((a, b) => a.harga - b.harga || a.nama.localeCompare(b.nama, 'id'));

  const lengkap = opsi.kolom === 'lengkap';
  const kepala = `<tr class="bg-blue-900 text-white"><th class="text-left px-4 py-2.5 font-bold">Tujuan</th><th class="text-left px-4 py-2.5 font-bold">Harga</th><th class="text-left px-4 py-2.5 font-bold">Durasi</th>${lengkap ? '<th class="text-left px-4 py-2.5 font-bold">Jadwal</th>' : ''}</tr>`;

  const isi = baris.map((k, i) => {
    const zebra = i % 2 === 1 ? ' bg-slate-50' : '';
    return `<tr class="border-b border-slate-100${zebra}">`
      + `<td class="px-4 py-2"><a href="/palembang/${k.slug}" class="text-blue-800 font-semibold hover:underline">${k.label}</a></td>`
      + `<td class="px-4 py-2 font-bold text-slate-900 whitespace-nowrap">${rp(k.harga)}</td>`
      + `<td class="px-4 py-2 text-slate-600">${k.durasi}</td>`
      + (lengkap ? `<td class="px-4 py-2 text-slate-600">${k.jadwalTampil}</td>` : '')
      + '</tr>';
  }).join('');

  return `<div class="not-prose overflow-x-auto my-6"><table class="w-full text-sm border-collapse bg-white rounded-lg overflow-hidden shadow-sm"><thead>${kepala}</thead><tbody>${isi}</tbody></table></div>`;
}

/** Ganti semua penanda <!--tarif ...--> pada HTML hasil render markdown. */
export function sisipkanTarifTabel(html: string): string {
  return html.replace(/<!--\s*tarif([^>]*?)-->/g, (_, atribut: string) => {
    // bentuk singkat: <!--tarif tabel-->
    const bersih = atribut.trim();
    if (bersih === 'tabel') return htmlTarifTabel({});
    return htmlTarifTabel(parseAtribut(bersih));
  });
}
