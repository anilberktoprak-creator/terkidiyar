// KUKLA: insan çizimlerine can verir. Kol, baş, göz, kaş ve ağız ayrı ayrı oynar; jestler yay gibi yumuşak geçer.
// Çizim insan.js'ten gelir. Bu dosya ondan önce de yüklenebilir, çizim araçlarını ancak iş başlayınca kullanır.
{
  const NS = 'http://www.w3.org/2000/svg',
    S = Math.sin,
    PI = Math.PI,
    kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    ras = a => a[(Math.random() * a.length) | 0];
  // Baş dönünce kayan yüz parçaları, çizimlerinin ilk harflerinden tanınır
  const YUZ = [
      'M116 72q14-1',
      'M118 73q13',
      'M150 80q-4',
      'M137 118q13',
      'M143 124q7',
      'M151 109q-14',
      'M139 116q11',
      'M126 104q7',
      'M150 104q-20',
      'M148 81q2',
      'M121 76q4',
      'M172 92l12',
      'M122 84q10',
      // Kanuni’nin yüzü (oyuncu.js)
      'M154 77c0',
      'M146 77c0',
      'M150 115q-9',
      'M142 125q8',
      'M120 72q12',
    ],
    KAS = ['M116 72q14-11', 'M118 73q13', 'M120 72q12'];
  const ELCIZ = 'M-12 6q-4-24 6-30 4 12 6 14l6-22q8 2 4 24 12-8 14 0-4 22-16 28-16 2-20-14z',
    YUMRUK = 'M-11 4q-5-20 10-22 16 0 13 20-10 12-23 2z';
  // sem: semah dönüşü, yere: çöküp oturma, agz: hayvan gibi bağırma, bos: asayı bırakan sol el, ufle: duman üfleyen ağız, kizar: esrardan kızarmış, yarı kapalı göz
  // on: ön el [x, y, dirsek yönü, avuç açık mı], ar: arka el. bak: dönüş, bak2: aşağı, bas: baş eğimi, bdy: çöküş, eg: gövde eğimi, omz: omuz, kas: kaş, kis: göz kısma
  const DUR = {
    bak: 0,
    bak2: 0,
    bas: 0,
    bdy: 0,
    eg: 0,
    omz: 0,
    kas: 0,
    kis: 0,
    gul: 0,
    hayir: 0,
    salla: 0,
    tit: 0,
    zip: 0,
    sers: 0,
    nef: 0,
    kes: 0,
    yere: 0,
    agz: 0,
    bos: 0,
    ufle: 0,
    kizar: 0,
  };
  const JEST = {
    sor: [[0, { on: [268, 212, 0.8, 1], eg: 3, bas: 3, kas: 1 }], [2.2]],
    hayir: [
      [0, { on: [176, 250, -1, 1], eg: -1.5, bas: -2, kas: -0.3, hayir: 1 }],
      [1.7, { on: [176, 250, -1, 1], bas: -2 }],
      [2.4],
    ],
    omuz: [
      [0, { on: [270, 206, 0.9, 1], ar: [32, 210, -0.9, 1], omz: 13, bas: 6, eg: 2, kas: 1.5 }],
      [1.7, { on: [266, 216, 0.9, 1], ar: [36, 220, -0.9, 1], omz: 4, bas: 4, kas: 1 }],
      [2.7],
    ],
    kese: [[0, { on: [262, 206, 0.8, 0], eg: 5, bas: 4, kas: 1.2, salla: 1 }], [2.6]],
    goster: [[0, { on: [284, 192, 0.5, 1], eg: 2, bas: 2, kas: 0.5 }], [2]],
    yukari: [[0, { on: [240, 112, 1, 1], bas: -4, bak2: -1, kas: 0.9 }], [2.2]],
    kalp: [[0, { on: [176, 236, -1, 1], bas: 10, bdy: 6, eg: 3 }], [1.5]],
    kasi: [[0, { on: [192, 58, 1, 0], bas: 8, bak2: 0.6, kas: 1 }], [2.3]],
    dusun: [[0, { on: [172, 148, 0.9, 0], bas: 4, bak2: -0.8, kas: 0.5 }], [2.4]],
    utan: [
      [0, { omz: 7, eg: -3, kas: 1.6, bas: -5 }],
      [0.4, { omz: -9, bdy: 10, bas: 10, eg: 2, bak2: 1.3, kas: -0.6 }],
      [1.1, { on: [186, 84, 1, 0], omz: -9, bdy: 10, bas: 10, eg: 2, bak2: 1.3, kas: -0.6, kis: 0.9 }],
      [3.3, { omz: -4, bdy: 5, bas: 4, bak2: 1 }],
      [4.2],
    ],
    kork: [
      [0, { on: [244, 206, 1, 1], ar: [60, 216, -1, 1], omz: 12, eg: -5, bas: -4, kas: 1.8, tit: 1 }],
      [1.6, { on: [244, 212, 1, 1], ar: [60, 222, -1, 1], omz: 8, eg: -3, kas: 1.3, bak: -0.7 }],
      [2.4, { omz: 3, kas: 0.8, bak: 0.8 }],
      [3.3],
    ],
    sersem: [
      [0, { on: [250, 250, 1, 1], sers: 1, kis: 0.6, bas: 4, kas: 0.6 }],
      [2.2, { on: [192, 70, 1, 0], bdy: 6, bas: 7, kis: 0.7 }],
      [3.6],
    ],
    cosku: [
      [0, { on: [258, 92, 1, 1], zip: 1, kas: 1.2, gul: 1, bas: -3, eg: 1 }],
      [1.7, { gul: 0.6, kas: 0.5 }],
      [2.7],
    ],
    yigit: [
      [0, { on: [244, 104, 1, 0], zip: 1, kas: -0.8, bas: -3, eg: 3 }],
      [1.3, { on: [228, 150, 1, 0], kas: -0.3, bas: -2 }],
      [2.4],
    ],
    soyle: [
      [0, { on: [274, 206, 0.8, 1], eg: 2, kas: 0.8, bas: 3 }],
      [0.9, { on: [250, 228, 0.8, 1], kas: 0.3, gul: 0.5 }],
      [2.2],
    ],
    ac: [[0, { on: [284, 214, 0.5, 1], ar: [18, 220, -0.5, 1], kas: 0.9, bas: -2, gul: 0.4 }], [2]],
    gul: [[0, { gul: 1, kas: 0.6, bas: -2 }], [1.9]],
    kiz: [[0, { on: [250, 176, 1, 0], eg: 4, kas: -1.1, bas: 3, salla: 1 }], [2]],
    sus: [[0, { on: [166, 122, 1, 1], bas: 2, kas: 0.6 }], [1.8]],
    fisil: [[0, { on: [196, 112, 1, 1], eg: 6, bas: 5, bak2: 0.3, kas: 0.7 }], [2.4]],
    bak: [[0, { kas: 1, bas: 3, eg: 2 }], [1.6]],
    yaz: [[0, { on: [212, 262, -1, 0], bak2: 1, bas: 5, salla: 1 }], [2.4]],
    nefir: [
      [0, { on: [204, 128, 1, 0], nef: 1 }],
      [0.45, { on: [206, 121, 1, 0], nef: 1, eg: -2.5, bas: -3, kas: 0.8, kis: 0.6 }],
      [1.9, { on: [204, 128, 1, 0], nef: 1 }],
      [2.2],
    ],
    keskul: [[0, { on: [284, 236, 0.8, 0], kes: 1, eg: 3, bas: 3, kas: 0.7 }], [2.2]],
    sema: [[0, { bos: 1, on: [272, 112, 0.5, 1], ar: [24, 226, -0.5, 1], bas: 7, kis: 1, bak2: -0.4 }]],
    dustu: [
      [0, { bos: 1, on: [276, 140, 0.6, 1], ar: [26, 150, -0.6, 1], eg: -7, kas: 1.7, bas: -6 }],
      [0.32, { bos: 1, yere: 1, on: [262, 236, 1, 1], ar: [38, 236, -1, 1], kas: 1.7, omz: 12, bdy: 8 }],
      [1.15, { bos: 1, yere: 1, on: [262, 300, 1, 1], ar: [38, 300, -1, 1], sers: 1, kis: 0.6, bas: 5, kas: 0.6 }],
      [2.1, { bos: 1, yere: 1, on: [192, 62, 1, 0], ar: [60, 306, -1, 0], bas: 8, bdy: 4, kis: 0.6 }],
      [3.1, { bos: 1, yere: 0.35, on: [236, 300, 1, 0], ar: [64, 300, -1, 0], eg: 4, bas: 4 }],
      [3.55, { kas: 0.5 }],
      [4.1],
    ],
    havla: [
      [
        0,
        { bos: 1, yere: 0.22, on: [236, 246, 1, 0], ar: [64, 246, -1, 0], omz: -6, bdy: 10, bas: 8, kas: -1.3, eg: 3 },
      ],
      [
        0.22,
        { bos: 1, yere: 0.3, on: [262, 214, 1, 1], ar: [38, 214, -1, 1], omz: 9, bas: -7, kas: -1.4, agz: 1, eg: 5 },
      ],
      [1.75, { bos: 1, yere: 0.12, on: [240, 270, 1, 0], ar: [60, 270, -1, 0], kas: -0.6, bas: 3 }],
      [2.2, { gul: 0.3 }],
      [2.8],
    ],
    topla: [
      [0, { on: [252, 330, 0.5, 0], eg: 5, bdy: 12, bas: 9, bak2: 1.3 }],
      [0.9, { on: [222, 262, -1, 0], bas: 3 }],
      [1.5, { on: [252, 330, 0.5, 0], eg: 5, bdy: 12, bas: 9, bak2: 1.3 }],
      [2.4],
    ],
    yara: [[0, { on: [128, 244, -1, 1], bas: -7, bak: -0.8, bak2: 1, kas: -0.4 }], [2.4]],
    duy: [[0, { bak: 1, kas: 1, bas: 3, on: [204, 92, 1, 1] }], [1.5]],
    rahat: [[0, { bak: -0.9, bas: -3 }], [1.5, { bak: 0.9, bas: 3, kas: 0.4 }], [3]],
    gokbak: [[0, { bak2: -1.2, bas: -5, kas: 0.9 }], [2.3]],
  };

  const KU = new Set(),
    OTUR = 200;
  let saat = 0,
    son = 0,
    kay = -999;
  class Kukla {
    constructor(kok, o = {}) {
      this.kok = kok;
      this.o = o;
      this.p = Math.random() * 9;
      this.G = kok.querySelector('.govde2');
      this.B = kok.querySelector('.bas2');
      this.Z = kok.querySelector('.goz');
      kok.classList.add('kuk');
      const G = this.G,
        yol = q => [...G.children].find(e => e.tagName === 'path' && e.getAttribute('d').startsWith(q));
      let kol = o.kol,
        ten = o.ten;
      // kendi ön kolu olan kişilerde: çizili kol kalkar, elindeki eşya ele bağlanır
      const el = yol('M176 282');
      this.E = null;
      if (el) {
        ten = el.getAttribute('fill');
        for (;;) {
          const k = yol('M198 188Q236');
          if (!k) break;
          kol = k.getAttribute('stroke');
          k.remove();
        }
        const esya = [];
        for (let e = el.nextElementSibling; e; e = e.nextElementSibling) esya.push(e);
        el.remove();
        if (esya.length) {
          this.E = document.createElementNS(NS, 'g');
          this.E.append(...esya);
        }
      }
      this.kol = kol;
      this.ten = ten;
      const arkol = G.querySelector('.arkol');
      if (!o.asa) arkol?.remove();
      this.AK = o.asa ? arkol : null;
      this.ET = G.querySelector('.eteg');
      // gölge yerde kalır, sırık elden bırakılınca dik durur: ikisi de gövdeyle eğilmez
      const gl = [...G.children].find(e => e.getAttribute('cy') === '606');
      if (gl) G.before(gl);
      const sr = G.querySelector('.sirik');
      if (sr) {
        G.before(sr);
        if (!o.yan) o.yan = sr;
      }
      this.sabit = !!this.E?.querySelector('.dikili');
      // sapı kavrayan ya da kabı alttan tutan elde eşya öne gelir; yere basan sırık yüzü örtmesin diye açıkta tutulur
      this.onde = !!this.E?.querySelector('.kavra,.avucta');
      this.uzun = !!this.E?.querySelector('.uzun');
      // dervişin elindeki sırık: kolun önündedir, elden bırakılınca gövdenin arkasında dik durur
      this.DO = o.asa ? G.querySelector('.direkon') : null;
      if (this.DO) {
        this.DOY = document.createComment('');
        this.DO.before(this.DOY);
        this.DP = document.createElementNS(NS, 'g');
        G.before(this.DP);
      }
      this.dur = {
        on: this.uzun
          ? [216, 292, -1, 0]
          : this.E
            ? [188, 290, -1, 0]
            : o.asa || o.nefir
              ? [206, 304, -1, 0]
              : [210, 314, -1, 0],
        ar: o.asa ? [66, 318, 1, 0] : [70, 314, 1, 0],
      };
      const ic = this.B.innerHTML;
      this.ay = ic.includes('M150 104q-20') ? 134 : ic.includes('M151 109') ? 124 : ic.includes('M139 116') ? 119 : 121;
      const bas = (e, L) => L.some(q => (e.getAttribute('d') || '').startsWith(q));
      this.y = [...this.B.querySelectorAll('path,g')]
        .filter(
          e =>
            !e.parentNode.closest?.('.goz') &&
            (bas(e, YUZ) ||
              (e.tagName === 'g' &&
                (e.classList.contains('goz') ||
                  e.getAttribute('fill') === '#dff0f5' ||
                  bas(e.firstElementChild || e, ['M132 48', 'M145 109q-15', 'M116 72q14-1'])))),
        )
        .filter((e, i, L) => !L.some(q => q !== e && q.contains(e)));
      this.by = [...this.B.querySelectorAll('path,circle')].filter(
        e => /^M(120 30q30|142 22q8)/.test(e.getAttribute('d') || '') || e.getAttribute('cy') === '8',
      );
      this.k = this.y.filter(e => e.tagName === 'path' && bas(e, KAS));
      this.gb = [...(this.Z?.querySelectorAll('circle') || [])];
      this.gx = this.gb.map(c => +c.getAttribute('cx'));
      this.a = document.createElementNS(NS, 'ellipse');
      this.a.setAttribute('fill', '#4a1a18');
      this.a.setAttribute('stroke', '#2a1a18');
      this.a.setAttribute('stroke-width', 2);
      this.B.append(this.a);
      this.K = document.createElementNS(NS, 'g');
      G.append(this.K);
      const kolc = () => {
        const g = document.createElementNS(NS, 'g');
        g.innerHTML = cizgiUz('M0 0', kol, 20) + `<g><path d="${YUMRUK}" fill="${ten}" ${cz(2.6)}/></g>`;
        return { g, a: g.children[0], b: g.children[1], e: g.children[2], ac: 0 };
      };
      this.AR = kolc();
      this.K.append(this.AR.g);
      if (o.asa) this.AR.g.style.display = 'none';
      this.KA = document.createElementNS(NS, 'g');
      G.prepend(this.KA);
      if (o.nefir) {
        this.N = document.createElementNS(NS, 'g');
        this.N.innerHTML = NEFIR;
        // boruyu kuşağa bağlayan kayış, boru ele alınınca görünmez
        this.NB = document.createElementNS(NS, 'g');
        this.NB.innerHTML = cizgiUz(KAYIS, '#8f5530', 5);
        this.K.append(this.N, this.NB);
      }
      this.ks = G.querySelector('.kesk');
      if (this.ks) {
        this.ksy = document.createComment('');
        this.ks.before(this.ksy);
        this.KE = document.createElementNS(NS, 'g');
        this.KE.innerHTML = `<g transform="translate(-213 -368)">${this.ks.innerHTML}</g><g transform="translate(0 0)" style="display:none">${EKMEK()}</g>`;
        this.KE.firstChild.firstChild.remove();
        this.KE.style.display = 'none';
        this.K.append(this.KE);
      }
      this.ON = kolc();
      if (this.E) this.K.append(this.E);
      this.K.append(this.ON.g);
      if (this.onde) this.K.append(this.E);
      this.d = { ...DUR, on: [...this.dur.on], ar: [...this.dur.ar] };
      this.v = {};
      this.temel = {};
      this.poz = {};
      this.sira = [];
      this.f = 0;
      this.adg = 0;
      this.bos = saat + 4 + Math.random() * 6;
      KU.add(this);
      this.ciz(0);
    }
    // duruş: jest bitince dönülen hâl
    durus(m) {
      this.temel = m || {};
      return this;
    }
    // jest ya da kendi yazılmış sıra; ge: gecikme
    oyna(j, ge = 0, ek) {
      const L = typeof j === 'string' ? JEST[j] : j;
      if (!L || window.AZ) return this;
      this.sira = this.sira.filter(q => q[0] <= saat + ge);
      for (const [t, m, f] of L) this.sira.push([saat + ge + t, m ? { ...m, ...ek } : {}, f]);
      this.bos = saat + ge + 6 + Math.random() * 8;
      return this;
    }
    // elindekini yanına bırakır: meclise otururken iki eli de boş kalır (kabak.js)
    elBos(v) {
      if (!this.E || !!this.ebos === v) return this;
      this.ebos = v;
      this.E.style.display = v ? 'none' : '';
      this.sabit = !v && !!this.E.querySelector('.dikili');
      return this;
    }
    // bağdaş görselini kur/kaldır (hem kabak meclisinde hem normal yere oturmada kullanılır)
    bagdasKur(v) {
      const G = this.G;
      if (!!this.BG === v) return;
      if (!v) {
        this.BG.remove();
        this.BG = null;
        for (const [e, d, c] of this.bgE || []) {
          e.style.display = d;
          c ? e.setAttribute('clip-path', c) : e.removeAttribute('clip-path');
        }
        this.bgE = [];
        return;
      }
      const sv = this.kok.ownerSVGElement;
      if (sv && !sv.querySelector('#kabkes')) {
        const df = document.createElementNS(NS, 'defs');
        df.innerHTML = '<clipPath id="kabkes"><rect x="-60" y="-160" width="420" height="498"/></clipPath>';
        sv.prepend(df);
      }
      let renk = '',
        en = 0;
      this.bgE = [];
      const sakla = e => {
        this.bgE.push([e, e.style.display, e.getAttribute('clip-path')]);
        return e;
      };
      for (const e of G.children) {
        if (e === this.K || e === this.KA || e.matches('.bas2,.arkol,.direkon,.kesk')) continue;
        if (e.matches('.bacak,.ayak')) {
          sakla(e).style.display = 'none';
          continue;
        }
        const b = e.getBBox();
        if (b.y + b.height < 420) continue;
        for (const q of e.localName === 'g' ? e.querySelectorAll('path') : [e]) {
          const f = q.getAttribute('fill') || '',
            w = q.getBBox();
          if (f[0] === '#' && w.width * w.height > en) {
            en = w.width * w.height;
            renk = f;
          }
        }
        if (b.y > 296) sakla(e).style.display = 'none';
        else sakla(e).setAttribute('clip-path', 'url(#kabkes)');
      }
      const c = renk || '#8f5530',
        ciplak = !!G.querySelector('.bacak path[d^="M112 400Q104"]');
      this.BG = document.createElementNS(NS, 'g');
      this.BG.setAttribute('transform', 'translate(150 0) scale(.84 1) translate(-150 0)');
      this.BG.innerHTML = `<path d="M84 300Q10 330 22 378q40 34 128 14 88 20 128-14 12-48-62-78z" fill="${c}" ${cz()}/><path d="M60 372q60-34 150 6M240 372q-50-30-104-8" fill="none" stroke="${koyu(c, 0.4)}" stroke-width="3.500"/>${ciplak ? CORAP(this.ten, 'none') : CORAP()}`;
      this.KA.after(this.BG);
    }
    // bağdaş: bacaklar ve uzun etek gizlenir, yerine kavuşmuş bacaklar gelir (insan.js oturanSvg ile aynı çizim)
    bagdas(v) {
      if (!!this.bg === v) return this;
      this.bg = v;
      this.d.yere = this.d.bos = +v;
      if (this.ot) this.cok(0);
      this.bagdasKur(v);
      return this;
    }
    // kızarmış göz: akın üstüne kırmızı, bebeğin üstüne yarı inmiş kapak gelir
    kizart(v) {
      if (!this.Z || (v < 0.02 && !this.GK)) return;
      if (!this.GK) {
        const yap = ic => {
          const g = document.createElementNS(NS, 'g');
          g.innerHTML = ic;
          return g;
        };
        const ak = this.Z.querySelector('path');
        this.GK = yap(
          `<path class="gk" d="${ak.getAttribute('d')}" fill="#d63a30"/><path class="gk" d="M121 85q5-1 7-3M142 84q-3-2-5-1M160 83q3 0 5 2M180 85q-3-1-5-3" fill="none" stroke="#9c1f1a" stroke-width="1.3"/>`,
        );
        ak.after(this.GK);
        this.KP_ = yap(
          `<path class="gk" d="M118 84Q130 67 144.500 83 131 78.500 118 84zM157.500 83Q172 67 183 84 171 78.500 157.500 83z" fill="${this.ten}" ${cz(2.4)}/><path class="gk" d="M122 91q9 4 17 0M163 91q9 4 16 0" fill="none" stroke="#b0382e" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>`,
        );
        this.Z.append(this.KP_);
      }
      const y = v < 0.02 ? 'none' : '';
      this.GK.style.display = this.KP_.style.display = y;
      this.GK.style.opacity = (0.88 * kis(v)).toFixed(2);
      this.KP_.style.opacity = kis(v * 2.5).toFixed(2);
      // kapak yukarıdan iner
      this.KP_.firstChild.setAttribute('transform', `translate(0 ${((1 - kis(v * 1.2)) * -4).toFixed(1)})`);
    }
    birak() {
      this.sira = [];
      this.poz = {};
      if (this.dn) this.dur_();
      return this;
    }
    // semah: sn saniyede n tam dönüş. Hızlanarak girer, yavaşlayıp yüzü bize dönük durur
    sema(sn, n = 3) {
      if (window.AZ) return this;
      this.birak().oyna([
        [0, JEST.sema[0][1]],
        [sn - 0.15, {}],
      ]);
      this.dn = { t: saat, sn, n };
      this.elde();
      return this;
    }
    // eklemleri kukla oynatırken biçem dosyasındaki salınımlar durur
    elde() {
      this.kok.classList.toggle('elde', !!(this.dn || this.ot));
    }
    dur_() {
      this.dn = null;
      this.fi = 0;
      adimla(this.kok, 0, 0);
      this.ET?.removeAttribute('transform');
      this.ks?.removeAttribute('transform');
      this.arkada(null);
      this.elde();
    }
    // arkadan görünüş: gövdenin ve başın önü gizlenir, yerine sırt çizimi gelir (insan.js dervisSirt)
    cevir(v) {
      if (!this.o.sirt || v === !!this.gs_) return;
      const G = this.G,
        B = this.B,
        yap = () => {
          const g = document.createElementNS(NS, 'g');
          g.style.display = 'none';
          return g;
        };
      if (!this.SG) {
        const s = this.o.sirt();
        this.SG = yap();
        this.SG.innerHTML = s.govde;
        (this.ksy || B).before(this.SG);
        this.SB = yap();
        this.SB.innerHTML = s.bas;
        B.append(this.SB);
        this.onu = [...G.children].filter(
          e =>
            e !== B &&
            e !== this.SG &&
            e !== this.K &&
            e !== this.KA &&
            !e.matches('.bacak,.ayak,.arkol,.direkon,.kesk'),
        );
        this.yuzu = [...B.children].filter(e => e !== this.SB);
      }
      this.gs_ = v;
      for (const e of [...this.onu, ...this.yuzu]) e.style.display = v ? 'none' : '';
      this.SG.style.display = this.SB.style.display = v ? '' : 'none';
    }
    // dönerken öteki yana geçen kol gövdenin arkasında kalır
    arkada(K) {
      if (this.gk === K) return;
      const sag = K === this.ON;
      if (this.ks && sag !== !!this.ksa) {
        this.ksa = sag;
        sag ? this.KA.append(this.ks) : this.ksy.after(this.ks);
      }
      if (this.N) for (const e of [this.N, this.NB]) sag ? this.KA.append(e) : this.K.insertBefore(e, this.KE || null);
      if (this.gk) this.K.insertBefore(this.gk.g, this.gk === this.AR ? this.K.firstChild : null);
      this.gk = K;
      if (K) this.KA.append(K.g);
    }
    konus(sn) {
      this.soz = saat + sn;
      return this;
    }
    adim(f, g) {
      this.f = f;
      this.adg = g;
    }
    ekmek(v) {
      if (this.KE) this.KE.children[1].style.display = v ? '' : 'none';
    }
    ilerle(d) {
      while (this.sira.length && saat >= this.sira[0][0]) {
        const [, m, f] = this.sira.shift();
        this.poz = m;
        f?.();
      }
      if (!this.sira.length && saat > this.bos) {
        this.bos = saat + 7 + Math.random() * 9;
        if (!Object.keys(this.poz).length && !this.adg)
          this.oyna(ras(this.o.asa ? ['rahat', 'gokbak', 'rahat', 'dusun'] : ['rahat', 'gokbak']));
      }
      // oturak: meclisteki oturuş. ust: kabak elindeyken her jestin önüne geçen duruş
      const h = { ...DUR, ...this.dur, ...this.temel, ...this.oturak, ...this.poz, ...this.ust };
      // sırığı ya da kucağındakini tutan el yerinden oynamaz, sözü öteki el anlatır
      // elinde eşya olan yüzüne onunla dokunmaz: yüze giden jesti boş el yapar
      const yuze = this.E && !this.ebos && this.poz.on && !h.nef && h.on[0] < 232 && h.on[1] < 160;
      if ((this.sabit || yuze) && (this.poz.on || this.temel.on)) {
        if (!(this.poz.ar || this.temel.ar)) h.ar = [300 - h.on[0], h.on[1], -h.on[2], h.on[3]];
        h.on = this.dur.on;
      }
      if (this.adg) {
        const s = S(this.f) * this.adg;
        if (!this.E && !this.poz.on) h.on = [212 + s * 26, 312, -1, 0];
        if (!this.poz.ar) h.ar = [72 - s * 26, 314, 1, 0];
        h.eg += 2.5 * this.adg;
      }
      // yay: hedefi azıcık geçip yerine oturur
      const yay = (x, v, b, s = 130, q = 17) => {
        const n = Math.ceil(d / 0.017);
        for (let i = 0; i < n; i++) {
          v += (((b - x) * s - v * q) * d) / n;
          x += (v * d) / n;
        }
        return [x, v];
      };
      for (const a in DUR)
        [this.d[a], this.v[a]] = window.AZ
          ? [h[a], 0]
          : yay(
              this.d[a],
              this.v[a] || 0,
              h[a],
              a === 'kes' || a === 'nef' ? 200 : 130,
              a === 'kes' || a === 'nef' ? 28 : 17,
            );
      for (const a of ['on', 'ar'])
        for (let i = 0; i < 3; i++) {
          const k = a + i;
          [this.d[a][i], this.v[k]] = window.AZ
            ? [h[a][i], 0]
            : this.adg && !this.poz[a]
              ? yay(this.d[a][i], this.v[k] || 0, h[a][i], 420, 34)
              : yay(this.d[a][i], this.v[k] || 0, h[a][i]);
        }
      this.d.on[3] = h.on[3];
      this.d.ar[3] = h.ar[3];
      if (this.dn) {
        const D = this.dn,
          u = (saat - D.t) / D.sn;
        if (u >= 1) this.dur_();
        else {
          const a = 0.16,
            b = 0.24,
            e =
              u < a ? (u * u) / (2 * a) : u > 1 - b ? 1 - a / 2 - b / 2 - ((1 - u) * (1 - u)) / (2 * b) + 0 : u - a / 2;
          this.fi = (2 * PI * D.n * e) / (1 - a / 2 - b / 2);
          this.sm = kis(Math.min(u, 1 - u) * 9);
          adimla(this.kok, this.fi * 1.5, 0.42 * this.sm);
        }
      }
      this.ciz(window.AZ ? 0 : saat);
    }
    kolCiz(K, sx, sy, [hx, hy, yan, ac], L = 72) {
      let dx = hx - sx,
        dy = hy - sy,
        d = Math.hypot(dx, dy) || 1;
      const m = L * 2 - 1;
      if (d > m) {
        hx = sx + (dx / d) * m;
        hy = sy + (dy / d) * m;
        dx = hx - sx;
        dy = hy - sy;
        d = m;
      }
      const h = Math.sqrt(L * L - (d * d) / 4) * yan * 1.64,
        mx = sx + dx / 2 - (dy / d) * h,
        my = sy + dy / 2 + (dx / d) * h,
        y = `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}`;
      K.a.setAttribute('d', y);
      K.b.setAttribute('d', y);
      K.e.setAttribute(
        'transform',
        `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${((Math.atan2(hy - my, hx - mx) * 180) / PI + 90).toFixed(1)})`,
      );
      if (K.ac !== ac > 0.5) {
        K.ac = ac > 0.5;
        K.e.firstChild.setAttribute('d', K.ac ? ELCIZ : YUMRUK);
      }
      return [hx, hy];
    }
    ciz(t) {
      const m = this.d,
        p = this.p,
        b = m.bak,
        ne = S(t * 1.9 + p),
        g = m.gul,
        gz = g > 0.05 ? Math.abs(S(t * 11)) : 0,
        q = this.G,
        B = (e, v) => e.setAttribute('transform', v),
        n = x => x.toFixed(2);
      const eg = m.eg + 0.35 * S(t * 0.9 + p) + m.sers * 4 * S(t * 3.4),
        yk = -(m.zip > 0.05 ? m.zip * 22 * Math.abs(S(t * 6.5)) : 0) - gz * g * 2.5,
        tt = m.tit * 2.4 * S(t * 47),
        gv = `rotate(${n(eg)} 150 604) translate(${n(tt)} ${n(yk)})`,
        bs = kis(m.bos),
        ot = m.yere > 0.01 ? m.yere : 0;
      // dönüşte gövde hiç incelip kaybolmaz: genişliği azalır, yüz kayıp arkaya geçer, sırt görünür
      const D = this.dn,
        c = D ? Math.cos(this.fi) : 1,
        sn = D ? S(this.fi) : 0,
        ar = c < 0.2,
        yn = ar ? -1 : 1,
        ge = D ? 0.8 + 0.2 * Math.abs(c) : 1,
        cx = (x, o = 0) => (D ? 150 + ((x - 150) * Math.abs(c) + o) / ge : x);
      B(
        q,
        gv +
          (ot ? ` translate(0 ${n((this.bg ? 200 : OTUR) * ot)})` : '') +
          (D ? ` translate(150 0) scale(${n(ge * yn)} 1) translate(-150 0)` : ''),
      );
      for (const e of [this.o.yan, this.DP])
        if (e)
          B(
            e,
            bs > 0.01 ? `rotate(${n(eg * (1 - bs))} 150 604) translate(${n(tt * (1 - bs))} ${n(yk * (1 - bs))})` : gv,
          );
      if ((ot || this.ot) && !this.bg) this.cok(ot);
      if (D && this.ET) {
        const et = `translate(150 322) skewX(${n(9 * S(this.fi * 2) * this.sm)}) scale(${n(1 + 0.3 * this.sm)} ${n(1 - 0.07 * this.sm)}) translate(-150 -322)`;
        B(this.ET, et);
        const e2 = this.SG?.querySelector('.eteg');
        if (e2) B(e2, et);
      }
      B(
        this.B,
        `translate(${n(b * 5)} ${n(m.bdy + ne * 1.2 - m.omz * 0.3 - gz * g * 2)}) rotate(${n(m.bas + b * 2 + 0.9 * S(t * 0.8 + p) + m.sers * 7 * S(t * 3.4 + 1) + (m.agz > 0.05 ? m.agz * 5 * S(t * 12) : 0))} 150 146)`,
      );
      const k0 = (t + p) % 3.9,
        kp = t && k0 < 0.14 ? 0.1 : 1,
        yan = b + (m.hayir > 0.05 ? m.hayir * 0.75 * S(t * 9) : 0),
        s = Math.max(0.08, kp * (1 - 0.62 * kis(m.kis)));
      const yz = D ? `translate(${n(150 + sn * 34)} 0) scale(${n(Math.max(0.05, c))} 1) translate(-150 0) ` : '';
      this.cevir(ar);
      B(this.a, yz);
      for (const e of this.by) B(e, yz);
      for (const e of this.y) {
        const z = e === this.Z;
        B(
          e,
          `${yz}translate(${n(yan * 8)} ${n(m.bak2 * 4 - (this.k.includes(e) ? m.kas * 7 : 0) + (z ? 84 * (1 - s) : 0))})${z ? ` scale(1 ${n(s)})` : ''}`,
        );
      }
      this.gb.forEach((c, i) => {
        c.setAttribute('cx', n(this.gx[i] + yan * 4.5));
        c.setAttribute('cy', n(83 + m.bak2 * 3));
      });
      const kon = this.soz > saat && t ? Math.abs(S(t * 13 + p)) * (0.35 + 0.65 * Math.abs(S(t * 4.3))) * 6 : 0,
        hv = m.agz > 0.05 ? m.agz * (5 + 8 * Math.abs(S(t * 6))) : 0,
        a = Math.max(kon, g * 4.5, hv, m.ufle * 5);
      {
        // ağzın gövde ölçüsündeki yeri: kamışın ucu ve duman buraya gelir (kabak.js)
        const r = ((m.bas + b * 2 + 0.9 * S(t * 0.8 + p)) * PI) / 180,
          x = yan * 8,
          y = this.ay + m.bak2 * 3 - 146;
        this.Ag = [
          150 + b * 5 + x * Math.cos(r) - y * S(r),
          146 + m.bdy + ne * 1.2 - m.omz * 0.3 + x * S(r) + y * Math.cos(r),
        ];
      }
      this.a.setAttribute('cx', n(150 + yan * 8));
      this.a.setAttribute('cy', n(this.ay + m.bak2 * 3));
      this.a.setAttribute('rx', a > 0.6 ? n(6 + g * 4 + hv * 0.55) : 0);
      this.a.setAttribute('ry', a > 0.6 ? n(a) : 0);
      const om = 190 - m.omz + ne * 1.1 + m.bdy * 0.4,
        ss = m.salla > 0.05 ? m.salla * S(t * 9) : 0;
      const ser = !this.AK || bs > 0.03;
      if (ser !== this.ser) {
        this.ser = ser;
        this.AR.g.style.display = ser ? '' : 'none';
        if (this.AK) this.AK.style.display = ser ? 'none' : '';
        if (this.DO) {
          ser ? this.DP.append(this.DO) : this.DOY.after(this.DO);
          this.DO.lastElementChild.style.display = ser ? 'none' : '';
        }
      }
      // sırığı ya da kucağı bırakmayan kişide sallanan el öteki eldir
      const s1 = this.sabit ? 0 : ss,
        s2 = this.sabit ? ss : 0,
        uz = (x, y, h) => (D ? Math.max(20, Math.hypot(h[0] - x, h[1] - y) / 2 + 3) : 72),
        oh = [cx(m.on[0] + s1 * 3), m.on[1] + s1 * 4, m.on[2], m.on[3]],
        ah = [cx(m.ar[0] + s2 * 3), m.ar[1] + s2 * 4, m.ar[2], m.ar[3]],
        ox = cx(198),
        ax = cx(104);
      if (D) this.arkada(Math.abs(sn) < 0.25 ? null : sn > 0 ? this.ON : this.AR);
      if (D && this.ks) B(this.ks, `translate(${n(cx(213) - 213)} 0)`);
      if (ser) this.kolCiz(this.AR, ax, om, ah, uz(ax, om, ah));
      const H = this.kolCiz(this.ON, ox, om, oh, uz(ox, om, oh));
      this.kizart(m.kizar);
      this.H = H;
      const sk = this.o.kese ? kis(m.salla) : 0;
      if (this.E)
        B(this.E, `translate(${n(H[0] - 186 + 10 * sk)} ${n(H[1] - 288 + 20 * sk)}) rotate(${n(s1 * 9)} 186 288)`);
      if (this.N) {
        const u = kis(m.nef),
          w = kis(m.nef * 5),
          x = cx(198) + (H[0] - cx(198)) * w,
          y = 308 + (H[1] - 308) * w;
        this.NB.style.display = w > 0.02 ? 'none' : '';
        B(this.NB, `translate(${n(cx(198))} 308)`);
        B(this.N, `translate(${n(x)} ${n(y)}) rotate(${n(96 * (1 - u))}) translate(-204 -127)`);
      }
      if (this.KE) {
        const w = kis(m.kes),
          v = w > 0.02;
        this.KE.style.display = v ? '' : 'none';
        this.ks.style.display = v ? 'none' : '';
        if (v)
          B(
            this.KE,
            `translate(${n(213 + (H[0] + 14 - 213) * w)} ${n(368 + (H[1] + 30 - 368) * w)}) rotate(${n(3 * S(t * 2) + 4 * m.salla * S(t * 17))})`,
          );
      }
    }
    // yere oturma: inişte bacaklar ayakları yerde tutarak kısalır, oturunca düzgün bağdaşa geçer
    cok(o) {
      this.ot = o;
      this.elde();
      const G = this.G,
        B = (e, v) => (v ? e.setAttribute('transform', v) : e.removeAttribute('transform'));
      const bag = o >= 0.65;
      if (bag !== !!this.otBg) {
        this.otBg = bag;
        if (bag) {
          for (const k of ['a', 'b']) {
            const b = G.querySelector('.bacak.' + k),
              f = G.querySelector('.ayak.' + k);
            if (b) B(b, '');
            if (f) B(f, '');
          }
          for (const [e] of this.et_ || []) B(e, '');
          this.bagdasKur(true);
        } else this.bagdasKur(false);
      }
      if (this.otBg) return;
      for (const [k, x] of [
        ['a', 130],
        ['b', 172],
      ]) {
        const b = G.querySelector('.bacak.' + k),
          f = G.querySelector('.ayak.' + k);
        if (b) B(b, o ? `translate(${x} 404) scale(1 ${Math.max(0.2, 1 - o).toFixed(3)}) translate(${-x} -404)` : '');
        if (f) B(f, o ? `translate(0 ${(-OTUR * o).toFixed(1)})` : '');
      }
      this.et_ ??= [...G.children]
        .filter(
          e => !e.matches('.bacak,.ayak,.bas2,.arkol,.direkon,.kesk') && e !== this.K && e !== this.KA && e !== this.BG,
        )
        .map(e => {
          const b = e.getBBox();
          return [e, b.y, b.y + b.height];
        })
        .filter(q => q[2] > 604 - OTUR && q[1] > 160);
      for (const [e, u, a] of this.et_)
        B(
          e,
          o
            ? u > 430
              ? `translate(0 ${(-(a - 604 + OTUR) * o).toFixed(1)})`
              : `translate(0 ${u}) scale(1 ${Math.max(0.25, 1 - (1 - (604 - OTUR - u) / (a - u)) * o).toFixed(3)}) translate(0 ${-u})`
            : '',
        );
    }
    sil() {
      KU.delete(this);
    }
  }
  const EKMEK = () =>
    `<ellipse rx="26" ry="13" fill="#d99a4e" ${cz()}/><path d="M-12-6l6 9M-1-8l6 10M10-7l5 8" stroke="#8a5226" stroke-width="3" stroke-linecap="round"/>`;

  // ——— SAAT ——— yalnız görünen kuklalar oynar; ekran kapalıyken jestler de bekler
  addEventListener('scroll', () => (kay = performance.now()), { passive: true });
  (function don(t) {
    if (document.hidden) {
      son = t;
      setTimeout(() => requestAnimationFrame(don), 1000);
      return;
    }
    let canli = 0;
    for (const k of KU) {
      if (!k.kok.isConnected) {
        k.sil();
        continue;
      }
      if (k.o.acik && !k.o.acik()) continue;
      if (window.AZ && k.donuk) continue;
      canli = 1;
      break;
    }
    if (!canli) {
      son = t;
      setTimeout(() => requestAnimationFrame(don), 350);
      return;
    }
    requestAnimationFrame(don);
    if (t - son < (window.HAFIF ? 64 : 31)) return;
    const d = son ? Math.min(0.1, (t - son) / 1000) : 0.03;
    son = t;
    if (t - kay < 140) return;
    saat += d;
    for (const k of KU) {
      if (!k.kok.isConnected) {
        k.sil();
        continue;
      }
      if (k.o.acik && !k.o.acik()) continue;
      if (window.AZ && k.donuk) continue;
      k.donuk = !!window.AZ;
      if (k.donuk) k.birak();
      k.once?.(d);
      k.ilerle(d);
    }
  })(0);

  // ——— AVLUDAKİ KONUŞMALAR ——— söz: [söyleyenin jesti, karşısındakinin jesti]
  const SOZ = {
    'Çift resmi, bennak, mücerred… Sen hangisisin derviş?': ['yaz', 'bak'],
    'Hiçbiri. Ben yokum.': ['omuz2', 'kasi'],
    'Defterde “yok” diye bir hane yok.': ['hayir'],
    'Devletten sadaka mı istiyorsun?': ['sor'],
    'Köylüden aldığını geri istiyorum.': ['goster', 'kork'],
    'Tamam, tamam! Yazdım: bir adet gürültü.': ['kork'],
    'Öşrü verdim, öküz gitti. Öküz gitti, tarla kaldı. Tarla kimin şimdi?': ['omuz', 'bak'],
    'Ekenin.': ['goster'],
    'Kadı öyle demiyor.': ['hayir'],
    'Kadı hiç ekti mi?': ['sor', 'gul'],
    'Rüzgâr istedi, verdim.': ['yukari'],
    'Benimkini de alsın!': ['cosku', 'gul'],
    'Yük oluyordu, bıraktım.': ['soyle'],
    'Ya geri gelirse?': ['sor'],
    'Yine bırakırım.': ['ac2'],
    'Anama söyleme, ben de derviş olacağım.': ['sus', 'kalp'],
    'Kapı bu yanda derviş, içeri gelsene.': ['goster'],
    'Kapıyı gördüm hoca, eşiğinde oturuyorum.': ['hayir'],
    'Eşikte oturulur mu?': ['omuz'],
    'İçeri girenler hep ona basıp geçiyor. Biri de hâlini sorsun.': ['kalp', 'dusun'],
    'Dede, biz bu hikâyeyi dinliyor muyuz, içinde miyiz?': ['dusun'],
    'İnsan dinlediği hikâyenin içindedir oğul.': ['yukari'],
    'Şu camı gözüne takmış delikanlı kim?': ['goster', 'bak'],
    'Ben daha doğmadım, kusura bakma.': ['kalp'],
    'Olsun. Doğanların da çoğu haberini almadı.': ['gul', 'gul'],
    'Ağaya kilim dokudum, nakışını beğenmemiş.': ['kiz'],
    'Ne dokumuştun?': ['sor'],
    'Kendisini.': ['omuz', 'gul'],
    'Desene ilk defa aynaya baktı.': ['gul', 'gul'],
    'Dervişe selam ver oğlum.': ['goster', 'bak'],
    'Aleykümselam.': ['kalp'],
    'Ne dediğini anladın mı?': ['sor'],
    'Zincirin hangi ucu daha ağır, onu sordu.': ['dusun', 'utan'],
    'Bir mısram eksik. Üç gündür arıyorum.': ['dusun'],
    'Geldi! Eksik olan susmakmış.': ['cosku', 'gul'],
    'Vezne uymadı.': ['hayir'],
    'Ama dağa uydu, bırakıyorum öyle.': ['ac'],
    'Çaldıran’dan beri yürüyorum. İki ordu da geceleri aynı türküyü söylüyordu.': ['kalp', 'bak'],
    'Kim kazandı?': ['sor'],
    'Kargalar.': ['yukari', 'gokbak'],
    'Otur, soluklan. Burada saf tutulmaz.': ['goster', 'kalp'],
    'İnsanın yüzünde yedi hat yazılıdır. Sen hepsini kazıtmışsın. Nasıl okuyacağım seni?': ['yukari', 'bak'],
    'Boş sayfa da okunur.': ['soyle'],
    'En zoru odur.': ['dusun'],
    'Acelemiz yok.': ['kalp', 'gul'],
    'Yarısı senin. Öbür yarısı da senin, ben toktum zaten.': ['kalp'],
    'Bak bu, kadıdan daha iyi teşekkür ediyor.': ['gul'],
    'Dil öğrenmek böyle başlar.': ['yukari'],
    'Buğday kaça hemşerim?': ['sor', 'bak'],
    'Satılık değil, yemelik.': ['hayir'],
    'İki katını veririm.': ['kese', 'bak'],
    'Akçeyi değirmene versem un çıkar mı?': ['omuz', 'kasi'],
    'Koca pazarı bir soruyla kapattı.': ['gul', 'kasi'],
    'Duydun mu, padişah yine sefere çıkacakmış.': ['fisil', 'bak'],
    'Yine mi? Bizim dam akıyor.': ['omuz'],
    'Sefer damdan mühimmiş.': ['yukari'],
    'Yağmur öyle demiyor.': ['hayir'],
    'Yağmur haklı.': ['gokbak', 'gul'],
    'Yol ver derviş! Benim pirim de Hacı Bektaş’tır.': ['kiz', 'bak'],
    'Selam söyle. Kimin kılıcını taşıdığını da söyle.': ['kalp', 'utan'],
    'Ulufem var benim, ne diyeyim…': ['kasi'],
    'Eyvallah. Bunu kimseye anlatma.': ['sus', 'gul'],
    'Mehterden iyi üflüyorsun, vallahi.': ['cosku'],
    'Mehter yürüt diye üfler, ben uyan diye.': ['yukari'],
    'Hû!': ['kalp'],
    'Oradan.': ['goster'],
    'Oraya.': ['goster'],
    'Durana uzun.': ['yukari', 'gul'],
    'Şşş. Kımıldama.': ['sus'],
    'Her iki hâlde de selam verilir.': ['kalp'],
    'Fetva hazır.': ['soyle'],
    'Soru neydi kadı efendi?': ['sor'],
    'Onu da yazarız.': ['omuz'],
    'Cevabı önce, sorusu sonra. Kervan böyle soyulur.': ['hayir', 'kork'],
    '{Amca}, camın arkasından bize bakan kim?': ['goster'],
    'Yolcu. Gelecek de elini bir türlü “Yeni oyun”a götüremiyor.': ['fisil'],
    'Korkuyor mu?': ['kork'],
    'Yol da ondan korkuyor. Ödeşirler.': ['gul', 'gul'],
    'Derviş, bir dua et de vergi memuru bizim köyü bulamasın.': ['kalp', 'bak'],
    'Yolu dolandırdım. Üç gün aynı köprüden geçer artık.': ['ac2', 'gul'],
    'Ömrüne bereket!': ['kalp'],
    'Tabelayı çevirsek daha çabuk olur.': ['fisil'],
    'Bizim oğlan çevirdi bile.': ['gul', 'gul'],
  };
  // asa tutan derviş iki kolunu birden açamaz, tek eliyle anlatır
  JEST.omuz2 = [[0, { on: [270, 206, 0.9, 1], omz: 12, bas: 6, kas: 1.4 }], [2]];
  JEST.ac2 = [[0, { on: [284, 204, 0.6, 1], kas: 0.9, bas: -3, gul: 0.3 }], [2]];
  const jestSec = t =>
    SOZ[t] || [/\?$/.test(t) ? 'sor' : /!$/.test(t) ? 'cosku' : /^[….]+$/.test(t) ? 'dusun' : 'soyle'];

  const dervisKukla = (kok, tip, { tk, ...ek } = {}) => {
    const k = KILIK[tip] || KILIK.meczup;
    return new Kukla(kok, {
      ten: k.ten,
      kol: k.kolRenk || k.ten,
      asa: 1,
      nefir: 1,
      sirt: () => dervisSirt(tip, tk),
      ...ek,
    });
  };

  // ——— OYUN İÇİNDEKİ SAHNE ———
  let D = null,
    gelen = null;
  const orta = () => document.getElementById('orta'),
    acik = () =>
      document.getElementById('giris').hidden &&
      !window.INTRO?.acikMi() &&
      !window.FINAL?.acikMi() &&
      !window.ORTULU?.();
  function giydir(kok, tip, ek = {}) {
    D?.sil();
    D = dervisKukla(kok, tip, { acik, ...(ek.kol ? ek : { tk: ek.tk }), yan: document.getElementById('nisan') });
  }
  const temiz = () => {
    if (gelen) {
      gelen.g.remove();
      gelen.k.sil();
      gelen = null;
    }
    D?.birak().durus();
    D?.ekmek(0);
  };
  // biri yürüyüp dervişin yanına gelir, işini görür, döner gider. Zamanlar geldiği andan sayılır
  function gel(tip, is) {
    const K = window.AVLU?.KIM[tip];
    if (!K || window.AZ || !D) return 0;
    const g = document.createElementNS(NS, 'g'),
      d = document.getElementById('dervis'),
      o = 0.6 * (K.o || 1),
      x0 = 1090,
      x1 = tip === 'cocuk' ? 384 : 416;
    g.id = 'komsu';
    g.innerHTML = K.c();
    d.before(g);
    const k = new Kukla(g, {
        acik,
        ...(KILIK[tip] ? { ten: KILIK[tip].ten, kol: KILIK[tip].kolRenk || KILIK[tip].ten } : {}),
      }),
      G = (gelen = { g, k });
    let x = x0,
      yon = -1,
      hedef = x1,
      f = 0,
      hz = 0,
      v = 0;
    const koy = () =>
      g.setAttribute(
        'transform',
        `translate(${x.toFixed(1)} ${(439 - (hz ? Math.abs(Math.cos(f)) * 8 * hz * o : 0)).toFixed(1)}) scale(${-o * (yon < 0 ? 1 : -1)} ${o}) translate(-150 -604)`,
      );
    k.once = dt => {
      const u = hedef - x;
      hz = kis(Math.abs(u) / 60) * (Math.abs(u) > 1 ? 1 : 0);
      if (hz) {
        v = Math.min(v + dt * 900, 330);
        const a = Math.min(Math.abs(u), v * Math.max(0.3, hz) * dt);
        x += Math.sign(u) * a;
        yon = Math.sign(u);
        f += dt * 8.5 * Math.max(0.5, hz);
        adimla(g, f, hz);
        if (Math.abs(hedef - x) <= 1) {
          x = hedef;
          hz = 0;
          adimla(g, 0, 0);
          if (hedef === x0) {
            if (gelen === G) gelen = null;
            g.remove();
            k.sil();
            return;
          }
          k.durus({ bak: 1, ...(tip === 'cocuk' ? { bak2: -1 } : {}) });
          is(k, () => {
            v = 0;
            hedef = x0;
            k.birak().durus();
          });
        }
      }
      k.adim(f, hz);
      koy();
    };
    koy();
    return 1;
  }
  function adimla(g, f, h) {
    const s = S(f),
      c = Math.cos(f),
      R = (q, d, x, y, z = 0) =>
        g.querySelector(q)?.setAttribute('transform', `translate(0 ${z.toFixed(1)}) rotate(${d.toFixed(1)} ${x} ${y})`);
    R('.bacak.a', s * 13 * h, 130, 404, -Math.max(0, c) * 5 * h);
    R('.bacak.b', -s * 13 * h, 172, 404, -Math.max(0, -c) * 5 * h);
    R('.ayak.a', 0, 0, 0, -Math.max(0, s) * 12 * h);
    R('.ayak.b', 0, 0, 0, -Math.max(0, -s) * 12 * h);
  }
  const KIMLER = {
      pazar: ['tuccar', 'koylu', 'kadin'],
      kasaba: ['tuccar', 'komsu', 'cocuk', 'koylu'],
      kadi: ['molla', 'koylu'],
      tekke: ['dede', 'komsu', 'koylu'],
      koy: ['kadin', 'koylu', 'cocuk', 'komsu'],
      dag: ['koylu', 'kadin'],
      yol: ['koylu', 'tuccar', 'kadin'],
    },
    kimGelir = y => ras(KIMLER[y] || KIMLER.koy);
  const IS = {
    dilen(y) {
      const bekle = { on: [284, 236, 0.8, 0], kes: 1, eg: 3, bas: 3, kas: 0.5, bak: 1 };
      D.oyna([[0, bekle]]);
      gel(kimGelir(y), (k, git) => {
        const ek = document.createElementNS(NS, 'g');
        ek.innerHTML = EKMEK();
        ek.setAttribute('transform', 'translate(186 262)');
        k.oyna([
          [0, { on: [284, 230, 0.8, 0], eg: 4, bas: 5, bak: 1, bak2: 1 }],
          [
            0.55,
            { on: [220, 300, -1, 0], kas: 1 },
            () => {
              window.SES?.efekt('tik');
              D?.ekmek(1);
              D?.oyna([
                [0, { ...bekle, salla: 1, bak2: 1.2, kas: 1.2 }],
                [0.6, { ...bekle, bak2: 0.4 }],
                [1.1, { on: [176, 236, -1, 1], eg: 4.5, bas: 12, bdy: 7, bak: 1 }, () => D.ekmek(0)],
                [2.7, { bak: 1, gul: 0.4 }],
                [3.6],
              ]);
            },
          ],
          [1.7, { on: [176, 234, -1, 1], eg: 3, bas: 11, bdy: 4 }],
          [2.9, {}, git],
        ]);
      }) || D.oyna([[2.4]]);
    },
    karis(y) {
      D.oyna([
        [0, { bak: 1, kas: 0.8, on: [284, 204, 0.6, 1] }],
        [1.2, { bak: 1 }],
      ]);
      gel(kimGelir(y), (k, git) => {
        D?.durus({ bak: 1 });
        D?.oyna('kalp');
        k.oyna('kalp')
          .oyna(ras(['omuz', 'fisil', 'sor']), 1.5)
          .konus(4.2);
        D?.oyna(ras(['dusun', 'bak']), 1.9);
        D?.oyna('gul', 4.2);
        k.oyna(
          [
            [0, { gul: 1, kas: 0.6 }],
            [1.7, { on: [176, 236, -1, 1], bas: 9 }],
            [
              2.6,
              {},
              () => {
                git();
                D?.durus();
              },
            ],
          ],
          4.3,
        );
      });
    },
    nefir() {
      D.oyna('nefir');
    },
    baskin() {
      D.oyna([
        [0, { on: [204, 128, 1, 0], nef: 1, kas: -0.7 }],
        [1.6, { on: [244, 104, 1, 0], zip: 1, kas: -0.9, eg: 3 }],
        [3.2],
      ]);
    },
    hayrat() {
      D.oyna('topla');
    },
    topla() {
      D.oyna('topla');
    },
    ortak() {
      D.oyna('ac2');
      D.oyna('kalp', 1.9);
    },
    yara() {
      D.oyna('yara');
    },
    sema(sn) {
      D.sema(sn, Math.min(5, 3 + ((+orta().style.getPropertyValue('--dk') || 5) - 5) / 2));
    },
    hayvanca() {
      D.birak().oyna('havla');
    },
    dustu() {
      D.birak().oyna('dustu');
    },
  };
  const YERI = () => document.getElementById('zem')?.dataset.y;
  window.KUKLA = {
    Kukla,
    JEST,
    DUR,
    ELCIZ,
    YUMRUK,
    EKMEK,
    zaman: d => (saat += d),
    jestSec,
    dervis: dervisKukla,
    giydir,
    temiz,
    ekle: k => KU.add(k),
    cikar: k => KU.delete(k),
    yap: (kok, tip) =>
      new Kukla(
        kok,
        KILIK[tip]
          ? { ten: KILIK[tip].ten, kol: KILIK[tip].kolRenk || KILIK[tip].ten, nefir: tip === 'nefirci' }
          : { kese: tip === 'tuccar' },
      ),
    adimla,
    is(a, x) {
      if (!D || window.AZ) return;
      temiz();
      window.KADRO?.is(a, x);
      const f = IS[a.startsWith('sar_') ? 'yara' : a];
      if (!f) return;
      document.body.classList.add('m-is');
      f(a === 'sema' ? x : YERI());
    },
    // zar sonucu: hangi huyla denediysen ona göre sevinir ya da bozulur
    sonuc(ok, h, yarim) {
      if (!D || window.AZ) return;
      temiz();
      D.oyna(
        ok
          ? yarim
            ? 'kasi'
            : { cesaret: 'yigit', dil: 'soyle' }[h] || 'cosku'
          : { cesaret: 'kork', dil: 'utan' }[h] || 'sersem',
      );
    },
    yerDegisti() {
      document.body.classList.remove('m-is');
      if (gelen) temiz();
    },
    hal: () => ({ n: KU.size, gelen: !!gelen, poz: D?.poz, sira: D?.sira.length }),
    D: () => D,
  };
}
