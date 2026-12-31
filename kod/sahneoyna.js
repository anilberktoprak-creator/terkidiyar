// SAHNELER: her insan, ağaç, tente, bayrak, ateş ayrı bir parça; kendi huyunca kıpırdar
{
  const zem = document.getElementById('zem'),
    orta = document.getElementById('orta'),
    cv = document.createElement('canvas');
  cv.id = 'zemcan';
  cv.setAttribute('aria-hidden', 'true');
  zem.append(cv);
  const g = cv.getContext('2d'),
    TAU = Math.PI * 2,
    RS = {},
    IC = new Set([
      'kadi',
      'pazar',
      'magara',
      'ruya',
      'r_agac',
      'r_ates',
      'r_sehir',
      'r_av',
      'r_kopru',
      'r_kulhan',
      'zindan',
      'ocak',
      'matbah',
      'saray',
      'saray_oda',
    ]),
    KAPALI = new Set(['matbah', 'kadi', 'magara', 'r_kulhan', 'zindan', 'ocak', 'saray', 'saray_oda']),
    GOLGE = new Set(['zindan', 'magara', 'r_kulhan', 'r_ates']);
  let W = 0,
    H = 0,
    O = 1,
    ad = '',
    P = [],
    arka = null,
    parca = null,
    koyu = null,
    kiv = [],
    hazir = false,
    son = 0,
    gor = true,
    v = 'ogle',
    vk = 0;
  let K = 1; // parça resminin 1000 birimlik sahneye göre keskinliği
  const rs = (im, x, y, w, h, ...d) => g.drawImage(im, x * K, y * K, w * K, h * K, ...d);
  const kis = (x, a, b) => Math.max(a, Math.min(b, x)),
    yum = u => u * u * (3 - 2 * u);
  const boy = () => {
    const w = orta.clientWidth,
      h = orta.clientHeight;
    if (!w || !h) return;
    O = Math.min(EN() < 700 ? 1.5 : 1.75, devicePixelRatio || 1);
    W = w;
    H = h;
    cv.width = Math.round(w * O);
    cv.height = Math.round(h * O);
    son = 0;
  };
  new ResizeObserver(boy).observe(orta);
  new IntersectionObserver(e => (gor = e[e.length - 1].isIntersecting)).observe(orta);
  const res = u =>
    (RS[u] ??= new Promise((r, y) => {
      const i = new Image();
      i.onload = () => r(i);
      i.onerror = () => {
        delete RS[u];
        y();
      };
      i.src = u;
    }));
  // MEVSİM: aynı resim kışın kar tutar, baharda çiçek açar, güzün sararır. Resim yüklenince bir kez boyanır
  const IKLIMSIZ = new Set([...IC, 'kar']),
    MB = new Map();
  const benek = (x, y, o) => {
    const h = (a, b) => {
        const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
        return n - Math.floor(n);
      },
      X = x / o,
      Y = y / o,
      i = Math.floor(X),
      j = Math.floor(Y),
      u = X - i,
      w = Y - j,
      a = u * u * (3 - 2 * u),
      b = w * w * (3 - 2 * w);
    return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b;
  };
  // her resimde toprağın başladığı çizgi (beş nokta) ve boyanmayacak yapılar [x0,x1,y1]
  const YERI = {
      dag: [0.71, 0.69, 0.7, 0.71, 0.7],
      deniz: [0.8, 0.8, 0.8, 0.8, 0.8],
      dolap: [0.51, 0.53, 0.525, 0.505, 0.515],
      direk: [0.71, 0.69, 0.7, 0.71, 0.7],
      kubbe: [0.575, 0.55, 0.595, 0.6, 0.6],
      obruk: [0.485, 0.485, 0.485, 0.485, 0.485],
      tunel: [0.83, 0.82, 0.83, 0.85, 0.83],
      makam: [0.83, 0.82, 0.83, 0.85, 0.83],
      frig: [0.63, 0.635, 0.635, 0.63, 0.63],
      gecit: [0.795, 0.79, 0.8, 0.78, 0.79],
      harabe: [0.6, 0.585, 0.605, 0.605, 0.605],
      kale: [0.695, 0.71, 0.71, 0.7, 0.71],
      kaplica: [0.575, 0.55, 0.595, 0.6, 0.6],
      kasaba: [0.61, 0.61, 0.62, 0.62, 0.62],
      koy: [0.565, 0.56, 0.58, 0.6, 0.585],
      oba: [0.56, 0.55, 0.55, 0.56, 0.57],
      orman: [0.565, 0.545, 0.565, 0.58, 0.545],
      ova: [0.485, 0.485, 0.485, 0.485, 0.485],
      peri: [0.6, 0.61, 0.61, 0.61, 0.61],
      sedir: [0.6, 0.58, 0.605, 0.605, 0.585],
      su: [0.515, 0.505, 0.525, 0.53, 0.51],
      tasoyma: [0.625, 0.61, 0.62, 0.62, 0.62],
      tekke: [0.6, 0.59, 0.61, 0.605, 0.6],
      yol: [0.6, 0.58, 0.61, 0.625, 0.59],
      ziyaret: [0.625, 0.605, 0.62, 0.61, 0.6],
    },
    YAPILI = {
      makam: [0.75, 0.945, 0.95],
      direk: [0.475, 0.93, 0.82],
      tunel: [0.46, 1, 0.925],
      frig: [0.4, 0.9, 0.84],
      peri: [0.26, 1.01, 0.8],
      tasoyma: [0.46, 0.815, 0.84],
      tekke: [0.5, 0.96, 0.76],
      ziyaret: [0.555, 0.8, 0.785],
    };
  // Obadaki üç çadır [orta, yarı en, tepe, taban]: mevsim boyası bezlerine değmez
  const CADIR = [
    [0.4815, 0.108, 0.31, 0.694],
    [0.6805, 0.074, 0.358, 0.64],
    [0.9135, 0.085, 0.355, 0.67],
  ];
  // Boyama uzun iş: her birkaç satırda bir durabilir (yield), arada oyun akmaya devam eder
  function* boya(im, m, L, ad) {
    const Uf = YERI[ad] || [0.6, 0.6, 0.6, 0.6, 0.6],
      Yp = YAPILI[ad],
      ufuk = x => {
        const q = kis(x, 0, 0.9999) * 4,
          i = q | 0;
        return Uf[i] + (Uf[i + 1] - Uf[i]) * (q - i);
      },
      yapida = (x, y) =>
        ad === 'oba'
          ? CADIR.some(
              ([m, w, t, b]) => y > t && y < b && Math.abs(x - m) < 0.006 + w * Math.pow((y - t) / (b - t), 0.72),
            )
          : Yp && x > Yp[0] && x < Yp[1] && y < Yp[2],
      kozalak = ad === 'sedir';
    const c = document.createElement('canvas'),
      w = (c.width = im.width),
      h = (c.height = im.height),
      x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0);
    yield;
    const D = x.createImageData(w, h),
      d = D.data,
      o = w / 1000,
      SER = 64;
    for (let y = 0; y < h; y += SER) {
      d.set(x.getImageData(0, y, w, Math.min(SER, h - y)).data, y * w * 4);
      yield;
    }
    // gürültüyü seyrek ızgarada hesapla
    const gs = 6,
      gw = Math.ceil(w / gs) + 1,
      gh = Math.ceil(h / gs) + 1,
      G = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) {
      for (let i = 0; i < gw; i++)
        G[j * gw + i] = 0.65 * benek(i * gs, j * gs, 46 * o) + 0.35 * benek(i * gs, j * gs, 15 * o);
      if (j % 8 === 7) yield;
    }
    const UX = new Float32Array(w);
    for (let X = 0; X < w; X++) UX[X] = ufuk(X / w);
    const boyaR = function* (x0, y0, x1, y1, agac) {
      const H = y1 - y0,
        dar = kozalak || (x1 - x0) / H < 0.52,
        ton = agac ? ((x0 * 7 + y0 * 3) % 10) / 10 : 0;
      for (let y = Math.max(0, y0 | 0); y < Math.min(h, y1); y++) {
        if (y % 8 === 0) yield;
        for (let X = Math.max(0, x0 | 0); X < Math.min(w, x1); X++) {
          const i = (y * w + X) * 4;
          if (!d[i + 3]) continue;
          const r = d[i],
            g = d[i + 1],
            b = d[i + 2],
            mx = Math.max(r, g, b),
            mn = Math.min(r, g, b),
            C = mx - mn,
            lu = 0.3 * r + 0.59 * g + 0.11 * b,
            n = G[((y / gs) | 0) * gw + ((X / gs) | 0)],
            v = (y - y0) / H;
          let hu = 0;
          if (C)
            hu = mx === r ? (((g - b) / C + 6) % 6) * 60 : mx === g ? ((b - r) / C + 2) * 60 : ((r - g) / C + 4) * 60;
          const sa = mx ? C / mx : 0;
          let R = r,
            Q = g,
            B = b,
            k = 0;
          if (agac) {
            const yap = (hu > 52 && hu < 178 && sa > 0.13) || (hu > 30 && hu <= 52 && sa > 0.3 && v < 0.72);
            if (!yap) continue;
            if (m === 1) {
              k = kis((1.12 - v * 1.35 + (n - 0.5) * 1.5) * 1.35, 0.12, 0.94);
              const t = Math.min(1.12, lu / 118);
              R = 226 * t;
              Q = 234 * t;
              B = 248 * t;
            } else if (m === 3) {
              if (dar) continue;
              const q = ton + n * 0.55,
                t = lu / 128;
              k = 0.9;
              if (q < 0.55) {
                R = 236 * t;
                Q = 176 * t;
                B = 58 * t;
              } else if (q < 1.02) {
                R = 224 * t;
                Q = 128 * t;
                B = 48 * t;
              } else {
                R = 196 * t;
                Q = 78 * t;
                B = 46 * t;
              }
            } else {
              if (dar) continue;
              k = n > 0.57 ? kis((n - 0.57) * 9, 0, 0.82) : 0;
              const t = lu / 118;
              if (ton < 0.5) {
                R = 250 * t;
                Q = 186 * t;
                B = 206 * t;
              } else {
                R = 252 * t;
                Q = 238 * t;
                B = 236 * t;
              }
            }
          } else {
            const UFUK = UX[X],
              yp_ = yapida(X / w, v),
              yer = !yp_ && v > UFUK && hu > 28 && hu < 142 && sa > 0.1 && sa < 0.72;
            if (m === 1) {
              if (yer) {
                k = 0.93;
                const t = Math.min(1.09, 0.3 + lu / 235);
                R = 228 * t;
                Q = 236 * t;
                B = 250 * t;
              } else {
                k = v > UFUK + 0.1 ? 0.12 : 0.42;
                const t = lu * 1.04;
                R = t * 0.97;
                Q = t * 1.01;
                B = t * 1.1;
                if (v > 0.2 && v < UFUK + 0.05 && lu > 186 && sa < 0.2 && hu > 195) {
                  k = 0.72;
                  R = 244;
                  Q = 248;
                  B = 255;
                }
              }
            } else if (m === 3) {
              if (yer) {
                k = 0.62 + 0.25 * n;
                R = lu * 1.2;
                Q = lu * (1.0 + 0.05 * n);
                B = lu * 0.58;
              } else if (v < UFUK) {
                k = 0.16;
                R = lu * 1.12;
                Q = lu * 0.98;
                B = lu * 0.8;
              }
            } else if (yer) {
              k = 0.3;
              R = lu * 0.93;
              Q = lu * 1.14;
              B = lu * 0.62;
            }
          }
          if (k) {
            d[i] = r + (R - r) * k;
            d[i + 1] = g + (Q - g) * k;
            d[i + 2] = b + (B - b) * k;
          }
        }
      }
    };
    if (L) {
      const a = w / L.W;
      for (const p of L.p)
        if (p[0] === 'a') yield* boyaR(p[1] * a, p[2] * a, (p[1] + p[3]) * a, (p[2] + p[4]) * a, 1);
        else if (p[0] === 'b' && m === 1)
          for (let y = (p[2] * a) | 0; y < (p[2] + p[4]) * a; y++)
            for (let X = (p[1] * a) | 0; X < (p[1] + p[3]) * a; X++) {
              const i = (y * w + X) * 4;
              d[i] *= 0.93;
              d[i + 1] *= 0.96;
            }
    } else yield* boyaR(0, 0, w, h);
    // güz: yere düşmüş yapraklar; kış: yerde ışıltı; bahar: fazladan çiçek
    for (let y = 0; y < h; y += SER) {
      x.putImageData(D, 0, 0, 0, y, w, Math.min(SER, h - y));
      yield;
    }
    if (!L) {
      let s = 7;
      const rn = () => (s = (s * 16807) % 2147483647) / 2147483647;
      if (m !== 1)
        for (let i = 0; i < (m === 3 ? 230 : 170); i++) {
          const X = rn() * w,
            UFUK = ufuk(X / w),
            Y = h * (UFUK + 0.05 + (1 - UFUK - 0.05) * Math.pow(rn(), 0.8)),
            q = 0.5 + 0.8 * (Y / h - UFUK),
            e = x.getImageData(X | 0, Math.min(h - 1, Y | 0), 1, 1).data;
          if (yapida(X / w, Y / h) || e[2] > e[1] || e[0] + e[1] < 190) continue;
          x.save();
          x.translate(X, Y);
          x.rotate(rn() * 3);
          x.strokeStyle = '#4a2a1a';
          x.lineWidth = 0.9 * o;
          x.fillStyle = (
            m === 3 ? ['#d8782a', '#c9501f', '#e0a92e', '#a8341c'] : ['#ffc4dc', '#fff6ea', '#f08ab0', '#fff0a8']
          )[(rn() * 4) | 0];
          x.beginPath();
          if (m === 3) x.ellipse(0, 0, 6.4 * o * q, 2.9 * o * q, 0, 0, 7);
          else
            for (let j = 0; j < 5; j++) {
              const a = j * 1.257;
              x.moveTo(0, 0);
              x.arc(Math.cos(a) * 2.7 * o * q, Math.sin(a) * 2.7 * o * q, 2.3 * o * q, 0, 7);
            }
          x.fill();
          if (m === 3) x.stroke();
          else {
            x.fillStyle = '#e0a92e';
            x.beginPath();
            x.arc(0, 0, 1.5 * o * q, 0, 7);
            x.fill();
          }
          x.restore();
        }
    }
    return c;
  }
  // işi küçük dilimlere böler; oyuncu başka yere geçerse yarıda bırakır (null döner)
  async function dilimle(is, surer) {
    for (;;) {
      const t = performance.now();
      do {
        const a = is.next();
        if (a.done) return a.value;
      } while (performance.now() - t < 6);
      await new Promise(r => setTimeout(r));
      if (!surer()) return null;
    }
  }
  async function mevsimlik(y, m, a, b, surer) {
    const n = y + m;
    if (!MB.has(n)) {
      let c;
      try {
        const p = await dilimle(boya(a, m, null, y), surer),
          q = p && (await dilimle(boya(b, m, { W: 1500, p: window.SAHNECANLI[y] }, y), surer));
        if (!q) return null;
        c = [p, q];
      } catch (e) {
        c = [a, b];
      }
      if (MB.size > 3) MB.delete(MB.keys().next().value);
      MB.set(n, c);
    }
    return MB.get(n);
  }
  // kar, taç yaprağı, kuru yaprak
  let tane = [],
    mvs = 0;
  const TANE = {
    1: [70, ['#ffffff'], [16, 46], [-14, 10], [1.4, 3.4]],
    2: [20, ['#ffc4dc', '#fff', '#ffe3ee'], [12, 24], [10, 34], [2.4, 4.2]],
    3: [26, ['#c9501f', '#e09a2a', '#a8341c', '#d8782a'], [20, 44], [8, 40], [3.4, 6]],
  };
  const ar = (a, b) => a + Math.random() * (b - a);
  const taneKur = m => {
    const q = TANE[m];
    tane = q
      ? Array.from({ length: q[0] }, () => ({
          x: ar(0, 1000),
          y: ar(0, 460),
          vy: ar(...q[2]),
          vx: ar(...q[3]),
          b: ar(...q[4]),
          f: ar(0, 9),
          r: q[1][(Math.random() * q[1].length) | 0],
        }))
      : [];
  };
  function taneCiz(t, d) {
    for (const p of tane) {
      p.y += p.vy * d;
      p.x += (p.vx + 13 * Math.sin(t * 1.2 + p.f)) * d;
      if (p.y > 466) {
        p.y = -6;
        p.x = ar(-60, 1000);
      }
      if (p.x > 1010) p.x = -8;
      if (p.x < -70) p.x = 1005;
      g.fillStyle = p.r;
      g.globalAlpha = mvs === 1 ? 0.9 : 0.95;
      g.beginPath();
      if (mvs === 1) g.arc(p.x, p.y, p.b, 0, TAU);
      else
        g.ellipse(
          p.x,
          p.y,
          p.b,
          p.b * (0.25 + 0.4 * Math.abs(Math.sin(t * 2 + p.f))),
          Math.sin(t * 1.4 + p.f) * 1.3,
          0,
          TAU,
        );
      g.fill();
    }
    g.globalAlpha = 1;
  }
  let secNo = 0;
  function sec(y, m = 0) {
    orta.dataset.ic = KAPALI.has(y) ? 1 : '';
    if (IKLIMSIZ.has(y)) m = 0;
    if (y === ad && m === mvs) return;
    ad = y;
    mvs = m;
    taneKur(m);
    orta.classList.toggle('mvc', !!m && !AZ);
    hazir = false;
    cv.style.opacity = 0;
    const L = window.SAHNECANLI?.[y] || HAM[y];
    if (!L || AZ) return;
    Promise.all(
      HAM[y]
        ? [res(RESIM('sahne_' + y)), res(RESIM('sahne_' + y))]
        : [res(RESIM('canli_' + y)), res(RESIM('oynar_' + y))],
    )
      .then(async ([a, b]) => {
        const no = ++secNo,
          surer = () => no === secNo && ad === y && mvs === m;
        if (ad !== y || mvs !== m) return;
        if (m) {
          const c = await mevsimlik(y, m, a, b, surer);
          if (!c || !surer()) return;
          [a, b] = c;
        }
        arka = a;
        parca = b;
        kiv = [];
        koyu = null;
        if (GOLGE.has(y) && !HAM[y]) {
          koyu = document.createElement('canvas');
          koyu.width = b.width;
          koyu.height = b.height;
          const k = koyu.getContext('2d');
          k.drawImage(b, 0, 0);
          k.globalCompositeOperation = 'source-in';
          k.fillStyle = '#12060a';
          k.fillRect(0, 0, b.width, b.height);
        }
        K = b.width / 1000;
        P = L.map(([t, sx, sy, w, h, x, y], i) => ({
          t,
          sx: sx / K,
          sy: sy / K,
          w: w / K,
          h: h / K,
          x,
          y,
          f: (i * 2.399) % TAU,
          n: i,
        }));
        kenar = null;
        hazir = true;
        kare(performance.now(), 0.03);
        cv.style.opacity = 1;
      })
      .catch(() => {});
  }
  // yatay dilimler: tabana yakın olan durur, tepe oynar
  const yatay = (p, d, dx, dy, o = 1, im = parca) => {
    for (let y = 0; y < p.h; y += d) {
      const h = Math.min(d, p.h - y),
        u = 1 - (y + h / 2) / p.h;
      rs(im, p.sx, p.sy + y, p.w, h, p.x + dx(u, y), p.y + p.h - (p.h - y) * o + (dy ? dy(u) : 0), p.w, h * o + 0.7);
    }
  };
  const dikey = (p, d, dy, y0 = 0, y1 = p.h) => {
    for (let x = 0; x < p.w; x += d) {
      const w = Math.min(d, p.w - x);
      rs(parca, p.sx + x, p.sy + y0, w, y1 - y0, p.x + x, p.y + y0 + dy(x / p.w, x), w + 0.6, y1 - y0);
    }
  };
  const CIZ = {
    a(p, t, r) {
      const s = (0.55 + 0.45 * r) * Math.min(9, p.h * 0.045);
      yatay(
        p,
        p.h > 110 ? 5 : 4,
        u =>
          s *
          Math.pow(u, 1.7) *
          (Math.sin(t * 1.05 + p.f + p.x * 0.006) + 0.45 * Math.sin(t * 2.6 + p.f * 2) + 0.5 * r),
      );
    },
    k(p, t) {
      const nef = 1 + 0.013 * Math.sin(t * 1.9 + p.f),
        w = (t * 0.11 + p.f / TAU + p.n * 0.37) % 1,
        soz = w < 0.42 ? 1 : 0,
        eg = w > 0.6 && w < 0.78 ? Math.sin(((w - 0.6) / 0.18) * Math.PI) : 0,
        s = p.h / 110;
      yatay(
        p,
        3,
        (u, y) =>
          1.5 * s * u * Math.sin(t * 0.8 + p.f) +
          (u > 0.58 ? eg * (u - 0.58) * 13 * s * (p.n % 2 ? 1 : -1) : 0) +
          (soz && u > 0.36 && u < 0.66
            ? Math.sin(((u - 0.36) / 0.3) * Math.PI) *
              1.9 *
              s *
              Math.sin(t * 11 + p.f) *
              Math.max(0, Math.sin(t * 3.1 + p.f))
            : 0),
        null,
        nef,
      );
    },
    h(p, t) {
      const w = (t * 0.13 + p.f) % 1,
        e = w > 0.55 && w < 0.8 ? Math.sin(((w - 0.55) / 0.25) * Math.PI) : 0;
      yatay(
        p,
        3,
        u => (1.2 * Math.sin(t * 1.1 + p.f) + e * 5) * Math.pow(u, 1.6),
        null,
        1 + 0.012 * Math.sin(t * 2.1 + p.f) - 0.03 * e,
      );
    },
    // resmin kenarında kesilen bulut yalnız dışarı doğru kayar, kesik yanı görünmez
    b(p, t) {
      const q = Math.sin(t * 0.06 + p.f);
      rs(
        parca,
        p.sx,
        p.sy,
        p.w,
        p.h,
        p.x + 24 * (p.x + p.w > 997 ? 0.5 + 0.5 * q : p.x < 3 ? -0.5 + 0.5 * q : q),
        p.y + 2 * Math.sin(t * 0.3 + p.f),
        p.w,
        p.h,
      );
    },
    t(p, t, r) {
      const y = Math.round(p.h * 0.43);
      rs(parca, p.sx, p.sy + y - 1, p.w, p.h - y + 1, p.x, p.y + y - 1, p.w, p.h - y + 1);
      const s = 1 + 1.3 * r;
      dikey(
        p,
        4,
        (u, x) => s * (1.4 * Math.sin(x * 0.075 + t * 2.5 + p.f) + 0.8 * Math.sin(x * 0.16 + t * 3.7)),
        0,
        y + 1,
      );
    },
    c(p, t, r) {
      yatay(p, 4, u => (0.8 + r) * Math.sin(u * 5 + t * 1.8 + p.f) * Math.sin(u * Math.PI));
    },
    y(p, t, r) {
      dikey(p, 2, u => (1 + 4.6 * u * (0.6 + 0.6 * r)) * Math.sin(u * 6.5 - t * 5.4 + p.f) * Math.min(1, u * 3));
    },
    n(p, t) {
      const x = p.x + p.w / 2,
        y = p.y + p.h / 2;
      if (v === 'gece') {
        g.fillStyle = '#f6ecca';
        g.strokeStyle = '#2a1a18';
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(x, y, p.w * 0.27, 0, TAU);
        g.fill();
        g.stroke();
        return;
      }
      const o = 1 + 0.025 * Math.sin(t * 1.3);
      g.save();
      g.translate(x, y);
      g.rotate(0.05 * Math.sin(t * 0.5));
      g.scale(o, o);
      rs(parca, p.sx, p.sy, p.w, p.h, -p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    },
    g(p, t) {
      g.save();
      g.translate(p.x + p.w / 2, p.y + p.h);
      g.rotate(0.035 * Math.sin(t * 1.1 + p.f));
      rs(
        parca,
        p.sx,
        p.sy,
        p.w,
        p.h,
        -p.w / 2 + 4 * Math.sin(t * 0.35 + p.f),
        -p.h + 2.6 * Math.sin(t * 1.5 + p.f),
        p.w,
        p.h,
      );
      g.restore();
    },
    s(p, t) {
      for (let y = 0; y < p.h; y += 7) {
        const h = Math.min(7, p.h - y);
        g.globalAlpha = 0.72 + 0.28 * Math.sin(t * 1.4 + y * 0.21);
        rs(parca, p.sx, p.sy + y, p.w, h, p.x + 7 * Math.sin(t * 0.8 + y * 0.13), p.y + y, p.w, h);
      }
      g.globalAlpha = 1;
    },
    // su çarkı: Asi gibi ters döner
    D(p, t, r) {
      g.save();
      g.translate(p.x + p.w / 2, p.y + p.h / 2);
      g.rotate(-t * (0.32 + 0.12 * r));
      rs(parca, p.sx, p.sy, p.w, p.h, -p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    },
    // kıpırdamayan parça: ateşin önündeki kazan
    q(p) {
      rs(parca, p.sx, p.sy, p.w, p.h, p.x, p.y, p.w, p.h);
    },
    // semazen: olduğu yerde döner, kâğıt gibi daralıp öbür yüzüne geçer
    z(p, t, r) {
      const c = Math.cos(-t * (1.5 + 0.35 * r) + p.f),
        en = Math.sign(c || 1) * (0.5 + 0.5 * Math.abs(c));
      g.save();
      g.translate(p.x + p.w / 2, p.y + p.h);
      g.scale(en, 1 + 0.012 * Math.sin(t * 3 + p.f));
      rs(parca, p.sx, p.sy, p.w, p.h, -p.w / 2, -p.h, p.w, p.h);
      g.restore();
    },
    w(p, t) {
      g.save();
      g.translate(p.x + p.w / 2, p.y + p.h * 0.16);
      g.rotate(0.045 * Math.sin(t * 1.3) + 0.02 * Math.sin(t * 3.1));
      rs(parca, p.sx, p.sy, p.w, p.h * 0.42, -p.w / 2, -p.h * 0.16, p.w, p.h * 0.42);
      g.restore();
      rs(
        parca,
        p.sx + p.w * 0.42,
        p.sy + p.h * 0.3,
        p.w * 0.16,
        p.h * 0.7,
        p.x + p.w * 0.42,
        p.y + p.h * 0.3,
        p.w * 0.16,
        p.h * 0.7,
      );
    },
    d(p, t) {
      for (let y = 0; y < p.h; y += 3) {
        const u = 1 - y / p.h;
        g.globalAlpha = kis(1.15 - u, 0.1, 1) * (0.7 + 0.3 * Math.sin(t * 1.7 + p.f));
        rs(
          parca,
          p.sx,
          p.sy + y,
          p.w,
          3,
          p.x + (2 + 9 * u) * Math.sin(u * 6 - t * 2.1 + p.f),
          p.y + y - 6 * u,
          p.w,
          3.6,
        );
      }
      g.globalAlpha = 1;
    },
    f(p, t) {
      const o = 1 + 0.09 * Math.sin(t * 9.3 + p.f) + 0.05 * Math.sin(t * 15.1);
      yatay(
        p,
        3,
        u => p.w * 0.13 * Math.pow(u, 1.4) * (Math.sin(t * 7.2 + u * 4 + p.f) + 0.5 * Math.sin(t * 12.7 + u * 7)),
        null,
        o,
      );
    },
  };
  // ——— SAHNEYE EKLENEN HAREKET ——— parçası kesilmemiş resimlerde yıldız, pencere, su, başak, buhar ve kuş çizilerek oynar
  // HAM: canlı resmi olmayan sahneler. F: çizilen ocak ateşi [tür, kaynak x y en boy, yeri x y]
  const HAM = { zindan: [], saray: [], saray_oda: [], ocak: [['F', 0, 0, 165, 124, 658, 247]] };
  const isima = (x, y, R, r1, r2, o) => {
    const q = g.createRadialGradient(x, y, 0, x, y, R);
    q.addColorStop(0, r1);
    q.addColorStop(1, r2);
    g.globalAlpha = o;
    g.fillStyle = q;
    g.fillRect(x - R, y - R, 2 * R, 2 * R);
  };
  const isikla = f => {
    g.globalCompositeOperation = 'lighter';
    f();
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
  };
  const pirilti = (x, y, b, o) => {
    g.globalAlpha = o;
    g.beginPath();
    g.moveTo(x, y - b);
    g.quadraticCurveTo(x, y, x + b, y);
    g.quadraticCurveTo(x, y, x, y + b);
    g.quadraticCurveTo(x, y, x - b, y);
    g.quadraticCurveTo(x, y, x, y - b);
    g.fill();
  };
  const yildizlar = (t, n, yk, bos = [2e3, 2e3]) => {
    g.fillStyle = '#ffe9b0';
    for (let i = 0; i < n; i++) {
      const x = (i * 271.3 + 37) % 1000,
        y = (i * i * 17.7 + i * 41) % yk;
      if (x > bos[0] && x < bos[1]) continue;
      const a = Math.sin(t * (1 + (i % 4) * 0.35) + i * 1.9);
      if (a > 0) pirilti(x, y, 2.5 + 3.5 * a, a * 0.9);
    }
    const w = t % 11;
    if (w < 0.9) {
      const u = w / 0.9,
        k = Math.floor(t / 11) % 4,
        x = [120, 330, 60, 250][k] + 190 * u,
        y = 30 + k * 14 + 64 * u;
      g.lineCap = 'round';
      g.lineWidth = 2.2;
      for (let i = 0; i < 9; i++) {
        g.globalAlpha = (1 - i / 9) * Math.sin(u * Math.PI);
        g.strokeStyle = '#fff3cf';
        g.beginPath();
        g.moveTo(x - i * 7, y - i * 2.4);
        g.lineTo(x - i * 7 - 7, y - i * 2.4 - 2.4);
        g.stroke();
      }
    }
    g.globalAlpha = 1;
  };
  const kuslar = (t, y0, b = 1, sn = 46) => {
    if (v === 'gece') return;
    const w = t % sn;
    if (w > sn * 0.62) return;
    const u = w / (sn * 0.62),
      ters = Math.floor(t / sn) % 2;
    g.strokeStyle = '#2a1a18';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let i = 0; i < 5; i++) {
      let x = -80 + 1180 * u - (i ? Math.ceil(i / 2) * 30 * b : 0);
      const y =
          y0 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 11 * b + 9 * Math.sin(t * 0.7 + i) - 26 * Math.sin(u * Math.PI),
        k = Math.sin(t * (5.6 + i * 0.3) + i) * (Math.sin(t * 0.6 + i) > -0.3 ? 1 : 0.15);
      if (ters) x = 1000 - x;
      g.lineWidth = 2 * b;
      g.beginPath();
      g.moveTo(x - 11 * b, y - 6 * b * k);
      g.quadraticCurveTo(x - 5 * b, y - 4 * b * k - 2 * b, x, y);
      g.quadraticCurveTo(x + 5 * b, y - 4 * b * k - 2 * b, x + 11 * b, y - 6 * b * k);
      g.stroke();
    }
  };
  const buhar = (t, x, y, n, b, o) => {
    for (let i = 0; i < n; i++) {
      const u = (t * 0.23 + i / n) % 1;
      isima(
        x + ((i % 3) - 1) * 13 * b + 12 * b * Math.sin(u * 5 + i * 2 + t * 0.5) * u,
        y - 74 * b * u,
        (8 + 17 * u) * b,
        '#fff6e4',
        '#fff6e400',
        o * Math.sin(u * Math.PI),
      );
    }
    g.globalAlpha = 1;
  };
  const parilti = (t, y0, y1, n) => {
    g.strokeStyle = '#f4fdff';
    g.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const u = (t * (0.028 + (i % 3) * 0.009) + i * 0.217) % 1,
        x = -60 + 1120 * u,
        y = y0 + (y1 - y0) * ((i * 0.381) % 1),
        a = Math.sin(t * 1.5 + i * 2.1);
      if (a <= 0) continue;
      const z = 9 + 13 * (i % 3);
      g.globalAlpha = 0.5 * a;
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(x - z, y);
      g.quadraticCurveTo(x - z / 2, y - 3, x, y);
      g.quadraticCurveTo(x + z / 2, y + 3, x + z, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  // balık sudan sıçrar, düştüğü yerde halka açılır
  const balik = (t, L, sn = 7) => {
    const k = Math.floor(t / sn) % L.length,
      w = t % sn,
      [x0, y0, yn] = L[k];
    if (w < 1.05) {
      const u = w / 1.05,
        x = x0 + yn * 88 * u,
        y = y0 - 66 * 4 * u * (1 - u) * 0.9;
      g.save();
      g.beginPath();
      g.rect(0, 0, 1000, y0 + 3);
      g.clip();
      g.translate(x, y);
      g.scale(yn, 1);
      g.rotate(Math.atan((-66 * 3.6 * (1 - 2 * u)) / 88));
      g.fillStyle = '#e0a32e';
      g.strokeStyle = '#2a1a18';
      g.lineWidth = 2;
      g.lineJoin = 'round';
      const kv = 3 * Math.sin(t * 24);
      g.beginPath();
      g.moveTo(-14, 0);
      g.lineTo(-25, -8 + kv);
      g.lineTo(-23, 8 + kv);
      g.closePath();
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(-16, 0);
      g.quadraticCurveTo(2, -14, 20, 0);
      g.quadraticCurveTo(2, 13, -16, 0);
      g.fill();
      g.stroke();
      g.fillStyle = '#2a1a18';
      g.beginPath();
      g.arc(11, -1.5, 1.7, 0, TAU);
      g.fill();
      g.restore();
    }
    for (const [x, b] of [
      [x0, 0],
      [x0 + yn * 88, 1.0],
    ]) {
      const u = (w - b) / 1.7;
      if (u < 0 || u > 1) continue;
      g.strokeStyle = '#f4fdff';
      g.lineWidth = 2;
      for (const h of [1, 0.55]) {
        g.globalAlpha = (1 - u) * 0.85;
        g.beginPath();
        g.ellipse(x, y0, (6 + 34 * u) * h, (2 + 8 * u) * h, 0, 0, TAU);
        g.stroke();
      }
      if (u < 0.3) {
        g.fillStyle = '#f4fdff';
        for (let i = 0; i < 6; i++) {
          const q = u / 0.3;
          g.globalAlpha = 1 - q;
          g.beginPath();
          g.arc(x + (i - 2.5) * 7 * q, y0 - 24 * q * (1 - q) * 2.6 - (i % 2) * 7 * q, 2, 0, TAU);
          g.fill();
        }
      }
    }
    g.globalAlpha = 1;
  };
  const SEHIR = [
    [559, 67, 247, 11],
    [567, 77, 230, 66],
    [503, 141, 357, 11],
    [511, 150, 341, 73],
    [452, 217, 460, 11],
    [462, 226, 438, 73],
  ];
  // Resmin bir parçasını kendi içinde esnetir: kenarlar yerinde durur, cx dikeyi f(0..1) kadar yana kayar. Arkada boşluk açılmaz
  const esnet = (x, y, w, h, cx, d, f) => {
    const a = arka.width / 1000,
      b = arka.height / 460;
    for (let q = 0; q < h; q += d) {
      const n = Math.min(d, h - q),
        k = cx + f((q + n / 2) / h),
        Y = (y + q) * b;
      g.drawImage(arka, x * a, Y, (cx - x) * a, n * b, x, y + q, k - x + 0.4, n + 0.5);
      g.drawImage(arka, cx * a, Y, (x + w - cx) * a, n * b, k, y + q, x + w - k, n + 0.5);
    }
  };
  // Saray odasının penceresinin içi ve biat kapısının boyalı camları
  const ODAPEN = new Path2D('M696 252V130Q700 54 786 54T878 128V252z'),
    CAM = [
      new Path2D('M61 289V126Q80 96 112 94 146 98 164 128V289z'),
      new Path2D('M242 289V126Q260 96 293 94 326 98 346 128V289z'),
      new Path2D('M872 289V104Q880 96 888 94 922 98 939 126V289z'),
    ];
  let damlaV = 0;
  const ALT = {
    ova(t, r) {
      // başaklar kökünden sallanır, rüzgâr tarladan dalga dalga geçer
      for (let y = 212; y < 460; y += 4) {
        const u = 1 - (y - 212) / 248,
          h = Math.min(4, 460 - y),
          a = arka.width / 1000,
          b = arka.height / 460;
        g.drawImage(
          arka,
          0,
          y * b,
          arka.width,
          h * b,
          u * (1.6 + 4 * r) * (Math.sin(t * 1.25 + y * 0.012) + 0.4 * Math.sin(t * 2.7 + y * 0.03)),
          y,
          1000,
          h + 0.6,
        );
      }
      isikla(() => {
        for (let i = 0; i < 2; i++) {
          const x = -260 + 1500 * ((t * 0.085 + i * 0.5) % 1),
            q = g.createLinearGradient(x - 130, 0, x + 130, 60);
          q.addColorStop(0, '#ffe28a00');
          q.addColorStop(0.5, '#ffe28a');
          q.addColorStop(1, '#ffe28a00');
          g.globalAlpha = 0.13 + 0.12 * r;
          g.fillStyle = q;
          g.fillRect(x - 150, 222, 330, 238);
        }
      });
    },
  };
  const UST = {
    // Biat kapısı: camlarda ağaç gölgesi, halıda gezen ışık, tahtın sorgucu ve taşları
    saray(t, r) {
      CAM.forEach((c, i) => {
        g.save();
        g.clip(c);
        // yukarıdan sarkan iki dal, yaprakları rüzgârla oynar
        g.fillStyle = g.strokeStyle = '#6b4a2a';
        g.lineCap = 'round';
        g.globalAlpha = 0.24;
        const X = [58, 238, 948][i],
          yn = i > 1 ? -1 : 1;
        for (const [y0, L, e] of [
          [104, 92, 0.42],
          [150, 64, 0.62],
        ]) {
          const s = 0.05 * Math.sin(t * 0.9 + i + y0) + 0.05 * r * Math.sin(t * 2.1 + y0);
          g.save();
          g.translate(X, y0);
          g.scale(yn, 1);
          g.rotate(e + s);
          g.beginPath();
          g.lineWidth = 2.4;
          g.moveTo(0, 0);
          g.lineTo(L, 0);
          g.stroke();
          g.beginPath();
          for (let k = 0; k < 7; k++) {
            const x = L * (0.2 + k * 0.13),
              a = (k % 2 ? 1 : -1) * (0.85 + 0.16 * Math.sin(t * 2.6 + k * 1.9 + i));
            g.moveTo(x, 0);
            g.ellipse(x + 10 * Math.cos(a), 10 * Math.sin(a), 10, 4, a, 0, TAU);
          }
          g.fill();
          g.restore();
        }
        g.restore();
      });
      // arada bir güvercinin gölgesi camdan cama geçer
      const w = (t % 17) / 2.6;
      if (w < 1) {
        const x = 30 + 350 * w,
          k = Math.sin(t * 17);
        g.save();
        const iki = new Path2D(CAM[0]);
        iki.addPath(CAM[1]);
        g.clip(iki);
        g.globalAlpha = 0.34;
        g.fillStyle = '#4a3020';
        g.beginPath();
        g.ellipse(x, 176 - 34 * w, 13, 5, -0.12, 0, TAU);
        const y = 176 - 34 * w;
        g.ellipse(x + 13, y - 4, 4.5, 4, 0, 0, TAU);
        g.moveTo(x - 10, y);
        g.lineTo(x - 25, y + 7);
        g.lineTo(x - 23, y - 1);
        for (const [q, b] of [
          [-7, 1],
          [3, 0.8],
        ]) {
          g.moveTo(x - 7, y);
          g.quadraticCurveTo(x + q - 9, y - 14 * k * b, x + q - 12, y - 30 * k * b);
          g.quadraticCurveTo(x + q + 8, y - 18 * k * b, x + 8, y);
        }
        g.fill();
        g.restore();
      }
      esnet(758, 20, 34, 37, 775, 2, u => (1.4 + 2 * r) * Math.pow(1 - u, 1.3) * Math.sin(t * 2.3));
      isikla(() => {
        [
          [112, 0],
          [293, 1],
          [906, 2],
        ].forEach(([x, i]) => {
          const n = 0.1 + 0.05 * Math.sin(t * 0.5 + i * 1.8),
            k = i > 1 ? -1 : 1,
            q = g.createLinearGradient(0, 292, 0, 455);
          q.addColorStop(0, '#ffe2a0');
          q.addColorStop(1, '#ffe2a000');
          g.fillStyle = q;
          g.globalAlpha = n;
          g.beginPath();
          g.moveTo(x - 46, 298);
          g.lineTo(x + 46, 298);
          g.lineTo(x + k * 90 + 62, 455);
          g.lineTo(x + k * 90 - 70, 455);
          g.fill();
        });
        g.fillStyle = '#fff0c4';
        for (let i = 0; i < 20; i++) {
          const u = (t * 0.018 * (1 + (i % 3) * 0.4) + i * 0.173) % 1;
          g.globalAlpha = 0.5 * Math.sin(u * Math.PI) * (0.5 + 0.5 * Math.sin(t * 1.2 + i * 2));
          g.beginPath();
          g.arc(80 + ((i * 97) % 330) + 40 * u + 9 * Math.sin(t * 0.4 + i), 430 - 230 * u, 1.2 + (i % 3) * 0.5, 0, TAU);
          g.fill();
        }
      });
      g.fillStyle = '#fff6d8';
      for (const [x, y, f] of [
        [691, 163, 0],
        [859, 163, 2.1],
        [775, 38, 4],
        [720, 205, 1.2],
        [828, 236, 3.3],
      ])
        pirilti(x, y, 6, Math.max(0, Math.sin(t * 1.1 + f)) ** 3);
      g.globalAlpha = 1;
    },
    // Oda: mangal közü, pencerede tül ve bahçe, hokkadaki kalem, kendi dönen yaprak, aynadan geçen ışık
    saray_oda(t, r) {
      g.save();
      g.clip(ODAPEN);
      const es = (1.2 + 2.6 * r) * Math.sin(t * 1.1);
      esnet(697, 124, 24, 80, 712, 3, u => es * Math.pow(1 - u, 1.5));
      esnet(841, 114, 30, 86, 855, 3, u => 0.8 * es * Math.pow(1 - u, 1.5));
      for (const [x, w, c, f] of [
        [696, 44, 716, 0],
        [740, 56, 770, 1.4],
        [796, 42, 817, 2.6],
        [838, 38, 857, 4],
      ])
        esnet(x, 208, w, 40, c, 3, u => (1 + 1.8 * r) * Math.sin(u * Math.PI) * Math.sin(t * 1.6 + f));
      // kuşlar yolun üstünden geçer
      const w = (t % 21) / 7;
      if (w < 1) {
        g.strokeStyle = '#3a2420';
        g.lineWidth = 1.6;
        g.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          const x = 680 + 215 * w - i * 13,
            y = 96 + (i % 2) * 8 - 16 * w + 3 * Math.sin(t + i),
            k = Math.sin(t * 7 + i);
          g.beginPath();
          g.moveTo(x - 6, y - 3.4 * k);
          g.quadraticCurveTo(x - 2, y - 2 * k - 1, x, y);
          g.quadraticCurveTo(x + 2, y - 2 * k - 1, x + 6, y - 3.4 * k);
          g.stroke();
        }
      }
      // tül: rüzgâr geldikçe içeri kabarır
      const kab = 9 + 20 * r + 5 * Math.sin(t * 1.3),
        ucu = 736 + kab + 4 * Math.sin(t * 1.9);
      g.fillStyle = '#fff8ea';
      g.strokeStyle = '#8a6a52';
      g.lineWidth = 1.5;
      g.globalAlpha = 0.62;
      g.beginPath();
      g.moveTo(690, 50);
      g.lineTo(768, 50);
      g.bezierCurveTo(742, 110, 722 + kab, 170, ucu, 246);
      g.quadraticCurveTo(712 + kab / 2, 254, 690, 247);
      g.fill();
      g.stroke();
      g.globalAlpha = 0.35;
      for (const u of [0.3, 0.6]) {
        g.beginPath();
        g.moveTo(694 + 60 * u, 60);
        g.bezierCurveTo(694 + 40 * u, 120, 694 + (28 + kab) * u, 180, 692 + (ucu - 692) * u, 249);
        g.stroke();
      }
      g.restore();
      g.globalAlpha = 1;
      // hokkadaki kalem
      esnet(882, 279, 32, 49, 900, 2, u => (0.8 + 2.4 * r) * Math.pow(1 - u, 1.4) * Math.sin(t * 2.7));
      // defterin yaprağı arada bir kendi kendine döner
      const z = (t % 13) / 1.7;
      if (z < 1) {
        const a = Math.PI * z * z * (3 - 2 * z),
          x = 789 + 68 * Math.cos(a),
          y = -30 * Math.sin(a);
        g.fillStyle = '#fdf6e8';
        g.strokeStyle = '#241523';
        g.lineWidth = 2;
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(789, 348);
        g.quadraticCurveTo((789 + x) / 2, 338 + y * 1.1, x, 345 + y);
        g.lineTo(x + 5 * Math.cos(a), 379 + y);
        g.quadraticCurveTo((789 + x) / 2, 370 + y * 1.1, 789, 382);
        g.closePath();
        g.fill();
        g.stroke();
      }
      isikla(() => {
        const n = 0.62 + 0.2 * Math.sin(t * 1.7) + 0.1 * Math.sin(t * 5.3);
        isima(502, 380, 74, '#ff8a3a', '#ff4a1a00', 0.5 * n);
        for (const [x, y, f] of [
          [481, 380, 0],
          [492, 379, 1.3],
          [510, 382, 2.9],
          [523, 379, 4.4],
        ])
          isima(x, y, 9, '#ffd76a', '#ff7a1a00', 0.35 + 0.55 * Math.max(0, Math.sin(t * 2.1 + f)));
        g.fillStyle = '#ffc45a';
        for (let i = 0; i < 6; i++) {
          const u = (t * 0.21 + i * 0.37) % 1;
          g.globalAlpha = Math.sin(u * Math.PI) * 0.9;
          g.beginPath();
          g.arc(484 + ((i * 13) % 38) + 9 * Math.sin(t * 1.4 + i * 2) * u, 376 - 82 * u, 1.7 * (1 - u * 0.5), 0, TAU);
          g.fill();
        }
        isima(742, 112, 46, '#fff0c0', '#ffd08a00', 0.22 + 0.08 * Math.sin(t * 0.7));
        // aynanın camından geçen ışık
        const a = (t % 9) / 1.8;
        if (a < 1) {
          g.save();
          g.beginPath();
          g.ellipse(248, 164, 43, 63, 0, 0, TAU);
          g.clip();
          g.fillStyle = '#fff';
          g.globalAlpha = 0.4 * Math.sin(a * Math.PI);
          g.beginPath();
          const x = 160 + 170 * a;
          g.moveTo(x, 90);
          g.lineTo(x + 24, 90);
          g.lineTo(x - 22, 240);
          g.lineTo(x - 46, 240);
          g.fill();
          g.restore();
        }
      });
      buhar(t, 502, 368, 4, 0.7, 0.16);
    },
    zindan(t) {
      g.fillStyle = '#fffbe0';
      pirilti(604, 97, 12 + 3 * Math.sin(t * 1.7), 0.35 + 0.5 * Math.abs(Math.sin(t * 1.1)));
      isikla(() => {
        const q = g.createLinearGradient(0, 205, 0, 440);
        q.addColorStop(0, '#9fb2ff');
        q.addColorStop(1, '#9fb2ff00');
        g.globalAlpha = 0.1 + 0.06 * Math.sin(t * 0.55);
        g.fillStyle = q;
        g.beginPath();
        g.moveTo(566, 205);
        g.lineTo(690, 205);
        g.lineTo(860, 440);
        g.lineTo(520, 440);
        g.fill();
        for (let i = 0; i < 22; i++) {
          const u = (t * 0.02 * (1 + (i % 3) * 0.5) + i * 0.137) % 1,
            y = 215 + 215 * u,
            x = 590 + (y - 205) * 0.28 + (((i * 61) % 150) - 75) * (0.5 + u * 0.9) + 12 * Math.sin(t * 0.5 + i);
          g.globalAlpha = 0.55 * Math.sin(u * Math.PI) * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 2));
          g.fillStyle = '#e6ecff';
          g.beginPath();
          g.arc(x, y, 1.3 + (i % 3) * 0.5, 0, TAU);
          g.fill();
        }
        const n = 0.7 + 0.16 * Math.sin(t * 8.7) + 0.1 * Math.sin(t * 14.3);
        isima(886, 163, 78, '#ffb04a', '#ff7a1a00', 0.6 * n);
      });
      // damla
      const w = t % 4.6,
        x = 352;
      // damla suya değdiği an sesi de duyulur
      if (w >= 1.65 && w < 2 && damlaV !== Math.floor(t / 4.6)) {
        damlaV = Math.floor(t / 4.6);
        window.SES?.efekt('damla');
      }
      g.fillStyle = '#bcd0ff';
      if (w < 0.9) {
        g.globalAlpha = 0.9;
        g.beginPath();
        g.ellipse(x, 4, 2.2, 2 + 4 * w, 0, 0, TAU);
        g.fill();
      } else if (w < 1.65) {
        const q = (w - 0.9) / 0.75;
        g.globalAlpha = 0.9;
        g.beginPath();
        g.ellipse(x, 6 + 396 * q * q, 2, 5, 0, 0, TAU);
        g.fill();
      } else if (w < 2.7) {
        const u = (w - 1.65) / 1.05;
        g.strokeStyle = '#bcd0ff';
        g.lineWidth = 1.6;
        g.globalAlpha = 1 - u;
        g.beginPath();
        g.ellipse(x, 404, 4 + 22 * u, 1.5 + 5 * u, 0, 0, TAU);
        g.stroke();
      }
      g.globalAlpha = 1;
    },
    ocak(t) {
      g.fillStyle = '#fff3cf';
      for (const [x, y, f] of [
        [107, 139, 0],
        [94, 178, 2],
        [146, 206, 4],
      ])
        pirilti(x, y, 5, Math.max(0, Math.sin(t * 1.3 + f)));
      buhar(t, 722, 222, 7, 1, 0.3);
    },
    ruya(t) {
      yildizlar(t, 46, 215); // yolun taşları sırayla parlar
      isikla(() => {
        const w = (t * 0.3) % 1.5;
        for (let i = 0; i < 10; i++) {
          const u = i / 9,
            a = Math.max(0, 1 - Math.abs(w - u) * 4.5),
            x = 443 + 254 * u,
            y = 459 - 196 * Math.pow(u, 1.12);
          if (a > 0) isima(x, y, 30, '#ffcf8a', '#ffb05a00', 0.75 * a);
        }
      });
    },
    r_sehir(t) {
      yildizlar(t, 60, 250, [455, 925]); // bulutlar şehrin ardından geçer
      g.save();
      g.beginPath();
      g.ellipse(683, 76, 63, 39, 0, Math.PI, TAU);
      for (const q of SEHIR) g.rect(...q);
      g.clip();
      g.drawImage(arka, 0, 0, 1000, 460);
      g.restore();
      isikla(() => {
        [
          [505, 277],
          [594, 277],
          [683, 277],
          [770, 277],
          [858, 277],
          [556, 200],
          [638, 200],
          [724, 200],
          [811, 200],
          [605, 127],
          [683, 127],
          [760, 127],
        ].forEach(([x, y], i) => {
          const n = 0.5 + 0.5 * Math.sin(t * (0.5 + (i % 4) * 0.17) + i * 2.3);
          isima(x, y, 40, '#ffcf6a', '#ff9a3a00', 0.16 + 0.4 * n + 0.05 * Math.sin(t * 7 + i));
        });
      });
    },
    su(t) {
      parilti(t, 288, 372, 16);
      balik(t, [
        [250, 318, 1],
        [930, 350, -1],
        [430, 372, 1],
        [180, 352, 1],
      ]);
    },
    deniz(t) {
      parilti(t, 238, 362, 20);
      balik(
        t,
        [
          [330, 330, 1],
          [960, 350, -1],
        ],
        11,
      );
    },
    kale(t) {
      kuslar(t, 92, 1);
    },
    harabe(t) {
      kuslar(t, 70, 1.1, 38);
    },
    gecit(t) {
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.017 + i * 0.2) % 1;
        isima(
          330 + 420 * u,
          312 + 24 * Math.sin(i * 2.2 + t * 0.2),
          95,
          '#eef2ff',
          '#eef2ff00',
          0.3 * Math.sin(u * Math.PI),
        );
      }
      g.globalAlpha = 1;
    },
  };
  CIZ.F = (p, t) => {
    const x = p.x + p.w / 2,
      y = p.y + p.h - 40;
    g.save();
    g.beginPath();
    g.rect(p.x, 268, p.w, y - 268 + 6);
    g.clip();
    g.lineJoin = 'round';
    g.fillStyle = '#4a2412';
    g.beginPath();
    g.ellipse(x, y - 8, 58, 31, 0, 0, TAU);
    g.fill();
    [
      [0, 56, '#d8481f'],
      [1, 42, '#f59a2e'],
      [2, 27, '#ffe28a'],
    ].forEach(([k, b, c]) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x - b, y);
      for (let i = 0; i < 5; i++) {
        const u = i / 4,
          ux = x - b + 2 * b * u,
          h = b * 1.05 * (1 - 0.55 * Math.abs(u - 0.5) * 2) * (0.82 + 0.22 * Math.sin(t * (8 + i) + i * 2 + k)),
          s = 5 * Math.sin(t * 6.3 + i + k),
          gn = b * 0.27;
        g.quadraticCurveTo(ux - gn, y - h * 0.5, ux + s, y - h);
        g.quadraticCurveTo(ux + gn, y - h * 0.45, ux + gn * 1.1, y - h * 0.22);
      }
      g.lineTo(x + b, y);
      g.closePath();
      g.fill();
    });
    g.restore();
  };
  // ışığın saati
  // GECE: ay ışığı kenarlara vurur, pencereler yanar. Pencerelerin yeri 1000 x 460 birimlik sahnede [x, y, ne kadar büyük]
  const PENCERE = {
    koy: [
      [508, 304, 1],
      [602, 304, 1],
      [687, 300, 1],
      [783, 300, 1],
      [559, 326, 1.3],
      [740, 322, 1.3],
    ],
    kasaba: [
      [334, 322, 1],
      [421, 322, 1],
      [500, 332, 1],
      [580, 332, 1],
      [842, 334, 1],
      [928, 334, 1],
      [719, 346, 1.4],
      [346, 176, 0.7],
      [514, 158, 0.7],
      [704, 138, 0.7],
      [869, 172, 0.7],
    ],
    tekke: [
      [559, 324, 1.2],
      [728, 312, 1.9],
      [897, 324, 1.2],
    ],
    kale: [
      [385, 359, 1],
      [454, 359, 1],
      [877, 359, 1],
      [946, 359, 1],
      [516, 109, 0.7],
      [734, 99, 0.7],
      [842, 109, 0.7],
      [677, 166, 1.4],
    ],
    ziyaret: [[670, 312, 1.7]],
    kaplica: [
      [559, 294, 1.5],
      [726, 284, 1],
      [826, 284, 1],
      [775, 302, 1.2],
    ],
    peri: [
      [328, 310, 0.9],
      [418, 316, 1],
      [538, 317, 1.1],
      [660, 320, 1],
      [768, 315, 1.1],
      [889, 326, 1],
    ],
  };
  let kenar = null,
    ayX = 760,
    ayY = 62;
  const AYSIZ = [760, 62, 46],
    AYLI = { ziyaret: [858, 91] }; // güneşi olmayan sahnede ay buradan doğar; AYLI: ayı zaten resminde olan
  function kenarKur() {
    // parçaların aya bakan kenarı: kendi gölgesinden biraz kaydırılmış hâli çıkarılır
    const n = P.find(p => p.t === 'n');
    [ayX, ayY] = n ? [n.x + n.w / 2, n.y + n.h / 2] : AYLI[ad] || AYSIZ;
    const yon = ayX >= 500 ? 1 : -1;
    orta.style.setProperty('--ayx', yon * 1.7 + 'px');
    kenar = document.createElement('canvas');
    kenar.width = parca.width;
    kenar.height = parca.height;
    const k = kenar.getContext('2d');
    k.drawImage(parca, 0, 0);
    k.globalCompositeOperation = 'source-in';
    k.fillStyle = '#cfdcff';
    k.fillRect(0, 0, kenar.width, kenar.height);
    k.globalCompositeOperation = 'destination-out';
    k.drawImage(parca, -yon * 2.6 * K, 2.2 * K);
  }
  function ayKenari(t, r) {
    const b = parca;
    if (!kenar) kenarKur();
    parca = kenar;
    g.globalCompositeOperation = 'lighter';
    for (const p of P)
      if ('khagtwc'.includes(p.t)) {
        g.globalAlpha = p.t === 'k' || p.t === 'h' ? 0.85 : 0.4;
        CIZ[p.t](p, t, r);
      }
    parca = b;
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
  }
  function pencereler(t) {
    const L = PENCERE[ad];
    if (!L) return;
    g.globalCompositeOperation = 'lighter';
    L.forEach(([x, y, b], i) => {
      const n = 0.86 + 0.09 * Math.sin(t * 2.3 + i * 2) + 0.05 * Math.sin(t * 7.1 + i * 5),
        R = 46 * b,
        q = g.createRadialGradient(x, y, 0, x, y, R);
      q.addColorStop(0, '#ffcf6a');
      q.addColorStop(0.28, '#ffa53c99');
      q.addColorStop(1, '#ff7a1a00');
      g.globalAlpha = 0.8 * n;
      g.fillStyle = q;
      g.fillRect(x - R, y - R, 2 * R, 2 * R);
      // kapının önüne düşen ışık
      if (b >= 1.2) {
        g.save();
        g.translate(x, y + 30 * b);
        g.scale(1, 0.3);
        const z = g.createRadialGradient(0, 0, 0, 0, 0, 62 * b);
        z.addColorStop(0, '#ffb04a77');
        z.addColorStop(1, '#ff8a2a00');
        g.fillStyle = z;
        g.fillRect(-62 * b, -62 * b, 124 * b, 124 * b);
        g.restore();
      }
    });
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
  }
  const VAK = {
    sabah: ['#fff0e0', '#ffb27a', 0.2],
    ogle: ['#ffffff', '#ffffff', 0],
    aksam: ['#ffd6bd', '#ff8a5a', 0.3],
    gece: ['#6f82cc', '#2a3a8a', 1],
  };
  function kare(ms, d) {
    const t = ms / 1000,
      o = Math.max(W / 1000, H / 460),
      x0 = (W - 1000 * o) * (window.TEL ? 0 : 0.5),
      y0 = (H - 460 * o) * (ad === 'kadi' ? (H < 140 ? 0.5 : 0.8) : 0.97);
    g.setTransform(O * o, 0, 0, O * o, O * x0, O * y0);
    g.drawImage(arka, 0, 0, 1000, 460);
    const r = 0.5 + 0.5 * Math.sin(t * 0.45) * Math.sin(t * 0.17 + 1),
      A = P.filter(p => p.t === 'f' || p.t === 'F'),
      gece = !IC.has(ad) && v === 'gece';
    if (koyu && A.length)
      for (const p of P) {
        if (p.t !== 'k' && p.t !== 'h') continue;
        const a = A[0],
          fx = a.x + a.w / 2,
          yn = p.x + p.w / 2 < fx ? -1 : 1,
          n = 1.62 + 0.07 * Math.sin(t * 8.1 + p.f) + 0.05 * Math.sin(t * 13);
        g.globalAlpha = 0.3 + 0.07 * Math.sin(t * 9.7 + p.f);
        const w = p.w * n,
          h = p.h * n;
        rs(
          koyu,
          p.sx,
          p.sy,
          p.w,
          p.h,
          p.x + p.w / 2 + yn * (44 + 5 * Math.sin(t * 6.3 + p.f)) - w / 2,
          p.y + p.h - h - 8,
          w,
          h,
        );
        g.globalAlpha = 1;
      }
    ALT[ad]?.(t, r);
    for (const p of P) CIZ[p.t]?.(p, t, r);
    UST[ad]?.(t, r);
    if (!IC.has(ad)) {
      const V = VAK[v];
      if (V[2]) {
        g.globalCompositeOperation = 'multiply';
        g.fillStyle = V[0];
        g.globalAlpha = 1;
        g.fillRect(-50, -50, 1100, 600);
        if (v !== 'gece') {
          g.globalCompositeOperation = 'lighter';
          const q = g.createLinearGradient(v === 'sabah' ? 0 : 1000, 0, v === 'sabah' ? 700 : 300, 300);
          q.addColorStop(0, V[1]);
          q.addColorStop(1, '#0000');
          g.globalAlpha = V[2];
          g.fillStyle = q;
          g.fillRect(-50, -50, 1100, 600);
        }
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = 1;
      }
      if (gece) {
        ayKenari(t, r);
        pencereler(t);
        if (!AYLI[ad] && !P.some(p => p.t === 'n')) {
          const [x, y, b] = AYSIZ;
          g.fillStyle = '#f6ecca';
          g.strokeStyle = '#2a1a18';
          g.lineWidth = 2.4;
          g.beginPath();
          g.arc(x, y, b * 0.62, 0, TAU);
          g.fill();
          g.stroke();
        }
        g.fillStyle = '#fff3c4';
        for (let i = 0; i < 34; i++) {
          const x = (i * 271.3) % 1000,
            y = (i * i * 17.7) % 110;
          g.globalAlpha = (0.35 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))) * (1 - y / 130);
          g.beginPath();
          g.arc(x, y, 1 + (i % 3) * 0.55, 0, TAU);
          g.fill();
        }
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 13; i++) {
          const x = (i * 83 + 60 * Math.sin(t * 0.3 + i * 2)) % 1000,
            y = 330 + ((i * 47) % 110) + 16 * Math.sin(t * 0.7 + i),
            a = Math.max(0, Math.sin(t * 1.6 + i * 1.9));
          g.globalAlpha = a * 0.35;
          g.fillStyle = '#d8ff7a';
          g.beginPath();
          g.arc(x, y, 8, 0, TAU);
          g.fill();
          g.globalAlpha = a;
          g.fillStyle = '#f6ffb0';
          g.beginPath();
          g.arc(x, y, 1.9, 0, TAU);
          g.fill();
        }
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = 1;
      }
    }
    if (mvs) taneCiz(t, d);
    if (gece) {
      const x = ayX,
        y = ayY,
        R = (P.find(p => p.t === 'n')?.w || 104) * 1.3,
        q = g.createRadialGradient(x, y, 0, x, y, R);
      q.addColorStop(0, '#fff6d0');
      q.addColorStop(0.2, '#fff0c0');
      q.addColorStop(0.23, '#dfe6ff44');
      q.addColorStop(1, '#dfe6ff00');
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = 0.75;
      g.fillStyle = q;
      g.fillRect(x - R, y - R, 2 * R, 2 * R);
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
    }
    // ateşin ışığı ve kıvılcımı
    g.globalCompositeOperation = 'lighter';
    for (const p of A) {
      const x = p.x + p.w / 2,
        y = p.y + p.h * 0.6,
        n = 0.82 + 0.12 * Math.sin(t * 8.3 + p.f) + 0.08 * Math.sin(t * 14.9),
        R = (p.h * 2.3 + 60) * n * (gece ? 1.35 : 1),
        q = g.createRadialGradient(x, y, 0, x, y, R);
      q.addColorStop(0, '#ff9a3a');
      q.addColorStop(0.45, '#ff6a1a55');
      q.addColorStop(1, '#ff5a0a00');
      g.globalAlpha = (gece || koyu ? 0.42 : 0.2) * n;
      g.fillStyle = q;
      g.fillRect(x - R, y - R, 2 * R, 2 * R);
      if (kiv.length < 26 && Math.random() < d * 7)
        kiv.push({
          x: x + (Math.random() - 0.5) * p.w * 0.5,
          y: p.y + p.h * 0.4,
          o: 0,
          v: 40 + Math.random() * 50,
          f: Math.random() * 9,
        });
    }
    kiv = kiv.filter(k => (k.o += d / 1.7) < 1);
    for (const k of kiv) {
      k.y -= k.v * d;
      k.x += Math.sin(t * 4 + k.f) * 14 * d;
      g.globalAlpha = 1 - k.o;
      g.fillStyle = '#ffc46a';
      g.beginPath();
      g.arc(k.x, k.y, 1.9 * (1 - k.o * 0.6), 0, TAU);
      g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
  }
  let kay = -999;
  addEventListener('scroll', () => (kay = performance.now()), { passive: true });
  (function don(t) {
    if (
      !hazir ||
      !W ||
      AZ ||
      document.hidden ||
      !gor ||
      !document.getElementById('giris').hidden ||
      window.INTRO?.acikMi() ||
      window.FINAL?.acikMi() ||
      window.ORTULU?.()
    ) {
      son = 0;
      setTimeout(() => requestAnimationFrame(don), document.hidden ? 1000 : 350);
      return;
    }
    requestAnimationFrame(don);
    if (t - son < (window.HAFIF ? 64 : 33) || t - kay < 140) return;
    const d = son ? Math.min(0.1, (t - son) / 1000) : 0.03;
    son = t;
    kare(t, d);
  })(0);
  window.SAHNEOYNA = {
    sec,
    vakit(x) {
      if (v === x) return;
      v = x;
      if (hazir && !AZ) {
        cv.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 900 });
        kare(performance.now(), 0.03);
      }
    },
    kapat() {
      ad = '';
      hazir = false;
      cv.style.opacity = 0;
    },
  };
}
