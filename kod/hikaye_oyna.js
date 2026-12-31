// HİKÂYE VE FİNAL OYNATICISI: her resim kendi parçalarından yeniden kurulur; insanlar baş, kol, bacak ayrı ayrı oynar
window.HIKAYEOYNA = (() => {
  const V = window.HIKAYEPARCA || {},
    W = 1600,
    H = 900,
    TAU = Math.PI * 2,
    { sin, cos, abs, min, max, PI } = Math,
    INK = '#2a1a18';
  const kis = (x, a = 0, b = 1) => max(a, min(b, x)),
    yum = x => {
      x = kis(x);
      return x * x * (3 - 2 * x);
    },
    ara = (t, a, b) => yum((t - a) / (b - a)),
    rg = (a, b) => a + Math.random() * (b - a);
  const tit = (t, p = 0) => sin(t * 7 + p) * 0.5 + sin(t * 11.3 + p * 2.1) * 0.3 + sin(t * 17.7 + p * 3.3) * 0.2;
  const yayli = x => {
    x = kis(x);
    return x === 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
  };
  // --- resimler
  const bell = {};
  const al = s =>
    bell[s] ||
    (bell[s] = new Promise((ok, no) => {
      const i = new Image();
      i.onload = () =>
        (i.decode ? i.decode() : Promise.resolve()).then(
          () => ok(i),
          () => ok(i),
        );
      i.onerror = () => {
        delete bell[s];
        no();
      };
      i.src = s;
    }));
  const YENI = new Set([
    'oba',
    'defter',
    'caldiran',
    'kafile',
    'magara',
    'yol',
    'yuruyus',
    'divan',
    'cem',
    'taht',
    'tahtbos',
    'oturus',
    'tepeler',
    'yuz',
  ]);
  const hazirla = ad =>
    V[ad]
      ? Promise.all([
          al(RESIM('arka_' + (ad === 'tahtbos' ? 'taht' : ad))),
          al(RESIM((YENI.has(ad) ? 'film_' : 'parca_') + ad)),
          OYUNCU.hazirla((KISILER[ad]?.() || []).map(k => [k[1], secenek(k)])),
        ])
      : Promise.reject();
  const leke = (r, g, b) => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d'),
      q = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, `rgba(${r},${g},${b},1)`);
    q.addColorStop(0.35, `rgba(${r},${g},${b},.5)`);
    q.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = q;
    x.fillRect(0, 0, 128, 128);
    return c;
  };
  let ISIK, DUMAN, NUR, GOLGE;
  const lekeler = () => {
    ISIK ||
      ((ISIK = leke(255, 168, 70)),
      (DUMAN = leke(253, 246, 232)),
      (NUR = leke(255, 240, 190)),
      (GOLGE = leke(18, 8, 24)));
  };
  // --- sahnenin kişileri: [ad, kim, x, y, boy, seçenekler]. Çizimleri oyuncu.js basar
  const GECE = ['#1a1c4e', 0.3],
    AKSAM = ['#5a2348', 0.16],
    YUKARI = { on: [262, 72, 1, 1], ar: [38, 72, -1, 1] },
    SEMA = { on: [276, 112, 0.6, 1], ar: [30, 232, -0.6, 1], bas: 6, kis: 0.8 };
  let BEN = { tip: 'meczup', tk: [] };
  const ben = (x, y, b, o = {}) => ['ben', 'd:' + BEN.tip, x, y, b, { tk: BEN.tk, ...o }],
    sira = (ad, L, f) => L.map((k, i) => [ad + i, k, ...f(i)]);
  const KISILER = {
    oba: () => [
      ['asci', 'avsarkadin', 655, 692, 0.44, { durus: { on: [262, 244, 0.7, 0], salla: 0.5 } }],
      ['ana', 'lohusa', 500, 672, 0.42],
      ['kiz', 'kiz', 395, 690, 0.42],
      ['c1', 'cocuk', 1020, 694, 0.46, { yon: -1 }],
      ['c2', 'cocuk2', 1092, 690, 0.46, { yon: -1 }],
      ['hasta', 'avsarnine', 1172, 684, 0.43, { yon: -1 }],
      ['isci', 'avsar', 1272, 690, 0.44, { yon: -1 }],
      ['bey', 'bey', 1385, 684, 0.46, { yon: -1 }],
    ],
    defter: () => [
      ['koylu', 'koylu', 452, 672, 0.42, { durus: { bak: -1 } }],
      ['kadi', 'kadi_', 635, 690, 0.52],
      ['bez', 'kesimci', 1000, 690, 0.52, { yon: -1, eller: { on: [322, 172, 1, 0] } }],
      ['kadin', 'kadin', 1168, 672, 0.42, { yon: -1, durus: { bak: -1 } }],
    ],
    caldiran: () =>
      [0, 1].flatMap(s =>
        Array.from({ length: 14 }, (_, i) => {
          const a = i > 6,
            q = i % 7,
            x = a ? 66 + q * 82 : 24 + q * 82;
          return [
            (s ? 'b' : 'a') + i,
            s ? ['kizilbas', 'kizilbas2'][(i + (a ? 1 : 0)) % 2] : ['osmanli2', 'osmanli1'][(i + (a ? 1 : 0)) % 2],
            s ? 1600 - x : x,
            a ? 686 : 612,
            0.35,
            { yon: s ? -1 : 1, boya: AKSAM },
          ];
        }).filter((_, i) => i !== 9),
      ),
    yuz: () => [
      ['geyik', 'geyik', 310, 730, 0.62],
      ['it', 'köpek', 1390, 712, 0.5, { yon: -1 }],
    ],
    kafile: () => [
      ['k0', 'cocuk', 1392, 622, 0.36, { yon: -1 }],
      ['k1', 'kiz', 1456, 626, 0.33, { yon: -1 }],
      ['k2', 'cocuk2', 1522, 622, 0.36, { yon: -1 }],
      ['gazi', 'd:gazi', 96, 700, 0.6],
      ['sair', 'd:sair', 310, 694, 0.6],
      ['hurufi', 'd:hurufi', 530, 698, 0.6],
      ['ayi', 'ayı', 716, 706, 0.76],
      ['ayici', 'd:ayici', 895, 698, 0.6],
      ['geyik', 'geyik', 1075, 704, 0.66],
      ['baci', 'd:baci', 1250, 696, 0.6],
    ],
    magara: () => [
      ['celal', 'celal', 795, 690, 0.52, { eller: YUKARI, boya: ['#5a2348', 0.1] }],
      ['golge', 'celal', 795, 690, 0.52, { eller: YUKARI, boya: ['#1a0810', 1] }],
      ...sira('h', ['dirgenli', 'kadin', 'nine', 'koylu', 'komsu', 'coban', 'dirgenlik', 'oduncu'], i => [
        i < 4 ? 84 + i * 122 : 1146 + (i - 4) * 122,
        i % 2 ? 704 : 694,
        0.43,
        { yon: i < 4 ? 1 : -1, boya: ['#3a1c4e', 0.24] },
      ]),
    ],
    yol: () => [
      ['geyik', 'geyik', 1262, 690, 0.52],
      ['ben', 'd:meczup', 752, 694, 0.62],
      ['it', 'köpek', 930, 706, 0.6],
    ],
    yuruyus: () => [
      ...sira(
        'g',
        [
          'koylu',
          'nuskadin',
          'dirgenli',
          'nus',
          'komsu',
          'mevlevi',
          'coban',
          'dirgenlik',
          'barak',
          'nine',
          'abdal',
          'ermenikiz',
          'kervan',
          'avsarkadin',
        ],
        i => [i * 122 + 20, 602 + (i % 2) * 8, 0.3, { boya: AKSAM }],
      ),
      ...sira(
        'o',
        [
          'nuskadin',
          'avsar',
          'koylu',
          'cocuk',
          'barakkadin',
          'mevlevi',
          'dirgenli',
          'ermenikiz',
          'abdal',
          'avsarkadin',
          'coban',
          'nus',
        ],
        i => [i * 143 + 70, 656 + (i % 2) * 10, 0.36, { boya: AKSAM }],
      ),
      ...sira(
        'd',
        ['gazi', 'hurufi', 'sair', 'baci', 'nefirci', 'ayici', 'meczup'].filter(q => q !== BEN.tip).map(q => 'd:' + q),
        i => [i * 300 + 60, 742 + (i % 2) * 10, 0.52],
      ),
      ['geyik', 'geyik', 420, 724, 0.6],
      ['ayi', 'ayı', 1080, 742, 0.72],
      ['it', 'köpek', 760, 762, 0.56],
      ben(-90, 756, 0.58),
    ],
    sehir: () => [ben(655, 910, 0.86, { asasiz: 1, eller: { on: [258, 268, 0.6, 0], ar: [150, 290, -0.6, 0] } })],
    divan: () => [
      ['padisah', 'padisah', 1240, 832, 0.95, { yon: -1 }],
      ['m0', 'muhafiz', 108, 700, 0.48],
      ['m1', 'muhafiz', 266, 700, 0.48],
      ['kadin', 'kadin', 186, 724, 0.46],
      ['koylu', 'koylu', 352, 722, 0.46],
      ['katip', 'katip', 1006, 728, 0.48, { yon: -1 }],
      ['vezir', 'vezir', 1484, 738, 0.5, { yon: -1 }],
      ben(500, 812, 0.86),
      ['it', 'köpek', 735, 836, 0.52],
      ['cellat', 'cellat2', 1720, 790, 0.56, { yon: -1 }],
    ],
    cem: () => [
      ...sira('s', ['kadin', 'nus', 'komsu', 'avsar', 'nine', 'mevlevi', 'kiz', 'hubyar', 'nuskadin'], i => [
        256 + i * 136,
        656 + abs(i - 4) * 7,
        0.37,
        { yon: i < 4.5 ? 1 : -1, oturan: ['#7a5bb0', '#6b8a7a', '#c98a4a', '#5d6b4a', '#4a5560'][i % 5] },
      ]),
      ...sira('y', ['barak', 'avsarkadin', 'abdal', 'barakkadin', 'neyzen', 'oduncukadin'], i => [
        [150, 64, 146][i % 3] + (i > 2 ? [1300, 1472, 1308][i % 3] - [0, 0, 0][i % 3] : 0),
        [712, 770, 842][i % 3],
        [0.4, 0.43, 0.47][i % 3],
        { yon: i < 3 ? 1 : -1, oturan: ['#4a5560', '#c98a4a', '#5d6b4a'][i % 3] },
      ]),
      ['z0', 'zakir', 400, 868, 0.5, { oturan: '#4a5560', durus: { salla: 0.35, bas: 5 } }],
      ['z1', 'zakir2', 1200, 868, 0.5, { yon: -1, oturan: '#3d4a5a', durus: { salla: 0.35, bas: 5 } }],
      ...sira('r', ['kadin', 'seyh', 'genc', 'komsu'], i => [800, 800, 0.44]),
      ben(800, 800, 0.5, { asasiz: 1 }),
      ['kalkan', 'ihtiyar', 1120, 742, 0.46, { yon: -1 }],
    ],
    taht: () => [
      ...sira('k', ['ihtiyar', 'komsu', 'koylu', 'kadin', 'usta', 'genc'], i => [
        [92, 210, 318, 66, 196, 330][i],
        [766, 752, 768, 858, 868, 856][i],
        [0.42, 0.42, 0.42, 0.48, 0.48, 0.48][i],
      ]),
      ...sira('m', ['nine', 'coban'], i => [1470 + i * 96, 820 + i * 20, 0.46, { yon: -1 }]),
      ['it', 'köpek', 610, 866, 0.5],
      ben(745, 800, 0.68),
    ],
    tahtbos: () => [
      ...sira('k', ['ihtiyar', 'komsu', 'koylu', 'kadin', 'usta', 'genc'], i => [
        [92, 210, 318, 66, 196, 330][i],
        [766, 752, 768, 858, 868, 856][i],
        [0.42, 0.42, 0.42, 0.48, 0.48, 0.48][i],
      ]),
      ...sira('m', ['nine', 'coban'], i => [1470 + i * 96, 820 + i * 20, 0.46, { yon: -1 }]),
      ['cocuk', 'canakli', 420, 800, 0.56],
      ['it', 'köpek', 610, 866, 0.5],
      ben(985, 812, 0.68),
    ],
    oturus: () => [
      ben(800, 842, 0.92, {
        asasiz: 1,
        boya: ['#1a1c4e', 0.12],
        eller: { on: [242, 322, 0.5, 0], ar: [58, 322, -0.5, 0] },
      }),
      ['m0', 'muhafiz', 326, 800, 0.48, { boya: GECE }],
      ['m1', 'muhafiz', 1362, 800, 0.48, { yon: -1, boya: GECE }],
      ['katip', 'katip', 1720, 846, 0.52, { yon: -1, boya: ['#1a1c4e', 0.15] }],
      ['it', 'köpek', 560, 862, 0.52, { boya: ['#1a1c4e', 0.15] }],
    ],
    tepeler: () => [['it', 'köpek', 300, 800, 0.4, { boya: GECE }], ben(300, 800, 0.56, { boya: GECE })],
  };
  // boy arttıkça baskı da sıklaşır; dört basamak yeter
  const sik = b => (b < 0.4 ? 0.6 : b < 0.5 ? 0.75 : b < 0.65 ? 1 : 1.4),
    secenek = ([, , , , b, o = {}]) => ({ ...o, R: sik(b) });
  function dervis(tip, tk = []) {
    BEN = { tip, tk: [...tk] };
  }
  // === OYNATICI
  let canli = [],
    don = 0,
    son = 0;
  function dongu() {
    don = 0;
    canli = canli.filter(k => k.tuval.isConnected);
    if (!canli.length || AZ) return;
    const t = performance.now();
    if (!document.hidden && t - son >= 30) {
      son = t;
      for (const k of canli) (k.kare(min(0.06, (t - (k.o || t)) / 1000)), (k.o = t));
    }
    don = requestAnimationFrame(dongu);
  }
  function tak(kutu, ad, sec = {}) {
    const st = { kim: '', soz: -9, evre: 0, evt: 0, P: [], x: sec.x ?? 800, kapali: 0, metin: '', ev: {} },
      el = {
        konus(k, m = '') {
          st.kim = k;
          st.metin = m;
          st.soz = st.t || 0;
          st.duydu?.(m, k);
          if (AZ) st.tazele?.(8);
        },
        evre(n) {
          st.evre = n;
          st.evt = st.t || 0;
        },
        kadraj(x) {
          st.x = x;
          st.olc?.();
        },
        st,
      };
    if (!V[ad]) return el;
    hazirla(ad)
      .then(([ar, pr]) => {
        if (!kutu.isConnected) return;
        lekeler();
        kur(kutu, ad, ar, pr, st, sec, el);
        if (st.kim) el.konus(st.kim, st.metin);
      })
      .catch(e => {
        if (e) console.warn('hikâye resmi', e);
      });
    return el;
  }
  function kur(kutu, ad, ar, pr, st, sec, el) {
    const a = ar.cloneNode();
    a.className = 'h-arka';
    a.alt = '';
    const v = document.createElement('canvas');
    v.className = 'h-can';
    kutu.querySelectorAll('.h-arka,.h-can').forEach(e => e.remove());
    const once = kutu.querySelector('.iisik');
    kutu.insertBefore(a, once);
    kutu.insertBefore(v, once);
    const c = v.getContext('2d');
    let S = 1,
      ox = 0,
      oy = 0;
    const temel = kutu.querySelector('img:not(.h-arka)');
    st.olc = () => {
      const w = kutu.offsetWidth,
        h = kutu.offsetHeight;
      if (!w || !h) return;
      let s = max(w / W, h / H),
        px = 50,
        py = 100;
      if (temel) {
        const p = getComputedStyle(temel).objectPosition.split(' ');
        px = parseFloat(p[0]);
        py = parseFloat(p[1]);
      } else {
        const g = w / s;
        px = g >= W - 1 ? 50 : kis((st.x - g / 2) / (W - g)) * 100;
      }
      a.style.objectPosition = `${px}% ${py}%`;
      const d = min(window.devicePixelRatio || 1, 1.5, 1.5 / s);
      const nw = Math.round(w * d),
        nh = Math.round(h * d);
      if (v.width !== nw || v.height !== nh) {
        v.width = nw;
        v.height = nh;
      }
      S = s * d;
      ox = (((w - W * s) * px) / 100) * d;
      oy = (((h - H * s) * py) / 100) * d;
      if (AZ) st.tazele?.(0.001);
    };
    st.olc();
    kutu._ro?.disconnect();
    const ro = window.ResizeObserver && new ResizeObserver(() => st.olc());
    kutu._ro = ro;
    ro?.observe(kutu);
    // çizim yardımcıları
    const K = 1.5,
      rs = (x, y, w, h, ...d) => c.drawImage(pr, x * K, y * K, w * K, h * K, ...d);
    const ob = V[ad].map(([t, n, s_], i) => {
      const s = s_.map(q => [q[0], q[1] / K, q[2] / K, q[3] / K, q[4] / K, ...q.slice(5)]);
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1,
        y1 = -1;
      for (const q of s) {
        x0 = min(x0, q[5]);
        y0 = min(y0, q[6]);
        x1 = max(x1, q[5] + q[3]);
        y1 = max(y1, q[6] + q[4]);
      }
      return {
        t,
        n,
        s,
        i,
        x0,
        y0,
        x1,
        y1,
        x: (x0 + x1) / 2,
        y: y1,
        w: x1 - x0,
        h: y1 - y0,
        p: (i * 2.399) % TAU,
        bas: s.find(q => q[0] === 'bas2'),
      };
    });
    const G = t => ob.filter(o => o.t === t);
    const par = (q, dx = 0, dy = 0) =>
      q[10]
        ? c.drawImage(q[10], q[5] + dx, q[6] + dy, q[3], q[4])
        : rs(q[1], q[2], q[3], q[4], q[5] + dx, q[6] + dy, q[3], q[4]);
    const et = (x, y, { r = 0, sx = 1, sy = 1, k = 0, dx = 0, dy = 0, a = 1 }, f) => {
      if (a <= 0.004) return;
      c.save();
      if (a < 1) c.globalAlpha *= a;
      c.translate(x + dx, y + dy);
      if (r) c.rotate(r);
      if (k) c.transform(1, 0, k, 1, 0, 0);
      if (sx !== 1 || sy !== 1) c.scale(sx, sy);
      c.translate(-x, -y);
      f();
      c.restore();
    };
    const tum = o => {
      for (const q of o.s) par(q);
    };
    const ciz = (o, z = {}) => et(z.x ?? o.x, z.y ?? o.y, z, () => tum(o));
    const isik = (x, y, r, a, g = ISIK, ry = r) => {
      if (a <= 0.004) return;
      const e = c.globalAlpha;
      c.globalAlpha = e * min(1, a);
      c.drawImage(g, x - r, y - ry, r * 2, ry * 2);
      c.globalAlpha = e;
    };
    const goz = (t, p) => {
      const m = (t + p * 1.7) % (3.6 + p * 0.35);
      return m < 0.15 ? max(0.08, abs(m - 0.075) / 0.075) : 1;
    };
    // kukla: parçalı insan. m={f:adım evresi, g:adım gücü, bas, kol, ar:arka kol, kes, el, ne:nefes}
    function kukla(o, t, m = {}, z = {}) {
      const g = m.g || 0,
        f = m.f || 0,
        zip = -abs(cos(f)) * 7 * g,
        ne = sin(t * 1.7 + (o.p || 0)) * 0.9 * (1 - g * 0.6),
        B = o.s.find(q => q[0] === 'bas2');
      et(z.x ?? o.x, z.y ?? o.y, z, () => {
        let ilk = 1,
          ak = null;
        for (const q of o.s) {
          const [n, , , , , , , px, py, yon] = q,
            Y = yon || 1;
          if (n === '') {
            if (ilk && o.s.length > 7 && q[4] < 34) {
              par(q);
            } else par(q, 0, zip + ne * 0.4);
          } else if (n === 'bacaka' || n === 'bacakb') {
            const s = n === 'bacaka' ? 1 : -1;
            et(px, py, { r: sin(f) * s * 0.2 * g * Y, dy: zip * 0.5 - max(0, cos(f) * s) * 5 * g }, () => par(q));
          } else if (n === 'ayaka' || n === 'ayakb') {
            const s = n === 'ayaka' ? 1 : -1;
            et(
              px,
              py,
              { dx: sin(f) * s * -9 * g * Y, dy: -max(0, cos(f) * s) * 9 * g, r: -max(0, cos(f) * s) * 0.16 * g * Y },
              () => par(q),
            );
          } else if (n === 'arkol') {
            ak = q;
            et(
              px,
              py,
              { r: ((m.ar || 0) + sin(f) * 0.13 * g + sin(t * 1.1 + (o.p || 0)) * 0.012) * Y, dy: zip + ne * 0.4 },
              () => par(q),
            );
          } else if (n === 'kesk') {
            const e = ak || q;
            et(e[7], e[8], { r: ((m.ar || 0) + sin(f) * 0.13 * g) * Y, dy: zip + ne * 0.4 }, () =>
              et(px, py, { r: (sin(f - 0.9) * 0.2 * g + sin(t * 1.5 + (o.p || 0)) * 0.035 + (m.kes || 0)) * Y }, () =>
                par(q),
              ),
            );
          } else if (n === 'bas2')
            et(
              px,
              py,
              {
                r: ((m.bas || 0) + sin(t * 0.8 + (o.p || 0)) * 0.012 + sin(f) * 0.02 * g) * Y,
                dy: zip + ne + (m.bdy || 0),
              },
              () => par(q),
            );
          else if (n === 'goz') {
            const b = B || q;
            et(
              b[7],
              b[8],
              { r: ((m.bas || 0) + sin(t * 0.8 + (o.p || 0)) * 0.012) * Y, dy: zip + ne + (m.bdy || 0) },
              () => et(px, py, { sy: m.goz ?? goz(t, o.p || 0) }, () => par(q)),
            );
          } else if (n === 'kol' || n === 'elk')
            et(
              px,
              py,
              { r: ((m.kol || 0) + (n === 'kol' ? sin(t * 1.3 + (o.p || 0)) * 0.014 : 0)) * Y, dy: zip + ne * 0.4 },
              () => par(q),
            );
          else if (n === 'kuyruk') et(px, py, { r: sin(t * (m.kh || 6) + (o.p || 0)) * 0.28 * Y }, () => par(q));
          else if (n === 'kanat')
            et(px, py, { sy: 0.35 + 0.65 * abs(sin(t * 4.2 + (o.p || 0))), r: sin(t * 4.2 + (o.p || 0)) * 0.12 }, () =>
              par(q),
            );
          else par(q);
          ilk = 0;
        }
      });
    }
    // sahnedeki kişiler. N: adıyla kişi. ekip: arkadan öne sırayla çizer
    const N = {},
      HEP = (KISILER[ad]?.() || []).map(
        q => (N[q[0]] = Object.assign(OYUNCU.kisi(q[1], q[2], q[3], q[4], secenek(q)), { ad: q[0] })),
      ),
      grup = o => HEP.filter(k => k.ad.startsWith(o));
    const ekip = (t, dt, L = HEP) => {
      for (const k of [...L].sort((a, b) => a.y - b.y)) k.kare(c, t, dt);
    };
    // elle yürütülen kişi: yer, adım evresi ve gücü sahneden gelir
    const yerde = (k, t, dt, x, y, m = {}) => {
      k.elle = 1;
      k.x = x;
      k.y = y;
      k.hz = m.g || 0;
      if (m.f !== undefined) k.f = m.f;
      if (m.b) k.b = m.b;
      k.kare(c, t, dt);
    };
    const kez = (ad_, f) => {
        if (st.ev[ad_] === undefined) {
          st.ev[ad_] = st.t || 0.01;
          f?.();
        }
      },
      arada = (ad_, t, sn, f) => {
        if (t > (st.ev[ad_] ?? sn * 0.6)) {
          st.ev[ad_] = t + sn * rg(0.8, 1.3);
          f();
        }
      };
    // söz geçince kim ne yapar
    const SOZDE =
      {
        oba: [
          [
            /Kazandan önce/,
            () => {
              N.asci.j('goster');
              N.c1.j('cosku', 0.5);
              N.c2.j('gul', 0.9);
            },
          ],
          [/en son mu/, () => N.bey.j('utan', 0.3)],
          [
            /En son\. Toprağın/,
            () => {
              N.bey.j('omuz', 0.4);
              N.isci.j('yukari', 1.6);
              N.hasta.j('dusun', 2);
            },
          ],
        ],
        defter: [
          [/Kaç baş/, () => N.kadi.j('yaz', 0.6)],
          [
            /kiracı olur/,
            () => {
              N.koylu.j('omuz', 0.3);
              N.kadin.j('tasa', 0.8);
            },
          ],
          [
            /Bezirgân tarttı/,
            () => {
              kez('tart');
              N.bez.j('gul', 1.2);
              N.kadi.j('yaz', 2);
              N.koylu.j('utan', 2.4);
              N.kadin.j('kork', 2.8);
            },
          ],
        ],
        caldiran: [
          [
            /Kaybedenler|sen kimdensin/,
            () => kez('egil', () => HEP.forEach(k => k.durus({ bak: 1, bas: 13, bak2: 1.2, bdy: 7, kas: 0.8 }))),
          ],
          [
            /sen kimdensin/,
            () => {
              N.a13.j('kork', 1);
              N.b13.j('kork', 1.6);
              N.a5.j('utan', 2);
              N.b10.j('tasa', 2.2);
            },
          ],
        ],
        kafile: [
          [
            /tarif edemediler/,
            () => ['sair', 'hurufi', 'ayici', 'baci'].forEach((a, i) => N[a].j('nefir', 0.4 + i * 0.35)),
          ],
          [
            /gerçek ayı/,
            () => {
              N.ayici.j('gul', 0.4);
              N.ayi.sal = 1;
            },
          ],
          [
            /Kim kimi/,
            () => {
              N.ayi.kol = 0.5;
              N.ayici.j('omuz2', 0.4);
            },
          ],
          [
            /Keşkül boşalınca/,
            () => {
              N.ayi.kol = 0;
              N.ayi.sal = 0;
              N.sair.j('nefir', 0.3);
              N.baci.j('keskul', 0.8);
              N.hurufi.j('keskul', 2.6);
              N.ayici.j('kalp', 3);
            },
          ],
        ],
        magara: [[/Topraksızlar|Acele etme|Sonra ne oldu/, () => kez('gel')]],
        yol: [
          [/Kiminle yürüdü/, () => N.ben.j('dusun', 0.3)],
          [
            /kimin önünde eğilip/,
            () => {
              N.ben.j('kalp', 2.6);
              N.ben.j('goster', 0.3);
            },
          ],
          [
            /macera başlıyor/,
            () => {
              N.ben.j('nefir', 0.5);
              N.it.zip = 0;
            },
          ],
        ],
        yuruyus: [[/üfled|boru|nefir/i, () => N.ben.j('nefir', 0.3)]],
        sehir: [
          [/suda yürür/, () => N.ben.j('gokbak', 0.4)],
          [/fitiller ıslak/, () => N.ben.j('nefir', 1.4)],
        ],
        divan: [
          [/Kapılar açıldı/, () => N.padisah.j('bak', 0.5)],
          [/kalabalık sustu/, () => N.padisah.j('kasi', 0.4)],
          [/gülme|güldü/, () => N.vezir.j('gul', 0.5)],
          [
            /karnı guruldadı/,
            () => {
              N.padisah.j('utan', 0.3);
              N.koylu.j('gul', 1);
              N.kadin.j('gul', 1.2);
            },
          ],
          [
            /buradayım/,
            () => {
              N.koylu.j('goster', 1.4);
              N.kadin.j('kalp', 2.4);
            },
          ],
          [
            /kendi ellerine/,
            () => N.padisah.durus({ bak: 1, bak2: 1.4, bas: 12, bdy: 6, on: [196, 262, -1, 1], ar: [104, 262, 1, 1] }),
          ],
          [
            /Cellat baltasını/,
            () => {
              N.cellat.git(1085, 250);
              N.cellat.varis = () => {
                N.cellat.varis = 0;
                N.cellat.j('keskul');
              };
              N.ben.j('hayir', 2.6);
            },
          ],
          [/kayık verdiler|Kavuğunu|kepçe verdiler/, () => N.cellat.git(1760, 220)],
          [/yalnız kendi adı/, () => N.padisah.j('dusun', 0.3)],
          [/Analar bir şey/, () => N.kadin.j('kalp', 0.3)],
        ],
        cem: [
          [
            /dâra durdu|incinen var/,
            () => {
              kez('dar');
              N.ben.j('kalp', 0.4);
            },
          ],
          [
            /ihtiyar kalktı/,
            () => {
              kez('kalkti');
              N.kalkan.j('soyle', 1);
            },
          ],
          [/omzuna koydu|Yarını not/, () => N.kalkan.j('gul', 0.6)],
          [/Razıyız/, () => [...grup('s'), ...grup('y')].forEach((k, i) => k.j('kalp', 0.2 + i * 0.05))],
        ],
        taht: [
          [
            /yavaşça açıldı/,
            () =>
              kez('yol', () => {
                grup('k').forEach((k, i) => k.git(k.x - (20 + k.x * 0.24), 70));
                grup('m').forEach(k => k.git(k.x + 40, 60));
              }),
          ],
          [
            /Biri seslendi/,
            () => {
              kez('yol');
              N.k2.j('goster', 0.3);
              N.k2.konusur = 2.4;
              N.ben.j('bak', 0.8);
            },
          ],
          [/Oturdu mu|Sen söyle/, () => N.ben.j('dusun', 0.4)],
        ],
        tahtbos: [
          [/Bu doluysa/, () => N.ben.j('goster', 0.2)],
          [
            /Kapıdan çıkarken/,
            () =>
              kez('cik', () => {
                N.ben.git(806, 95, 676);
                N.cocuk.git(700, 210, 716);
                N.cocuk.varis = () => {
                  N.cocuk.varis = 0;
                  N.cocuk.j('kalp');
                  N.ben.yon = -1;
                  N.ben.j('kalp', 0.8);
                  N.ben.j('gul', 2.6);
                };
              }),
          ],
        ],
        oturus: [
          [
            /Üçüncü gün/,
            () => {
              N.m0.j('soyle', 0.4);
              N.ben.j('dusun', 1.4);
            },
          ],
          [
            /kâtip geldi/,
            () =>
              kez('kat', () => {
                N.katip.git(1085, 190);
                N.katip.varis = () => N.katip.j('yaz');
              }),
          ],
          [
            /İlk satıra/,
            () => {
              kez('kat', () => N.katip.git(1085, 400));
              kez('kop', () => N.it.git(-160, 150));
              N.ben.durus({ bak: -1, bak2: 1, bas: 8, bdy: 4 });
            },
          ],
        ],
      }[ad] || [];
    st.duydu = (m, k) => {
      const D = k === 'p' ? N.padisah : k === 's' ? N.ben : null;
      if (D) {
        D.j(KUKLA.jestSec(m)[0], 0.15);
        D.konus(min(4, m.split(' ').length * 0.24 + 0.6));
      }
      for (const [r, f] of SOZDE) if (r.test(m)) f();
    };
    const alev = (o, t, z = 1) => {
      const n = tit(t, o.p * 3);
      isik(o.x, o.y - o.h * 0.35, o.h * (1.5 + 0.18 * n), (0.42 + 0.12 * n) * min(1, z));
      ciz(o, { sy: z * (1 + 0.11 * n), sx: z * (1 - 0.05 * n), k: -0.09 * tit(t * 0.8, o.p + 2) });
    };
    const agac = (o, t) => {
      const k = (sin(t * 0.9 + o.x * 0.01) * 0.6 + sin(t * 2.1 + o.x * 0.02) * 0.25) * 0.028;
      ciz(o, { k: -k });
    };
    const bulut = (o, t) => ciz(o, { dx: sin(t * 0.09 + o.p) * 46 + ((t * 1.2) % 1), dy: sin(t * 0.4 + o.p) * 3 });
    const bayrak = (o, t, sol = 1) => {
      const q = o.s[0],
        n = Math.ceil(q[3] / 4);
      for (let i = 0; i < n; i++) {
        const w = min(4, q[3] - i * 4),
          u = sol ? (i * 4) / q[3] : 1 - (i * 4) / q[3];
        rs(q[1] + i * 4, q[2], w, q[4], q[5] + i * 4, q[6] + sin(t * 4 - u * 5 + o.p) * q[4] * 0.09 * u, w + 0.6, q[4]);
      }
    };
    const su = (o, t, hiz = 9) => {
      const q = o.s[0],
        n = Math.ceil(q[4] / 19);
      for (let i = 0; i < n; i++) {
        const h = min(19, q[4] - i * 19),
          u = ((i % 2 ? 1 : -1) * sin(t * 0.7 + i) * 7 - t * hiz * (0.5 + i / n)) % q[3],
          d = u < 0 ? u + q[3] : u;
        for (const e of [d, d - q[3]])
          rs(q[1], q[2] + i * 19, q[3], h, q[5] + e, q[6] + i * 19 + sin(t * 1.3 + i * 0.8) * 2, q[3], h);
      }
    };
    const halk = (o, t, g = 1, ek = {}) =>
      ciz(o, {
        r: sin(t * 1.15 + o.p) * 0.013 * g + (ek.r || 0),
        sy: 1 + sin(t * 1.9 + o.p) * 0.009 * g,
        dy: ek.dy || 0,
        dx: ek.dx || 0,
        sx: ek.sx || 1,
        a: ek.a ?? 1,
      });
    const buhar = (o, t) => {
      for (const u of [0, 0.5]) {
        const f = (t * 0.22 + u + o.p * 0.1) % 1;
        ciz(o, { dy: 20 - f * 58, k: sin(t * 1.1 + u * 6 + o.p) * 0.12, sx: 0.8 + f * 0.5, a: sin(f * PI) * 0.95 });
      }
    };
    // parçacıklar
    const P = st.P,
      at = (n, f) => {
        for (let i = 0; i < n; i++) P.push(f(i));
      };
    const kor = (x, y, g = 1) => {
      if (P.length < 130)
        P.push({
          k: 'kor',
          x: x + rg(-14, 14) * g,
          y,
          vx: rg(-10, 10),
          vy: rg(-70, -34) * g,
          s: rg(1.1, 2.6),
          o: rg(1.4, 2.8),
          t: 0,
        });
    };
    const parca = (t, dt) => {
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        p.t += dt;
        if (p.t > p.o) {
          P.splice(i, 1);
          continue;
        }
        if (p.k === 'kor') {
          p.x += (p.vx + sin(t * 3 + p.s * 9) * 16) * dt;
          p.y += p.vy * dt;
          c.globalAlpha = (1 - p.t / p.o) * 0.95;
          c.fillStyle = p.s > 2 ? '#ffd06a' : '#ff9a3a';
          c.beginPath();
          c.arc(p.x, p.y, p.s, 0, TAU);
          c.fill();
        } else if (p.k === 'toz') {
          p.x += (p.vx + sin(t * 0.6 + p.s * 5) * 5) * dt;
          p.y += p.vy * dt;
          c.globalAlpha = sin((p.t / p.o) * PI) * 0.75;
          c.fillStyle = '#fff6cf';
          c.beginPath();
          c.arc(p.x, p.y, p.s, 0, TAU);
          c.fill();
        } else if (p.k === 'su') {
          p.vy += 260 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          c.globalAlpha = 1 - p.t / p.o;
          c.fillStyle = '#fdf6e8';
          c.beginPath();
          c.arc(p.x, p.y, p.s, 0, TAU);
          c.fill();
        } else if (p.k === 'tel') {
          if (p.y < p.dip) {
            p.vy = min(p.vy + 70 * dt, 95);
            p.y += p.vy * dt;
            p.x += (p.vx + sin(t * 2.6 + p.f) * 34) * dt;
            p.r += sin(t * 2 + p.f) * 1.8 * dt;
          }
          c.globalAlpha = min(1, (p.o - p.t) * 0.8);
          c.save();
          c.translate(p.x, p.y);
          c.rotate(p.r);
          c.strokeStyle = INK;
          c.lineWidth = p.s;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-p.u / 2, 3);
          c.quadraticCurveTo(0, -p.u * 0.42, p.u / 2, 2);
          c.stroke();
          c.restore();
        } else if (p.k === 'yap') {
          p.y += p.vy * dt;
          p.x += (p.vx + sin(t * 1.4 + p.f) * 26) * dt;
          c.globalAlpha = min(1, p.t * 2, p.o - p.t);
          c.save();
          c.translate(p.x, p.y);
          c.rotate(p.f + t * 1.1);
          c.scale(1, 0.35 + 0.65 * abs(sin(t * 1.7 + p.f)));
          c.fillStyle = p.r;
          c.beginPath();
          c.ellipse(0, 0, p.s * 1.7, p.s, 0, 0, TAU);
          c.fill();
          c.restore();
        }
      }
      c.globalAlpha = 1;
    };
    const yildizlar = (t, L) => {
      c.fillStyle = '#fffbe6';
      for (const [x, y, r, p] of L) {
        const a = max(0, sin(t * 1.3 + p)) ** 3;
        if (a < 0.04) continue;
        c.globalAlpha = a;
        c.beginPath();
        const q = r * (1 + a);
        c.moveTo(x, y - q);
        c.quadraticCurveTo(x, y, x + q, y);
        c.quadraticCurveTo(x, y, x, y + q);
        c.quadraticCurveTo(x, y, x - q, y);
        c.quadraticCurveTo(x, y, x, y - q);
        c.fill();
      }
      c.globalAlpha = 1;
    };
    const yst = (n, x0, x1, y0, y1) => Array.from({ length: n }, () => [rg(x0, x1), rg(y0, y1), rg(4, 8), rg(0, TAU)]);
    const kuslar = (t, x, y, n = 5, s = 1) => {
      c.strokeStyle = INK;
      c.lineWidth = 2.6 * s;
      c.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const u = ((t * 32 + i * 47 + x) % (W + 300)) - 150,
          q = y + (i % 3) * 22 + sin(t * 0.8 + i) * 9,
          k = sin(t * 7 + i * 1.9) * 8 * s;
        c.beginPath();
        c.moveTo(u - 13 * s, q - k);
        c.quadraticCurveTo(u - 5 * s, q - 3 * s, u, q + 2 * s);
        c.quadraticCurveTo(u + 5 * s, q - 3 * s, u + 13 * s, q - k);
        c.stroke();
      }
    };
    // bir yere yürüyerek varma: kalan yol, adım evresi ve gücü yola bağlı; ayak kaymaz
    const var_ = (t, yol, sure, bas = 0) => {
      const u = kis((t - bas) / sure),
        k = (1 - u) ** 1.6;
      return {
        d: yol * k,
        f: yol * k * 0.062,
        g: kis(1.6 * (1 - u) ** 0.6 * (u > 0 ? 1 : 0) * (u < 1 ? 1 : 0) * min(1, yol / sure / 38)),
      };
    };
    const varsayilan = (o, t) => {
      switch (o.t) {
        case 'a':
          return agac(o, t);
        case 'f':
          return alev(o, t);
        case 'b':
          return bulut(o, t);
        case 'y':
          return bayrak(o, t);
        case 'k':
        case 'v':
          return halk(o, t);
        case 'D':
        case 'O':
        case 'j':
        case 'u':
          return kukla(o, t);
        case 'h':
          return ciz(o, { r: sin(t * 0.9 + o.p) * 0.018, sy: 1 + sin(t * 1.8 + o.p) * 0.008 });
        case 'd':
          return buhar(o, t);
        case 'g':
          return ciz(o, { r: sin(t * 1.1 + o.p) * 0.03, dy: sin(t * 1.4 + o.p) * 4, dx: sin(t * 0.12 + o.p) * 26 });
        case 'n':
          return ciz(o, {
            y: o.y - o.h / 2,
            r: sin(t * 0.35) * 0.06,
            sx: 1 + sin(t * 1.3) * 0.012,
            sy: 1 + sin(t * 1.3) * 0.012,
          });
        case 's':
          return su(o, t);
        case 'e': {
          const z = sin(t * 0.5 + o.p * 2);
          return ciz(o, {
            r: (z > 0.3 ? 0.09 * abs(sin(t * 3 + o.p)) : 0.01) * (o.i % 2 ? 1 : -1),
            dx: sin(t * 0.13 + o.p) * 22,
          });
        }
        default:
          tum(o);
      }
    };
    const kim = () => st.kim,
      dedeKonusur = () => kim() === 'd' || kim() === '';
    // EŞREF: nefes alır, göz kırpar, kulak oynatır, kuyruğunu sallar; okşanınca gözünü yumup mırlar
    const esref = (o, t, soz) => {
      const E = (st.esref ??= { ok: -99, ku: 3, ky: 2 }),
        u = t - E.ok,
        m = u < 3.4 ? min(ara(u, 0, 0.35), 1 - ara(u, 2.7, 3.4)) : 0;
      if (t > E.ku) ((E.ks = t), (E.kt = Math.random() < 0.5 ? 0 : 1), (E.ku = t + rg(2.5, 6)));
      if (soz > (E.sz ?? -9)) {
        E.sz = soz;
        E.ks = t + 0.15;
        E.kt = 0;
      }
      const ne = sin(t * (m ? 2.6 : 1.9)),
        kul = i => {
          const v = t - (E.ks ?? -9);
          return E.kt === i && v > 0 && v < 0.5 ? sin(v * 26) * 0.16 * (1 - v * 2) : 0;
        },
        dy = ne * 0.9 - m * 3,
        bas = sin(t * 0.55) * 0.035 + (dedeKonusur() ? -0.035 : 0.02) - m * 0.09,
        hiz = m ? 3.4 : 1.25,
        B = o.s.find(q => q[0] === 'bas'),
        kirp = t % 5.3 < 0.17 || (t % 5.3 > 2.9 && t % 5.3 < 3.06 && t % 10.6 > 5.3);
      const bs = f => et(B[7], B[8], { r: bas, dy }, f);
      for (const q of o.s) {
        const n = q[0];
        if (n === 'kuyruk')
          et(q[7], q[8], { r: sin(t * hiz) * 0.09 + sin(t * hiz * 2.3) * 0.03, k: sin(t * hiz - 0.8) * 0.05 }, () =>
            par(q),
          );
        else if (n === '') et(o.x, q[6] + q[4], { sy: 1 + ne * 0.008, sx: 1 - ne * 0.003 }, () => par(q));
        else if (n === 'kulsol' || n === 'kulsag')
          bs(() =>
            et(q[7], q[8], { r: kul(n === 'kulsol' ? 0 : 1) + (n === 'kulsol' ? -1 : 1) * m * 0.12 }, () => par(q)),
          );
        else if (n === 'goz') {
          if (!kirp && m < 0.5) bs(() => par(q));
        } else if (n === 'kapali') {
          if (kirp || m >= 0.5) bs(() => par(q));
        } else bs(() => par(q));
      }
      if (m > 0) {
        c.save();
        c.globalAlpha = min(1, m) * (1 - ara(u, 2.2, 3.2));
        c.font = '30px Rakkas,serif';
        c.textAlign = 'center';
        c.lineWidth = 6;
        c.lineJoin = 'round';
        c.strokeStyle = INK;
        c.fillStyle = '#ffe2a0';
        const y = o.y0 - 14 - u * 9,
          x = o.x - 26 + sin(t * 30) * 1.2;
        c.strokeText('mırrr', x, y);
        c.fillText('mırrr', x, y);
        c.restore();
      }
    };
    el.oksa = (X, Y) => {
      const o = G('C')[0];
      if (!o) return false;
      const r = v.getBoundingClientRect(),
        x = (((X - r.left) * v.width) / r.width - ox) / S,
        y = (((Y - r.top) * v.height) / r.height - oy) / S;
      if (x < o.x0 - 8 || x > o.x1 + 8 || y < o.y0 - 8 || y > o.y1 + 8) return false;
      (st.esref ??= { ku: 3 }).ok = st.t || 0;
      window.SES?.bas();
      window.SES?.efekt('mirla');
      window.BASARIM?.kedi();
      return true;
    };
    // geyiğin boynuzu (hayvan.js'teki çizgiyle aynı) ve yere düşmüş başlıklar
    const BY = [
      new Path2D('M119-14Q98-34 104-60 107-76 121-88'),
      new Path2D('M102-44q-14-4-19-20M104-62q-12-4-14-18M110-26q-10-1-15 5'),
    ];
    const boynuz = () => {
      c.lineCap = 'round';
      for (const [r, a, b] of [
        [INK, 11.5, 9.5],
        ['#8a5a3a', 7.5, 5.5],
      ]) {
        c.strokeStyle = r;
        c.lineWidth = a;
        c.stroke(BY[0]);
        c.lineWidth = b;
        c.stroke(BY[1]);
      }
      c.strokeStyle = '#d9b088';
      c.lineWidth = 1.4;
      c.stroke(BY[0]);
    };
    const kavuk = (x, y, s_, a) => {
      if (a <= 0) return;
      c.save();
      c.globalAlpha = a;
      c.fillStyle = 'rgba(30,16,24,.3)';
      c.beginPath();
      c.ellipse(x, y + 2, 52, 9, 0, 0, TAU);
      c.fill();
      c.translate(x, y);
      c.rotate(s_ * 0.5);
      c.scale(0.8 * s_, 0.8);
      c.lineJoin = 'round';
      c.strokeStyle = INK;
      c.lineWidth = 5;
      const f = (d, r) => {
        const p = new Path2D(d);
        c.fillStyle = r;
        c.fill(p);
        c.stroke(p);
      };
      if (s_ > 0) {
        f('M-26-34Q-22-76 0-84q24 8 28 50z', '#1f7a45');
        f('M-52 0Q-60-46 0-50q60 4 52 50-52-18-104 0z', '#fdf6e8');
      } else {
        f('M-10-70v-30q10-10 20 0v30z', '#c22f25');
        f('M-44-6Q-46-64 0-74q46 10 44 68-44-16-88 0z', '#c22f25');
        f('M-50-8q50-22 100 0v16q-50-20-100 0z', '#fdf6e8');
      }
      c.restore();
    };
    // bezirgânın el terazisi: bir kefede köyün evi, ötekinde akçe. “Bezirgân tarttı” denince akçe ağır basar
    const terazi = (g, hx, hy, z) => {
      const u = st.ev.tart === undefined ? 0 : yum((t_() - st.ev.tart) / 1.4),
        a = -0.05 + sin(z * 1.3) * 0.035 + u * (0.2 + sin(z * 2.1) * 0.02),
        K_ = 92;
      const bic = (d, r, w = 5) => {
        const p = new Path2D(d);
        if (r) {
          g.fillStyle = r;
          g.fill(p);
        }
        g.strokeStyle = INK;
        g.lineWidth = w;
        g.stroke(p);
      };
      g.save();
      g.lineCap = g.lineJoin = 'round';
      g.translate(hx, hy);
      g.rotate(sin(z * 0.9) * 0.015);
      g.scale(0.84, 0.84);
      // askı halkası ve dil
      for (const [r, w] of [
        [INK, 9],
        ['#e0a92e', 4.5],
      ]) {
        g.strokeStyle = r;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(0, 6);
        g.lineTo(0, 40);
        g.stroke();
      }
      g.translate(0, 50);
      for (const s_ of [-1, 1]) {
        const x = s_ * K_ * cos(a),
          y = s_ * K_ * sin(a);
        g.save();
        g.translate(x, y);
        g.rotate(sin(z * 1.7 + s_) * 0.03 - a * 0.15);
        g.strokeStyle = INK;
        g.lineWidth = 3;
        g.beginPath();
        for (const q of [-44, 0, 44]) {
          g.moveTo(0, 2);
          g.lineTo(q, 118 + (q ? 0 : 7));
        }
        g.stroke();
        if (s_ > 0) {
          // akçeler
          for (const [q, w] of [
            [-22, 0],
            [0, 0],
            [22, 0],
            [-11, 9],
            [11, 9],
            [0, 18],
          ]) {
            g.fillStyle = w > 9 ? '#fff6d8' : '#e8edf0';
            g.strokeStyle = INK;
            g.lineWidth = 3;
            g.beginPath();
            g.ellipse(q, 112 - w, 13, 7.5, 0, 0, TAU);
            g.fill();
            g.stroke();
          }
        } else {
          bic('M-24 118V84H24V118z', '#e8b48a', 3.5);
          bic('M-34 86L-18 58H18L34 86z', '#1f5a9a', 3.5);
          bic('M-8 118V101q8-12 16 0V118z', '#3a2420', 3);
        }
        bic('M-52 116H52Q44 146 0 148-44 146-52 116z', '#c98a3a');
        g.strokeStyle = '#f6d27a';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(-36, 126);
        g.quadraticCurveTo(-28, 138, -8, 140);
        g.stroke();
        g.restore();
      }
      // kol
      g.rotate(a);
      bic(
        `M${-K_ - 8}-3Q${-K_ / 2}-13 0-13 ${K_ / 2}-13 ${K_ + 8}-3V5Q${K_ / 2} 1 0 7 ${-K_ / 2} 1 ${-K_ - 8} 5z`,
        '#e0a92e',
        4,
      );
      bic('M-6-10L0-40 6-10z', '#f6d27a', 3);
      g.beginPath();
      g.arc(0, -3, 7, 0, TAU);
      g.fillStyle = '#b5352a';
      g.fill();
      g.stroke();
      g.restore();
    };
    const t_ = () => st.t || 0;
    // === SAHNELER
    const SAH = {
      ev(t, dt) {
        if (!st.kar) {
          st.kar = Array.from({ length: 70 }, () => [rg(608, 992), rg(172, 458), rg(1.6, 3.8), rg(18, 46), rg(0, TAU)]);
        }
        c.save();
        c.beginPath();
        c.rect(612, 176, 376, 284);
        c.clip();
        c.fillStyle = '#fff';
        for (const p of st.kar) {
          p[1] += p[3] * dt;
          if (p[1] > 462) p[1] = 170;
          c.globalAlpha = 0.92;
          c.beginPath();
          c.arc(p[0] + sin(t * 0.9 + p[4]) * 12, p[1], p[2], 0, TAU);
          c.fill();
        }
        c.globalAlpha = 1;
        c.restore();
        // pencerenin kayıtları karın önünde kalsın
        c.drawImage(
          ar,
          ar.width * 0.4955,
          ar.height * 0.18,
          ar.width * 0.0095,
          ar.height * 0.335,
          W * 0.4955,
          H * 0.18,
          W * 0.0095,
          H * 0.335,
        );
        c.drawImage(
          ar,
          ar.width * 0.382,
          ar.height * 0.333,
          ar.width * 0.237,
          ar.height * 0.016,
          W * 0.382,
          H * 0.333,
          W * 0.237,
          H * 0.016,
        );
        const n = tit(t, 1),
          O = G('O'),
          q = st.soz;
        isik(1318, 500, 520 + 30 * n, 0.2 + 0.06 * n);
        if (Math.random() < dt * 5) kor(1318, 500, 0.7);
        for (const o of ob) {
          if (o.t === 'O') {
            const dede = o === O[0],
              kon = dede ? dedeKonusur() : !dedeKonusur(),
              e = yum((t - q) / 0.6),
              k = kon ? e : 1 - e;
            if (dede)
              kukla(o, t, {
                bas: (sin(t * 2.3) * 0.045 + sin(t * 3.7) * 0.02) * k - 0.02 * (1 - k),
                el: 1,
                kol: (sin(t * 2.6) * 0.13 + sin(t * 4.1) * 0.06 - 0.04) * k + 0.16 * (1 - k),
                bdy: sin(t * 4.6) * 1.6 * k,
              });
            else
              kukla(o, t, {
                bas: kon ? sin(t * 2.8) * 0.05 * k : (-0.1 + sin(t * 0.9) * 0.03) * (1 - k * 0.6),
                bdy: kon ? sin(t * 5) * 1.6 * k : -2,
              });
          } else if (o.t === 'f') {
            alev(o, t);
            const g = tit(t, 4);
            ciz(o, { dx: 16, sx: 0.62, sy: 0.62 * (1 + 0.14 * g), k: 0.1 * g });
            ciz(o, { dx: -15, sx: 0.55, sy: 0.55 * (1 - 0.14 * g), k: -0.1 * g });
          } else if (o.t === 'C') esref(o, t, q);
          else varsayilan(o, t);
        }
        // sobanın ışığı halının ve yüzlerin üstünde gezer
        isik(1180, 760, 470, 0.13 + 0.05 * n, ISIK, 150);
        parca(t, dt);
      },
      oba(t, dt) {
        kuslar(t, 300, 96, 5, 0.9);
        for (const o of ob)
          if (o.t === 'c') ciz(o, { k: sin(t * 0.8 + o.p) * 0.005 });
          else varsayilan(o, t);
        arada('oyna', t, 5, () => N[Math.random() < 0.5 ? 'c1' : 'c2'].j('cosku'));
        arada('sira', t, 7, () => {
          const k = [N.hasta, N.isci, N.ana, N.kiz][(Math.random() * 4) | 0];
          k.j(['kalp', 'bak', 'gul'][(Math.random() * 3) | 0]);
        });
        ekip(t, dt);
        if (Math.random() < dt * 7) kor(rg(805, 900), 640, 0.8);
        parca(t, dt);
      },
      defter(t, dt) {
        const Q = G('q'),
          b = t * 2.7,
          yazan = Math.floor(b);
        let kal = null;
        for (const o of ob) {
          if (o.t === 'q') {
            const i = +o.n - 1,
              u = kis(b - i),
              q = o.s[0];
            if (u <= 0) continue;
            const w = q[3] * u;
            rs(q[1], q[2], w, q[4], q[5], q[6], w, q[4]);
            if (u < 1) kal = [q[5] + w, q[6] + q[4] * 0.6 + sin(t * 22) * 4];
          } else if (o.t === 'm') {
            const buyuk = o.n === 'buyuk',
              i = buyuk ? 0 : +o.n.slice(2),
              bas = buyuk ? 7.6 : 2.2 + i * 1.15,
              u = (t - bas) / 0.32;
            if (u <= 0) continue;
            if (buyuk) {
              c.save();
              c.beginPath();
              const y = ara(t, bas, bas + 1.5);
              c.rect(o.x0 - 9, o.y0 - 9, (o.w + 18) * y, o.h + 18);
              c.clip();
              tum(o);
              c.restore();
            } else {
              const s = 1 + 1.5 * (1 - yum(u));
              ciz(o, { y: o.y - o.h / 2, sx: s, sy: s, a: kis(u) });
              if (u > 0.8 && u < 4) {
                c.globalAlpha = kis(1 - (u - 0.8) / 3) * 0.5;
                c.strokeStyle = '#c9302a';
                c.lineWidth = 5;
                c.beginPath();
                c.arc(o.x, o.y - o.h / 2, 60 + u * 16, 0, TAU);
                c.stroke();
                c.globalAlpha = 1;
              }
            }
          } else varsayilan(o, t);
        }
        N.bez.asili ??= terazi;
        ekip(t, dt || 0.03);
        if (kal) {
          et(kal[0], kal[1], { r: 0.32 + sin(t * 18) * 0.05 }, () => {
            c.fillStyle = '#fdf6e8';
            c.strokeStyle = INK;
            c.lineWidth = 3;
            c.lineJoin = 'round';
            c.beginPath();
            c.moveTo(kal[0], kal[1]);
            c.lineTo(kal[0] + 7, kal[1] - 34);
            c.quadraticCurveTo(kal[0] - 14, kal[1] - 92, kal[0] + 16, kal[1] - 122);
            c.quadraticCurveTo(kal[0] + 44, kal[1] - 74, kal[0] + 13, kal[1] - 34);
            c.closePath();
            c.fill();
            c.stroke();
            c.beginPath();
            c.moveTo(kal[0] + 9, kal[1] - 34);
            c.lineTo(kal[0] + 16, kal[1] - 108);
            c.stroke();
          });
        }
      },
      caldiran(t, dt) {
        const dik = [];
        for (const o of ob) {
          if (o.t === 'r')
            ciz(o, { y: o.y - o.h / 2, r: t * 0.12, sx: 1 + sin(t * 1.5) * 0.012, sy: 1 + sin(t * 1.5) * 0.012 });
          else if (o.t === 'S' && o.w < 20) continue;
          else if (o.t === 'y') dik.push([o, o.n === 'sol', v.width / S]);
          else varsayilan(o, t);
        }
        // sancak: gönderi toprağa saplı, dibi taşla berkitilmiş; arka sıranın önünde, ön sıranın ardında durur
        const YS = 652,
          sancak = ([o, L, g]) => {
            const dar = g < 1000,
              x = dar ? 800 + (L ? -1 : 1) * (g / 2 - 44) : L ? 230 : 1370,
              b = dar ? 0.72 : 1,
              ust = dar ? 168 : 196;
            c.save();
            c.lineCap = c.lineJoin = 'round';
            c.fillStyle = 'rgba(30,16,24,.32)';
            c.beginPath();
            c.ellipse(x + 4, YS + 4, 46, 8, 0, 0, TAU);
            c.fill();
            for (const [r, w] of [
              [INK, 13],
              ['#7a4a30', 7.5],
              ['#a4683a', 2],
            ]) {
              c.strokeStyle = r;
              c.lineWidth = w;
              c.beginPath();
              c.moveTo(x - (w < 3 ? 2 : 0), ust - 12);
              c.lineTo(x - (w < 3 ? 2 : 0), YS - 4);
              c.stroke();
            }
            // alem
            c.strokeStyle = INK;
            c.lineWidth = 3.2;
            c.fillStyle = '#e0a92e';
            c.beginPath();
            c.arc(x, ust - 20, 8, 0, TAU);
            c.fill();
            c.stroke();
            c.beginPath();
            if (L) {
              c.arc(x, ust - 44, 16, -PI * 0.3, PI * 1.3);
              c.quadraticCurveTo(x, ust - 32, x + 9.4, ust - 57);
            } else {
              c.moveTo(x, ust - 66);
              c.quadraticCurveTo(x + 18, ust - 44, x, ust - 27);
              c.quadraticCurveTo(x - 18, ust - 44, x, ust - 66);
            }
            c.closePath();
            c.fill();
            c.stroke();
            c.save();
            c.translate(x, ust);
            c.scale(b, b);
            c.translate(L ? -o.x0 : -o.x1, -o.y0);
            bayrak(o, t, L);
            c.restore();
            for (const [dx, dy, r, k] of [
              [-24, -4, 15, '#9a7480'],
              [23, -4, 16, '#8a6478'],
              [-1, 0, 18, '#a98088'],
              [-39, 3, 9, '#8a6478'],
              [38, 3, 10, '#a98088'],
            ]) {
              c.fillStyle = k;
              c.strokeStyle = INK;
              c.lineWidth = 3;
              c.beginPath();
              c.ellipse(x + dx, YS + dy, r, r * 0.72, 0, 0, TAU);
              c.fill();
              c.stroke();
              c.fillStyle = 'rgba(255,220,200,.35)';
              c.beginPath();
              c.ellipse(x + dx - r * 0.25, YS + dy - r * 0.25, r * 0.4, r * 0.24, -0.4, 0, TAU);
              c.fill();
            }
            c.restore();
          };
        // iki ordu karşılıklı yürür, durur
        const m = var_(t, 190, 4.2);
        [...HEP]
          .sort((a, b) => a.y - b.y)
          .forEach((k, i) => {
            if (k.y > YS) dik.splice(0).forEach(sancak);
            const s_ = k.yon;
            k.x0 ??= k.x;
            yerde(k, t, dt, k.x0 - s_ * m.d, k.y, { f: m.f * 1.6 + i * 0.7, g: m.g });
          });
        if (st.ev.egil) {
          const u = ara(t, st.ev.egil + 0.3, st.ev.egil + 2);
          kavuk(720, 690, 1, u);
          kavuk(880, 694, -1, u);
        }
        if (P.length < 34 && Math.random() < dt * 7)
          P.push({
            k: 'yap',
            x: rg(-60, 1600),
            y: rg(-30, 200),
            vx: rg(14, 44),
            vy: rg(34, 64),
            s: rg(3, 6),
            f: rg(0, 6),
            r: Math.random() < 0.5 ? '#ffb35a' : '#4a1a28',
            o: rg(8, 13),
            t: 0,
          });
        parca(t, dt);
        isik(800, 330, 330, 0.16 + 0.05 * sin(t * 1.5));
      },
      sam(t, dt) {
        st.yl || (st.yl = yst(46, 20, 1580, 10, 400));
        yildizlar(t, st.yl);
        isik(800, 230, 330, 0.2 + 0.06 * sin(t * 0.9), NUR);
        for (const o of ob) {
          if (o.t === 'r') ciz(o, { y: o.y - o.h / 2, r: t * 0.06 });
          else if (o.t === 'O') kukla(o, t, { bas: -0.03 + sin(t * 0.6) * 0.05, bdy: sin(t * 0.6) * 2 });
          else varsayilan(o, t);
        }
        if (P.length < 60 && Math.random() < dt * 2.6)
          P.push({
            k: 'tel',
            x: rg(720, 880),
            y: rg(360, 430),
            vx: rg(-22, 22),
            vy: 6,
            dip: rg(640, 716),
            r: rg(-0.6, 0.6),
            u: rg(18, 30),
            s: rg(3.4, 5.4),
            f: rg(0, 6),
            o: 16,
            t: 0,
          });
        parca(t, dt);
      },
      kafile(t, dt) {
        const y = var_(t, 560, 8.5);
        if (y.g > 0.2 && Math.random() < dt * 9)
          P.push({
            k: 'toz',
            x: rg(200, 1300) - y.d,
            y: rg(695, 722),
            vx: -14,
            vy: rg(-16, -5),
            s: rg(2, 5),
            o: 1.4,
            t: 0,
          });
        for (const o of ob) varsayilan(o, t);
        arada('cocuk', t, 3, () =>
          N[['k0', 'k1', 'k2'][(Math.random() * 3) | 0]].j(Math.random() < 0.6 ? 'selam' : 'cosku'),
        );
        if (!y.g) arada('boru', t, 9, () => N[['sair', 'hurufi', 'ayici', 'baci'][(Math.random() * 4) | 0]].j('nefir'));
        for (const k of [...HEP].sort((a, b) => a.y - b.y)) {
          if (k.ad[0] === 'k') {
            k.kare(c, t, dt);
            continue;
          }
          k.x0 ??= k.x;
          yerde(k, t, dt, k.x0 - y.d, k.y, { f: y.f * 1.25 + k.p, g: y.g });
        }
        parca(t, dt);
      },
      yuz(t, dt) {
        st.yl || (st.yl = yst(60, 10, 1590, 10, 880));
        yildizlar(t, st.yl);
        isik(800, 350, 480 + 20 * sin(t * 1.1), 0.3 + 0.1 * sin(t * 1.1), NUR);
        const ac = yayli(t / 1.6);
        for (const o of ob) {
          if (o.t === 'r')
            o.n === 'yaprak'
              ? et(800, 350, { r: t * 0.1, sx: 0.7 + 0.3 * ac, sy: 0.7 + 0.3 * ac }, () => tum(o))
              : et(800, 350, { r: -t * 0.055, a: ara(t, 0.6, 2.4) }, () => tum(o));
          else if (o.t === 'l') {
            const s = o.x < 800,
              k = sin(t * 1.2 + +o.n * 0.7) * 0.07;
            ciz(o, { x: s ? o.x1 : o.x0, y: o.y - o.h / 2, r: s ? k : -k });
          } else if (o.n === 'yuz') {
            const u = yayli((t - 0.7) / 1.6);
            for (const s_ of [1, -1]) {
              c.save();
              c.translate(800, 248);
              c.scale(s_, 1);
              c.rotate(sin(t * 0.9) * 0.014);
              c.translate(-96, 0);
              c.scale(2.5, 0.5 + 2.1 * u);
              c.translate(-119, 14);
              boynuz();
              c.restore();
            }
            kukla(o, t, {}, { sx: 1 + sin(t * 1.1) * 0.008, sy: 1 + sin(t * 1.1) * 0.008 });
          } else if (o.t === 'F') kukla(o, t, {}, { sx: 1 + sin(t * 1.1) * 0.008, sy: 1 + sin(t * 1.1) * 0.008 });
          else if (o.t === 'u')
            kukla(o, t, {}, { dy: sin(t * 1.1 + o.p) * 18, dx: cos(t * 0.5 + o.p) * 24, r: sin(t * 0.8 + o.p) * 0.05 });
          else if (o.t === 'e' || o.t === 'h' || o.t === 'j')
            kukla(o, t, {}, { dy: sin(t * 0.8 + o.p) * 8, r: sin(t * 0.6 + o.p) * 0.03 });
          else varsayilan(o, t);
        }
        for (const k of HEP) {
          k.golgesiz = 1;
          k.dy = sin(t * 0.8 + k.p) * 8;
          k.kare(c, t, dt);
        }
      },
      magara(t, dt) {
        const F = G('f'),
          C = N.celal,
          g_ = N.golge;
        g_.golgesiz = 1;
        g_.d = C.d;
        g_.p = C.p;
        const n = tit(t, 2);
        isik(800, 560, 300 + 24 * n, 0.42 + 0.12 * n);
        for (const o of ob) if (o.t !== 'f') varsayilan(o, t);
        c.save();
        c.beginPath();
        c.ellipse(795, 612, 232, 300, 0, PI, TAU);
        c.clip();
        for (const [d, s_, p] of [
          [-86, 1.2, 0],
          [94, 1.1, 2],
        ]) {
          const w = tit(t * 0.7, p);
          g_.a = 0.55 + 0.1 * w;
          g_.b = C.b * s_ * (1 + 0.05 * w);
          g_.t = C.t;
          g_.x = 795 + d + w * 7;
          g_.y = 690;
          g_.ilerle = () => {};
          g_.elle = 1;
          g_.kare(c, t, 0);
        }
        c.restore();
        F.slice(0, 7).forEach((o, i) => {
          const u = (t - 0.7 - i * 0.75) / 0.55;
          if (u > 0) {
            isik(o.x, o.y - 20, 150, 0.34 * kis(u) * (1 + 0.2 * tit(t, i)));
            alev(o, t, yayli(u));
            if (u < 1.2 && !st.ev['f' + i]) {
              st.ev['f' + i] = 1;
              for (let j = 0; j < 9; j++) kor(o.x, o.y - 16, 0.8);
            }
          }
        });
        // topraksızlar iki yandan gelir
        if (!st.yer) {
          st.yer = 1;
          grup('h').forEach((k, i) => {
            k.ev = k.x;
            if (i < 2) k.x = k.hedef = -140 - i * 120;
            if (i > 5) k.x = k.hedef = 1740 + (i - 6) * 120;
          });
        }
        if ((st.ev.gel || t > 9) && !st.geldi) {
          st.geldi = 1;
          grup('h').forEach(k => k.git(k.ev, 150));
        }
        arada('bas', t, 4, () => {
          const L = grup('h');
          L[(Math.random() * L.length) | 0].j(['kalp', 'kalp', 'gokbak', 'yukari'][(Math.random() * 4) | 0]);
        });
        ekip(
          t,
          dt,
          HEP.filter(k => k !== g_),
        );
        for (const o of F.slice(7)) alev(o, t);
        if (Math.random() < dt * 10) kor(Math.random() < 0.5 ? 612 : 978, 650);
        parca(t, dt);
      },
      ustura(t, dt) {
        const u = t % 4.2,
          g = u < 1.9 ? yum(u / 1.9) : u < 2.5 ? 1 : 1 - yum((u - 2.5) / 1.5),
          kes = u < 1.9,
          n = tit(t, 0);
        for (const o of ob) {
          if (o.t === 'f') {
            isik(o.x, o.y - 30, 190 + 16 * tit(t, o.p), 0.16 + 0.07 * tit(t, o.p + 1));
            alev(o, t);
          } else if (o.t === 'F') kukla(o, t, {}, { sy: 1 + sin(t * 1.2) * 0.004, r: sin(t * 0.6) * 0.004 });
          else if (o.t === 'us')
            et(1612, 600, { r: -0.012 + g * 0.05, sx: 1 + (6 + g * 34) / 745, dy: -46 + g * 58 }, () => tum(o));
          else varsayilan(o, t);
        }
        if (kes && u > 0.25 && P.length < 90 && Math.random() < dt * 7)
          P.push({
            k: 'tel',
            x: 880 - g * 20 + rg(-14, 24),
            y: 330 - 46 + g * 66 + rg(-16, 16),
            vx: rg(10, 62),
            vy: rg(4, 40),
            dip: rg(790, 884),
            r: rg(-1, 1),
            u: rg(20, 36),
            s: rg(3.4, 5.6),
            f: rg(0, 6),
            o: 22,
            t: 0,
          });
        parca(t, dt);
        isik(800, 420, 430, 0.09 + 0.03 * n);
      },
      yol(t, dt) {
        const y = var_(t, 170, 8),
          k = y.d / 170;
        kuslar(t, 900, 150, 6, 0.95);
        for (const o of ob) varsayilan(o, t);
        const G_ = N.geyik,
          B = N.ben,
          I = N.it;
        G_.kare(c, t, dt);
        const h = ara(t, 1.5, 5.5),
          e = 1 - h;
        B.b0 ??= B.b;
        const cz_ = [
          () =>
            yerde(B, t, dt, 752 - k * 44, 694 - k * 78, {
              f: y.f * 3,
              g: y.g ? max(0.55, y.g) : 0,
              b: B.b0 * (1 - k * 0.2),
            }),
          () => {
            I.kuy = e > 0 ? 1.2 : 0.7;
            yerde(I, t, dt, 930 - e * 620, 706 - e * 30, { f: e * 30, g: e > 0 && t > 1.5 ? min(1, e * 4) : 0 });
          },
        ];
        (I.y < B.y ? cz_.reverse() : cz_).forEach(f => f());
        parca(t, dt);
      },
      yuruyus(t, dt) {
        const X = [110, 330, 560, 790, 1010, 1230, 1470],
          b = G('b')[0],
          v = 34,
          yl = t * v;
        X.forEach((x, i) => {
          const cx0 = x + (i % 2 ? -30 : 30),
            mx = (x + 800) / 2,
            ex = 2 * mx - cx0,
            gr = ara(t, 0.6 + i * 0.22, 4 + i * 0.22);
          const nok = u => {
            let A, B, C, q;
            if (u < 0.5) {
              q = u * 2;
              A = [x, 420];
              B = [cx0, 300];
              C = [mx, 210];
            } else {
              q = u * 2 - 1;
              A = [mx, 210];
              B = [ex, 120];
              C = [800, 96];
            }
            const p = 1 - q;
            return [p * p * A[0] + 2 * p * q * B[0] + q * q * C[0], p * p * A[1] + 2 * p * q * B[1] + q * q * C[1]];
          };
          for (let j = 0; j < 44; j++) {
            const u = (j / 44 + t * 0.055) % 1;
            if (u > gr) continue;
            const [a, d] = nok(u);
            const r = 11 + u * 15;
            isik(
              a + sin(t * 1.1 + u * 9 + i) * 7 * (1 - u),
              d,
              r * 1.8,
              0.4 * (1 - u * 0.35) * kis((gr - u) * 7),
              DUMAN,
            );
          }
        });
        if (b) {
          const u = yayli((t - 3.2) / 2.2);
          isik(800, 90, 330, 0.3 * kis(u) * (1 + 0.2 * sin(t)), NUR);
          if (u > 0)
            ciz(b, {
              y: b.y - b.h / 2,
              sx: u * (1 + sin(t * 0.9) * 0.02),
              sy: u * (1 + sin(t * 1.2) * 0.03),
              a: kis(u * 1.3),
            });
        }
        for (const o of ob) if (o.t !== 'b' && o.t !== 'du' && !(o.t === 'h' && o.y0 > 560)) varsayilan(o, t);
        // herkes sağa yürür, çıkan soldan yeniden girer; derviş aralarından gelip durur, boruyu üfler
        const D = N.ben;
        if (!st.yer) {
          st.yer = 1;
          D.git(1010, 150);
          D.varis = () => {
            D.varis = 0;
            D.j('nefir', 0.2);
            D.j('ac2', 3);
          };
        }
        if (!D.hz && t > 9) arada('boru', t, 11, () => D.j('nefir'));
        const deve = ob.find(o => o.t === 'h' && o.y0 > 560);
        let dv = 0;
        for (const k of [...HEP].sort((a, b) => a.y - b.y)) {
          if (deve && !dv && k.y > 716) {
            dv = 1;
            const x = ((deve.x + yl + 180) % 1960) - 180,
              f = yl * 0.05;
            ciz(deve, { x: deve.x, dx: x - deve.x, dy: -88 - abs(sin(f)) * 6, r: sin(f) * 0.02, sx: 1.25, sy: 1.25 });
          }
          if (k === D) {
            k.kare(c, t, dt);
            continue;
          }
          k.x0 ??= k.x;
          const T = k.ad[0] === 'g' ? 1700 : k.ad[0] === 'o' ? 1720 : 1900;
          yerde(k, t, dt, ((k.x0 + yl + 100) % T) - 100, k.y, { f: yl * 0.05 * (0.5 / k.b) ** 0.6 + k.p, g: 0.9 });
          if (!k.hy_ && t > 1) {
            k.hy_ = 1;
            if (!k.h?.hv) k.durus({ bak: 1 });
          }
        }
        arada('cos', t, 2.4, () => {
          const L = HEP.filter(k => k.x > 60 && k.x < 1540 && k !== D);
          L[(Math.random() * L.length) | 0]?.j(['cosku', 'gul', 'yigit', 'nefir'][(Math.random() * 4) | 0]);
        });
        if (P.length < 50 && Math.random() < dt * 12)
          P.push({ k: 'toz', x: rg(0, 1600), y: rg(800, 880), vx: -10, vy: rg(-18, -5), s: rg(2, 5), o: 1.6, t: 0 });
        parca(t, dt);
      },
      sehir(t, dt) {
        st.yl || (st.yl = yst(22, 20, 1580, 10, 170));
        yildizlar(t, st.yl);
        const u = ara(t, 0, 8.5),
          dx = -(1 - u) * (v.height > v.width ? 190 : 430) + sin(t * 0.35) * 14 * u,
          r = sin(t * 2.1) * 0.022,
          dy = sin(t * 2.1 + 0.8) * 7,
          A = { x: 650, y: 800, dx, dy, r };
        for (const o of ob) {
          if (o.t === 's') {
            su(o, t, 16);
            for (let j = 0; j < 4; j++) {
              const q = (t * 0.33 + j / 4) % 1;
              c.globalAlpha = (1 - q) * 0.75;
              c.strokeStyle = '#fdf6e8';
              c.lineWidth = 6 * (1 - q) + 1;
              c.beginPath();
              c.ellipse(660 + dx - q * 60, 832, 120 + q * 330, 14 + q * 46, 0, 0, TAU);
              c.stroke();
            }
            c.globalAlpha = 1;
          } else if (o.t === 'at') {
            et(A.x, A.y, A, () => tum(o));
            if (o.n === 'bacak') {
              et(A.x, A.y, A, () => {
                const B = N.ben;
                B.golgesiz = 1;
                B.kirp = 322;
                B.kare(c, t, dt);
              });
              if (u >= 1 && !st.ev.vardi) {
                st.ev.vardi = 1;
                N.ben.j('nefir', 0.4);
              }
            }
          } else if (o.t === 'ko')
            ciz(
              o,
              o.n === 'isik'
                ? { dx, sx: 1 + sin(t * 2.1) * 0.05, a: 0.8 }
                : { dx: dx + sin(t * 1.7 + o.p) * 9, dy: sin(t * 2.6 + o.p) * 7, sx: 1 + sin(t * 2.1 + o.p) * 0.12 },
            );
          else varsayilan(o, t);
        }
        if (P.length < 70 && Math.random() < dt * (20 - u * 8))
          P.push({
            k: 'su',
            x: (Math.random() < 0.5 ? 560 : 760) + dx + rg(-24, 24),
            y: 846,
            vx: rg(-70, 60),
            vy: rg(-150, -70),
            s: rg(1.6, 4),
            o: rg(0.6, 1.1),
            t: 0,
          });
        parca(t, dt);
      },
      divan(t, dt) {
        const D = (st.dus ??= { 1: -9, 3: -9 }),
          m = st.metin,
          s_ = /bir yaprak düştü/.test(m) ? 2 : /yaprak daha/.test(m) ? 4 : /yaprak kalmadı/.test(m) ? 5 : 0;
        if (s_ && D[s_] === undefined) D[s_] = t;
        const p = N.padisah;
        p.golgesiz = 1;
        p.kirp = 322;
        for (const x of [180, 470]) isik(x, 430, 210, 0.12 + 0.03 * sin(t * 0.7 + x), NUR);
        p.kare(c, t, dt);
        for (const o of ob) {
          if (o.t === 'p') {
            const b = D[o.n];
            if (b === undefined) continue;
            const u = kis((t - b) / 2.6);
            if (u < 1) {
              const q = yum(u);
              et(
                o.x,
                o.y - o.h / 2,
                {
                  dx: (1180 - o.x) * (1 - q) + sin(u * 11) * 60 * (1 - u),
                  dy: (500 - o.y) * (1 - u ** 1.5),
                  r: sin(u * 11) * 0.7 * (1 - u),
                  sy: 0.55 + 0.45 * abs(cos(u * 9)),
                  a: kis(u * 8),
                },
                () => tum(o),
              );
            } else tum(o);
          } else varsayilan(o, t);
        }
        arada('kul', t, 6, () =>
          [N.vezir, N.katip, N.koylu, N.kadin][(Math.random() * 4) | 0].j(
            ['bak', 'fisil', 'dusun'][(Math.random() * 3) | 0],
          ),
        );
        ekip(
          t,
          dt,
          HEP.filter(k => k !== p),
        );
        if (P.length < 26 && Math.random() < dt * 4)
          P.push({ k: 'toz', x: rg(80, 620), y: rg(300, 620), vx: 4, vy: rg(3, 10), s: rg(1, 2.6), o: 5, t: 0 });
        parca(t, dt);
      },
      cem(t, dt) {
        const F = G('f'),
          ate = F.find(o => o.h > 90),
          kand = F.filter(o => o !== ate),
          n = tit(t, 1),
          don_ = st.evre ? t - st.evt : 0,
          hz = st.evre ? ara(don_, 0, 3) : 0;
        st.aci = (st.aci || 0) + dt * 0.62 * hz;
        kand
          .map((o, i) => [o, i])
          .sort((a, b) => a[0].x - b[0].x)
          .forEach(([o], i) => {
            const u = (t - 0.4 - i * 0.24) / 0.4;
            if (u > 0) {
              isik(o.x, o.y - 8, 62 + 6 * tit(t, i), 0.4 * kis(u) * (1 + 0.2 * tit(t, i)));
              alev(o, t, yayli(u));
            }
          });
        for (const o of ob) if (o.t !== 'f') varsayilan(o, t);
        // oturanlar yüz yüze; semah başlayınca omuzları sazla birlikte salınır
        const otur = [...grup('s'), ...grup('y'), ...grup('z')];
        for (const k of otur) {
          k.rot = sin(t * 2.15) * 0.035 * hz;
          if (k.ad[0] === 'z' && !st.evre) k.d.salla *= 0.92;
        }
        const on = otur.filter(k => k.y >= 760),
          ark = otur.filter(k => k.y < 760);
        ekip(t, dt, ark);
        isik(800, 770, 520 + 30 * n, 0.3 + 0.08 * n, ISIK, 150);
        // halka: beş can ateşin çevresinde döner
        const L = [
          [N.ben, 1.47],
          [N.r0, 2.72],
          [N.r1, 3.98],
          [N.r2, 5.24],
          [N.r3, 0.21],
        ].map(([k, a0], i) => {
          const a = a0 + st.aci;
          return { k, i, x: 800 + 300 * cos(a), y: 792 + 66 * sin(a), a };
        });
        L.push({ y: 792 });
        if (hz > 0 && !st.semah) {
          st.semah = 1;
          for (const q of L) q.k?.birak().oyna([[0, SEMA]]);
        }
        L.sort((p, q) => p.y - q.y);
        for (const q of L) {
          if (!q.k) {
            if (ate) alev(ate, t);
            continue;
          }
          const k = q.k,
            s_ = 0.9 + 0.1 * sin(q.a),
            w = hz ? cos(st.aci * 3.4 + q.i * 1.3) : 1;
          k.b0 ??= k.b;
          k.sx = hz * (w < 0 ? -1 : 1) * max(0.55, abs(w)) + (1 - hz);
          if (!hz) k.yon = q.x > 800 ? -1 : 1;
          yerde(k, t, dt, q.x, q.y, { f: t * 4.4 + q.i, g: hz * 0.7, b: k.b0 * s_ });
        }
        const I = N.kalkan;
        I.a = st.ev.kalkti ? ara(t, st.ev.kalkti, st.ev.kalkti + 0.8) * (1 - hz) : 0;
        if (I.a > 0) I.kare(c, t, dt);
        ekip(t, dt, on);
        if (Math.random() < dt * (7 + hz * 12)) kor(800, 730, 1.1);
        parca(t, dt);
      },
      taht(t, dt) {
        gunes(t, dt);
        for (const o of ob) varsayilan(o, t);
        arada('halk', t, 4, () => {
          const L = [...grup('k'), ...grup('m')];
          L[(Math.random() * L.length) | 0].j(['fisil', 'bak', 'goster', 'kalp'][(Math.random() * 4) | 0]);
        });
        if (st.ev.yol && t < st.ev.yol + 2.4) for (const k of [...grup('k'), ...grup('m')]) k.geri = 1;
        ekip(t, dt);
        parca(t, dt);
      },
      tahtbos(t, dt) {
        gunes(t, dt);
        const B = N.ben;
        B.b0 ??= B.b;
        B.b = B.b0 * (1 - ((812 - B.y) / 812) * 2.1);
        if (!st.ev.koy) {
          st.ev.koy = 1;
          B.j(
            [
              [0, { on: [284, 236, 0.8, 0], eg: 4, bas: 5, bak2: 0.6 }],
              [1.6, { on: [176, 236, -1, 1], bas: 9 }],
              [2.8],
            ],
            0.7,
          );
        }
        B.kesksiz = 1;
        for (const o of ob) {
          if (o.t === 'kes') {
            const u = ara(t, 0.9, 2.4);
            if (u > 0.9) {
              isik(o.x, o.y - 20, 150 + 14 * sin(t * 1.6), 0.5 * ara(t, 2.5, 4) * (1 + 0.2 * sin(t * 1.6)), NUR);
              if (Math.random() < dt * 5)
                P.push({
                  k: 'toz',
                  x: o.x + rg(-50, 50),
                  y: o.y - 26,
                  vx: rg(-5, 5),
                  vy: rg(-34, -14),
                  s: rg(1.4, 3.4),
                  o: 2.6,
                  t: 0,
                });
            }
            ciz(o, { dx: -(1 - u) * 150, dy: -sin(u * PI) * 40 - (1 - u) * 70, a: kis(u * 5), r: (1 - u) * -0.12 });
          } else varsayilan(o, t);
        }
        if (t > 3 && !st.ev.eg) {
          st.ev.eg = 1;
          [...grup('k'), ...grup('m')].forEach((k, i) => k.j('kalp', i * 0.15));
        }
        if (st.ev.cik && !st.ev.izle && t > st.ev.cik + 1.5) {
          st.ev.izle = 1;
          N.it.git(735, 110, 720);
          [...grup('k')].forEach((k, i) => k.j('selam', 0.6 + i * 0.2));
        }
        N.it.b = 0.5 * (1 - ((866 - N.it.y) / 866) * 1.6);
        ekip(t, dt);
        parca(t, dt);
      },
      oturus(t, dt) {
        const n = sin(t * 0.8),
          B = N.ben;
        isik(800, 420, 460, 0.13 + 0.04 * n);
        B.golgesiz = 1;
        B.kirp = 330;
        B.kesksiz = 1;
        B.kare(c, t, dt);
        for (const o of ob) varsayilan(o, t);
        if (st.ev.kat && !N.katip.hz && N.katip.x < 1100) arada('yaz', t, 3, () => N.katip.j('yaz'));
        N.it.kuy = st.ev.kop ? 0.1 : 0.5;
        ekip(
          t,
          dt,
          HEP.filter(k => k !== B),
        );
        parca(t, dt);
      },
      tepeler(t, dt) {
        st.yl || (st.yl = yst(120, 10, 1590, 8, 520));
        yildizlar(t, st.yl);
        const ky = (t - 5) % 11;
        if (t > 5 && ky < 1.1) {
          const u = ky / 1.1,
            x = 1380 - u * 620,
            y = 60 + u * 190,
            g = c.createLinearGradient(x, y, x + 150, y - 46);
          g.addColorStop(0, `rgba(255,250,220,${sin(u * PI)})`);
          g.addColorStop(1, 'rgba(255,250,220,0)');
          c.strokeStyle = g;
          c.lineWidth = 4;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + 150, y - 46);
          c.stroke();
        }
        const F = G('f');
        let i = 0;
        for (const o of ob) {
          if (o.t === 'du') {
            const f = +o.n - 1,
              x = [640, 790, 960, 1130, 1290, 1440, 1570][f],
              y = [592, 570, 580, 560, 580, 570, 592][f];
            for (let j = 0; j < 11; j++) {
              const u = (j / 11 + t * 0.05 + f * 0.13) % 1;
              isik(
                x + sin(u * 5 + t * 0.5 + f) * 14 * u + u * 30,
                y - u * (300 + f * 6),
                13 + u * 24,
                0.3 * sin(u * PI),
                DUMAN,
              );
            }
          } else if (o.t === 'f') {
            isik(o.x, o.y - 14, 64 + 6 * tit(t, o.p), 0.4 + 0.12 * tit(t, o.p));
            alev(o, t);
          } else if (o.t === 's') su(o, t, 5);
          else if (o.t === 'j' || (o.t === 'a' && o.x > 1000)) continue;
          else varsayilan(o, t);
        }
        // yol sola, karanlığa çıkar
        const YOL = [
            [600, 935],
            [520, 862],
            [420, 790],
            [300, 745],
            [200, 712],
            [120, 684],
            [52, 652],
          ],
          nerde = u => {
            const q = kis(u, 0, 0.999) * 6,
              i = Math.floor(q),
              f = q - i;
            return [YOL[i][0] + (YOL[i + 1][0] - YOL[i][0]) * f, YOL[i][1] + (YOL[i + 1][1] - YOL[i][1]) * f];
          },
          hiz = v.height > v.width ? 0.5 : sec.tip ? 1 : 0.8;
        const it = N.it,
          u = 0.12 + t * 0.034 * hiz,
          ky2 = it && nerde(u + 0.11);
        if (sec.tip !== undefined && !sec.tip) HEP.length = 0;
        if (HEP.length) {
          it.yon = N.ben.yon = -1;
          if (u + 0.11 < 1) yerde(it, t, dt, ky2[0], ky2[1], { f: t * 6, g: 0.9, b: 0.42 * (1 - (u + 0.11) * 0.42) });
          if (u < 1) {
            const [x, y] = nerde(u);
            N.ben.a = kis((1 - u) * 9);
            yerde(N.ben, t, dt, x, y, { f: t * 4.4, g: 0.9, b: 0.56 * (1 - u * 0.52) });
          }
        }
        for (const o of ob) if (o.t === 'a' && o.x > 1000) agac(o, t);
      },
    };
    // tahtın üstüne vuran güneş
    function gunes(t, dt) {
      const a = ara(t, 0.3, 3.6),
        d = sin(t * 0.5) * 0.08;
      isik(800, 470, 240, 0.32 * a, NUR);
      const u = ara(t, 1.2, 5);
      if (u > 0) {
        const L = [
          [
            [720, 430],
            [900, 430],
            [1330, 700],
            [1090, 790],
          ],
          [
            [760, 420],
            [840, 420],
            [1250, 640],
            [1150, 700],
          ],
        ];
        L.forEach((q, i) => {
          const g = c.createLinearGradient(800, 430, 1240, 700);
          g.addColorStop(0, `rgba(255,246,205,${(0.5 + d) * u})`);
          g.addColorStop(1, `rgba(255,240,180,${(0.1 + d * 0.4) * u})`);
          c.fillStyle = g;
          c.beginPath();
          q.forEach((p, j) => c[j ? 'lineTo' : 'moveTo'](p[0] + (j > 1 ? sin(t * 0.3 + i) * 14 : 0), p[1]));
          c.closePath();
          c.fill();
        });
        isik(1220, 560, 250, (0.34 + d) * u, NUR);
      }
      if (P.length < 60 && Math.random() < dt * 11 * u) {
        const q = Math.random();
        P.push({
          k: 'toz',
          x: 800 + q * 430 + rg(-50, 50),
          y: 450 + q * 230 + rg(-50, 60),
          vx: rg(-4, 6),
          vy: rg(-6, 6),
          s: rg(1.2, 3.2),
          o: rg(3, 6),
          t: 0,
        });
      }
    }
    st.t = 0;
    const k = {
      tuval: v,
      kare(dt) {
        st.t += dt;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, v.width, v.height);
        c.setTransform(S, 0, 0, S, ox, oy);
        c.globalAlpha = 1;
        (SAH[ad] || (t => ob.forEach(o => varsayilan(o, t))))(st.t, dt);
      },
    };
    el.ileri = (s, adim = 0.05) => {
      for (let i = 0; i < s / adim; i++) {
        KUKLA.zaman(adim);
        k.kare(adim);
      }
    };
    el.N = N;
    k.kare(0.001);
    // hareketler kapalıyken film akmaz: sahne kendi yerine oturmuş tek kare olarak durur, her sözle bir sonraki hâline geçer
    st.tazele = s => {
      for (let i = 0; i < s; i += 0.05) k.kare(0.05);
    };
    if (AZ) st.tazele(6);
    canli.push(k);
    kutu.classList.add('canliydi');
    if (!don) don = requestAnimationFrame(dongu);
  }
  // son kartındaki resim: aynı sahne küçük boyda, oyuncunun kendi dervişiyle
  const kart = (o, tip, tk) => {
    const e = o.querySelector('[data-film]');
    if (e) {
      dervis(tip, tk);
      tak(e, e.dataset.film, { tip });
    }
  };
  return { tak, kart, hazirla: ad => hazirla(ad).catch(() => {}), oyuncu: dervis };
})();
