import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  User, 
  Phone, 
  MapPin, 
  Navigation, 
  Search,
  Loader2, 
  Send,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Calendar
} from 'lucide-react';

// Konversi tanggal ISO (yyyy-mm-dd) ke tampilan Indonesia (dd/mm/yyyy)
function isoToDdMmYyyy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : '';
}

// Parsing input dd/mm/yyyy menjadi ISO (yyyy-mm-dd), null jika tidak valid
function parseDdMmYyyy(value: string): string | null {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 8) return null;
  const dd = Number(digits.slice(0, 2));
  const mm = Number(digits.slice(2, 4));
  const yyyy = Number(digits.slice(4));
  if (mm < 1 || mm > 12) return null;
  const daysInMonth = new Date(yyyy, mm, 0).getDate();
  if (dd < 1 || dd > daysInMonth) return null;
  return `${digits.slice(4)}-${digits.slice(2, 4)}-${digits.slice(0, 2)}`;
}

interface Route {
  id: string;
  from: string;
  to: string;
  price: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  routes: Route[];
  initialRouteId?: string;
}

const ADMIN_WA = '6281369231893';
const SUPABASE_URL = 'https://wrllosddilihcoqofhdr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndybGxvc2RkaWxpaGNvcW9maGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwMzEzMDgsImV4cCI6MjA5NzYwNzMwOH0.Om4UkzVF0Qobqkva5yZuKu5FSAg8GI00dYUiOaaIsPQ';

export default function BookingModal({
  isOpen,
  onClose,
  routes,
  initialRouteId = '',
  isPage = false,
}: BookingModalProps & { isPage?: boolean }) {
  const [step, setStep] = useState(1);
  const [nama, setNama] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [asal, setAsal] = useState('Palembang');
  const [tujuan, setTujuan] = useState('');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [tanggalDisplay, setTanggalDisplay] = useState(() => isoToDdMmYyyy(new Date().toISOString().split('T')[0]));
  const [jam, setJam] = useState('Pagi');
  const [jumlahPenumpang, setJumlahPenumpang] = useState(1);
  const [alamatJemput, setAlamatJemput] = useState('');
  const [searchMapText, setSearchMapText] = useState('');
  const [isSearchingMap, setIsSearchingMap] = useState(false);
  
  const [lat, setLat] = useState(-2.9908);
  const [lng, setLng] = useState(104.7567);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const mapInstanceRef = useRef<any>(null);
  const markerInstanceRef = useRef<any>(null);

  // Helper to capitalize city names
  const capitalize = (str: string) => 
    str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');

  // Daftar kota asal unik dari seluruh rute
  const asalOptions = Array.from(
    new Set(routes.map((r) => capitalize(r.from)))
  ).sort((a, b) => a.localeCompare(b, 'id'));

  // Rute yang tersedia bergantung pada kota asal yang dipilih
  const availableRoutes = routes.filter((r) => {
    if (r.from.toLowerCase() !== asal.toLowerCase()) return false;
    // Jika asal = Palembang, jangan tampilkan Palembang sebagai tujuan
    if (asal.toLowerCase() === 'palembang' && r.to.toLowerCase() === 'palembang') return false;
    return true;
  });
  const selectedRoute = availableRoutes.find((r) => r.id === tujuan || r.to.toLowerCase() === tujuan.toLowerCase());
  const tarifPerOrang = selectedRoute ? selectedRoute.price : 0;
  const totalTarif = tarifPerOrang * jumlahPenumpang;

  useEffect(() => {
    // Di halaman booking, ambil data rute awal dari URL query params jika ada
    let initialRoute = '';
    if (isPage && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const queryRoute = params.get('route');
      if (queryRoute) {
        initialRoute = queryRoute;
      }
    }
    if (!initialRoute && initialRouteId) {
      initialRoute = initialRouteId;
    }

    if (initialRoute) {
      const matched = routes.find((r) => r.id === initialRoute);
      if (matched) {
        setAsal(capitalize(matched.from));
        setTujuan(matched.id);
      } else {
        setTujuan(initialRoute);
      }
    }
  }, [initialRouteId, isPage]);

  // Sync Leaflet map & marker
  useEffect(() => {
    if (!isPage && (!isOpen || step !== 2)) return;
    if (isPage && step !== 2) return;

    const initMap = () => {
      const L = (window as any).L;
      if (!L) return;

      const container = document.getElementById('map-picker');
      if (!container) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      container.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const map = L.map(container, { scrollWheelZoom: false }).setView([lat, lng], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      const customIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const marker = L.marker([lat, lng], { draggable: true, icon: customIcon }).addTo(map);

      mapInstanceRef.current = map;
      markerInstanceRef.current = marker;

      const updateCoordinates = (newLat: number, newLng: number) => {
        setLat(newLat);
        setLng(newLng);
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${newLat}&lon=${newLng}`)
          .then((res) => res.json())
          .then((data) => {
            if (data && data.display_name) {
              setAlamatJemput(data.display_name);
            }
          })
          .catch((err) => console.warn(err));
      };

      marker.on('dragend', () => {
        const position = marker.getLatLng();
        updateCoordinates(position.lat, position.lng);
      });

      map.on('click', (e: any) => {
        const position = e.latlng;
        marker.setLatLng(position);
        updateCoordinates(position.lat, position.lng);
      });
    };

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => {
      setTimeout(initMap, 300);
    };
    document.body.appendChild(script);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      link.remove();
      script.remove();
    };
  }, [isOpen, step, lat, lng, isPage]);

  const handleSearchMap = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchMapText.trim()) return;

    setIsSearchingMap(true);
    try {
      const query = encodeURIComponent(`${searchMapText.trim()} ${asal}`);
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}`);
      const data = await res.json();

      if (data && data.length > 0) {
        const result = data[0];
        const newLat = parseFloat(result.lat);
        const newLng = parseFloat(result.lon);

        setLat(newLat);
        setLng(newLng);
        setAlamatJemput(result.display_name);

        if (mapInstanceRef.current && markerInstanceRef.current) {
          const L = (window as any).L;
          const newLatLng = new L.LatLng(newLat, newLng);
          mapInstanceRef.current.setView(newLatLng, 15);
          markerInstanceRef.current.setLatLng(newLatLng);
        }
      } else {
        alert(`Lokasi tidak ditemukan di peta ${asal}. Coba kata kunci yang lebih rinci.`);
      }
    } catch (err) {
      console.error('Search map error:', err);
    } finally {
      setIsSearchingMap(false);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolokasi tidak didukung oleh browser Anda.');
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        setLat(userLat);
        setLng(userLng);

        if (mapInstanceRef.current && markerInstanceRef.current) {
          const L = (window as any).L;
          const newLatLng = new L.LatLng(userLat, userLng);
          mapInstanceRef.current.setView(newLatLng, 15);
          markerInstanceRef.current.setLatLng(newLatLng);
        }

        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${userLat}&lon=${userLng}`)
          .then((res) => res.json())
          .then((data) => {
            if (data && data.display_name) {
              setAlamatJemput(data.display_name);
            }
          })
          .catch((err) => console.warn(err));

        setIsGettingLocation(false);
      },
      (error) => {
        console.error(error);
        alert('Gagal mengambil titik GPS.');
        setIsGettingLocation(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!nama.trim() || !whatsapp.trim() || !tujuan || !tanggal || !jam) {
      setErrorMessage('Lengkapi semua kolom wajib (*) terlebih dahulu.');
      return;
    }

    const todayIso = new Date().toISOString().split('T')[0];
    const parsedTanggal = parseDdMmYyyy(tanggalDisplay);
    if (!parsedTanggal) {
      setErrorMessage('Tanggal berangkat tidak valid. Gunakan format tanggal/bulan/tahun, contoh: 26/08/2026.');
      return;
    }
    if (parsedTanggal < todayIso) {
      setErrorMessage('Tanggal berangkat tidak boleh di masa lalu.');
      return;
    }
    setTanggal(parsedTanggal);

    setStep(2);
  };

  // Input tanggal manual dengan format Indonesia dd/mm/yyyy (otomatis beri slash)
  const handleTanggalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    else if (digits.length > 2) formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    setTanggalDisplay(formatted);
    if (digits.length === 0) setTanggal('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!alamatJemput.trim()) {
      setErrorMessage('Alamat / lokasi penjemputan wajib diisi dengan presisi.');
      return;
    }

    setIsSubmitting(true);
    const fullWhatsapp = `62${whatsapp.replace(/^0+/, '').replace(/\D/g, '')}`;
    const rawSeq = Date.now().toString().slice(-6);
    const noNota = `${rawSeq}`;
    const coordString = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;

    const mapsLink = `https://maps.google.com/?q=${coordString.replace(/\s/g, '')}`;
    const waText = `*PEMESANAN LINCAH TRAVEL*
No. Ref: *#${noNota}*

*Data Penumpang:*
- Nama: ${nama.trim()}
- WhatsApp: +${fullWhatsapp}
- Penumpang: ${jumlahPenumpang} Orang

*Detail Perjalanan:*
- Rute: ${asal} ke *${selectedRoute?.to || tujuan}*
- Tanggal: ${tanggal}
- Jadwal: Perjalanan ${jam}
- Alamat Jemput: ${alamatJemput.trim()}
- Koordinat Jemput: ${mapsLink}

Terima kasih!`;

    const waUrl = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(waText)}`;

    // Simpan ringkasan booking untuk halaman terima kasih (harus sebelum navigasi)
    const bookingSummary = {
      noNota,
      nama: nama.trim(),
      whatsapp: fullWhatsapp,
      tujuan: selectedRoute?.to || tujuan,
      tanggal,
      jam,
      jumlahPenumpang,
      alamatJemput: alamatJemput.trim(),
      tarif: totalTarif,
      coordString,
    };
    sessionStorage.setItem('lincah_booking_last', JSON.stringify(bookingSummary));

    // WA harus dibuka SINKRON dalam gesture klik user (sebelum await apa pun),
    // jika dipanggil setelah await fetch maka popup blocker akan memblokir tab WhatsApp.
    // Catatan: jangan pakai fitur 'noopener' di sini karena membuat window.open
    // selalu return null sehingga deteksi popup-blocker menjadi salah.
    const waWindow = window.open('', '_blank');
    if (waWindow) {
      waWindow.opener = null;
      waWindow.location.href = waUrl;
    } else {
      setErrorMessage('Popup WhatsApp diblokir browser. Izinkan popup untuk situs ini lalu coba lagi.');
    }

    try {
      const payload = {
        no_nota: noNota,
        nama: nama.trim(),
        whatsapp: fullWhatsapp,
        dari: asal,
        tujuan: selectedRoute?.to || tujuan,
        tanggal_berangkat: tanggal,
        jam_berangkat: jam,
        tarif: totalTarif,
        jemput: alamatJemput.trim(),
        jumlah_penumpang: jumlahPenumpang,
        status_booking: 'pending',
        status_pembayaran: 'belum_bayar',
        koordinat_jemput: coordString,
      };

      await fetch(`${SUPABASE_URL}/rest/v1/notas`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn(err);
    }

    setIsSubmitting(false);

    // Arahkan ke halaman terima kasih hanya jika WA berhasil dibuka
    if (waWindow) {
      window.location.href = '/booking/terimakasih';
    }
  };

  if (!isPage && !isOpen) return null;

  const contentElement = (
    <div className="relative w-full max-w-2xl bg-white shadow-2xl rounded-none overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      {/* Header Modal */}
      <div className="bg-blue-900 px-6 py-4 flex items-center justify-between text-white border-b border-blue-800">
        <div>
          <h3 className="text-lg font-black uppercase tracking-tight mt-1 text-white">
            Pesan Travel
          </h3>
        </div>
        {!isPage && (
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 transition-colors cursor-pointer"
            aria-label="Tutup Popup"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Step Tabs */}
      <div className="bg-slate-100 px-6 py-2 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 ${
            step === 1 
              ? 'bg-blue-600 text-white border-blue-600' 
              : 'bg-slate-300 text-slate-500 border-slate-300'
          }`}>
            {step === 1 ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>1</span>
              </>
            ) : (
              <span>1</span>
            )}
          </div>
          <span className={`text-sm font-bold uppercase tracking-wide ${
            step === 1 ? 'text-slate-900' : 'text-slate-400'
          }`}>
            Data Penumpang
          </span>
        </div>
        
        <ArrowRight className="w-4 h-4 text-slate-300" />
        
        <div className="flex items-center gap-2">
          <span className={`text-sm font-bold uppercase tracking-wide ${
            step === 2 ? 'text-slate-900' : 'text-slate-400'
          }`}>
            Lokasi
          </span>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 ${
            step === 2 
              ? 'bg-blue-600 text-white border-blue-600' 
              : 'bg-slate-300 text-slate-500 border-slate-300'
          }`}>
            {step === 2 ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>2</span>
              </>
            ) : (
              <span>2</span>
            )}
          </div>
        </div>
      </div>

      {/* Isi Form */}
      <form
        onSubmit={step === 1 ? handleStep1Submit : handleFormSubmit}
        toolname="pesanTiketTravelLincah"
        tooldescription="Pesan tiket travel door-to-door Lincah Travel: isi nama, nomor WhatsApp, asal, tujuan, tanggal, jam, jumlah penumpang, dan alamat penjemputan. Data dikirim ke admin melalui WhatsApp."
        className="p-6 space-y-4 text-left max-h-[80vh] overflow-y-auto"
      >
        {errorMessage && (
          <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold">
            {errorMessage}
          </div>
        )}

        {/* Step 1: Data Penumpang */}
        {step === 1 && (
          <>
            {/* Nama Penumpang */}
            <div>
              <label htmlFor="bk-nama" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                Nama Lengkap / Panggilan <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="bk-nama"
                  name="nama"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Contoh: Rian Hidayat"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 pl-10 pr-3 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            {/* Nomor WhatsApp */}
            <div>
              <label htmlFor="bk-whatsapp" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                Nomor WhatsApp <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 bg-slate-200 border border-r-0 border-slate-300 text-slate-700 font-bold text-sm">
                  +62
                </span>
                <input
                  id="bk-whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="81234567890"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value.replace(/^0+/, '').replace(/\D/g, ''))}
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            {/* Dari & Tujuan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-asal" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Asal
                </label>
                <select
                  id="bk-asal"
                  name="asal"
                  value={asal}
                  onChange={(e) => {
                    setAsal(e.target.value);
                    setTujuan(''); // reset tujuan saat asal berubah
                  }}
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                >
                  {asalOptions.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bk-tujuan" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Tujuan <span className="text-red-500">*</span>
                </label>
                <select
                  id="bk-tujuan"
                  name="tujuan"
                  value={tujuan}
                  onChange={(e) => setTujuan(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                >
                  <option value="">
                    {availableRoutes.length > 0 ? '-- Pilih Tujuan --' : '-- Tidak ada rute --'}
                  </option>
                  {availableRoutes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {capitalize(r.to)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tanggal & Jam */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-tanggal" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Tanggal Berangkat <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="bk-tanggal"
                    name="tanggal"
                    type="text"
                    inputMode="numeric"
                    required
                    autoComplete="off"
                    placeholder="DD/MM/YYYY"
                    value={tanggalDisplay}
                    onChange={handleTanggalChange}
                    className="w-full bg-slate-50 border border-slate-300 pl-3 pr-11 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  {/* Overlay kalender native: klik area kanan untuk memilih dari popup kalender */}
                  <input
                    type="date"
                    name="tanggalKalender"
                    aria-label="Pilih tanggal dari kalender"
                    value={tanggal}
                    min={new Date().toISOString().split('T')[0]}
                    tabIndex={-1}
                    onChange={(e) => {
                      const iso = e.target.value;
                      if (iso) {
                        setTanggal(iso);
                        setTanggalDisplay(isoToDdMmYyyy(iso));
                      }
                    }}
                    className="absolute right-0 top-0 h-full w-10 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bk-jam" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Jadwal Jam <span className="text-red-500">*</span>
                </label>
                <select
                  id="bk-jam"
                  name="jam"
                  value={jam}
                  onChange={(e) => setJam(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                >
                  <option value="Pagi">Pagi</option>
                  <option value="Siang">Siang</option>
                  <option value="Sore">Sore</option>
                  <option value="Malam">Malam</option>
                </select>
              </div>
            </div>

            {/* Jumlah Penumpang */}
            <div>
              <label htmlFor="bk-jumlah" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                Jumlah Penumpang
              </label>
              <select
                id="bk-jumlah"
                name="jumlahPenumpang"
                value={jumlahPenumpang}
                onChange={(e) => setJumlahPenumpang(parseInt(e.target.value) || 1)}
                className="w-full bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} Orang
                  </option>
                ))}
              </select>
            </div>

            {/* Tombol Lanjut */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider py-3 px-4 text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>NEXT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}

        {/* Step 2: Lokasi Penjemputan */}
        {step === 2 && (
          <>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="bk-cari-lokasi" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Peta Titik Jemput <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={isGettingLocation}
                  className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-blue-700 hover:text-blue-900 bg-blue-50 px-2 py-1 border border-blue-200 cursor-pointer disabled:opacity-50"
                >
                  <Navigation className="w-3 h-3 text-blue-600" />
                  <span>Gunakan Lokasi GPS Saya</span>
                </button>
              </div>

              <div className="flex gap-1.5 mb-2">
                <input
                  id="bk-cari-lokasi"
                  name="cariLokasi"
                  type="text"
                  aria-label={`Cari lokasi atau jalan di ${asal}`}
                  placeholder={`Cari lokasi/jalan di ${asal}...`}
                  value={searchMapText}
                  onChange={(e) => setSearchMapText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSearchMap();
                    }
                  }}
                  className="flex-1 bg-slate-50 border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
                />
                <button
                  type="button"
                  onClick={handleSearchMap}
                  disabled={isSearchingMap}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  {isSearchingMap ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Search className="w-3.5 h-3.5" />
                      <span>Cari</span>
                    </>
                  )}
                </button>
              </div>
              
              <div 
                id="map-picker" 
                className="w-full h-80 border border-slate-300 bg-slate-100 z-10 relative mb-2"
              ></div>

              <textarea
                id="bk-alamat"
                name="alamatJemput"
                required
                rows={3}
                aria-label="Detail alamat penjemputan"
                placeholder="Detail alamat penjemputan (cth: Nomor rumah, patokan)..."
                value={alamatJemput}
                onChange={(e) => setAlamatJemput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 p-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-blue-700"
              />
            </div>

            {/* Tombol Kembali & Kirim */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold uppercase tracking-wider py-3 px-4 text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Kembali</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider py-3 px-4 text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Kirim Booking...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>BOOKING</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );

  if (isPage) {
    return (
      <div className="w-full flex justify-center">
        {contentElement}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      {contentElement}
    </div>
  );
}


