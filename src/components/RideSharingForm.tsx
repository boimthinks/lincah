import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  Package,
  Phone,
  Search,
  Send,
  Users,
  User,
  Car,
  Navigation,
} from 'lucide-react';
import {
  SEMUA_KOTA_TRAVEL_SEARAH,
  cariKotaTravelSearah,
} from '../data/wilayah-travel-searah';

const ADMIN_WA = '6281369231893';

type JenisLayanan = 'kursi' | 'carter' | 'paket';

interface KotaPilihan {
  kota: string;
  provinsi: string;
}

const LABEL_LAYANAN: Record<JenisLayanan, string> = {
  kursi: 'Penumpang Perorangan (Nebeng / Per Kursi)',
  carter: 'Carter 1 Unit (Private Drop-Off Searah)',
  paket: 'Titip Paket Kilat / Dokumen',
};

/** Selisih WIB (UTC+7) terhadap UTC. */
const OFFSET_WIB_MS = 7 * 60 * 60 * 1000;

/**
 * Tanggal di zona WIB (UTC+7) dalam bentuk YYYY-MM-DD, digeser `selisihHari`.
 *
 * Patokan "hari ini" harus tanggal Indonesia, bukan tanggal lokal perangkat
 * pengunjung atau UTC. Waktu sekarang digeser ke UTC+7 lalu komponen UTC-nya
 * dibaca, sehingga hasilnya sama dengan tanggal WIB di perangkat mana pun.
 */
function tanggalIndonesia(selisihHari = 0): string {
  const sekarangWib = new Date(Date.now() + OFFSET_WIB_MS);
  const d = new Date(
    Date.UTC(
      sekarangWib.getUTCFullYear(),
      sekarangWib.getUTCMonth(),
      sekarangWib.getUTCDate() + selisihHari
    )
  );
  return d.toISOString().slice(0, 10);
}

/**
 * Tanggal keberangkatan terdekat yang boleh dipilih, yaitu dua hari setelah
 * tanggal hari ini menurut WIB (H-2).
 *
 * Aturan layanan nebeng: unit kiriman butuh waktu untuk dicocokkan admin, jadi
 * pemesanan hari ini dan besok (H-1) tidak dilayani. Batas atas sengaja tidak
 * dipasang karena unit bisa dicarikan untuk tanggal jauh ke depan.
 */
function tanggalTerdekat(): string {
  return tanggalIndonesia(2);
}

/**
 * Mencari kota yang isinya persis sama dengan teks. Dipakai saat rute datang
 * dari query parameter atau saat pengguna menekan Enter tanpa memilih opsi.
 * Bila teks hanya mirip (mis. "Jakarta" padahal daftar berisi "Jakarta
 * Selatan"), fungsi ini mengembalikan null; teksnya tetap ditampilkan sebagai
 * kata kunci pencarian agar pengguna memilih wilayah yang tepat.
 */
function cocokkanKotaPersis(teks: string): KotaPilihan | null {
  const q = teks.trim().toLowerCase();
  if (!q) return null;
  const langsung = SEMUA_KOTA_TRAVEL_SEARAH.find(
    (item) => item.kota.toLowerCase() === q
  );
  if (langsung) return langsung;
  const tanpaAwalan = SEMUA_KOTA_TRAVEL_SEARAH.find(
    (item) =>
      item.kota.toLowerCase().replace(/^(kota|kab\.)\s+/, '') ===
      q.replace(/^(kota|kab\.)\s+/, '')
  );
  return tanpaAwalan ?? null;
}

interface AutocompleteProps {
  id: string;
  label: string;
  nilai: string;
  onPilih: (kota: KotaPilihan | null) => void;
  placeholder: string;
  ikon: React.ReactNode;
  wajib?: boolean;
  /** Teks awal yang belum tentu cocok dengan daftar kota. Dipakai saat rute
   *  datang dari query parameter yang masih umum, mis. "Jakarta" padahal
   *  daftar hanya punya "Jakarta Selatan", "Jakarta Barat", dan seterusnya.
   *  Teksnya tetap tampil sebagai kata kunci pencarian, pengguna memilih
   *  wilayah yang tepat dari dropdown. */
  teksAwal?: string;
  /** Kota yang tidak boleh dipilih, yaitu kota yang sudah dipakai kolom lain.
   *  Asal dan tujuan tidak boleh sama. */
  dilarang?: string | null;
  /** Rujukan ke elemen input, dipakai untuk menyorot kolom yang bermasalah. */
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

function KotaAutocomplete({
  id,
  label,
  nilai,
  onPilih,
  placeholder,
  ikon,
  wajib = false,
  teksAwal = '',
  dilarang = null,
  inputRef,
}: AutocompleteProps) {
  const [teks, setTeks] = useState(nilai || teksAwal);
  // Bila yang datang hanya kata kunci umum (mis. "Jakarta"), daftar pilihan
  // langsung dibuka supaya pengguna melihat wilayah mana saja yang tersedia.
  const [terbuka, setTerbuka] = useState(Boolean(teksAwal && !nilai));
  const [sorot, setSorot] = useState(0);
  const bungkusRef = useRef<HTMLDivElement>(null);
  const terakhirRef = useRef(nilai || teksAwal);

  useEffect(() => {
    // Hanya menimpa teks bila ada nilai baru dari luar (kota terpilih, atau
    // kata kunci rute dari query parameter). Isian yang sedang diketik
    // pengguna tidak boleh dihapus sendiri oleh efek ini.
    const luar = nilai || teksAwal;
    if (luar && luar !== terakhirRef.current) {
      terakhirRef.current = luar;
      setTeks(luar);
      // Kata kunci umum seperti "Jakarta" belum tentu ada di daftar, jadi
      // langsung tampilkan pilihan wilayah yang tersedia.
      if (!nilai && teksAwal) setTerbuka(true);
    }
  }, [nilai, teksAwal]);

  useEffect(() => {
    const tutup = (e: MouseEvent) => {
      if (bungkusRef.current && !bungkusRef.current.contains(e.target as Node)) {
        setTerbuka(false);
      }
    };
    document.addEventListener('mousedown', tutup);
    return () => document.removeEventListener('mousedown', tutup);
  }, []);

  const hasil = useMemo(() => {
    const daftar = cariKotaTravelSearah(teks, 40);
    // Kota yang sudah dipakai kolom lain dibuang dari pilihan, supaya asal dan
    // tujuan mustahil diisi wilayah yang sama.
    if (!dilarang) return daftar;
    return daftar.filter((item) => item.kota !== dilarang);
  }, [teks, dilarang]);

  const pilih = (item: KotaPilihan) => {
    if (dilarang && item.kota === dilarang) return;
    setTeks(item.kota);
    onPilih(item);
    setTerbuka(false);
  };

  const tanganiPerubahan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setTeks(v);
    setTerbuka(true);
    setSorot(0);
    if (v.trim() === '') onPilih(null);
  };

  const tanganiKeyboard = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!terbuka && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setTerbuka(true);
      return;
    }
    if (!terbuka) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSorot((s) => Math.min(s + 1, hasil.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSorot((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter') {
      if (hasil[sorot]) {
        e.preventDefault();
        pilih(hasil[sorot]);
      }
    } else if (e.key === 'Escape') {
      setTerbuka(false);
    }
  };

  return (
    <div className="relative" ref={bungkusRef}>
      <label
        htmlFor={id}
        className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
      >
        {ikon}
        {label} {wajib && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={terbuka}
          aria-controls={`${id}-opsi`}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={placeholder}
          value={teks}
          onChange={tanganiPerubahan}
          onFocus={() => setTerbuka(true)}
          onKeyDown={tanganiKeyboard}
          className="w-full bg-slate-50 border border-slate-300 pl-9 pr-9 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        {nilai && (
          <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 pointer-events-none" />
        )}
      </div>

      {terbuka && hasil.length > 0 && (
        <ul
          id={`${id}-opsi`}
          role="listbox"
          className="absolute z-30 mt-1 w-full max-h-64 overflow-y-auto bg-white border border-slate-200 shadow-xl"
        >
          {hasil.map((item, idx) => (
            <li key={`${item.provinsi}-${item.kota}`} role="option" aria-selected={idx === sorot}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pilih(item)}
                onMouseEnter={() => setSorot(idx)}
                className={`w-full text-left px-3 py-2.5 text-sm border-b border-slate-100 last:border-0 transition-colors ${
                  idx === sorot ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="font-bold block">{item.kota}</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                  {item.provinsi}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {terbuka && hasil.length === 0 && teks.trim() !== '' && (
        <div className="absolute z-30 mt-1 w-full bg-white border border-amber-200 shadow-xl px-3 py-3 text-xs text-amber-800 font-semibold">
          {dilarang && teks.trim() === dilarang
            ? 'Kota ini sudah dipakai di kolom satunya. Pilih kota lain supaya rute tidak bolak-balik di tempat.'
            : 'Wilayah ini belum ada di daftar koridor. Tulis nama kota terdekat, admin akan cek titik jemput yang memungkinkan.'}
        </div>
      )}
    </div>
  );
}

interface Ringkasan {
  asal: string;
  tujuan: string;
  layanan: JenisLayanan;
  pax: number;
  keteranganPaket: string;
  tanggal: string;
  nama: string;
  whatsapp: string;
}

export default function RideSharingForm() {
  const [asal, setAsal] = useState<KotaPilihan | null>(null);
  const [tujuan, setTujuan] = useState<KotaPilihan | null>(null);
  const [layanan, setLayanan] = useState<JenisLayanan>('kursi');
  const [pax, setPax] = useState(1);
  const [keteranganPaket, setKeteranganPaket] = useState('');
  const [tanggal, setTanggal] = useState<string>(() => tanggalTerdekat());
  const [nama, setNama] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [pesanError, setPesanError] = useState('');
  const [sukses, setSukses] = useState(false);

  // Batas tanggal terdekat dihitung di sisi pengunjung saat halaman dibuka,
  // bukan saat build. Halaman statis bisa berumur beberapa hari, jadi tanggal
  // minimum harus mengikuti tanggal WIB saat ini. Nilainya dipakai untuk
  // atribut `min` dan divalidasi ulang saat submit.
  const [tanggalMin, setTanggalMin] = useState<string>(() => tanggalTerdekat());

  useEffect(() => {
    const minTerkini = tanggalTerdekat();
    setTanggalMin(minTerkini);
    setTanggal((sebelumnya) => (sebelumnya < minTerkini ? minTerkini : sebelumnya));
  }, []);

  // Rujukan ke input asal dan tujuan, dipakai untuk menunjukkan kolom mana yang
  // bertabrakan ketika asal dan tujuan diisi kota yang sama.
  const asalRef = useRef<HTMLInputElement | null>(null);
  const tujuanRef = useRef<HTMLInputElement | null>(null);

  // Teks rute dari query parameter yang belum cocok dengan daftar kota, mis.
  // "Jakarta" (daftar hanya punya "Jakarta Selatan", "Jakarta Barat", ...).
  // Disimpan terpisah agar tetap tampil di kolom sebagai kata kunci pencarian.
  const [kunciAsal, setKunciAsal] = useState('');
  const [kunciTujuan, setKunciTujuan] = useState('');

  // Rujukan ke bagian form, dipakai untuk menggulir otomatis saat halaman
  // dibuka dari tombol "Cari Unit Searah" yang membawa rute di query string.
  const bagianRef = useRef<HTMLElement>(null);

  // Isi otomatis dari URL query params (?asal=Palembang&tujuan=Jakarta&layanan=carter)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qAsal = params.get('asal');
    const qTujuan = params.get('tujuan');
    const qLayanan = params.get('layanan');

    if (qAsal) {
      const k = cocokkanKotaPersis(qAsal);
      if (k) setAsal(k);
      else setKunciAsal(qAsal);
    }
    if (qTujuan) {
      const k = cocokkanKotaPersis(qTujuan);
      if (k) setTujuan(k);
      else setKunciTujuan(qTujuan);
    }
    if (qLayanan) {
      const v = qLayanan.toLowerCase();
      if (v === 'kursi' || v === 'nebeng' || v === 'penumpang') setLayanan('kursi');
      else if (v === 'carter' || v === 'unit' || v === 'private') setLayanan('carter');
      else if (v === 'paket' || v === 'barang' || v === 'dokumen') setLayanan('paket');
    }

    // Datang dari tautan yang sudah membawa rute: gulir langsung ke form supaya
    // pembaca tidak perlu mencari kolom isian sendiri. Ditunda sedikit agar
    // tata letak (termasuk isi dropdown) sudah mantap sebelum digulir.
    if (qAsal || qTujuan || qLayanan || window.location.hash === '#form-ride-sharing') {
      const jeda = window.setTimeout(() => {
        bagianRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
      return () => window.clearTimeout(jeda);
    }
  }, []);

  const formatTanggal = (iso: string) => {
    if (!iso) return '-';
    const [y, m, d] = iso.split('-');
    if (!y || !m || !d) return iso;
    return `${d}/${m}/${y}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPesanError('');
    setSukses(false);

    if (!nama.trim()) {
      setPesanError('Nama lengkap wajib diisi.');
      return;
    }
    const waDigit = whatsapp.replace(/\D/g, '');
    if (waDigit.length < 9) {
      setPesanError('Nomor WhatsApp belum valid. Gunakan format 08xx atau 628xx.');
      return;
    }
    if (!asal) {
      setPesanError('Kota asal wajib dipilih dari daftar wilayah koridor.');
      return;
    }
    if (!tujuan) {
      setPesanError('Kota tujuan wajib dipilih dari daftar wilayah koridor.');
      return;
    }
    if (asal.kota === tujuan.kota) {
      setPesanError(
        `Asal dan tujuan sama-sama ${asal.kota}. Pilih kota tujuan yang berbeda supaya rute Anda punya arah.`
      );
      tujuanRef.current?.focus();
      return;
    }
    if (!tanggal) {
      setPesanError('Tanggal keberangkatan wajib diisi.');
      return;
    }
    const minTerkini = tanggalTerdekat();
    setTanggalMin(minTerkini);
    if (tanggal < minTerkini) {
      setPesanError(
        `Keberangkatan nebeng paling cepat ${formatTanggal(minTerkini)} (H-2, dua hari setelah hari ini WIB). Unit kiriman perlu waktu untuk dicocokkan admin.`
      );
      return;
    }
    if (layanan === 'paket' && !keteranganPaket.trim()) {
      setPesanError('Tuliskan jenis dan ukuran barang yang akan dititipkan.');
      return;
    }

    const ringkasan: Ringkasan = {
      asal: asal.kota,
      tujuan: tujuan.kota,
      layanan,
      pax,
      keteranganPaket: keteranganPaket.trim(),
      tanggal,
      nama: nama.trim(),
      whatsapp: waDigit,
    };

    const muatan =
      layanan === 'paket'
        ? `Isi paket: ${ringkasan.keteranganPaket}`
        : `Jumlah penumpang: ${pax} orang`;

    const teks = `*PERMINTAAN TRAVEL SEARAH (RIDE SHARING)*
_Lincah Travel - lincahtravel.web.id_

*Rute*
- Asal: ${ringkasan.asal}
- Tujuan: ${ringkasan.tujuan}

*Layanan*
- Jenis: ${LABEL_LAYANAN[ringkasan.layanan]}
- ${muatan}

*Jadwal*
- Tanggal: ${formatTanggal(ringkasan.tanggal)}

*Pemesan*
- Nama: ${ringkasan.nama}
- WhatsApp: ${ringkasan.whatsapp}

Mohon info ketersediaan unit, tarif, dan titik jemput yang memungkinkan. Terima kasih.`;

    const waUrl = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(teks)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSukses(true);
  };

  const ringkasRute = asal && tujuan ? `${asal.kota} ke ${tujuan.kota}` : null;

  return (
    <section
      id="form-ride-sharing"
      ref={bagianRef}
      className="py-16 sm:py-20 bg-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1.5 border border-blue-200 mb-3">
            <Navigation className="w-3.5 h-3.5" /> Form Permintaan Unit
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-blue-900 uppercase tracking-tight leading-tight">
            Isi Rute, Admin Cek Unit yang Kosong
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Unit travel searah mengikuti pergerakan mobil kiriman. Isi tanggal dan
            rute Anda, admin akan mengonfirmasi unit yang melintas pada hari itu
            beserta tarif dan titik jemputnya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 shadow-xl bg-white">
          <form
            onSubmit={handleSubmit}
            toolname="mintaNebengTravelLincah"
            tooldescription="Minta nebeng atau sewa unit Lincah Travel: pilih asal, tujuan, jumlah penumpang, dan tanggal keberangkatan paling cepat H-2 (dua hari setelah hari ini menurut WIB); isi nama dan nomor WhatsApp agar admin mengonfirmasi unit dan tarif via WhatsApp."
            className="p-6 sm:p-9 lg:col-span-8 space-y-6"
          >
            {pesanError && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3.5 text-xs font-bold text-red-700">
                {pesanError}
              </div>
            )}
            {sukses && (
              <div className="bg-emerald-50 border-l-4 border-emerald-500 p-3.5 text-xs font-bold text-emerald-800">
                Permintaan siap dikirim. Lanjutkan di WhatsApp admin untuk
                konfirmasi unit dan tarif.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <KotaAutocomplete
                id="asal"
                label="Asal"
                nilai={asal?.kota ?? ''}
                onPilih={setAsal}
                placeholder="Cari kota asal, mis. Palembang"
                ikon={<MapPin className="w-3.5 h-3.5 text-blue-700" />}
                teksAwal={kunciAsal}
                dilarang={tujuan?.kota ?? null}
                inputRef={asalRef}
                wajib
              />
              <KotaAutocomplete
                id="tujuan"
                label="Tujuan"
                nilai={tujuan?.kota ?? ''}
                onPilih={setTujuan}
                placeholder="Cari kota tujuan, mis. Jakarta Selatan"
                ikon={<Navigation className="w-3.5 h-3.5 text-blue-700" />}
                teksAwal={kunciTujuan}
                dilarang={asal?.kota ?? null}
                inputRef={tujuanRef}
                wajib
              />
            </div>

            <div>
              <span className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5">
                Kategori Layanan <span className="text-red-500">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(Object.keys(LABEL_LAYANAN) as JenisLayanan[]).map((jenis) => {
                  const aktif = layanan === jenis;
                  const Ikon = jenis === 'paket' ? Package : jenis === 'carter' ? Car : Users;
                  return (
                    <button
                      key={jenis}
                      type="button"
                      onClick={() => setLayanan(jenis)}
                      aria-pressed={aktif}
                      className={`text-left px-3 py-3 border transition-colors ${
                        aktif
                          ? 'bg-blue-900 border-blue-900 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      <Ikon className={`w-4 h-4 mb-1.5 ${aktif ? 'text-yellow-400' : 'text-blue-700'}`} />
                      <span className="block text-[11px] font-bold leading-snug">{LABEL_LAYANAN[jenis]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {layanan === 'paket' ? (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="keterangan-paket"
                    className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
                  >
                    <Package className="w-3.5 h-3.5 text-blue-700" /> Jenis & Ukuran Barang
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="keterangan-paket"
                    rows={2}
                    value={keteranganPaket}
                    onChange={(e) => setKeteranganPaket(e.target.value)}
                    placeholder="Contoh: dokumen 1 map, atau kardus 40x30x30 cm. Muatan maksimal setara satu bangku penumpang."
                    className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="pax"
                    className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
                  >
                    <Users className="w-3.5 h-3.5 text-blue-700" />
                    {layanan === 'carter' ? 'Jumlah Penumpang dalam Unit' : 'Jumlah Kursi'}
                  </label>
                  <select
                    id="pax"
                    name="jumlahPenumpang"
                    value={pax}
                    onChange={(e) => setPax(parseInt(e.target.value, 10) || 1)}
                    className="w-full bg-slate-50 border border-slate-300 px-3 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {layanan === 'carter' ? 'orang' : 'kursi'}
                      </option>
                    ))}
                    {layanan === 'carter' && <option value={7}>7 orang (Hiace)</option>}
                    {layanan === 'carter' && <option value={8}>8 orang (Hiace)</option>}
                  </select>
                  <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed">
                    Untuk rombongan di atas 6 orang, admin mencarikan unit Hiace
                    pada koridor yang sama.
                  </p>
                </div>
              )}

              <div>
                <label
                  htmlFor="tanggal"
                  className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
                >
                  <Calendar className="w-3.5 h-3.5 text-blue-700" /> Tanggal Keberangkatan
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="tanggal"
                  name="tanggal"
                  type="date"
                  min={tanggalMin}
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
                <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed">
                  Paling cepat dua hari setelah hari ini menurut WIB (H-2),{' '}
                  {formatTanggal(tanggalMin)}. Tanggal hari ini dan besok tidak
                  dilayani karena unit perlu dicocokkan admin lebih dulu.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
              <div>
                <label
                  htmlFor="nama"
                  className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
                >
                  <User className="w-3.5 h-3.5 text-blue-700" /> Nama Lengkap
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  autoComplete="name"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Rian Hidayat"
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="whatsapp"
                  className="block text-[11px] font-extrabold uppercase tracking-widest text-slate-600 mb-1.5 flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-700" /> Nomor WhatsApp Aktif
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="0812xxxxxxx"
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-widest text-sm py-4 flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              Kirim Permintaan via WhatsApp
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-slate-500 leading-relaxed text-center">
              Tarif dan ketersediaan unit dikonfirmasi admin setelah permintaan
              masuk. Tidak ada pembayaran di halaman ini.
            </p>
          </form>

          <aside className="bg-blue-950 text-white p-6 sm:p-9 lg:col-span-4 border-t lg:border-t-0 lg:border-l border-blue-900 flex flex-col justify-between">
            <div className="space-y-5">
              <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest block">
                Ringkasan Permintaan
              </span>

              <div className="bg-blue-900/60 border border-blue-800 p-4">
                <span className="text-[10px] text-blue-300 font-bold uppercase block mb-1">
                  Rute
                </span>
                <span className="text-sm font-extrabold text-yellow-300 uppercase leading-snug block">
                  {ringkasRute ?? 'Belum dipilih'}
                </span>
              </div>

              <div className="bg-blue-900/60 border border-blue-800 p-4">
                <span className="text-[10px] text-blue-300 font-bold uppercase block mb-1">
                  Layanan
                </span>
                <span className="text-sm font-bold leading-snug block">
                  {LABEL_LAYANAN[layanan]}
                </span>
              </div>

              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-3 border-b border-blue-900/60 pb-2">
                  <dt className="text-blue-300 font-semibold">Tanggal</dt>
                  <dd className="font-bold text-right">{formatTanggal(tanggal)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-blue-300 font-semibold">
                    {layanan === 'paket' ? 'Muatan' : 'Penumpang'}
                  </dt>
                  <dd className="font-bold text-right">
                    {layanan === 'paket'
                      ? keteranganPaket.trim()
                        ? 'Sudah diisi'
                        : 'Belum diisi'
                      : `${pax} orang`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-blue-900/60">
              <p className="text-[10px] text-blue-200 leading-relaxed">
                Tarif ride sharing dihitung per unit searah, bukan tarif penuh
                carter. Angka pastinya keluar setelah admin menemukan unit yang
                melintas di koridor Anda.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
