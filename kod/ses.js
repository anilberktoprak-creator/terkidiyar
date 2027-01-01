// Bütün sesler tarayıcıda üretilir: bağlama (Karplus-Strong), bendir, nefir, rüzgâr, efektler
{
  const SENT = [0, 150, 294, 498, 702, 860, 996, 1200, 1350]; // Hüseynî dizisi, dügâhtan sent olarak
  const LA = 196,
    frek = (d, ok = 0) => LA * 2 ** ((SENT[d] + 1200 * ok) / 1200);
  // Her satır 9/8 bir ölçü: [perde, başlangıç, süre] sekizlik olarak
  const OLCULER = [
    [
      [4, 0, 2],
      [4, 2, 1],
      [5, 3, 1],
      [4, 4, 2],
      [3, 6, 1],
      [2, 7, 1],
      [3, 8, 1],
    ],
    [
      [4, 0, 3],
      [3, 3, 1],
      [2, 4, 2],
      [1, 6, 1],
      [2, 7, 2],
    ],
    [
      [3, 0, 2],
      [2, 2, 1],
      [1, 3, 1],
      [2, 4, 1],
      [1, 5, 1],
      [0, 6, 3],
    ],
    [
      [0, 0, 2],
      [1, 2, 1],
      [2, 3, 1],
      [3, 4, 2],
      [2, 6, 1],
      [1, 7, 1],
      [2, 8, 1],
    ],
    [
      [1, 0, 2],
      [2, 2, 1],
      [1, 3, 1],
      [0, 4, 5],
    ],
    [
      [7, 0, 3],
      [6, 3, 1],
      [5, 4, 2],
      [4, 6, 1],
      [5, 7, 1],
      [6, 8, 1],
    ],
    [
      [6, 0, 2],
      [5, 2, 1],
      [4, 3, 1],
      [5, 4, 2],
      [4, 6, 3],
    ],
    [
      [4, 0, 1],
      [5, 1, 1],
      [4, 2, 1],
      [3, 3, 1],
      [2, 4, 2],
      [3, 6, 1],
      [2, 7, 1],
      [1, 8, 1],
    ],
    [
      [2, 0, 2],
      [1, 2, 2],
      [0, 4, 5],
    ],
  ];
  const SIRA = [0, 1, 3, 2, 0, 7, 3, 4, 5, 6, 0, 1, 7, 8];
  let teller = {};
  function tel(c, f) {
    const k = Math.round(f * 10) + '_' + c.sampleRate;
    if (teller[k]) return teller[k];
    const sr = c.sampleRate,
      N = Math.max(2, Math.round(sr / f - 0.5)),
      n = Math.floor(sr * 2.6),
      b = c.createBuffer(1, n, sr),
      y = b.getChannelData(0),
      g = [];
    let p = 0;
    for (let i = 0; i < N; i++) {
      p = 0.45 * p + 0.55 * (Math.random() * 2 - 1);
      g[i] = p;
    }
    const m = Math.floor(N / 7);
    for (let i = 0; i < N; i++) y[i] = g[i] - 0.8 * g[(i + m) % N];
    for (let i = N; i < n; i++) y[i] = 0.9965 * (0.5 * y[i - N] + 0.5 * (i - N - 1 < 0 ? 0 : y[i - N - 1]));
    let t = 0;
    for (let i = 0; i < n; i++) t = Math.max(t, Math.abs(y[i]));
    for (let i = 0; i < n; i++) y[i] *= (Math.min(1, i / 20) * Math.min(1, (n - i) / 2000)) / t;
    return (teller[k] = { b, oran: f / (sr / (N + 0.5)) });
  }
  function cal(c, cikis, f, t, s = 0.3, ince = 1) {
    for (const d of [-3, 4]) {
      const q = c.createBufferSource(),
        v = c.createGain(),
        { b, oran } = tel(c, f);
      q.buffer = b;
      q.playbackRate.value = oran * 2 ** (d / 1200);
      v.gain.value = s * 0.5 * ince;
      q.connect(v).connect(cikis);
      q.start(t + (d > 0 ? 0.006 : 0));
    }
  }
  let gurultu;
  function hisir(c) {
    if (gurultu?.sampleRate === c.sampleRate) return gurultu;
    const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate),
      y = b.getChannelData(0);
    for (let i = 0; i < y.length; i++) y[i] = Math.random() * 2 - 1;
    return (gurultu = b);
  }
  function bendir(c, cikis, t, dum, s) {
    const o = c.createOscillator(),
      v = c.createGain();
    o.frequency.setValueAtTime(dum ? 118 : 240, t);
    o.frequency.exponentialRampToValueAtTime(dum ? 66 : 190, t + 0.12);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s * (dum ? 1 : 0.25), t + 0.006);
    v.gain.exponentialRampToValueAtTime(0.0008, t + (dum ? 0.6 : 0.14));
    o.connect(v).connect(cikis);
    o.start(t);
    o.stop(t + 0.7);
    const h = c.createBufferSource(),
      f = c.createBiquadFilter(),
      w = c.createGain();
    h.buffer = hisir(c);
    f.type = 'bandpass';
    f.frequency.value = dum ? 420 : 1900;
    f.Q.value = 0.8;
    w.gain.setValueAtTime(s * (dum ? 0.22 : 0.3), t);
    w.gain.exponentialRampToValueAtTime(0.0008, t + (dum ? 0.22 : 0.11));
    h.connect(f).connect(w).connect(cikis);
    h.start(t, Math.random() * 3);
    h.stop(t + 0.3);
  }
  function nefir(c, cikis, t, f, sure, s) {
    const v = c.createGain(),
      al = c.createBiquadFilter();
    al.type = 'lowpass';
    al.Q.value = 1.5;
    al.frequency.setValueAtTime(260, t);
    al.frequency.linearRampToValueAtTime(1150, t + sure * 0.45);
    al.frequency.linearRampToValueAtTime(300, t + sure);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + sure * 0.3);
    v.gain.setValueAtTime(s, t + sure * 0.6);
    v.gain.linearRampToValueAtTime(0, t + sure);
    const l = c.createOscillator(),
      lg = c.createGain();
    l.frequency.value = 4.6;
    lg.gain.value = f * 0.006;
    l.connect(lg);
    l.start(t);
    l.stop(t + sure);
    for (const d of [-5, 5]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.detune.value = d;
      o.frequency.setValueAtTime(f * 0.94, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.35);
      lg.connect(o.frequency);
      o.connect(al);
      o.start(t);
      o.stop(t + sure);
    }
    al.connect(v).connect(cikis);
  }
  function oda(c) {
    const n = c.sampleRate * 2.6,
      b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const y = b.getChannelData(k);
      let p = 0;
      for (let i = 0; i < n; i++) {
        p = 0.6 * p + 0.4 * (Math.random() * 2 - 1);
        y[i] = p * (1 - i / n) ** 3.2;
      }
    }
    const r = c.createConvolver();
    r.buffer = b;
    return r;
  }
  const SEKIZ = 0.36,
    OLCU = 9 * SEKIZ;
  // no: baştan kaçıncı ölçü. Önce iki ölçü yalnız dem, sonra ezgi, arada nefes
  function olcu(c, cikis, no, t) {
    const tur = SIRA.length + 4,
      i = no % tur,
      e = i - 2;
    cal(c, cikis, frek(0, -1), t, 0.26);
    cal(c, cikis, frek(4, -1), t + 4 * SEKIZ, 0.13);
    if (i % 2) cal(c, cikis, frek(0, -1), t + 6 * SEKIZ, 0.12);
    if (e >= 0 && e < SIRA.length)
      for (const [p, b, s] of OLCULER[SIRA[e]]) {
        const z = t + b * SEKIZ + (Math.random() - 0.5) * 0.016,
          g = 0.34 + (b === 0 ? 0.08 : 0) + Math.random() * 0.05;
        cal(c, cikis, frek(p), z, g);
        if (s >= 3) {
          cal(c, cikis, frek(p), z + 2 * SEKIZ, 0.14);
          cal(c, cikis, frek(p), z + 2.5 * SEKIZ, 0.1);
        }
        if (s === 2 && Math.random() < 0.3) cal(c, cikis, frek(p + 1), z - 0.05, 0.12);
      }
    if (i >= 2)
      for (const [b, d, s] of [
        [0, 1, 0.34],
        [2, 0, 0.2],
        [4, 1, 0.24],
        [6, 0, 0.2],
        [7, 0, 0.12],
        [8, 0, 0.15],
      ])
        bendir(c, cikis, t + b * SEKIZ, d, s);
    if (i === 0) nefir(c, cikis, t + 0.4, frek(0, -1), OLCU * 1.5, 0.075);
    if (i === SIRA.length + 2) nefir(c, cikis, t + SEKIZ, frek(4, -1), OLCU * 1.4, 0.06);
  }
  // 2. PARÇA: Hicaz dizide 7/8 bir deyiş havası, önce serbest açış
  const HSENT = [0, 114, 384, 498, 702, 816, 996, 1200, 1314, 1584],
    hf = (d, ok = 0) => LA * 2 ** ((HSENT[d] + 1200 * ok) / 1200),
    YDI = 0.235,
    YOLCU = 7 * YDI;
  const H = [
    [
      [4, 0, 3],
      [5, 3, 1],
      [4, 4, 1],
      [3, 5, 2],
    ],
    [
      [2, 0, 2],
      [3, 2, 1],
      [2, 3, 2],
      [1, 5, 2],
    ],
    [
      [2, 0, 3],
      [3, 3, 2],
      [2, 5, 1],
      [1, 6, 1],
    ],
    [
      [1, 0, 2],
      [0, 2, 1],
      [1, 3, 1],
      [0, 4, 3],
    ],
    [
      [7, 0, 3],
      [6, 3, 2],
      [7, 5, 2],
    ],
    [
      [8, 0, 2],
      [7, 2, 1],
      [6, 3, 2],
      [5, 5, 1],
      [6, 6, 1],
    ],
    [
      [5, 0, 3],
      [4, 3, 1],
      [5, 4, 1],
      [4, 5, 2],
    ],
    [
      [3, 0, 2],
      [4, 2, 1],
      [3, 3, 1],
      [2, 4, 1],
      [1, 5, 2],
    ],
    [
      [0, 0, 1],
      [2, 1, 1],
      [3, 2, 1],
      [4, 3, 2],
      [4, 5, 2],
    ],
    [
      [4, 0, 1],
      [5, 1, 1],
      [6, 2, 1],
      [7, 3, 2],
      [6, 5, 1],
      [5, 6, 1],
    ],
  ];
  const HSIRA = [0, 1, 2, 3, 0, 1, 2, 3, 8, 6, 7, 3, 4, 5, 6, 7, 2, 3, 8, 9, 4, 5, 6, 7, 0, 1, 2, 3];
  const ACIS = [
    [4, 0],
    [5, 0.5],
    [4, 0.8],
    [3, 1.5],
    [4, 2],
    [4, 3.2],
    [6, 3.6],
    [7, 4],
    [6, 5.1],
    [5, 5.5],
    [4, 6],
    [3, 7.2],
    [2, 7.6],
    [3, 8],
    [2, 8.5],
    [1, 9],
    [2, 9.7],
    [1, 10.1],
    [0, 10.8],
  ];
  function deyis(c, o, i, t) {
    if (i === 0) {
      for (const b of [0, 3, 6, 9]) cal(c, o, hf(0, -1), t + b, 0.24);
      for (const [d, b] of ACIS) {
        cal(c, o, hf(d), t + b, 0.36);
        if (b % 1 === 0) for (let k = 1; k < 5; k++) cal(c, o, hf(d), t + b + k * 0.13, 0.2 - k * 0.03);
      }
      return 13;
    }
    const e = i - 1,
      n = e % HSIRA.length,
      yogun = e >= 12;
    cal(c, o, hf(0, -1), t, 0.28);
    cal(c, o, hf(4, -1), t + 3 * YDI, 0.18);
    cal(c, o, hf(0, -1), t + 5 * YDI, 0.15);
    for (const [d, b, s] of H[HSIRA[n]]) {
      const z = t + b * YDI + (Math.random() - 0.5) * 0.012;
      cal(c, o, hf(d), z, 0.36 + Math.random() * 0.05);
      if (yogun) cal(c, o, hf(d, -1), z + 0.01, 0.14);
      if (s >= 2) {
        cal(c, o, hf(d), z + YDI, 0.15);
        if (s > 2) cal(c, o, hf(d), z + 1.5 * YDI, 0.11);
      }
      if (s === 2 && Math.random() < 0.35) cal(c, o, hf(Math.min(9, d + 1)), z - 0.05, 0.13);
    }
    if (e >= 4)
      for (const [b, d, s] of [
        [0, 1, 0.3],
        [2, 0, 0.13],
        [3, 1, 0.2],
        [5, 0, 0.2],
        [6, 0, 0.1],
      ])
        bendir(c, o, t + b * YDI, d, s * (yogun ? 1.15 : 0.85));
    return YOLCU;
  }
  // 3. PARÇA: halka zikri. Ağır başlar, bendirler katlanır, hızlanır, sonunda durulur
  function def(c, o, t, dum, s, f = 1) {
    const q = c.createOscillator(),
      v = c.createGain();
    q.frequency.setValueAtTime((dum ? 104 : 265) * f, t);
    q.frequency.exponentialRampToValueAtTime((dum ? 58 : 205) * f, t + 0.16);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s * (dum ? 1 : 0.26), t + 0.004);
    v.gain.exponentialRampToValueAtTime(0.0008, t + (dum ? 0.85 : 0.16));
    q.connect(v).connect(o);
    q.start(t);
    q.stop(t + 0.9);
    for (const [ff, qq, g, u] of dum
      ? [
          [380, 0.9, 0.3, 0.16],
          [1500, 0.6, 0.085, 0.5],
        ]
      : [
          [2300, 0.9, 0.42, 0.09],
          [5200, 0.8, 0.12, 0.05],
        ]) {
      const h = c.createBufferSource(),
        b = c.createBiquadFilter(),
        w = c.createGain();
      h.buffer = hisir(c);
      b.type = 'bandpass';
      b.frequency.value = ff * f;
      b.Q.value = qq;
      w.gain.setValueAtTime(s * g, t);
      w.gain.exponentialRampToValueAtTime(0.0006, t + u);
      h.connect(b).connect(w).connect(o);
      h.start(t, Math.random() * 3);
      h.stop(t + u + 0.05);
    }
  }
  function zil(c, o, t, s, u = 1.6) {
    const h = c.createBufferSource(),
      b = c.createBiquadFilter(),
      w = c.createGain();
    h.buffer = hisir(c);
    b.type = 'highpass';
    b.frequency.value = 6200;
    w.gain.setValueAtTime(s, t);
    w.gain.exponentialRampToValueAtTime(0.0005, t + u);
    h.connect(b).connect(w).connect(o);
    h.start(t, Math.random() * 2);
    h.stop(t + u);
    for (const f of [3127, 4211, 5333]) {
      const q = c.createOscillator(),
        v = c.createGain();
      q.frequency.value = f;
      v.gain.setValueAtTime(s * 0.05, t);
      v.gain.exponentialRampToValueAtTime(0.0004, t + u * 0.8);
      q.connect(v).connect(o);
      q.start(t);
      q.stop(t + u);
    }
  }
  // kalabalığın nefesi: sözsüz, kalın bir “hû”
  function nefes(c, o, t, u, s, f = LA / 2) {
    const a = c.createBiquadFilter(),
      b = c.createBiquadFilter(),
      v = c.createGain();
    a.type = b.type = 'bandpass';
    a.frequency.value = 310;
    a.Q.value = 3.5;
    b.frequency.value = 760;
    b.Q.value = 5;
    const bg = c.createGain();
    bg.gain.value = 0.35;
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + u * 0.18);
    v.gain.setValueAtTime(s, t + u * 0.45);
    v.gain.linearRampToValueAtTime(0, t + u);
    a.connect(v);
    b.connect(bg).connect(v);
    v.connect(o);
    for (const [m, d] of [
      [1, -14],
      [1, 9],
      [1, 3],
      [2, -6],
      [0.5, 5],
    ]) {
      const q = c.createOscillator();
      q.type = 'sawtooth';
      q.detune.value = d + Math.random() * 8 - 4;
      q.frequency.setValueAtTime(f * m * 1.03, t);
      q.frequency.linearRampToValueAtTime(f * m, t + u * 0.25);
      q.connect(a);
      q.connect(b);
      q.start(t);
      q.stop(t + u + 0.02);
    }
    const h = c.createBufferSource(),
      g = c.createGain();
    h.buffer = hisir(c);
    g.gain.value = 0.5;
    h.connect(g).connect(a);
    h.start(t, Math.random() * 2);
    h.stop(t + u);
  }
  function ney(c, o, t, u, f, s) {
    const q = c.createOscillator(),
      q2 = c.createOscillator(),
      v = c.createGain(),
      g2 = c.createGain(),
      l = c.createOscillator(),
      lg = c.createGain();
    q.type = 'triangle';
    q.frequency.setValueAtTime(f * 0.97, t);
    q.frequency.linearRampToValueAtTime(f, t + 0.12);
    q2.frequency.value = f * 2;
    g2.gain.value = 0.22;
    l.frequency.value = 5.1;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(f * 0.008, t + u * 0.6);
    l.connect(lg);
    lg.connect(q.frequency);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + 0.16);
    v.gain.setValueAtTime(s * 0.9, t + u * 0.75);
    v.gain.linearRampToValueAtTime(0, t + u);
    q.connect(v);
    q2.connect(g2).connect(v);
    v.connect(o);
    const h = c.createBufferSource(),
      b = c.createBiquadFilter(),
      w = c.createGain();
    h.buffer = hisir(c);
    b.type = 'bandpass';
    b.frequency.value = f * 3;
    b.Q.value = 2;
    w.gain.value = 0.16;
    h.connect(b).connect(w).connect(v);
    for (const x of [q, q2, l, h]) x.start(t);
    for (const x of [q, q2, l, h]) x.stop(t + u);
  }
  const ZB = 64,
    zbpm = i => (i < 8 ? 62 : i < 56 ? 62 + ((i - 8) / 48) * 70 : i < 60 ? 132 : 132 - (i - 59) * 16),
    NEYE = [
      [4, 0, 3],
      [5, 3, 1],
      [4, 4, 4],
      [3, 0, 2],
      [2, 2, 2],
      [3, 4, 1],
      [2, 5, 1],
      [1, 6, 2],
      [4, 0, 2],
      [7, 2, 3],
      [6, 5, 1],
      [5, 6, 2],
      [4, 0, 4],
      [2, 4, 2],
      [0, 6, 2],
    ];
  function zikir(c, o, i, t) {
    const b = 60 / zbpm(i),
      e = b / 2,
      g = Math.min(1, 0.5 + i / 50);
    const P = [
      [0, 1, 0.62],
      [2, 0, 0.3],
      [3, 0, 0.34],
      [4, 1, 0.52],
      [6, 0, 0.36],
    ];
    for (const [k, d, s] of P) def(c, o, t + k * e, d, s * g);
    if (i >= 6)
      for (const [k, d, s] of [
        [1, 0, 0.12],
        [5, 0, 0.14],
        [7, 0, 0.17],
      ])
        def(c, o, t + k * e, d, s * g, 1.12);
    if (i >= 16)
      for (const [k, d, s] of [
        [0, 1, 0.3],
        [1.5, 0, 0.12],
        [2.5, 0, 0.12],
        [4, 1, 0.26],
        [5.5, 0, 0.13],
        [6.5, 0, 0.13],
        [7.5, 0, 0.15],
      ])
        def(c, o, t + k * e, d, s * g, 0.86);
    if (i >= 32 && i < 60)
      for (let k = 0; k < 16; k++) def(c, o, t + (k * e) / 2, 0, (k % 4 === 0 ? 0.13 : k % 2 ? 0.05 : 0.085) * g, 1.55);
    if (i % 4 === 0) zil(c, o, t, 0.05 + 0.05 * g);
    if (i >= 24 && i < 60) zil(c, o, t + 4 * e, 0.045, 0.5);
    if (i >= 40 && i < 60) for (const k of [2, 6]) zil(c, o, t + k * e, 0.03, 0.22);
    if (i >= 4) {
      const s = 0.16 + 0.12 * g;
      nefes(c, o, t, b * (i < 30 ? 1.7 : 0.85), s);
      nefes(c, o, t + 2 * b, b * (i < 30 ? 1.7 : 0.85), s * 0.85, i % 4 === 3 ? (LA / 2) * 2 ** (-2 / 12) : LA / 2);
      if (i >= 30 && i < 60) {
        nefes(c, o, t + b, b * 0.7, s * 0.7);
        nefes(c, o, t + 3 * b, b * 0.7, s * 0.7);
      }
    }
    const nb = i % 16;
    if ((i < 16 && i >= 2 && nb < 12) || (i >= 20 && i < 30)) {
      const L = NEYE.slice((i % 5) * 3, (i % 5) * 3 + 3);
      for (const [d, k, u] of L) ney(c, o, t + k * e, u * e * 1.05, hf(d, 0), 0.07);
    }
    return 4 * b;
  }
  // YENİ SESLER: zurna, kemane, dem, kervan çanı
  const dizi =
    S =>
    (d, ok = 0) => {
      const n = S.length,
        k = Math.floor(d / n);
      return LA * 2 ** ((S[d - k * n] + 1200 * (ok + k)) / 1200);
    };
  const US = dizi([0, 150, 294, 498, 702, 792, 996]),
    SB = dizi([0, 150, 294, 392, 702, 792, 996]),
    NH = dizi([0, 204, 294, 498, 702, 792, 996]),
    HU = dizi([0, 150, 294, 498, 702, 860, 996]);
  function titre(c, q, f, t, u, hiz, der) {
    const l = c.createOscillator(),
      g = c.createGain();
    l.frequency.value = hiz;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(f * der, t + Math.min(u * 0.7, 0.5));
    l.connect(g).connect(q);
    l.start(t);
    l.stop(t + u + 0.05);
  }
  function zurna(c, o, t, u, f, s, sus) {
    const a = c.createBiquadFilter(),
      b = c.createBiquadFilter(),
      v = c.createGain(),
      lp = c.createBiquadFilter();
    a.type = 'peaking';
    a.frequency.value = 1250;
    a.Q.value = 1.6;
    a.gain.value = 13;
    b.type = 'peaking';
    b.frequency.value = 2700;
    b.Q.value = 2;
    b.gain.value = 8;
    lp.type = 'lowpass';
    lp.frequency.value = 4300;
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + 0.018);
    v.gain.setValueAtTime(s * 0.86, t + u * 0.8);
    v.gain.linearRampToValueAtTime(0, t + u);
    for (const [m, d, g] of [
      [1, -4, 0.5],
      [1, 6, 0.5],
      [2, 0, 0.18],
    ]) {
      const q = c.createOscillator(),
        k = c.createGain();
      q.type = 'sawtooth';
      q.detune.value = d;
      k.gain.value = g;
      if (sus && m === 1) {
        q.frequency.setValueAtTime(sus, t);
        q.frequency.setValueAtTime(sus, t + 0.045);
        q.frequency.linearRampToValueAtTime(f, t + 0.07);
      } else {
        q.frequency.setValueAtTime(f * m * 0.965, t);
        q.frequency.linearRampToValueAtTime(f * m, t + 0.035);
      }
      if (u > 0.35) titre(c, q.frequency, f * m, t, u, 6.2, 0.011);
      q.connect(k).connect(a);
      q.start(t);
      q.stop(t + u + 0.03);
    }
    a.connect(b).connect(lp).connect(v).connect(o);
  }
  function kemane(c, o, t, u, f, s, once) {
    const g = c.createBiquadFilter(),
      b = c.createBiquadFilter(),
      v = c.createGain();
    g.type = 'lowpass';
    g.frequency.setValueAtTime(900, t);
    g.frequency.linearRampToValueAtTime(2100, t + u * 0.4);
    g.frequency.linearRampToValueAtTime(1000, t + u);
    b.type = 'peaking';
    b.frequency.value = 520;
    b.Q.value = 2;
    b.gain.value = 7;
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + Math.min(0.22, u * 0.3));
    v.gain.setValueAtTime(s, t + u * 0.7);
    v.gain.linearRampToValueAtTime(0, t + u + 0.12);
    for (const d of [-6, 5]) {
      const q = c.createOscillator();
      q.type = 'sawtooth';
      q.detune.value = d;
      q.frequency.setValueAtTime(once || f * 0.97, t);
      q.frequency.exponentialRampToValueAtTime(f, t + (once ? 0.16 : 0.08));
      titre(c, q.frequency, f, t + 0.1, u, 5.4, 0.009);
      q.connect(g);
      q.start(t);
      q.stop(t + u + 0.15);
    }
    const h = c.createBufferSource(),
      w = c.createGain(),
      y = c.createBiquadFilter();
    h.buffer = hisir(c);
    y.type = 'bandpass';
    y.frequency.value = f * 4;
    y.Q.value = 1.2;
    w.gain.value = 0.05;
    h.connect(y).connect(w).connect(v);
    h.start(t, Math.random());
    h.stop(t + u);
    g.connect(b).connect(v).connect(o);
  }
  function dem(c, o, t, u, f, s) {
    const v = c.createGain(),
      l = c.createBiquadFilter();
    l.type = 'lowpass';
    l.frequency.setValueAtTime(240, t);
    l.frequency.linearRampToValueAtTime(700, t + u * 0.5);
    l.frequency.linearRampToValueAtTime(240, t + u);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(s, t + u * 0.3);
    v.gain.setValueAtTime(s, t + u * 0.65);
    v.gain.linearRampToValueAtTime(0, t + u);
    for (const [m, d] of [
      [1, -5],
      [1, 6],
      [1.5, 2],
      [2, -3],
    ]) {
      const q = c.createOscillator(),
        k = c.createGain();
      q.type = 'triangle';
      q.detune.value = d;
      q.frequency.value = f * m;
      k.gain.value = m === 1 ? 0.5 : 0.2;
      q.connect(k).connect(l);
      q.start(t);
      q.stop(t + u + 0.02);
    }
    l.connect(v).connect(o);
  }
  function can(c, o, t, f, s) {
    for (const [m, g, u] of [
      [1, 1, 2.2],
      [2.74, 0.45, 1.1],
      [5.2, 0.2, 0.5],
    ]) {
      const q = c.createOscillator(),
        v = c.createGain();
      q.frequency.value = f * m;
      v.gain.setValueAtTime(0, t);
      v.gain.linearRampToValueAtTime(s * g, t + 0.004);
      v.gain.exponentialRampToValueAtTime(0.0004, t + u);
      q.connect(v).connect(o);
      q.start(t);
      q.stop(t + u + 0.02);
    }
  }
  const oyna = t => t + (Math.random() - 0.5) * 0.014;
  // 4. PARÇA: Teber düğünü. Davul, bir zurna söyler, öbürü dem tutar; ikinci dönüşte hızlanır
  const TD = [
    [
      [4, 0, 1],
      [4, 1, 1],
      [5, 2, 1],
      [4, 3, 1],
      [3, 4, 1],
      [2, 5, 1],
      [3, 6, 2],
    ],
    [
      [2, 0, 1],
      [3, 1, 1],
      [4, 2, 1],
      [3, 3, 1],
      [2, 4, 1],
      [1, 5, 1],
      [2, 6, 2],
    ],
    [
      [1, 0, 1],
      [2, 1, 1],
      [3, 2, 1],
      [2, 3, 1],
      [1, 4, 1],
      [0, 5, 1],
      [1, 6, 2],
    ],
    [
      [0, 0, 1],
      [2, 1, 1],
      [1, 2, 1],
      [0, 3, 1],
      [0, 4, 4],
    ],
    [
      [7, 0, 2],
      [7, 2, 1],
      [8, 3, 1],
      [7, 4, 1],
      [6, 5, 1],
      [5, 6, 2],
    ],
    [
      [6, 0, 1],
      [7, 1, 1],
      [6, 2, 1],
      [5, 3, 1],
      [4, 4, 1],
      [5, 5, 1],
      [4, 6, 2],
    ],
    [
      [4, 0, 0.5],
      [5, 0.5, 0.5],
      [4, 1, 0.5],
      [3, 1.5, 0.5],
      [4, 2, 2],
      [2, 4, 0.5],
      [3, 4.5, 0.5],
      [2, 5, 0.5],
      [1, 5.5, 0.5],
      [2, 6, 2],
    ],
    [
      [3, 0, 1],
      [2, 1, 0.5],
      [1, 1.5, 0.5],
      [2, 2, 1],
      [1, 3, 1],
      [0, 4, 3],
    ],
  ];
  const TS = [-1, -1, 0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 2, 3, 4, 5, 6, 7, -1, -1, 6, 7, 6, 7, 4, 5, 2, 3, 0, 1, 2, 3];
  function dugun(c, o, i, t) {
    const n = TS.length,
      tur = Math.floor(i / n),
      k = TS[i % n],
      e = 0.232 - 0.022 * tur - (0.012 * (i % n)) / n,
      D = (b, d, s, f = 0.82) => def(c, o, oyna(t + b * e), d, s, f);
    if (i === n * 3) {
      D(0, 1, 0.8);
      zurna(c, o, t, 2.6, HU(0, 1), 0.1);
      return 3.4;
    }
    for (const [b, d, s] of k < 0
      ? [
          [0, 1, 0.72],
          [1, 0, 0.2],
          [1.5, 0, 0.16],
          [2, 1, 0.5],
          [3, 0, 0.3],
          [4, 1, 0.66],
          [5, 1, 0.4],
          [6, 0, 0.32],
          [6.5, 0, 0.2],
          [7, 0, 0.36],
        ]
      : [
          [0, 1, 0.66],
          [1.5, 0, 0.17],
          [2, 0, 0.26],
          [3, 1, 0.42],
          [4, 1, 0.52],
          [5, 0, 0.18],
          [6, 0, 0.3],
          [7, 0, 0.2],
        ])
      D(b, d, s);
    for (let q = 0; q < 8; q++) def(c, o, oyna(t + (q + 0.5) * e), 0, tur ? 0.09 : 0.055, 1.9);
    zurna(c, o, t, 8 * e * 0.99, HU(0, 0), k < 0 ? 0.02 : 0.028);
    if (k >= 0)
      for (const [d, b, u] of TD[k]) {
        const f = HU(d, 1);
        zurna(c, o, oyna(t + b * e), u * e * 0.94, f, 0.085, u >= 1 && Math.random() < 0.4 ? HU(d + 1, 1) : 0);
      }
    return 8 * e;
  }
  // 5. PARÇA: Heyhat. Ölçüsüz ney, dem ve uzak bir yürek; saba dizide
  const HY = [
      [
        [0, 0.6, 2.6],
        [1, 3.3, 0.5],
        [2, 3.8, 2.4],
        [1, 6.3, 0.4],
        [0, 6.8, 2.6],
      ],
      [
        [2, 0.4, 1.2],
        [3, 1.7, 2.8],
        [2, 4.6, 0.4],
        [1, 5, 0.5],
        [2, 5.6, 2.2],
        [0, 8, 1.6],
      ],
      [
        [4, 0.5, 2.4],
        [3, 3, 0.6],
        [2, 3.6, 0.5],
        [3, 4.2, 2.6],
        [2, 7, 0.4],
        [1, 7.4, 2],
      ],
      [
        [7, 0.4, 3],
        [6, 3.5, 0.5],
        [5, 4, 0.5],
        [4, 4.5, 2.4],
        [3, 7.1, 0.5],
        [2, 7.6, 1.8],
      ],
      [
        [5, 0.6, 0.5],
        [4, 1.1, 2],
        [3, 3.2, 0.5],
        [2, 3.8, 0.5],
        [1, 4.4, 0.6],
        [0, 5.1, 4.2],
      ],
      [
        [1, 0.4, 0.5],
        [0, 1, 4],
        [7, 5.6, 0.25],
        [8, 5.9, 2.2],
        [7, 8.2, 1.4],
      ],
    ],
    HYS = [-1, 0, 1, -1, 2, 1, 4, 3, 2, -1, 5, 3, 2, 1, 4, 0, -1];
  function heyhat(c, o, i, t) {
    const k = HYS[i % HYS.length],
      u = 10;
    dem(c, o, t, u + 2, SB(0, -1), 0.17);
    if (i % 3 === 2) dem(c, o, t + 3, u - 1, SB(3, -1), 0.07);
    for (const b of [0, 0.42, 5, 5.42]) def(c, o, t + b, 1, b % 1 ? 0.13 : 0.2, 0.62);
    if (k >= 0) for (const [d, b, w] of HY[k]) ney(c, o, t + b, w * 1.06, SB(d), 0.1);
    for (let q = 0; q < (k < 0 ? 7 : 3); q++)
      cal(c, o, SB([0, 2, 3, 4, 7, 9][(Math.random() * 6) | 0], 1), t + Math.random() * u, 0.07 + Math.random() * 0.06);
    if (k < 0) {
      nefes(c, o, t + 2, 4.5, 0.06, SB(0, -1));
      cal(c, o, SB(0, -1), t + 0.2, 0.3);
      cal(c, o, SB(4, -1), t + 1.1, 0.2);
      cal(c, o, SB(0), t + 2, 0.2);
    }
    return u;
  }
  // 6. PARÇA: Munzur. Parmakla çalınan bağlama, 10/8 (3+2+2+3), üstünde su
  const MZ = [
      [
        [4, 0, 3],
        [3, 3, 2],
        [4, 5, 2],
        [5, 7, 3],
      ],
      [
        [4, 0, 3],
        [3, 3, 1],
        [2, 4, 1],
        [3, 5, 2],
        [2, 7, 3],
      ],
      [
        [2, 0, 3],
        [1, 3, 2],
        [2, 5, 1],
        [3, 6, 1],
        [2, 7, 3],
      ],
      [
        [1, 0, 2],
        [2, 2, 1],
        [1, 3, 2],
        [0, 5, 5],
      ],
      [
        [7, 0, 3],
        [6, 3, 2],
        [5, 5, 2],
        [6, 7, 3],
      ],
      [
        [5, 0, 3],
        [4, 3, 1],
        [5, 4, 1],
        [4, 5, 2],
        [3, 7, 3],
      ],
      [
        [4, 0, 1],
        [3, 1, 1],
        [2, 2, 1],
        [3, 3, 2],
        [1, 5, 2],
        [2, 7, 3],
      ],
      [
        [1, 0, 3],
        [0, 3, 2],
        [-1, 5, 2],
        [0, 7, 3],
      ],
    ],
    MZS = [-1, -1, 0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 6, 3, 4, 5, 6, 7, -1, 0, 1, 2, 3, 4, 5, 6, 7, -1],
    PR = [0, 4, 7, 4, 7, 2, 4, 7, 4, 2];
  function munzur(c, o, i, t) {
    const E = 0.215,
      n = MZS.length,
      k = MZS[i % n],
      dol = i >= 10,
      B = k === 2 || k === 6 ? 3 : k === 3 || k === 7 ? 0 : k === 4 ? 4 : 0;
    PR.forEach((d, b) =>
      cal(
        c,
        o,
        US(b === 0 || b === 5 ? B : d + (B === 3 ? -1 : 0), b === 0 || b === 5 ? -1 : 0),
        oyna(t + b * E),
        b === 0 ? 0.3 : b === 5 ? 0.2 : 0.085 + 0.03 * (b % 2),
      ),
    );
    if (k >= 0)
      for (const [d, b, u] of MZ[k]) {
        cal(c, o, US(d, 1), oyna(t + b * E), 0.3);
        if (u >= 3 && Math.random() < 0.5)
          (cal(c, o, US(d + 1, 1), t + (b + 1.5) * E, 0.09), cal(c, o, US(d, 1), t + (b + 2) * E, 0.13));
        if (dol) ney(c, o, t + b * E, u * E * 1.03, US(d, 1), 0.04);
      }
    if (i >= 6)
      for (const [b, d, s] of [
        [0, 1, 0.24],
        [3, 0, 0.1],
        [5, 1, 0.15],
        [7, 0, 0.12],
        [9, 0, 0.07],
      ])
        bendir(c, o, t + b * E, d, s);
    for (let q = 0; q < 3; q++)
      cal(
        c,
        o,
        US([7, 9, 11, 13][(Math.random() * 4) | 0], 1),
        t + Math.random() * 10 * E,
        0.025 + Math.random() * 0.03,
      );
    if (k < 0) ney(c, o, t + 0.2, 8 * E, US(i % n === 0 ? 0 : 4), 0.07);
    return 10 * E;
  }
  // 7. PARÇA: Kar geçidi. Kemane, kalın tel, kervanın çanı; ağır 4/4
  const KG = [
      [
        [4, 0, 3],
        [5, 3, 1],
        [4, 4, 2],
        [3, 6, 2],
      ],
      [
        [2, 0, 3],
        [3, 3, 1],
        [4, 4, 4],
      ],
      [
        [3, 0, 2],
        [2, 2, 2],
        [1, 4, 3],
        [2, 7, 1],
      ],
      [
        [0, 0, 6],
        [1, 6, 1],
        [2, 7, 1],
      ],
      [
        [7, 0, 4],
        [6, 4, 1],
        [7, 5, 1],
        [5, 6, 2],
      ],
      [
        [4, 0, 3],
        [3, 3, 1],
        [5, 4, 3],
        [4, 7, 1],
      ],
      [
        [3, 0, 2],
        [4, 2, 1],
        [3, 3, 1],
        [2, 4, 2],
        [1, 6, 2],
      ],
      [
        [2, 0, 1],
        [1, 1, 1],
        [0, 2, 6],
      ],
    ],
    KGS = [-1, 0, 1, 2, 3, 0, 1, 6, 7, 4, 5, 2, 3, 4, 5, 6, 7, -1, 0, 1, 6, 7],
    KB = [0, 2, 3, 0, 0, 3, 4, 0];
  let ks = 0;
  function kar(c, o, i, t) {
    const E = 0.46,
      k = KGS[i % KGS.length],
      B = k < 0 ? 0 : KB[k];
    cal(c, o, NH(B, -1), t, 0.34);
    cal(c, o, NH(B + 4, -1), t + 2 * E, 0.15);
    cal(c, o, NH(B + 2), t + 3 * E, 0.11);
    cal(c, o, NH(B, -1), t + 4 * E, 0.24);
    cal(c, o, NH(B + 4), t + 6 * E, 0.12);
    for (const b of [0, 3, 4, 7])
      if (Math.random() < 0.85) can(c, o, t + b * E + Math.random() * 0.05, b % 4 ? 1046 : 784, b % 4 ? 0.022 : 0.034);
    if (i > 2) {
      bendir(c, o, t, 1, 0.26);
      bendir(c, o, t + 3 * E, 0, 0.09);
      bendir(c, o, t + 4 * E, 1, 0.17);
      bendir(c, o, t + 7 * E, 0, 0.08);
    }
    if (k < 0) {
      dem(c, o, t, 8 * E, NH(0, -1), 0.12);
      ks = 0;
    } else
      for (const [d, b, u] of KG[k]) {
        const f = NH(d);
        kemane(c, o, t + b * E, u * E, f, 0.085, ks);
        if (i >= 13) kemane(c, o, t + b * E + 0.02, u * E, f / 2, 0.04, ks / 2);
        ks = f;
      }
    return 8 * E;
  }
  // resim: müzik penceresindeki kare, gorseller/ içinden
  const PARCALAR = [
    {
      ad: 'Yol havası',
      resim: 'sahne_yol',
      ne: 'Bağlama, 9/8',
      dosya: 'sesler/muzik_yol.mp3',
      dg: 1,
      n: 36,
      f: (c, o, i, t) => {
        olcu(c, o, i, t);
        return OLCU;
      },
    },
    {
      ad: 'Dem deyişi',
      resim: 'sahne_tekke',
      ne: 'Bağlama, 7/8',
      dosya: 'sesler/muzik_deyis.mp3',
      dg: 1,
      n: 1 + HSIRA.length * 2,
      f: deyis,
    },
    {
      ad: 'Halka zikri',
      resim: 'sahne_sedir',
      ne: 'Bendir ve nefes',
      dosya: 'sesler/muzik_zikir.mp3',
      dg: 1,
      n: ZB + 1,
      f: (c, o, i, t) =>
        i < ZB ? zikir(c, o, i, t) : (def(c, o, t, 1, 0.7), zil(c, o, t, 0.12, 3), nefes(c, o, t, 3, 0.2), 4.5),
    },
    {
      ad: 'Teber düğünü',
      resim: 'sahne_oba',
      ne: 'Davul, zurna',
      dosya: 'sesler/muzik_dugun.mp3',
      dg: 0.93,
      n: TS.length * 3 + 1,
      f: dugun,
      g: 0.6,
    },
    {
      ad: 'Heyhat',
      resim: 'sahne_ruya',
      ne: 'Ney ve dem',
      dosya: 'sesler/muzik_dus.mp3',
      atla: 5,
      dg: 0.84,
      n: HYS.length,
      f: heyhat,
      g: 1.15,
    },
    {
      ad: 'Munzur',
      bol: 'dersim',
      resim: 'sahne_su',
      ne: 'Bağlama, 10/8',
      dosya: 'sesler/muzik_uzak.mp3',
      dg: 1,
      n: MZS.length * 2,
      f: munzur,
      g: 1.35,
    },
    {
      ad: 'Kar geçidi',
      resim: 'sahne_kar',
      ne: 'Kemane, çan',
      dosya: 'sesler/muzik_kis.mp3',
      dg: 1,
      n: KGS.length * 2,
      f: kar,
      g: 1.1,
    },
    // DOSYADAN ÇALANLAR: kayıtlı parçalar. yer: hangi ekranın müziği, don: başa dönerken sonla başın üst üste bindiği saniye
    {
      ad: 'Taş odada semah',
      resim: 'sahne_direk',
      ne: 'Ana ekran',
      yer: 'ana',
      dosya: 'sesler/muzik_ana.mp3',
      don: 4,
      n: 1,
      g: 1.04,
    },
    {
      ad: 'Ocak başı',
      resim: 'sahne_ocak',
      ne: 'Giriş hikâyesi',
      yer: 'hikaye',
      dosya: 'sesler/muzik_hikaye.mp3',
      don: 4.5,
      n: 1,
      g: 1.04,
    },
    {
      ad: 'Kapıda biri var',
      resim: 'sahne_kadi',
      ne: 'Kadı ya da emin',
      yer: 'gerilim',
      dosya: 'sesler/muzik_gerilim.mp3',
      don: 2.5,
      n: 1,
      g: 0.93,
    },
    {
      ad: 'Divan önünde',
      resim: 'sahne_kale',
      ne: 'İstanbul finali',
      yer: 'final',
      dosya: 'sesler/muzik_final.mp3',
      don: 4,
      n: 1,
      g: 1.1,
    },
    // 1.1: DİYARLARIN VE SONLARIN MÜZİĞİ. bol: karışık çalarken yalnız o diyarda çıkar. Yenileri hep sona eklenir, kayıtlı sıra bozulmasın
    {
      ad: 'Göç yolu',
      resim: 'muzik_maras',
      ne: 'Maraş diyarı',
      bol: 'maras',
      dosya: 'sesler/muzik_maras.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Ters akan su',
      resim: 'muzik_antakya',
      ne: 'Antakya diyarı',
      bol: 'antakya',
      dosya: 'sesler/muzik_antakya.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Meram',
      resim: 'muzik_konya',
      ne: 'Konya diyarı',
      bol: 'konya',
      dosya: 'sesler/muzik_konya.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Yıldız Dağı',
      resim: 'muzik_sivas',
      ne: 'Sivas diyarı',
      bol: 'sivas',
      dosya: 'sesler/muzik_sivas.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Bozkır ocağı',
      resim: 'muzik_kirsehir',
      ne: 'Kırşehir diyarı',
      bol: 'kirsehir',
      dosya: 'sesler/muzik_kirsehir.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Çarşı kepengi',
      resim: 'muzik_ankara',
      ne: 'Ankara diyarı',
      bol: 'ankara',
      dosya: 'sesler/muzik_ankara.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Işıklar',
      resim: 'muzik_seyitgazi',
      ne: 'Seyitgazi diyarı',
      bol: 'seyitgazi',
      dosya: 'sesler/muzik_seyitgazi.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Sedir gölgesi',
      resim: 'muzik_elmali',
      ne: 'Elmalı diyarı',
      bol: 'elmali',
      dosya: 'sesler/muzik_elmali.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Taş oda',
      resim: 'muzik_zindan',
      ne: 'Zindan ve açlık',
      yer: 'zindan',
      don: 5,
      dosya: 'sesler/muzik_zindan.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Yol burada bitti',
      resim: 'muzik_agit',
      ne: 'Yarıda kalan yol',
      yer: 'agit',
      don: 4,
      dosya: 'sesler/muzik_agit.mp3',
      n: 1,
      g: 1,
    },
    {
      ad: 'Menzil',
      resim: 'muzik_menzil',
      ne: 'Varılan yol',
      yer: 'menzil',
      don: 4,
      dosya: 'sesler/muzik_menzil.mp3',
      n: 1,
      g: 1,
    },
  ];
  // KISA SESLER: dosyası olan dosyadan çalar, olmayan ya da yüklenemeyen eskisi gibi tarayıcıda üretilir. [dosya, seviye]
  const EFK = {
      zar: ['sesler/ses_zar.mp3', 0.9],
      adim: ['sesler/ses_adim.mp3', 0.55],
      tik: ['sesler/ses_tik.mp3', 0.4],
      // zarın ikinci ve üçüncü sekişi: aynı tahta tık, daha kısık ve biraz tiz
      tikir: ['sesler/ses_tik.mp3', 0.2, 1.25],
      tikir2: ['sesler/ses_tik.mp3', 0.11, 1.45],
      kart: ['sesler/ses_kart.mp3', 0.6],
      cerag: ['sesler/ses_cerag.mp3', 0.45],
      tuttu: ['sesler/ses_tuttu.mp3', 0.5],
      olmadi: ['sesler/ses_olmadi.mp3', 0.55],
      dolu: ['sesler/ses_dolu.mp3', 0.55],
      bos: ['sesler/ses_bos.mp3', 0.45],
      nefir: ['sesler/ses_nefir.mp3', 0.5],
      pir: ['sesler/ses_pir.mp3', 0.45],
      dus: ['sesler/ses_dus_gecis.mp3', 0.6],
      sema: ['sesler/ses_sema.mp3', 0.6],
      akce: ['sesler/ses_akce.mp3', 0.45],
      kapi: ['sesler/ses_kapi.mp3', 0.55],
    },
    efb = {};
  function efkYukle() {
    const yuk = {};
    for (const a in EFK)
      if (!efb[a]) {
        const u = EFK[a][0];
        (yuk[u] ??= fetch(u)
          .then(r => {
            if (!r.ok) throw 0;
            return r.arrayBuffer();
          })
          .then(b => new Promise((f, h) => c.decodeAudioData(b, f, h))))
          .then(b => (efb[a] = b))
          .catch(() => {});
      }
  }
  // Açılmış bir parça bellekte 60 MB tutar: bilgisayar öncekini de saklar, telefon yalnız çalanı
  const bellek = {},
    SAKLA = matchMedia('(pointer: coarse)').matches || navigator.deviceMemory <= 4 ? 0 : 1;
  function yukle_(p) {
    const L = Object.keys(bellek);
    if (!bellek[p.dosya] && L.length > SAKLA) delete bellek[L[0]];
    return (bellek[p.dosya] ??= fetch(p.dosya)
      .then(r => {
        if (!r.ok) throw 0;
        return r.arrayBuffer();
      })
      .then(b => new Promise((f, h) => c.decodeAudioData(b, f, h)))
      .then(b => {
        const sr = b.sampleRate,
          N = b.length,
          n = Math.min(N >> 1, Math.round((p.don || 0.8) * sr));
        if (p.yer)
          for (let k = 0; k < b.numberOfChannels; k++) {
            const y = b.getChannelData(k);
            for (let i = 0; i < n; i++) y[N - n + i] = y[N - n + i] * Math.cos(((i / n) * Math.PI) / 2) + y[i];
          }
        return { b, bas: n / sr, son: N / sr };
      }));
  }
  let kaynak = null;
  function baslatKaynak(k, t) {
    if (hat !== k.h || dur) return;
    if (k.eski) {
      try {
        k.eski.stop();
        k.eski.disconnect();
      } catch (x) {}
      k.eski = null;
    }
    const q = c.createBufferSource();
    q.buffer = k.b;
    if (k.p.yer) {
      q.loop = true;
      q.loopStart = k.dBas;
      q.loopEnd = k.son;
    } else
      q.onended = () => {
        if (hat === k.h && k.q === q && !dur) gec(sirayla ? sonrakiParca() : parca);
      };
    q.connect(k.h);
    const basla = Math.max(t, c.currentTime + 0.05);
    let ofset = k.ofset;
    if (k.p.yer && ofset >= k.son) ofset = k.dBas + ((ofset - k.dBas) % k.L);
    else if (!k.p.yer && ofset >= k.son - 0.05) ofset = 0;
    q.start(basla, ofset);
    k.q = q;
    k.t = basla - ofset;
  }
  function gecenKaynak(k) {
    if (!k) return 0;
    if (dur || !k.q) return k.ofset;
    const g = Math.max(0, c.currentTime - k.t);
    return k.p.yer && g >= k.son ? k.dBas + ((g - k.dBas) % k.L) : Math.min(k.son, g);
  }
  function dosyaCal(p, h, t) {
    yukle_(p)
      .then(({ b, bas, son }) => {
        if (hat !== h) return;
        const L = p.yer ? son - bas : son,
          k = { p, h, b, dBas: bas, son, L, ofset: p.atla || 0, q: null, eski: null, t: 0 };
        h.kaynak = kaynak = k;
        if (!dur) baslatKaynak(k, t);
      })
      .catch(() => {
        delete bellek[p.dosya];
        if (p.f) p.dosya = '';
        else p.yok = 1;
        if (hat === h) gec(p.f ? parca : cek(), 1);
      });
  }
  let hat = null,
    kuru = null,
    oyunP = 0,
    parca = 0,
    sirayla = 1,
    dur = 0,
    baslama = 0;
  const dinleyen = new Set(),
    haber = () => dinleyen.forEach(f => f());
  let geciciP = 0;
  function gec(i, hemen, gecici) {
    parca = (i + PARCALAR.length) % PARCALAR.length;
    geciciP = gecici ? 1 : 0;
    no = 0;
    if (c) {
      const e = hat;
      if (e) {
        e.gain.cancelScheduledValues(c.currentTime);
        e.gain.setTargetAtTime(0, c.currentTime, hemen ? 0.12 : 0.9);
        setTimeout(
          () => {
            try {
              e.kaynak?.q?.stop();
              e.kaynak?.eski?.stop();
            } catch (x) {}
            e.disconnect();
          },
          hemen ? 900 : SAKLA === 0 ? 2200 : 4800,
        );
      }
      hat = c.createGain();
      hat.gain.value = dur ? 0 : 0.001;
      if (!dur) {
        const simdi = c.currentTime + (hemen ? 0.02 : 0.12);
        hat.gain.setValueAtTime(0.001, simdi);
        hat.gain.linearRampToValueAtTime(1, simdi + (hemen ? 0.25 : 1.4));
      }
      kaynak = null;
      {
        const k = c.createGain();
        {
          const q = PARCALAR[parca];
          k.gain.value = (q.dosya && q.dg) || q.g || 1;
        }
        hat.connect(k).connect(PARCALAR[parca].dosya ? kuru : muz);
      }
      sonraki = c.currentTime + (hemen ? 0.25 : 1.6);
      if (PARCALAR[parca].dosya && A.muzik > 0) dosyaCal(PARCALAR[parca], hat, sonraki);
    }
    if (!PARCALAR[parca].yer && !geciciP) oyunP = parca;
    haber();
  }
  // Karışık çalar: sekizi de bir kere çalmadan hiçbiri dönmez, torba yenilenince de aynı parça üst üste gelmez
  let torba = [],
    gecmis = [];
  function cek() {
    if (!torba.length) {
      torba = PARCALAR.map((_, i) => i).filter(i => i !== parca && !PARCALAR[i].yer && !PARCALAR[i].bol);
      for (let i = torba.length; i-- > 1;) {
        const j = Math.floor(Math.random() * (i + 1));
        [torba[i], torba[j]] = [torba[j], torba[i]];
      }
    }
    const o = window.MUZIKYER?.oner(),
      k = o ? PARCALAR.findIndex(p => p.ad === o) : -1;
    if (k >= 0 && k !== parca && !gecmis.slice(-2).includes(k)) {
      torba = torba.filter(x => x !== k);
      return k;
    }
    const i = torba.pop();
    return i === parca ? cek() : i;
  }
  const sonrakiParca = () => {
    gecmis.push(parca);
    if (gecmis.length > 30) gecmis.shift();
    return cek();
  };
  let c,
    muz,
    efk,
    ortG,
    geril,
    yankiG,
    no = 0,
    sonraki = 0,
    saat = 0;
  const A = { muzik: 0.6, efekt: 0.6 };
  function kur() {
    if (c) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    c = new AC();
    c.onstatechange = () => {
      if (!sus && c.state === 'interrupted') kilitAcildi = 0;
      haber();
    };
    const ana = c.createDynamicsCompressor();
    ana.threshold.value = -6;
    ana.knee.value = 12;
    ana.ratio.value = 3;
    ana.attack.value = 0.008;
    ana.release.value = 0.18;
    ana.connect(c.destination);
    muz = c.createGain();
    kuru = c.createGain();
    efk = c.createGain();
    ortG = c.createGain();
    geril = c.createBiquadFilter();
    geril.type = 'lowpass';
    geril.frequency.value = 20000;
    geril.Q.value = 0.8;
    yankiG = c.createGain();
    yankiG.gain.value = 0;
    const r = oda(c),
      ig = c.createGain();
    ig.gain.value = 0.5;
    muz.connect(geril);
    muz.connect(r);
    kuru.connect(geril);
    geril.connect(ana);
    geril.connect(yankiG).connect(r);
    efk.connect(ana);
    ortG.connect(efk);
    r.connect(ig).connect(ana);
    ayarla(A);
    // rüzgâr
    const h = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain();
    h.buffer = hisir(c);
    h.loop = true;
    f.type = 'bandpass';
    f.frequency.value = 420;
    f.Q.value = 0.9;
    g.gain.value = 0.05;
    ruz = c.createGain();
    ruz.gain.value = 0;
    h.connect(f).connect(g).connect(ruz).connect(ortG);
    h.start();
    for (const [hz, m, p] of [
      [0.07, 210, f.frequency],
      [0.11, 0.032, g.gain],
    ]) {
      const o = c.createOscillator(),
        k = c.createGain();
      o.frequency.value = hz;
      k.gain.value = m;
      o.connect(k).connect(p);
      o.start();
    }
    efkYukle();
    havaCal();
    gec(parca, 1);
    sonraki = c.currentTime + 0.6;
    saat = setInterval(() => {
      if (c.state !== 'running' || !A.muzik || dur || PARCALAR[parca].dosya) return;
      if (sonraki < c.currentTime) sonraki = c.currentTime + 0.2;
      while (sonraki < c.currentTime + 1.5) {
        const p = PARCALAR[parca];
        if (no >= p.n) {
          if (sonraki > c.currentTime + 0.4) break;
          gec(sirayla ? sonrakiParca() : parca);
          break;
        }
        sonraki += p.f(c, hat, no++, sonraki);
      }
    }, 300);
  }
  function ayarla(a) {
    const onceMuz = A.muzik;
    Object.assign(A, a);
    if (!c) return;
    const k = KIS * EGIL;
    muz.gain.setTargetAtTime(A.muzik * 1.35 * k, c.currentTime, 0.1);
    kuru.gain.setTargetAtTime(A.muzik * DOSYAG * k, c.currentTime, 0.1);
    efk.gain.setTargetAtTime(A.efekt * 1.1, c.currentTime, 0.1);
    if (onceMuz === 0 && A.muzik > 0 && !dur && !sus && PARCALAR[parca].dosya && !kaynak)
      dosyaCal(PARCALAR[parca], hat, c.currentTime + 0.2);
  }
  let sus = 0,
    kilitAcildi = 0,
    kilitSes = null,
    elle_ = -1e9,
    KIS = 1,
    EGIL = 1,
    egilT = 0,
    havaS = '',
    havaD = null,
    ruz = null;
  const DOSYAG = 1.1;
  // yağmur, tipi, fırtına ve hazır mekan ortamları (gerçek MP3 gelene kadar sıfır 404 ile yumuşak akustik yatak)
  const HAVAS = {
    yagmur: [
      ['highpass', 1500, 0.045],
      ['lowpass', 500, 0.05],
    ],
    firtina: [
      ['highpass', 1100, 0.055],
      ['bandpass', 340, 0.17],
    ],
    tipi: [
      ['bandpass', 620, 0.15],
      ['bandpass', 300, 0.1],
    ],
    sis: [['bandpass', 240, 0.05]],
    ic: [['lowpass', 420, 0.05]],
    gece: [
      ['bandpass', 3400, 0.018],
      ['lowpass', 280, 0.028],
    ],
    dere: [
      ['bandpass', 1100, 0.038],
      ['bandpass', 480, 0.032],
    ],
    deniz: [['lowpass', 360, 0.06]],
    carsi: [
      ['bandpass', 680, 0.032],
      ['lowpass', 340, 0.028],
    ],
  };
  // ORTAM KAYITLARI: gerçek yağmur, rüzgâr, ocak ve kır sesi. İlk gerektiğinde iner; inene kadar, inmezse de hep, yukarıdaki hışırtı çalar.
  // [dosya, seviye, dalga]: dalga varsa ses o kadar saniyede bir kabarıp çekilir, kuşlar hep aynı yerde ötmez
  const ORTAM = {
      yagmur: ['sesler/ortam_yagmur.mp3', 0.3],
      firtina: ['sesler/ortam_firtina.mp3', 0.5],
      tipi: ['sesler/ortam_tipi.mp3', 0.5],
      ocak: ['sesler/ortam_ocak.mp3', 0.5],
      acik: ['sesler/ortam_acik.mp3', 0.16, 71],
    },
    ortb = {};
  function ortamYukle(a) {
    ortb[a] = 1;
    fetch(ORTAM[a][0])
      .then(r => {
        if (!r.ok) throw 0;
        return r.arrayBuffer();
      })
      .then(b => new Promise((f, h) => c.decodeAudioData(b, f, h)))
      .then(b => {
        // sonu başına eriyerek bağlanır; dosyanın iki ucundaki boşluk atılır
        const sr = b.sampleRate,
          p = Math.round(0.1 * sr),
          N = b.length - p,
          n = Math.max(1, Math.min(2 * sr, Math.floor((N - p) / 2)));
        for (let k = 0; k < b.numberOfChannels; k++) {
          const y = b.getChannelData(k);
          for (let i = 0; i < n; i++) {
            const u = ((i / n) * Math.PI) / 2;
            y[N - n + i] = y[N - n + i] * Math.cos(u) + y[p + i] * Math.sin(u);
          }
        }
        ortb[a] = { b, bas: (p + n) / sr, son: N / sr };
        if (havaS === a) havaCal();
      })
      .catch(() => {
        delete ortb[a];
      });
  }
  function havaCal() {
    if (!c) return;
    const e = havaD;
    havaD = null;
    if (e) {
      e.gain.setTargetAtTime(0, c.currentTime, 0.5);
      setTimeout(() => {
        e.L.forEach(h => h.stop());
        e.disconnect();
      }, 2600);
    }
    const K = ORTAM[havaS];
    if (K && !ortb[havaS]) ortamYukle(havaS);
    const kayit = K && ortb[havaS]?.b ? ortb[havaS] : null,
      T = HAVAS[havaS];
    // kayıtlı rüzgâr çalarken ya da kapalı/ocak/menü/gece/dere/deniz/çarşı halindeyken yapay rüzgâr susar
    ruz?.gain.setTargetAtTime(
      !havaS || ['ocak', 'ic', 'gece', 'dere', 'deniz', 'carsi'].includes(havaS) || kayit ? 0 : 1,
      c.currentTime,
      0.9,
    );
    if (!kayit && !T) return;
    const v = (havaD = c.createGain());
    v.gain.value = 0;
    v.gain.setTargetAtTime(1, c.currentTime, 0.9);
    v.connect(ortG);
    if (kayit) {
      const h = c.createBufferSource(),
        w = c.createGain();
      h.buffer = kayit.b;
      h.loop = true;
      h.loopStart = kayit.bas;
      h.loopEnd = kayit.son;
      w.gain.value = K[1];
      h.connect(w).connect(v);
      h.start(0, kayit.bas + Math.random() * (kayit.son - kayit.bas));
      v.L = [h];
      if (K[2]) {
        const o = c.createOscillator(),
          k = c.createGain();
        o.frequency.value = 1 / K[2];
        k.gain.value = K[1] * 0.8;
        o.connect(k).connect(w.gain);
        o.start();
        v.L.push(o);
      }
      return;
    }
    v.L = T.map(([t, f, s], i) => {
      const h = c.createBufferSource(),
        b = c.createBiquadFilter(),
        w = c.createGain();
      h.buffer = hisir(c);
      h.loop = true;
      b.type = t;
      b.frequency.value = f;
      b.Q.value = 0.7;
      w.gain.value = s;
      h.connect(b).connect(w).connect(v);
      h.start(0, i * 1.3);
      return h;
    });
  }
  const SES = {
    gir(i) {
      gec(i);
    },
    don(i) {
      gec(sirayla && PARCALAR[i]?.yer ? cek() : PARCALAR[i]?.yer ? oyunP : i);
    },
    elle: () => elle_,
    efektler: () => Object.keys(efb),
    otam() {
      elle_ = performance.now();
    },
    yer(y) {
      const i = PARCALAR.findIndex(p => y && p.yer === y && !p.yok);
      if (i >= 0) {
        if (i !== parca) gec(i, !c);
      } else if (PARCALAR[parca].yer) gec(oyunP);
    },
    ayarla,
    bas() {
      sus = 0;
      if (navigator.audioSession)
        try {
          navigator.audioSession.type = 'playback';
        } catch (e) {}
      kur();
      if (c && c.state !== 'running') {
        if (c.state === 'interrupted') kilitAcildi = 0;
        c.resume().catch(() => {});
        try {
          const q = c.createBufferSource();
          q.buffer = c.createBuffer(1, 1, 22050);
          q.connect(c.destination);
          q.start(0);
        } catch (e) {}
      }
      if (!kilitAcildi) {
        kilitAcildi = 1;
        try {
          if (!kilitSes) {
            kilitSes = new Audio(
              'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA',
            );
            kilitSes.setAttribute('playsinline', '');
          }
          kilitSes.play().catch(() => {
            kilitAcildi = 0;
          });
        } catch (e) {}
      }
    },
    kilitli: () => !c || c.state !== 'running',
    sustur() {
      sus = 1;
      c?.suspend?.().catch?.(() => {});
    },
    durum: () => c?.state,
    parcalar: PARCALAR.map(p => ({ ad: p.ad, ne: p.ne, yer: p.yer, bol: p.bol, resim: p.resim })),
    uygun: ad => !PARCALAR.find(p => p.ad === ad)?.yok,
    dinle: f => dinleyen.add(f),
    hal: () => ({
      parca,
      sirayla,
      dur,
      gecici: geciciP,
      oran: PARCALAR[parca].dosya
        ? kaynak && kaynak.L
          ? (gecenKaynak(kaynak) % kaynak.L) / kaynak.L
          : 0
        : Math.min(1, no / PARCALAR[parca].n),
    }),
    sec(i, gecici) {
      dur = 0;
      if (PARCALAR[i]?.yok) return;
      SES.bas();
      if (!gecici && i !== parca) gecmis.push(parca);
      if (!gecici) torba = torba.filter(x => x !== i);
      gec(i, 1, gecici);
    },
    atla(n) {
      dur = 0;
      SES.bas();
      gec(n < 0 ? (gecmis.length ? gecmis.pop() : cek()) : sonrakiParca(), 1);
    },
    durdur(v) {
      const yeni = v === undefined ? +!dur : +v;
      if (yeni === dur) return;
      dur = yeni;
      if (!dur) SES.bas();
      if (c && hat) {
        hat.gain.cancelScheduledValues(c.currentTime);
        if (dur) {
          hat.gain.setTargetAtTime(0, c.currentTime, 0.08);
          if (kaynak) {
            kaynak.ofset = gecenKaynak(kaynak);
            const eski = kaynak.q;
            kaynak.q = null;
            if (eski) {
              eski.onended = null;
              kaynak.eski = eski;
              setTimeout(() => {
                try {
                  eski.stop();
                } catch (x) {}
                if (kaynak && kaynak.eski === eski) kaynak.eski = null;
              }, 350);
            }
          }
        } else {
          hat.gain.setValueAtTime(hat.gain.value, c.currentTime);
          hat.gain.setTargetAtTime(1, c.currentTime, 0.08);
          if (kaynak && !kaynak.q) baslatKaynak(kaynak, c.currentTime + 0.02);
          sonraki = Math.max(sonraki, c.currentTime + 0.1);
        }
      }
      haber();
    },
    sirala(v) {
      sirayla = +v;
      haber();
    },
    kurulu(p, s, d) {
      sirayla = s === undefined ? 1 : +s;
      const O = PARCALAR.map((_, i) => i).filter(i => !PARCALAR[i].yer);
      parca = oyunP = sirayla ? O[(Math.random() * O.length) | 0] : O.includes(p) ? p : 0;
      dur = +!!d;
    },
    efekt(a) {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const t = c.currentTime + 0.01;
      if (efb[a]) {
        const q = c.createBufferSource(),
          v = c.createGain();
        q.buffer = efb[a];
        q.playbackRate.value = (0.97 + Math.random() * 0.06) * (EFK[a][2] || 1);
        v.gain.value = EFK[a][1];
        q.connect(v).connect(efk);
        q.start(t);
        return;
      }
      if (a === 'mirla') {
        const h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain(),
          o = c.createOscillator(),
          k = c.createGain(),
          z = c.createGain();
        h.buffer = hisir(c);
        h.loop = true;
        f.type = 'lowpass';
        f.frequency.value = 260;
        f.Q.value = 1.2;
        v.gain.value = 0.5;
        o.type = 'triangle';
        o.frequency.setValueAtTime(25, t);
        o.frequency.linearRampToValueAtTime(22, t + 1.4);
        o.frequency.linearRampToValueAtTime(26, t + 1.6);
        o.frequency.linearRampToValueAtTime(23, t + 3);
        k.gain.value = 0.5;
        o.connect(k).connect(v.gain);
        z.gain.setValueAtTime(0, t);
        for (const [b, s] of [
          [0.35, 0.75],
          [1.25, 0.6],
          [1.45, 0.12],
          [1.8, 0.7],
          [2.7, 0.5],
          [3.2, 0],
        ])
          z.gain.linearRampToValueAtTime(s, t + b);
        h.connect(f).connect(v).connect(z).connect(efk);
        h.start(t, Math.random() * 2);
        o.start(t);
        h.stop(t + 3.3);
        o.stop(t + 3.3);
      }
      // zindanda damla: tiz bir “tıp”, arkasından taş duvarın iki yankısı
      if (a === 'damla')
        for (const [b, k] of [
          [0, 0.16],
          [0.19, 0.05],
          [0.41, 0.022],
        ]) {
          const o = c.createOscillator(),
            v = c.createGain(),
            f = 760 + Math.random() * 160;
          o.frequency.setValueAtTime(f, t + b);
          o.frequency.exponentialRampToValueAtTime(f * 2.1, t + b + 0.055);
          v.gain.setValueAtTime(0, t + b);
          v.gain.linearRampToValueAtTime(k, t + b + 0.004);
          v.gain.exponentialRampToValueAtTime(0.0005, t + b + 0.17);
          o.connect(v).connect(efk);
          o.start(t + b);
          o.stop(t + b + 0.2);
        }
      // mevsim dönüşü: bir rüzgâr geçer, bağlama üç ses söyler. Kışın iner, baharda çıkar, güzde yarım kalır
      if (/^mevsim[123]$/.test(a)) {
        const m = +a[6],
          h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain(),
          tepe = [0, 620, 1500, 2300][m];
        h.buffer = hisir(c);
        h.loop = true;
        f.type = 'bandpass';
        f.Q.value = m === 1 ? 2.2 : 0.8;
        f.frequency.setValueAtTime(tepe * 0.5, t);
        f.frequency.linearRampToValueAtTime(tepe, t + 0.9);
        f.frequency.linearRampToValueAtTime(tepe * 0.45, t + 2.5);
        v.gain.setValueAtTime(0, t);
        v.gain.linearRampToValueAtTime(m === 1 ? 0.34 : 0.17, t + 0.8);
        v.gain.linearRampToValueAtTime(0, t + 2.5);
        h.connect(f).connect(v).connect(efk);
        h.start(t, Math.random() * 3);
        h.stop(t + 2.6);
        [
          [4, 2, 0],
          [4, 5, 7],
          [5, 4, 2],
        ][m - 1].forEach((d, i) => cal(c, efk, frek(d), t + 0.35 + i * 0.3, 0.3));
        if (m === 1) can(c, efk, t + 1.35, 1560, 0.035);
      }
      // kabağın suyu: kısa, yukarı kayan yumuşak fokurtular
      if (a === 'fokur')
        for (let i = 0; i < 11; i++) {
          const b = i * 0.085 + Math.random() * 0.04,
            o = c.createOscillator(),
            v = c.createGain(),
            f = 150 + Math.random() * 150;
          o.frequency.setValueAtTime(f, t + b);
          o.frequency.exponentialRampToValueAtTime(f * 1.9, t + b + 0.06);
          v.gain.setValueAtTime(0, t + b);
          v.gain.linearRampToValueAtTime(0.1 + Math.random() * 0.07, t + b + 0.01);
          v.gain.exponentialRampToValueAtTime(0.0005, t + b + 0.085);
          o.connect(v).connect(efk);
          o.start(t + b);
          o.stop(t + b + 0.1);
        }
      // duman üfleyen soluk; yuf: kabağın deliği açılınca kamış da öter
      if (a === 'ufle' || a === 'yuf') {
        const h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain(),
          sn = a === 'yuf' ? 0.7 : 1.2;
        h.buffer = hisir(c);
        f.type = 'bandpass';
        f.Q.value = 0.8;
        f.frequency.setValueAtTime(a === 'yuf' ? 1500 : 900, t);
        f.frequency.exponentialRampToValueAtTime(420, t + sn);
        v.gain.setValueAtTime(0, t);
        v.gain.linearRampToValueAtTime(a === 'yuf' ? 0.22 : 0.12, t + 0.12);
        v.gain.exponentialRampToValueAtTime(0.001, t + sn);
        h.connect(f).connect(v).connect(efk);
        h.start(t, Math.random() * 3);
        h.stop(t + sn + 0.05);
        if (a === 'yuf') nefir(c, efk, t + 0.04, frek(4), 0.6, 0.05);
      }
      if (a === 'zar') for (let i = 0; i < 6; i++) bendir(c, efk, t + i * 0.07 * (1 + i * 0.12), 0, 0.5 - i * 0.06);
      if (a === 'adim') bendir(c, efk, t, 0, 0.28);
      if (a === 'tikir' || a === 'tikir2') bendir(c, efk, t, 0, a === 'tikir' ? 0.16 : 0.09);
      if (a === 'tik') {
        bendir(c, efk, t, 0, 0.3);
        cal(c, efk, frek([4, 3, 5][(Math.random() * 3) | 0]), t, 0.12);
      }
      if (a === 'cerag') {
        const h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain();
        h.buffer = hisir(c);
        f.type = 'bandpass';
        f.Q.value = 0.7;
        f.frequency.setValueAtTime(300, t);
        f.frequency.exponentialRampToValueAtTime(1900, t + 0.16);
        f.frequency.exponentialRampToValueAtTime(400, t + 0.5);
        v.gain.setValueAtTime(0, t);
        v.gain.linearRampToValueAtTime(0.4, t + 0.08);
        v.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        h.connect(f).connect(v).connect(efk);
        h.start(t, Math.random() * 3);
        h.stop(t + 0.6);
      }
      if (a === 'dolu') cal(c, efk, frek(7), t, 0.25);
      if (a === 'bos') cal(c, efk, frek(0, -1), t, 0.25);
      if (a === 'kart') {
        cal(c, efk, frek(0, -1), t, 0.3);
        cal(c, efk, frek(4, -1), t + 0.09, 0.25);
      }
      if (a === 'tuttu') [4, 5, 7].forEach((d, i) => cal(c, efk, frek(d), t + i * 0.13, 0.4));
      if (a === 'olmadi') {
        bendir(c, efk, t, 1, 0.7);
        [3, 2, 0].forEach((d, i) => cal(c, efk, frek(d, -1), t + i * 0.17, 0.4));
      }
      if (a === 'nefir') nefir(c, efk, t, frek(0), 1.9, 0.3);
      if (a === 'pir') {
        nefir(c, efk, t, frek(4), 4, 0.1);
        [0, 4, 7, 8].forEach((d, i) => cal(c, efk, frek(d, 1), t + i * 0.24, 0.2));
      }
      if (a === 'akce') for (let i = 0; i < 3; i++) can(c, efk, t + i * 0.09, 2100 + i * 260, 0.05);
      if (a === 'kapi') for (let i = 0; i < 3; i++) bendir(c, efk, t + i * 0.24, 1, 0.5);
      if (a === 'dus') nefir(c, efk, t, frek(4), 1.6, 0.1);
      if (a === 'sema') for (let i = 0; i < 5; i++) bendir(c, efk, t + i * 0.5, i % 2 === 0, 0.6);
      if (a === 'dustu') {
        bendir(c, efk, t, 1, 0.55);
        const h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain();
        h.buffer = hisir(c);
        f.type = 'lowpass';
        f.frequency.value = 320;
        v.gain.setValueAtTime(0.28, t);
        v.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        h.connect(f).connect(v).connect(efk);
        h.start(t, Math.random() * 2);
        h.stop(t + 0.26);
      }
      if (a === 'kopek' || a === 'kurt' || a === 'ayi') {
        const o = c.createOscillator(),
          v = c.createGain(),
          f = c.createBiquadFilter();
        f.type = 'bandpass';
        o.type = a === 'kurt' ? 'triangle' : 'sawtooth';
        const bz = a === 'kurt' ? 390 : a === 'ayi' ? 95 : 250;
        f.frequency.value = bz * 2.2;
        f.Q.value = a === 'kurt' ? 4 : 2;
        o.frequency.setValueAtTime(bz * (a === 'kurt' ? 0.85 : 1.15), t);
        o.frequency.exponentialRampToValueAtTime(bz * (a === 'kurt' ? 1.45 : 0.72), t + (a === 'kurt' ? 0.7 : 0.22));
        v.gain.setValueAtTime(0.001, t);
        v.gain.linearRampToValueAtTime(a === 'kurt' ? 0.14 : 0.18, t + 0.06);
        v.gain.exponentialRampToValueAtTime(0.001, t + (a === 'kurt' ? 1.25 : 0.34));
        o.connect(f).connect(v).connect(efk);
        o.start(t);
        o.stop(t + (a === 'kurt' ? 1.3 : 0.38));
      }
    },
    // Dinamik gerilim süzgeci (Şüphe 6-9 ve devlet görevlisi) ve mistik yankı (Hâl 7-10 / Pir / Rüya)
    gerilim(s, yakin) {
      if (!c || !geril) return;
      const hz = s >= 9 ? 2400 : s >= 8 ? 4200 : s >= 6 || yakin ? 7800 : 20000;
      geril.frequency.setTargetAtTime(hz, c.currentTime, 0.85);
    },
    yanki(v) {
      if (!c || !yankiG) return;
      yankiG.gain.setTargetAtTime(Math.max(0, Math.min(0.34, +v || 0)), c.currentTime, 0.7);
    },
    // Sinematik eğilme (ducking): önemli anlarda müziği kısa süreliğine geri çeker
    egil(oran = 0.28, ms = 1200) {
      EGIL = Math.max(0.05, Math.min(1, oran));
      ayarla(A);
      clearTimeout(egilT);
      if (ms > 0)
        egilT = setTimeout(() => {
          EGIL = 1;
          ayarla(A);
        }, ms);
    },
    // Ritimle Semah vuruş ve kaçış tınısı
    vurus(tam) {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const t = c.currentTime + 0.005;
      bendir(c, efk, t, 0, tam ? 0.34 : 0.22);
      if (tam) can(c, efk, t + 0.01, 2240, 0.045);
    },
    kacir() {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const t = c.currentTime + 0.005;
      bendir(c, efk, t, 1, 0.16);
    },
    // 5 temaya özel zar akustiği (ceviz, taşbaskı, gölge perdesi, keçe, murakka kemik)
    zarSesi(tm, n) {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const a = n === 1 ? 'tikir' : 'tikir2';
      const prof = {
        tasbaski: ['highpass', 1450, 1.24, 0.95],
        kokboyasi: ['bandpass', 880, 0.92, 0.95],
        kilim: ['lowpass', 920, 0.82, 0.72],
        murakka: ['highpass', 1850, 1.32, 0.88],
      }[tm] || ['peaking', 1250, 1.0, 1.0];
      if (!efb[a]) return SES.efekt(a);
      const t = c.currentTime + 0.005,
        q = c.createBufferSource(),
        f = c.createBiquadFilter(),
        v = c.createGain();
      q.buffer = efb[a];
      q.playbackRate.value = (0.97 + Math.random() * 0.06) * (EFK[a][2] || 1) * prof[2];
      f.type = prof[0];
      f.frequency.value = prof[1];
      if (prof[0] === 'peaking') f.gain.value = 3;
      v.gain.value = EFK[a][1] * prof[3];
      q.connect(f).connect(v).connect(efk);
      q.start(t);
    },
    // Yol Külliyatı eşya levhasında malzemeye göre parlatma sesi
    esyaSesi(ad) {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const t = c.currentTime + 0.01,
        s = String(ad || '').toLocaleLowerCase('tr');
      if (/teber|halka|kılıç|tas|ibrik|mühür|ayna|mengûş|çan|yüzük|makas/.test(s)) {
        can(c, efk, t, 2320, 0.05);
        can(c, efk, t + 0.08, 2860, 0.035);
      } else if (/hırka|post|kepenek|heybe|külah|kuşak|çanta|şal|cübbe|yam/.test(s)) {
        const h = c.createBufferSource(),
          f = c.createBiquadFilter(),
          v = c.createGain();
        h.buffer = hisir(c);
        f.type = 'bandpass';
        f.frequency.value = 780;
        v.gain.setValueAtTime(0.001, t);
        v.gain.linearRampToValueAtTime(0.14, t + 0.05);
        v.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        h.connect(f).connect(v).connect(efk);
        h.start(t, Math.random() * 2);
        h.stop(t + 0.26);
      } else if (/çerağ|defter|menakıb|kâğıt|kitap|harf/.test(s)) {
        SES.efekt('kart');
      } else {
        bendir(c, efk, t, 0, 0.26);
        cal(c, efk, frek(4), t + 0.02, 0.12);
      }
    },
    // müziği kısar, bitince 1 ile geri açılır
    kis(v) {
      KIS = v;
      ayarla(A);
    },
    hava(t) {
      if (havaS === t) return;
      havaS = t;
      havaCal();
    },
    gecikme: () => (c?.state === 'running' ? Math.min(0.35, c.outputLatency || c.baseLatency || 0) : 0),
    // vuruşları önceden dizer: [kaçıncı saniye, düm mü, ne kadar sert]
    // Efektler şu an kulağa gider mi: ritim oyunu sese mi göze mi güveneceğini bundan bilir
    duyulur: () => !!c && c.state === 'running' && !!A.efekt,
    ritim(L, once) {
      if (!c || c.state !== 'running' || !A.efekt) return null;
      const t = c.currentTime + once,
        v = c.createGain();
      v.gain.value = 1.1;
      v.connect(efk);
      for (const [z, d, s] of L) def(c, v, t + z, d, s);
      return {
        gec: once,
        sus: () => {
          v.gain.setTargetAtTime(0, c.currentTime, 0.04);
          setTimeout(() => v.disconnect(), 400);
        },
      };
    },
    gok() {
      if (!c || c.state !== 'running' || !A.efekt) return;
      const t = c.currentTime + 0.01,
        h = c.createBufferSource(),
        f = c.createBiquadFilter(),
        v = c.createGain();
      h.buffer = hisir(c);
      f.type = 'lowpass';
      f.frequency.setValueAtTime(190, t);
      f.frequency.exponentialRampToValueAtTime(55, t + 2.4);
      v.gain.setValueAtTime(0, t);
      v.gain.linearRampToValueAtTime(0.85, t + 0.06);
      v.gain.linearRampToValueAtTime(0.35, t + 0.5);
      v.gain.linearRampToValueAtTime(0.5, t + 0.8);
      v.gain.exponentialRampToValueAtTime(0.001, t + 2.7);
      h.connect(f).connect(v).connect(efk);
      h.start(t, Math.random());
      h.stop(t + 2.8);
    },
    // deyiş söylenirken bağlama: dört ölçü, her dizeye bir
    deyis() {
      if (!c || c.state !== 'running' || !A.efekt) return;
      let t = c.currentTime + 0.5;
      for (const n of [0, 1, 2, 3]) {
        cal(c, efk, hf(0, -1), t, 0.4);
        cal(c, efk, hf(4, -1), t + 3 * 0.178, 0.26);
        for (const [d, b] of H[n]) cal(c, efk, hf(d), t + b * 0.178, 0.5);
        bendir(c, efk, t, 1, 0.3);
        bendir(c, efk, t + 3 * 0.178, 0, 0.2);
        t += 1.25;
      }
    },
    deneme: { olcu, oda, OLCU, PARCALAR },
  };
  document.addEventListener('visibilitychange', () => {
    if (!c || sus) return;
    if (document.hidden) c.suspend?.().catch?.(() => {});
    else {
      if (c.state === 'interrupted') kilitAcildi = 0;
      c.resume().catch(() => {});
    }
  });
  addEventListener('pageshow', () => {
    if (!c || sus || document.hidden) return;
    if (c.state !== 'running') {
      kilitAcildi = 0;
      c.resume().catch(() => {});
    }
  });
  for (const ev of ['touchend', 'click', 'keydown'])
    document.addEventListener(
      ev,
      ev_ => {
        if (sus || ev_.target?.closest?.('[data-m=cikis]')) return;
        if (!c || c.state !== 'running' || !kilitAcildi) SES.bas();
      },
      { capture: true, passive: true },
    );
  window.SES = SES;
}
