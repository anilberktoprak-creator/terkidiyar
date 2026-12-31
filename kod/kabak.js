// KABAK: esrar meclisinde elden ele dolaşan su kabağı nargile. Dervişler ateşin çevresine oturur, sırayla çeker, üfler,
// yanındakine uzatır; kart bitince tatlı dolaşır. Kimin nerede durduğunu kadro.js, kolu ve başı kukla.js bilir.
// Kabağın kendisi noktalardan çizilir: elden ele geçerken kamışı bir yandan öbür yana gerçekten döner, kâğıt gibi yassılmaz.
{
  const NS = 'http://www.w3.org/2000/svg',
    S = Math.sin,
    kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    yum = u => u * u * (3 - 2 * u),
    kar = (a, b, u) => a + (b - a) * u,
    n1 = x => x.toFixed(1),
    TEMA = window.TEMA || '';

  // ——— BEŞ KABAK ——— p: alttan üste [yükseklik, yarıçap]. eg: boynun yana eğimi. ag: kamışın girdiği yer.
  const BICIM = {
    // Nakış: iki boğumlu kabak, boyalı kuşak, püskül
    '': {
      p: [
        [0, 15],
        [10, 33],
        [30, 42],
        [50, 37],
        [68, 21],
        [79, 14],
        [92, 18],
        [104, 20],
        [117, 15],
        [128, 11],
        [133, 12],
      ],
      eg: 0,
      ag: [27, 57],
      govde: '#d9983a',
      koyu: '#7a3f1a',
      agiz: '#8f5530',
      kusak: [
        [73, '#c22f25', 9],
        [80, '#1f6a8c', 4],
        [18, '#c22f25', 7],
        [26, '#fdf1dc', 3],
      ],
      ip: '#fdf1dc',
      puskul: '#c22f25',
    },
    // Taşbaskı: basık gövde, kısa boyun, tarama gölge, balmumu conta
    tasbaski: {
      p: [
        [0, 20],
        [8, 40],
        [28, 54],
        [48, 49],
        [64, 28],
        [73, 17],
        [86, 14],
        [98, 15],
        [102, 17],
      ],
      eg: 0,
      ag: [38, 50],
      govde: '#dcc797',
      koyu: '#3a2c20',
      agiz: '#a58c62',
      kusak: [],
      mum: '#b59a70',
      tara: 1,
    },
    // Kökboyası: uzun eğik boyun, ahşap bilezik, sicim, kökboyası kuşaklar
    kokboyasi: {
      p: [
        [0, 17],
        [9, 34],
        [28, 42],
        [47, 36],
        [64, 22],
        [80, 16],
        [98, 15],
        [118, 15],
        [136, 14],
        [142, 14],
      ],
      eg: 24,
      ag: [27, 53],
      govde: '#d08a2c',
      koyu: '#6a2c18',
      agiz: '#5a3420',
      kusak: [
        [66, '#a8322a', 6],
        [61, '#3a2420', 2.5],
        [92, '#a8322a', 5],
        [12, '#a8322a', 5],
        [18, '#3a2420', 2.5],
        [128, '#a8322a', 4],
      ],
      bilezik: '#6b3b22',
      ip: '#e2c792',
      dis: 1,
    },
    // Kilim: tombul iki boğum, keçe dikişi, zikzak kuşak
    kilim: {
      p: [
        [0, 18],
        [10, 36],
        [30, 45],
        [50, 40],
        [67, 24],
        [78, 17],
        [92, 22],
        [105, 23],
        [118, 17],
        [128, 14],
        [132, 14],
      ],
      eg: 0,
      ag: [29, 57],
      govde: '#c98a3c',
      koyu: '#5a2f1c',
      agiz: '#7a4a2a',
      kusak: [[72, '#a8322a', 9]],
      ip: '#f0e4c8',
      dikis: '#f4ead2',
      zikzak: ['#1f5a6b', '#f0e4c8'],
    },
    // Murakka: uzun boyun, üstte hafif şişkin, ağzı çatlak; sulu boya lekeler
    murakka: {
      p: [
        [0, 16],
        [9, 34],
        [28, 43],
        [48, 38],
        [66, 22],
        [80, 15],
        [96, 14],
        [112, 17],
        [126, 19],
        [138, 14],
        [146, 12],
      ],
      eg: 7,
      ag: [27, 55],
      govde: '#c08a4a',
      koyu: '#6a4022',
      agiz: '#7a5230',
      kusak: [],
      leke: 1,
      mum: '#8a5c34',
      catlak: 1,
    },
  };
  const B = BICIM[TEMA] || BICIM[''],
    TEPE = B.p[B.p.length - 1][0];
  // boynun eğrildiği eksen
  const eks = (y, c) => -B.eg * c * Math.pow(kis((y - 45) / (TEPE - 45)), 1.6),
    cap = y => {
      let i = 1;
      while (i < B.p.length - 1 && B.p[i][0] < y) i++;
      const [a, r] = B.p[i - 1],
        [b, q] = B.p[i];
      return kar(r, q, yum(kis((y - a) / (b - a))));
    };
  // noktalardan geçen yumuşak çizgi
  const egri = L => {
    let d = '';
    for (let i = 0; i < L.length - 1; i++) {
      const a = L[i - 1] || L[i],
        b = L[i],
        c = L[i + 1],
        e = L[i + 2] || c;
      d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`;
    }
    return d;
  };
  const yan = (c, k, y0 = 0, y1 = TEPE) =>
      B.p.filter(q => q[0] >= y0 && q[0] <= y1).map(([y, r]) => [eks(y, c) + r * k, -y]),
    kapali = (L, R) => `M${n1(L[0][0])} ${n1(L[0][1])}${egri(L)}L${n1(R[0][0])} ${n1(R[0][1])}${egri(R)}Z`,
    yay = (y, c, a = -1, b = 1) => {
      const x = eks(y, c),
        r = cap(y);
      return `M${n1(x + r * a)} ${n1(-y)}Q${n1(x + (r * (a + b)) / 2)} ${n1(-y + r * 0.42 * (b - a) * 0.5)} ${n1(x + r * b)} ${n1(-y)}`;
    };
  // c: kamışın yönü (-1 sola, 1 sağa, 0 bize doğru)
  const PARCA = {
    govde: c => {
      const s = yan(c, 1),
        t = yan(c, -1);
      return kapali(t, s.slice().reverse()).replace('Z', `Q0 5 ${n1(t[0][0])} 0Z`);
    },
    golge: c => kapali(yan(c, 0.38), yan(c, 1).reverse()),
    isik: c =>
      'M' +
      yan(c, -0.62, 16, 52)
        .map((q, i) => `${i ? 'L' : ''}${n1(q[0])} ${n1(q[1])}`)
        .join(''),
    tara: c => {
      let d = '';
      for (const k of [0.3, 0.46, 0.6, 0.72, 0.83, 0.92]) {
        const L = yan(c, k, k < 0.5 ? 0 : 0, k < 0.5 ? 34 : k < 0.7 ? 60 : TEPE);
        d += `M${n1(L[0][0])} ${n1(L[0][1])}${egri(L)}`;
      }
      for (let y = 4; y < 60; y += 5) d += yay(y, c, y < 22 ? 0.05 : 0.5, 0.97);
      for (const [x, y] of [
        [-30, 24],
        [-20, 40],
        [-34, 38],
        [-10, 20],
        [-22, 14],
        [-8, 50],
      ])
        d += `M${x} ${-y}q3-7 1-13`;
      return d;
    },
    leke: c =>
      [
        [-20, 34, 9],
        [8, 22, 11],
        [-6, 52, 6],
        [18, 44, 7],
        [-26, 18, 6],
        [2, 100, 5],
        [-4, 122, 6],
      ]
        .map(([x, y, r]) => {
          x += eks(y, c) + 5 * c;
          return `M${n1(x - r)} ${-y}q${r * 0.4}-${r} ${r}-${r * 0.7}q${r}-${r * 0.2} ${r} ${r * 0.6}q-${r * 0.3} ${r} -${r} ${r * 0.8}q-${r}-${r * 0.1} -${r}-${r * 0.7}z`;
        })
        .join(''),
    dis: c =>
      [8, 24, 57, 98, 122]
        .map(y => {
          let d = '';
          for (let i = -4; i <= 4; i++) {
            const a = i / 4.6,
              x = eks(y, c) + cap(y) * a;
            d += `M${n1(x)} ${n1(-y + cap(y) * 0.42 * (1 - a * a) * 0.5)}v-5`;
          }
          return d;
        })
        .join(''),
    zikzak: c => {
      let d = '';
      for (let i = 0; i <= 14; i++) {
        const a = -0.97 + (i * 1.94) / 14,
          y = i % 2 ? 41 : 28;
        d += `${i ? 'L' : 'M'}${n1(eks(y, c) + cap(35) * a)} ${n1(-y + cap(35) * 0.21 * (1 - a * a))}`;
      }
      return d;
    },
    dikis: c => {
      const s = yan(c, 0.87),
        t = yan(c, -0.87);
      return `M${n1(t[0][0])} -4${egri([[t[0][0], -4], ...t.slice(1)])}M${n1(s[0][0])} -4${egri([[s[0][0], -4], ...s.slice(1)])}`;
    },
  };
  const D_ = s => `stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="${s}"`;
  // her parçanın sınıfı var: tema.js böyle parçaların üstüne kendi taramasını koymaz, dokuyu burada biz veririz
  const KABAKSVG =
    () => `<path class="kb-govde" fill="${B.govde}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
${B.leke ? `<path class="kb-leke" fill="${B.koyu}" opacity=".24"/>` : ''}
${TEMA && !B.tara ? '<path class="kb-doku" fill="url(#tbtara)"/>' : ''}
<path class="kb-golge" fill="${B.koyu}" opacity="${B.tara ? 0.12 : 0.26}"/>
${B.tara ? `<path class="kb-tara" stroke="${INK}" opacity=".75" ${D_(1.3)}/>` : `<path class="kb-isik" stroke="#fff3d0" opacity=".6" ${D_(5)}/>`}
${B.kusak.map((q, i) => `<path class="kb-k${i}" stroke="${q[1]}" ${D_(q[2])}/>`).join('')}
${B.zikzak ? `<path class="kb-zik" stroke="${B.zikzak[0]}" ${D_(8)}/><path class="kb-zik" stroke="${B.zikzak[1]}" ${D_(2.6)}/>` : ''}
${B.dis ? `<path class="kb-dis" stroke="#3a2420" ${D_(2)}/>` : ''}
${B.dikis ? `<path class="kb-dikis" stroke="${B.dikis}" stroke-dasharray="6 5" ${D_(2.2)}/>` : ''}
<path class="kb-cizgi" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
<g class="kb-ust">${B.bilezik ? `<path class="kb-bil" d="M-18 9q18 8 36 0l1-10q-19 7-38 0z" fill="${B.bilezik}" stroke="${INK}" stroke-width="3"/>` : ''}<ellipse class="kb-ag" rx="${B.p.at(-1)[1] + (B.bilezik ? 4 : 0)}" ry="5" fill="${B.agiz}" stroke="${INK}" stroke-width="3"/><ellipse class="kb-ag" cy="1" rx="${B.p.at(-1)[1] - 4}" ry="2.8" fill="#1c1210"/>${B.catlak ? `<path class="kb-ag" d="M6 4l-3 8 4 5-2 8" stroke="${INK}" ${D_(2)}/>` : ''}</g>
<g class="kb-kamis"><path class="kb-c1" stroke="${INK}" ${D_(12)}/><path class="kb-c2" stroke="#e0bf78" ${D_(7)}/><path class="kb-c3" stroke="#fff0c4" opacity=".7" ${D_(2)}/><path class="kb-c4" stroke="#8a5a2c" ${D_(3)}/></g>
<g class="kb-ek">${B.mum ? `<path class="kb-mum" d="M-12-3q-2-10 8-10 12-3 14 7 5 9-4 13-14 5-18-10z" fill="${B.mum}" stroke="${INK}" stroke-width="2.6"/>` : `<path class="kb-mum" d="M-9-9q9-6 18 2l-1 15q-9 5-17-2z" fill="${B.ip}" stroke="${INK}" stroke-width="2.6"/><path class="kb-mum" d="M-9-4q9-5 17 1M-9 2q8-5 17 1" stroke="#8a5a2c" ${D_(1.8)}/>`}${B.puskul ? `<path class="kb-mum" d="M4 8q5 8 2 14" stroke="${INK}" ${D_(5)}/><path class="kb-mum" d="M4 8q5 8 2 14" stroke="${B.puskul}" ${D_(2.6)}/><path class="kb-mum" d="M1 21h10l2 15-7-3-7 3z" fill="${B.puskul}" stroke="${INK}" stroke-width="2.2"/>` : B.ip ? `<path class="kb-mum" d="M2 9q8 8 3 17M0 9q-2 9 2 15" stroke="${B.ip}" ${D_(2.6)}/>` : ''}</g>`;
  // bir kabak: kur() ile çizilir, koy() ile biçim alır
  class Kabak {
    constructor(ata) {
      this.g = document.createElementNS(NS, 'g');
      this.g.setAttribute('class', 'kabak');
      this.g.innerHTML = KABAKSVG();
      ata.append(this.g);
      this.c = 9;
      const q = c => [...this.g.querySelectorAll('.kb-' + c)];
      this.q = Object.fromEntries(
        ['govde', 'leke', 'doku', 'golge', 'tara', 'isik', 'zik', 'dis', 'dikis', 'cizgi', 'ust', 'kamis', 'ek'].map(
          a => [a, q(a)],
        ),
      );
      this.ks = B.kusak.map((_, i) => q('k' + i)[0]);
      this.km = [1, 2, 3, 4].map(i => q('c' + i)[0]);
    }
    // uc: kamışın ağza gelen ucu, kabağın kendi ölçüsünde
    bicim(c, uc) {
      if (Math.abs(c - this.c) > 0.004) {
        this.c = c;
        const d = (a, v) => this.q[a].forEach(e => e.setAttribute('d', v)),
          gv = PARCA.govde(c);
        for (const a of ['govde', 'doku', 'cizgi']) d(a, gv);
        d('golge', PARCA.golge(c));
        if (B.tara) d('tara', PARCA.tara(c));
        else d('isik', PARCA.isik(c));
        if (B.leke) d('leke', PARCA.leke(c));
        if (B.dis) d('dis', PARCA.dis(c));
        if (B.dikis) d('dikis', PARCA.dikis(c));
        if (B.zikzak) d('zik', PARCA.zikzak(c));
        this.ks.forEach((e, i) => e.setAttribute('d', yay(B.kusak[i][0], c, -0.97, 0.97)));
        this.q.ust[0].setAttribute(
          'transform',
          `translate(${n1(eks(TEPE, c))} ${-TEPE}) rotate(${n1((-B.eg * c * 1.6 * 57) / (TEPE - 45))})`,
        );
      }
      const [x, y] = this.giris(c),
        ux = uc[0] - x,
        uy = uc[1] - y,
        b = Math.hypot(ux, uy) || 1,
        nx = -uy / b,
        ny = ux / b,
        P = (u, k = 0) => `${n1(x + ux * u + nx * k)} ${n1(y + uy * u + ny * k)}`;
      this.km[0].setAttribute('d', `M${P(0)}L${P(1)}`);
      this.km[1].setAttribute('d', `M${P(0)}L${P(0.99)}`);
      this.km[2].setAttribute('d', `M${P(0.2, 1.6)}L${P(0.92, 1.6)}`);
      this.km[3].setAttribute('d', [0.42, 0.74].map(u => `M${P(u, -3.4)}L${P(u, 3.4)}`).join(''));
      this.q.ek[0].setAttribute(
        'transform',
        `translate(${n1(x)} ${n1(y)}) scale(${(c < 0 ? -1 : 1) * kar(0.75, 1, Math.abs(c))} 1)`,
      );
    }
    giris(c) {
      return [B.ag[0] * c, -B.ag[1] + 6 * (1 - Math.abs(c))];
    }
    // boşta duran kamış: girdiği yerden yukarı ve yana
    bosUc(c, L = 100) {
      const [x, y] = this.giris(c);
      return [x + 0.63 * L * c, y - 0.78 * L];
    }
    agiz(c) {
      return [eks(TEPE, c), -TEPE - 3];
    }
  }

  // ——— TATLI TEPSİSİ ——— cilâ: meclis dağılmadan herkese birer lokum
  const LOKUM = ['#e58a9c', '#f3dca0', '#a9c98a', '#f7eee0'],
    TEPSI = n =>
      `<ellipse rx="46" ry="13" cy="2" fill="#8f5530" stroke="${INK}" stroke-width="3" class="kb-t"/><ellipse rx="42" ry="10" fill="#d08a4a" stroke="${INK}" stroke-width="2" class="kb-t"/>${[
        [-20, -5],
        [0, -7],
        [20, -5],
        [-28, 0],
        [-10, 1],
        [10, 1],
        [28, 0],
        [-1, -17],
        [12, -13],
        [-13, -13],
      ]
        .slice(0, n)
        .map(
          ([x, y], i) =>
            `<path class="kb-t" d="M${x - 8} ${y - 6}l5-5h12v11l-5 5h-12z" fill="${LOKUM[i % 4]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
        )
        .join('')}`;
  // ——— ATEŞ ——— meclisin ortasında üç odun
  const ATES = `<ellipse class="kb-t kb-isi" cx="0" cy="-10" rx="86" ry="46" fill="url(#kabisi)"/><g class="kb-alev"><path class="kb-t" d="M-20-6q-10-24 8-42 2 12 9 14-2-20 9-32 0 16 11 26 9 16-1 34z" fill="#e2572a" stroke="${INK}" stroke-width="2.6"/><path class="kb-t" d="M-9-6q-5-15 6-26 3 9 7 9 1-6 4-9 6 14-1 26z" fill="#ffd76a"/></g><path class="kb-t" d="M-32 4L24-8M32 4L-24-8M-12 6h30" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path class="kb-t" d="M-32 4L24-8M32 4L-24-8M-12 6h30" stroke="#8a5230" stroke-width="7.500" stroke-linecap="round"/>`;
  // ——— DUMAN ——— kıvrımlı top top duman, minyatür bulutu gibi
  const TOP = `<circle r="13" fill="url(#kabdmn)" class="kb-t"/><path class="kb-t" d="M-7 3a8 8 0 1 1 11 5a5 5 0 1 1-4-7" fill="none" stroke="#6f7480" stroke-width="1.7" stroke-linecap="round" opacity=".6"/>`,
    TANIM = `<defs><radialGradient id="kabdmn"><stop offset="0" stop-color="#fbf8f2" stop-opacity=".95"/><stop offset=".6" stop-color="#e6e4e4" stop-opacity=".7"/><stop offset="1" stop-color="#c9ccd6" stop-opacity="0"/></radialGradient><radialGradient id="kabisi"><stop offset="0" stop-color="#ffc45a" stop-opacity=".6"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient><clipPath id="kabkes"><rect x="-60" y="-160" width="420" height="498"/></clipPath></defs>`;
  // duman yazısı: “bölüş” sözünün baş harfi, eski yazıyla be. Son ikisi altındaki nokta
  const HARF = [
    ...Array.from({ length: 15 }, (_, i) => [
      54 * Math.cos((i / 14) * Math.PI),
      34 * Math.sin((i / 14) * Math.PI) - 16,
    ]),
    [-3, 42],
    [4, 42],
  ];

  const OTUR = 200;
  let M = null; // kurulu meclis
  class Meclis {
    constructor(tur, o) {
      this.tur = tur;
      this.o = { acik: o.acik };
      this.key = o.key;
      this.kart = o.kart;
      this.kok = document.createElementNS(NS, 'g');
      this.kok.id = 'kabak';
      this.kok.innerHTML = `${TANIM}<g></g><g></g><g></g>`;
      document.getElementById('dervis').after(this.kok);
      [, this.yer, this.esya, this.dmn] = this.kok.children;
      this.t = 0;
      this.f = 0;
      this.top = [];
      this.havuz = [];
      this.N = document.documentElement.classList.contains('hafif') ? 18 : 44;
      this.L = [];
      this.ev = '';
      this.w = 0; // kamış ne kadar ağızda
      this.c = 1;
      this.em = 0;
      this.tur_ = 0;
      this.son = new Map();
      this.goz = new Map(); // kim ne kadar çekti: göz kapağı iner, göz kızarır
    }
    kizar(p) {
      return this.goz.get(p.ad) ?? (this.tur !== 'meclis' ? 1 : p.ad === 'D' ? 0 : 0.6);
    }
    // kişilerin yeri: kadro her çizimde yeniden verir
    kisiler(L) {
      const e = this.L[this.i]?.ad;
      for (const p of this.L) if (!L.some(q => q.ad === p.ad)) KABAK.kaldir(p.k);
      this.L = L.sort((a, b) => a.x - b.x);
      if (e !== undefined)
        this.i = Math.max(
          0,
          L.findIndex(q => q.ad === e),
        );
      for (const p of L) this.oturt(p);
    }
    oturt(p) {
      const k = p.k();
      if (!k || k.oturak) return k;
      k.oturak = { ...OTURUS, kizar: this.kizar(p) };
      k.elBos(true);
      k.bagdas(true);
      k.donuk = false;
      return k;
    }
    // kuklanın kendi ölçüsünden sahneye, sahneden kuklaya
    disa(p, [x, y]) {
      const e = p.k()?.d.yere ?? 1;
      return [p.x + (x - 150) * p.s * p.yon, p.y + (y - 604 + OTUR * e) * p.s];
    }
    ice(p, [x, y]) {
      const e = p.k()?.d.yere ?? 1;
      return [(x - p.x) / (p.s * p.yon) + 150, (y - p.y) / p.s + 604 - OTUR * e];
    }
    basla(ev, sn) {
      this.ev = ev;
      this.f = 0;
      this.sn = sn;
    }
    sil() {
      KUKLA.cikar(this);
      for (const p of this.L) KABAK.kaldir(p.k);
      KABAK.kaldir(KUKLA.D);
      this.kok.remove();
      this.bel?.remove();
    }
    birak() {
      return this;
    }
    // ——— duman topu ———
    tut(x, y, vx, vy, r, om = 2.6, hd = null) {
      if (this.top.length >= this.N) return;
      let e = this.havuz.pop();
      if (!e) {
        e = document.createElementNS(NS, 'g');
        e.innerHTML = TOP;
      }
      this.dmn.append(e);
      this.top.push({ e, x, y, vx, vy, r, t: 0, om, f: Math.random() * 6, d: Math.random() * 360, hd });
    }
    dumanla(d) {
      const don = this.kart === 'e_konya',
        dik = this.kart === 'e_antakya';
      this.top = this.top.filter(q => {
        q.t += d;
        const u = q.t / q.om;
        if (u >= 1) {
          q.e.remove();
          this.havuz.push(q.e);
          return false;
        }
        if (q.hd) {
          // harfe yürüyen duman
          const w = yum(kis(q.t / 1.1)),
            g = u > 0.75 ? (u - 0.75) * 60 : 0;
          q.x += (q.hd[0] - q.x) * kis(d * 3.4 * w) + S(q.t * 2 + q.f) * d * 5;
          q.y += (q.hd[1] - g - q.y) * kis(d * 3.4 * w);
        } else {
          q.vx *= 1 - kis(d * 1.5);
          q.vy += (-34 - q.vy) * kis(d * 1.6);
          q.x += (q.vx + (dik ? 0 : don ? 60 * Math.cos(q.t * 3.2 + q.f) : 9 * S(q.t * 1.7 + q.f))) * d;
          q.y += q.vy * d;
        }
        const b = q.r * (q.hd ? 0.75 + 0.25 * u : 0.45 + 1.15 * Math.sqrt(u)),
          o = Math.min(1, u * 7) * (q.hd ? Math.min(1, (1 - u) * 4) : (1 - u) ** 0.8);
        q.e.setAttribute(
          'transform',
          `translate(${n1(q.x)} ${n1(q.y)}) rotate(${n1(q.d + q.t * 24)}) scale(${b.toFixed(2)})`,
        );
        q.e.setAttribute('opacity', o.toFixed(2));
        return true;
      });
    }
    puf(d, hz, f) {
      this.em += d * hz;
      while (this.em >= 1) {
        this.em--;
        f();
      }
    }
    // kabağın sahnedeki ağzı
    boyun() {
      const [x, y] = this.kb.agiz(this.c);
      return [this.x + x * this.s, this.y + y * this.s];
    }
    agzi(p) {
      return this.disa(p, p.k()?.Ag || [158, 124]);
    }
    // ——— SIRA ———
    ilerle(d) {
      this.t += d;
      this.f += d;
      if (this.alev) {
        const a = 1 + 0.09 * S(this.t * 9) + 0.06 * S(this.t * 15.7);
        this.alev.setAttribute(
          'transform',
          `scale(${(2 - a).toFixed(3)} ${a.toFixed(3)}) skewX(${n1(4 * S(this.t * 5.3))})`,
        );
      }
      this[this.tur](d);
      this.dumanla(d);
    }
    dur_() {
      // hareket azaltılmışsa: derviş kabağı çekerken donmuş tek resim
      this.i = this.L.findIndex(p => p.ad === 'D');
      const p = this.L[this.i],
        k = p.k();
      this.goz.set('D', 1);
      k.oturak = { ...OTURUS, kizar: 1 };
      k.ust = { ...CEK, bak: 0.4 };
      k.ilerle(0);
      this.ev = 'cek';
      this.w = 1;
      this.c = -p.yon;
      this.tasi(p, 0);
      const [x, y] = this.boyun();
      for (let i = 0; i < 7; i++) this.tut(x + 14 * S(i * 1.4), y - 10 - i * 15, 0, 0, 0.7 + i * 0.12, 9);
      for (const q of this.top) q.t = 3;
    }
    // kabak tutanın avucunda durur
    tasi(p, d) {
      const k = p.k(),
        h = this.disa(p, k.H || [230, 290]);
      let x = h[0],
        y = h[1] + 5 * p.s,
        s = p.s;
      if (this.gec) {
        // önceki elden yenisine yumuşakça kayar
        const u = kis((this.gec.t += d) / 0.32),
          w = yum(u);
        x = kar(this.gec.x, x, w);
        y = kar(this.gec.y, y, w);
        s = kar(this.gec.s, s, w);
        if (u >= 1) this.gec = null;
      }
      this.x = x;
      this.y = y;
      this.s = s;
      const e =
        -p.yon * (this.ev === 'ver' ? kar(1, this.L[this.j].yon === p.yon ? 1 : -1, yum(kis(this.f / this.sn))) : 1);
      this.c += (e - this.c) * kis(d ? d * 9 : 1);
      const b = this.kb.bosUc(this.c),
        a = this.agzi(p),
        l = [(a[0] - x) / s, (a[1] - y) / s];
      this.kb.bicim(this.c, [kar(b[0], l[0], this.w), kar(b[1], l[1], this.w)]);
      this.kb.g.setAttribute('transform', `translate(${n1(x)} ${n1(y)}) scale(${s.toFixed(3)})`);
    }
    bakis(p, ek) {
      for (const q of this.L) {
        if (q === p) continue;
        const k = this.oturt(q);
        if (!k) continue;
        k.ust = null;
        k.oturak = { ...OTURUS, kizar: this.kizar(q), bak: kis(((p.x - q.x) * q.yon) / 90, -1, 1), ...ek };
      }
    }
    verme(p, q) {
      // iki el ortada buluşur
      const x = (p.x + q.x) / 2,
        y = (p.y + q.y) / 2 - 112 * ((p.s + q.s) / 2),
        a = this.ice(p, [x, y]),
        b = this.ice(q, [x, y]),
        k = p.k(),
        m = q.k(),
        g = z => (z[0] < 150 ? 'ar' : 'on'),
        yp = (z, h) => ({ [g(z)]: [z[0], z[1], z[0] < 150 ? 1 : -1, 0], bas: 5, bak: z[0] < 150 ? -0.8 : 0.9, ...h });
      // kabak sağ elde: uzaktaki sol yana da sağ el uzanır, gövdenin önünden
      if (k) k.ust = { ...yp(a, {}), on: [a[0], a[1], -1, 0], ar: DIZ.ar };
      if (m) m.ust = { ...yp(b, {}), on: [b[0], b[1], -1, 1], ar: DIZ.ar };
    }
    sonraki() {
      // önce pirden dervişe, sonra halkanın bir ucundan öbürüne yanındakine yanındakine
      const D = this.L.findIndex(p => p.ad === 'D');
      if (!this.yon) {
        if (this.i !== D && this.L.length > 1) {
          this.yon = -1;
          return D;
        }
        this.yon = -1;
      }
      if (this.i + this.yon < 0 || this.i + this.yon >= this.L.length) this.yon *= -1;
      return kis(this.i + this.yon, 0, this.L.length - 1);
    }
    meclis(d) {
      const p = this.L[this.i];
      if (!p) return;
      const k = this.oturt(p);
      if (!k) return;
      if (window.AZ) {
        if (!this.top.length) this.dur_();
        return;
      }
      if (!this.ev) {
        this.basla('haz', 2.5);
        this.bakis(p);
      }
      const u = this.f / this.sn,
        e = this.ev,
        ses = this.tur_ < 2 || p.ad === 'D';
      let w = 0;
      if (e === 'haz') {
        // ocakçı: kısa kısa üç çekişle kabağı uyandırır
        const v = (this.f - 0.35) / 0.68,
          i = Math.floor(v),
          z = v - i;
        w = 1;
        k.ust = { ...CEK, kis: z < 0.6 ? 0.8 : 0.3, bas: z < 0.6 ? 4 : 0, ufle: v > 0 && z > 0.6 ? 0.7 : 0 };
        if (v > 0 && i < 3) {
          if (i !== this.pi) {
            this.pi = i;
            if (ses) window.SES?.efekt('fokur');
          }
          if (z > 0.6) this.puf(d, 12, () => this.agizdan(p, 0.62));
          this.puf(d, 2 + i * 2, () => this.boyundan());
        }
        if (u >= 1) this.devret();
      } else if (e === 'al') {
        k.ust = { ...CEK, bak: 0.4 };
        w = yum(kis(u * 1.2 - 0.2));
        if (u >= 1) {
          this.basla('cek', 1.45);
          if (ses) window.SES?.efekt('fokur');
        }
      } else if (e === 'cek') {
        w = 1;
        k.ust = { ...CEK, kis: 0.85, omz: 5 * u, bas: 4 - 3 * u };
        this.puf(d, 5, () => this.boyundan(0.8));
        if (u >= 1) {
          this.goz.set(p.ad, Math.min(1, this.kizar(p) + 0.65));
          k.oturak = { ...OTURUS, kizar: this.kizar(p) };
          this.basla('bekle', 0.4);
        }
      } else if (e === 'bekle') {
        w = 1 - yum(u);
        k.ust = { ...TUT, omz: 6, kis: 1, bas: -1 };
        if (u >= 1) {
          this.basla('ufle', this.yuf() ? 1.9 : 1.6);
          if (ses) window.SES?.efekt('ufle');
        }
      } else if (e === 'ufle') {
        k.ust = { ...TUT, bas: -7 + 3 * u, bak2: -0.8, kis: 0.55, ufle: u < 0.75 ? 1 : 0, kas: 0.5 };
        if (u < 0.75) this.puf(d, this.kart === 'e_harf' && p.ad === 'D' ? 26 : 13, () => this.agizdan(p));
        // arada biri tahliye deliğini açar: kabakta kalan duman bir solukta boşalır, kamış öter
        if (this.yuf() && this.f > 1.1) {
          if (!this.yf) {
            this.yf = 1;
            window.SES?.efekt('yuf');
            this.bakis(p, { gul: 0.5, bas: -1, bak2: 0 });
          }
          this.puf(d, 26, () => this.boyundan(1.2, 90));
        }
        if (u >= 1) {
          this.yf = 0;
          this.son.set(p.ad, this.tur_++);
          this.devret();
        }
      } else if (e === 'gecer') {
        k.ust = { ...TUT };
        if (u >= 1) this.devret();
      } else if (e === 'ver') {
        const q = this.L[this.j];
        this.verme(p, q);
        if (u >= 1) {
          this.gec = { x: this.x, y: this.y, s: this.s, t: 0 };
          this.i = this.j;
          k.ust = null;
          this.bakis(q);
          const s = this.son.get(q.ad);
          this.basla(s !== undefined && this.L.length > 2 && this.tur_ - s < 2 ? 'gecer' : 'al', 0.55);
          this.tasi(q, 0.0001);
          return;
        }
      }
      if (e !== 'haz') this.puf(d, 1.1, () => this.boyundan(0.55));
      this.w += (w - this.w) * kis(d * 12);
      this.tasi(p, d);
    }
    yuf() {
      return this.tur_ > 0 && this.tur_ % 3 === 0;
    }
    devret() {
      if (this.L.length < 2) return this.basla('al', 1.6);
      this.j = this.sonraki();
      this.basla('ver', 0.85);
      this.bakis(this.L[this.i]);
    }
    boyundan(r = 0.6, h = 26) {
      const [x, y] = this.boyun();
      this.tut(
        x + (Math.random() - 0.5) * 8,
        y,
        (Math.random() - 0.5) * (h > 50 ? 60 : 8),
        -h,
        r * (this.s / 0.62),
        h > 50 ? 1.7 : 2.1,
      );
    }
    agizdan(p, r = 1) {
      const [x, y] = this.agzi(p),
        z = p.s / 0.62;
      if (this.kart === 'e_harf' && p.ad === 'D') {
        const h = HARF[(this.hi = ((this.hi ?? -1) + 1) % HARF.length)];
        this.tut(x + 6 * p.yon, y, 0, 0, 0.95, 5.2, [326 - h[0] * 1.2, 168 + h[1] * 1.2]);
        return;
      }
      this.tut(
        x + 5 * p.yon * z,
        y,
        p.yon * (78 + Math.random() * 50) * z,
        (-14 - Math.random() * 16) * z,
        r * z * (0.8 + Math.random() * 0.5),
        2.4,
      );
    }
    // ——— CİLÂ ——— seçimden sonra tepsi dolaşır, kimse mahrum kalmaz
    cila(d) {
      this.puf(d, 1.3, () => this.boyundan(0.5));
      if (window.AZ || this.t < 2.4) return;
      const T = this.T;
      if (!this.ev) {
        this.i = this.L.findIndex(p => p.ad !== 'D' && p.x > 300);
        if (this.i < 0) this.i = 0;
        this.kalan = this.L.length;
        this.yedi = new Set();
        this.gec = null;
        this.basla('ye', 1.5);
        T.style.display = '';
      }
      const p = this.L[this.i],
        k = p && this.oturt(p);
      if (!k) return;
      const u = this.f / this.sn;
      if (this.ev === 'ye') {
        const a = u < 0.35;
        // boş el tepsiden alır, ağzına götürür
        k.ust = {
          on: [214, 300, -1, 0],
          ar: a ? [188, 288, 1, 1] : u < 0.8 ? [146, 140, 1, 0] : DIZ.ar,
          bas: a ? 8 : 0,
          bak2: a ? 1 : 0,
          gul: a ? 0 : 0.5,
        };
        if (!a && !this.yedi.has(p.ad)) {
          this.yedi.add(p.ad);
          this.doldur();
        }
        if (u >= 1) {
          if (this.yedi.size >= this.L.length) {
            this.basla('koy', 0.7);
            this.gec = { x: this.tx, y: this.ty, s: p.s, t: 0 };
            k.ust = null;
          } else {
            this.j = this.sonraki();
            this.basla('ver', 0.7);
          }
        }
      } else if (this.ev === 'ver') {
        const q = this.L[this.j];
        this.verme(p, q);
        if (u >= 1) {
          this.gec = { x: this.tx, y: this.ty, s: p.s, t: 0 };
          k.ust = null;
          this.i = this.j;
          this.basla(this.yedi.has(q.ad) ? 'gecer' : 'ye', this.yedi.has(q.ad) ? 0.35 : 1.5);
        }
      } else if (this.ev === 'gecer') {
        k.ust = { ...TUT };
        if (u >= 1) {
          this.j = this.sonraki();
          this.basla('ver', 0.7);
        }
      }
      const s = this.ev === 'koy' ? 0.6 : p.s,
        h = this.ev === 'koy' ? [ATESX + 4, 452] : this.disa(this.L[this.i], this.L[this.i].k().H || [214, 300]);
      let x = h[0],
        y = h[1] - (this.ev === 'koy' ? 0 : 10 * s);
      if (this.gec) {
        const w = yum(kis((this.gec.t += d) / 0.4));
        x = kar(this.gec.x, x, w);
        y = kar(this.gec.y, y, w);
        if (w >= 1) this.gec = null;
      }
      this.tx = x;
      this.ty = y;
      T.setAttribute('transform', `translate(${n1(x)} ${n1(y)}) scale(${s.toFixed(3)})`);
    }
    doldur() {
      this.T.innerHTML = TEPSI(Math.min(10, this.L.length + 2) - this.yedi.size);
    }
    // yerde duran kabak: uyandığında yanında, siste bulunan ateşin başında
    yan(d) {
      if (window.AZ && this.top.length) return;
      if (window.AZ) {
        const [x, y] = this.boyun();
        for (let i = 0; i < 5; i++) this.tut(x + 10 * S(i * 1.4), y - 8 - i * 13, 0, 0, 0.6 + i * 0.1, 9);
        for (const q of this.top) q.t = 3;
        return;
      }
      this.puf(d, 2.6, () => this.boyundan(0.62));
    }
    ates(d) {
      this.yan(d);
    }
    // subaşının baktığı: kuşakta asılı kabak
    kusak() {
      const G = KUKLA.D()?.G;
      if (!G) return;
      if (this.bel?.parentNode !== G) {
        this.bel?.remove();
        this.bel = document.createElementNS(NS, 'g');
        this.bel.innerHTML = `<path class="kb-t" d="M0-4q-7 16 0 27" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path class="kb-t" d="M0-4q-7 16 0 27" fill="none" stroke="#e2c792" stroke-width="3" stroke-linecap="round"/>`;
        this.kb = new Kabak(this.bel);
        this.kb.bicim(-0.55, this.kb.bosUc(-0.55, 70));
        this.kb.g.setAttribute('transform', `translate(0 ${18 + TEPE * 0.62}) scale(.62)`);
        G.insertBefore(this.bel, KUKLA.D().K);
      }
      this.bel.setAttribute('transform', `translate(120 328) rotate(${n1(window.AZ ? 0 : 2.6 * S(this.t * 1.7))})`);
    }
    kur() {
      if (this.tur === 'kusak') return;
      if (this.tur !== 'yan') {
        this.yer.innerHTML = `<g transform="translate(${ATESX} 444) scale(.62)">${ATES}</g>`;
        this.alev = this.yer.querySelector('.kb-alev');
      }
      this.kb = new Kabak(this.esya);
      const yerde = (x, y, s, c) => {
        this.x = x;
        this.y = y;
        this.s = s;
        this.c = c;
        this.kb.bicim(c, this.kb.bosUc(c));
        this.kb.g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
      };
      if (this.tur === 'yan') yerde(312, 447, 0.66, -0.9);
      if (this.tur === 'ates') yerde(ATESX + 62, 447, 0.64, 0.9);
      if (this.tur === 'cila') {
        yerde(ATESX + 44, 449, 0.56, 0.9);
        this.T = document.createElementNS(NS, 'g');
        this.T.style.display = 'none';
        this.esya.append(this.T);
        this.yedi = new Set();
        this.doldur();
      }
      if (this.tur === 'meclis') {
        // kabağı uyandıran ocakçı: dervişin karşısındaki ilk kişi
        const o = this.L.filter(p => p.ad !== 'D').sort((a, b) => b.s - a.s || a.x - b.x)[0];
        this.i = Math.max(0, this.L.indexOf(o));
        const p = this.L[this.i];
        this.c = -p.yon;
        [this.x, this.y] = this.disa(p, [230, 290]);
        this.s = p.s;
        this.kb.bicim(this.c, this.kb.bosUc(this.c));
      }
    }
  }
  const ATESX = 316,
    DIZ = { on: [218, 334, -1, 0], ar: [82, 334, 1, 0] },
    OTURUS = { ...DIZ, yere: 1, bos: 1, bas: 5, bak2: 0.4 },
    TUT = { on: [240, 292, -1, 0], ar: DIZ.ar, bas: 4, bak: 0.6 },
    CEK = { on: [250, 262, -1, 0], ar: [196, 190, 1, 0], bas: 4, bak: 0.6, bak2: 0.5 };

  // meclise girip oturmayan, kapıda duran kişiler; sözü tutulursa sonunda onlar da oturur
  const AYAKTA = { e_koylu: 'koylu', e_sofu: 'molla' };
  window.KABAK = {
    Kabak,
    BICIM,
    ATESX,
    // bu kartta kabak nasıl görünür: meclis, cila, yan, ates, kusak ya da boş
    tur(k, s, ne) {
      if (!k) return '';
      const sn = ne === 'sonuc';
      if (k.id === 'e_uyku') return 'yan';
      if (k.id === 'subasi') return 'kusak';
      if (k.id === 'y_sis') return ne !== 'kart' && s.sonuc?.ok === true ? 'ates' : '';
      if (k.id === 'devir2' || KARTLAR.esrar.includes(k)) return sn ? 'cila' : 'meclis';
      return '';
    },
    ayakta: (k, tip, s, ne) =>
      AYAKTA[k?.id] === tip && !(ne === 'sonuc' && /(^|[^a-zçğıöşü])oturdu/i.test(s.sonuc?.t || '')),
    // L: [{ad, x, y, s, yon, k}] halkada oturanlar
    kur(tur, key, kart, L, acik) {
      if (M && (M.tur !== tur || M.key !== key)) this.bitir();
      const yeni = !M;
      if (yeni) {
        M = new Meclis(tur, { key, kart, acik });
        window.KABAK.M = M;
      }
      M.kisiler(tur === 'meclis' || tur === 'cila' || tur === 'yan' ? L : []);
      if (yeni) M.kur();
      // kuklalardan sonra yürüsün diye sıranın sonuna geçer
      KUKLA.cikar(M);
      KUKLA.ekle(M);
      M.donuk = false;
    },
    bitir() {
      M?.sil();
      M = window.KABAK.M = null;
    },
    kaldir(f) {
      const k = f();
      if (!k?.oturak) return;
      k.oturak = k.ust = null;
      k.donuk = false;
      k.bagdas(false);
      k.elBos(false);
    },
  };
}
