const STORAGE_KEY = 'dapursirkular_editorial_v3';

const ARCHITECTURE_TABS = [
  {
    num: '01',
    tag: 'IOT EARLY WARNING • 5–12V DC IP67',
    title: 'Sensor peringatan dini sebelum melampaui baku mutu',
    desc: 'Sensor ketinggian lapisan lemak ultrasonik pada grease trap serta sensor pH dan kekeruhan (NTU) pada saluran keluar IPAL mengirim telemetri berkala. Peringatan dikirim H-2 sebelum lemak meluap atau memicu bau selokan warga.',
    bullets: [
      'Dipasang langsung pada grease trap eksisting tanpa membongkar bangunan dapur.',
      'Tegangan rendah aman (5–12V DC) dengan rumah kedap air di luar ruang masak.',
      'Mencegah sanksi penghentian operasi (kehilangan insentif Rp6 juta/hari).'
    ],
    metricLabel: 'AKURASI DETEKSI AMBANG LEMAK',
    metricVal: '8,0 cm',
    metricSub: 'Trigger otomatis tiket pengurasan terjadwal sebelum batas kritis 10–12 cm'
  },
  {
    num: '02',
    tag: 'SHARED-ROUTE FIELD OPS • PROTOKOL K3',
    title: 'Operasi kuras & angkut rute bersama berprotokol K3',
    desc: 'Satu armada melayani beberapa dapur SPPG dalam satu koridor kawasan (Surabaya, Sidoarjo, Gresik) di luar jam produksi makanan, sehingga biaya layanan per dapur jauh lebih rendah dibanding panggilan darurat.',
    bullets: [
      'Wajib 2 personel lapangan dengan APD lengkap (sarung tangan panjang, masker, sepatu anti-selip, pelindung mata).',
      'Pengurasan grease trap, inspeksi 5 titik bak IPAL, dan angkut wadah tertutup pada hari yang sama.',
      'Bebas risiko kontaminasi silang terhadap proses pengolahan makanan MBG.'
    ],
    metricLabel: 'EFISIENSI BIAYA LANGGANAN BULANAN',
    metricVal: 'Rp2,0 Jt',
    metricSub: 'Hanya 1/3 dari kerugian insentif 1 hari dapur disuspend (Rp6.000.000)'
  },
  {
    num: '03',
    tag: 'ORGANIC VALORIZATION • ZERO LANDFILL',
    title: 'Penyaluran sisa pangan terpilah ke budidaya Maggot BSF',
    desc: 'Setiap SPPG menghasilkan 20–30 kg sisa organik per hari. Wadah terpilah berstandar DapurSirkular dijemput terjadwal menuju mitra pembudidaya Black Soldier Fly (BSF) lokal untuk dikonversi menjadi pakan ternak berprotein tinggi dan pupuk kasgot.',
    bullets: [
      'Mengalihkan 44–66 ton sisa pangan per bulan (per 100 SPPG) dari beban TPA.',
      'Konversi biokonversi menghasilkan ~18% biomassa maggot segar dan ~30% pupuk kasgot.',
      'Catatan timbangan digital per dapur terekam langsung di buku besar ketertelusuran.'
    ],
    metricLabel: 'REDUKSI BEBAN SAMPAH ORGANIK TPA',
    metricVal: '100%',
    metricSub: 'Sisa pangan dapur tersalurkan pada hari yang sama ke mitra biokonversi'
  },
  {
    num: '04',
    tag: 'BIOFUEL & SAF FEEDSTOCK • OFFTAKER BERIZIN',
    title: 'Rantai pasok jelantah & lemak menuju Biodiesel / Bioavtur',
    desc: 'Minyak jelantah dapur dan lemak hasil kuras grease trap tidak lagi mencemari badan air atau pasar gelap, melainkan dikumpulkan oleh pengumpul berizin dengan ketertelusuran asal-usul (chain of custody) untuk bahan baku biodiesel dan bioavtur.',
    bullets: [
      'Potensi ~550 liter jelantah/SPPG/bulan (Rp385 juta/bulan per 100 SPPG pada acuan Rp7.000/L).',
      'Menciptakan pendapatan bagi hasil sirkular sekaligus menurunkan beban minyak-lemak IPAL.',
      'Manifest serah-terima digital siap diverifikasi pembeli energi bersih (ISCC).'
    ],
    metricLabel: 'NILAI EKONOMI JELANTAH (100 SPPG)',
    metricVal: 'Rp385 Jt/bln',
    metricSub: 'Berdasarkan volume 55.000 liter/bulan pada harga acuan BGN Rp7.000/liter'
  },
  {
    num: '05',
    tag: 'AUTOMATED GOVTECH COMPLIANCE • PERBGN 1/2026',
    title: 'Dasbor kepatuhan & laporan triwulan otomatis BGN / DLH',
    desc: 'Staf dapur tidak perlu lagi menyusun laporan lingkungan secara manual. Seluruh foto kunjungan ber-timestamp, pembacaan sensor harian, volume limbah tersalur, dan hasil uji lab efluen triwulan dikompilasi menjadi dokumen resmi siap cetak.',
    bullets: [
      'Mencakup evaluasi 5 parameter kunci efluen (pH, BOD, COD, TSS, Minyak & Lemak).',
      'Antarmuka berbahasa Indonesia yang ringkas bagi kepala SPPG dan yayasan mitra.',
      'Siap ditunjukkan sewaktu-waktu saat inspeksi Satgas MBG, Dinas Kesehatan, atau DLH.'
    ],
    metricLabel: 'BEBAN ADMINISTRASI STAF DAPUR',
    metricVal: '0 Jam',
    metricSub: 'Pelaporan kepatuhan Peraturan BGN No. 1/2026 terotomatisasi penuh'
  }
];

const DEFAULT_DATA = {
  activeSppgId: 'SDA-03',
  selectedTileAction: 'Kuras Grease Trap',
  mapFocus: 'SPPG',
  kitchens: [
    {
      id: 'SDA-03',
      shortName: 'SPPG Sidoarjo Waru 03',
      name: 'SPPG Sidoarjo - Waru Industri 03',
      yayasan: 'Mitra Boga Mandiri Sidoarjo',
      pic: 'Hj. Ratna Dewi Lestari, S.Gz.',
      address: 'Jl. Raya Tropodo No. 112, Waru, Sidoarjo',
      portions: 3500,
      nodeId: 'DS-IOT-SDA03',
      fatCm: 8.6,
      ph: 6.4,
      ntu: 44,
      bod: 28.2,
      cod: 74.5,
      tss: 27.8,
      oil: 4.6,
      dist: '4,2 km',
      coords: { x: 155, y: 215 }
    },
    {
      id: 'SBY-01',
      shortName: 'SPPG Surabaya Rungkut 01',
      name: 'SPPG Surabaya - Rungkut Madya 01',
      yayasan: 'Yayasan Gizi Nusantara Sejahtera',
      pic: 'Drs. H. Bambang Sutrisno',
      address: 'Jl. Rungkut Madya No. 48, Gunung Anyar, Surabaya',
      portions: 3200,
      nodeId: 'DS-IOT-SBY01',
      fatCm: 2.4,
      ph: 7.2,
      ntu: 17,
      bod: 22.4,
      cod: 56.0,
      tss: 19.5,
      oil: 3.1,
      dist: '1,8 km',
      coords: { x: 215, y: 125 }
    },
    {
      id: 'GSK-02',
      shortName: 'SPPG Gresik Kebomas 02',
      name: 'SPPG Gresik - Kebomas 02',
      yayasan: 'Yayasan Karya Pangan Gresik',
      pic: 'Ir. M. Wahyudi Santoso',
      address: 'Jl. Dr. Wahidin S. No. 89, Kebomas, Gresik',
      portions: 3000,
      nodeId: 'DS-IOT-GSK02',
      fatCm: 1.4,
      ph: 7.4,
      ntu: 14,
      bod: 19.8,
      cod: 49.2,
      tss: 17.5,
      oil: 2.1,
      dist: '9,4 km',
      coords: { x: 80, y: 88 }
    }
  ],
  logs: [
    {
      time: '2026-12-22 21:15:08',
      nodeId: 'DS-IOT-SDA03',
      sppg: 'SPPG Sidoarjo - Waru Industri 03',
      fatCm: 8.6,
      ph: 6.4,
      ntu: 44,
      status: 'WASPADA',
      action: 'Melewati ambang 8,0 cm -> Tiket pengurasan terjadwal H-2 aktif'
    },
    {
      time: '2026-12-22 21:00:00',
      nodeId: 'DS-IOT-SBY01',
      sppg: 'SPPG Surabaya - Rungkut Madya 01',
      fatCm: 2.4,
      ph: 7.2,
      ntu: 17,
      status: 'AMAN',
      action: 'Efluen terkendali di bawah baku mutu Kepmen LH 2760/2026'
    },
    {
      time: '2026-12-21 16:20:11',
      nodeId: 'DS-IOT-GSK02',
      sppg: 'SPPG Gresik - Kebomas 02',
      fatCm: 1.4,
      ph: 7.4,
      ntu: 14,
      status: 'AMAN',
      action: 'Kalibrasi pasca-kuras rutin (lemak turun dari 8,5 cm -> 1,4 cm)'
    }
  ],
  batches: [
    {
      id: 'DS-20261221-GSK02',
      sppg: 'SPPG Gresik - Kebomas 02',
      time: '21 Des 2026, 16:20',
      orgKg: 28.0,
      ucoLtr: 26.5,
      mitraOrg: 'Sentra Biokonversi Gresik Mandiri',
      mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)',
      valRp: 227500
    },
    {
      id: 'DS-20261220-SBY01',
      sppg: 'SPPG Surabaya - Rungkut Madya 01',
      time: '20 Des 2026, 16:50',
      orgKg: 25.5,
      ucoLtr: 22.0,
      mitraOrg: 'Rumah Maggot Rungkut Lestari',
      mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)',
      valRp: 192250
    },
    {
      id: 'DS-20261218-SDA03',
      sppg: 'SPPG Sidoarjo - Waru Industri 03',
      time: '18 Des 2026, 16:15',
      orgKg: 29.0,
      ucoLtr: 25.0,
      mitraOrg: 'BSF Agro Sirkular Sidoarjo',
      mitraUco: 'Koperasi Bioavtur Nusantara (ISCC)',
      valRp: 218500
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn(e);
  }
}

function dec(v, d = 1) {
  return Number(v).toFixed(d).replace('.', ',');
}

function rp(v) {
  return 'Rp' + Math.round(v).toLocaleString('id-ID');
}

function activeKitchen() {
  return state.kitchens.find((k) => k.id === state.activeSppgId) || state.kitchens[0];
}

function evaluateStatus(fatCm, ph, ntu) {
  if (fatCm >= 10.0 || ph < 6.0 || ph > 9.0 || ntu >= 55) {
    return {
      code: 'KRITIS',
      pill: 'st-crit',
      theme: 'kritis-theme',
      shortText: 'Kritis • Dispatch Darurat Hari Ini!',
      desc: 'Ambang kritis terlampaui! Tim rute terdekat dikerahkan sore ini di luar jam produksi untuk mencegah luapan lemak & sanksi suspend Rp6 juta/hari.'
    };
  }
  if (fatCm >= 8.0 || ph < 6.3 || ph > 8.7 || ntu >= 40) {
    return {
      code: 'WASPADA',
      pill: 'st-warn',
      theme: 'waspada-theme',
      shortText: 'Waspada • Jadwal Kuras H-2',
      desc: 'Ketebalan lemak melampaui ambang peringatan dini 8,0 cm. Sistem telah menjadwalkan pengurasan rute bersama sebelum efluen melewati baku mutu.'
    };
  }
  return {
    code: 'AMAN',
    pill: 'st-ok',
    theme: '',
    shortText: 'Patuh & Terkendali (Aman)',
    desc: 'Ketinggian lemak grease trap, pH, dan kekeruhan outlet IPAL memenuhi baku mutu Peraturan BGN No. 1/2026. Laporan terekam otomatis.'
  };
}

/* POPULATE SELECTORS */
function syncDropdowns() {
  ['hero-sppg-select', 'p-sppg-sel'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = state.kitchens
      .map((k) => `<option value="${k.id}" ${k.id === state.activeSppgId ? 'selected' : ''}>${k.shortName}</option>`)
      .join('');
  });
}

function selectKitchen(id) {
  state.activeSppgId = id;
  saveState();
  renderEverything();
}

/* HERO 3-DEVICE STAGE + BIRKAR A/B/C OPTICAL CALLOUT SCHEMATIC */
function renderHeroStage() {
  const k = activeKitchen();
  const st = evaluateStatus(k.fatCm, k.ph, k.ntu);

  document.getElementById('hero-node-id').textContent = k.nodeId;
  document.getElementById('hero-fat-val').textContent = dec(k.fatCm, 1) + ' cm';
  document.getElementById('hero-ph-val').textContent = dec(k.ph, 1);
  document.getElementById('hero-ntu-val').textContent = Math.round(k.ntu) + ' NTU';

  // Left Kepala SPPG mini phone
  const badge = document.getElementById('rp-left-badge');
  badge.className = 'pill-status ' + st.pill;
  badge.textContent = st.code;
  document.getElementById('rp-left-sppg').textContent = k.shortName;
  document.getElementById('rp-left-fat').textContent = dec(k.fatCm, 1) + ' cm';
  document.getElementById('rp-left-note').textContent = st.shortText;

  // Birkar-inspired precision technical schematic with A, B, C leader-line rings
  const fatH = Math.max(8, Math.min(68, (k.fatCm / 12) * 68));
  const fatCol = st.code === 'KRITIS' ? '#ef4444' : st.code === 'WASPADA' ? '#f59e0b' : '#08deaa';

  document.getElementById('hero-schematic-svg').innerHTML = `
    <svg viewBox="0 0 560 175" width="100%" height="175" style="background:#090d0b; border-radius:10px; display:block;">
      <!-- Subtle Blueprint Grid -->
      <line x1="0" y1="44" x2="560" y2="44" stroke="rgba(255,255,255,0.05)" />
      <line x1="0" y1="88" x2="560" y2="88" stroke="rgba(255,255,255,0.05)" />
      <line x1="0" y1="132" x2="560" y2="132" stroke="rgba(255,255,255,0.05)" />

      <!-- Grease Trap Vessel -->
      <rect x="64" y="38" width="240" height="114" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.38)" stroke-width="1.5" />
      <!-- Fat Layer -->
      <rect x="66" y="54" width="166" height="${fatH}" fill="${fatCol}" opacity="0.86" />
      <!-- Clarified Water -->
      <rect x="66" y="${54 + fatH}" width="236" height="${Math.max(14, 96 - fatH)}" fill="#38bdf8" opacity="0.22" />
      <!-- Baffles -->
      <line x1="128" y1="48" x2="128" y2="134" stroke="rgba(255,255,255,0.5)" stroke-width="2.2" />
      <line x1="232" y1="38" x2="232" y2="124" stroke="rgba(255,255,255,0.5)" stroke-width="2.2" />
      <!-- 8cm Early Warning Threshold -->
      <line x1="66" y1="99" x2="232" y2="99" stroke="#ef4444" stroke-dasharray="4,3" stroke-width="1.2" />

      <!-- Outlet Pipe to IPAL -->
      <rect x="304" y="88" width="110" height="16" fill="rgba(56,189,248,0.25)" stroke="rgba(255,255,255,0.35)" />

      <!-- Birkar-style Callout Ring A (Ultrasonic Sensor) -->
      <circle cx="156" cy="38" r="7" fill="none" stroke="#08deaa" stroke-width="1.4" />
      <line x1="163" y1="34" x2="195" y2="18" stroke="#08deaa" stroke-width="1" />
      <text x="200" y="21" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#08deaa">A · SENSOR ULTRASONIK 12V</text>

      <!-- Birkar-style Callout Ring B (Fat Layer Thickness) -->
      <circle cx="182" cy="${54 + Math.min(fatH / 2, 32)}" r="7" fill="none" stroke="#ffffff" stroke-width="1.3" />
      <line x1="189" y1="${54 + Math.min(fatH / 2, 32)}" x2="335" y2="54" stroke="rgba(255,255,255,0.65)" stroke-width="1" />
      <text x="340" y="53" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="11.5" fill="#ffffff">B · Lemak terukur ${dec(k.fatCm, 1)} cm (Ambang 8,0 cm)</text>

      <!-- Birkar-style Callout Ring C (Outlet pH & NTU) -->
      <circle cx="358" cy="96" r="7" fill="none" stroke="#08deaa" stroke-width="1.4" />
      <line x1="364" y1="101" x2="388" y2="128" stroke="#08deaa" stroke-width="1" />
      <text x="340" y="142" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#e2e8f0">C · OUTLET pH ${dec(k.ph, 1)} | ${Math.round(k.ntu)} NTU</text>
    </svg>
  `;
}

/* MODULE 02: TASA INTERACTIVE ARCHITECTURE TABS */
function selectArchitectureTab(idx, btn) {
  document.querySelectorAll('.tasa-pill-tab').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderArchitectureCard(idx);
}

function renderArchitectureCard(idx) {
  const item = ARCHITECTURE_TABS[idx];
  const box = document.getElementById('feat-showcase-content');
  if (!box) return;
  box.innerHTML = `
    <div>
      <div class="feat-num-circle">${item.num}</div>
      <div class="mono" style="font-size:0.7rem; letter-spacing:0.09em; color:#09926f; font-weight:700; margin-bottom:8px;">${item.tag}</div>
      <h3 style="font-family:var(--font-sans); font-size:1.65rem; font-weight:600; line-height:1.18; margin-bottom:12px;">${item.title}</h3>
      <p style="color:var(--ink-body); font-size:0.94rem; margin-bottom:16px;">${item.desc}</p>
      <ul style="padding-left:18px; font-size:0.88rem; color:var(--ink-body); line-height:1.6;">
        ${item.bullets.map((b) => `<li style="margin-bottom:6px;">${b}</li>`).join('')}
      </ul>
    </div>
    <div class="feat-visual-panel tabular">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.14); padding-bottom:12px;">
        <span class="mono" style="font-size:0.7rem; color:var(--mint-vivid);">${item.metricLabel}</span>
        <span class="mono" style="font-size:0.68rem; opacity:0.65;">DAPURSIRKULAR SPEC</span>
      </div>
      <div style="margin:24px 0;">
        <div style="font-family:var(--font-sans); font-size:clamp(2.6rem, 4.5vw, 3.9rem); font-weight:600; color:var(--mint-vivid); line-height:1;">
          ${item.metricVal}
        </div>
        <p style="font-size:0.88rem; color:var(--ink-on-dark-soft); margin-top:10px;">${item.metricSub}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; font-family:var(--font-mono); font-size:0.7rem; color:rgba(255,255,255,0.7);">
        <span>STATUS: TERINTEGRASI MVP</span>
        <a href="#simulator-live" style="color:var(--mint-vivid); text-decoration:none;">UJI DI SIMULATOR &rarr;</a>
      </div>
    </div>
  `;
}

/* MODULE 03: 5-SCREEN MOBILE APP PROTOTYPE */
function switchPhoneTab(tab) {
  ['discover', 'map', 'home', 'siaga', 'profile'].forEach((t) => {
    document.getElementById('pscreen-' + t)?.classList.toggle('active', t === tab);
    document.getElementById('bnav-' + t)?.classList.toggle('active', t === tab);
  });
  const vp = document.getElementById('phone-viewport');
  if (vp) vp.scrollTop = 0;
  closePhoneModal();
}

function renderPhoneApp() {
  const k = activeKitchen();
  const st = evaluateStatus(k.fatCm, k.ph, k.ntu);

  // Screen 3: Home
  const bg = document.getElementById('p-home-bg');
  bg.className = 'home-atmos tabular ' + st.theme;
  document.getElementById('p-home-fat').textContent = dec(k.fatCm, 1) + ' cm';
  document.getElementById('p-home-status').textContent = st.shortText;
  document.getElementById('p-home-ph').textContent = 'pH: ' + dec(k.ph, 1);
  document.getElementById('p-home-ntu').textContent = Math.round(k.ntu) + ' NTU';
  document.getElementById('p-bgn-desc').textContent = st.desc;

  const labels = ['Hari Ini', 'Besok', 'H+2', 'H+3'];
  document.getElementById('p-forecast-grid').innerHTML = labels
    .map((l, i) => {
      const val = Math.min(11.8, k.fatCm + i * 0.85);
      const dot = val >= 10 ? '&#128308;' : val >= 8 ? '&#128993;' : '&#128994;';
      return `<div class="f-day"><div style="opacity:0.75; font-size:0.62rem;">${l}</div><div style="margin:2px 0;">${dot}</div><strong>${dec(val, 1)}</strong></div>`;
    })
    .join('');

  // Screen 5: Profile
  document.getElementById('p-prof-name').textContent = k.shortName;
  document.getElementById('p-prof-pic').textContent = k.pic;
  document.getElementById('p-prof-node').textContent = k.nodeId;
  const pBadge = document.getElementById('p-prof-badge');
  pBadge.className = 'pill-status ' + st.pill;
  pBadge.textContent = st.code === 'KRITIS' ? 'SIAGA' : 'PATUH';
  document.getElementById('p-prof-lab').textContent =
    `BOD ${dec(k.bod, 1)} | COD ${dec(k.cod, 1)} | TSS ${dec(k.tss, 1)} | Lemak ${dec(k.oil, 1)} mg/L`;

  renderPhoneCatalog();
  renderPhoneVectorMap();
}

function renderPhoneCatalog() {
  const q = (document.getElementById('p-search')?.value || '').toLowerCase();
  document.getElementById('p-batch-count').textContent = state.batches.length + ' Batch';

  const list = state.batches.filter(
    (b) => !q || b.id.toLowerCase().includes(q) || b.sppg.toLowerCase().includes(q) || b.mitraOrg.toLowerCase().includes(q)
  );

  document.getElementById('p-catalog-list').innerHTML = list
    .map(
      (b) => `
      <div class="catalog-card" onclick="openBatchDetail('${b.id}')">
        <div style="display:flex; justify-content:space-between; font-size:0.66rem; margin-bottom:4px;">
          <span class="mono" style="font-weight:800; color:#09926f;">${b.id}</span>
          <span style="color:var(--ink-muted);">${b.time}</span>
        </div>
        <div style="font-weight:800; font-size:0.82rem; margin-bottom:4px;">${b.sppg}</div>
        <div style="font-size:0.72rem; color:var(--ink-body); margin-bottom:8px;">
          ${dec(b.orgKg, 1)} kg pangan &rarr; Maggot BSF &bull; ${dec(b.ucoLtr, 1)} L jelantah &rarr; Biofuel
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong class="mono" style="font-size:0.82rem;">${rp(b.valRp)}</strong>
          <span class="pill-status st-ok">Terverifikasi &rarr;</span>
        </div>
      </div>
    `
    )
    .join('');
}

function setMapFocus(mode) {
  state.mapFocus = mode;
  renderPhoneVectorMap();
}

function renderPhoneVectorMap() {
  const k = activeKitchen();
  let dest = k.shortName;
  let dist = k.dist;
  let target = k.coords;

  if (state.mapFocus === 'MAGGOT') {
    dest = 'BSF Agro Sirkular Sidoarjo';
    dist = '5,6 km';
    target = { x: 248, y: 265 };
  } else if (state.mapFocus === 'BIOFUEL') {
    dest = 'PT Hijau Energi Biofuel Jatim';
    dist = '6,8 km';
    target = { x: 86, y: 280 };
  } else if (state.mapFocus === 'LAB') {
    dest = 'Lab Uji Lingkungan Terakreditasi';
    dist = '3,4 km';
    target = { x: 260, y: 74 };
  }

  document.getElementById('pmap-dest').textContent = dest;
  document.getElementById('pmap-dist').textContent = dist;

  const hub = { x: 175, y: 170 };
  document.getElementById('p-vector-map').innerHTML = `
    <rect width="330" height="350" fill="#e9ece8" />
    <path d="M0 155 Q 165 135 330 175" stroke="#bae6fd" stroke-width="18" fill="none" />
    <path d="M60 0 L 90 350 M 175 0 L 160 350 M 265 0 L 280 350" stroke="#ffffff" stroke-width="9" fill="none" />
    <path d="M0 80 L 330 95 M 0 230 L 330 215" stroke="#ffffff" stroke-width="8" fill="none" />
    <line x1="${hub.x}" y1="${hub.y}" x2="${target.x}" y2="${target.y}" stroke="#090b0a" stroke-width="3" stroke-dasharray="6,5" />

    ${state.kitchens
      .map((item) => {
        const s = evaluateStatus(item.fatCm, item.ph, item.ntu);
        const c = s.code === 'KRITIS' ? '#ef4444' : s.code === 'WASPADA' ? '#f59e0b' : '#09926f';
        return `
        <g style="cursor:pointer" onclick="selectKitchen('${item.id}')">
          <circle cx="${item.coords.x}" cy="${item.coords.y}" r="12" fill="${c}" stroke="#fff" stroke-width="2.5" />
          <text x="${item.coords.x}" y="${item.coords.y + 22}" text-anchor="middle" font-family="JetBrains Mono" font-size="8" font-weight="800">${item.id}</text>
        </g>`;
      })
      .join('')}

    <circle cx="248" cy="265" r="11" fill="#15803d" stroke="#fff" stroke-width="2" />
    <text x="248" y="285" text-anchor="middle" font-size="8" font-weight="700">Maggot</text>

    <circle cx="86" cy="280" r="11" fill="#0369a1" stroke="#fff" stroke-width="2" />
    <text x="86" y="300" text-anchor="middle" font-size="8" font-weight="700">Biofuel</text>

    <circle cx="260" cy="74" r="10" fill="#4f46e5" stroke="#fff" stroke-width="2" />
    <text x="260" y="92" text-anchor="middle" font-size="8" font-weight="700">Lab Uji</text>

    <circle cx="${hub.x}" cy="${hub.y}" r="7" fill="#08deaa" stroke="#090b0a" stroke-width="3" />
  `;
}

function triggerSensorSim(fat, ph, ntu) {
  const k = activeKitchen();
  k.fatCm = fat;
  k.ph = ph;
  k.ntu = ntu;
  const st = evaluateStatus(fat, ph, ntu);

  state.logs.unshift({
    time: new Date().toISOString().slice(0, 19).replace('T', ' '),
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: fat,
    ph: ph,
    ntu: ntu,
    status: st.code,
    action: st.code === 'AMAN' ? 'Simulasi sensor normal' : 'Simulasi lewat ambang -> Peringatan dini aktif'
  });

  saveState();
  renderEverything();
  notify(`Sensor ${k.nodeId}: Lemak ${dec(fat, 1)} cm | pH ${dec(ph, 1)} | ${ntu} NTU (${st.code})`);
}

function pickTile(btn, actionName) {
  state.selectedTileAction = actionName;
  document.querySelectorAll('.inc-tile').forEach((b) => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function submitInspection() {
  const fatAfter = Number(document.getElementById('inp-fat').value) || 0.8;
  const orgKg = Number(document.getElementById('inp-org').value) || 26.5;
  const ucoLtr = Number(document.getElementById('inp-uco').value) || 24.0;
  recordCleaningAndBatch(fatAfter, orgKg, ucoLtr);
  switchPhoneTab('home');
}

function quickCompleteCleanFromStage() {
  recordCleaningAndBatch(0.8, 26.5, 24.0);
}

function recordCleaningAndBatch(fatAfter, orgKg, ucoLtr) {
  const k = activeKitchen();
  const oldFat = k.fatCm;
  k.fatCm = fatAfter;
  k.ph = 7.2;
  k.ntu = 15;

  const valRp = Math.round(ucoLtr * 7000 + orgKg * 1500);
  const batchId = `DS-20261222-${k.id.replace('-', '')}-${state.batches.length + 1}`;

  state.batches.unshift({
    id: batchId,
    sppg: k.name,
    time: '22 Des 2026, Baru saja',
    orgKg,
    ucoLtr,
    mitraOrg: 'BSF Agro Sirkular Koridor Jatim',
    mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)',
    valRp
  });

  state.logs.unshift({
    time: new Date().toISOString().slice(0, 19).replace('T', ' '),
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: fatAfter,
    ph: 7.2,
    ntu: 15,
    status: 'AMAN',
    action: `${state.selectedTileAction}: lemak turun ${dec(oldFat, 1)} -> ${dec(fatAfter, 1)} cm (K3 Terverifikasi)`
  });

  saveState();
  renderEverything();
  notify(`Kuras selesai! Batch ${batchId} (${rp(valRp)}) tercatat & status ${k.shortName} AMAN.`);
}

/* PHONE MODALS */
function openBatchDetail(batchId) {
  const b = state.batches.find((x) => x.id === batchId);
  if (!b) return;
  document.getElementById('p-sheet-title').textContent = 'Rantai Ketertelusuran Batch';
  document.getElementById('p-sheet-body').innerHTML = `
    <div class="mono" style="background:var(--canvas-stone); padding:8px 10px; border-radius:8px; font-weight:700; margin-bottom:10px;">${b.id}</div>
    <p style="margin-bottom:6px;"><strong>Unit Asal:</strong> ${b.sppg}</p>
    <p style="margin-bottom:6px;"><strong>Sisa Pangan:</strong> ${dec(b.orgKg, 1)} kg &rarr; ${b.mitraOrg} (~${dec(b.orgKg * 0.18, 1)} kg maggot segar).</p>
    <p style="margin-bottom:6px;"><strong>Minyak Jelantah:</strong> ${dec(b.ucoLtr, 1)} Liter &rarr; ${b.mitraUco}.</p>
    <p style="margin-bottom:12px;"><strong>Nilai Ekonomi:</strong> <strong class="mono">${rp(b.valRp)}</strong></p>
    <button type="button" onclick="closePhoneModal(); openReportModal();" style="width:100%; border:none; background:var(--void-black); color:var(--mint-vivid); padding:10px; border-radius:8px; font-family:var(--font-mono); font-size:0.7rem; font-weight:800; cursor:pointer;">BUKA LAPORAN BGN LENGKAP</button>
  `;
  document.getElementById('p-sheet-backdrop').classList.add('open');
}

function openPhoneBakuMutu() {
  const k = activeKitchen();
  document.getElementById('p-sheet-title').textContent = '5 Parameter Baku Mutu IPAL';
  document.getElementById('p-sheet-body').innerHTML = `
    <table class="report-table tabular" style="margin-top:4px;">
      <thead><tr><th>Parameter</th><th>Batas</th><th>Hasil</th></tr></thead>
      <tbody>
        <tr><td>pH Outlet</td><td>6,0–9,0</td><td class="mono">${dec(k.ph, 1)}</td></tr>
        <tr><td>BOD</td><td>&le;30 mg/L</td><td class="mono">${dec(k.bod, 1)}</td></tr>
        <tr><td>COD</td><td>&le;100 mg/L</td><td class="mono">${dec(k.cod, 1)}</td></tr>
        <tr><td>TSS</td><td>&le;30 mg/L</td><td class="mono">${dec(k.tss, 1)}</td></tr>
        <tr><td>Minyak &amp; Lemak</td><td>&le;5,0 mg/L</td><td class="mono">${dec(k.oil, 1)}</td></tr>
      </tbody>
    </table>
  `;
  document.getElementById('p-sheet-backdrop').classList.add('open');
}

function closePhoneModal() {
  document.getElementById('p-sheet-backdrop')?.classList.remove('open');
}

/* CIRCULAR ECONOMY CALCULATOR */
function updateCircularCalc() {
  const n = Number(document.getElementById('rng-sppg').value);
  const org = Number(document.getElementById('rng-org').value);
  const sus = Number(document.getElementById('rng-sus').value);

  document.getElementById('lbl-c-sppg').textContent = n + ' SPPG';
  document.getElementById('lbl-c-org').textContent = org + ' kg/hari';
  document.getElementById('lbl-c-sus').textContent = sus + ' hari';

  const saved = n * sus * 6000000;
  const sub = n * 2000000;
  const ratio = saved / sub;

  const ton = (n * org * 22) / 1000;
  const maggot = ton * 0.18;
  const kasgot = ton * 0.30;

  const ucoL = n * 550;
  const ucoRp = ucoL * 7000;

  document.getElementById('out-saved').textContent = rp(saved) + ' / bln';
  document.getElementById('out-ratio').textContent = `Total biaya langganan ${rp(sub)}/bln (Rasio proteksi ${dec(ratio, 1)}x lipat)`;
  document.getElementById('out-ton').textContent = dec(ton, 1) + ' Ton / bln';
  document.getElementById('out-maggot').textContent = `~${dec(maggot, 1)} ton maggot & ${dec(kasgot, 1)} ton kasgot`;
  document.getElementById('out-uco').textContent =
    ucoRp >= 1e9 ? 'Rp' + dec(ucoRp / 1e9, 2) + ' M / bln' : 'Rp' + dec(ucoRp / 1e6, 1) + ' Jt / bln';
  document.getElementById('out-ucoltr').textContent = `${ucoL.toLocaleString('id-ID')} Liter/bln @ Rp7.000/L`;
}

/* FULLSCREEN FOCUS MODE */
function toggleFocusApp(on) {
  document.body.classList.toggle('app-only-mode', on);
  if (on) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    notify('Mode Fokus Layar HP aktif — siap untuk rekam video demo!');
  }
}

/* PRINTABLE A4 REPORT & TKT-3 SENSOR LOG MODAL */
function openReportModal() {
  const k = activeKitchen();
  document.getElementById('rep-meta').innerHTML = `
    <div><strong>Unit SPPG:</strong> ${k.name}</div>
    <div><strong>Yayasan / Mitra:</strong> ${k.yayasan}</div>
    <div><strong>Penanggung Jawab:</strong> ${k.pic}</div>
    <div><strong>Kapasitas:</strong> ${k.portions.toLocaleString('id-ID')} Porsi / Hari</div>
    <div><strong>Alamat:</strong> ${k.address}</div>
    <div><strong>Node Sensor IoT:</strong> <span class="mono">${k.nodeId}</span> (5&ndash;12V DC IP67)</div>
  `;

  const phOk = k.ph >= 6.0 && k.ph <= 9.0;
  document.getElementById('rep-eff-tbody').innerHTML = `
    <tr><td><strong>Ketebalan Lemak Grease Trap</strong></td><td>&lt; 8,0 cm (Ambang Dini)</td><td class="mono">${dec(k.fatCm, 1)} cm</td><td>Sensor Ultrasonik IoT</td><td><span class="pill-status ${k.fatCm < 8 ? 'st-ok' : 'st-warn'}">${k.fatCm < 8 ? 'Terkendali' : 'Terjadwal Kuras'}</span></td></tr>
    <tr><td><strong>pH Efluen Outlet IPAL</strong></td><td>6,0 &ndash; 9,0</td><td class="mono">${dec(k.ph, 1)}</td><td>Sensor Elektrokimia IoT</td><td><span class="pill-status ${phOk ? 'st-ok' : 'st-crit'}">${phOk ? 'Memenuhi BMAL' : 'Perlu Tindakan'}</span></td></tr>
    <tr><td><strong>BOD / COD / TSS</strong></td><td>&le;30 / &le;100 / &le;30 mg/L</td><td class="mono">${dec(k.bod, 1)} / ${dec(k.cod, 1)} / ${dec(k.tss, 1)} mg/L</td><td>Lab Terakreditasi</td><td><span class="pill-status st-ok">Memenuhi BMAL</span></td></tr>
    <tr><td><strong>Minyak &amp; Lemak Efluen</strong></td><td>&le; 5,0 mg/L</td><td class="mono">${dec(k.oil, 1)} mg/L</td><td>Lab Terakreditasi</td><td><span class="pill-status st-ok">Memenuhi BMAL</span></td></tr>
  `;

  document.getElementById('rep-log-tbody').innerHTML = state.logs
    .slice(0, 8)
    .map((l) => {
      const cls = l.status === 'KRITIS' ? 'st-crit' : l.status === 'WASPADA' ? 'st-warn' : 'st-ok';
      return `<tr><td class="mono">${l.time}</td><td class="mono"><strong>${l.nodeId}</strong></td><td>${l.sppg}</td><td class="mono">${dec(l.fatCm, 1)} cm</td><td class="mono">${dec(l.ph, 1)}</td><td class="mono">${Math.round(l.ntu)} NTU</td><td><span class="pill-status ${cls}">${l.status}</span> ${l.action}</td></tr>`;
    })
    .join('');

  document.getElementById('rep-batch-tbody').innerHTML = state.batches
    .slice(0, 6)
    .map(
      (b) =>
        `<tr><td class="mono"><strong>${b.id}</strong></td><td>${b.time}</td><td>${b.sppg}</td><td>${dec(b.orgKg, 1)} kg &rarr; ${b.mitraOrg}</td><td>${dec(b.ucoLtr, 1)} L &rarr; ${b.mitraUco}</td><td class="mono"><strong>${rp(b.valRp)}</strong></td></tr>`
    )
    .join('');

  document.getElementById('report-modal').classList.add('open');
}

function closeReportModal() {
  document.getElementById('report-modal').classList.remove('open');
}

function updateSurabayaClock() {
  const el = document.getElementById('live-sby-clock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  el.textContent = fmt.format(new Date()).replace(/\./g, ':') + ' WIB';
}

function notify(msg) {
  const bar = document.getElementById('toast-bar');
  bar.textContent = msg;
  bar.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => bar.classList.remove('show'), 3300);
}

function renderEverything() {
  syncDropdowns();
  renderHeroStage();
  renderPhoneApp();
}

document.addEventListener('DOMContentLoaded', () => {
  renderEverything();
  renderArchitectureCard(0);
  updateCircularCalc();
  updateSurabayaClock();
  setInterval(updateSurabayaClock, 1000);
});
