/* ============================================================
   Lincah Travel Admin - Dashboard Page
   ============================================================ */

const DashboardPage = {
  data: {
    totalIncome: 0,
    totalExpenses: 0,
    weeklyIncome: 0,
    totalPassengers: 0,
    recentLogs: []
  },

  async render() {
    const html = `
      ${Navbar.render({ title: 'Lincah Travel', subtitle: 'Dashboard' })}
      <div class="main-content">
        <div class="stats-grid">
          <div class="card">
            <div class="card-header">
              <div class="card-title">${Icon.render('payments')} Total Pendapatan</div>
            </div>
            <div class="card-value positive" id="dashboard-income">Rp 0</div>
          </div>
          <div class="card">
            <div class="card-header">
              <div class="card-title">${Icon.render('money_off')} Total Pengeluaran</div>
            </div>
            <div class="card-value negative" id="dashboard-expenses">Rp 0</div>
          </div>
        </div>

        <div class="stats-grid">
          <div class="card">
            <div class="card-header">
              <div class="card-title">${Icon.render('group')} Total Penumpang</div>
            </div>
            <div class="card-value" id="dashboard-passengers">0</div>
          </div>
          <div class="card">
            <div class="card-header">
              <div class="card-title">${Icon.render('trending_up')} Saldo Bersih</div>
            </div>
            <div class="card-value" id="dashboard-balance">Rp 0</div>
          </div>
        </div>

        <div class="section-header">
          <h2 class="section-title">${Icon.render('account_balance_wallet')} Menu Utama</h2>
        </div>
        <div class="menu-grid">
          ${Cards.menuCard('payments', 'Pendapatan', "Router.navigate('passengers')", 'success')}
          ${Cards.menuCard('money_off', 'Pengeluaran', "Router.navigate('expenses')", 'danger')}
          ${Cards.menuCard('receipt', 'Nota', "Router.navigate('notas')", 'purple')}
          ${Cards.menuCard('people', 'Penumpang', "Router.navigate('passengers')", 'primary')}
          ${Cards.menuCard('business', 'Vendor', "Router.navigate('vendors')", 'warning')}
          ${Cards.menuCard('bar_chart', 'Laporan', "Router.navigate('reports')", 'indigo')}
          ${Cards.menuCard('currency_bitcoin', 'Aset', "Router.navigate('aset')", 'warning')}
          ${Cards.menuCard('savings', 'Investasi', "Router.navigate('investasi')", 'indigo')}
          ${Cards.menuCard('settings', 'Pengaturan', "Router.navigate('settings')", 'danger')}
          ${Cards.menuCard('history', 'Log', "Router.navigate('logs')", '')}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${Icon.render('show_chart')} Pendapatan 30 Hari Terakhir</h3>
          </div>
          <p id="dashboard-income-sub" style="font-size: 11px; color: var(--gray-400); margin: 0 0 8px; line-height: 1.5;">
            Memuat data...
          </p>
          <div class="chart-container" style="height: 220px;">
            <canvas id="dashboard-chart-income"></canvas>
          </div>
          <div id="dashboard-income-day" style="margin-top: 12px;"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${Icon.render('donut_large')} Distribusi Fee Vendor</h3>
          </div>
          <div class="chart-container">
            <canvas id="dashboard-chart-vendor"></canvas>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${Icon.render('history')} Aktivitas Terakhir</h3>
            <a href="#/logs" style="font-size: 13px; color: var(--primary); text-decoration: none; font-weight: 600;">Lihat Semua</a>
          </div>
          <div class="log-list" id="dashboard-logs"></div>
        </div>
      </div>
      ${BottomNav.render('dashboard')}
    `;
    return html;
  },

  async loadData() {
    try {
      // Load all passengers
      const { data: passengers, error: pErr } = await db
        .from('passengers')
        .select('*');

      if (pErr) console.error('Error loading passengers:', pErr);

      // Load all expenses
      const { data: expenses, error: eErr } = await db
        .from('expenses')
        .select('*');

      if (eErr) console.error('Error loading expenses:', eErr);

      // Load all vendors
      const { data: vendors } = await db.from('vendors').select('*');

      // Calculate stats
      const totalIncome = (passengers || []).reduce((sum, p) => sum + Number(p.fee_vendor || 0), 0);
      const totalExpenses = (expenses || []).reduce((sum, e) => sum + Number(e.nominal || 0), 0);
      const totalPassengers = (passengers || []).length;
      const totalUnpaid = (passengers || [])
        .filter(p => p.status_pembayaran === 'belum_bayar')
        .reduce((sum, p) => sum + Number(p.fee_vendor || 0), 0);

      // Saldo Bersih = Total Pendapatan - Total Pengeluaran - Belum Bayar
      const netBalance = totalIncome - totalExpenses - totalUnpaid;

      this.data.totalIncome = totalIncome;
      this.data.totalExpenses = totalExpenses;
      this.data.totalPassengers = totalPassengers;

      // Update UI
      document.getElementById('dashboard-income').textContent = Helpers.formatCurrency(totalIncome);
      document.getElementById('dashboard-expenses').textContent = Helpers.formatCurrency(totalExpenses);
      document.getElementById('dashboard-passengers').textContent = totalPassengers;
      document.getElementById('dashboard-balance').textContent = Helpers.formatCurrency(netBalance);

      const balanceEl = document.getElementById('dashboard-balance');
      if (netBalance >= 0) {
        balanceEl.className = 'card-value positive';
      } else {
        balanceEl.className = 'card-value negative';
      }

      // Grafik pendapatan 30 hari terakhir + rasio per hari
      this.loadMonthChart(passengers || []);

      // Load vendor distribution chart (using all data)
      await this.loadVendorChart(passengers || [], vendors || []);

      // Load recent logs
      await this.loadLogs();

    } catch (err) {
      console.error('Dashboard load error:', err);
    }
  },

  // Tanggal lokal dalam format YYYY-MM-DD (jangan toISOString, kena geser UTC)
  dateKey(d) {
    const pad = v => String(v).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  },

  rupiah(n) {
    return 'Rp ' + (Number(n) || 0).toLocaleString('id-ID', { maximumFractionDigits: 0 });
  },

  loadMonthChart(passengers) {
    const HARI = 30;
    const labels = [];
    const data = [];
    const penuh = [];

    for (let i = HARI - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = this.dateKey(d);
      const total = passengers
        .filter(p => String(p.tanggal_pesan || '').slice(0, 10) === key)
        .reduce((s, p) => s + Number(p.fee_vendor || 0), 0);

      labels.push(d.getDate().toString());
      data.push(total);
      penuh.push(d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' }));
    }

    // Warna: hari terbaik hijau, terburuk merah, sisanya biru
    const ada = data.map((v, i) => ({ v, i })).filter(x => x.v > 0);
    let maxIdx = -1, minIdx = -1;
    if (ada.length > 1) {
      const sorted = [...ada].sort((a, b) => b.v - a.v);
      maxIdx = sorted[0].i;
      minIdx = sorted[sorted.length - 1].i;
    }

    const colors = data.map((v, i) => {
      if (v === 0) return 'rgba(156, 163, 175, 0.35)';
      if (i === maxIdx) return 'rgba(16, 185, 129, 0.9)';
      if (i === minIdx) return 'rgba(239, 68, 68, 0.75)';
      return 'rgba(59, 130, 246, 0.75)';
    });
    const borders = data.map((v, i) => {
      if (v === 0) return '#d1d5db';
      if (i === maxIdx) return '#10b981';
      if (i === minIdx) return '#ef4444';
      return '#3b82f6';
    });

    Charts.bar('dashboardIncome', 'dashboard-chart-income', labels, data, {
      label: 'Pendapatan',
      backgroundColor: colors,
      borderColor: borders,
      barThickness: 8,
      tooltipFormat: (v, i) => penuh[i] + ': ' + this.rupiah(v)
    });

    this.renderDayRatio(penuh, data);
  },

  renderDayRatio(penuh, data) {
    const el = document.getElementById('dashboard-income-day');
    const sub = document.getElementById('dashboard-income-sub');
    if (!el) return;

    const total = data.reduce((s, v) => s + v, 0);
    const hariAda = data.filter(v => v > 0).length;

    if (sub) {
      sub.textContent = total > 0
        ? `${hariAda} dari ${data.length} hari ada pendapatan, total ${this.rupiah(total)}.`
        : 'Belum ada pendapatan tercatat dalam 30 hari terakhir.';
    }

    // Kelompokkan per nama hari
    const grup = {};
    data.forEach((v, i) => {
      const nama = new Date(new Date().setDate(new Date().getDate() - (data.length - 1 - i)))
        .toLocaleDateString('id-ID', { weekday: 'long' });
      if (!grup[nama]) grup[nama] = [];
      grup[nama].push(v);
    });

    const urut = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
    const rows = urut.map(nama => {
      const arr = grup[nama] || [];
      const jml = arr.reduce((s, v) => s + v, 0);
      const rata = arr.length ? jml / arr.length : 0;
      const aktif = arr.filter(v => v > 0).length;
      return { nama, rata, aktif, n: arr.length };
    });

    const maxRata = Math.max(...rows.map(r => r.rata), 1);

    if (total === 0) {
      el.innerHTML = `<p style="font-size: 12px; color: var(--gray-500); margin: 0;">Rasio per hari akan muncul setelah ada pendapatan tercatat.</p>`;
      return;
    }

    el.innerHTML = `
      <div style="font-size: 11px; font-weight: 600; color: var(--gray-600); text-transform: uppercase; letter-spacing: .02em; margin-bottom: 8px;">
        Rata-rata pendapatan per hari
      </div>
      ${rows.map(r => {
        const pct = (r.rata / maxRata) * 100;
        const warna = r.rata === 0 ? 'var(--gray-300)' : (r.rata >= maxRata * 0.8 ? 'var(--success)' : (r.rata <= maxRata * 0.3 ? 'var(--danger)' : 'var(--primary)'));
        return `
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span style="width: 52px; font-size: 11px; color: var(--gray-600);">${r.nama}</span>
            <div style="flex: 1; height: 8px; background: var(--gray-100); border-radius: 4px; overflow: hidden;">
              <div style="width: ${pct.toFixed(1)}%; height: 100%; background: ${warna}; border-radius: 4px;"></div>
            </div>
            <span style="width: 84px; text-align: right; font-size: 11px; font-weight: 600; color: var(--gray-800);">
              ${this.rupiah(r.rata)}
            </span>
          </div>
        `;
      }).join('')}
      <p style="font-size: 10px; color: var(--gray-400); margin: 8px 0 0; line-height: 1.5;">
        Rata-rata dari ${data.length} hari terakhir, hari tanpa pendapatan ikut dihitung.
      </p>
    `;
  },

  async loadVendorChart(passengers, vendors) {
    const vendorData = {};
    
    passengers.forEach(p => {
      const vendor = vendors.find(v => v.id === p.vendor_id);
      const name = vendor ? vendor.nama_travel : 'Tidak Diketahui';
      vendorData[name] = (vendorData[name] || 0) + Number(p.fee_vendor || 0);
    });

    const labels = Object.keys(vendorData);
    const data = Object.values(vendorData);

    if (labels.length > 0) {
      Charts.doughnut('dashboardVendor', 'dashboard-chart-vendor', labels, data);
    }
  },

  async loadLogs() {
    const { data: logs } = await db
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);

    const logList = document.getElementById('dashboard-logs');
    if (!logs || logs.length === 0) {
      logList.innerHTML = '<p style="text-align: center; color: var(--gray-400); padding: 20px;">Belum ada aktivitas</p>';
      return;
    }

    const logsHtml = logs.map(log => {
      const icons = {
        'Login': 'login',
        'Logout': 'logout',
        'Tambah Penumpang': 'person_add',
        'Edit Penumpang': 'edit',
        'Hapus Penumpang': 'person_remove',
        'Tambah Vendor': 'add_business',
        'Edit Vendor': 'edit',
        'Hapus Vendor': 'delete_business',
        'Tambah Pengeluaran': 'add_card',
        'Edit Pengeluaran': 'edit',
        'Hapus Pengeluaran': 'delete',
        'Tambah Aset': 'currency_bitcoin',
        'Edit Aset': 'edit',
        'Hapus Aset': 'delete',
        'Impor Aset': 'upload_file'
      };
      const icon = icons[log.aksi] || 'info';
      
      return `
        <div class="log-item">
          <div class="log-icon" style="background: var(--primary-bg); color: var(--primary);">
            ${Icon.render(icon)}
          </div>
          <div class="log-content">
            <p class="log-title">${log.aksi}</p>
            <p class="log-time">${DateUtils.getFormattedDateTime(log.created_at)}</p>
          </div>
        </div>
      `;
    }).join('');

    logList.innerHTML = logsHtml;
  },

  async init() {
    await this.loadData();
  }
};