const STORAGE_KEY = 'dapursirkular_unslop_v4';

const INITIAL_DATA = {
  activeId: 'SDA-03',
  searchQuery: '',
  kitchens: [
    {
      id: 'SDA-03',
      name: 'SPPG Sidoarjo — Waru 03',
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
      nextRoute: 'Rute kuras: Besok 15.30 WIB',
      series14d: [1.4, 2.0, 2.6, 3.3, 4.0, 4.7, 5.2, 5.8, 6.4, 6.9, 7.4, 7.9, 8.3, 8.6],
      baseline14d: [3.2, 3.4, 3.5, 3.7, 3.9, 4.1, 4.2, 4.4, 4.5, 4.7, 4.8, 4.9, 5.0, 5.1]
    },
    {
      id: 'SBY-01',
      name: 'SPPG Surabaya — Rungkut 01',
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
      nextRoute: 'Rute kuras: Jumat 15.30 WIB',
      series14d: [5.4, 6.1, 6.8, 7.5, 8.3, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9, 2.1, 2.2, 2.4],
      baseline14d: [3.0, 3.1, 3.3, 3.4, 3.5, 2.8, 2.7, 2.8, 2.9, 3.0, 3.1, 3.1, 3.2, 3.2]
    },
    {
      id: 'GSK-02',
      name: 'SPPG Gresik — Kebomas 02',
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
      nextRoute: 'Rute kuras: Selasa 16.00 WIB',
      series14d: [4.1, 4.8, 5.5, 6.2, 7.0, 7.7, 8.4, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4],
      baseline14d: [2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 2.6, 2.6, 2.7, 2.7, 2.8, 2.8, 2.9]
    }
  ],
  sensorLogs: [
    {
      time: '2026-12-24 09:30',
      nodeId: 'DS-IOT-SDA03',
      sppg: 'SPPG Sidoarjo — Waru 03',
      fatCm: 8.6,
      ph: 6.4,
      ntu: 44,
      level: 'waspada',
      note: 'Melewati ambang 8,0 cm, masuk jadwal kuras rute kawasan H-2'
    },
    {
      time: '2026-12-24 09:15',
      nodeId: 'DS-IOT-SBY01',
      sppg: 'SPPG Surabaya — Rungkut 01',
      fatCm: 2.4,
      ph: 7.2,
      ntu: 17,
      level: 'aman',
      note: 'Operasi normal di bawah baku mutu efluen'
    },
    {
      time: '2026-12-23 16:10',
      nodeId: 'DS-IOT-GSK02',
      sppg: 'SPPG Gresik — Kebomas 02',
      fatCm: 1.4,
      ph: 7.4,
      ntu: 14,
      level: 'aman',
      note: 'Verifikasi pasca-pengurasan terjadwal (turun dari 8,4 cm)'
    }
  ],
  inspections: [
    {
      time: '2026-12-23 15:45',
      sppg: 'SPPG Gresik — Kebomas 02',
      crew: 'Rizky Pratama, Hendra Wijaya',
      fatBefore: 8.4,
      fatAfter: 0.8,
      orgKg: 28.0,
      ucoLtr: 26.5,
      ipal: 'Aliran lancar, saringan bersih'
    },
    {
      time: '2026-12-21 16:05',
      sppg: 'SPPG Surabaya — Rungkut 01',
      crew: 'Rizky Pratama, Hendra Wijaya',
      fatBefore: 8.3,
      fatAfter: 0.9,
      orgKg: 25.5,
      ucoLtr: 22.0,
      ipal: 'Aliran lancar, saringan bersih'
    },
    {
      time: '2026-12-19 15:30',
      sppg: 'SPPG Sidoarjo — Waru 03',
      crew: 'Dimas Aditya, Arif Rahman',
      fatBefore: 7.9,
      fatAfter: 1.0,
      orgKg: 29.0,
      ucoLtr: 25.0,
      ipal: 'Sedimen bak ekualisasi diangkat'
    }
  ],
  batches: [
    {
      id: 'DS-20261223-GSK02',
      time: '2026-12-23 16:20',
      sppgId: 'GSK-02',
      sppg: 'SPPG Gresik — Kebomas 02',
      orgKg: 28.0,
      mitraOrg: 'Sentra Biokonversi Gresik Mandiri',
      ucoLtr: 26.5,
      mitraUco: 'PT Hijau Energi Biofuel Jatim (berizin)',
      ucoValue: 185500
    },
    {
      id: 'DS-20261221-SBY01',
      time: '2026-12-21 16:45',
      sppgId: 'SBY-01',
      sppg: 'SPPG Surabaya — Rungkut 01',
      orgKg: 25.5,
      mitraOrg: 'Rumah Maggot Rungkut Lestari',
      ucoLtr: 22.0,
      mitraUco: 'PT Hijau Energi Biofuel Jatim (berizin)',
      ucoValue: 154000
    },
    {
      id: 'DS-20261219-SDA03',
      time: '2026-12-19 16:15',
      sppgId: 'SDA-03',
      sppg: 'SPPG Sidoarjo — Waru 03',
      orgKg: 29.0,
      mitraOrg: 'BSF Agro Sirkular Sidoarjo',
      ucoLtr: 25.0,
      mitraUco: 'Koperasi Bioavtur Nusantara',
      ucoValue: 175000
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn(err);
  }
  return JSON.parse(JSON.stringify(INITIAL_DATA));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn(err);
  }
}

function fmtNum(val, digits = 1) {
  return Number(val).toFixed(digits).replace('.', ',');
}

function fmtRp(val) {
  return 'Rp' + Math.round(val).toLocaleString('id-ID');
}

function getKitchen() {
  return state.kitchens.find((k) => k.id === state.activeId) || state.kitchens[0];
}

function classifyState(fatCm, ph, ntu) {
  if (fatCm >= 10.0 || ph < 6.0 || ph > 9.0 || ntu >= 55) {
    return {
      key: 'kritis',
      label: 'Melewati ambang',
      dotClass: 'dot-danger',
      tagClass: 'tag-danger',
      ledColor: '#e5484d',
      pinRoute: 'Kuras hari ini'
    };
  }
  if (fatCm >= 8.0 || ph < 6.3 || ph > 8.7 || ntu >= 40) {
    return {
      key: 'waspada',
      label: 'Waspada H-2',
      dotClass: 'dot-warn',
      tagClass: 'tag-warn',
      ledColor: '#d99b43',
      pinRoute: 'Kuras terjadwal H-2'
    };
  }
  return {
    key: 'aman',
    label: 'Terkendali',
    dotClass: 'dot-ok',
    tagClass: 'tag-ok',
    ledColor: '#4cc38a',
    pinRoute: 'Rute rutin 7 hari'
  };
}

/* ================= HERO GLYPH CANVAS SCENE (FROM unslop effects.md) ================= */
let glyphFieldRedraw = null;

function initHeroGlyphScene() {
  const canvas = document.getElementById('glyph-canvas');
  if (!canvas) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = 680;
  const cssH = 360;
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cell = 10;
  const chars = ' .·:~=12678pH';
  const cols = Math.floor(cssW / cell);
  const rows = Math.floor(cssH / cell);

  // Pre-bake glyph atlas once per effects.md performance rules
  const palettes = {
    muted: '#4d4943',
    water: '#5b828e',
    fat: '#d99b43',
    accent: '#4cc38a',
    wall: '#aaa398'
  };

  const atlases = {};
  Object.entries(palettes).forEach(([name, hex]) => {
    const ac = document.createElement('canvas');
    ac.width = cell * chars.length * dpr;
    ac.height = cell * dpr;
    const ap = ac.getContext('2d');
    ap.scale(dpr, dpr);
    ap.font = `400 10px "JetBrains Mono", monospace`;
    ap.textAlign = 'center';
    ap.textBaseline = 'middle';
    ap.fillStyle = hex;
    [...chars].forEach((ch, idx) => {
      ap.fillText(ch, idx * cell + cell / 2, cell / 2);
    });
    atlases[name] = ac;
  });

  const seeds = new Float32Array(cols * rows);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();

  const drawStep = (step) => {
    const k = getKitchen();
    const fatRatio = Math.min(0.46, Math.max(0.08, k.fatCm / 22));
    ctx.clearRect(0, 0, cssW, cssH);

    // Tank geometry in grid coordinates (3-baffle grease trap + outlet stream)
    const left = 8;
    const right = 54;
    const top = 6;
    const bottom = 29;
    const liquidTop = 9;
    const fatRows = Math.max(2, Math.round((bottom - liquidTop) * fatRatio));
    const fatBottom = liquidTop + fatRows;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const s = seeds[y * cols + x];
        let role = null;
        let density = 0;

        const isTankWall =
          ((x === left || x === right) && y >= top && y <= bottom) ||
          (y === bottom && x >= left && x <= right) ||
          (y === top && x >= left && x <= right && (x < 18 || x > 24));

        const isBaffle1 = x === 22 && y >= liquidTop + 1 && y <= bottom - 4;
        const isBaffle2 = x === 39 && y >= top + 1 && y <= bottom - 6;

        const isInletPipe = x < left && x >= 2 && (y === 10 || y === 11);
        const isOutletPipe = x > right && x <= cols - 3 && (y >= 16 && y <= 18);

        if (isTankWall || isBaffle1 || isBaffle2) {
          role = 'wall';
          density = 0.85;
        } else if (isInletPipe) {
          role = 'fat';
          density = 0.55 + 0.25 * Math.sin(x * 0.6 - step * 0.5);
        } else if (isOutletPipe) {
          role = 'accent';
          density = 0.5 + 0.3 * Math.sin(x * 0.5 - step * 0.45);
        } else if (x > left && x < right && y >= liquidTop && y < bottom) {
          if (y < fatBottom && x < 39) {
            role = 'fat';
            density = 0.62 + 0.18 * Math.sin(x * 0.35 + y * 0.5 + step * 0.25);
          } else {
            role = x > 39 ? 'accent' : 'water';
            density = 0.34 + 0.16 * Math.cos(x * 0.3 - step * 0.2 + y * 0.4);
          }
        } else if ((x + y) % 4 === 0 && s > 0.58) {
          role = 'muted';
          density = 0.16;
        }

        if (!role) continue;
        const jitter = Math.sin(s * 97 + step * 0.35) > 0.9 ? 1 : 0;
        const idx = Math.max(1, Math.min(chars.length - 1, Math.floor(density * (chars.length - 1)) + jitter));
        ctx.drawImage(
          atlases[role],
          idx * cell * dpr,
          0,
          cell * dpr,
          cell * dpr,
          x * cell,
          y * cell,
          cell,
          cell
        );
      }
    }
  };

  let step = 0;
  let last = 0;
  let visible = true;
  const fps = 8;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }).observe(canvas);
  }

  glyphFieldRedraw = () => drawStep(step);
  drawStep(0);

  const loop = (now) => {
    requestAnimationFrame(loop);
    if (!visible || now - last < 1000 / fps) return;
    last = now;
    step += 1;
    drawStep(step);
  };
  requestAnimationFrame(loop);
}

/* ================= APP NAVIGATION & SEARCH ================= */
function setAppView(viewName) {
  ['ikhtisar', 'inspeksi', 'ketertelusuran', 'laporan'].forEach((v) => {
    document.getElementById('view-' + v)?.classList.toggle('active', v === viewName);
    document.getElementById('nav-' + v)?.classList.toggle('active', v === viewName);
  });
}

function jumpToAppView(viewName) {
  setAppView(viewName);
  document.getElementById('purwarupa')?.scrollIntoView({ behavior: 'smooth' });
}

function handleSidebarSearch(val) {
  state.searchQuery = val.trim().toLowerCase();
  if (state.searchQuery) {
    setAppView('ketertelusuran');
  }
  renderLedgerView();
}

function selectKitchen(id) {
  state.activeId = id;
  saveState();
  renderAll();
}

/* ================= RENDER SIDEBAR & DASHBOARD ================= */
function renderSidebar() {
  document.getElementById('cnt-inspeksi').textContent = state.inspections.length;
  document.getElementById('cnt-batch').textContent = state.batches.length;

  const listEl = document.getElementById('sidebar-kitchen-list');
  listEl.innerHTML = state.kitchens
    .map((k) => {
      const st = classifyState(k.fatCm, k.ph, k.ntu);
      const isAct = k.id === state.activeId ? 'active' : '';
      return `
        <button type="button" class="snav-item ${isAct}" onclick="selectKitchen('${k.id}')">
          <span class="status-dot ${st.dotClass}"></span>
          <span class="snav-label">${k.name.replace('SPPG ', '')}</span>
          <span class="snav-count">${fmtNum(k.fatCm, 1)} cm</span>
        </button>
      `;
    })
    .join('');
}

function renderIkhtisarView() {
  const k = getKitchen();
  const st = classifyState(k.fatCm, k.ph, k.ntu);

  // Sync hero glyph pins with active kitchen
  document.getElementById('hero-pin-fat').textContent = `Lemak ${fmtNum(k.fatCm, 1)} cm`;
  document.getElementById('hero-pin-route').textContent = st.pinRoute;
  document.getElementById('hero-pin-ph').textContent = `Outlet pH ${fmtNum(k.ph, 1)}`;
  if (glyphFieldRedraw) glyphFieldRedraw();

  document.getElementById('dash-kitchen-title').textContent = k.name;
  document.getElementById('insp-kitchen-sub').textContent = k.name;

  ['aman', 'waspada', 'kritis'].forEach((mode) => {
    document.getElementById('seg-' + mode)?.classList.toggle('active', st.key === mode);
  });

  // Card 1: Grease layer + hardware node
  document.getElementById('stat-fat-val').textContent = fmtNum(k.fatCm, 1) + ' cm';
  const diff = k.fatCm - 8.0;
  const fatCmpEl = document.getElementById('stat-fat-cmp');
  if (diff >= 0) {
    const cls = st.key === 'kritis' ? 'change-neg' : 'change-warn';
    fatCmpEl.innerHTML = `<span class="${cls}">+${fmtNum(diff, 1)} cm</span> vs ambang kuras 8,0 cm`;
  } else {
    fatCmpEl.innerHTML = `<span class="change-pos">${fmtNum(Math.abs(diff), 1)} cm di bawah</span> ambang kuras 8,0 cm`;
  }
  document.getElementById('hw-node-serial').textContent = k.nodeId;
  document.getElementById('hw-led-dot').style.backgroundColor = st.ledColor;

  // Card 2: Outlet pH & NTU
  document.getElementById('stat-ph-val').textContent = 'pH ' + fmtNum(k.ph, 1);
  document.getElementById('stat-ntu-cmp').textContent = `${Math.round(k.ntu)} NTU · rentang baku mutu 6,0–9,0`;

  // Status tag & route
  const tagEl = document.getElementById('dash-status-tag');
  tagEl.className = 'tag-quiet ' + st.tagClass;
  tagEl.textContent = st.label;
  document.getElementById('next-route-text').textContent = k.nextRoute;

  renderSmoothChart(k);
  renderBakuMutuGauges(k);
  renderSensorLogs();
}

function renderSmoothChart(k) {
  const wrap = document.getElementById('main-chart-container');
  const series = k.series14d.slice(0, 13).concat([k.fatCm]);
  const base = k.baseline14d;

  const w = 620;
  const h = 272;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const pw = w - padL - padR;
  const ph = h - padT - padB;
  const maxVal = 12;

  const xAt = (i) => padL + (i / 13) * pw;
  const yAt = (v) => padT + ph - (Math.min(maxVal, Math.max(0, v)) / maxVal) * ph;

  const buildSmoothPath = (arr) => {
    const pts = arr.map((v, i) => [xAt(i), yAt(v)]);
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0[0] + p1[0]) / 2).toFixed(1);
      d += ` C ${cx} ${p0[1].toFixed(1)}, ${cx} ${p1[1].toFixed(1)}, ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
    }
    return d;
  };

  const mainPath = buildSmoothPath(series);
  const basePath = buildSmoothPath(base);
  const threshY = yAt(8.0).toFixed(1);
  const lastX = xAt(13).toFixed(1);
  const lastY = yAt(k.fatCm).toFixed(1);

  const ticksY = [0, 4, 8, 12]
    .map(
      (val) => `
      <line x1="${padL}" y1="${yAt(val).toFixed(1)}" x2="${w - padR}" y2="${yAt(val).toFixed(1)}" stroke="rgba(239,233,222,0.06)" />
      <text x="${padL - 8}" y="${(yAt(val) + 4).toFixed(1)}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#8a847a">${val} cm</text>
    `
    )
    .join('');

  const dateLabels = ['11 Des', '14 Des', '17 Des', '20 Des', '24 Des'];
  const dateIdx = [0, 3, 6, 9, 13];
  const ticksX = dateIdx
    .map(
      (idx, j) => `
      <text x="${xAt(idx).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#8a847a">${dateLabels[j]}</text>
    `
    )
    .join('');

  wrap.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Grafik tren ketebalan lemak 14 hari">
      ${ticksY}
      <line x1="${padL}" y1="${threshY}" x2="${w - padR}" y2="${threshY}" stroke="#d99b43" stroke-opacity="0.55" stroke-dasharray="4,4" />
      <text x="${padL + 6}" y="${threshY - 6}" font-family="JetBrains Mono, monospace" font-size="11" fill="#d99b43">Ambang kuras 8,0 cm</text>

      <path d="${basePath}" fill="none" stroke="rgba(239,233,222,0.22)" stroke-width="1.5" />
      <path d="${mainPath}" fill="none" stroke="#4cc38a" stroke-width="2.2" />
      <circle cx="${lastX}" cy="${lastY}" r="4" fill="#4cc38a" />
      ${ticksX}
    </svg>
    <div style="display:flex; gap:20px; margin-top:8px; font-size:12px; color:var(--text-muted);">
      <span style="display:inline-flex; align-items:center; gap:6px;"><span class="status-dot dot-ok" style="margin:0;"></span> Dapur aktif (${fmtNum(k.fatCm, 1)} cm)</span>
      <span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:10px; height:2px; background:rgba(239,233,222,0.3); display:inline-block;"></span> Rata-rata koridor terawat</span>
    </div>
  `;
}

function renderBakuMutuGauges(k) {
  const rows = [
    { label: 'Kekeruhan outlet (sensor)', val: `${Math.round(k.ntu)} / 55 NTU`, ratio: Math.min(1, k.ntu / 55), warn: k.ntu >= 40 },
    { label: 'Minyak & lemak (uji lab)', val: `${fmtNum(k.oil, 1)} / 5,0 mg/L`, ratio: Math.min(1, k.oil / 5.0), warn: k.oil >= 4.5 },
    { label: 'BOD efluen (uji lab)', val: `${fmtNum(k.bod, 1)} / 30 mg/L`, ratio: Math.min(1, k.bod / 30), warn: false },
    { label: 'COD efluen (uji lab)', val: `${fmtNum(k.cod, 1)} / 100 mg/L`, ratio: Math.min(1, k.cod / 100), warn: false },
    { label: 'TSS efluen (uji lab)', val: `${fmtNum(k.tss, 1)} / 30 mg/L`, ratio: Math.min(1, k.tss / 30), warn: false }
  ];

  document.getElementById('baku-mutu-gauges').innerHTML = rows
    .map((r) => {
      const fillCol = r.warn ? 'var(--warn)' : 'var(--accent)';
      return `
        <div>
          <div class="gauge-row-top">
            <span style="color:var(--text-secondary);">${r.label}</span>
            <span class="mono" style="font-size:12px; color:var(--text-primary);">${r.val}</span>
          </div>
          <div class="gauge-track">
            <div class="gauge-fill" style="transform:scaleX(${r.ratio.toFixed(3)}); background-color:${fillCol};"></div>
            <span class="gauge-tick" style="left:80%;" title="Ambang peringatan 80%"></span>
          </div>
        </div>
      `;
    })
    .join('');
}

function simulateScenario(mode) {
  const k = getKitchen();
  if (mode === 'aman') {
    k.fatCm = 1.2;
    k.ph = 7.3;
    k.ntu = 15;
    k.nextRoute = 'Rute kuras: Terjadwal 7 hari lagi';
  } else if (mode === 'waspada') {
    k.fatCm = 8.6;
    k.ph = 6.4;
    k.ntu = 44;
    k.nextRoute = 'Rute kuras: Besok 15.30 WIB';
  } else {
    k.fatCm = 10.6;
    k.ph = 5.7;
    k.ntu = 62;
    k.nextRoute = 'Rute kuras: Dijadwalkan sore ini 15.30 WIB';
  }
  saveState();
  renderAll();
}

function recordCurrentReading() {
  const k = getKitchen();
  const st = classifyState(k.fatCm, k.ph, k.ntu);
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const noteMap = {
    aman: 'Pembacaan stabil di bawah baku mutu efluen',
    waspada: 'Melewati ambang 8,0 cm, masuk jadwal kuras rute kawasan H-2',
    kritis: 'Melewati batas aman, penjadwalan kuras hari yang sama'
  };

  state.sensorLogs.unshift({
    time: stamp,
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: k.fatCm,
    ph: k.ph,
    ntu: k.ntu,
    level: st.key,
    note: noteMap[st.key]
  });

  saveState();
  renderSensorLogs();
  renderReportView();
  showToast(`Log sensor ${k.nodeId} berhasil ditambahkan`);
}

function renderSensorLogs() {
  const tbody = document.getElementById('sensor-log-tbody');
  tbody.innerHTML = state.sensorLogs
    .slice(0, 7)
    .map((l) => {
      const tc = l.level === 'kritis' ? 'tag-danger' : l.level === 'waspada' ? 'tag-warn' : 'tag-ok';
      const lbl = l.level === 'kritis' ? 'Melewati ambang' : l.level === 'waspada' ? 'Waspada H-2' : 'Terkendali';
      return `
        <tr>
          <td class="mono">${l.time}</td>
          <td class="mono"><strong>${l.nodeId}</strong></td>
          <td>${l.sppg}</td>
          <td class="mono">${fmtNum(l.fatCm, 1)} cm</td>
          <td class="mono">${fmtNum(l.ph, 1)}</td>
          <td class="mono">${Math.round(l.ntu)} NTU</td>
          <td><span class="tag-quiet ${tc}" style="margin-right:8px;">${lbl}</span>${l.note}</td>
        </tr>
      `;
    })
    .join('');
}

/* ================= INSPEKSI & KETERTELUSURAN ================= */
function handleInspectionSubmit(e) {
  e.preventDefault();
  const k = getKitchen();
  const rawTime = document.getElementById('fi-time').value;
  const timeStr = rawTime ? rawTime.replace('T', ' ') : '2026-12-24 15:45';
  const crew = document.getElementById('fi-crew').value.trim();
  const ipal = document.getElementById('fi-ipal').value;
  const fatAfter = Number(document.getElementById('fi-fat-after').value) || 0.8;
  const orgKg = Number(document.getElementById('fi-organic').value) || 26.5;
  const ucoLtr = Number(document.getElementById('fi-uco').value) || 24.0;

  const fatBefore = k.fatCm;
  k.fatCm = fatAfter;
  k.ph = 7.2;
  k.ntu = 15;
  k.nextRoute = 'Rute kuras: Terjadwal 7 hari lagi';

  state.inspections.unshift({
    time: timeStr,
    sppg: k.name,
    crew,
    fatBefore,
    fatAfter,
    orgKg,
    ucoLtr,
    ipal
  });

  const batchCode = `DS-${timeStr.slice(0, 10).replace(/-/g, '')}-${k.id.replace('-', '')}-${state.batches.length + 1}`;
  const ucoVal = Math.round(ucoLtr * 7000);

  state.batches.unshift({
    id: batchCode,
    time: timeStr,
    sppgId: k.id,
    sppg: k.name,
    orgKg,
    mitraOrg: 'BSF Agro Sirkular Koridor Jatim',
    ucoLtr,
    mitraUco: 'PT Hijau Energi Biofuel Jatim (berizin)',
    ucoValue: ucoVal
  });

  state.sensorLogs.unshift({
    time: timeStr,
    nodeId: k.nodeId,
    sppg: k.name,
    fatCm: fatAfter,
    ph: 7.2,
    ntu: 15,
    level: 'aman',
    note: `Pasca-pengurasan terjadwal (${fmtNum(fatBefore, 1)} cm menjadi ${fmtNum(fatAfter, 1)} cm)`
  });

  saveState();
  renderAll();
  setAppView('ikhtisar');
  showToast(`Inspeksi tersimpan dan batch ${batchCode} diterbitkan`);
}

function renderInspectionsView() {
  document.getElementById('inspection-tbody').innerHTML = state.inspections
    .map(
      (i) => `
      <tr>
        <td class="mono">${i.time}</td>
        <td><strong>${i.sppg}</strong></td>
        <td>${i.crew}</td>
        <td class="mono">${fmtNum(i.fatBefore, 1)} cm &rarr; <strong>${fmtNum(i.fatAfter, 1)} cm</strong></td>
        <td class="mono">${fmtNum(i.orgKg, 1)} kg pangan · ${fmtNum(i.ucoLtr, 1)} L jelantah</td>
        <td>${i.ipal}</td>
      </tr>
    `
    )
    .join('');
}

function renderLedgerView() {
  let sumOrg = 0;
  let sumUco = 0;
  let sumRp = 0;
  state.batches.forEach((b) => {
    sumOrg += Number(b.orgKg);
    sumUco += Number(b.ucoLtr);
    sumRp += Number(b.ucoValue);
  });

  document.getElementById('ledger-sum-org').textContent = fmtNum(sumOrg, 1) + ' kg';
  document.getElementById('ledger-sum-uco').textContent = fmtNum(sumUco, 1) + ' L';
  document.getElementById('ledger-sum-rp').textContent = fmtRp(sumRp);

  const filtered = state.batches.filter(
    (b) =>
      !state.searchQuery ||
      b.id.toLowerCase().includes(state.searchQuery) ||
      b.sppg.toLowerCase().includes(state.searchQuery) ||
      b.mitraOrg.toLowerCase().includes(state.searchQuery)
  );

  document.getElementById('ledger-tbody').innerHTML = filtered
    .map(
      (b) => `
      <tr>
        <td class="mono"><strong>${b.id}</strong></td>
        <td class="mono">${b.time}</td>
        <td>${b.sppg}</td>
        <td>${fmtNum(b.orgKg, 1)} kg &rarr; ${b.mitraOrg}</td>
        <td>${fmtNum(b.ucoLtr, 1)} L &rarr; ${b.mitraUco}</td>
        <td class="mono"><strong>${fmtRp(b.ucoValue)}</strong></td>
      </tr>
    `
    )
    .join('');
}

function downloadLedgerCsv() {
  const head = ['Kode_Batch', 'Waktu', 'Unit_SPPG', 'Sisa_Pangan_Kg', 'Pembudidaya_Maggot', 'Jelantah_Liter', 'Pengumpul_Biofuel', 'Nilai_Jelantah_Rp'];
  const rows = state.batches.map((b) => [
    b.id,
    b.time,
    `"${b.sppg}"`,
    b.orgKg,
    `"${b.mitraOrg}"`,
    b.ucoLtr,
    `"${b.mitraUco}"`,
    b.ucoValue
  ]);
  const csv = [head.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ketertelusuran-dapursirkular.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Berkas CSV ketertelusuran diunduh');
}

/* ================= OFFICIAL BGN REPORT VIEW ================= */
function renderReportView() {
  const k = getKitchen();
  const st = classifyState(k.fatCm, k.ph, k.ntu);

  document.getElementById('rep-identity-grid').innerHTML = `
    <div><span style="color:var(--text-muted);">Unit SPPG:</span> <strong>${k.name}</strong></div>
    <div><span style="color:var(--text-muted);">Mitra pengelola:</span> <strong>${k.yayasan}</strong></div>
    <div><span style="color:var(--text-muted);">Kepala SPPG:</span> <strong>${k.pic}</strong></div>
    <div><span style="color:var(--text-muted);">Kapasitas layanan:</span> <strong>${k.portions.toLocaleString('id-ID')} porsi/hari</strong></div>
    <div><span style="color:var(--text-muted);">Alamat fasilitas:</span> ${k.address}</div>
    <div><span style="color:var(--text-muted);">Perangkat sensor:</span> <span class="mono">${k.nodeId}</span> (5–12V DC)</div>
  `;

  const phPass = k.ph >= 6.0 && k.ph <= 9.0;
  document.getElementById('rep-param-tbody').innerHTML = `
    <tr>
      <td><strong>Ketebalan lapisan lemak grease trap</strong></td>
      <td class="mono">&lt; 8,0 cm</td>
      <td class="mono">${fmtNum(k.fatCm, 1)} cm</td>
      <td>Sensor ultrasonik berkala</td>
      <td><span class="tag-quiet ${st.tagClass}">${st.label}</span></td>
    </tr>
    <tr>
      <td><strong>pH saluran keluar IPAL</strong></td>
      <td class="mono">6,0 – 9,0</td>
      <td class="mono">${fmtNum(k.ph, 1)}</td>
      <td>Sensor kualitas air outlet</td>
      <td><span class="tag-quiet ${phPass ? 'tag-ok' : 'tag-danger'}">${phPass ? 'Memenuhi baku mutu' : 'Perlu penyesuaian'}</span></td>
    </tr>
    <tr>
      <td><strong>BOD / COD / TSS efluen</strong></td>
      <td class="mono">&le;30 / &le;100 / &le;30 mg/L</td>
      <td class="mono">${fmtNum(k.bod, 1)} / ${fmtNum(k.cod, 1)} / ${fmtNum(k.tss, 1)} mg/L</td>
      <td>Uji laboratorium triwulanan</td>
      <td><span class="tag-quiet tag-ok">Memenuhi baku mutu</span></td>
    </tr>
    <tr>
      <td><strong>Minyak dan lemak efluen</strong></td>
      <td class="mono">&le; 5,0 mg/L</td>
      <td class="mono">${fmtNum(k.oil, 1)} mg/L</td>
      <td>Uji laboratorium triwulanan</td>
      <td><span class="tag-quiet tag-ok">Memenuhi baku mutu</span></td>
    </tr>
  `;

  const related = state.batches.filter((b) => b.sppgId === k.id);
  const latest = related[0] || state.batches[0];
  document.getElementById('rep-waste-tbody').innerHTML = `
    <tr>
      <td><strong>Sisa pangan dan olahan dapur</strong></td>
      <td class="mono">${fmtNum(latest.orgKg, 1)} kg pada pengiriman terakhir</td>
      <td>${latest.mitraOrg}</td>
      <td class="mono">${latest.id}</td>
    </tr>
    <tr>
      <td><strong>Minyak jelantah dan lemak dapur</strong></td>
      <td class="mono">${fmtNum(latest.ucoLtr, 1)} liter jelantah terpilah</td>
      <td>${latest.mitraUco}</td>
      <td class="mono">${latest.id}</td>
    </tr>
  `;
}

/* ================= CIRCULAR ECONOMY CALCULATOR ================= */
function recalcImpact() {
  const n = Number(document.getElementById('c-sppg-in').value);
  const org = Number(document.getElementById('c-org-in').value);
  const days = Number(document.getElementById('c-day-in').value);

  document.getElementById('c-sppg-val').textContent = `${n} dapur`;
  document.getElementById('c-org-val').textContent = `${org} kg/hari`;
  document.getElementById('c-day-val').textContent = `${days} hari/bulan`;

  const savedIncentive = n * days * 6000000;
  const subTotal = n * 2000000;
  const organicTons = (n * org * 22) / 1000;
  const ucoLiters = n * 550;
  const ucoValue = ucoLiters * 7000;

  document.getElementById('co-incentive').textContent = fmtRp(savedIncentive) + ' / bln';
  document.getElementById('co-sub-note').textContent =
    `Asumsi biaya langganan total ${fmtRp(subTotal)}/bulan (Rp2.000.000 per dapur)`;
  document.getElementById('co-organic').textContent = fmtNum(organicTons, 1) + ' ton / bln';
  document.getElementById('co-uco').textContent = fmtRp(ucoValue) + ' / bln';
  document.getElementById('co-uco-vol').textContent =
    `${ucoLiters.toLocaleString('id-ID')} liter/bulan pada harga Rp7.000/liter`;
}

function updateClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  const t = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
  el.textContent = t.replace('.', ':') + ' WIB';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
}

function renderAll() {
  renderSidebar();
  renderIkhtisarView();
  renderInspectionsView();
  renderLedgerView();
  renderReportView();
}

document.addEventListener('DOMContentLoaded', () => {
  const dtInput = document.getElementById('fi-time');
  if (dtInput) {
    const now = new Date();
    dtInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T15:45`;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      e.preventDefault();
      document.getElementById('global-search')?.focus();
    }
  });

  initHeroGlyphScene();
  renderAll();
  recalcImpact();
  updateClock();
  setInterval(updateClock, 15000);
});
