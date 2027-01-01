// HAREKET: haritanın canı, yürüyüş, kum, pir ışığı, kenardan sızan kor
{
  const $ = i => document.getElementById(i),
    rn = (a, b) => a + Math.random() * (b - a),
    TAU = Math.PI * 2,
    yum = u => u * u * (3 - 2 * u),
    kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const tahta = $('tahta'),
    cv = document.createElement('canvas');
  cv.id = 'canlik';
  cv.setAttribute('aria-hidden', 'true');
  tahta.querySelector('.mevk').after(cv);
  const g = cv.getContext('2d');
  let W = 0,
    H = 0,
    kk = 1,
    O = 1;
  const boy = () => {
    const w = tahta.clientWidth,
      h = tahta.clientHeight;
    if (!w) return;
    O = Math.min(1.5, devicePixelRatio || 1);
    W = w;
    H = h;
    kk = w / 1600;
    cv.width = Math.round(w * O);
    cv.height = Math.round(h * O);
  };
  // en üst duraklarda başı üst çubuğun altında kalmasın: derviş önce durağın dibine iner, yetmezse biraz küçülür
  let ustPay = 0,
    tepeY = -30;
  const kucult = (y, kw) => {
    const u = (kw * 1.12) / 260,
      boyu = (620 - tepeY) * u,
      eksik = boyu - (y * H) / 1000 - kw * 0.22 - ustPay;
    if (eksik <= 0) return [0, 1];
    const in_ = Math.min(eksik, kw * 0.27);
    return [in_, Math.max(0.55, 1 - (eksik - in_) / boyu)];
  };
  const tepeOlc = svg => {
    const b = svg?.querySelector('.bas2');
    if (b && W) tepeY = b.getBBox().y - 6;
  };
  const tasBoy = () => {
    const e = tahta.querySelector('.kare.burada .tas');
    if (!e || !tahta.clientWidth) return;
    if (tahta.clientWidth !== W) boy();
    const cer = tahta.parentNode,
      pan = $('panel'),
      altta = document.querySelector('#mhust #mevsim');
    ustPay = /auto|scroll/.test(getComputedStyle(cer).overflowY)
      ? Math.max(0, tahta.offsetTop - (altta ? altta.offsetTop + altta.offsetHeight : 0))
      : pan
        ? kis(tahta.getBoundingClientRect().top - pan.getBoundingClientRect().bottom - 3, 0, 60)
        : 0;
    tepeOlc(e);
    const k = e.parentNode,
      [a, o] = kucult((k.offsetTop / H) * 1000, k.offsetWidth);
    e.style.setProperty('--ti', a.toFixed(1) + 'px');
    e.style.setProperty('--tb', o.toFixed(3));
  };
  new ResizeObserver(() => {
    boy();
    tasBoy();
  }).observe(tahta);
  let gor = true;
  new IntersectionObserver(e => (gor = e[e.length - 1].isIntersecting)).observe(tahta);
  const kapali = () => AZ || document.hidden || !$('giris').hidden || window.INTRO?.acikMi() || window.FINAL?.acikMi();
  let D = null,
    su = [],
    baca = [],
    ates = [],
    eski = null,
    tohum = [],
    mv = 0,
    dus = false,
    kus = null,
    kusVakti = 6,
    sofra = null,
    sofraT = 0,
    vakit = '',
    isikK = 0;
  const CARK = RESIM('cark');
  const hazirla = bol => {
    D = YERCANLI[bol] || YERCANLI.tokat;
    su = D.i.map(a => {
      const u = [0];
      for (let i = 2; i < a.length; i += 2) u.push(u[u.length - 1] + Math.hypot(a[i] - a[i - 2], a[i + 1] - a[i - 1]));
      const L = u[u.length - 1];
      return {
        a,
        u,
        L,
        p: Array.from({ length: Math.max(1, Math.round(L / 105)) }, () => ({
          s: Math.random() * L,
          v: rn(26, 44),
          b: rn(16, 34),
        })),
      };
    });
    baca = D.e.map(([x, y]) => ({ x, y, f: Math.random() * 4 }));
    ates = D.a.map(([x, y, s]) => ({ x, y: y - 34 * s, s, f: Math.random() * 9 }));
  };
  const nokta = (r, s) => {
    let i = 1;
    while (i < r.u.length - 1 && r.u[i] < s) i++;
    const o = (s - r.u[i - 1]) / (r.u[i] - r.u[i - 1] || 1),
      a = r.a,
      j = i * 2;
    return [a[j - 2] + (a[j] - a[j - 2]) * o, a[j - 1] + (a[j + 1] - a[j - 1]) * o];
  };
  const MEV = {
    1: { n: 46, r: ['#ffffff', '#f1f6ff'], vy: [24, 52], vx: [-10, 14], b: [2.4, 5] },
    2: { n: 26, r: ['#ffc4dc', '#ffe3ee', '#fff0a8'], vy: [13, 28], vx: [12, 34], b: [4, 7] },
    3: { n: 30, r: ['#c9501f', '#e09a2a', '#a8341c', '#d8782a'], vy: [20, 42], vx: [10, 40], b: [5, 9] },
  };
  const ek = m => {
    const q = MEV[m];
    tohum = q
      ? Array.from({ length: q.n }, () => ({
          x: rn(0, 1600),
          y: rn(0, 1000),
          vx: rn(...q.vx),
          vy: rn(...q.vy),
          b: rn(...q.b),
          f: rn(0, 9),
          r: q.r[(Math.random() * q.r.length) | 0],
        }))
      : [];
  };
  const kumlar = Array.from({ length: 70 }, () => ({
    x: rn(0, 1600),
    y: rn(180, 1000),
    v: rn(90, 260),
    l: rn(8, 34),
    f: rn(0, 9),
  }));
  function kare(t, d) {
    g.setTransform(O * kk, 0, 0, O * kk, 0, 0);
    g.clearRect(0, 0, 1600, 1000);
    g.lineCap = 'round';
    if (dus) {
      g.strokeStyle = '#ffcf8a';
      g.lineWidth = 2.4;
      for (const k of kumlar) {
        k.x += k.v * d * (1 + 0.5 * Math.sin(t * 0.5));
        if (k.x > 1640) {
          k.x = -40;
          k.y = rn(180, 1000);
        }
        g.globalAlpha = 0.16 + 0.2 * Math.abs(Math.sin(t + k.f));
        const y = k.y + 10 * Math.sin(t * 1.3 + k.f);
        g.beginPath();
        g.moveTo(k.x, y);
        g.lineTo(k.x - k.l, y + 1.5);
        g.stroke();
      }
      g.globalAlpha = 1;
      return;
    }
    // bulut gölgesi
    for (const [v, y, f, b] of [
      [13, 330, 0, 330],
      [9, 720, 900, 400],
    ]) {
      const x = ((t * v + f) % 2500) - 450,
        q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      q.addColorStop(0, '#1b2a4a26');
      q.addColorStop(0.6, '#1b2a4a1c');
      q.addColorStop(1, '#1b2a4a00');
      g.save();
      g.translate(x, y);
      g.scale(b, b * 0.42);
      g.fillStyle = q;
      g.fillRect(-1, -1, 2, 2);
      g.restore();
    }
    // akan su
    g.strokeStyle = '#f3fbf6';
    const hz = mv === 1 ? 0.45 : mv === 2 ? 1.35 : 1;
    for (const r of su)
      for (const p of r.p) {
        p.s += p.v * d * hz;
        if (p.s > r.L) {
          p.s = 0;
          p.b = rn(16, 34);
        }
        const a = nokta(r, p.s),
          b = nokta(r, Math.max(0, p.s - p.b * 0.5)),
          c = nokta(r, Math.max(0, p.s - p.b));
        g.globalAlpha = 0.8 * Math.min(1, p.s / 50, (r.L - p.s) / 50);
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(...c);
        g.quadraticCurveTo(b[0] * 2 - (a[0] + c[0]) / 2, b[1] * 2 - (a[1] + c[1]) / 2, ...a);
        g.stroke();
      }
    // gece: pencerelere ışık vurur
    if (isikK > 0.01) {
      g.globalCompositeOperation = 'lighter';
      for (const b of baca) {
        const X = b.x - 12,
          Y = b.y + 36,
          n = 0.85 + 0.15 * Math.sin(t * 3 + b.f * 5),
          q = g.createRadialGradient(X, Y, 0, X, Y, 46);
        q.addColorStop(0, '#ffc45a');
        q.addColorStop(0.35, '#ff9a3a66');
        q.addColorStop(1, '#ff7a1a00');
        g.globalAlpha = 0.85 * n * isikK;
        g.fillStyle = q;
        g.fillRect(X - 46, Y - 46, 92, 92);
      }
      for (let i = 0; i < 20; i++) {
        const X = (i * 173 + 90 * Math.sin(t * 0.23 + i)) % 1600,
          Y = ((i * i * 61 + 60 * Math.sin(t * 0.31 + i * 2)) % 940) + 30,
          a = Math.max(0, Math.sin(t * 1.5 + i * 2.1));
        g.globalAlpha = a * isikK * 0.4;
        g.fillStyle = '#d8ff7a';
        g.beginPath();
        g.arc(X, Y, 9, 0, TAU);
        g.fill();
        g.globalAlpha = a * isikK;
        g.fillStyle = '#f6ffb0';
        g.beginPath();
        g.arc(X, Y, 2.4, 0, TAU);
        g.fill();
      }
      g.globalCompositeOperation = 'source-over';
    }
    isikK += ((vakit === 'gece' ? 1 : vakit === 'aksam' ? 0.45 : 0) - isikK) * Math.min(1, d * 1.1);
    // ocak dumanı
    g.fillStyle = '#fbf4e4';
    for (const b of baca)
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.24 + b.f + i / 4) % 1;
        g.globalAlpha = 0.55 * Math.min(1, u * 7) * (1 - u);
        g.beginPath();
        g.arc(b.x + Math.sin(t * 0.9 + b.f + u * 4) * 7 * u + u * 20, b.y - u * 64, 3.5 + u * 10, 0, TAU);
        g.fill();
      }
    // ateşler
    g.globalCompositeOperation = 'lighter';
    for (const a of ates) {
      const n = 0.7 + 0.18 * Math.sin(t * 9 + a.f) + 0.12 * Math.sin(t * 15.3 + a.f),
        R = (95 * a.s * n + 22) * (1 + 0.7 * isikK),
        q = g.createRadialGradient(a.x, a.y, 0, a.x, a.y, R);
      q.addColorStop(0, '#ff9a3a88');
      q.addColorStop(1, '#ff6a1a00');
      g.globalAlpha = n;
      g.fillStyle = q;
      g.fillRect(a.x - R, a.y - R, 2 * R, 2 * R);
    }
    g.globalCompositeOperation = 'source-over';
    // büyük sofra: her ortak yerin yanında bir ateş
    if (sofra)
      sofra.forEach(([x, y], i) => {
        const u = kis((t - sofraT) * 2.6 - i, 0, 1);
        if (!u) return;
        const X = x + 60,
          Y = y + 34,
          n = (0.8 + 0.14 * Math.sin(t * 8 + i * 1.7) + 0.08 * Math.sin(t * 17 + i)) * u;
        g.globalCompositeOperation = 'lighter';
        const q = g.createRadialGradient(X, Y - 10, 0, X, Y - 10, 92 * n);
        q.addColorStop(0, '#ffb04a77');
        q.addColorStop(1, '#ff6a1a00');
        g.globalAlpha = 1;
        g.fillStyle = q;
        g.fillRect(X - 95, Y - 105, 190, 190);
        g.globalCompositeOperation = 'source-over';
        g.strokeStyle = '#5a3018';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(X - 13, Y + 4);
        g.lineTo(X + 13, Y - 3);
        g.moveTo(X + 13, Y + 4);
        g.lineTo(X - 13, Y - 3);
        g.stroke();
        for (const [r, b, h] of [
          ['#d8481f', 16, 48],
          ['#f59a2e', 11, 34],
          ['#ffe9a0', 6, 19],
        ]) {
          const s = Math.sin(t * 6 + i * 2 + b) * 3;
          g.fillStyle = r;
          g.beginPath();
          g.moveTo(X - b, Y);
          g.quadraticCurveTo(X - b * 1.2, Y - h * n * 0.5, X + s, Y - h * n);
          g.quadraticCurveTo(X + b * 1.2, Y - h * n * 0.5, X + b, Y);
          g.closePath();
          g.fill();
          if (b === 16) {
            g.strokeStyle = '#2a1a18';
            g.lineWidth = 2;
            g.stroke();
          }
        }
      });
    // Asi’nin su çarkları: ırmak ters akar, çark da ters döner
    if (D?.c) {
      const im = (RES[CARK] ??= Object.assign(new Image(), { src: CARK }));
      if (im.complete && im.naturalWidth)
        for (const [i, [x, y, b]] of D.c.entries()) {
          g.save();
          g.globalAlpha = 1;
          g.translate(x, y);
          g.rotate(-t * (0.3 + 0.08 * i));
          g.drawImage(im, -b / 2, -b / 2, b, b);
          g.restore();
        }
    }
    // mevsim: kar, çiçek, yaprak
    for (const p of tohum) {
      const e = 1 + 0.5 * Math.sin(t * 0.4 + p.y * 0.002);
      p.x += (p.vx * e + 14 * Math.sin(t * 1.1 + p.f)) * d;
      p.y += p.vy * d;
      if (p.y > 1010 || p.x > 1620) {
        p.y = p.y > 1010 ? -10 : rn(0, 900);
        p.x = p.y < 0 ? rn(-100, 1550) : -20;
      }
      g.globalAlpha = 0.9;
      g.fillStyle = p.r;
      g.beginPath();
      if (mv === 1) g.arc(p.x, p.y, p.b, 0, TAU);
      else {
        const a = Math.sin(t * 1.4 + p.f) * 1.2;
        g.ellipse(p.x, p.y, p.b, p.b * (0.22 + 0.42 * Math.abs(Math.sin(t * 2 + p.f))), a, 0, TAU);
      }
      g.fill();
      if (mv === 3) {
        g.globalAlpha = 0.4;
        g.strokeStyle = '#4a1a10';
        g.lineWidth = 1;
        g.stroke();
      }
    }
    // kuşlar
    if (!kus && (kusVakti -= d) < 0) {
      const s = Math.random() < 0.5 ? 1 : -1;
      kus = {
        x: s > 0 ? -120 : 1720,
        y: rn(140, 620),
        v: s * rn(95, 130),
        s,
        e: rn(-9, 5),
        L: [
          [0, 0],
          [-34, 20],
          [-36, -18],
          [-70, 38],
          [-72, -34],
          [-106, 54],
        ]
          .slice(0, 4 + ((Math.random() * 3) | 0))
          .map(q => [q[0], q[1], Math.random() * 6]),
      };
    }
    if (kus) {
      kus.x += kus.v * d;
      kus.y += kus.e * d;
      for (const golge of [1, 0])
        for (const [a, b, f] of kus.L) {
          const x = kus.x + a * kus.s + (golge ? 34 : 0),
            y = kus.y + b + (golge ? 58 : 0),
            k = Math.sin(t * 8.5 + f) * (Math.sin(t * 0.8 + f) > -0.4 ? 1 : 0.15),
            s = kus.s;
          g.globalAlpha = golge ? 0.16 : 1;
          g.fillStyle = golge ? '#1b2a4a' : '#fdf6e8';
          g.strokeStyle = '#2a1a18';
          g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(x + 17 * s, y);
          g.quadraticCurveTo(x, y + 5, x - 13 * s, y + 1);
          g.quadraticCurveTo(x, y - 5, x + 17 * s, y);
          g.fill();
          if (!golge) g.stroke();
          for (const w of [-1, 1]) {
            g.beginPath();
            g.moveTo(x + 6 * s, y);
            g.quadraticCurveTo(
              x - 1 * s,
              y - 13 * k * (w < 0 ? 1 : 0.75) + w * 5,
              x - 11 * s,
              y - 21 * k * (w < 0 ? 1 : 0.75) + w * 9,
            );
            g.quadraticCurveTo(x - 5 * s, y - 4 * k, x - 3 * s, y);
            g.closePath();
            g.fill();
            if (!golge) g.stroke();
          }
        }
      if (kus.x < -260 || kus.x > 1860) {
        kus = null;
        kusVakti = rn(12, 26);
      }
    }
    g.globalAlpha = 1;
    window.HAVA?.harita(g, t, d);
  }

  // KENARDAN SIZAN KOR ve havada gezen harfler
  // Kor yalnız iki yanda gezer: tam ekran bir tuval yerine iki dar şerit çizilir
  const kc = document.createElement('div');
  kc.id = 'kenar';
  const SERIT = [0, 1].map(() => kc.appendChild(document.createElement('canvas'))),
    KQ = SERIT.map(c => c.getContext('2d'));
  kc.setAttribute('aria-hidden', 'true');
  document.body.append(kc);
  document.body.insertAdjacentHTML(
    'beforeend',
    '<div id="korhale" aria-hidden="true"></div><div id="supgol" aria-hidden="true"><i></i><i></i><i></i><i></i></div>',
  );
  const HARF = 'ابجدهوزحطيكلمنسعفصقرشتثخذضظغپچژگ';
  let kw = 0,
    kh = 0,
    kor = 0,
    sev = 0,
    ks = 0, // şeridin eni
    parca = [];
  const kboy = () => {
    kw = innerWidth;
    kh = innerHeight;
    ks = Math.ceil(kw * 0.2);
    for (const c of SERIT) {
      c.width = ks;
      c.height = kh;
    }
  };
  const korSil = () => KQ.forEach(q => q.clearRect(0, 0, ks, kh));
  // Işıklı harfin resmi bir kez hazırlanır: her karede gölge bulanıklaştırmak pahalıdır
  const HARFR = {},
    // cizgi verilirse ışık yerine koyu kenarlı harf
    harfResmi = (h, renk = '#ffc46a', cizgi = 0) => {
      const ad = h + (cizgi ? renk + Math.round(cizgi) : '');
      if (HARFR[ad]) return HARFR[ad];
      const c = document.createElement('canvas'),
        x = c.getContext('2d');
      c.width = c.height = 128;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '50px "Noto Naskh Arabic","Geeza Pro","Traditional Arabic",serif';
      if (cizgi) {
        x.lineWidth = cizgi;
        x.lineJoin = 'round';
        x.strokeStyle = '#2a1a18';
        x.strokeText(h, 64, 64);
      } else {
        x.shadowColor = '#ff6a1a';
        x.shadowBlur = 18;
      }
      x.fillStyle = renk;
      x.fillText(h, 64, 64);
      return (HARFR[ad] = c);
    };
  addEventListener('resize', kboy);
  kboy();
  const kenarX = () => {
    const u = Math.pow(Math.random(), 1.7) * 0.17;
    return (Math.random() < 0.5 ? u : 1 - u) * kw;
  };
  const SEV = { 0: 0, 1: 0, 2: 9, 3: 26, 4: 42, r: 26, m: 40 };
  const yeniP = hf => ({
    h: hf ? HARF[(Math.random() * HARF.length) | 0] : '',
    x: kenarX(),
    y: kh + rn(0, 60),
    v: hf ? rn(16, 34) : rn(34, 96),
    b: hf ? rn(24, 50) : rn(1.4, 3.6),
    f: rn(0, 9),
    o: 0,
    s: hf ? rn(11, 19) : rn(5, 9),
    d: rn(-0.4, 0.4),
  });
  // boşken katman hiç durmasın: tam ekran maskeli tuval görünmese de her karede ekranı yorar
  const korGor = v => {
    const s = v ? '' : 'none';
    if (kc.style.display !== s) kc.style.display = s;
  };
  korGor(false);
  function korKare(t, d) {
    sev += (SEV[kor] - sev) * Math.min(1, d * 1.2);
    if (sev < 0.5 && !parca.length) return korGor(false);
    korGor(true);
    korSil();
    const ist = Math.round(sev * (kw < 700 ? 0.5 : 1)),
      hf = kor >= 3 || kor === 'r';
    if (parca.length < ist && Math.random() < d * 14) parca.push(yeniP(hf && Math.random() < 0.34));
    parca = parca.filter(p => (p.o += d / p.s) < 1 && p.y > -60);
    for (const p of parca) {
      p.y -= p.v * d;
      p.x += Math.sin(t * 1.2 + p.f) * (p.h ? 7 : 16) * d;
      const sag = p.x > kw / 2,
        q = KQ[+sag],
        x = sag ? p.x - (kw - ks) : p.x,
        // ortaya doğru solar
        sol = 1 - Math.min(p.x, kw - p.x) / (0.17 * kw),
        a = Math.min(1, p.o * 6, (1 - p.o) * 3) * Math.max(0, Math.min(1, sol));
      if (!a) continue;
      if (p.h) {
        const o = p.b / 50;
        q.save();
        q.translate(x, p.y);
        q.rotate(p.d + 0.18 * Math.sin(t * 0.6 + p.f));
        q.scale(o, o);
        q.globalAlpha = a * 0.62;
        q.drawImage(harfResmi(p.h), -64, -64);
        q.restore();
      } else {
        q.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 7 + p.f)) * 0.3;
        q.fillStyle = '#ff8a3a';
        q.beginPath();
        q.arc(x, p.y, p.b * 2.3, 0, TAU);
        q.fill();
        q.globalAlpha = a;
        q.fillStyle = '#ffdf9a';
        q.beginPath();
        q.arc(x, p.y, p.b, 0, TAU);
        q.fill();
      }
    }
  }

  // NEFES: kor kenarları ve şüphe köşeleri. CSS ile sürekli oynatmak ekranı her karede baştan çizdiriyordu,
  // saniyede on küçük adım göze aynı görünür
  let nefT = 0;
  const korE = $('korhale'),
    supE = $('supgol'),
    nefes = t => {
      if (t - nefT < 0.1) return;
      nefT = t;
      if (kor === 'm' || kor === 'r' || kor >= 3)
        korE.style.setProperty('--nef', (0.55 + 0.45 * Math.sin(t * (kor === 'm' ? 4.4 : 1.5))).toFixed(2));
      if (document.documentElement.classList.contains('supheli'))
        supE.style.setProperty('--nef', (0.7 + 0.3 * Math.sin(t * 0.95)).toFixed(2));
    };
  let son = 0,
    kay = -999;
  addEventListener('scroll', () => (kay = performance.now()), { passive: true });
  (function don(t) {
    if (kapali() || window.ORTULU?.()) {
      if (son) {
        son = 0;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, cv.width, cv.height);
        korSil();
        korGor(false);
      }
      setTimeout(() => requestAnimationFrame(don), document.hidden ? 1000 : 350);
      return;
    }
    requestAnimationFrame(don);
    if (t - son < (window.HAFIF ? 64 : 31) || t - kay < 140) return;
    const d = son ? Math.min(0.1, (t - son) / 1000) : 0.03;
    son = t;
    if (gor && D && W) kare(t / 1000, d);
    if (!window.HAFIF) korKare(t / 1000, d);
    nefes(t / 1000);
  })(0);

  // KUM: rüyaya girerken harita dağılır, uyanırken geri toplanır
  const RES = {};
  const resim = b => {
    const u = haritaYolu(b, mv);
    return (RES[u] ??= Object.assign(new Image(), { src: u }));
  };
  let kumNo = 0,
    sonMv = 1;
  // Elmalı’da ikinci devir yazdır, asıl resim odur
  function haritaYolu(b, m) {
    return RESIM(
      (b === 'tokat' ? 'harita' : 'harita_' + b) +
        (!m || (b === 'elmali' && m === 2) ? '' : ['', '_kis', '_bahar', '_guz'][m]),
    );
  }
  window.HARITAYOLU = haritaYolu;
  function kum(bol, yon) {
    const im = RES[haritaYolu(bol, sonMv)] || resim(bol);
    tahta.querySelector('#kum')?.remove();
    tahta.classList.remove('kumgit', 'kumdon');
    if (!im.complete || !im.naturalWidth || !W) return;
    const n = ++kumNo,
      c = document.createElement('canvas'),
      x = c.getContext('2d'),
      h = Math.max(6, W / 84),
      sx = im.naturalWidth / W,
      sy = im.naturalHeight / H,
      sut = Math.ceil(W / h),
      sat = Math.ceil(H / h),
      T = [];
    c.id = 'kum';
    c.width = W;
    c.height = H;
    tahta.querySelector('.ruyares').after(c);
    tahta.classList.add(yon > 0 ? 'kumgit' : 'kumdon');
    for (let i = 0; i < sut; i++)
      for (let j = 0; j < sat; j++)
        T.push({
          x: i * h,
          y: j * h,
          g: (0.5 * i) / sut + rn(0, 0.16) + 0.05 * Math.sin(j * 0.7),
          v: rn(0.5, 1.1),
          k: rn(-1, 1),
          d: rn(-2.6, 2.6),
        });
    const S = 1900,
      t0 = performance.now();
    const ciz = o => {
      const z = yon > 0 ? o : 1 - o;
      x.clearRect(0, 0, W, H);
      for (const p of T) {
        const u = kis((z - p.g) / 0.34, 0, 1);
        if (u >= 1) continue;
        const e = u * u,
          b = h * (1 - 0.72 * u) + (u ? 0 : 0.6);
        if (!u) {
          x.globalAlpha = 1;
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.drawImage(im, p.x * sx, p.y * sy, h * sx, h * sy, p.x, p.y, b, b);
          continue;
        }
        x.globalAlpha = (1 - u) * (1 - u * 0.2);
        const r = p.d * e,
          co = Math.cos(r),
          si = Math.sin(r);
        x.setTransform(
          co,
          si,
          -si,
          co,
          p.x + h / 2 + W * 0.34 * p.v * e,
          p.y + h / 2 + p.k * 46 * u - 34 * Math.sin(u * 3) + 20 * Math.sin(p.y * 0.05 + u * 5) * u,
        );
        x.drawImage(im, p.x * sx, p.y * sy, h * sx, h * sy, -b / 2, -b / 2, b, b);
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
    };
    ciz(0);
    const bit = () => {
      if (n !== kumNo) return;
      kumNo++;
      const x = tahta.classList;
      x.add('kumson');
      x.remove('kumgit', 'kumdon');
      setTimeout(() => x.remove('kumson'), 80);
      c.remove();
    };
    (function f(t) {
      if (n !== kumNo) return c.remove();
      const o = (t - t0) / S;
      if (o >= 1) return bit();
      ciz(Math.max(0, o));
      requestAnimationFrame(f);
    })(t0);
    setTimeout(bit, S + 500);
  }

  // PİR: ekran kararır, ışık yayılır, suret ışığın içinden çıkar
  function pirGeldi() {
    document.querySelector('.pirsah')?.remove();
    const o = $('pir').getBoundingClientRect(),
      d = document.createElement('div');
    d.className = 'pirsah';
    d.setAttribute('aria-hidden', 'true');
    d.style.setProperty('--px', (o.width ? o.left + o.width / 2 : innerWidth * 0.7) + 'px');
    d.style.setProperty('--py', (o.width ? o.top + o.height * 0.32 : innerHeight * 0.4) + 'px');
    d.innerHTML = '<i></i><b></b><s></s>';
    document.body.append(d);
    setTimeout(() => d.remove(), 2700);
    $('pir').animate(
      [
        { opacity: 0, transform: 'translateY(46px)', filter: 'brightness(4) blur(9px)' },
        { opacity: 0, transform: 'translateY(46px)', filter: 'brightness(4) blur(9px)', offset: 0.32 },
        { opacity: 1, transform: 'none', filter: 'brightness(1.7) blur(0)', offset: 0.74 },
        { opacity: 1, transform: 'none', filter: 'none' },
      ],
      { duration: 2300, easing: 'ease-out' },
    );
  }

  // güneş ve ay haritanın üst kenarında yürür
  tahta.querySelector('.mevk').insertAdjacentHTML('beforebegin', '<div class="vak" aria-hidden="true"></div>');
  tahta.insertAdjacentHTML('beforeend', '<div id="gok" role="img" hidden></div>');
  const GUNES = `<svg viewBox="-30 -30 60 60">${Array.from({ length: 14 }, (_, i) => `<path d="M-4-17Q-6-24 0-29 6-24 4-17z" fill="${i % 2 ? '#e8502a' : '#f0bd3a'}" stroke="#2a1a18" stroke-width="1.600" transform="rotate(${(i * 360) / 14})"/>`).join('')}<circle r="17" fill="#ffe08a" stroke="#2a1a18" stroke-width="2.400"/><path d="M-9-3q3 3 6 0M3-3q3 3 6 0M-5 5q5 5 10 0" fill="none" stroke="#2a1a18" stroke-width="2.200" stroke-linecap="round"/></svg>`,
    AY = `<svg viewBox="-30 -30 60 60"><circle r="25" fill="#1b2c60" stroke="#e0a92e" stroke-width="2.600"/><path d="M7-19A20 20 0 1 0 7 19 15.500 15.500 0 1 1 7-19z" fill="#f6ecca" stroke="#2a1a18" stroke-width="2"/><path d="M12-6l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#ffe9a8"/></svg>`;
  function gokCiz() {
    const e = $('gok'),
      i = ['sabah', 'ogle', 'aksam', 'gece'].indexOf(vakit);
    e.hidden = i < 0;
    if (i < 0) return;
    const ne = i === 3 ? 'ay' : 'gunes';
    if (e.dataset.ne !== ne) {
      e.dataset.ne = ne;
      e.innerHTML = ne === 'ay' ? AY : GUNES;
    }
    e.style.left = [45, 53, 61, 69][i] + '%';
    e.style.top = [1.6, -0.8, 1.6, 0][i] + '%';
    e.ariaLabel = ['Sabah', 'Öğle', 'Akşam', 'Gece'][i];
  }
  // YÜZ: makam atlayınca eski yüzden harfler dökülür, ışık sızar, altından yenisi çıkar
  function yuz(eskiYuz, kap, yukari, ad) {
    if (kapali()) return;
    document.querySelector('.yuzg')?.remove();
    let r = kap.getBoundingClientRect();
    const uzak = r.bottom < 40 || r.top > innerHeight - 60 || !r.width,
      e = document.createElement('div');
    e.className = 'yuzg' + (uzak ? ' uzak' : '') + (yukari ? '' : ' geri');
    e.setAttribute('aria-hidden', 'true');
    if (uzak) {
      const w = Math.min(190, innerWidth * 0.46);
      r = { left: (innerWidth - w) / 2, top: innerHeight * 0.24, width: w, height: w * 1.3 };
    }
    e.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    e.innerHTML = `${uzak ? `<div class="yy">${kap.innerHTML}</div>` : ''}<i class="yis"></i><div class="ye">${eskiYuz.replace(/id="/g, 'id="e_').replace(/url\(#/g, 'url(#e_')}</div>${uzak ? `<b>${ad}</b>` : ''}<canvas></canvas>`;
    document.body.append(e);
    const S = yukari ? 2900 : 1100;
    setTimeout(() => e.remove(), S + (uzak ? 900 : 0));
    if (!yukari) return;
    window.SES?.efekt('pir');
    const c = e.querySelector('canvas'),
      x = c.getContext('2d'),
      w = r.width * 3,
      h = r.height * 3;
    c.width = w;
    c.height = h;
    const L = Array.from({ length: 34 }, (_, i) => {
        const a = rn(0, TAU),
          k = Math.sqrt(Math.random());
        return {
          h: HARF[(Math.random() * HARF.length) | 0],
          x: w / 2 + Math.cos(a) * k * r.width * 0.3,
          y: h / 2 - r.height * 0.06 + Math.sin(a) * k * r.height * 0.3,
          t: 0.35 + i * 0.042 + rn(0, 0.12),
          vx: rn(-26, 26),
          vy: rn(-46, -8),
          b: rn(0.12, 0.24) * r.width,
          d: rn(-0.5, 0.5),
          w: rn(-1.6, 1.6),
        };
      }),
      t0 = performance.now();
    (function f(n) {
      if (!c.isConnected) return;
      const t = (n - t0) / 1000;
      x.clearRect(0, 0, w, h);
      for (const q of L) {
        const u = t - q.t;
        if (u < 0) continue;
        const a = Math.min(1, u * 6) * Math.max(0, 1 - u / 1.75);
        if (a <= 0) continue;
        x.save();
        x.translate(q.x + q.vx * u, q.y + q.vy * u + 88 * u * u);
        x.rotate(q.d + q.w * u);
        x.globalAlpha = a;
        const o = q.b / 50;
        x.scale(o, o);
        x.drawImage(harfResmi(q.h, u < 0.25 ? '#fff6d0' : '#ffc46a', 200 / q.b), -64, -64);
        x.restore();
      }
      if (t < 2.9) requestAnimationFrame(f);
    })(t0);
  }
  const EGRI = P => {
    const o = [];
    for (let i = 1; i < P.length - 2; i++) {
      const [a, b, c, e] = [P[i - 1], P[i], P[i + 1], P[i + 2]],
        k = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6],
        m = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
      for (let j = 0; j < 18; j++) {
        const u = j / 18,
          v = 1 - u;
        o.push([
          v * v * v * b[0] + 3 * v * v * u * k[0] + 3 * v * u * u * m[0] + u * u * u * c[0],
          v * v * v * b[1] + 3 * v * v * u * k[1] + 3 * v * u * u * m[1] + u * u * u * c[1],
        ]);
      }
    }
    o.push(P[P.length - 2]);
    return o;
  };
  // SIĞDIR: geniş ekranda her şey tek bakışta dursun, sayfa aşağı kaymasın. Önce resim incelir, sonra kart azıcık küçülür, yetmezse kart kendi içinde kayar
  const alt = $('alt');
  for (const e of alt.querySelectorAll('details')) {
    const k = document.createElement('div');
    k.className = 'altic';
    k.append(...[...e.childNodes].filter(n => n.nodeName !== 'SUMMARY'));
    e.append(k);
    e.addEventListener('toggle', () => {
      if (e.open && EN() >= 1080) alt.querySelectorAll('details').forEach(x => x !== e && (x.open = false));
    });
  }
  addEventListener('pointerdown', ev => {
    if (EN() >= 1080 && !ev.target.closest?.('#alt'))
      alt.querySelectorAll('details[open]').forEach(e => (e.open = false));
  });
  function sigdir() {
    // Kart açılırken dönerek gelir. Dönük hâliyle ölçülürse sığmıyor sanılır, sahne boş yere kalkar
    const o = $('olay'),
      doner = o.getAnimations?.().some(a => a.playState === 'running');
    if (doner) o.style.animation = 'none';
    olc();
    if (doner) o.style.animation = '';
  }
  function olc() {
    const o = $('olay'),
      h = $('orta'),
      st = h.closest('main>div'),
      SIK = ['sik', 'sik2', 'sahnesiz'];
    o.style.zoom = o.style.maxHeight = o.style.overflowY = h.style.minHeight = st.style.minHeight = '';
    st.classList.remove(...SIK);
    if (EN() < 1080 || document.body.offsetWidth < 1080) return;
    document.documentElement.style.setProperty('--pan', $('panel').offsetHeight + 'px');
    const dip = () => scrollY + o.getBoundingClientRect().bottom,
      sinir = innerHeight - alt.offsetHeight - 10,
      tasar = () => dip() > sinir + 1;
    st.style.setProperty(
      'min-height',
      Math.max(300, sinir - scrollY - st.getBoundingClientRect().top) + 'px',
      'important',
    );
    // Kart kaydırmadan sığsın: önce resim kısalır, sonra boşluklar, sonra yazı biraz, sonra seçimler yan yana, en son resim kalkar. Kaydırma son çaredir
    const kucul = (a, z) => {
      for (; tasar() && a >= z - 0.001; a -= 0.03) o.style.zoom = a.toFixed(2);
    };
    if (tasar()) h.style.minHeight = '64px';
    if (tasar()) st.classList.add('sik');
    kucul(0.97, 0.94);
    if (tasar()) {
      st.classList.add('sik2');
      kucul(0.91, 0.88);
    }
    if (tasar()) {
      st.classList.add('sahnesiz');
      h.style.minHeight = '0';
    }
    kucul(0.85, 0.85);
    if (tasar()) {
      const z = +o.style.zoom || 1,
        u = scrollY + o.getBoundingClientRect().top;
      o.style.maxHeight = Math.max(220, sinir - u) / z + 'px';
      o.style.overflowY = 'auto';
      o.scrollTop = 0;
    }
  }
  addEventListener('resize', sigdir);
  $('olay').addEventListener('toggle', sigdir, true);
  document.fonts?.ready.then(sigdir);
  // mevsim dönünce yeni harita eskisinin üstüne yavaşça açılır
  let haritaU = '',
    bekleyen = null;
  const kayitli = k => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return 1;
    }
  };
  function haritaKoy(b, m) {
    const u = haritaYolu(b, m),
      e = tahta.querySelector('.resim');
    if (u === haritaU || !e) return;
    // Oyunu ilk açan önce hikâyeyi izler: harita, hikâyenin resimleriyle yarışmasın
    if (document.readyState !== 'complete' && !kayitli('terkidiyar_intro')) {
      if (!bekleyen) addEventListener('load', () => haritaKoy(...bekleyen), { once: true });
      bekleyen = [b, m];
      return;
    }
    haritaU = u;
    const im = (RES[u] ??= Object.assign(new Image(), { src: u })),
      koy = () => {
        if (haritaU !== u) return;
        const once = e.style.backgroundImage;
        if (once && !AZ && !kapali() && e.dataset.b === b) {
          const k = e.cloneNode();
          k.classList.add('eskires');
          e.after(k);
          k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1600, easing: 'ease-in-out', fill: 'forwards' });
          setTimeout(() => k.remove(), 1650);
        }
        e.dataset.b = b;
        e.style.backgroundImage = `url(${u})`;
      };
    if (im.complete && im.naturalWidth) koy();
    else {
      im.addEventListener('load', koy, { once: true });
      im.addEventListener(
        'error',
        () => {
          if (haritaU === u) e.style.backgroundImage = `url(${haritaYolu(b, 0)})`;
        },
        { once: true },
      );
    }
  }
  // MEVSİM GEÇİŞİ: birkaç iri yaprak, çiçek ya da kar tanesi ekranın önünden geçer. Bir kez, basışa engel olmaz
  let eskiMv = 0;
  const IRI = {
    1: [
      '#f4f8ff',
      '#dbe8fa',
      '<g stroke="C" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0-42V42M-36-21L36 21M-36 21L36-21"/><path stroke-width="3.500" d="M-9-34l9 9 9-9M-9 34l9-9 9 9M-34-9l3-12-12 3M34 9l-3 12 12-3M-34 9l3 12-12-3M34-9l-3-12 12 3"/></g>',
    ],
    2: [
      '#ffc4dc',
      '#fff0f5',
      '<path d="M0-40C26-32 30 8 0 40-30 8-26-32 0-40z" fill="C" stroke="#7a3552" stroke-width="2.500"/><path d="M0-24Q5 4 0 30" fill="none" stroke="#d77fa3" stroke-width="2.500"/>',
    ],
    3: [
      '#c9501f',
      '#e09a2a',
      '<path d="M0-44Q13-26 32-28 24-10 38 4 18 8 12 26 4 20 0 30-4 20-12 26-18 8-38 4-24-10-32-28-13-26 0-44z" fill="C" stroke="#4a1c12" stroke-width="2.500"/><path d="M0-30V46M0-4L20-16M0-4L-20-16" fill="none" stroke="#4a1c12" stroke-width="2.500" stroke-linecap="round"/>',
    ],
  };
  function mevsimGec(m) {
    if (AZ || kapali() || !IRI[m]) return;
    document.getElementById('mevgec')?.remove();
    const e = document.createElement('div'),
      n = EN() < 700 ? 9 : 15,
      [r1, r2, s] = IRI[m],
      kar = m === 1;
    e.id = 'mevgec';
    e.setAttribute('aria-hidden', 'true');
    e.innerHTML = Array.from(
      { length: n },
      (_, i) => `<svg viewBox="-50 -50 100 100">${s.replace(/C(?=")/g, i % 3 ? r1 : r2)}</svg>`,
    ).join('');
    document.body.append(e);
    [...e.children].forEach((v, i) => {
      const x = ((i + 0.5) / n) * EN() * 1.25 - EN() * 0.25,
        b = rn(0.6, 1.5) * (kar ? 0.8 : 1),
        git = EN() * rn(0.12, 0.34),
        don = rn(-300, 300),
        sal = rn(30, 70),
        K = [0, 0.25, 0.5, 0.75, 1].map(u => ({
          transform: `translate(${Math.round(x + git * u + sal * Math.sin(u * 9 + i))}px,${Math.round(-130 + (innerHeight + 260) * u)}px) rotate(${Math.round(don * u)}deg) scale(${b.toFixed(2)})`,
        }));
      v.animate(K, { duration: rn(2300, 3400), delay: rn(0, 900), fill: 'both', easing: 'linear' });
    });
    setTimeout(() => e.remove(), 4400);
  }
  const HAREKET = (window.HAREKET = {
    mevsimGec,
    yuz,
    sigdir,
    haritaKoy,
    tasBoy,
    // derviş yol boyunca yürür
    yuru({ yol, ilk, ucu, tas, basla, adim, durak, gecerli, son }) {
      const kare = tahta.querySelector('.kare.burada'),
        esk = kare?.querySelector('.tas'),
        kw = (kare || tahta.querySelector('.kare')).offsetWidth,
        tw = esk?.offsetWidth || kw * 1.12,
        N = yol.length - 1;
      tahta.querySelector('.gezgin')?.remove();
      if (N < 1 || !W) return son();
      const E = EGRI([ilk, ...yol, ucu]),
        u = [0];
      for (let i = 1; i < E.length; i++) u.push(u[i - 1] + Math.hypot(E[i][0] - E[i - 1][0], E[i][1] - E[i - 1][1]));
      const L = u[u.length - 1],
        T = N * (N > 3 ? 360 : 450) + 260,
        e = document.createElement('span');
      e.className = 'gezgin yuruyen';
      e.style.width = tw + 'px';
      e.innerHTML = `<span class="gz">${tas}</span>`;
      tahta.append(e);
      tepeOlc(e);
      basla();
      let t0 = 0,
        n = 0,
        ad = 0,
        i = 1,
        bitti = false,
        donT = 0,
        yon = 1;
      const gz = e.firstChild,
        bitir = () => {
          if (bitti) return;
          bitti = true;
          e.remove();
          son();
        };
      const yer = s => {
        while (i < E.length - 1 && u[i] < s) i++;
        const o = (s - u[i - 1]) / (u[i] - u[i - 1] || 1);
        return [
          E[i - 1][0] + (E[i][0] - E[i - 1][0]) * o,
          E[i - 1][1] + (E[i][1] - E[i - 1][1]) * o,
          E[i][0] - E[i - 1][0],
        ];
      };
      const f = t => {
        if (bitti) return;
        if (!gecerli()) {
          bitti = true;
          return e.remove();
        }
        t0 ||= t;
        const z = Math.min(1, (t - t0) / T),
          // uzun yürüyüşte baş ve son yumuşar, orta hızlanır
          c = N > 3 ? 0.3 : 0.14,
          h =
            z < c
              ? (z * z) / (2 * c * (1 - c))
              : z > 1 - c
                ? 1 - ((1 - z) * (1 - z)) / (2 * c * (1 - c))
                : (z - c / 2) / (1 - c),
          [x, y, dx] = yer(h * L);
        if (Math.abs(dx) > 1.2) {
          const v = dx < 0 ? -1 : 1;
          // kısa bir kıvrımda dönüp durmasın: yeni yön biraz sürerse döner
          if (v === yon) donT = 0;
          else if (!(donT ||= t) || t - donT > 90 || t === t0) {
            yon = v;
            donT = 0;
            gz.style.transform = v < 0 ? 'scaleX(-1)' : '';
          }
        }
        const [in_, kc] = kucult(y, kw);
        e.style.transform = `translate(${x * kk}px,${(y * H) / 1000 + kw * 0.22 + in_}px) translate(-50%,-100%) scale(${kc})`;
        const a = Math.floor((t - t0) / 230);
        if (a > ad && z < 0.97) {
          ad = a;
          const r = tahta.getBoundingClientRect();
          CANLI.toz(r.left + x * kk, r.top + (y * H) / 1000 + kw * 0.2, 3, 22);
          if (a % 2) adim();
        }
        while (n < N && h * L >= u[Math.min(u.length - 1, (n + 1) * 18)] - 1) {
          n++;
          durak(n);
        }
        if (z < 1) requestAnimationFrame(f);
        else {
          e.classList.remove('yuruyen');
          setTimeout(bitir, 190);
        }
      };
      f(performance.now());
      setTimeout(bitir, T + 900);
    },
    // göz açıp kapayana dek
    tay(a, b, koy, bit) {
      const e = tahta.querySelector('.kare .tas'),
        r = tahta.getBoundingClientRect(),
        isik = p => {
          const x = r.left + p[0] * kk,
            y = r.top + (p[1] * H) / 1000;
          CANLI.halka(x, y, 90);
          CANLI.halka(x, y, 60, '#fff3c4', 0.12);
          CANLI.kivilcim(x, y - 20, 26, 220);
        };
      isik(a);
      e?.animate([{}, { transform: 'translateX(-50%) scale(.12,1.9)', opacity: 0, filter: 'brightness(3)' }], {
        duration: 420,
        easing: 'ease-in',
        fill: 'forwards',
      });
      setTimeout(() => {
        koy();
        isik(b);
        tahta
          .querySelector('.kare .tas')
          ?.animate([{ transform: 'translateX(-50%) scale(.12,1.9)', opacity: 0, filter: 'brightness(3)' }, {}], {
            duration: 480,
            easing: 'cubic-bezier(.2,.9,.3,1.3)',
          });
      }, 460);
      setTimeout(bit, 1080);
    },
    // emin ve hafiye yola düşer
    kos(e, dx) {
      const s = e.querySelector('svg'),
        em = e.classList.contains('emin');
      if (Math.abs(dx) > 0.5) s.style.scale = (em ? dx > 0 : dx < 0) ? '-1 1' : '1 1';
      e.classList.remove('kosan');
      void e.offsetWidth;
      e.classList.add('kosan');
      setTimeout(() => e.classList.remove('kosan'), 1120);
    },
    sahne(o) {
      const b = eski || {};
      eski = o;
      if (!D || b.bol !== o.bol) {
        hazirla(o.bol);
        resim(o.bol);
      }
      if (o.mv) sonMv = o.mv;
      if (mv !== o.mv || b.dus !== o.dus) {
        mv = o.mv;
        if (eskiMv && mv && eskiMv !== mv && b.bol === o.bol && !o.yeni && !b.yeni) {
          mevsimGec(mv);
          setTimeout(() => window.SES?.efekt('mevsim' + mv), 250);
        }
        if (mv) eskiMv = mv;
        ek(mv);
        if (mv) resim(o.bol);
      }
      if (o.ilkSofra && !b.ilkSofra && !AZ) {
        sofraT = performance.now() / 1000 + 0.5;
        const r = tahta.getBoundingClientRect();
        (o.sofra || []).forEach(([x, y], i) =>
          setTimeout(
            () => {
              CANLI.kivilcim(r.left + (x + 60) * kk, r.top + ((y + 20) * H) / 1000, 14, 150);
              if (i % 3 === 0) window.SES?.efekt('cerag');
            },
            500 + i * 385,
          ),
        );
      } else if (!sofra || b.bol !== o.bol) sofraT = -1e4;
      sofra = o.sofra;
      dus = o.dus;
      if (vakit !== o.vakit) {
        vakit = o.vakit;
        gokCiz();
      }
      kor = 'rm'.includes(o.kor) ? o.kor : +o.kor || 0;
      const kutu = $('olay');
      kutu.classList.remove('sahneli');
      if (AZ || !b.an || kapali()) return;
      if (b.dus !== o.dus && !o.yeni && !b.yeni && b.bol === o.bol) kum(o.bol, o.dus ? 1 : -1);
      if (!o.odak || o.an === b.an) return;
      if (o.pir && b.pir !== o.pir) {
        BUYUK.ac({ sure: 3000, ad: o.pir[0] });
        pirGeldi();
      } else if (o.buyuk) BUYUK.ac(o.buyuk);
      if (o.ne === 'kart') {
        kutu.classList.add('sahneli');
        if (o.pir) kutu.classList.add('pirli2');
        else kutu.classList.remove('pirli2');
        $('zem').animate([{ transform: 'scale(1.17)' }, { transform: 'none' }], {
          duration: 1900,
          easing: 'cubic-bezier(.15,.7,.2,1)',
        });
        if (!o.pir && (b.kon !== o.kon || b.dus !== o.dus)) {
          const v = $('dervis');
          v.classList.add('yuruyen');
          v.animate([{ transform: 'translateX(-250px)' }, { transform: 'none' }], {
            duration: 1050,
            easing: 'cubic-bezier(.3,.5,.4,1)',
          });
          clearTimeout(HAREKET.y);
          HAREKET.y = setTimeout(() => v.classList.remove('yuruyen'), 960);
        }
      }
    },
  });
}
