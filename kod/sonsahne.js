// SON SAHNE: her sonun kendi büyük sahnesi. Yazı alttan akar, sahne yazıyla birlikte değişir; dokundukça ilerler
{
  const NS = 'http://www.w3.org/2000/svg',
    S = Math.sin,
    PI = Math.PI,
    kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    ar = (a, b) => a + Math.random() * (b - a),
    ses = a => window.SES?.efekt(a),
    el = (t, h = '') => {
      const e = document.createElementNS(NS, t);
      e.innerHTML = h;
      return e;
    },
    n1 = x => x.toFixed(1);
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div id="sonsahne" hidden tabindex="-1" role="dialog" aria-label="Oyunun sonu"><div class="ss-res"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g></g><g></g><g></g></svg><canvas width="1600" height="900" aria-hidden="true"></canvas></div><button class="ss-gec">Geç</button><h2></h2><div class="ss-yazi"><p aria-live="polite"></p><span>Devam etmek için dokun</span></div></div>`,
  );
  const K = document.getElementById('sonsahne'),
    svg = K.querySelector('svg'),
    [ARKA, ORTA, ON] = svg.children,
    cv = K.querySelector('canvas'),
    g = cv.getContext('2d'),
    yazi = K.querySelector('p'),
    bas = K.querySelector('h2');
  let acik = false,
    t = 0,
    son = 0,
    kisi = [],
    ates = [],
    tane = [],
    olay = [],
    ciz_ = null,
    B = null,
    adim = 0,
    parca = [],
    bitir = null,
    yaz_ = 0,
    kapanan = 0;

  // ——— SAHNE ARAÇLARI ———
  const canliMi = r => r.startsWith('canli_');
  function zemin(r, sn = 1.4, ek = '') {
    const e = el(
      'g',
      `<image href="${RESIM(r)}" ${canliMi(r) ? 'x="-178" width="1957"' : 'width="1600"'} height="900" preserveAspectRatio="none"/>${window.RESIMCAN?.ciz(r) || ''}${ek}`,
    );
    ARKA.append(e);
    if (ARKA.children.length > 1 && !AZ) {
      e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sn * 1000 });
      const o = [...ARKA.children].slice(0, -1);
      setTimeout(() => o.forEach(x => x.remove()), sn * 1000);
    } else while (ARKA.children.length > 1) ARKA.firstChild.remove();
    return e;
  }
  const mevsim = (r, m) =>
    zemin(
      r,
      1.8,
      m === 1
        ? '<rect width="1600" height="900" fill="#e6eefc" opacity=".45"/>'
        : m === 3
          ? '<rect width="1600" height="900" fill="#e08a2a" opacity=".22"/>'
          : '',
    );
  class Kisi {
    constructor(tip, x, y = 706, b = 0.74, o = {}) {
      this.x = x;
      this.y = y;
      this.b = b * ({ cocuk: 0.64, cocuk2: 0.58, kiz: 0.86 }[tip] || 1);
      this.tip = tip;
      this.yon = o.yon || -1;
      this.h = x;
      this.f = Math.random() * 6;
      this.hz = 0;
      this.hiz = o.hiz || 150;
      const q = (this.g = el('g'));
      q.classList.add('kisi_');
      if (HAY[tip]) {
        this.hv = 1;
        this.b = b * 1.25;
        q.innerHTML = KADRO.hayvanCiz(tip, 1);
        this.k = new KADRO.Hayvan(q, { tur: tip });
      } else if (tip === 'dervis') {
        const T = o.tip || B.tip,
          tk = o.tip ? [] : B.tk;
        q.innerHTML = dervisSvg(T, { nisan: [{ g: 0, t: 0, o: 0 }, tk], kolsuz: 1, tk });
        const kl = window.GIYIM?.kol(T, tk);
        this.k = KUKLA.dervis(q, T, kl ? { kol: kl } : {});
      } else {
        q.innerHTML = typeof tip === 'function' ? tip() : KADRO.ciziv(tip);
        const L = KILIK[tip];
        this.k = new KUKLA.Kukla(q, L ? { ten: L.ten, kol: L.kolRenk || L.ten, nefir: tip === 'nefirci' } : {});
      }
      (o.arka ? ARKA2() : ORTA).append(q);
      if (o.solgun !== undefined) q.style.opacity = o.solgun;
      this.k.durus({ bak: 1 });
      if (o.gece) this.gece(o.gece);
      this.koy();
      kisi.push(this);
    }
    // gece: kişinin renkleri bir kez lacivertle karışır, her karede süzgeç çalışmaz
    gece(n = 0.42, renk = [26, 30, 84]) {
      const kar = c => {
        const m = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(c);
        if (!m) return c;
        const h = m[1].length === 3 ? [...m[1]].map(q => q + q).join('') : m[1];
        return (
          '#' +
          renk
            .map((v, i) =>
              Math.round(parseInt(h.substr(i * 2, 2), 16) * (1 - n) + v * n)
                .toString(16)
                .padStart(2, '0'),
            )
            .join('')
        );
      };
      for (const e of this.g.querySelectorAll('[fill],[stroke]'))
        for (const a of ['fill', 'stroke']) if (e.hasAttribute(a)) e.setAttribute(a, kar(e.getAttribute(a)));
      return this;
    }
    koy() {
      const o = this.b,
        a = this.hz ? Math.abs(Math.cos(this.f)) * 7 * this.hz * o : 0;
      this.g.setAttribute(
        'transform',
        `translate(${n1(this.x)} ${n1(this.y - a - (this.zp || 0))}) rotate(${n1(this.rot || 0)}) scale(${(o * (this.hv ? -this.yon : this.yon) * (this.hv ? -1 : 1)).toFixed(3)} ${o.toFixed(3)})${this.hv ? '' : ' translate(-150 -604)'}`,
      );
    }
    yuru(x, hiz) {
      if (hiz) this.hiz = hiz;
      this.h = x;
      if (AZ) {
        this.x = x;
        this.koy();
      }
      return this;
    }
    tik(d) {
      const u = this.h - this.x;
      if (Math.abs(u) > 1) {
        this.hz = Math.min(1, this.hz + d * 3);
        const a = Math.min(Math.abs(u), this.hiz * this.hz * d);
        this.x += Math.sign(u) * a;
        this.yon = this.sabit || Math.sign(u);
        this.f += d * 8 * Math.max(0.6, this.hiz / 170);
      } else if (this.hz) this.hz = 0;
      if (this.oyun) this.oyun(d);
      else {
        if (!this.hv && !(this.k.ot && !this.hz)) KUKLA.adimla(this.g, this.f, this.hz); // oturanın bacağını kukla çizer
        this.k.adim(this.f, this.hz);
      }
      this.koy();
    }
    j(a, ge = 0) {
      this.k.oyna(a, ge);
      return this;
    }
    soz(ge = 0, sn = 2.4) {
      sonra(ge, () => this.k.konus?.(sn));
      return this;
    }
    bak(y) {
      this.yon = y;
      return this;
    }
    sol(o, sn = 1) {
      this.g.animate([{ opacity: getComputedStyle(this.g).opacity }, { opacity: o }], { duration: AZ ? 1 : sn * 1000 });
      this.g.style.opacity = o;
      return this;
    }
    sil() {
      this.k.sil();
      this.g.remove();
      kisi = kisi.filter(q => q !== this);
    }
  }
  const ARKA2 = () => ORTA;
  const P = (...a) => new Kisi(...a),
    sonra = (sn, f) => {
      const n = kapanan;
      olay.push([t + (AZ ? 0 : sn), () => n === kapanan && f()]);
    };
  const temizle = () => {
    for (const k of [...kisi]) k.sil();
    ates = [];
    tane = [];
    ORTA.innerHTML = '';
    ON.innerHTML = '';
    ciz_ = null;
  };
  const koy = (h, ust) => {
    const e = el('g', h);
    (ust ? ON : ORTA).append(e);
    return e;
  };
  const belir = (e, sn = 1.2) => {
    if (!AZ) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sn * 1000 });
    return e;
  };
  function atesYak(x, y, s = 1) {
    const e = belir(
      koy(
        `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 4l92-20M46 4l-92-20" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M-46 4l92-20M46 4l-92-20" stroke="#7a4a30" stroke-width="12" stroke-linecap="round"/><path class="a1" fill="#d8481f" ${cz(3)}/><path class="a2" fill="#f59a2e"/><path class="a3" fill="#ffe9a0"/></g>`,
      ),
    );
    ates.push({ x, y, s, e: [...e.querySelectorAll('path')].slice(2), f: Math.random() * 9 });
    return e;
  }
  const alev = (b, h, s) =>
    `M${-b} 0Q${n1(-b * 1.25)} ${n1(-h * 0.5)} ${n1(s)} ${n1(-h)}Q${n1(b * 1.25)} ${n1(-h * 0.5)} ${b} 0z`;
  // taneler: tür başına davranış
  const sac = (n, f) => {
    for (let i = 0; i < n; i++) tane.push(f(i));
  };
  const KUMT = (x, y) => ({
    x: x + ar(-46, 46),
    y: y - ar(0, 430),
    vx: ar(40, 190),
    vy: ar(-70, 10),
    r: ['#e8a860', '#c9783a', '#ffd9a0'][(Math.random() * 3) | 0],
    b: ar(1.5, 4.5),
    o: ar(1.6, 3.4),
    w: 0,
  });
  const YAGAN = m => ({
    x: ar(0, 1600),
    y: ar(-900, 0),
    vx: m === 1 ? ar(-14, 14) : ar(10, 60),
    vy: m === 1 ? ar(50, 110) : ar(40, 90),
    r:
      m === 1
        ? '#fff'
        : m === 2
          ? ['#ffc4dc', '#fff'][(Math.random() * 2) | 0]
          : ['#c9501f', '#e09a2a', '#a8341c'][(Math.random() * 3) | 0],
    b: m === 1 ? ar(2, 5) : ar(5, 9),
    o: 1e9,
    w: m,
  });
  const DUMAN = (x, y, s = 1) => ({
    x: x + ar(-10, 10) * s,
    y,
    vx: ar(4, 22),
    vy: ar(-70, -38) * s,
    r: '#e8dccc',
    b: ar(9, 17) * s,
    o: ar(3, 5),
    w: 9,
  });
  const KIV = (x, y) => ({
    x: x + ar(-26, 26),
    y: y - ar(0, 60),
    vx: ar(-20, 34),
    vy: ar(-150, -60),
    r: '#ffc46a',
    b: ar(1.5, 3.4),
    o: ar(1, 2.4),
    w: 8,
  });
  function resim(d) {
    g.clearRect(0, 0, 1600, 900);
    for (const a of ates) {
      const s = S(t * 6 + a.f) * 6;
      [
        [30, 92],
        [21, 64],
        [11, 36],
      ].forEach(([b, h], i) =>
        a.e[i]?.setAttribute('d', alev(b, h * (0.86 + 0.14 * S(t * (9 + i * 3) + a.f)), s * (1 - i * 0.25))),
      );
      if (!AZ && Math.random() < d * 6 * a.s) tane.push(KIV(a.x, a.y - 30 * a.s));
      g.globalCompositeOperation = 'lighter';
      const R = 230 * a.s * (0.9 + 0.1 * S(t * 8.3 + a.f)),
        q = g.createRadialGradient(a.x, a.y - 40 * a.s, 0, a.x, a.y - 40 * a.s, R);
      const [c0, c1] = a.r || ['#ff9a3a66', '#ff5a0a00'];
      q.addColorStop(0, c0);
      q.addColorStop(1, c1);
      g.fillStyle = q;
      g.fillRect(a.x - R, a.y - 40 * a.s - R, 2 * R, 2 * R);
      g.globalCompositeOperation = 'source-over';
    }
    ciz_?.(d);
    tane = tane.filter(p => (p.y0 = (p.y0 || 0) + d) < p.o);
    for (const p of tane) {
      const u = p.y0 / p.o;
      p.x += (p.vx + (p.w > 0 && p.w < 8 ? 20 * S(t * 1.3 + p.b * 5) : 0)) * d;
      p.y += p.vy * d;
      if (p.w > 0 && p.w < 8 && p.y > 905) {
        p.y = -10;
        p.x = ar(0, 1600);
      }
      g.globalAlpha = p.w === 9 ? 0.34 * Math.min(1, u * 8) * (1 - u) : p.w > 0 && p.w < 8 ? 0.92 : 1 - u;
      g.fillStyle = p.r;
      g.beginPath();
      if (p.w === 2 || p.w === 3)
        g.ellipse(p.x, p.y, p.b, p.b * (0.25 + 0.4 * Math.abs(S(t * 2 + p.b * 9))), S(t + p.b * 7) * 1.3, 0, 7);
      else if (p.w === 9) {
        const R = p.b * (1.5 + u * 3.4),
          q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
        q.addColorStop(0, p.r);
        q.addColorStop(0.45, p.r + '99');
        q.addColorStop(1, p.r + '00');
        g.fillStyle = q;
        g.fillRect(p.x - R, p.y - R, 2 * R, 2 * R);
        continue;
      } else g.arc(p.x, p.y, p.b, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  }
  let azCiz = 0;
  function don(z) {
    if (!acik) return;
    requestAnimationFrame(don);
    if (z - son < (AZ ? 120 : 30)) return;
    const d = son ? Math.min(0.1, (z - son) / 1000) : 0.03;
    son = z;
    if (document.hidden) return;
    t += d;
    const h = olay.filter(o => o[0] <= t);
    olay = olay.filter(o => o[0] > t);
    h.forEach(o => o[1]());
    if (!AZ) {
      for (const k of kisi) k.tik(d);
      resim(d);
    } else if (!azCiz || h.length) {
      azCiz = 1;
      resim(d);
    }
  }

  // oturan derviş ve eşyalar
  const oturan = (x, y, b, yon = 1) => {
    const k = window.GIYIM?.kilik(B.tip, B.tk || []) || KILIK[B.tip],
      t = k.ten,
      // kaftanlı iki derviş otururken de giyinik: [kumaş, orta şerit]
      kf = k.sirt ? null : { hurufi: ['#f3ead8', '#2f8f9a'], sair: ['#7a5bb0', '#f3ead8'] }[B.tip];
    return koy(
      `<g transform="translate(${x} ${y}) scale(${b * yon} ${b}) translate(-150 -404)">${oturanSvg({ bas: basCiz(KIL_BAS(k)) + k.bas, ust: `<path d="M98 178q52-20 104 0 14 66 0 150H100q-16-84-2-150z" fill="${k.kolRenk || kf?.[0] || t}" ${cz()}/>${kf ? `<path d="M139 170h22v158h-22z" fill="${kf[1]}" ${cz(2.4)}/>` : ''}` + (!k.sirt && (B.tip === 'meczup' || B.tip === 'nefirci') ? POST() : ''), kol: k.kolRenk || t, bacak: B.tip === 'meczup' ? t : kf?.[0] || '#8f5530', ten: t, corap: k.ay ? CORAP('#fdf6e8', '#1f4e8c') : '' })}${k.boyun || TAVK()}</g>`,
    );
  };
  const CERAG_ = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0h60q-4 26-30 26T-30 0z" fill="#8f5530" ${cz(3)}/><path class="a" d="M0-4q-22-10-14-34 4 8 9 8 0-22 14-36-2 18 8 26 10 26-17 36z" fill="#e8502a" ${cz(2)}/><path class="a" d="M0-6q-10-6-4-20 4 4 8-8 10 20-4 28z" fill="#ffe08a"/></g>`;
  const POSTU = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 4q-30-20-6-34 14 6 30-2 30-22 96-20t96 20q16 8 30 2 24 14-6 34 10 20-14 26-30-12-106-10T-106 30q-24-6-14-26z" fill="#f3ead8" ${cz(3)}/><path d="M-70-8q10 6 20 0M-20-14q10 6 20 0M34-10q10 6 20 0M-40 10q10 6 20 0M10 8q10 6 20 0M62 8q10 6 20 0" fill="none" stroke="#c9b99a" stroke-width="3"/></g>`;
  const DEFTERYIGIN = (x, y) =>
    `<g transform="translate(${x} ${y})" ${cz(3)}><path d="M-60-10h70v22h-70z" fill="#8e1d16"/><path d="M-46-32h74v22h-74z" fill="#1f4e8c"/><path d="M-58-54h66v22h-66z" fill="#b5352a"/></g>`;
  // top: tekerlekli tunç namlu, iki topçusuyla sağdan gelir, durur, ateşler
  function topGetir(x, y) {
    const e = koy(
        `<g><g ${cz(4)}><path d="M10-34L150 0l-6 14L0-14z" fill="#7a4a30"/><path d="M-128-84q-10 2-10 17t10 17L64-34q26-4 26-31T64-96z" fill="#b98a3a"/><path d="M-128-86v38h-14v-38zM-60-91v50h-10v-49zM22-95v57H12v-56z" fill="#8f6424"/><circle cx="94" cy="-65" r="10" fill="#8f6424"/></g><g class="tk"><circle cy="-34" r="40" fill="#8f5530" ${cz(5)}/><circle cy="-34" r="28" fill="#5d7a4a" ${cz(3)}/><path d="M0-72V4M-38-34h76M-27-61l54 54M27-61l-54 54" stroke="#6b3f22" stroke-width="7"/><circle cy="-34" r="9" fill="#e0a92e" ${cz(3)}/></g></g>`,
      ),
      tk = e.querySelector('.tk'),
      [A, B_] = window.OYUNCU ? ['osmanli1', 'osmanli2'] : ['sipahi', 'sipahi'],
      L = [P(A, x + 560, y - 8, 0.68), P(B_, x + 680, y - 20, 0.66)];
    let k = x + 400,
      geri = 0;
    const yer = () => {
      e.firstChild.setAttribute('transform', `translate(${n1(k + geri)} ${y})`);
      tk.setAttribute('transform', `rotate(${n1((k + geri - x) * 1.4)} 0 -34)`);
    };
    if (AZ) k = x;
    yer();
    L[0].yuru(x + 160, 120);
    L[1].yuru(x + 262, 120);
    const at = () => {
      geri = 34;
      ses('zar');
      sac(16, () => ({ ...DUMAN(x - 150, y - 66, 1.5), vx: ar(-190, -40), vy: ar(-60, 10), o: ar(1.6, 3.4) }));
      sac(22, () => ({ ...KIV(x - 150, y - 66), vx: ar(-340, -90), vy: ar(-90, 50), o: ar(0.3, 0.9) }));
    };
    sonra(3.9, at);
    sonra(7.4, at);
    return d => {
      if (k > x) k = Math.max(x, k - 120 * d);
      geri *= 1 - Math.min(1, d * 3);
      yer();
    };
  }
  // halay: el ele, aynı ayakta
  const halay = (L, hiz = 5.4) =>
    L.forEach((k, i) => {
      k.k.durus({ on: [292, 206, 0.4, 0], ar: [8, 206, -0.4, 0], gul: 0.5, kas: 0.5 });
      k.oyun = () => {
        const q = t * hiz,
          s = S(q);
        k.zp = Math.abs(S(q)) * 13;
        k.k.adim(0, 0);
        KUKLA.adimla(k.g, q, 0.9);
        k.x = k.h + S(t * 0.7) * 46;
        k.yon = -1;
      };
    });
  const kalabalik = (L, x0, ara, o = {}) =>
    L.map((tp, i) =>
      P(tp, x0 + i * ara, (o.y || 706) + (i % 2 ? -26 : 0), (o.b || 0.7) * (i % 2 ? 0.92 : 1), { yon: o.yon || -1 }),
    );

  // ——— SONLAR ——— her biri: açılış, sonra yazının adımlarına düşen değişiklikler
  const SON = {
    fena() {
      zemin('canli_ruya');
      sac(40, () => ({
        ...YAGAN(3),
        r: '#d99a5a',
        vx: ar(60, 180),
        vy: ar(-6, 16),
        b: ar(1, 3),
        y: ar(300, 900),
        w: 7,
      }));
      const d = P('dervis', 560, 716, 0.78, { yon: 1 });
      d.j('gokbak', 0.8);
      return [
        0,
        () => {
          d.yuru(900, 90);
          d.j('goster', 0.5);
          sonra(3, () => d.bak(1).j('sor'));
        },
        () => {
          d.j('kalp');
          sonra(0.8, () => {
            for (let i = 0; i < 9; i++) sonra(i * 0.18, () => sac(26, () => KUMT(d.x, d.y)));
            d.sol(0, 2);
          });
        },
        () => {
          belir(koy(POSTU(800, 700, 1.25) + CERAG_(960, 650, 1.3)));
          ates.push({ x: 960, y: 640, s: 0.5, e: [], f: 1 });
          ses('cerag');
        },
      ];
    },
    kilic() {
      window.OYUNCU?.kur();
      let top_ = null;
      zemin('arka_yol');
      const d = P('dervis', 620, 716, 0.78, { yon: 1 }),
        a = P('nefirci', 380, 700, 0.72, { yon: 1 }),
        b = P('sipahi', 240, 690, 0.7, { yon: 1 }),
        L = [P('koylu', 1420, 700, 0.7), P('oduncukadin', 1560, 690, 0.68), P('saban', 1700, 704, 0.7)];
      d.j('nefir', 0.9);
      a.j('nefir', 1.3);
      sonra(1, () => ses('nefir'));
      return [
        0,
        () => {
          L.forEach((k, i) => k.yuru(820 + i * 170, 170));
          d.j('goster');
        },
        () => {
          for (const k of [d, a]) k.j('nefir').j('nefir', 2.4);
          b.j('yigit', 0.4);
          ses('nefir');
          L.forEach((k, i) => {
            k.yuru(790 + i * 120, 90);
            k.j('kork', 4 + i * 0.2);
          });
          top_ = topGetir(1262, 724);
          ciz_ = top_;
        },
        () => {
          koy(DEFTERYIGIN(900, 730));
          atesYak(900, 712, 1.5);
          L.forEach((k, i) => k.yuru([755, 1030, 1130][i], 150).j('cosku', 2));
          ciz_ = dd => {
            top_?.(dd);
            if (Math.random() < dd * 9) tane.push(DUMAN(900, 600, 1.6));
          };
        },
        () => {
          for (const k of kisi) k.j('topla', 0.2 + Math.random());
        },
      ];
    },
    zaviye() {
      zemin('canli_dag');
      const d = P('dervis', 700, 720, 0.78, { yon: 1 }),
        a = P('oduncu', 930, 712, 0.72),
        b = P('usta', 1110, 704, 0.7),
        tas = koy(
          [
            [820, 742],
            [880, 760],
            [1010, 752],
            [760, 774],
            [1060, 772],
          ]
            .map(
              ([x, y], i) =>
                `<path d="M${x - 34} ${y}q-4-34 28-36 40 0 38 36-30 10-66 0z" fill="${['#c9b08a', '#b59a74', '#d9c4a0'][i % 3]}" ${cz(3)}/>`,
            )
            .join(''),
        );
      const is = () => {
        if (tas.isConnected) {
          d.j('topla');
          a.j('kiz', 0.4);
          b.j('kiz', 0.9);
          sonra(2.7, is);
        }
      };
      is();
      return [
        0,
        () => {
          zemin('canli_tekke', 2);
          tas.remove();
          a.yuru(460);
          b.yuru(1180);
          P('nine', 1500, 700, 0.68).yuru(990, 140);
          P('cocuk', 1560, 716, 0.74).yuru(1080, 150);
          atesYak(750, 704, 0.95);
          d.yuru(600);
        },
        () => {
          const e = P('emin', 1700, 706, 0.72);
          e.yuru(1280, 190);
          sonra(2.4, () => e.j('yaz').j('gul', 2.6));
          d.j('selam', 2);
        },
        () => {
          for (const k of kisi) k.j('gul', 0.2 + Math.random() * 0.6);
        },
      ];
    },
    sir() {
      zemin('arka_ev');
      koy(CERAG_(1190, 690, 1.1));
      const h = P('hubyar', 980, 716, 0.76),
        d = P('dervis', 640, 720, 0.78, { yon: 1 });
      atesYak(812, 706, 1.05);
      h.j('kalp', 0.6);
      d.j('kalp', 1.2);
      const m = P(
        B.dost?.includes?.('Gülbahar') || B.dost?.includes?.('gulbahar') ? 'gulbahar' : 'ihtiyar',
        460,
        700,
        0.68,
        { yon: 1 },
      );
      m.j('bak');
      return [
        0,
        () => {
          h.j('soyle').soz(0.2);
          d.j('fisil', 2.2);
          m.j('dusun', 1);
        },
        () => {
          for (const k of [...kisi]) k.sol(0, 1.6);
          sonra(1.7, () => {
            for (const k of [...kisi]) k.sil();
            const y = P('ihtiyar', 960, 716, 0.76, { solgun: 0 }).sol(1, 1.4),
              c = P('cocuk', 690, 724, 0.8, { yon: 1, solgun: 0 }).sol(1, 1.4);
            y.k.durus({ bak: 1, bak2: 1 });
            c.k.durus({ bak: 1, bak2: -1 });
            y.j('soyle', 1.5).soz(1.5, 3);
            c.j('sor', 3.6);
            y.j('sus', 5.4);
          });
        },
        () => {
          for (const k of kisi) k.j('gul', 0.3);
        },
      ];
    },
    bektasi() {
      zemin('arka_ustura');
      const d = P('dervis', 660, 720, 0.78, { yon: 1 }),
        s = P('seyh', 960, 712, 0.76),
        a = P('abdal', 1160, 700, 0.68);
      s.j('ac', 0.6).soz(0.6);
      d.j('kalp', 1.6);
      const tac = koy('');
      return [
        0,
        () => {
          tac.innerHTML = `<g transform="translate(850 420)"><path d="M-40 40Q-42-34 0-52q42 18 40 92-40-16-80 0z" fill="#fdf6e8" ${cz(3)}/><path d="M0-52v78M-22-34q-8 34-6 66M22-34q8 34 6 66" stroke="#b9a99a" stroke-width="3" fill="none"/></g>`;
          belir(tac);
          s.j('goster');
          d.j('kalp', 0.8);
        },
        () => {
          for (const k of [s, a]) k.sol(0, 1);
          tac.remove();
          sonra(0.6, () => {
            s.sil();
            a.sil();
            zemin('canli_ziyaret', 1.8);
            d.gece().yuru(820, 80);
            d.j('kasi', 2).j('gokbak', 4.4);
          });
        },
        () => {
          d.j('gokbak', 0.3);
        },
      ];
    },
    zindan() {
      zemin(
        'canli_r_kulhan',
        1,
        `<rect width="1600" height="900" fill="#0a0718" opacity=".62"/><g transform="translate(1000 250)"><path d="M-110 130V-20Q-110-120 0-130 110-120 110-20V130z" fill="#101a44" ${cz(6)}/><g transform="translate(-27 -40) scale(.52)"><g class="ss-yildiz"><path d="M0-52l11 34 34 11-34 11L0 38l-11-34-34-11 34-11z" fill="#fff3c4"/></g></g><path d="M-55 130V-105M0 130v-255M55 130V-105M-110 30h220" stroke="#3a3444" stroke-width="13"/></g>`,
      );
      const d = P('dervis', 700, 722, 0.8, { yon: 1, gece: 0.5 });
      d.k.durus({ bak: 1, bak2: -1.2, bas: -4 });
      ciz_ = () => {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = 0.16 + 0.03 * S(t * 1.4);
        g.fillStyle = '#8fa4ff';
        g.beginPath();
        g.moveTo(892, 378);
        g.lineTo(1108, 378);
        g.lineTo(900, 800);
        g.lineTo(480, 800);
        g.closePath();
        g.fill();
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      };
      return [
        0,
        () => d.j('kasi', 0.3),
        () => {
          d.k.durus({ on: [286, 150, 0.6, 0], kes: 1, bak: 1, bak2: -1.2, bas: -5, kas: 0.8 });
          ses('cerag');
          sac(18, () => ({
            x: ar(850, 1000),
            y: ar(330, 420),
            vx: ar(-26, -8),
            vy: ar(20, 50),
            r: '#fff3c4',
            b: ar(1.5, 3.5),
            o: ar(2, 5),
            w: 0,
          }));
        },
        () => {
          const vur = (ge, s) =>
            sonra(ge, () => {
              ses('tik');
              const e = koy(
                `<g transform="translate(1290 520)" fill="none" stroke="#ffd76a" stroke-width="7" stroke-linecap="round"><path d="M-20-50q-34 50 0 100M-52-80q-52 80 0 160"/></g>`,
                1,
              );
              e.animate(
                [
                  { opacity: 1, transform: 'none' },
                  { opacity: 0, transform: 'translateX(-60px)' },
                ],
                { duration: s * 1000 },
              ).onfinish = () => e.remove();
            });
          d.k.durus({ bak: 1 });
          vur(0.3, 1.1);
          vur(1.5, 1.1);
          vur(2.5, 0.5);
          d.j('duy', 0.4);
          d.j('nefir', 3.4);
          sonra(3.6, () => ses('nefir'));
        },
      ];
    },
    // Saray mollası: masada sen, kapıda yine sen
    molla() {
      zemin('sahne_saray_oda');
      const m = P('mollam', 1060, 742, 0.8),
        yigin = (x, n) =>
          [...Array(n).keys()].forEach(i =>
            sonra(i * 0.35, () => {
              belir(koy(DEFTERYIGIN(x + (i % 2) * 14, 760 - i * 62)), 0.5);
              ses('tik');
            }),
          );
      m.j('kasi', 0.8);
      return [
        0,
        () => {
          P('katip', 1720, 736, 0.74).yuru(1330, 150);
          m.j('selam', 1.4);
          yigin(1500, 3);
        },
        () => {
          const d = P('dervis', -120, 742, 0.78, { yon: 1, sabit: 1 }).yuru(560, 170);
          P('asker', -300, 736, 0.72, { yon: 1 }).yuru(330, 170);
          m.bak(-1).j('sor', 3);
          d.j('omuz', 5);
        },
        () => {
          for (const k of kisi) if (k.tip === 'dervis') k.j('goster').soz(0.2);
          m.j('dusun', 1.6);
        },
        () => {
          for (const k of [...kisi]) if (k !== m) k.sol(0, 1.4);
          belir(
            koy(
              `<g transform="translate(922 744)"><path d="M-54 0q-4-34 54-36 58 2 54 36z" fill="#c98a4a" ${cz(4)}/><path d="M-26-24l12 16M0-30v18M26-24L14-8" ${cz(3)} fill="none"/></g>`,
            ),
          );
          m.k.durus({ bas: 9, bak: 0, bak2: 1, kas: 1.1 });
        },
      ];
    },
    aclik() {
      zemin('canli_sedir');
      koy(
        '<ellipse cx="590" cy="714" rx="170" ry="20" fill="#2a1a18" opacity=".18"/>' + RESIMCAN.agac(329, 70, 517, 690),
      );
      const o = oturan(860, 752, 0.92, -1);
      let k = null;
      return [
        0,
        () => {
          const c = P('coban', 1560, 708, 0.76);
          c.yuru(1080, 130);
          P('köpek', 1690, 716, 0.8).yuru(1230, 140);
          sonra(4, () => {
            c.j('topla').j('utan', 2.4);
          });
          sonra(4.6, () => {
            k = belir(
              koy(
                `<path d="M742 742Q730 560 850 520q124 34 118 222-110 34-226 0z" fill="#e8dcc0" ${cz(4)}/><path d="M790 730q-4-90 20-150M860 740V580M925 730q4-90-24-150" stroke="#b9a583" stroke-width="4" fill="none"/>`,
              ),
            );
            ses('tuttu');
          });
        },
        () => {
          for (const q of [...kisi]) q.sol(0, 1);
          sonra(1, () => {
            temizle();
            zemin('canli_ziyaret', 2);
            const a = P('kadin', 820, 712, 0.72, { yon: 1, gece: 0.4 }),
              b = P('ihtiyar', 640, 716, 0.74, { yon: 1, gece: 0.4 }),
              c = P('cocuk', 960, 722, 0.74, { gece: 0.4 });
            for (const q of [a, b, c]) q.j('kalp', 1.6);
            koy(CERAG_(1120, 700, 1) + CERAG_(1060, 724, 0.8));
            sac(24, () => ({ ...YAGAN(2) }));
          });
        },
        () => {
          for (const q of kisi) q.j('gul', Math.random());
        },
      ];
    },
    riza() {
      zemin('canli_koy');
      atesYak(588, 702, 0.9);
      const f = P('usta', 900, 716, 0.76),
        L = [P('kadin', 480, 702, 0.7, { yon: 1 }), P('koylu', 1230, 704, 0.72), P('kiz', 1120, 710, 0.72)],
        d = P('dervis', 690, 722, 0.78, { yon: 1 }),
        y = P('tuccar', 1720, 712, 0.74);
      const ek = koy(
        [0, 1, 2, 3]
          .map(
            i => `<ellipse cx="${830 + i * 44}" cy="${760 - (i % 2) * 14}" rx="34" ry="17" fill="#d99a4e" ${cz(3)}/>`,
          )
          .join(''),
      );
      f.j('soyle', 1);
      return [
        0,
        () => {
          d.j('ac2');
          L.forEach((k, i) => k.j('kalp', 0.4 + i * 0.3));
        },
        () => {
          L[1].yuru(1370);
          y.yuru(1080, 190);
          sonra(3.6, () => {
            y.j('kese');
            f.j('bak');
          });
        },
        () => {
          f.j('dusun').j('omuz', 2.2).soz(2.2);
          y.j('utan', 3);
          for (const k of [...L, d]) k.j('gul', 4 + Math.random() * 0.6);
        },
      ];
    },
    beka() {
      zemin('canli_su');
      let d = P('dervis', 620, 716, 0.78, { yon: 1 });
      const testi = koy('');
      d.j('topla', 0.6);
      return [
        0,
        () => {
          zemin('canli_koy', 1.4);
          d.yuru(760);
          const a = P('nine', 1010, 706, 0.7),
            b = P('koylu', 1180, 700, 0.7);
          d.j('keskul', 1.6);
          a.j('kalp', 2.4);
          b.j('kalp', 3);
          atesYak(560, 706, 0.95);
        },
        () => {
          for (const k of kisi) if (k !== d) k.j('sor');
          d.j('goster', 1.2);
          d.j('gul', 3.2);
        },
        () => {
          for (const k of [...kisi]) k.sol(0, 1.2);
          sonra(1.2, () => {
            temizle();
            zemin('arka_yuz', 2, '<path d="M0 760q400-60 800-20t800-10v170H0z" fill="#12303c"/>');
            oturan(700, 770, 0.96);
            const c = P('cocuk', 940, 744, 0.8, { gece: 0.3 });
            c.k.durus({ bak: 1, bas: 8, eg: 4 });
            sonra(1, () => c.j('duy'));
            sac(70, () => ({
              x: ar(500, 900),
              y: ar(500, 760),
              vx: ar(-16, 30),
              vy: ar(-90, -26),
              r: ['#ffe9a0', '#fff'][(Math.random() * 2) | 0],
              b: ar(1.5, 4),
              o: ar(3, 9),
              w: 0,
            }));
            const c2 = c;
            sonra(4, () => c2.bak(1).j('gokbak'));
          });
        },
      ];
    },
    huruc() {
      zemin('arka_kafile');
      const L = kalabalik(['nefirci', 'sipahi', 'avsar', 'abdal', 'barakkadin', 'oduncu', 'genc'], -900, 120, {
          y: 712,
          b: 0.68,
          yon: 1,
        }),
        d = P('dervis', -60, 722, 0.78, { yon: 1 });
      L.forEach((k, i) => k.yuru(i * 104 + 90, 190));
      d.yuru(860, 190);
      ses('nefir');
      L[0].j('nefir', 3);
      return [
        0,
        () => {
          d.j('nefir');
          L.forEach((k, i) => k.j(i % 3 ? 'cosku' : 'nefir', 0.5 + i * 0.12));
          ses('nefir');
          sac(40, () => KIV(1310, 320));
        },
        () => {
          const a = [P('kadin', 1640, 700, 0.7), P('cocuk', 1700, 716, 0.72), P('nine', 1780, 704, 0.68)];
          a.forEach((k, i) => k.yuru(1140 + i * 105, 190));
          sonra(2.6, () => [...L, d, ...a].forEach((k, i) => k.j('gul', i * 0.08)));
        },
        () => {
          ates = [];
          zemin('arka_yuruyus', 2);
          atesYak(1470, 712, 1.1);
          ciz_ = dd => {
            if (Math.random() < dd * 6) tane.push(DUMAN(1470, 650, 1.3));
          };
          L.forEach((k, i) => k.j('utan', i * 0.1));
        },
        () => {
          const b = P('lohusa', 1010, 716, 0.76);
          b.j('kalp', 0.4);
          d.j('gul', 1);
          L.forEach((k, i) => k.j(i % 2 ? 'gul' : 'kalp', 0.6 + i * 0.1));
        },
      ];
    },
    asitane() {
      zemin('canli_tekke');
      koy(POSTU(690, 744, 1.1));
      P('köpek', 690, 738, 0.86, { yon: 1 }).j('ilgi', 1);
      const d = P('dervis', 470, 722, 0.78, { yon: 1 }),
        a = P('abdal', 930, 712, 0.72),
        b = P('baci', 1110, 704, 0.7);
      a.j('kalp', 1);
      b.j('kalp', 1.5);
      d.j('gul', 1.2);
      return [
        0,
        () => {
          let m = 0;
          const c = () => {
            const e = [1, 2, 3][m % 3];
            tane = [];
            sac(e === 1 ? 90 : 40, () => ({ ...YAGAN(e), y: ar(-300, 900) }));
            mevsim('canli_tekke', e);
            if (++m < 4) sonra(2.1, c);
          };
          c();
        },
        () => {
          for (const k of [d, a, b]) k.sol(0, 1.4);
          const o = P('genc', 1500, 714, 0.76);
          o.yuru(960, 150);
          sonra(3.6, () => {
            o.j('yaz').j('gul', 2.6);
          });
          const dk = koy(
            `<g transform="translate(1090 700)"><path d="M-64 0h128l-14 62h-100z" fill="#8f5530" ${cz(4)}/><path d="M-50-14h50v14h-50zM0-14h50v14H0z" fill="#f3ead8" ${cz(3)}/></g>`,
          );
          belir(dk);
        },
        () => {
          for (const k of kisi) k.j('gul', 0.3);
        },
      ];
    },
    bizim() {
      zemin('canli_ova');
      const d = P('dervis', 760, 722, 0.78, { yon: 1 }),
        L = [P('koylu', 420, 704, 0.7, { yon: 1 }), P('kadin', 1060, 706, 0.7), P('ihtiyar', 1220, 700, 0.7)];
      d.j('soyle', 0.8);
      L.forEach((k, i) => k.j('kalp', 1.4 + i * 0.3));
      return [
        0,
        () => {
          L[2].j('omuz');
          L[0].j('gokbak', 0.8);
          L[1].j('omuz', 1.4);
          d.j('gul', 2);
        },
        () => {
          const e = P('emin', 1700, 708, 0.72);
          e.yuru(1330, 190);
          sonra(2.4, () => e.j('yaz').j('omuz', 2.6));
          L[2].j('gul', 4);
        },
        () => {
          for (const k of [...kisi]) k.sil();
          zemin('canli_koy', 1.6);
          atesYak(866, 690, 1.15);
          const D = ['koylu', 'avsarkadin', 'abdal', 'dervis', 'nuskadin', 'mevcan', 'ermenikiz', 'barak'].map((q, i) =>
            P(q, 330 + i * 134, 716, 0.7),
          );
          halay(D);
          ses('nefir');
          sac(36, () => YAGAN(2));
          sac(30, () => KIV(800, 700));
        },
      ];
    },
    yedi() {
      zemin('arka_tepeler');
      const d = P('dervis', 390, 728, 0.62, { yon: 1, gece: 0.4 });
      d.k.durus({ bak: 1, bak2: -1 });
      const Y = [
        [560, 560],
        [690, 520],
        [820, 548],
        [960, 512],
        [1090, 546],
        [1220, 520],
        [1350, 560],
      ];
      let yanan = 0,
        yz = 0,
        gul = 0;
      koy('<path d="M0 640q260-120 560-76 160-60 300-26 160-50 330-10 180-30 410 60v312H0z" fill="#101c38"/>');
      ORTA.append(d.g);
      ciz_ = dd => {
        for (let i = 0; i < yanan; i++)
          if (Math.random() < dd * 5)
            tane.push({ ...DUMAN(Y[i][0], Y[i][1] - 20, 0.8), vx: (950 - Y[i][0]) * 0.16, vy: -ar(70, 96), o: 4.4 });
        if (yz) {
          yz = Math.min(1, yz + dd * 0.28);
          if (gul) gul = Math.min(1, gul + dd * 0.6);
          g.save();
          g.translate(950, 250);
          g.globalAlpha = 0.85 * yz;
          g.strokeStyle = '#efe6d6';
          g.lineCap = 'round';
          g.shadowColor = '#ffe9c0';
          g.shadowBlur = 26;
          const w = k => 4 * S(t * 1.1 + k);
          g.lineWidth = 13;
          g.beginPath();
          g.ellipse(w(1), w(2), 118, 146, 0, -PI / 2, -PI / 2 + 2 * PI * yz);
          g.stroke();
          g.lineWidth = 9;
          for (const x of [-44, 44]) {
            g.beginPath();
            g.moveTo(x - 20, -22 + w(x));
            g.quadraticCurveTo(x, (gul > 0.4 ? -40 : -8) + w(x), x + 20, -22 + w(x));
            g.stroke();
          }
          g.beginPath();
          g.moveTo(2, -12);
          g.quadraticCurveTo(-12, 24, -4, 34);
          g.quadraticCurveTo(8, 40, 16, 32);
          g.stroke();
          g.beginPath();
          g.moveTo(-42, 72 - 6 * gul);
          g.quadraticCurveTo(0, 74 + 40 * gul, 42, 72 - 6 * gul);
          g.stroke();
          g.restore();
        }
      };
      return [
        0,
        () => d.j('gokbak', 0.4),
        () => d.j('ac2', 0.3),
        () => {
          Y.forEach((p, i) =>
            sonra(0.3 + i * 0.42, () => {
              atesYak(p[0], p[1] + 18, 0.62);
              yanan = i + 1;
              ses('cerag');
            }),
          );
        },
        () => {
          yz = 0.02;
          K.classList.add('yuz');
          d.j('gokbak', 1);
        },
        () => {
          gul = 0.05;
          ses('sema');
          d.j('gul', 0.8);
        },
      ];
    },
    // Tahtı terk: keşkül tahtın üstünde kalır, derviş kapıdan çıkıp ufka yürür
    terk() {
      zemin('sahne_saray_oda');
      const TAHT = (x, y) =>
        `<g transform="translate(${x} ${y})" ${cz(4)}><path d="M-86 0v-184q0-34 86-40 86 6 86 40V0z" fill="#b88424"/><path d="M-66-14v-154q0-22 66-26 66 4 66 26v154z" fill="#8e1d16"/><rect x="-98" y="-76" width="196" height="44" rx="10" fill="#d9a13b"/><rect x="-78" y="-68" width="156" height="24" rx="8" fill="#c22f25"/><path d="M-92-186l18-28 18 28M74-186l-18-28-18 28M-18-218l18-32 18 32" fill="#ffd24a"/></g>`;
      const KESKUL = (x, y) =>
        `<g transform="translate(${x} ${y})" ${cz(3.5)}><path d="M-42 0q-6-26 42-28 48 2 42 28z" fill="#9a5c2d"/><path d="M-32-12q32-10 64 0" fill="none" stroke="#ffd24a" stroke-width="3"/><path d="M-36-18q36-32 72 0" fill="none" stroke="#c9932e" stroke-width="3"/></g>`;
      koy(TAHT(1060, 744));
      const d = P('dervis', 520, 740, 0.78, { yon: 1 }),
        v = P('katip', 1320, 736, 0.72),
        a = P('asker', 1480, 736, 0.72);
      v.j('selam', 0.6);
      return [
        0,
        () => {
          d.yuru(930, 145);
          d.j('dusun', 2.6);
        },
        () => {
          d.j('kalp');
          sonra(0.7, () => {
            belir(koy(KESKUL(1060, 676)), 0.6);
            ses('tik');
            v.j('sor', 0.8);
          });
        },
        () => {
          d.bak(-1).yuru(-160, 145);
          sonra(1.8, () => {
            for (const k of [v, a]) k.sol(0, 1.2);
          });
        },
        () => {
          temizle();
          zemin('canli_yol', 1.8);
          sac(28, () => ({
            ...YAGAN(3),
            r: '#ffe08a',
            vx: ar(40, 110),
            vy: ar(-18, -4),
            b: ar(1.5, 3.2),
            y: ar(280, 760),
            w: 7,
          }));
          const e = P('dervis', 360, 720, 0.76, { yon: 1 });
          e.yuru(1260, 120);
          sonra(2.2, () => ses('nefir'));
        },
      ];
    },
    // Tahta oturan: yedinci gün defter açılır, kapıda kaşsız bir derviş belirir
    taht() {
      zemin('sahne_saray_oda');
      const TAHT = (x, y) =>
        `<g transform="translate(${x} ${y})" ${cz(4)}><path d="M-86 0v-184q0-34 86-40 86 6 86 40V0z" fill="#b88424"/><path d="M-66-14v-154q0-22 66-26 66 4 66 26v154z" fill="#16345e"/><rect x="-98" y="-76" width="196" height="44" rx="10" fill="#d9a13b"/><rect x="-78" y="-68" width="156" height="24" rx="8" fill="#8e1d16"/></g>`;
      koy(TAHT(1060, 744));
      const d = P('dervis', 1050, 740, 0.8),
        k1 = P('katip', 1660, 736, 0.72),
        a1 = P('asker', 1420, 736, 0.72);
      d.j('dusun', 0.6);
      return [
        0,
        () => {
          k1.yuru(1280, 150);
          for (let i = 0; i < 3; i++)
            sonra(0.4 + i * 0.35, () => {
              belir(koy(DEFTERYIGIN(860 + (i % 2) * 14, 756 - i * 56)), 0.5);
              ses('tik');
            });
          d.j('goster', 1.4);
        },
        () => {
          const y = P('abdal', -140, 742, 0.78, { yon: 1 });
          y.yuru(540, 155);
          a1.j('kiz', 1.8);
          d.bak(-1).j('sor', 2.4);
        },
        () => {
          for (const k of kisi) if (k.tip === 'abdal') k.j('selam').soz(0.2);
          d.j('kalp', 1.2);
          sac(18, () => ({
            ...YAGAN(3),
            r: '#2a1a18',
            vx: ar(-20, 20),
            vy: ar(10, 34),
            b: ar(2, 4),
            y: ar(180, 560),
            w: 8,
          }));
        },
      ];
    },
  };

  // ——— DİYAR KAPANIŞLARI ——— ana iş bitince o diyarın kısa sahnesi: [ad, yazı, sahne]
  // Asi’nin iki su çarkı: canli_dolap resmindeki ayakların üstünde döner
  const cark = (x, y, r) => {
    const n = 16,
      kol = Array.from({ length: n }, (_, i) => {
        const a = (i * 360) / n;
        return `<g transform="rotate(${a})"><path d="M-11 ${n1(-r * 1.08)}h24l-3 ${n1(r * 0.15)}h-17z" fill="${i % 4 ? '#d9a14e' : '#c22f25'}" ${cz(3)}/>${i % 2 ? '' : `<path d="M0 ${n1(-r * 0.95)}V0" stroke="${INK}" stroke-width="9"/><path d="M0 ${n1(-r * 0.95)}V0" stroke="#b57a45" stroke-width="5"/>`}</g>`;
      }).join('');
    return `<g transform="translate(${x} ${y})"><g>${AZ ? '' : '<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="18s" repeatCount="indefinite"/>'}${kol}${[
      [0.95, 13],
      [0.74, 9],
      [0.42, 8],
    ]
      .map(
        ([o, w]) =>
          `<circle r="${n1(r * o)}" fill="none" stroke="${INK}" stroke-width="${w + 5}"/><circle r="${n1(r * o)}" fill="none" stroke="#a4683a" stroke-width="${w}"/>`,
      )
      .join(
        '',
      )}</g><circle r="${n1(r * 0.13)}" fill="#8a5230" ${cz(4)}/><circle r="${n1(r * 0.06)}" fill="#e0a92e" ${cz(3)}/></g>`;
  };
  const CARKLAR = cark(1140, 485, 201) + cark(1557, 522, 155);
  const VEDA = {
    tokat: [
      'Tokat geride kalıyor',
      'Avucunda talaş, mum ve kül kokusu. Yeşilırmak aynı yerden akıyor, sen artık aynı yerde değilsin.| Zaviyenin kapısında kim varsa çıkmış, kimse el sallamıyor. “El sallanırsa gidilir,” diyorlar.| Çamlıbel’de rüzgâr yol soruyor.',
      () => {
        zemin('canli_tekke');
        atesYak(560, 706, 0.9);
        const L = [
            P('seyh', 860, 708, 0.74),
            P('abdal', 1010, 702, 0.7),
            P('nine', 1140, 700, 0.66),
            P('cocuk', 1240, 716, 0.74),
          ],
          d = P('dervis', 690, 720, 0.78, { yon: 1 });
        L[0].j('kalp', 0.6);
        d.j('kalp', 1.4);
        return [
          0,
          () => {
            d.yuru(330, 95);
            L.forEach((k, i) => k.j('bak', 0.4 + i * 0.2));
          },
          () => {
            for (const k of L) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_gecit', 1.8);
              const e = P('dervis', 200, 722, 0.7, { yon: 1 });
              e.yuru(1060, 95);
              sonra(7, () => e.j('gokbak'));
              sac(30, () => ({ ...YAGAN(3) }));
            });
          },
        ];
      },
    ],
    sivas: [
      'Üç taş, bir söz',
      'Şeyh Çoban’ın eşiğindeki üç oyuk artık boş durmuyor.| Gök Medrese’nin gölgesi avluyu bir ucundan öbürüne yürüdü, çobanlar sürüyü dağa çevirdi.| Handaki duvarda bir el izi daha var. Büyüklüğü tam seninki kadar.',
      () => {
        mevsim('canli_tasoyma', 1);
        sac(60, () => ({ ...YAGAN(1), y: ar(-300, 900) }));
        const d = P('dervis', 620, 720, 0.78, { yon: 1 }),
          i = P('ihtiyar', 900, 710, 0.72);
        i.j('goster', 0.6);
        d.j('bak', 1.4);
        return [
          0,
          () => {
            const c = P('coban', 1640, 706, 0.72);
            c.yuru(1130, 130);
            P('köpek', 1760, 716, 0.8).yuru(1260, 135);
            i.j('selam', 1.2);
            d.j('gul', 2.4);
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_harabe', 1.8);
              const e = P('dervis', 720, 720, 0.8, { yon: 1 });
              e.j('goster', 0.6);
              sonra(2, () => {
                ses('cerag');
                sac(26, () => KIV(900, 520));
              });
            });
          },
        ];
      },
    ],
    kirsehir: [
      'Kazanın iki kulpu',
      'Kara kazan soğumadı, iki yanında iki sıra derviş.| Çelebi bir kulpundan tuttu, baba öbüründen, ilk defa aynı anda kaldırdılar.| Teber obasında davul kırk vuruş vurdu, kırk birincisini sustu. O suskunluk Malya’daydı, orada yatanlarındı.',
      () => {
        zemin('canli_tekke');
        const kz = koy(
            `<g transform="translate(800 720)"><path d="M-92-70h184q-4 78-92 80T-92-70z" fill="#2f2a3a" ${cz(5)}/><path d="M-104-78h208v16h-208z" fill="#4a4458" ${cz(4)}/></g>`,
          ),
          a = P('seyh', 620, 712, 0.74, { yon: 1 }),
          b = P('abdal', 985, 712, 0.74),
          d = P('dervis', 420, 722, 0.76, { yon: 1 });
        atesYak(800, 742, 0.7);
        a.j('bak');
        b.j('bak', 0.4);
        return [
          0,
          () => {
            a.j('topla');
            b.j('topla');
            kz.animate(
              [{ transform: 'none' }, { transform: 'translateY(-26px)', offset: 0.5 }, { transform: 'none' }],
              { duration: 3200 },
            );
            sonra(1.8, () => {
              for (const k of [a, b, d]) k.j('gul', Math.random() * 0.4);
            });
            sac(12, () => DUMAN(800, 630, 1.4));
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_ova', 1.8);
              const L = [
                  P('nefirci', 560, 712, 0.72, { yon: 1 }),
                  P('koylu', 980, 708, 0.7),
                  P('kadin', 1110, 706, 0.68),
                ],
                e = P('dervis', 760, 722, 0.78, { yon: 1 });
              ses('nefir');
              L[0].j('nefir', 0.4);
              for (const k of [...L, e]) k.j('kalp', 3.4);
            });
          },
        ];
      },
    ],
    ankara: [
      'Rüzgârın götürdüğü',
      'Üç söz tepeden aşağı indi, tezgâhların arasına karıştı.| O gece sofların birinde yanlış bir ilmek vardı, usta sökmedi.| Akköprü’den geçerken arkanda bin tezgâh birden başladı. Kimi buna gürültü der, sen uğurlama dedin.',
      () => {
        zemin('canli_kale');
        sac(26, () => ({
          ...YAGAN(3),
          r: '#f3e6c8',
          vx: ar(90, 220),
          vy: ar(-8, 14),
          b: ar(1, 3),
          y: ar(200, 800),
          w: 7,
        }));
        const d = P('dervis', 700, 720, 0.8, { yon: 1 }),
          s = P('seyh', 930, 712, 0.74);
        d.j('ac2', 0.7);
        s.j('kalp', 1.6);
        return [
          0,
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_pazar', 1.6);
              const u = P('usta', 900, 712, 0.76),
                q = P('kadin', 1080, 706, 0.7),
                c = P('genc', 720, 712, 0.72, { yon: 1 });
              u.j('dusun', 0.6);
              q.j('goster', 1.2);
              c.j('gul', 2);
              u.j('gul', 3);
            });
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_yol', 1.8);
              const e = P('dervis', 260, 722, 0.76, { yon: 1 });
              e.yuru(900, 105);
              sonra(6.4, () => {
                e.bak(-1).j('selam');
              });
            });
          },
        ];
      },
    ],
    seyitgazi: [
      'Mahyadan sonra',
      'Üç ateş üç ayrı renkte yandı, çevresinde sabaha kadar dönüldü.| Külü aynı renkti. Abdallar sabah dağıldı, her biri başka yola, nefirleri uzaktan birbirini tuttu.| Tepede bir tek sen kaldın, bir de uzun kulaklı kral. O da duydu.',
      () => {
        zemin('arka_tepeler');
        const A = [
          [560, 0.8],
          [800, 1],
          [1040, 0.8],
        ].map(([x, s]) => atesYak(x, 712, s));
        const L = ['abdal', 'nefirci', 'genc', 'baci'].map((q, i) =>
            P(q, [330, 480, 920, 1200][i], 724, 0.64, { yon: i < 2 ? 1 : -1, gece: 0.3 }),
          ),
          d = P('dervis', 690, 736, 0.7, { yon: 1, gece: 0.3 });
        halay([...L, d]);
        return [
          0,
          () => {
            for (const k of [...L, d]) {
              k.oyun = null;
              k.zp = 0;
              k.x = k.h;
            }
            ates = [];
            for (const e of A) e.remove();
            sac(20, () => DUMAN(800, 660, 1.6));
            L.forEach((k, i) => k.yuru(i < 2 ? -160 - i * 90 : 1760 + i * 60, 150));
            sonra(2.4, () => ses('nefir'));
          },
          () => {
            d.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_frig', 1.8);
              const e = P('dervis', 760, 722, 0.78, { yon: 1 });
              e.j('nefir', 0.8);
              sonra(1, () => ses('nefir'));
              e.j('duy', 3.6);
            });
          },
        ];
      },
    ],
    dersim: [
      'Elden ele',
      'Tas bir elden bir ele geçti, sana geldiğinde hâlâ doluydu.| Munzur kırk yerden kaynadı, kırkı da aynı suydu.| Kapıdan çıkarken yaşlı bir kadın yolunu tarif etmedi, bir ekmek verdi. “Bitince varırsın,” dedi.',
      () => {
        zemin('arka_cem');
        const L = [
            P('seyh', 900, 712, 0.74),
            P('kadin', 1050, 706, 0.7),
            P('koylu', 1180, 704, 0.7),
            P('coban', 500, 710, 0.72, { yon: 1 }),
          ],
          d = P('dervis', 690, 722, 0.78, { yon: 1 });
        L[0].j('ac', 0.6);
        d.j('kalp', 1.5);
        L.forEach((k, i) => i && k.j('kalp', 2 + i * 0.3));
        return [
          0,
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_su', 1.8);
              const e = P('dervis', 760, 722, 0.78, { yon: 1 });
              e.j('topla', 0.5);
              sonra(2.6, () => e.j('gokbak'));
              sac(30, () => ({
                x: ar(300, 1300),
                y: ar(620, 820),
                vx: ar(-10, 20),
                vy: ar(-50, -14),
                r: '#e8f8ff',
                b: ar(1, 3),
                o: ar(3, 7),
                w: 0,
              }));
            });
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              mevsim('canli_kar', 1);
              sac(70, () => ({ ...YAGAN(1), y: ar(-300, 900) }));
              const n = P('nine', 930, 710, 0.7),
                e = P('dervis', 740, 722, 0.78, { yon: 1 });
              n.j('keskul', 0.6);
              e.j('kalp', 1.8);
              sonra(4, () => {
                e.yuru(300, 95);
                n.j('selam');
              });
            });
          },
        ];
      },
    ],
    elmali: [
      'Tuzu eksik deniz',
      'Kırk ateşin kaynatamadığı kazı kırk kişi güldürerek pişirdi.| Tahtacılar baltayı yere bıraktı, sedir bir adım yaklaştı gibi oldu.| Sonra yol bitti, önünde deniz vardı. Bir yol suda da sürer mi, sormadan ayağını soktun.',
      () => {
        zemin('canli_sedir');
        const kz = koy(
            `<g transform="translate(820 724)"><path d="M-84-64h168q-4 72-84 74T-84-64z" fill="#2f2a3a" ${cz(5)}/><path d="M-96-72h192v16H-96z" fill="#4a4458" ${cz(4)}/></g>`,
          ),
          L = [P('oduncu', 1010, 710, 0.72), P('oduncukadin', 1140, 706, 0.7), P('usta', 610, 712, 0.72, { yon: 1 })],
          d = P('dervis', 440, 722, 0.76, { yon: 1 });
        for (const k of [...L, d]) k.j('gul', 0.5 + Math.random());
        sonra(1.6, () => sac(16, () => DUMAN(820, 640, 1.4)));
        return [
          0,
          () => {
            L.forEach((k, i) => k.j(i % 2 ? 'gokbak' : 'topla', 0.3 + i * 0.3));
            d.j('gokbak', 1);
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_deniz', 1.8);
              const e = P('dervis', 360, 722, 0.78, { yon: 1 });
              e.yuru(760, 95);
              sonra(4.8, () => {
                e.j('gokbak');
                sac(24, () => ({
                  x: ar(700, 900),
                  y: ar(700, 760),
                  vx: ar(-30, 30),
                  vy: ar(-70, -20),
                  r: '#dff6ff',
                  b: ar(1, 3.4),
                  o: ar(1.5, 4),
                  w: 0,
                }));
              });
            });
          },
        ];
      },
    ],
    maras: [
      'İki obanın ortası',
      'Kilim su başına serildi, iki yarısı da yerini buldu.| Yayla göçü kuzeye yürüdü, ova göçü güneye, develer bir süre birbirine baktı.| Sana ortadaki dört parmak toprak kaldı. Üstüne bastın, tam ayağın kadardı.',
      () => {
        zemin('canli_oba');
        const L = [
            P('avsarkadin', 560, 710, 0.72, { yon: 1 }),
            P('avsar', 430, 706, 0.72, { yon: 1 }),
            P('barakkadin', 1010, 710, 0.7),
            P('barak', 1140, 706, 0.72),
          ],
          d = P('dervis', 780, 724, 0.78, { yon: 1 });
        L.forEach((k, i) => k.j(i % 2 ? 'kalp' : 'selam', 0.6 + i * 0.4));
        d.j('topla', 1.4);
        return [
          0,
          () => {
            L[0].yuru(-160, 100);
            L[1].yuru(-300, 100);
            L[2].yuru(1760, 100);
            L[3].yuru(1900, 100);
            sonra(1.6, () => d.j('selam'));
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_yol', 1.8);
              const e = P('dervis', 760, 722, 0.78, { yon: 1 });
              e.j('gokbak', 0.8);
              sonra(3, () => e.yuru(1100, 90));
            });
          },
        ];
      },
    ],
    konya: [
      'Bir ucu sende',
      'Haberi verdin. Doğru muydu, yalan mıydı, kubbe ikisini de aynı yankıyla söyledi.| Konya’da biri dönmeye başladı, sonra biri daha. Sen durduğun yerde duruyordun, şehir çevrende döndü.| Giderken kimse kapıyı kapamadı. Keçe sırtında sıcaktı, sanki az önce birinin sırtından çıkmıştı.',
      () => {
        zemin('canli_kubbe');
        // her semazen kendi yerinde döner: yanlara daralıp açılan bir etek
        const don = L =>
          (koy(
            L.map(
              ([x, y, k, sure, ...r], i) =>
                `<g class="semz" transform="translate(${x} ${y}) scale(${k})"><ellipse cy="4" rx="90" ry="12" fill="#2a1a18" opacity=".18"/><g>${
                  AZ
                    ? ''
                    : `<animateTransform attributeName="transform" type="scale" values="1 1;.5 1;-.5 1;-1 1;-.5 1;.5 1;1 1" keyTimes="0;.24;.26;.5;.74;.76;1" dur="${sure}s" begin="-${i * 0.7}s" repeatCount="indefinite"/>`
                }<g transform="translate(-150 -560)">${SEMAZEN(...r)}</g></g></g>`,
            ).join(''),
          ).style.pointerEvents = 'none');
        don([
          [360, 640, 0.42, 3.6, '#6a4a34', '#d9a47c'],
          [560, 590, 0.37, 4.2, '#e8e2da', '#c98a5e'],
          [1390, 650, 0.43, 3.2, '#2b1526', '#b5764a'],
        ]);
        const d = P('dervis', 880, 724, 0.78, { yon: 1 }),
          m = P('mevlevi', 1090, 712, 0.74),
          n = P('neyzen', 700, 712, 0.74, { yon: 1 });
        d.j('gokbak', 0.8);
        m.j('kalp', 1.2);
        n.j('selam', 1.8);
        return [
          0,
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_kubbe', 1.8);
              don([
                [250, 700, 0.62, 3.4, '#6a4a34', '#d9a47c'],
                [470, 640, 0.5, 4, '#e8e2da', '#c98a5e'],
                [1250, 640, 0.5, 3.7, '#4a3428', '#c98a5e'],
                [1450, 705, 0.62, 3.1, '#2b1526', '#b5764a'],
              ]);
              const e = P('dervis', 860, 722, 0.78, { yon: 1 });
              e.j('gokbak', 0.6);
              sonra(3, () => e.j('sema2'));
            });
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_obruk', 1.8);
              const e = P('dervis', 300, 722, 0.78, { yon: 1 });
              e.yuru(530, 60);
              sonra(3, () => e.j('selam'));
            });
          },
        ];
      },
    ],
    antakya: [
      'Sormadan',
      'Balık gitti, kayık battı, bez boynunda kaldı.| Asi yine ters aktı. Çark inledi, kimse ağrısı ne diye sormadı, herkes biliyordu.| Kıyıda üç tur döndün. Üçüncüsünde yanında biri daha yürüyordu, ayak izi yoktu.',
      () => {
        zemin('canli_makam');
        const L = [
            P('nuskadin', 980, 712, 0.72),
            P('ermeni', 560, 708, 0.72, { yon: 1 }),
            P('ermenikadin', 430, 706, 0.72, { yon: 1 }),
          ],
          d = P('dervis', 760, 724, 0.78, { yon: 1 }),
          su = (n, x, y) =>
            sac(n, () => ({
              x: ar(x - 60, x + 60),
              y: ar(y - 10, y + 20),
              vx: ar(-40, 40),
              vy: ar(-110, -30),
              r: '#dff6ff',
              b: ar(1.4, 4),
              o: ar(1, 2.6),
              w: 0,
            }));
        d.j('gokbak', 0.8);
        L.forEach((k, i) => k.j(i % 2 ? 'kalp' : 'selam', 0.8 + i * 0.4));
        sonra(1.4, () => su(26, 880, 640));
        return [
          0,
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_dolap', 1.8);
              const cz = koy(CARKLAR),
                e = P('dervis', 560, 722, 0.78, { yon: 1 });
              cz.style.pointerEvents = 'none';
              e.j('gokbak', 0.6);
              sonra(3, () => e.j('kalp'));
            });
          },
          () => {
            for (const k of kisi) k.sol(0, 1);
            sonra(1, () => {
              temizle();
              zemin('canli_makam', 1.8);
              const e = P('dervis', 420, 722, 0.78, { yon: 1 }),
                h = P('abdal', 300, 714, 0.78, { yon: 1, solgun: 0 });
              e.yuru(900, 90);
              h.yuru(780, 90);
              sonra(1.6, () => h.sol(0.6, 2.4));
              sonra(6, () => {
                e.j('selam');
                h.sol(0, 1.6);
              });
            });
          },
        ];
      },
    ],
  };
  // ——— AKIŞ ——— yazıyı sahnenin adım sayısına böler
  function bol(m, n) {
    const c = m.match(/[^.!?]+(?:[.!?]+”?\s*|$)/g) || [m],
      L = [];
    let k = '';
    for (const [i, x] of c.entries()) {
      k += x;
      const y = (c[i + 1] || '').trim()[0];
      if (y && y !== y.toLocaleUpperCase('tr')) continue;
      if ((k.match(/“/g) || []).length === (k.match(/”/g) || []).length) {
        L.push(k.trim());
        k = '';
      }
    }
    if (k.trim()) L.push(k.trim());
    while (L.length > n) {
      let i = 0,
        e = 1e9;
      for (let j = 0; j < L.length - 1; j++) {
        const u = L[j].length + L[j + 1].length;
        if (u < e) {
          e = u;
          i = j;
        }
      }
      L.splice(i, 2, L[i] + ' ' + L[i + 1]);
    }
    return L;
  }
  function yaz(s) {
    clearTimeout(yaz_);
    K.classList.remove('hazir');
    const w = s.split(' ');
    yazi.innerHTML = w.map((x, i) => `<span style="animation-delay:${i * 48}ms"></span>`).join(' ');
    [...yazi.children].forEach((e, i) => (e.textContent = w[i]));
    yaz_ = setTimeout(
      () => {
        yaz_ = 0;
        K.classList.add('hazir');
      },
      AZ ? 0 : w.length * 48 + 250,
    );
  }
  let islet = [],
    gecis = 0;
  function ileri() {
    if (!acik || gecis) return;
    if (kisa) return void (t > 0.6 && kapat());
    if (yaz_) {
      clearTimeout(yaz_);
      yaz_ = 0;
      K.classList.add('hazir');
      yazi.querySelectorAll('span').forEach(e => (e.style.animation = 'none'));
      return;
    }
    adim++;
    if (adim >= parca.length) return kapat();
    ses('tik');
    yaz(parca[adim]);
    const n = islet.length,
      q = Math.round((adim * (n - 1)) / Math.max(1, parca.length - 1));
    for (; yapilan < q;) islet[++yapilan]?.();
    K.classList.toggle('sonu', adim === parca.length - 1);
  }
  let yapilan = 0;
  function kapat() {
    if (!acik || gecis) return;
    gecis = 1;
    K.classList.add('cik');
    setTimeout(
      () => {
        acik = false;
        gecis = 0;
        kapanan++;
        K.hidden = true;
        K.classList.remove('cik', 'sonu');
        temizle();
        ARKA.innerHTML = '';
        olay = [];
        const f = bitir;
        bitir = null;
        kisa = false;
        f?.();
      },
      AZ ? 0 : kisa ? 320 : 700,
    );
  }
  function sahneKur(o, f, sinif = '') {
    K.setAttribute('aria-label', o.baslik);
    B = o;
    bitir = f;
    acik = true;
    kapanan++;
    t = 0;
    son = 0;
    adim = yapilan = 0;
    olay = [];
    temizle();
    ARKA.innerHTML = '';
    K.hidden = false;
    K.className = sinif;
    bas.textContent = o.baslik;
    void bas.offsetWidth;
    K.classList.add('ac');
  }
  // KISA SAHNE: oyunun ortasında birkaç saniye, kendi kendine akar, bir dokunuşla geçilir (anlar.js).
  // o: {baslik, tip, tk}. kur: araçları alıp sahneyi dizer. f: sahne kapanınca bir kez çağrılır
  let kisa = false;
  function kisaAc(o, kur, f) {
    if (acik || AZ) return false;
    kisa = true;
    sahneKur(o, f, 'kisa');
    yazi.textContent = '';
    kur({
      P,
      koy,
      belir,
      sac,
      sonra,
      zemin,
      atesYak,
      temizle,
      ses,
      ar,
      DUMAN,
      KIV,
      KUMT,
      ON,
      ORTA,
      g,
      ates: () => ates,
      zaman: () => t,
      yaz: s => (yazi.textContent = s),
      basliksiz: () => K.classList.add('basliksiz'),
      her: q => (ciz_ = q),
      bitir: sn => sonra(sn, kapat),
      titre: () =>
        K.querySelector('.ss-res').animate(
          [0, 9, -8, 6, -4, 0].map(x => ({ transform: `translate(${x}px,${x / 2}px)` })),
          { duration: 420 },
        ),
    });
    K.focus({ preventScroll: true });
    requestAnimationFrame(don);
    return true;
  }
  function ac(ad, o, f, sahne = SON[ad]) {
    if (!sahne || acik) return false;
    sahneKur(o, f);
    islet = sahne();
    parca = o.yazi.includes('|') ? o.yazi.split('|').map(x => x.trim()) : bol(o.yazi, islet.length);
    yaz(parca[0]);
    ses('pir');
    K.focus({ preventScroll: true });
    requestAnimationFrame(don);
    return true;
  }
  K.addEventListener('click', e => (e.target.closest('.ss-gec') ? kapat() : ileri()));
  addEventListener(
    'keydown',
    e => {
      if (!acik) return;
      if (e.key === 'Escape') kapat();
      else if ([' ', 'Enter', 'ArrowRight'].includes(e.key)) {
        if (e.target.closest?.('.ss-gec')) return;
        ileri();
      } else return;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
  window.SONSAHNE = {
    ac,
    kisa: kisaAc,
    kapat,
    ileri,
    acikMi: () => acik,
    var: a => !!SON[a],
    veda: b => !!VEDA[b],
    vedaAc: (b, o, f) => {
      const v = VEDA[b];
      return !!v && ac(b, { ...o, baslik: v[0], yazi: v[1] + (o.ek ? ' ' + o.ek : '') }, f, v[2]);
    },
    hal: () => ({ adim, n: parca.length, kisi: kisi.length, tane: tane.length, parca }),
  };
}
