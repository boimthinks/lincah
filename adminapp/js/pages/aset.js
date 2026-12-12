/* ============================================================
   Lincah Travel Admin - Aset Page (Portofolio BTC)
   ============================================================ */

const AsetPage = {
  items: [],
  price: null,        // { value, source, at }
  editingId: null,
  loadingPrice: false,
  simDays: 730,       // jumlah hari untuk simulasi valuasi
  usdIdr: 16000,      // kurs USD->IDR terakhir (default bila API gagal)
  kurs: null,         // { value, at } kurs USD/IDR live
  loadingKurs: false,
  mode: 'local',      // 'local' (uji, localStorage) | 'supabase'

  PRICE_CACHE_KEY: 'lincah_btc_price',
  PRICE_URL: 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd',
  // Cadangan bila CoinGecko kena rate limit (429) di jaringan pengguna.
  PRICE_URL_FALLBACK: 'https://api.coinlore.net/api/ticker/?id=90',
  PRICE_STALE: 15 * 60 * 1000, // di atas ini harga dianggap basi
  KURS_URL: 'https://open.er-api.com/v6/latest/USD',
  KURS_CACHE_KEY: 'lincah_usd_idr',
  PRICE_MAX_AGE: 60 * 1000, // 1 menit
  KURS_MAX_AGE: 6 * 60 * 60 * 1000, // 6 jam, kurs harian
  LOCAL_KEY: 'lincah_aset_btc',
  // Target jual sebagian aset: 50% BTC di harga 150.000 USD per BTC.
  TARGET_PORSI: 50,          // persen dari total BTC
  TARGET_HARGA: 150000,      // USD per BTC
  TARGET_KEY: 'lincah_aset_target',
  LOCAL_SEED_KEY: 'lincah_aset_seed_v1',

  // Data uji: 18 pembelian dari riwayat Convert Binance (13-30 Nov 2026)
  SEED_ROWS: [
    { tanggal: '2026-11-30', waktu: '2026-11-30T08:11:54', jumlah_usdt: 3, jumlah_btc: 0.00004961 },
    { tanggal: '2026-11-29', waktu: '2026-11-29T17:25:21', jumlah_usdt: 3, jumlah_btc: 0.00005118 },
    { tanggal: '2026-11-28', waktu: '2026-11-28T16:11:27', jumlah_usdt: 3, jumlah_btc: 0.00005016 },
    { tanggal: '2026-11-25', waktu: '2026-11-25T05:31:32', jumlah_usdt: 3, jumlah_btc: 0.00004966 },
    { tanggal: '2026-11-24', waktu: '2026-11-24T13:40:33', jumlah_usdt: 3, jumlah_btc: 0.00004943 },
    { tanggal: '2026-11-23', waktu: '2026-11-23T06:14:10', jumlah_usdt: 3, jumlah_btc: 0.00004896 },
    { tanggal: '2026-11-22', waktu: '2026-11-22T07:56:02', jumlah_usdt: 3, jumlah_btc: 0.00004951 },
    { tanggal: '2026-11-21', waktu: '2026-11-21T10:45:04', jumlah_usdt: 3, jumlah_btc: 0.00005262 },
    { tanggal: '2026-11-20', waktu: '2026-11-20T22:46:53', jumlah_usdt: 4, jumlah_btc: 0.00006659 },
    { tanggal: '2026-11-20', waktu: '2026-11-20T07:49:33', jumlah_usdt: 3, jumlah_btc: 0.00004818 },
    { tanggal: '2026-11-19', waktu: '2026-11-19T09:52:37', jumlah_usdt: 6, jumlah_btc: 0.00009553 },
    { tanggal: '2026-11-18', waktu: '2026-11-18T06:46:27', jumlah_usdt: 3, jumlah_btc: 0.00004602 },
    { tanggal: '2026-11-17', waktu: '2026-11-17T06:49:47', jumlah_usdt: 3, jumlah_btc: 0.00004592 },
    { tanggal: '2026-11-16', waktu: '2026-11-16T07:29:12', jumlah_usdt: 3, jumlah_btc: 0.00004592 },
    { tanggal: '2026-11-15', waktu: '2026-11-15T11:06:30', jumlah_usdt: 3, jumlah_btc: 0.00004617 },
    { tanggal: '2026-11-14', waktu: '2026-11-14T08:13:55', jumlah_usdt: 3, jumlah_btc: 0.00004384 },
    { tanggal: '2026-11-13', waktu: '2026-11-13T15:24:52', jumlah_usdt: 3, jumlah_btc: 0.00004366 },
    { tanggal: '2026-11-13', waktu: '2026-11-13T15:18:56', jumlah_usdt: 3, jumlah_btc: 0.00004355 }
  ],

  /* ---------------- Format & Parse ---------------- */

  parseNum(value) {
    if (value === null || value === undefined) return 0;
    let s = String(value).trim().replace(/\s/g, '');
    if (!s) return 0;
    s = s.replace(/,/g, '.');
    const firstDot = s.indexOf('.');
    if (firstDot !== -1) {
      s = s.slice(0, firstDot + 1) + s.slice(firstDot + 1).replace(/\./g, '');
    }
    s = s.replace(/[^0-9.]/g, '');
    return Number(s) || 0;
  },

  fmtUsdt(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' USDT';
  },

  fmtBtc(n) {
    const num = Number(n) || 0;
    return num.toFixed(8);
  },

  fmtPrice(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  },

  // Harga BTC dibulatkan ke Rupiah-an (tanpa desimal) agar ringkas dibaca.
  fmtHarga(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('id-ID', { maximumFractionDigits: 0 });
  },

  fmtUsdtShort(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('id-ID', { maximumFractionDigits: 2 });
  },

  fmtPercent(n) {
    const num = Number(n) || 0;
    const abs = Math.abs(num).toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return (num >= 0 ? '+' : '-') + abs + '%';
  },

  todayLocal() {
    const d = new Date();
    const pad = v => String(v).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  },

  escapeHtml(text) {
    return String(text === null || text === undefined ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  /* ---------------- Penyimpanan lokal (mode uji) ---------------- */

  readLocal() {
    try {
      const raw = localStorage.getItem(this.LOCAL_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (err) {
      console.error('Baca data lokal gagal:', err);
      return [];
    }
  },

  writeLocal(items) {
    localStorage.setItem(this.LOCAL_KEY, JSON.stringify(items));
  },

  sortItems(items) {
    return [...items].sort((a, b) => {
      const ta = String(a.tanggal || '');
      const tb = String(b.tanggal || '');
      if (ta !== tb) return tb.localeCompare(ta);
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
  },

  seedLocalIfEmpty() {
    if (this.readLocal().length > 0) return;
    if (localStorage.getItem(this.LOCAL_SEED_KEY)) return;

    const rows = this.SEED_ROWS.map((r, i) => ({
      id: `local-seed-${i + 1}`,
      tanggal: r.tanggal,
      jumlah_usdt: r.jumlah_usdt,
      jumlah_btc: r.jumlah_btc,
      catatan: 'Data uji (riwayat Binance)',
      created_at: r.waktu,
      updated_at: r.waktu
    }));

    this.writeLocal(rows);
    localStorage.setItem(this.LOCAL_SEED_KEY, '1');
    console.log(`Seed lokal: ${rows.length} transaksi dimasukkan ke localStorage (${this.LOCAL_KEY}).`);
  },

  /* ---------------- Render ---------------- */

  async render() {
    return `
      ${Navbar.render({ title: 'Aset', subtitle: 'Portofolio BTC' })}
      <div class="main-content">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${Icon.render('account_balance_wallet')} Ringkasan Portofolio</h3>
            <button class="btn btn-secondary" style="padding: 8px 12px; font-size: 12px;"
              onclick="AsetPage.loadPrice(true)">
              ${Icon.render('refresh')} Harga
            </button>
          </div>
          <div class="balance-breakdown" id="aset-summary"></div>
          <p id="aset-price-info" style="font-size: 11px; color: var(--gray-400); margin: 10px 0 0; line-height: 1.5;">
            Mengambil harga BTC...
          </p>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${Icon.render('flag')} Target Jual <span id="aset-target-label" style="font-size: 12px; font-weight: 500; color: var(--gray-400); text-transform: none; margin-left: 4px;"></span></h3>
            <button class="btn btn-secondary" style="padding: 8px 12px; font-size: 12px;"
              onclick="AsetPage.openTargetForm()">
              ${Icon.render('edit')} Ubah
            </button>
          </div>
          <div class="balance-breakdown" id="aset-target"></div>
          <p id="aset-target-info" style="font-size: 11px; color: var(--gray-400); margin: 10px 0 0; line-height: 1.5;"></p>
        </div>

        <div class="section-header">
          <h2 class="section-title">${Icon.render('history')} Riwayat Pembelian</h2>
        </div>
        <div class="card" id="aset-list"></div>
      </div>

      <button class="fab" onclick="AsetPage.openForm()" aria-label="Catat Pembelian">
        ${Icon.render('add')}
      </button>

      ${BottomNav.render('dashboard')}
    `;
  },

  /* ---------------- Target Jual ---------------- */

  getTarget() {
    const def = { porsi: this.TARGET_PORSI, harga: this.TARGET_HARGA };
    try {
      const raw = localStorage.getItem(this.TARGET_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const porsi = Number(parsed && parsed.porsi);
      const harga = Number(parsed && parsed.harga);
      return {
        porsi: porsi > 0 && porsi <= 100 ? porsi : def.porsi,
        harga: harga > 0 ? harga : def.harga
      };
    } catch (err) {
      return def;
    }
  },

  saveTarget(porsi, harga) {
    localStorage.setItem(this.TARGET_KEY, JSON.stringify({ porsi, harga }));
  },

  renderTarget() {
    const box = document.getElementById('aset-target');
    const info = document.getElementById('aset-target-info');
    const label = document.getElementById('aset-target-label');
    if (!box) return;

    const { totalBtc, avgPrice } = this.totals();
    const target = this.getTarget();

    if (label) {
      label.textContent = `(${this.fmtUsdtShort(target.porsi)}% di ${this.fmtHarga(target.harga)})`;
    }

    if (totalBtc <= 0) {
      box.innerHTML = `
        <div class="summary-row">
          <span class="summary-label">Belum ada aset BTC</span>
          <span class="summary-value">-</span>
        </div>
      `;
      if (info) info.textContent = 'Catat pembelian BTC dulu agar estimasi target jual bisa dihitung.';
      return;
    }

    const jualBtc = totalBtc * (target.porsi / 100);
    const sisaBtc = totalBtc - jualBtc;
    const hasilUsdt = jualBtc * target.harga;
    const modalPorsi = avgPrice * jualBtc;
    const selisih = hasilUsdt - modalPorsi;
    const selisihPct = modalPorsi > 0 ? (selisih / modalPorsi) * 100 : 0;
    const warna = selisih >= 0 ? 'var(--success)' : 'var(--danger)';

    box.innerHTML = `
      <div class="summary-row">
        <span class="summary-label">BTC yang dijual (${this.fmtUsdtShort(target.porsi)}%)</span>
        <span class="summary-value">${this.fmtBtc(jualBtc)} BTC</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Sisa BTC dipegang</span>
        <span class="summary-value">${this.fmtBtc(sisaBtc)} BTC</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Modal porsi yang dijual</span>
        <span class="summary-value">${this.fmtUsdt(modalPorsi)}</span>
      </div>

      <div class="summary-total" style="margin-top: 4px;">
        <div class="summary-row" style="border: none; padding: 0;">
          <span class="summary-label">Estimasi USDT diterima</span>
          <span class="summary-value">${this.fmtUsdt(hasilUsdt)}</span>
        </div>
        <div style="font-size: 12px; font-weight: 600; margin-top: 4px; color: ${warna};">
          ${selisih >= 0 ? 'Untung' : 'Rugi'} ${this.fmtUsdt(Math.abs(selisih))} (${this.fmtPercent(selisihPct)}) dari modal porsi
        </div>
      </div>
    `;

    if (info) {
      info.textContent = `Hitungan: ${this.fmtUsdtShort(target.porsi)}% x ${this.fmtBtc(totalBtc)} BTC x ${this.fmtHarga(target.harga)} USD. Belum termasuk biaya jual di bursa, dan angka real bisa bergeser mengikuti likuiditas saat order dieksekusi.`;
    }
  },

  openTargetForm() {
    const target = this.getTarget();
    Modal.show({
      title: 'Target Jual',
      content: `
        <div class="form-group">
          <label class="form-label">Porsi BTC yang dijual (%)</label>
          <input type="number" id="target-porsi" class="form-input" min="1" max="100" step="0.1"
            value="${target.porsi}" placeholder="50">
          <p style="font-size: 11px; color: var(--gray-400); margin: 6px 0 0;">Isi 1 sampai 100. Default 50%.</p>
        </div>
        <div class="form-group">
          <label class="form-label">Harga jual per BTC (USD)</label>
          <input type="text" id="target-harga" class="form-input" inputmode="numeric"
            value="${Helpers.formatThousands(target.harga)}" placeholder="150.000">
          <p style="font-size: 11px; color: var(--gray-400); margin: 6px 0 0;">Dalam USD, bukan Rupiah. Titik pemisah ribuan otomatis.</p>
        </div>
      `,
      buttons: [
        { text: 'Batal', className: 'btn-secondary', onclick: (close) => close() },
        { text: 'Simpan', className: 'btn-primary', onclick: (close) => {
            const porsiEl = document.getElementById('target-porsi');
            const hargaEl = document.getElementById('target-harga');
            const porsi = Number(String(porsiEl.value).replace(',', '.'));
            const harga = Helpers.unformatThousands(hargaEl.value);

            if (!(porsi > 0 && porsi <= 100)) {
              Toast.error('Porsi harus antara 1 dan 100 persen');
              return;
            }
            if (!(harga > 0)) {
              Toast.error('Harga jual harus lebih dari 0');
              return;
            }

            this.saveTarget(porsi, harga);
            close();
            this.renderTarget();
            Toast.success('Target jual diperbarui');
          }
        }
      ]
    });

    const hargaEl = document.getElementById('target-harga');
    if (hargaEl) {
      hargaEl.addEventListener('input', () => {
        hargaEl.value = Helpers.formatThousands(hargaEl.value);
      });
    }
  },

  /* ---------------- Data ---------------- */

  async loadData() {
    this.seedLocalIfEmpty();

    const { data, error } = await db
      .from('aset_btc')
      .select('*')
      .order('tanggal', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Tabel aset_btc belum siap, memakai localStorage:', error.message || error);
      this.mode = 'local';
      this.items = this.sortItems(this.readLocal());
      return;
    }

    this.mode = 'supabase';
    this.items = data || [];
  },

  totals() {
    const totalUsdt = this.items.reduce((s, i) => s + Number(i.jumlah_usdt || 0), 0);
    const totalBtc = this.items.reduce((s, i) => s + Number(i.jumlah_btc || 0), 0);
    const avgPrice = totalBtc > 0 ? totalUsdt / totalBtc : 0;
    return { totalUsdt, totalBtc, avgPrice };
  },

  stats() {
    const { totalUsdt, totalBtc, avgPrice } = this.totals();
    const count = this.items.length;

    const dates = this.items
      .map(i => String(i.tanggal || '').slice(0, 10))
      .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort();

    let spanDays = 0;
    let startDate = '';

    if (dates.length > 0) {
      startDate = dates[0];
      const a = new Date(dates[0] + 'T00:00:00');
      const b = new Date(dates[dates.length - 1] + 'T00:00:00');
      spanDays = Math.round((b - a) / 86400000) + 1;
    }

    // Dasar hitung: hari kalender. Beli 3 kali sehari tetap dihitung 1 hari,
    // dan hari tanpa pembelian ikut masuk penyebut.
    const baseDays = Math.max(spanDays, 1);

    return {
      count,
      startDate,
      endDate: dates.length > 0 ? dates[dates.length - 1] : '',
      spanDays,
      activeDays: new Set(dates).size,
      txPerDay: count > 0 ? count / baseDays : 0,
      usdtPerDay: count > 0 ? totalUsdt / baseDays : 0,
      btcPerDay: count > 0 ? totalBtc / baseDays : 0,
      avgUsdtPerTx: count > 0 ? totalUsdt / count : 0,
      avgBtcPerTx: count > 0 ? totalBtc / count : 0,
      totalUsdt,
      totalBtc,
      avgPrice
    };
  },

  renderSummary() {
    const { totalUsdt, totalBtc, avgPrice } = this.totals();
    const summary = document.getElementById('aset-summary');
    if (!summary) return;

    const livePrice = this.price ? Number(this.price.value) : 0;
    const currentValue = livePrice > 0 ? totalBtc * livePrice : 0;
    const pl = currentValue - totalUsdt;
    const plPct = totalUsdt > 0 ? (pl / totalUsdt) * 100 : 0;
    const hasPl = livePrice > 0 && totalBtc > 0;
    const plColor = pl >= 0 ? 'var(--success)' : 'var(--danger)';

    const plText = hasPl
      ? `${pl >= 0 ? 'Untung' : 'Rugi'} ${this.fmtUsdt(Math.abs(pl))} (${this.fmtPercent(plPct)})`
      : 'Laba/rugi belum bisa dihitung';

    summary.innerHTML = `
      <div class="summary-row">
        <span class="summary-label">Total Modal</span>
        <span class="summary-value">${this.fmtUsdt(totalUsdt)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Total BTC</span>
        <span class="summary-value">${this.fmtBtc(totalBtc)} BTC</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Harga Rata-rata</span>
        <span class="summary-value">${avgPrice > 0 ? this.fmtHarga(avgPrice) : '-'}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Harga BTC Sekarang</span>
        <span class="summary-value">${livePrice > 0 ? this.fmtHarga(livePrice) : '-'}</span>
      </div>

      <div class="summary-total" style="margin-top: 4px;">
        <div class="summary-row" style="border: none; padding: 0;">
          <span class="summary-label">Nilai Sekarang</span>
          <span class="summary-value">${livePrice > 0 ? this.fmtUsdt(currentValue) : '-'}</span>
        </div>
        <div style="font-size: 12px; font-weight: 600; margin-top: 4px; color: ${hasPl ? plColor : 'var(--gray-400)'};">
          ${plText}
        </div>
      </div>

      <div class="summary-row" style="margin-top: 4px;">
        <span class="summary-label">Jumlah Pembelian</span>
        <span class="summary-value">${this.items.length} kali</span>
      </div>
    `;
  },

  renderList() {
    const list = document.getElementById('aset-list');
    if (!list) return;

    if (this.items.length === 0) {
      list.innerHTML = Cards.emptyState('savings', 'Belum ada catatan pembelian BTC');
      return;
    }

    let html = `
      <div class="aset-head">
        <span>Pembelian</span>
        <span>BTC</span>
        <span></span>
      </div>
    `;

    this.items.forEach(item => {
      const usdt = Number(item.jumlah_usdt || 0);
      const btc = Number(item.jumlah_btc || 0);
      const tanggal = String(item.tanggal || '').slice(0, 10);

      html += `
        <div class="aset-row">
          <div class="aset-row-main">
            <div class="aset-usdt">${this.fmtUsdtShort(usdt)} USDT</div>
            <div class="aset-date">${tanggal}</div>
          </div>
          <div class="aset-btc">${this.fmtBtc(btc)}</div>
          <div class="aset-action">
            <button class="aset-edit" title="Edit" onclick="AsetPage.edit('${item.id}')">
              ${Icon.render('edit')}
            </button>
          </div>
        </div>
      `;
    });

    list.innerHTML = html;
  },

  /* ---------------- Kurs USD -> IDR ---------------- */

  getKurs() {
    return this.kurs && this.kurs.value > 0 ? this.kurs.value : this.usdIdr;
  },

  kursLabel(at) {
    const d = new Date(at);
    const tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    return `kurs ${tgl}`;
  },

  kursTimeLabel(at) {
    return new Date(at).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  },

  getCachedKurs() {
    try {
      const raw = localStorage.getItem(this.KURS_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !(parsed.value > 0)) return null;
      return parsed;
    } catch (err) {
      return null;
    }
  },

  async loadKurs(force = false) {
    if (this.loadingKurs) return;

    const cached = this.getCachedKurs();
    if (cached) {
      this.kurs = cached;
      this.usdIdr = cached.value;
    }
    if (!force && cached && (Date.now() - cached.at) < this.KURS_MAX_AGE) {
      return;
    }

    this.loadingKurs = true;
    // Sumber utama: open.er-api.com (kurs harian, tanpa key).
    // Cadangan: CoinGecko (harga USDT dalam Rupiah), sudah dipakai untuk harga BTC.
    const sources = [
      {
        name: 'exchangerate-api',
        url: this.KURS_URL,
        parse: d => Number(d && d.rates && d.rates.IDR)
      },
      {
        name: 'CoinGecko',
        url: 'https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=idr',
        parse: d => Number(d && d.tether && d.tether.idr)
      }
    ];

    const attempts = await Promise.all(sources.map(async src => {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
      try {
        const res = await fetch(src.url, {
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (!res.ok) return null;
        const value = src.parse(await res.json());
        if (value > 0 && isFinite(value)) {
          return { value, source: src.name, at: Date.now() };
        }
        return null;
      } catch (err) {
        console.warn('Kurs gagal dari', src.name, err);
        return null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }));

    let result = attempts.find(a => a) || null;

    this.loadingKurs = false;

    if (result) {
      this.kurs = result;
      this.usdIdr = result.value;
      localStorage.setItem(this.KURS_CACHE_KEY, JSON.stringify(result));
    } else if (cached) {
      this.kurs = cached;
      this.usdIdr = cached.value;
    } else {
      console.warn('Kurs live gagal, memakai cadangan Rp ' + this.usdIdr);
    }
  },

  /* ---------------- Harga BTC Realtime ---------------- */

  async loadPrice(force = false) {
    if (force) this.loadKurs(true);
    if (this.loadingPrice) return;

    const cached = this.getCachedPrice();
    if (!force && cached && (Date.now() - cached.at) < this.PRICE_MAX_AGE) {
      this.price = cached;
      this.renderSummary();
      this.updatePriceInfo('tersimpan');
      return;
    }

    this.loadingPrice = true;
    this.updatePriceInfo('memuat');

    // Sumber: CoinGecko (utama) lalu CoinLore (cadangan, CORS terbuka).
    // Binance & Coinbase diblokir ISP Indonesia (sertifikat TLS dipotong
    // ke halaman Internet Positif), jadi tidak dipakai.
    const sources = [
      {
        name: 'CoinGecko',
        url: this.PRICE_URL,
        parse: d => Number(d && d.bitcoin && d.bitcoin.usd)
      },
      {
        name: 'CoinLore',
        url: this.PRICE_URL_FALLBACK,
        parse: d => Number(d && d[0] && d[0].price_usd)
      }
    ];

    let result = null;
    for (const src of sources) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
      try {
        const res = await fetch(src.url, {
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (res.ok) {
          const value = src.parse(await res.json());
          if (value && isFinite(value) && value > 0) {
            result = { value, source: src.name, at: Date.now() };
            break;
          }
        } else {
          console.warn('Harga', src.name, 'ditolak:', res.status);
        }
      } catch (err) {
        console.warn('Harga', src.name, 'gagal:', err);
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    this.loadingPrice = false;

    if (result) {
      this.price = result;
      localStorage.setItem(this.PRICE_CACHE_KEY, JSON.stringify(result));
      this.renderSummary();
      this.updatePriceInfo('live');
    } else if (cached) {
      this.price = cached;
      this.renderSummary();
      this.updatePriceInfo('tersimpan');
    } else {
      this.price = null;
      this.renderSummary();
      this.updatePriceInfo('gagal');
    }
  },

  getCachedPrice() {
    try {
      const raw = localStorage.getItem(this.PRICE_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.value) return null;
      return parsed;
    } catch (err) {
      return null;
    }
  },

  updatePriceInfo(state) {
    const el = document.getElementById('aset-price-info');
    if (!el) return;

    if (state === 'memuat') {
      el.textContent = 'Mengambil harga BTC...';
      return;
    }
    if (state === 'gagal') {
      el.textContent = 'Harga BTC tidak bisa diambil (jaringan/API). Coba tekan tombol Harga.';
      return;
    }
    if (!this.price) {
      el.textContent = '-';
      return;
    }

    const umur = Date.now() - this.price.at;
    const waktu = new Date(this.price.at).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const live = state === 'live' && umur < this.PRICE_STALE;
    const note = live
      ? `Harga live dari ${this.price.source}`
      : `Harga tersimpan dari ${this.price.source}`;
    const peringatan = live
      ? 'Harga dalam USD per 1 BTC.'
      : 'Harga belum bisa diperbarui, nilai memakai harga terakhir. Tekan tombol Harga untuk mencoba lagi.';
    el.textContent = `${note}, diperbarui ${waktu}. ${peringatan}`;
  },

  /* ---------------- Form ---------------- */

  updatePreview() {
    const el = document.getElementById('aset-preview');
    if (!el) return;
    const usdt = this.parseNum(document.getElementById('aset-usdt').value);
    const btc = this.parseNum(document.getElementById('aset-btc').value);
    if (usdt > 0 && btc > 0) {
      el.textContent = `Harga beli: ${this.fmtPrice(usdt / btc)} USDT per 1 BTC`;
    } else {
      el.textContent = 'Harga beli: -';
    }
  },

  formHtml(item = null) {
    const tanggal = item ? String(item.tanggal || '').slice(0, 10) : this.todayLocal();
    const usdt = item ? String(Number(item.jumlah_usdt || 0)) : '';
    const btc = item ? String(Number(item.jumlah_btc || 0)) : '';

    return `
      <form id="aset-form" onsubmit="AsetPage.save(event)">
        <div class="form-group">
          <label class="form-label">Tanggal</label>
          <input type="date" class="form-input" id="aset-tanggal" value="${tanggal}" required>
        </div>
        <div class="stats-grid" style="margin-bottom: 0;">
          <div class="form-group">
            <label class="form-label">Jumlah USDT</label>
            <input type="text" class="form-input" id="aset-usdt" inputmode="decimal" value="${usdt}"
              placeholder="3" autocomplete="off" oninput="AsetPage.updatePreview()" required>
          </div>
          <div class="form-group">
            <label class="form-label">Jumlah BTC</label>
            <input type="text" class="form-input" id="aset-btc" inputmode="decimal" value="${btc}"
              placeholder="0.00004961" autocomplete="off" oninput="AsetPage.updatePreview()" required>
          </div>
        </div>
        <p id="aset-preview" style="font-size: 12px; color: var(--gray-500); margin: 8px 0 0;">
          Harga beli: -
        </p>
      </form>

      <details style="margin-top: 14px;">
        <summary style="font-size: 12px; color: var(--gray-500); cursor: pointer;">Tempel banyak baris sekaligus</summary>
        <p style="font-size: 11px; color: var(--gray-400); margin: 8px 0; line-height: 1.5;">
          Satu baris satu pembelian, contoh:<br>
          <code>2026-11-30 08:11:54 | 3 | 0.00004961</code>
        </p>
        <textarea class="form-input" id="aset-bulk" rows="5"
          placeholder="2026-11-30 | 3 | 0.00004961"></textarea>
        <button type="button" class="btn btn-secondary btn-full" style="margin-top: 8px;"
          onclick="AsetPage.bulkSave()">Impor Baris</button>
      </details>
    `;
  },

  openForm(item = null) {
    this.editingId = item ? item.id : null;

    this.modalEl = Modal.show({
      title: item ? 'Edit Pembelian' : 'Catat Pembelian',
      content: this.formHtml(item),
      buttons: [
        { text: 'Batal', className: 'btn-secondary', onclick: (close) => { this.editingId = null; close(); } },
        {
          text: item ? 'Update' : 'Simpan',
          primary: true,
          onclick: () => {
            const form = document.getElementById('aset-form');
            if (form) form.requestSubmit();
          }
        }
      ]
    });

    this.updatePreview();
  },

  edit(id) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    this.openForm(item);
  },

  closeModal() {
    if (this.modalEl) {
      Modal.hide(this.modalEl);
      this.modalEl = null;
    }
    this.editingId = null;
  },

  async save(event) {
    if (event) event.preventDefault();

    const tanggal = document.getElementById('aset-tanggal').value;
    const usdt = this.parseNum(document.getElementById('aset-usdt').value);
    const btc = this.parseNum(document.getElementById('aset-btc').value);

    if (!tanggal) {
      Toast.error('Tanggal wajib diisi');
      return;
    }
    if (!(usdt > 0)) {
      Toast.error('Jumlah USDT harus lebih dari 0');
      return;
    }
    if (!(btc > 0)) {
      Toast.error('Jumlah BTC harus lebih dari 0');
      return;
    }

    const payload = { tanggal, jumlah_usdt: usdt, jumlah_btc: btc };
    const editingId = this.editingId;
    const wasEditing = !!editingId;

    if (this.mode === 'local') {
      this.saveLocal(payload, wasEditing);
      this.closeModal();
      this.items = this.sortItems(this.readLocal());
      this.renderSummary();
      this.renderList();
      Toast.success(wasEditing ? 'Catatan pembelian diupdate' : 'Pembelian BTC dicatat');
      return;
    }

    try {
      if (wasEditing) {
        const { error } = await db.from('aset_btc').update(payload).eq('id', editingId);
        if (error) throw error;
        await Auth.logActivity('Update Aset', 'aset', { id: editingId, ...payload });
      } else {
        const { error } = await db
          .from('aset_btc')
          .insert({ ...payload, updated_at: new Date().toISOString() });
        if (error) throw error;
        await Auth.logActivity('Tambah Aset', 'aset', payload);
      }

      this.closeModal();
      await this.loadData();
      this.renderSummary();
      this.renderList();
      Toast.success(wasEditing ? 'Catatan pembelian diupdate' : 'Pembelian BTC dicatat');
    } catch (err) {
      console.error('Save aset error:', err);
      Toast.error('Gagal menyimpan data');
    }
  },

  saveLocal(payload, wasEditing) {
    const items = this.readLocal();

    if (wasEditing && this.editingId) {
      const idx = items.findIndex(i => i.id === this.editingId);
      if (idx >= 0) {
        items[idx] = { ...items[idx], ...payload };
      }
    } else {
      items.push({
        id: 'local-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        ...payload,
        created_at: payload.tanggal + 'T' + new Date().toTimeString().slice(0, 8)
      });
    }

    this.writeLocal(items);
  },

  deleteLocal(id) {
    this.writeLocal(this.readLocal().filter(i => i.id !== id));
  },

  /* ---------------- Pindah data uji ke Supabase ---------------- */

  async pushLocalToSupabase() {
    const local = this.readLocal();
    if (local.length === 0) {
      Toast.error('Tidak ada data lokal untuk dikirim');
      return;
    }

    try {
      const { data: existing, error } = await db
        .from('aset_btc')
        .select('tanggal, jumlah_usdt, jumlah_btc');

      if (error) {
        console.error('Cek tabel aset_btc gagal:', error);
        Toast.error('Tabel aset_btc belum ada. Jalankan supabase_migration_aset.sql dulu.');
        return;
      }

      const sig = new Set((existing || []).map(r =>
        `${r.tanggal}|${Number(r.jumlah_usdt)}|${Number(r.jumlah_btc)}`
      ));

      const rows = local
        .filter(r => !sig.has(`${r.tanggal}|${Number(r.jumlah_usdt)}|${Number(r.jumlah_btc)}`))
        .map(r => ({
          tanggal: r.tanggal,
          jumlah_usdt: Number(r.jumlah_usdt),
          jumlah_btc: Number(r.jumlah_btc),
          catatan: r.catatan || null
        }));

      if (rows.length === 0) {
        Toast.success('Semua data lokal sudah ada di Supabase');
        localStorage.removeItem(this.LOCAL_KEY);
        await this.refreshAll();
        return;
      }

      const { error: insErr } = await db.from('aset_btc').insert(rows);
      if (insErr) throw insErr;

      await Auth.logActivity('Impor Aset', 'aset', { jumlah: rows.length, sumber: 'localStorage' });
      localStorage.removeItem(this.LOCAL_KEY);
      Toast.success(`${rows.length} baris terkirim ke Supabase`);
      await this.refreshAll();
    } catch (err) {
      console.error('Kirim ke Supabase gagal:', err);
      Toast.error('Gagal mengirim ke Supabase');
    }
  },

  async refreshAll() {
    await this.loadData();
    this.renderSummary();
    this.renderTarget();
    this.renderList();
  },

  parseBulkLine(line) {
    const clean = String(line || '').replace(/\s+/g, ' ').trim();
    if (!clean) return null;

    let parts = clean.split(/\s*[|;\t]\s*/).filter(Boolean);
    if (parts.length < 3) {
      parts = clean.split(' ');
    }
    if (parts.length < 3) return null;

    const tanggal = parts[0].slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return null;

    const btc = this.parseNum(parts[parts.length - 1]);
    const usdt = this.parseNum(parts[parts.length - 2]);
    if (!(usdt > 0) || !(btc > 0)) return null;

    return { tanggal, jumlah_usdt: usdt, jumlah_btc: btc };
  },

  async bulkSave() {
    const textarea = document.getElementById('aset-bulk');
    const lines = (textarea.value || '').split('\n');
    const rows = [];
    let gagal = 0;

    lines.forEach(line => {
      if (!line.trim()) return;
      const parsed = this.parseBulkLine(line);
      if (parsed) {
        rows.push({ ...parsed, updated_at: new Date().toISOString() });
      } else {
        gagal++;
      }
    });

    if (rows.length === 0) {
      Toast.error('Tidak ada baris valid. Format: tanggal | USDT | BTC');
      return;
    }

    if (this.mode === 'local') {
      const items = this.readLocal();
      const jam = new Date().toTimeString().slice(0, 8);
      rows.forEach((r, i) => {
        items.push({
          id: 'local-' + Date.now() + '-' + i + '-' + Math.random().toString(36).slice(2, 5),
          ...r,
          created_at: r.tanggal + 'T' + jam
        });
      });
      this.writeLocal(items);
      Toast.success(`${rows.length} baris diimpor ke lokal${gagal ? `, ${gagal} baris dilewati` : ''}`);
      textarea.value = '';
      await this.refreshAll();
      return;
    }

    try {
      const { error } = await db.from('aset_btc').insert(rows);
      if (error) throw error;
      await Auth.logActivity('Impor Aset', 'aset', { jumlah: rows.length });
      Toast.success(`${rows.length} baris diimpor${gagal ? `, ${gagal} baris dilewati` : ''}`);
      textarea.value = '';
      await this.loadData();
      this.renderSummary();
      this.renderList();
    } catch (err) {
      console.error('Bulk aset error:', err);
      Toast.error('Gagal mengimpor data');
    }
  },

  confirmDelete(id) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    const usdt = Number(item.jumlah_usdt || 0);
    const btc = Number(item.jumlah_btc || 0);

    Modal.confirm(
      'Hapus Catatan Aset',
      `Yakin ingin menghapus pembelian <strong>${this.fmtUsdt(usdt)}</strong> menjadi <strong>${this.fmtBtc(btc)} BTC</strong> tanggal <strong>${DateUtils.getFormattedDate(item.tanggal)}</strong>?`,
      async (close) => {
        if (this.mode === 'local') {
          this.deleteLocal(id);
          Toast.success('Catatan lokal dihapus');
          close();
          await this.refreshAll();
          return;
        }

        try {
          const { error } = await db.from('aset_btc').delete().eq('id', id);
          if (error) throw error;
          await Auth.logActivity('Hapus Aset', 'aset', { id });
          Toast.success('Catatan berhasil dihapus');
          close();
          await this.refreshAll();
        } catch (err) {
          console.error('Delete aset error:', err);
          Toast.error('Gagal menghapus data');
        }
      }
    );
  },

  async init() {
    await this.loadData();
    this.renderSummary();
    this.renderTarget();
    this.renderList();
    this.loadKurs();
    await this.loadPrice();
  }
};
