const STORAGE_KEY = 'dapursirkular_jaga_ref_v2';

const INITIAL_STATE = {
  activeSppgId: 'SDA-03',
  discoverFilter: 'all',
  selectedActionType: 'Kuras Grease Trap',
  selectedUrgency: 'Terjadwal H-2',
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
      oilGrease: 4.6,
      distKm: '4,2 km',
      etaText: '~11 mnt (Luar Jam Masak)',
      mapCoords: { x: 165, y: 250 }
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
      fatCm: 2.8,
      ph: 7.2,
      ntu: 17,
      bod: 22.4,
      cod: 56.0,
      tss: 19.5,
      oilGrease: 3.1,
      distKm: '1,8 km',
      etaText: '~6 mnt (Koridor Rungkut)',
      mapCoords: { x: 215, y: 150 }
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
      oilGrease: 2.1,
      distKm: '9,4 km',
      etaText: '~19 mnt (Rute Gresik)',
      mapCoords: { x: 92, y: 112 }
    }
  ],
  sensorLogs: [
    {
      time: '2026-12-22 19:45:10',
      nodeId: 'DS-IOT-SDA03',
      sppg: 'SPPG Sidoarjo - Waru Industri 03',
      fatCm: 8.6,
      ph: 6.4,
      ntu: 44,
      status: 'WASPADA',
      note: 'Lewat ambang dini 8,0 cm -> Tiket kuras H-2 aktif otomatis'
    },
    {
      time: '2026-12-22 19:30:02',
      nodeId: 'DS-IOT-SBY01',
      sppg: 'SPPG Surabaya - Rungkut Madya 01',
      fatCm: 2.8,
      ph: 7.2,
      ntu: 17,
      status: 'AMAN',
      note: 'Operasi normal; efluen di bawah baku mutu'
    },
    {
      time: '2026-12-21 16:10:44',
      nodeId: 'DS-IOT-GSK02',
      sppg: 'SPPG Gresik - Kebomas 02',
      fatCm: 1.4,
      ph: 7.4,
      ntu: 14,
      status: 'AMAN',
      note: 'Verifikasi pasca-pengurasan terjadwal (lemak turun dari 8,5 cm)'
    }
  ],
  batches: [
    {
      id: 'DS-20261221-GSK02',
      category: 'batch',
      icon: '&#9851;',
      tag: 'Pakan Maggot & Biofuel',
      meta: 'Terverifikasi Hilir',
      title: 'Batch Sirkular SPPG Gresik Kebomas 02',
      desc: '28,0 kg sisa pangan ke Sentra Maggot Gresik + 26,5 L jelantah ke PT Hijau Energi Biofuel.',
      valueNum: 227500,
      sppg: 'SPPG Gresik - Kebomas 02',
      organicKg: 28.0,
      ucoLiter: 26.5,
      greaseKg: 15.0,
      time: '21 Des 2026, 16:20',
      mitraOrg: 'Sentra Biokonversi Gresik Mandiri',
      mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)'
    },
    {
      id: 'DS-20261220-SBY01',
      category: 'batch',
      icon: '&#9981;',
      tag: 'Rantai Pasok Bioavtur',
      meta: 'ISCC Traceable',
      title: 'Batch Jelantah & Organik SPPG Rungkut 01',
      desc: '25,5 kg sisa pangan ke Rumah Maggot Rungkut + 22,0 L jelantah murni (@ Rp7.000/L).',
      valueNum: 192250,
      sppg: 'SPPG Surabaya - Rungkut Madya 01',
      organicKg: 25.5,
      ucoLiter: 22.0,
      greaseKg: 13.5,
      time: '20 Des 2026, 16:50',
      mitraOrg: 'Rumah Maggot Rungkut Lestari Surabaya',
      mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)'
    },
    {
      id: 'DS-20261218-SDA03',
      category: 'batch',
      icon: '&#129382;',
      tag: 'Biokonversi BSF',
      meta: '0% ke TPA',
      title: 'Batch Organik & Lemak SPPG Sidoarjo Waru 03',
      desc: '29,0 kg sisa pangan terpilah menghasilkan ~5,2 kg maggot segar & 8,7 kg pupuk kasgot.',
      valueNum: 218500,
      sppg: 'SPPG Sidoarjo - Waru Industri 03',
      organicKg: 29.0,
      ucoLiter: 25.0,
      greaseKg: 14.0,
      time: '18 Des 2026, 16:15',
      mitraOrg: 'BSF Agro Sirkular Sidoarjo',
      mitraUco: 'Koperasi Bioavtur Nusantara (ISCC)'
    }
  ],
  regulasiDocs: [
    {
      id: 'REG-BGN-01-2026',
      category: 'regulasi',
      icon: '&#9878;',
      tag: 'Wajib Maret 2026',
      meta: 'Peraturan BGN No. 1/2026',
      title: 'Kewajiban Sisa Pangan, Sampah & Air Limbah SPPG',
      desc: 'Setiap SPPG wajib merawat IPAL/grease trap, menyalurkan sisa pangan, & uji efluen 3 bulan sekali. Sanksi: penghentian operasional (kehilangan Rp6 juta/hari).',
      priceLabel: 'Proteksi Penuh',
      ctaLabel: 'Baca Ringkasan'
    },
    {
      id: 'REG-LH-2760-2026',
      category: 'regulasi',
      icon: '&#128167;',
      tag: 'Baku Mutu Efluen',
      meta: 'Kepmen LH No. 2760/2026',
      title: 'Standar 5 Parameter Air Limbah Dapur Massal',
      desc: 'Batas aman efluen: pH 6,0-9,0; BOD <= 30 mg/L; COD <= 100 mg/L; TSS <= 30 mg/L; Minyak & Lemak <= 5 mg/L.',
      priceLabel: '5/5 Terpantau',
      ctaLabel: 'Cek Parameter'
    }
  ],
  chats: [
    {
      type: 'incoming',
      sender: 'Sensor Node DS-IOT-SDA03',
      meta: 'Otomatis • 14:30',
      text: 'PERINGATAN DINI: Ketebalan lemak Grease Trap mencapai 8,6 cm (72%) & kekeruhan 44 NTU. Tiket kuras H-2 diterbitkan.'
    },
    {
      type: 'incoming',
      sender: 'Koordinator Rute #02 DapurSirkular',
      meta: 'Terverifikasi • 14:34',
      text: 'Notifikasi diterima. Armada Rute Sidoarjo-Waru (2 teknisi ber-APD K3) dijadwalkan besok pukul 15.30 WIB di luar jam masak.'
    },
    {
      type: 'outgoing',
      sender: 'Kepala SPPG (Anda)',
      meta: 'Terkirim • 14:40',
      text: 'Siap, produksi makan siang selesai pukul 14.00 WIB. Sekalian ada 24 liter jelantah & sisa sayur hari ini.'
    }
  ]
};

let state = loadAppState();

function loadAppState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn(e);
  }
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn(e);
  }
}

function fmtDec(n, d = 1) {
  return Number(n).toFixed(d).replace('.', ',');
}

function fmtRp(n) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

function getActiveKitchen() {
  return state.kitchens.find((k) => k.id === state.activeSppgId) || state.kitchens[0];
}

function getRiskProfile(fatCm, ph, ntu) {
  if (fatCm >= 10.0 || ph < 6.0 || ph > 9.0 || ntu >= 55) {
    return {
      code: 'KRITIS',
      themeClass: 'kritis-theme',
      label: 'Kritis • Dispatch Darurat Hari Ini!',
      tagClass: 'tag-crit',
      headline: 'DARURAT EFLUEN: Segera Kuras Hari Ini!',
      detail: 'Ambang kritis terlampaui. Tim darurat dikerahkan sore ini di luar jam masak agar tidak memicu bau selokan & sanksi suspend Rp6 juta/hari.'
    };
  }
  if (fatCm >= 8.0 || ph < 6.3 || ph > 8.7 || ntu >= 40) {
    return {
      code: 'WASPADA',
      themeClass: 'waspada-theme',
      label: 'Waspada • Jadwal Kuras H-2',
      tagClass: 'tag-warn',
      headline: 'Peringatan Dini Grease Trap Aktif',
      detail: 'Lapisan lemak melampaui ambang peringatan 8,0 cm. Dapur otomatis masuk jadwal kuras rute bersama sebelum melewati baku mutu.'
    };
  }
  return {
    code: 'AMAN',
    themeClass: '',
    label: 'Patuh & Terkendali (Aman)',
    tagClass: 'tag-ok',
    headline: 'Status Kepatuhan SPPG Aman & Stabil',
    detail: 'Seluruh parameter grease trap & outlet IPAL memenuhi Peraturan BGN No. 1/2026. Laporan kepatuhan terekam otomatis.'
  };
}

/* FULLSCREEN APP RECORDING MODE */
function toggleAppOnlyMode(enable) {
  document.body.classList.toggle('app-only-mode', enable);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (enable) {
    toast('Mode Fokus Aplikasi aktif — siap direkam atau didemokan!');
  }
}

/* PHONE BOTTOM NAV SWITCHING */
function switchPhoneScreen(screenName) {
  const screens = ['discover', 'map', 'home', 'siaga', 'profile'];
  screens.forEach((s) => {
    const scr = document.getElementById('pscreen-' + s);
    const btn = document.getElementById('bnav-' + s);
    if (scr) scr.classList.toggle('active', s === screenName);
    if (btn) btn.classList.toggle('active', s === screenName);
  });
  const vp = document.getElementById('phone-viewport');
  if (vp) vp.scrollTop = 0;
  closePhoneSheet();
}

function jumpToPhoneFeature(screenName, pillBtn) {
  document.querySelectorAll('.feature-white-pill').forEach((b) => b.classList.remove('active-pill'));
  if (pillBtn) pillBtn.classList.add('active-pill');
  switchPhoneScreen(screenName);
}

function scrollAndOpenScreen(screenName) {
  switchPhoneScreen(screenName);
  document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
}

/* POPULATE KITCHEN DROPDOWN */
function renderKitchenDropdown() {
  const sel = document.getElementById('phone-sppg-select');
  if (!sel) return;
  sel.innerHTML = state.kitchens
    .map((k) => `<option value="${k.id}" ${k.id === state.activeSppgId ? 'selected' : ''}>📍 ${k.shortName}</option>`)
    .join('');
}

function changeActiveKitchen(id) {
  state.activeSppgId = id;
  saveAppState();
  renderAllPhoneScreens();
}

/* RENDER SCREEN 3: HOME SENSOR MONITORING */
function renderPhoneHome() {
  const k = getActiveKitchen();
  const risk = getRiskProfile(k.fatCm, k.ph, k.ntu);

  const bg = document.getElementById('home-atmos-bg');
  bg.className = 'home-atmos tabular ' + risk.themeClass;

  document.getElementById('home-fat-reading').textContent = fmtDec(k.fatCm, 1) + ' cm';
  document.getElementById('home-status-label').textContent = risk.label;
  document.getElementById('home-ph-tag').textContent = 'pH Outlet: ' + fmtDec(k.ph, 1);
  document.getElementById('home-ntu-tag').textContent = 'Kekeruhan: ' + Math.round(k.ntu) + ' NTU';

  // Animated Grease Trap Tank Mini SVG
  const fatHeight = Math.max(8, Math.min(46, (k.fatCm / 12) * 46));
  const fatFill = risk.code === 'KRITIS' ? '#ef4444' : risk.code === 'WASPADA' ? '#fbbf24' : '#34d399';
  document.getElementById('home-hero-svg').innerHTML = `
    <svg width="150" height="86" viewBox="0 0 150 86">
      <rect x="25" y="16" width="100" height="62" rx="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="2" />
      <rect x="52" y="4" width="46" height="12" rx="4" fill="#34d399" />
      <text x="75" y="13" text-anchor="middle" font-size="7.5" font-weight="800" fill="#04241b">IOT 12V</text>
      <rect x="27" y="24" width="96" height="${fatHeight}" rx="4" fill="${fatFill}" opacity="0.9" />
      <rect x="27" y="${24 + fatHeight}" width="96" height="${Math.max(8, 52 - fatHeight)}" rx="4" fill="#38bdf8" opacity="0.4" />
      <line x1="26" y1="54" x2="124" y2="54" stroke="#fca5a5" stroke-width="1.3" stroke-dasharray="3,3" />
    </svg>
  `;

  // 4-Day prediction strip
  const dailyAcc = 0.85;
  const days = ['Hari Ini', 'Besok', 'H+2', 'H+3'];
  document.getElementById('home-forecast-days').innerHTML = days
    .map((lbl, idx) => {
      const proj = Math.min(11.9, k.fatCm + idx * dailyAcc);
      const ico = proj >= 10 ? '&#128308;' : proj >= 8 ? '&#128993;' : '&#128994;';
      return `
        <div class="f-day">
          <div class="f-day-lbl">${lbl}</div>
          <div class="f-day-ico">${ico}</div>
          <div class="f-day-val">${fmtDec(proj, 1)} cm</div>
        </div>
      `;
    })
    .join('');

  document.getElementById('home-bgn-headline').textContent = `${risk.headline} (${k.shortName})`;
  document.getElementById('home-bgn-meta').textContent = risk.detail;
}

function simulatePhoneSensor(fat, ph, ntu) {
  const k = getActiveKitchen();
  k.fatCm = fat;
  k.ph = ph;
  k.ntu = ntu;

  const risk = getRiskProfile(fat, ph, ntu);
  const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
  state.sensorLogs.unshift({
    time: nowStr,
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: fat,
    ph: ph,
    ntu: ntu,
    status: risk.code,
    note: risk.code === 'AMAN' ? 'Uji simulasi normal; efluen aman' : 'Uji simulasi ambang -> Peringatan dini otomatis terpicu!'
  });

  saveAppState();
  renderAllPhoneScreens();
  toast(`Sensor ${k.nodeId}: Lemak ${fmtDec(fat, 1)} cm | pH ${fmtDec(ph, 1)} | ${ntu} NTU (${risk.code})`);
}

/* RENDER SCREEN 2: VECTOR ROUTE MAP (EXACT FRAME 02 STYLE!) */
function renderPhoneMap(focusTarget = null) {
  const k = getActiveKitchen();
  const target = focusTarget || k.id;

  let destTitle = k.shortName;
  let dist = k.distKm;
  let eta = k.etaText;
  let destPt = k.mapCoords;

  if (target === 'MAGGOT') {
    destTitle = 'BSF Agro Sirkular Sidoarjo (Maggot)';
    dist = '5,6 km';
    eta = '~14 mnt • Offtaker Pakan';
    destPt = { x: 255, y: 305 };
  } else if (target === 'BIOFUEL') {
    destTitle = 'PT Hijau Energi Biofuel (Berizin)';
    dist = '6,8 km';
    eta = '~16 mnt • Biodiesel/SAF';
    destPt = { x: 95, y: 325 };
  } else if (target === 'LAB') {
    destTitle = 'Lab Uji Lingkungan Terakreditasi';
    dist = '3,4 km';
    eta = '~9 mnt • Uji Triwulan BGN';
    destPt = { x: 268, y: 95 };
  }

  document.getElementById('map-dest-lbl').textContent = destTitle;
  document.getElementById('map-dist-pill').textContent = dist;
  document.getElementById('map-eta-lbl').textContent = eta;

  const originPt = { x: 185, y: 200 };
  const svg = document.getElementById('vector-map-svg');

  svg.innerHTML = `
    <!-- Soft Urban Blocks & River Background -->
    <rect width="350" height="455" fill="#edf3f0" />
    <path d="M0 190 Q 170 165 350 210" stroke="#bae6fd" stroke-width="22" fill="none" />
    <path d="M55 0 L 95 455 M 185 0 L 165 455 M 275 0 L 295 455" stroke="#ffffff" stroke-width="11" fill="none" />
    <path d="M0 95 L 350 120 M 0 265 L 350 245 M 0 365 L 350 350" stroke="#ffffff" stroke-width="10" fill="none" />

    <!-- Area Labels -->
    <text x="20" y="84" font-size="9" font-weight="800" fill="#94a3b8" letter-spacing="1">GRESIK</text>
    <text x="205" y="135" font-size="9" font-weight="800" fill="#94a3b8" letter-spacing="1">RUNGKUT SURABAYA</text>
    <text x="115" y="285" font-size="9" font-weight="800" fill="#94a3b8" letter-spacing="1">WARU SIDOARJO</text>

    <!-- Active Dashed Route Polyline -->
    <line x1="${originPt.x}" y1="${originPt.y}" x2="${destPt.x}" y2="${destPt.y}" stroke="#2563eb" stroke-width="4" stroke-dasharray="8,6" stroke-linecap="round" />

    <!-- Kitchen Pins -->
    ${state.kitchens
      .map((item) => {
        const r = getRiskProfile(item.fatCm, item.ph, item.ntu);
        const col = r.code === 'KRITIS' ? '#dc2626' : r.code === 'WASPADA' ? '#d97706' : '#0f766e';
        return `
        <g style="cursor:pointer" onclick="changeActiveKitchen('${item.id}')">
          <circle cx="${item.mapCoords.x}" cy="${item.mapCoords.y}" r="15" fill="${col}" stroke="#ffffff" stroke-width="3" />
          <text x="${item.mapCoords.x}" y="${item.mapCoords.y + 4}" text-anchor="middle" font-size="11" fill="#fff">&#127858;</text>
          <text x="${item.mapCoords.x}" y="${item.mapCoords.y + 27}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">${item.id}</text>
        </g>
      `;
      })
      .join('')}

    <!-- Maggot BSF Partner Node -->
    <g>
      <circle cx="255" cy="305" r="14" fill="#15803d" stroke="#fff" stroke-width="2.5" />
      <text x="255" y="309" text-anchor="middle" font-size="11" fill="#fff">&#9851;</text>
      <text x="255" y="330" text-anchor="middle" font-size="8" font-weight="800" fill="#14532d">Mitra Maggot</text>
    </g>

    <!-- Biofuel Partner Node -->
    <g>
      <circle cx="95" cy="325" r="14" fill="#0369a1" stroke="#fff" stroke-width="2.5" />
      <text x="95" y="329" text-anchor="middle" font-size="11" fill="#fff">&#9981;</text>
      <text x="95" y="349" text-anchor="middle" font-size="8" font-weight="800" fill="#0c4a6e">Offtaker Biofuel</text>
    </g>

    <!-- Lab Uji Node -->
    <g>
      <circle cx="268" cy="95" r="13" fill="#6d28d9" stroke="#fff" stroke-width="2.5" />
      <text x="268" y="99" text-anchor="middle" font-size="10" fill="#fff">&#129514;</text>
      <text x="268" y="118" text-anchor="middle" font-size="8" font-weight="800" fill="#4c1d95">Lab Uji</text>
    </g>

    <!-- Fleet Origin Node -->
    <circle cx="${originPt.x}" cy="${originPt.y}" r="9" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
  `;
}

function focusMapPin(target, btn) {
  document.querySelectorAll('.dock-item').forEach((d) => d.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (target === 'SDA-03') {
    renderPhoneMap(getActiveKitchen().id);
  } else {
    renderPhoneMap(target);
  }
}

/* RENDER SCREEN 1: DISCOVER / TRACEABILITY & REGULATION */
function setDiscoverFilter(filter, btn) {
  state.discoverFilter = filter;
  document.querySelectorAll('.disc-tab').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderPhoneDiscover();
}

function renderPhoneDiscover() {
  const q = (document.getElementById('disc-search-input')?.value || '').toLowerCase();
  document.getElementById('disc-batch-count').textContent = state.batches.length + ' Batch';

  const items = [
    ...state.batches.map((b) => ({
      ...b,
      priceLabel: fmtRp(b.valueNum),
      ctaLabel: 'Lacak Batch'
    })),
    ...state.regulasiDocs
  ].filter((it) => {
    const matchTab = state.discoverFilter === 'all' || it.category === state.discoverFilter;
    const matchQ = !q || it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q);
    return matchTab && matchQ;
  });

  const container = document.getElementById('disc-cards-container');
  container.innerHTML = items
    .map(
      (it) => `
      <div class="catalog-card" onclick="openItemSheet('${it.id}')">
        <div class="cat-thumb">${it.icon}</div>
        <div class="cat-body">
          <div class="cat-badge-row">
            <span class="cat-tag">${it.tag}</span>
            <span class="cat-meta">${it.meta}</span>
          </div>
          <div class="cat-title">${it.title}</div>
          <div class="cat-desc">${it.desc}</div>
          <div class="cat-foot">
            <span class="cat-price mono">${it.priceLabel}</span>
            <span class="cat-cta">${it.ctaLabel} &rarr;</span>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

/* SLIDE-UP BOTTOM SHEET HANDLERS */
function openItemSheet(itemId) {
  const batch = state.batches.find((b) => b.id === itemId);
  const reg = state.regulasiDocs.find((r) => r.id === itemId);

  const titleEl = document.getElementById('psheet-title');
  const bodyEl = document.getElementById('psheet-body');

  if (batch) {
    titleEl.textContent = 'Bukti Ketertelusuran Batch';
    bodyEl.innerHTML = `
      <div style="background:var(--emerald-50); border:1px solid #bbf7d0; padding:11px; border-radius:12px; margin-bottom:10px;">
        <div class="mono" style="font-weight:800; color:var(--emerald-900);">${batch.id}</div>
        <div style="font-size:0.72rem; color:var(--emerald-800);">Serah-Terima: ${batch.time}</div>
      </div>
      <p style="margin-bottom:8px;"><strong>Asal Dapur:</strong> ${batch.sppg}</p>
      <p style="margin-bottom:8px;"><strong>Sisa Pangan Terpilah:</strong> ${fmtDec(batch.organicKg, 1)} kg &rarr; <em>${batch.mitraOrg}</em> (Estimasi ~${fmtDec(batch.organicKg * 0.18, 1)} kg pakan maggot BSF).</p>
      <p style="margin-bottom:8px;"><strong>Jelantah &amp; Lemak:</strong> ${fmtDec(batch.ucoLiter, 1)} Liter jelantah + ${fmtDec(batch.greaseKg, 1)} kg lemak grease trap &rarr; <em>${batch.mitraUco}</em>.</p>
      <p style="margin-bottom:12px;"><strong>Nilai Ekonomi Sirkular:</strong> <strong class="mono" style="color:var(--emerald-800);">${fmtRp(batch.valueNum)}</strong> (Acuan jelantah BGN Rp7.000/L).</p>
      <button type="button" class="btn-submit-full" onclick="closePhoneSheet(); openDesktopAuditModal();">Buka Dokumen Laporan Resmi BGN</button>
    `;
  } else if (reg) {
    titleEl.textContent = reg.meta;
    bodyEl.innerHTML = `
      <h4 style="font-size:0.9rem; margin-bottom:8px; color:var(--slate-900);">${reg.title}</h4>
      <p style="margin-bottom:10px; line-height:1.5;">${reg.desc}</p>
      <div style="background:var(--slate-100); padding:10px; border-radius:10px; font-size:0.73rem;">
        <strong>Solusi DapurSirkular:</strong> Mengambil alih seluruh perawatan fisik, pemantauan sensor dini, penyaluran ke mitra berizin, dan pelaporan otomatis tanpa menambah beban staf dapur SPPG.
      </div>
    `;
  }

  document.getElementById('phone-sheet-backdrop').classList.add('open');
}

function openComplianceSheet() {
  const k = getActiveKitchen();
  document.getElementById('psheet-title').textContent = '5 Parameter Efluen IPAL';
  document.getElementById('psheet-body').innerHTML = `
    <div style="font-weight:800; margin-bottom:8px;">${k.name}</div>
    <table class="data-table tabular" style="font-size:0.73rem;">
      <thead><tr><th>Parameter</th><th>Baku Mutu</th><th>Hasil</th></tr></thead>
      <tbody>
        <tr><td>pH Outlet (Live)</td><td>6,0 &ndash; 9,0</td><td class="mono"><strong>${fmtDec(k.ph, 1)}</strong></td></tr>
        <tr><td>BOD (Lab)</td><td>&le; 30 mg/L</td><td class="mono"><strong>${fmtDec(k.bod, 1)}</strong></td></tr>
        <tr><td>COD (Lab)</td><td>&le; 100 mg/L</td><td class="mono"><strong>${fmtDec(k.cod, 1)}</strong></td></tr>
        <tr><td>TSS (Lab)</td><td>&le; 30 mg/L</td><td class="mono"><strong>${fmtDec(k.tss, 1)}</strong></td></tr>
        <tr><td>Minyak &amp; Lemak</td><td>&le; 5,0 mg/L</td><td class="mono"><strong>${fmtDec(k.oilGrease, 1)}</strong></td></tr>
      </tbody>
    </table>
    <button type="button" class="btn-submit-full" onclick="closePhoneSheet(); openDesktopAuditModal();">Cetak Laporan Kepatuhan BGN (A4)</button>
  `;
  document.getElementById('phone-sheet-backdrop').classList.add('open');
}

function closePhoneSheet() {
  document.getElementById('phone-sheet-backdrop')?.classList.remove('open');
}

/* RENDER SCREEN 4: INSPEKSI K3 & KANAL SIAGA */
function switchSiagaSubtab(mode) {
  document.getElementById('seg-form-btn').classList.toggle('active', mode === 'form');
  document.getElementById('seg-chat-btn').classList.toggle('active', mode === 'chat');
  document.getElementById('siaga-pane-form').classList.toggle('active', mode === 'form');
  document.getElementById('siaga-pane-chat').classList.toggle('active', mode === 'chat');
}

function selectActionTile(btn, label) {
  state.selectedActionType = label;
  document.querySelectorAll('.inc-tile').forEach((t) => t.classList.remove('selected'));
  btn.classList.add('selected');
}

function selectUrgencyPill(btn, label) {
  state.selectedUrgency = label;
  document.querySelectorAll('.urg-pill').forEach((u) => u.classList.remove('selected'));
  btn.classList.add('selected');
}

function submitPhoneInspection() {
  const k = getActiveKitchen();
  const fatAfter = Number(document.getElementById('m-fat-after').value) || 0.8;
  const orgKg = Number(document.getElementById('m-org-kg').value) || 25.0;
  const ucoLtr = Number(document.getElementById('m-uco-ltr').value) || 22.0;
  const notes = document.getElementById('m-notes').value.trim();

  const prevFat = k.fatCm;
  k.fatCm = fatAfter;
  k.ph = 7.2;
  k.ntu = 15;

  const valRp = Math.round(ucoLtr * 7000 + orgKg * 1500);
  const newBatchId = `DS-20261222-${k.id.replace('-', '')}-${state.batches.length + 1}`;

  state.batches.unshift({
    id: newBatchId,
    category: 'batch',
    icon: '&#9851;',
    tag: state.selectedActionType,
    meta: 'Baru Saja • K3 OK',
    title: `Batch ${k.shortName} (${newBatchId})`,
    desc: `${fmtDec(orgKg, 1)} kg sisa pangan ke pembudidaya maggot + ${fmtDec(ucoLtr, 1)} L jelantah ke mitra biofuel berizin.`,
    valueNum: valRp,
    sppg: k.name,
    organicKg: orgKg,
    ucoLiter: ucoLtr,
    greaseKg: 12.5,
    time: '22 Des 2026, Baru saja',
    mitraOrg: 'BSF Agro Sirkular Koridor Jatim',
    mitraUco: 'PT Hijau Energi Biofuel Jatim (Berizin)'
  });

  state.sensorLogs.unshift({
    time: new Date().toISOString().slice(0, 19).replace('T', ' '),
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: fatAfter,
    ph: 7.2,
    ntu: 15,
    status: 'AMAN',
    note: `${state.selectedActionType}: lemak turun ${fmtDec(prevFat, 1)} -> ${fmtDec(fatAfter, 1)} cm (${notes.slice(0, 42)})`
  });

  state.chats.push({
    type: 'incoming',
    sender: 'Sistem Ketertelusuran DapurSirkular',
    meta: 'Terverifikasi • Baru saja',
    text: `Inspeksi selesai di ${k.shortName}. Tebal lemak kini ${fmtDec(fatAfter, 1)} cm (AMAN). Batch ${newBatchId} senilai ${fmtRp(valRp)} tercatat.`
  });

  saveAppState();
  renderAllPhoneScreens();
  switchPhoneScreen('home');
  toast(`Inspeksi tersimpan! Batch ${newBatchId} diterbitkan & status ${k.shortName} kembali AMAN.`);
}

function renderPhoneChats() {
  const box = document.getElementById('phone-chat-stream');
  if (!box) return;
  box.innerHTML = state.chats
    .map(
      (c) => `
      <div class="chat-bubble ${c.type}">
        <div class="chat-head-meta">
          <span>${c.sender}</span>
          <span>${c.meta}</span>
        </div>
        <div>${c.text}</div>
      </div>
    `
    )
    .join('');
  box.scrollTop = box.scrollHeight;
}

function sendQuickChat(msg) {
  const isUrgent = msg.startsWith('DARURAT');
  state.chats.push({
    type: isUrgent ? 'alert-sos' : 'outgoing',
    sender: 'Kepala SPPG (Anda)',
    meta: 'Baru saja',
    text: msg
  });
  state.chats.push({
    type: 'incoming',
    sender: 'Tim Operasi Rute Surabaya Raya',
    meta: 'Auto-Dispatch • Baru saja',
    text: 'Pesan diterima. Jadwal armada & manifest angkut telah diperbarui pada rute kawasan sore ini.'
  });
  saveAppState();
  renderPhoneChats();
}

function sendCustomChat() {
  const inp = document.getElementById('phone-chat-input');
  const val = inp.value.trim();
  if (!val) return;
  inp.value = '';
  sendQuickChat(val);
}

function triggerUrgentDispatch() {
  switchSiagaSubtab('chat');
  sendQuickChat('DARURAT: Sensor grease trap mendekati batas luap, mohon kirim tim kuras darurat hari ini!');
  toast('Panggilan Kuras Darurat terkirim ke Tim Rute Kawasan!');
}

/* RENDER SCREEN 5: PROFILE & COMPLIANCE CARD */
function renderPhoneProfile() {
  const k = getActiveKitchen();
  const risk = getRiskProfile(k.fatCm, k.ph, k.ntu);
  document.getElementById('prof-sppg-title').textContent = k.name;
  document.getElementById('prof-yayasan-sub').textContent = k.yayasan;
  document.getElementById('prof-card-pic').textContent = k.pic;
  document.getElementById('prof-card-node').textContent = 'NODE: ' + k.nodeId;
  document.getElementById('prof-grade-txt').textContent = risk.code === 'KRITIS' ? 'SIAGA' : 'PATUH';
  document.getElementById('prof-effluent-val').textContent =
    `BOD ${fmtDec(k.bod, 1)} • COD ${fmtDec(k.cod, 1)} • TSS ${fmtDec(k.tss, 1)} • Lemak ${fmtDec(k.oilGrease, 1)} mg/L`;
  document.getElementById('form-sppg-short').textContent = k.shortName;
}

/* DESKTOP PRINTABLE REPORT & TKT-3 LOG MODAL */
function openDesktopAuditModal() {
  renderDesktopModalContents();
  document.getElementById('desktop-audit-modal').classList.add('open');
}

function closeDesktopAuditModal() {
  document.getElementById('desktop-audit-modal').classList.remove('open');
}

function renderDesktopModalContents() {
  const k = getActiveKitchen();
  document.getElementById('modal-sppg-meta').innerHTML = `
    <div><strong>Unit SPPG:</strong> ${k.name}</div>
    <div><strong>Mitra Pengelola:</strong> ${k.yayasan}</div>
    <div><strong>Kepala SPPG:</strong> ${k.pic}</div>
    <div><strong>Kapasitas:</strong> ${k.portions.toLocaleString('id-ID')} Porsi MBG / Hari</div>
    <div><strong>Alamat:</strong> ${k.address}</div>
    <div><strong>ID Modul Sensor:</strong> <span class="mono">${k.nodeId}</span> (5&ndash;12V DC IP67)</div>
  `;

  const phOk = k.ph >= 6.0 && k.ph <= 9.0;
  document.getElementById('modal-effluent-tbody').innerHTML = `
    <tr><td><strong>Ketebalan Lemak Grease Trap</strong></td><td>&lt; 8,0 cm (Ambang Dini)</td><td class="mono">${fmtDec(k.fatCm, 1)} cm</td><td>Sensor Ultrasonik IoT</td><td><span class="status-tag ${k.fatCm < 8 ? 'tag-ok' : 'tag-warn'}">${k.fatCm < 8 ? 'Terkendali' : 'Jadwal Kuras Aktif'}</span></td></tr>
    <tr><td><strong>pH Efluen Outlet IPAL</strong></td><td>6,0 &ndash; 9,0</td><td class="mono">${fmtDec(k.ph, 1)}</td><td>Sensor Elektrokimia IoT</td><td><span class="status-tag ${phOk ? 'tag-ok' : 'tag-crit'}">${phOk ? 'Memenuhi BMAL' : 'Perlu Tindakan'}</span></td></tr>
    <tr><td><strong>BOD / COD / TSS</strong></td><td>&le;30 / &le;100 / &le;30 mg/L</td><td class="mono">${fmtDec(k.bod, 1)} / ${fmtDec(k.cod, 1)} / ${fmtDec(k.tss, 1)} mg/L</td><td>Uji Lab Terakreditasi</td><td><span class="status-tag tag-ok">Memenuhi BMAL</span></td></tr>
    <tr><td><strong>Minyak &amp; Lemak Efluen</strong></td><td>&le; 5,0 mg/L</td><td class="mono">${fmtDec(k.oilGrease, 1)} mg/L</td><td>Uji Lab Terakreditasi</td><td><span class="status-tag tag-ok">Memenuhi BMAL</span></td></tr>
  `;

  document.getElementById('modal-sensorlog-tbody').innerHTML = state.sensorLogs
    .slice(0, 8)
    .map((l) => {
      const tc = l.status === 'KRITIS' ? 'tag-crit' : l.status === 'WASPADA' ? 'tag-warn' : 'tag-ok';
      return `
        <tr>
          <td class="mono">${l.time}</td>
          <td class="mono"><strong>${l.nodeId}</strong></td>
          <td>${l.sppg}</td>
          <td class="mono">${fmtDec(l.fatCm, 1)} cm</td>
          <td class="mono">${fmtDec(l.ph, 1)}</td>
          <td class="mono">${Math.round(l.ntu)} NTU</td>
          <td><span class="status-tag ${tc}">${l.status}</span> ${l.note}</td>
        </tr>
      `;
    })
    .join('');

  document.getElementById('modal-batches-tbody').innerHTML = state.batches
    .slice(0, 6)
    .map(
      (b) => `
      <tr>
        <td class="mono"><strong>${b.id}</strong></td>
        <td>${b.time}</td>
        <td>${b.sppg}</td>
        <td>${fmtDec(b.organicKg, 1)} kg &rarr; ${b.mitraOrg}</td>
        <td>${fmtDec(b.ucoLiter, 1)} L &rarr; ${b.mitraUco}</td>
        <td class="mono"><strong>${fmtRp(b.valueNum)}</strong></td>
      </tr>
    `
    )
    .join('');
}

/* SHOWCASE CALCULATOR */
function runImpactCalc() {
  const n = Number(document.getElementById('c-sppg').value);
  const org = Number(document.getElementById('c-org').value);
  const sus = Number(document.getElementById('c-sus').value);

  document.getElementById('c-lbl-sppg').textContent = n + ' SPPG';
  document.getElementById('c-lbl-org').textContent = org + ' kg/hari';
  document.getElementById('c-lbl-sus').textContent = sus + ' hari';

  const saved = n * sus * 6000000;
  const subCost = n * 2000000;
  const ratio = saved / subCost;

  const tonOrg = (n * org * 22) / 1000;
  const maggot = tonOrg * 0.18;
  const kasgot = tonOrg * 0.30;

  const ucoLtr = n * 550;
  const ucoVal = ucoLtr * 7000;

  document.getElementById('c-out-saved').textContent = fmtRp(saved) + ' / bln';
  document.getElementById('c-out-ratio').textContent =
    `Biaya langganan ${fmtRp(subCost)}/bln (Rasio proteksi ${fmtDec(ratio, 1)}x lipat)`;

  document.getElementById('c-out-ton').textContent = fmtDec(tonOrg, 1) + ' Ton / bln';
  document.getElementById('c-out-maggot').textContent = `~${fmtDec(maggot, 1)} ton maggot & ${fmtDec(kasgot, 1)} ton kasgot`;

  document.getElementById('c-out-uco').textContent =
    ucoVal >= 1e9 ? 'Rp' + fmtDec(ucoVal / 1e9, 2) + ' M / bln' : 'Rp' + fmtDec(ucoVal / 1e6, 1) + ' Jt / bln';
  document.getElementById('c-out-ucoltr').textContent = `${ucoLtr.toLocaleString('id-ID')} Liter/bln @ Rp7.000/L`;
}

function renderAllPhoneScreens() {
  renderKitchenDropdown();
  renderPhoneHome();
  renderPhoneMap();
  renderPhoneDiscover();
  renderPhoneChats();
  renderPhoneProfile();
}

function toast(text) {
  const el = document.getElementById('toast-msg');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(window.__tTimer);
  window.__tTimer = setTimeout(() => el.classList.remove('show'), 3300);
}

document.addEventListener('DOMContentLoaded', () => {
  renderAllPhoneScreens();
  runImpactCalc();
});
