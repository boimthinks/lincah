/* ============================================================
   Lincah Travel Admin - Investasi Page (Simulasi Investor)
   ============================================================ */

const InvestasiPage = {
  price: null,
  kurs: null,
  passengers: [],

  // Porsi pilihan, dalam persen. Maksimum 50% agar Lincah tetap memegang mayoritas.
  PORSI: [10, 20, 30, 40, 50],
  PORSI_MAX: 50,
  TARGET_PERSEN: 100,   // bagi hasil berhenti setelah investor menerima 100% modal
  PERTUMBUHAN: 3,       // asumsi kenaikan pendapatan per bulan (%) untuk perkiraan jadwal
  SIM_HARI: 730,        // sama dengan simulasi valuasi di halaman Aset

  PRICE_URL: 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd',
  KURS_URL: 'https://open.er-api.com/v6/latest/USD',
  PRICE_CACHE_KEY: 'lincah_btc_price',
  KURS_CACHE_KEY: 'lincah_usd_idr',

  /* ---------------- Format ---------------- */

  rupiah(n) {
    return 'Rp ' + (Number(n) || 0).toLocaleString('id-ID', { maximumFractionDigits: 0 });
  },

  // Tambah bulan dengan aman: tanggal 29-31 dipotong ke akhir bulan tujuan
  addMonth(base, months) {
    const d = new Date(base.getTime());
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    const akhir = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, akhir));
    return d;
  },

  persen(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('id-ID', { maximumFractionDigits: 2 }) + '%';
  },

  parseRupiah(value) {
    // "10.000.000" -> 10000000 (titik = pemisah ribuan, bukan desimal)
    const digits = String(value || '').replace(/[^0-9]/g, '');
    return Number(digits) || 0;
  },

  /* ---------------- Data ---------------- */

  async loadPassengers() {
    if (this.passengers && this.passengers.length > 0) return;

    const { data, error } = await db.from('passengers').select('tanggal_pesan, fee_vendor');
    if (error) {
      console.warn('Data penumpang gagal dimuat:', error.message || error);
      this.passengers = [];
      return;
    }
    this.passengers = data || [];
  },

  getCached(key, maxAge) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !(parsed.value > 0)) return null;
      if (maxAge && Date.now() - parsed.at > maxAge) return null;
      return parsed;
    } catch (err) {
      return null;
    }
  },

  async loadRate() {
    const cachedPrice = this.getCached(this.PRICE_CACHE_KEY, 60 * 1000);
    const cachedKurs = this.getCached(this.KURS_CACHE_KEY, 6 * 60 * 60 * 1000);

    if (cachedPrice) this.price = cachedPrice;
    if (cachedKurs) this.kurs = cachedKurs;
    this.renderValuasi();

    if (cachedPrice && cachedKurs) return;

    const jobs = [];
    if (!cachedPrice) {
      jobs.push(fetch(this.PRICE_URL)
        .then(r => r.json())
        .then(d => {
          const value = Number(d && d.bitcoin && d.bitcoin.usd);
          if (value > 0) {
            this.price = { value, at: Date.now() };
            localStorage.setItem(this.PRICE_CACHE_KEY, JSON.stringify(this.price));
          }
        })
        .catch(() => {}));
    }

    if (!cachedKurs) {
      jobs.push(fetch(this.KURS_URL)
        .then(r => r.json())
        .then(d => {
          const value = Number(d && d.rates && d.rates.IDR);
          if (value > 0) {
            this.kurs = { value, at: Date.now() };
            localStorage.setItem(this.KURS_CACHE_KEY, JSON.stringify(this.kurs));
          }
        })
        .catch(() => {}));
    }

    await Promise.all(jobs);
    this.renderValuasi();
  },

  /* ---------------- Valuasi Usaha ---------------- */

  asetStats() {
    const items = (AsetPage && AsetPage.items) ? AsetPage.items : [];
    const totalUsdt = items.reduce((s, i) => s + Number(i.jumlah_usdt || 0), 0);
    const totalBtc = items.reduce((s, i) => s + Number(i.jumlah_btc || 0), 0);

    const dates = items
      .map(i => String(i.tanggal || '').slice(0, 10))
      .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort();

    let spanDays = 0;
    if (dates.length > 0) {
      const a = new Date(dates[0] + 'T00:00:00');
      const b = new Date(dates[dates.length - 1] + 'T00:00:00');
      spanDays = Math.round((b - a) / 86400000) + 1;
    }
    const base = Math.max(spanDays, 1);

    return {
      count: items.length,
      spanDays,
      btcPerDay: items.length > 0 ? totalBtc / base : 0,
      totalUsdt,
      totalBtc
    };
  },

  revenueStats() {
    const rows = (this.passengers || []).filter(p => /^\d{4}-\d{2}-\d{2}$/.test(String(p.tanggal_pesan || '')));
    if (rows.length === 0) {
      return { count: 0, spanDays: 0, totalFee: 0, feePerDay: 0 };
    }
    const dates = rows.map(p => String(p.tanggal_pesan).slice(0, 10)).sort();
    const totalFee = rows.reduce((s, p) => s + Number(p.fee_vendor || 0), 0);
    const a = new Date(dates[0] + 'T00:00:00');
    const b = new Date(dates[dates.length - 1] + 'T00:00:00');
    const spanDays = Math.max(Math.round((b - a) / 86400000) + 1, 1);

    return { count: rows.length, spanDays, totalFee, feePerDay: totalFee / spanDays };
  },

  valuation() {
    const a = this.asetStats();
    const r = this.revenueStats();
    const kurs = this.kurs && this.kurs.value > 0 ? this.kurs.value : 0;
    const harga = this.price && this.price.value > 0 ? this.price.value : 0;

    // Patokan valuasi aset = BTC yang dimiliki × harga pasar BTC × kurs.
    // Sengaja tidak memakai jumlah USDT yang disetor, karena itu modal beli,
    // bukan nilai aset saat ini.
    const btcIdr = harga > 0 ? a.btcPerDay * this.SIM_HARI * harga * kurs : 0;
    const pendapatan = r.feePerDay * this.SIM_HARI;

    return {
      aset: a,
      revenue: r,
      kurs,
      harga,
      btcIdr,
      pendapatan,
      total: btcIdr + pendapatan,
      feePerDay: r.feePerDay
    };
  },

  /* ---------------- Render ---------------- */

  async render() {
    return `
      ${Navbar.render({ title: 'Investasi', subtitle: 'Simulasi Bagi Hasil', showBack: true })}
      <div class="main-content">
        <div id="inv-valuasi"></div>
        <div id="inv-form"></div>
      </div>
      ${BottomNav.render('dashboard')}
    `;
  },

  renderValuasi() {
    const el = document.getElementById('inv-valuasi');
    if (!el) return;

    const v = this.valuation();

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${Icon.render('account_balance')} Valuasi Usaha Lincah Travel</h3>
        </div>

        <div class="balance-breakdown">
          <div class="summary-row">
            <span class="summary-label">Proyeksi aset</span>
            <span class="summary-value">${this.rupiah(v.btcIdr)}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Proyeksi pendapatan</span>
            <span class="summary-value">${this.rupiah(v.pendapatan)}</span>
          </div>
        </div>

        <div class="summary-total">
          <div class="summary-row" style="border: none; padding: 0;">
            <span class="summary-label">Total valuasi</span>
            <span class="summary-value">${this.rupiah(v.total)}</span>
          </div>
        </div>
      </div>
    `;

    this.renderForm();
  },

  renderForm() {
    const el = document.getElementById('inv-form');
    if (!el) return;

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${Icon.render('calculate')} Simulasi Investasi</h3>
        </div>

        <div class="period-selector">
          <button type="button" class="period-btn ${this.pendingMode !== 'rupiah' ? 'active' : ''}"
            onclick="InvestasiPage.setMode('persen')">Persen</button>
          <button type="button" class="period-btn ${this.pendingMode === 'rupiah' ? 'active' : ''}"
            onclick="InvestasiPage.setMode('rupiah')">Rupiah</button>
        </div>

        <div id="inv-input"></div>
        <div id="inv-hasil"></div>
      </div>
    `;

    this.renderInput();
  },

  renderInput() {
    const el = document.getElementById('inv-input');
    if (!el) return;

    if (this.pendingMode === 'rupiah') {
      el.innerHTML = `
        <div class="form-group">
          <label class="form-label">Nominal investasi (Rupiah)</label>
          <input type="text" class="form-input" id="inv-rupiah" inputmode="numeric"
            placeholder="10.000.000" autocomplete="off"
            oninput="InvestasiPage.onRupiah(this.value)">
          <p id="inv-rupiah-info" style="font-size: 11px; color: var(--gray-400); margin: 6px 0 0; line-height: 1.5;"></p>
        </div>
      `;
      this.updateRupiahInfo();
    } else {
      el.innerHTML = `
        <div class="form-group">
          <label class="form-label">Porsi investasi (10% s.d. 50%)</label>
          <div class="period-selector" style="margin-bottom: 0;">${this.PORSI.map(p => `
            <button type="button" class="period-btn ${this.pendingPersen === p ? 'active' : ''}"
              onclick="InvestasiPage.setPorsi(${p})">${p}%</button>
          `).join('')}</div>
        </div>
      `;
    }

    this.renderHasil();
  },

  updateRupiahInfo() {
    const info = document.getElementById('inv-rupiah-info');
    if (!info) return;
    const v = this.valuation();
    const nilai = this.pending ? this.pending.nilai : 0;
    if (nilai > 0) {
      const porsi = (nilai / v.total) * 100;
      info.textContent = `Setara ${this.persen(porsi)} dari total valuasi. ` +
        (porsi > this.PORSI_MAX
          ? `Melebihi batas ${this.PORSI_MAX}%, turunkan nominalnya.`
          : `Investor menerima ${this.persen(porsi)} dari pendapatan per bulan.`);
      info.style.color = porsi > this.PORSI_MAX ? 'var(--danger)' : 'var(--gray-400)';
    } else {
      info.textContent = `Batas maksimal ${this.persen(this.PORSI_MAX)} = ${this.rupiah(v.total * this.PORSI_MAX / 100)}.`;
      info.style.color = 'var(--gray-400)';
    }
  },

  renderHasil() {
    const el = document.getElementById('inv-hasil');
    if (!el) return;

    const hasil = this.pending ? this.pending.hasil : null;
    if (!hasil) {
      el.innerHTML = `
        <p style="font-size: 12px; color: var(--gray-500); margin: 4px 0 0;">
          Pilih porsi atau isi nominal untuk melihat perhitungan bagi hasil.
        </p>
      `;
      return;
    }

    el.innerHTML = `
      <div class="balance-breakdown">
        <div class="summary-row">
          <span class="summary-label">Porsi investor</span>
          <span class="summary-value">${this.persen(hasil.porsi)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Nilai investasi</span>
          <span class="summary-value">${this.rupiah(hasil.modal)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Bagi hasil per bulan</span>
          <span class="summary-value">${this.rupiah(hasil.perBulan)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Bagi hasil per hari</span>
          <span class="summary-value">${this.rupiah(hasil.perHari)}</span>
        </div>
      </div>

      <div class="summary-total">
        <div class="summary-row" style="border: none; padding: 0;">
          <span class="summary-label">Modal kembali dalam</span>
          <span class="summary-value">${hasil.bulanPenuh} bulan</span>
        </div>
        <div style="font-size: 12px; color: var(--primary-dark); margin-top: 4px;">
          ${hasil.bulanPenuh} bulan ${hasil.sisaHari} hari (perkiraan)
        </div>
        <div style="font-size: 11px; color: var(--gray-400); margin-top: 6px;">
          Bagi hasil mengikuti pendapatan Lincah setiap bulan dan berhenti otomatis
          setelah investor menerima 100% modal (${this.rupiah(hasil.modal)}).
          Total pembayaran tidak pernah melebihi modal.
        </div>
      </div>

      <div class="card-header" style="margin-top: 16px; padding: 0 0 4px;">
        <h3 class="card-title" style="font-size: 13px;">${Icon.render('trending_up')} Perkiraan Pembayaran Bulanan</h3>
      </div>
      <p style="font-size: 11px; color: var(--gray-400); margin: 0 0 8px; line-height: 1.6;">
        Contoh bila pendapatan Lincah tumbuh ${this.persen(this.PERTUMBUHAN)} per bulan.
        Angka sebenarnya mengikuti pendapatan riil bulan berjalan.
      </p>
      <div style="max-height: 320px; overflow-y: auto;">
        <div class="balance-breakdown">
          ${hasil.jadwal.map(r => `
            <div class="summary-row" style="padding: 8px 0;">
              <span class="summary-label" style="font-size: 12px;">
                Bulan ${r.bulan}
                ${r.tanggal ? `<span style="font-size: 10px; color: var(--gray-400);">${r.tanggal}</span>` : ''}
              </span>
              <span class="summary-value" style="font-size: 12px; text-align: right;">
                ${this.rupiah(r.bayar)}<br>
                <span style="font-size: 10px; font-weight: 500; color: var(--gray-400);">total ${this.rupiah(r.kumulatif)}</span>
              </span>
            </div>
          `).join('')}
        </div>
      </div>
      <p style="font-size: 11px; color: var(--gray-400); margin: 10px 0 0;">
        Perkiraan berhenti di bulan ${hasil.bulanPenuh}. Bila pendapatan nyata lebih tinggi,
        cap 100% tercapai lebih cepat.
      </p>
    `;
  },

  /* ---------------- Perhitungan ---------------- */

  setMode(mode) {
    if (this.pendingMode === mode) return;
    this.pendingMode = mode;
    if (mode === 'rupiah') {
      this.pending = null;
      this.renderForm();
    } else {
      this.setPorsi(10);
    }
  },

  setPorsi(persen) {
    const p = Math.min(Math.max(Number(persen) || 0, 1), this.PORSI_MAX);
    const v = this.valuation();
    const modal = Math.round(v.total * p / 100);
    this.pendingMode = 'persen';
    this.pendingPersen = p;
    this.pendingNilai = modal;
    this.pending = { hasil: this.hitung(modal, p), nilai: modal };
    this.renderForm();
  },

  onRupiah(value) {
    const nominal = this.parseRupiah(value);
    this.pendingMode = 'rupiah';
    this.pendingNilai = nominal;

    const v = this.valuation();
    if (nominal <= 0 || v.total <= 0) {
      this.pending = null;
    } else {
      const porsi = (nominal / v.total) * 100;
      if (porsi > this.PORSI_MAX) {
        this.pending = null;
        this.pendingNilai = nominal;
      } else {
        this.pending = { hasil: this.hitung(nominal, porsi), nilai: nominal };
      }
    }

    this.updateRupiahInfo();
    this.renderHasil();
  },

  hitung(modal, porsi) {
    const v = this.valuation();
    // hasil disimpan di this.pending.hasil

    const feePerDay = v.feePerDay;                 // pendapatan Lincah per hari saat ini
    const perHari = feePerDay * (porsi / 100);     // bagian investor per hari saat ini
    const perBulan = perHari * 30;                 // bagian investor per bulan saat ini
    const target = modal * (this.TARGET_PERSEN / 100);
    const tumbuh = 1 + this.PERTUMBUHAN / 100;     // kenaikan pendapatan per bulan

    // Perkiraan: pendapatan bulanan ikut tumbuh, bukan flat.
    const jadwal = [];
    let sisa = target;
    let kumulatif = 0;
    let bulan = 0;
    let bayarBulan = perBulan;

    if (perBulan > 0) {
      // Batas pengaman: maksimal 600 bulan
      while (sisa > 0.5 && bulan < 600) {
        bulan++;
        // Di atas 24 bulan tanggal tidak ditampilkan (terlalu jauh untuk dipercaya)
        const tanggal = bulan <= 24
          ? this.addMonth(new Date(), bulan)
            .toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
          : '';

        const bayar = Math.min(bayarBulan, sisa);
        kumulatif += bayar;
        sisa -= bayar;

        jadwal.push({
          bulan,
          tanggal,
          bayar: Math.round(bayar),
          kumulatif: Math.round(kumulatif)
        });

        bayarBulan *= tumbuh;
      }
    }

    // Bulan terakhir (yang pembayarannya dipotong) tidak dihitung bulan penuh
    const bulanPenuh = perBulan > 0 ? Math.max(jadwal.length - 1, 0) : 0;
    const sisaHari = bulanPenuh > 0
      ? Math.ceil((target - jadwal[bulanPenuh - 1].kumulatif) / (jadwal[bulanPenuh - 1].bayar / 30))
      : 0;

    return {
      modal,
      porsi,
      perHari,
      perBulan,
      target,
      bulanPenuh,
      sisaHari,
      jadwal
    };
  },

  /* ---------------- Init ---------------- */

  async init() {
    this.pendingMode = 'persen';
    this.pendingPersen = 10;
    this.pendingNilai = 0;
    this.pending = null;

    await this.loadPassengers();

    // Data aset dibutuhkan untuk valuasi BTC
    if (AsetPage && AsetPage.loadData) {
      try {
        await AsetPage.loadData();
        await AsetPage.loadKurs();
      } catch (err) {
        console.warn('Data aset gagal dimuat di halaman investasi:', err);
      }
    }

    this.renderValuasi();
    await this.loadRate();

    // Pilih porsi 10% sebagai tampilan awal supaya hasil langsung terlihat
    this.setPorsi(10);
  }
};
