// HAVA: yağmur, sis, fırtına. Kuralları oyun.js'te, burada yalnız görünüşü ve sesi var
{
  const o = document.getElementById('orta'),
    cv = document.createElement('canvas');
  cv.id = 'havacan';
  cv.setAttribute('aria-hidden', 'true');
  o.append(cv);
  const g = cv.getContext('2d'),
    TAU = Math.PI * 2,
    rn = (a, b) => a + Math.random() * (b - a);
  let W = 0,
    H = 0,
    O = 1,
    tip = '',
    kis = false,
    ic = false,
    ort = '',
    guc = 0,
    son = 0,
    simsek = 0,
    sonraki = 4,
    gor = true,
    D = [],
    M = [];
  new ResizeObserver(() => {
    W = o.clientWidth;
    H = o.clientHeight;
    O = Math.min(1.5, devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(W * O));
    cv.height = Math.max(1, Math.round(H * O));
  }).observe(o);
  new IntersectionObserver(e => (gor = e[e.length - 1].isIntersecting)).observe(o);
  // sis öbeği bir kez çizilir, sonra yalnız taşınır
  const S = document.createElement('canvas');
  S.width = 256;
  S.height = 96;
  {
    const x = S.getContext('2d');
    for (let i = 0; i < 9; i++) {
      const X = 40 + i * 22,
        Y = 48 + 14 * Math.sin(i * 2.1),
        R = 34 + 10 * Math.sin(i * 1.3),
        q = x.createRadialGradient(X, Y, 0, X, Y, R);
      q.addColorStop(0, '#eef2f455');
      q.addColorStop(1, '#eef2f400');
      x.fillStyle = q;
      x.fillRect(0, 0, 256, 96);
    }
  }
  const damla = (w, h) => ({ x: rn(-120, w), y: rn(-h, h), v: rn(0.85, 1.2), b: rn(0.7, 1.2), f: rn(0, 6.3) });
  function doldur() {
    const n = { yagmur: kis ? 130 : 110, firtina: kis ? 210 : 170 }[tip] || 0;
    D = Array.from({ length: n }, () => damla(1000, 460));
    M = Array.from({ length: Math.round(n * 1.1) }, () => damla(1600, 1000));
  }
  // yağmur çizgi, tipi tane; fırtınada ikisi de yan yatar
  function yag(g, L, w, h, k, d) {
    const f = tip === 'firtina',
      vy = (kis ? (f ? 300 : 74) : 820) * k,
      vx = f ? (kis ? 620 : 460) * k : (kis ? 14 : 90) * k,
      z = performance.now() / 1000;
    g.lineCap = 'round';
    if (kis) {
      g.fillStyle = '#fff';
      g.beginPath();
      for (const p of L) {
        p.y += vy * p.v * d;
        // durgun karda her tane kendi salınımıyla iner; tipide rüzgâr hepsini yana savurur
        p.x += (f ? vx * p.v : vx + 30 * k * Math.sin(z * p.v * 1.1 + p.f)) * d;
        if (p.y > h) {
          p.y = -10;
          p.x = rn(f ? -w * 0.4 : 0, w);
        }
        if (p.x > w + 20) p.x = -20;
        g.moveTo(p.x + 3.2 * p.b * k, p.y);
        g.arc(p.x, p.y, 3.2 * p.b * k, 0, TAU);
      }
      g.globalAlpha = 0.88 * guc;
      g.fill();
    } else {
      g.strokeStyle = '#dbeaf5';
      g.lineWidth = 1.9 * k;
      g.beginPath();
      for (const p of L) {
        p.y += vy * p.v * d;
        p.x += vx * p.v * d;
        if (p.y > h) {
          p.y = rn(-80, -10);
          p.x = rn(-w * 0.3, w);
        }
        const u = 0.026 * p.b;
        g.moveTo(p.x, p.y);
        g.lineTo(p.x - vx * u, p.y - vy * u);
      }
      g.globalAlpha = 0.62 * guc;
      g.stroke();
    }
    g.globalAlpha = 1;
  }
  function siscik(g, t, w, h, k, n, y0) {
    for (let i = 0; i < n; i++) {
      const b = w * (0.55 + (0.25 * ((i * 37) % 10)) / 10),
        x = ((t * (9 + ((i * 5) % 11)) * k + i * w * 0.31) % (w + b * 1.2)) - b * 1.1,
        y = y0 + (h - y0) * ((i * 0.618) % 1) - b * 0.16 + 8 * Math.sin(t * 0.3 + i);
      g.globalAlpha = (0.5 + 0.25 * Math.sin(t * 0.25 + i * 1.7)) * guc;
      g.drawImage(S, x, y, b, b * 0.42);
    }
    g.globalAlpha = 1;
  }
  const golge = (g, w, h, r, a) => {
    g.globalAlpha = a * guc;
    g.fillStyle = r;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;
  };
  function kare(t, d) {
    const k = Math.max(W / 1000, H / 460);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(O * k, 0, 0, O * k, (O * (W - 1000 * k)) / 2, O * (H - 460 * k));
    if (tip === 'sis') {
      golge(g, 1000, 460, '#dfe6ea', 0.26);
      siscik(g, t, 1000, 460, 1, 11, 90);
    } else {
      golge(g, 1000, 460, kis ? '#dfe8f4' : '#22304e', tip === 'firtina' ? 0.24 : 0.15);
      yag(g, D, 1000, 460, 1, d);
      if (!kis && tip === 'yagmur') {
        g.strokeStyle = '#e8f3fa';
        g.lineWidth = 1.4;
        for (let i = 0; i < 14; i++) {
          const u = (t * 1.4 + i * 0.37) % 1,
            x = (i * 173 + Math.floor(t * 1.4 + i * 0.37) * 219) % 1000,
            y = 345 + ((i * 61) % 105);
          g.globalAlpha = (1 - u) * 0.6 * guc;
          g.beginPath();
          g.ellipse(x, y, 3 + 13 * u, 1.2 + 4 * u, 0, 0, TAU);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      if (tip === 'firtina' && !kis) {
        sonraki -= d;
        if (sonraki < 0) {
          sonraki = rn(6, 13);
          simsek = 1;
          setTimeout(() => window.SES?.gok(), rn(350, 1200));
        }
        if (simsek > 0.02) {
          simsek *= Math.pow(0.02, d * 1.6);
          golge(g, 1000, 460, '#eef3ff', simsek * 0.55);
        }
      }
    }
  }
  // haritanın kendi tuvali buraya uğrar (1600 x 1000)
  function harita(g, t, d) {
    if (!tip || guc < 0.02) return;
    if (tip === 'sis') {
      golge(g, 1600, 1000, '#dfe6ea', 0.34);
      siscik(g, t, 1600, 1000, 1.4, 15, -40);
    } else {
      golge(g, 1600, 1000, kis ? '#dfe8f4' : '#22304e', tip === 'firtina' ? 0.22 : 0.14);
      yag(g, M, 1600, 1000, 1.35, d);
    }
  }
  const sesKapali = () =>
    document.hidden ||
    !gor ||
    !document.getElementById('giris').hidden ||
    window.INTRO?.acikMi() ||
    window.FINAL?.acikMi() ||
    window.ORTULU?.();
  let temiz = true,
    sesli = '';
  (function don(t) {
    const sk = sesKapali(),
      s = sk ? '' : ort === 'ocak' ? ort : !tip ? ort : ic ? 'ic' : kis && tip === 'firtina' ? 'tipi' : tip;
    if (s !== sesli) {
      sesli = s;
      window.SES?.hava(s);
    }
    const ck = sk || window.AZ || window.HAFIF;
    if (ck || !tip || ic || !W) {
      if (!temiz) {
        temiz = true;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, cv.width, cv.height);
      }
      if (!sk && tip && !ic && tip === 'firtina' && !kis) {
        const d = son ? Math.min(0.5, (t - son) / 1000) : 0.03;
        sonraki -= d;
        if (sonraki < 0) {
          sonraki = rn(6, 13);
          setTimeout(() => window.SES?.gok(), rn(350, 1200));
        }
      }
      son = t;
      setTimeout(() => requestAnimationFrame(don), document.hidden ? 1000 : 350);
      return;
    }
    requestAnimationFrame(don);
    if (t - son < 32) return;
    const d = Math.min(0.1, (t - son) / 1000);
    son = t;
    guc = Math.min(1, guc + d * 0.8);
    temiz = false;
    kare(t / 1000, d);
  })(0);
  const IK = {
    yagmur:
      '<path d="M12 26a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1 0 13z" fill="#dfe9f2"/><path d="M15 32l-3 7M24 32l-3 7M33 32l-3 7" stroke="#2f78b0" stroke-width="3.4"/>',
    sis: '<path d="M8 14h26M14 22h28M6 30h30M14 38h22" stroke="#6f8494" stroke-width="4.4"/>',
    firtina:
      '<path d="M12 24a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1 0 13z" fill="#8f9db8"/><path d="M25 22l-8 12h7l-3 10 11-14h-7l4-8z" fill="#ffd24a"/>',
    tipi: '<path d="M12 24a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1 0 13z" fill="#c6d3e4"/><path d="M12 32h.1M22 36h.1M32 32h.1M16 42h.1M28 43h.1" stroke="#3f6d9c" stroke-width="5.4"/>',
  };
  window.HAVA = {
    harita,
    // o: havadan ayrı çalan yer sesi, ocak ya da açık hava
    kur(t, k, i, o = '') {
      if (t !== tip || k !== kis) {
        tip = t;
        kis = k;
        guc = 0;
        doldur();
      }
      ic = i;
      ort = o;
    },
    simge: (t, k) =>
      `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#2a1a18" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${IK[t === 'firtina' && k ? 'tipi' : t] || ''}</g></svg>`,
  };
}
