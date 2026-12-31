// OYUNCU: hikâye ve final sahnelerindeki insanlarla hayvanlar. Oyunun kendi çizimleri (insan.js, giyim.js, hayvan.js)
// bir kere tuvale basılır, sonra eklem eklem oynatılır. Duruşlar ve jestler kukla.js'in aynısıdır.
// KANUNİ, otuzuna varmadan. 1520’de gören elçi: uzun, ince, yüzü zayıf ve kemikli, sakalı belli belirsiz.
// İlk resimlerinde burnu kemerli, bıyığı ince, çenesi çıkık, kavuğu iri, yakası geniştir. Final portresi de bunu kullanır
window.KANUNI = (() => {
  const ten = '#e6bf9b',
    kaftan = '#1f7a45',
    k = koyu(ten, 0.34),
    kil = '#3a2820',
    benek = (x, y) =>
      `<g transform="translate(${x} ${y})" fill="#e0a92e"><circle cx="-7" r="5"/><circle cx="7" r="5"/><circle cy="-11" r="5"/><path d="M-15 11q7-6 15 0t15 0" fill="none" stroke="#e0a92e" stroke-width="3.500" stroke-linecap="round"/></g>`;
  return {
    ten,
    kaftan,
    benek,
    // ters: divanda ayna çevrilerek durur, burnu baktığı yana dönsün diye
    yuz: ters => `
<path d="M119 86q-13-7-12 7 2 15 15 14M181 86q13-7 12 7-2 15-15 14" fill="${ten}" ${cz(2.6)}/>
<path d="M118 72Q117 20 150 18 183 20 182 72 182 100 172 122 165 146 150 148 135 146 128 122 118 100 118 72z" fill="${ten}" ${cz(3)}/>
<path d="M179 62q4 38-14 68 21-18 18-58z" fill="${k}" opacity=".3"/>
<g fill="none" stroke="${k}" stroke-width="1.900" stroke-linecap="round" opacity=".85"><path d="M124 101q7 5 8 15M176 101q-7 5-8 15M144 141q6-4 12 0"/></g>
<g fill="none" stroke="${kil}" stroke-width="1.500" stroke-linecap="round" opacity=".5"><path d="M127 116l2 5M130 123l2 5M134 130l3 5M139 136l3 4M173 116l-2 5M170 123l-2 5M166 130l-3 5M161 136l-3 4M147 134v4M153 134v4"/></g>
<g class="goz"><path d="M123 84q9-9 20-1-9 8-20 1zM160 83q10-8 19 1-10 7-19-1z" fill="#fffaf0" ${cz(2.2)}/><circle cx="134" cy="83" r="4.200"/><circle cx="169" cy="83" r="4.200"/></g>
<path d="M120 72q12-9 25 0M158 72q12-9 23 1" fill="none" stroke="${kil}" stroke-width="4" stroke-linecap="round"/>
<path d="${ters ? 'M146 77c0 4 3 5 7 8 5 5 5 11 8 19 1 5-3 7-7 4-4 4-8 3-11-1' : 'M154 77c0 4-3 5-7 8-5 5-5 11-8 19-1 5 3 7 7 4 4 4 8 3 11-1'}" fill="none" ${cz(2.6)}/>
<path d="M150 116q-9-4-23 8 13-1 23-4 10 3 23 4-14-12-23-8z" fill="${kil}" ${cz(1.2)}/>
<path d="M142 125q8 4 16 0-8-3-16 0z" fill="#b5594a" ${cz(1.4)}/>`,
    kavuk: () => `
<path d="M132-58q2-30 18-34 16 4 18 34z" fill="#b5352a" ${cz(2.6)}/><path d="M150-90v30M141-84q-3 12-3 24M159-84q3 12 3 24" stroke="#7a1c16" stroke-width="2.200" fill="none"/>
<path d="M110 62Q66 44 74 0 84-62 150-64 216-62 226 0 234 44 190 62 150 40 110 62z" fill="#fdf9ee" ${cz()}/>
<g fill="none" stroke="#c9b99a" stroke-width="3.600" stroke-linecap="round"><path d="M80 16Q128-34 206-34M78 34Q130-14 222-10M92 50Q140 8 226 14M112 52Q160 24 220 36M92-26Q120-46 160-56M82-4Q90 22 104 42"/></g>
<path d="M150 4Q136-30 146-74q3-14 12-20-2 14 2 24 4 34-10 74zM150 4Q160-28 176-54q6-10 14-12-4 9-5 18-8 32-35 52z" fill="#2a1f1c" ${cz(1.6)}/>
<path d="M150 22l-13-15 13-19 13 19z" fill="#e0a92e" ${cz(2.4)}/><circle cx="150" cy="6" r="6" fill="#c22f25" ${cz(1.8)}/>`,
    // geniş samur yaka, uzun boynu açıkta bırakır
    yaka: (y = 0) => `<g transform="translate(0 ${y})">
<path d="M133 140v36l17 30 17-30v-36z" fill="${ten}" ${cz(2.6)}/><path d="M134 146q16 15 32 0v9q-16 13-32 0z" fill="${k}" opacity=".4"/><path d="M150 166q-6 6-1 12M141 160q0 12 6 24M160 160q0 12-6 24" fill="none" stroke="${k}" stroke-width="2.200" stroke-linecap="round"/>
<path d="M133 157Q92 164 82 188q8 50 60 80l8-64-17-28zM167 157q41 7 51 31-8 50-60 80l-8-64 17-28z" fill="#5f3a24" ${cz()}/><g stroke="#3a2015" stroke-width="2.800" stroke-linecap="round" fill="none"><path d="M112 172l-5 10M98 186l-3 11M118 190l-4 11M104 208l-1 11M126 208l-3 11M120 230l0 10M136 226l-2 10M188 172l5 10M202 186l3 11M182 190l4 11M196 208l1 11M174 208l3 11M180 230l0 10M164 226l2 10"/></g></g>`,
    govde: () =>
      KAFTAN(kaftan, '#c9463a') +
      benek(118, 300) +
      benek(182, 300) +
      benek(112, 372) +
      benek(188, 372) +
      benek(106, 440) +
      benek(194, 440) +
      window.KANUNI.yaka(),
  };
})();
window.OYUNCU = (() => {
  const NS = 'http://www.w3.org/2000/svg',
    { sin, cos, abs, min, max, hypot, sqrt, atan2, PI } = Math,
    TAU = PI * 2,
    INK_ = '#2a1a18',
    kis = (x, a = 0, b = 1) => max(a, min(b, x));
  // ——— YALNIZ FİLMDE GÖRÜNEN KİŞİLER ———
  let kuruldu = 0;
  function kur() {
    if (kuruldu) return;
    kuruldu = 1;
    const T = KADRO.T,
      E = KADRO.EL,
      k = o => AVLU.parca.kisi(o),
      sap = (d, w = 8) => cizgiUz(d, '#7a4a30', w),
      uzun = KADRO.uzun;
    E.dirgen = () =>
      uzun(
        sap('M192 596V120', 6) +
          `<path d="M168 66v34q0 22 24 22t24-22V66M192 122V60" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M168 66v34q0 22 24 22t24-22V66M192 122V60" fill="none" stroke="#a9b6bf" stroke-width="7" stroke-linecap="round"/>`,
      );
    E.kargi = () => uzun(sap('M192 596V-64', 7) + `<path d="M192-124l18 60h-36z" fill="#dfe6ea" ${cz(4)}/>`);
    E.saz = () =>
      `<g class="dikili" transform="rotate(-62 186 288)"><path d="M182 288h9v-180h-9z" fill="#7a4a30" ${cz(2.6)}/><path d="M180 108l-6-34h25l-6 34z" fill="#5a3420" ${cz(2.6)}/><path d="M186 262q44 22 34 74-10 38-34 38t-34-38q-10-52 34-74z" fill="#c98a4a" ${cz()}/><circle cx="186" cy="326" r="8" fill="#5a3420"/><path d="M184 112v240M189 112v240" stroke="#f3ead8" stroke-width="1.600"/></g>`;
    E.berat = () =>
      `<path d="M164 262h48v60h-48z" fill="#f3ead8" ${cz(2.6)}/><path d="M172 276h32M172 288h32M172 300h20" stroke="${INK}" stroke-width="2.400"/><path d="M198 306q12-18 12-52" fill="none" ${cz(3)}/><path d="M210 254q-12-18 2-44 14 24-2 44z" fill="#fdf6e8" ${cz(2.4)}/>`;
    E.canak = () =>
      `<g class="avucta" transform="translate(0 -20)"><path d="M158 270q28 12 56 0 0 32-28 34t-28-34z" fill="#c9634a" ${cz()}/><path d="M158 270q28 12 56 0" fill="none" stroke="#f0c58a" stroke-width="4"/></g>`;
    const sarik = (t, c = '#fdf6e8', o = 1) =>
      `<g transform="translate(150 50) scale(${o}) translate(-150 -50)"><path d="M118 22Q122-34 150-40q28 6 32 62z" fill="${t}" ${cz()}/><path d="M94 60Q86 6 150 0q64 6 56 60-56-22-112 0z" fill="${c}" ${cz()}/><path d="M100 44q42-36 100-26M108 20q42-14 92 22" fill="none" stroke="#b9a99a" stroke-width="2.600"/></g>`;
    const tac = `<path d="M138-22v-30q12-10 24 0v30z" fill="#c22f25" ${cz()}/><path d="M102 58Q98-12 150-22q52 10 48 80-48-20-96 0z" fill="#c22f25" ${cz()}/><path d="M97 56q53-26 106 0v18q-53-22-106 0z" fill="#fdf6e8" ${cz()}/><path d="M150-18v56M128-10q-10 26-10 54M172-10q10 26 10 54" stroke="#8e1d16" stroke-width="2.600" fill="none"/>`;
    const KF = (c, ic, k_) => KAFTAN(c, ic, k_);
    T.padisah = () =>
      k({
        ay: 'cizme #d9902e',
        ten: KANUNI.ten,
        kol: KANUNI.kaftan,
        govde: KANUNI.govde(),
        yuz: KANUNI.yuz(1),
        bas: KANUNI.kavuk(),
      });
    T.vezir = () =>
      k({
        ay: 'cizme #e0a92e',
        ten: '#d59a6c',
        kol: '#1f4e8c',
        govde: KF('#1f4e8c', '#f3ead8'),
        b: { sakal: '#e8e2da', kas: '#cfc8be', cizgi: 2 },
        bas: sarik('#1f7a45', '#fdf6e8', 1.12),
      });
    T.katip = () =>
      k({
        ay: 'mest',
        ten: '#dba67a',
        kol: '#7d4a88',
        govde: KF('#7d4a88', '#f3ead8'),
        b: { sakal: '#2b1f1c', kas: '#2b1f1c' },
        bas: sarik('#2f8f9a'),
        el: E.berat(),
      });
    T.muhafiz = () =>
      k({
        ay: 'cizme #e0a92e',
        ten: '#d59a6c',
        kol: '#c9302a',
        govde: GIYSI_('#c9302a', '#3d4a5a', '#1f4e8c'),
        b: { biyik: '#2b1526', kas: '#2b1526' },
        bas: sarik('#c9302a'),
        el: E.kargi(),
      });
    T.kizilbas = () =>
      k({
        ay: 'cizme #2a2230',
        ten: '#d9a47c',
        kol: '#2f8f9a',
        govde: GIYSI_('#2f8f9a', '#b5352a', '#3d5a4a'),
        b: { sakal: '#3a2420', kas: '#3a2420' },
        bas: tac,
        el: E.kargi(),
      });
    T.kizilbas2 = () =>
      k({
        ay: 'cizme #8e1d16',
        ten: '#dda277',
        kol: '#1f5a52',
        govde: KF('#1f5a52', '#e0a92e', '#c9463a'),
        b: { biyik: '#2b1526', kas: '#2b1526' },
        bas: tac,
        el: E.kargi(),
      });
    T.osmanli2 = () =>
      k({
        ay: 'cizme #e0a92e',
        ten: '#d59a6c',
        kol: '#b5352a',
        govde: KF('#b5352a', '#f3ead8'),
        b: { sakal: '#2b1f1c', kas: '#2b1f1c' },
        bas: sarik('#1f7a45'),
        el: E.kargi(),
      });
    T.osmanli1 = () =>
      KADRO.yuzlu(
        { deri: '#d59a6c', sac: '#2b1526', biyik: 1, bas: '#1f7a45' },
        { ay: 'cizme #c9302a', kol: '#c9302a', govde: GIYSI_('#c9302a', '#3d4a5a', '#1f4e8c'), el: 'kargi' },
      );
    T.celal = () =>
      k({
        ay: 'mest',
        ten: '#d59a6c',
        kol: '#efe6d2',
        govde: KF('#efe6d2', '#1f7a45', '#1f7a45'),
        b: { sakal: '#2b1f1c', kas: '#2b1f1c' },
        bas: sarik('#1f7a45', '#2f9a5e'),
      });
    T.kesimci = () =>
      KADRO.yuzlu(window.HATIR.bezirgan.yuz, { ay: 'mest #1f5a52', kol: '#8e1d16', govde: KF('#7a5bb0', '#f3ead8') });
    T.dirgenli = () =>
      KADRO.yuzlu(
        { deri: '#cf9468', sac: '#3a2420', biyik: 1, bas: '#c9463a' },
        { ay: 'carik', kol: '#8a5a34', govde: GIYSI_('#8a5a34', '#3d5a4a', '#5d4a3a'), el: 'dirgen' },
      );
    T.dirgenlik = () =>
      KADRO.yuzlu(
        { deri: '#d9a47c', sac: '#3a2420', yazma: '#efe6d2' },
        { ay: 'nakis', kol: '#b5352a', govde: GIYSI_('#b5352a', '#1f4e8c', '#7a5bb0'), el: 'dirgen' },
      );
    T.cellat2 = () =>
      KADRO.yuzlu(
        { deri: '#c98a5e', sac: '#1f181b', biyik: 1, bas: '#1f181b' },
        { ay: 'cizme #2a2230', kol: '#5a1f1a', govde: KF('#5a1f1a', '#2a1a18', '#8b98a3'), el: 'balta' },
      );
    T.zakir = () =>
      KADRO.yuzlu(
        { deri: '#cf9468', sakal: '#efe9df', tac: '#1f7a45' },
        { ay: 'yemeni #8f5530', kol: '#efe6d2', govde: GIYSI_('#efe6d2', '#6b4630', '#4a5560'), el: 'saz' },
      );
    T.zakir2 = () =>
      KADRO.yuzlu(
        { deri: '#d9a47c', sac: '#3a2420', biyik: 1, bas: '#1f4e8c' },
        { ay: 'yemeni', kol: '#e0a92e', govde: GIYSI_('#e0a92e', '#7a2018', '#3d4a5a'), el: 'saz' },
      );
    T.canakli = () =>
      k({
        ay: 'nakis #8f5f38 #efe6d2 #2f8f9a',
        ten: '#e0ae82',
        kol: '#e0a92e',
        govde: YELEK('#e0a92e', '#c9463a') + AVLU.parca.SALVAR('#2f8f9a'),
        b: { cizgi: 0, goz: 'acik', kas: '#3a2420' },
        bas: `<path d="M110 52q4-44 40-46 36 2 40 46-40-16-80 0z" fill="#1f7a45" ${cz()}/>`,
        el: E.canak(),
      });
  }
  const GIYSI_ = (a, b, c) => YELEK(a, b) + AVLU.parca.SALVAR(c);
  const BOY = { cocuk: 0.64, cocuk2: 0.58, canakli: 0.62, kiz: 0.86, genc: 0.96, ermenikiz: 0.88, mevcan: 0.94 };

  // ——— BASKI ——— bir kişinin bütün parçaları tek seferde, tek resme basılır
  class Sablon extends KUKLA.Kukla {
    ciz() {}
  }
  let doku = null;
  // resimlerdeki yatay fırça izi
  const dokular = () => {
    if (doku) return doku;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 520; i++) {
      x.globalAlpha = 0.03 + r() * 0.085;
      x.fillStyle = r() < 0.45 ? '#fff' : '#2a1410';
      const w = 30 + r() * 150,
        X = r() * 256,
        y = r() * 256;
      for (const d of [0, -256]) x.fillRect(X + d, y, w, 0.7 + r() * 1.6);
    }
    return (doku = c);
  };
  const kutu = document.createElementNS(NS, 'svg');
  kutu.setAttribute('viewBox', '-100 -200 500 900');
  kutu.setAttribute('aria-hidden', 'true');
  kutu.style.cssText = 'position:fixed;left:-9999px;top:0;width:500px;height:900px;visibility:hidden';
  const YAPRAK = 'path,circle,ellipse,rect,line,polygon',
    BAGDAS = (c, corap) =>
      `<path d="M84 300Q10 330 22 378q40 34 128 14 88 20 128-14 12-48-62-78z" fill="${c}" ${cz()}/><path d="M60 372q60-34 150 6M240 372q-50-30-104-8" fill="none" stroke="${koyu(c, 0.4)}" stroke-width="3.500"/>${corap}`;
  const bas_ = new Map();
  // tip: KADRO'daki ad, hayvan adı ya da 'd:' ile başlayan derviş. sec: {tk, R: baskı sıklığı, boya: [renk, güç], asasiz, oturan: bacak rengi}
  function bas(tip, sec = {}) {
    const ad = [tip, sec.tk || '', sec.R || 1, sec.boya || '', sec.asasiz ? 1 : 0, sec.oturan || ''].join('|');
    let v = bas_.get(ad);
    if (v) return v.soz;
    v = { p: null };
    bas_.set(ad, v);
    v.soz = (async () => {
      kur();
      const R = sec.R || 1,
        g = document.createElementNS(NS, 'g');
      kutu.append(g);
      if (!kutu.isConnected) document.body.append(kutu);
      const L = []; // [ad, işaretleme]
      const al = (e, ad) => {
        const ys = e.matches?.(YAPRAK) ? [e] : [...e.querySelectorAll(YAPRAK)];
        for (const y of ys) L.push([ad, y]);
      };
      if (HAY[tip]) {
        v.hv = 1;
        g.innerHTML = HAY[tip];
        const T_ = g.querySelector('.h-tum');
        v.bacak = [];
        let n = 0;
        for (const e of [...T_.children]) {
          const c = e.classList;
          if (c.contains('h-bacak')) {
            const a = e.querySelector('.h-alt'),
              i = n++;
            v.bacak.push([+e.dataset.x, +e.dataset.y, +a.dataset.x, +a.dataset.y]);
            al(a, 'alt' + i);
            for (const y of e.querySelectorAll(YAPRAK)) if (!a.contains(y)) L.push(['ust' + i, y]);
          } else if (c.contains('h-kafa')) {
            let ku = 0;
            for (const y of e.querySelectorAll(YAPRAK)) {
              if (y.closest('.h-agiz')) continue;
              if (y.closest('.h-kulak')) {
                L.push(['kulak', y]);
                ku = 1;
              } else if (y.closest('.h-goz')) L.push(['goz', y]);
              else L.push([ku ? 'kafa2' : 'kafa', y]);
            }
          } else if (c.contains('h-kuyruk')) al(e, 'kuyruk');
          else if (c.contains('h-kol')) al(e, 'kol' + (L.some(q => q[0] === 'kol0') ? 1 : 0));
          else al(e, v.bacak.length > 2 || L.some(q => q[0].startsWith('kafa')) ? 'govde2' : 'govde');
        }
      } else {
        const der = tip.startsWith('d:');
        if (der) tip = tip.slice(2);
        const k = der ? window.GIYIM.kilik(tip, sec.tk || []) : null;
        g.innerHTML = der
          ? dervisSvg(tip, {
              kolsuz: 1,
              tk: sec.tk || [],
              asasiz: sec.asasiz,
              nisan: sec.asasiz ? 0 : [{ g: 0, t: 0, o: 0 }, sec.tk || []],
            })
          : KADRO.ciziv(tip);
        const s = (v.sab = new Sablon(
          g,
          der ? { ten: k.ten, kol: k.kolRenk || k.ten, nefir: 1, asa: sec.asasiz ? 0 : 1 } : {},
        ));
        s.sil();
        v.der = der;
        v.ten = s.ten;
        v.kol = s.kol;
        v.asa = !!s.o.asa;
        v.ay = s.ay;
        const ys = [...g.querySelectorAll('.bas2 *')],
          son = max(...s.y.map(e => ys.indexOf(e)));
        let bcak = 0,
          basg = 0;
        for (const y of g.querySelectorAll(YAPRAK)) {
          if (y === s.a) continue;
          if (s.K.contains(y)) {
            if (s.E?.contains(y)) L.push(['esya', y]);
            else if (s.N?.contains(y)) L.push(['nefir', y]);
            else if (s.NB?.contains(y)) continue;
            else if (s.KE?.firstChild.contains(y)) L.push(['keskul', y]);
            continue;
          }
          const b = y.closest('.bacak,.ayak');
          if (b) {
            bcak = 1;
            L.push([(b.classList.contains('bacak') ? 'bacak' : 'ayak') + (b.classList.contains('a') ? 'a' : 'b'), y]);
            continue;
          }
          if (y.closest('.bas2')) {
            basg = 1;
            const q = s.y.find(e => e.contains(y));
            L.push([
              q ? (q === s.Z ? 'goz' : s.k.includes(q) ? 'kas' : 'yuz') : ys.indexOf(y) > son ? 'basust' : 'bas',
              y,
            ]);
            continue;
          }
          if (y.closest('.kesk')) {
            L.push(['kesk', y]);
            continue;
          }
          if (y.getAttribute('cy') === '606' && !bcak) continue;
          L.push([!bcak ? 'arka' : basg ? 'boyun' : 'govde', y]);
        }
        if (sec.oturan) {
          const o = document.createElementNS(NS, 'g');
          o.innerHTML = BAGDAS(sec.oturan, CORAP());
          g.append(o);
          al(o, 'bagdas');
        }
        if (s.KE) s.KE.style.display = '';
      }
      // kutular
      const kr = kutu.getBoundingClientRect(),
        P = {};
      for (const [ad, y] of L) {
        const r = y.getBoundingClientRect(),
          sw =
            (+y.getAttribute('stroke-width') || +y.closest('[stroke-width]')?.getAttribute('stroke-width') || 0) * 0.6,
          q = (P[ad] ??= { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, h: [] });
        if (r.width || r.height) {
          q.x0 = min(q.x0, r.left - kr.left - 100 - sw);
          q.y0 = min(q.y0, r.top - kr.top - 200 - sw);
          q.x1 = max(q.x1, r.right - kr.left - 100 + sw);
          q.y1 = max(q.y1, r.bottom - kr.top - 200 + sw);
        }
        let h = y.outerHTML;
        for (let a = y.parentNode; a && a !== g; a = a.parentNode) {
          const c = a.cloneNode(false);
          for (const n of ['class', 'id', 'style']) c.removeAttribute(n);
          h = c.outerHTML.replace('></g>', '>' + h + '</g>');
        }
        q.h.push(h);
      }
      g.remove();
      // raf düzeninde yerleştir
      let X = 0,
        Y = 0,
        sat = 0,
        G = 0;
      const EN = 900,
        ic = [];
      for (const ad in P) {
        const q = P[ad];
        q.x = Math.floor(q.x0 - 3);
        q.y = Math.floor(q.y0 - 3);
        q.w = Math.ceil(q.x1 + 3) - q.x;
        q.H = Math.ceil(q.y1 + 3) - q.y;
        if (X + q.w > EN) {
          X = 0;
          Y += sat + 2;
          sat = 0;
        }
        q.sx = X;
        q.sy = Y;
        X += q.w + 2;
        sat = max(sat, q.H);
        G = max(G, X);
        ic.push(
          `<svg x="${q.sx}" y="${q.sy}" width="${q.w}" height="${q.H}" viewBox="${q.x} ${q.y} ${q.w} ${q.H}">${q.h.join('')}</svg>`,
        );
        q.h = 0;
      }
      const B = Y + sat,
        w = Math.ceil(G * R),
        h = Math.ceil(B * R),
        i = new Image();
      i.src =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(
          (window.TEMASVG?.svg || (t => t))(
            `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="0 0 ${w / R} ${h / R}">${ic.join('')}</svg>`,
          ),
        );
      await i.decode();
      const c = (v.c = document.createElement('canvas'));
      c.width = w;
      c.height = h;
      const x = c.getContext('2d');
      x.drawImage(i, 0, 0);
      x.globalCompositeOperation = 'source-atop';
      {
        const d = x.createPattern(dokular(), 'repeat');
        d.setTransform(new DOMMatrix().scale(max(0.75, R) * 1.15));
        x.fillStyle = d;
        x.globalAlpha = window.TEMASVG ? 0.12 : 0.7;
        x.fillRect(0, 0, w, h);
        x.globalAlpha = 1;
      }
      if (sec.boya) {
        x.fillStyle = sec.boya[0];
        x.globalAlpha = sec.boya[1];
        x.fillRect(0, 0, w, h);
      }
      v.R = R;
      v.p = P;
      v.soz.v = v;
      return v;
    })();
    return v.soz;
  }
  // renk, gece boyasıyla karışınca
  const karis = (c, b) => {
    if (!b || c[0] !== '#') return c;
    const n = q => (q.length === 4 ? [...q.slice(1)].map(z => z + z).join('') : q.slice(1)),
      A = n(c),
      B = n(b[0]);
    return (
      '#' +
      [0, 2, 4]
        .map(i =>
          Math.round(parseInt(A.slice(i, i + 2), 16) * (1 - b[1]) + parseInt(B.slice(i, i + 2), 16) * b[1])
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    );
  };

  const EL_ = new Path2D(KUKLA.ELCIZ),
    YUM = new Path2D(KUKLA.YUMRUK),
    KAYIS_ = new Path2D(KAYIS);
  // ——— KİŞİ ——— x,y: ayak yeri. b: boy. yon: 1 sağa, -1 sola bakar

  const TABAN = Object.create(KUKLA.Kukla.prototype);
  TABAN.ciz = function (t) {
    this.t = t;
  };
  function kisi(tip, x, y, b = 0.5, o = {}) {
    const k = Object.create(TABAN);
    Object.assign(k, {
      tip,
      x,
      y,
      b: b * (BOY[tip] || 1),
      yon: o.yon || 1,
      p: Math.random() * 9,
      o: {},
      v: {},
      temel: { bak: 1, ...o.durus },
      poz: {},
      sira: [],
      f: Math.random() * 6,
      adg: 0,
      hz: 0,
      hedef: x,
      hiz: o.hiz || 120,
      bos: 0,
      t: 0,
      a: 1,
      rot: 0,
      dy: 0,
      otur: o.oturan,
      kes_: o.kes,
      kat: o.kat,
      sec: { tk: o.tk, R: o.R, boya: o.boya, asasiz: o.asasiz, oturan: o.oturan },
      hazir: null,
    });
    k.dur = o.oturan ? { on: [186, 338, 1, 0], ar: [116, 338, -1, 0] } : { on: [210, 314, -1, 0], ar: [70, 314, 1, 0] };
    k.d = { ...KUKLA.DUR, on: [...k.dur.on], ar: [...k.dur.ar] };
    k.hd = { kafa: 0, agiz: 0, zip: 0 };
    const giy = v => {
        k.h = v;
        if (v.hv) return;
        k.ay = v.ay;
        k.E = v.p.esya && !o.bosEl ? 1 : null;
        k.sabit = !!k.E && v.sab.sabit;
        k.o = { asa: v.asa, nefir: v.der };
        k.dur = o.oturan
          ? k.E
            ? { on: [v.sab.uzun ? 216 : 196, 300, -1, 0], ar: [116, 338, -1, 0] }
            : k.dur
          : { on: k.E ? [...v.sab.dur.on] : v.der ? [206, 304, -1, 0] : [210, 314, -1, 0], ar: [70, 314, 1, 0] };
        if (o.eller) Object.assign(k.dur, o.eller);
        k.d.on = [...k.dur.on];
        k.d.ar = [...k.dur.ar];
      },
      soz = bas(tip, k.sec);
    if (soz.v) giy(soz.v);
    else soz.then(giy).catch(e => console.warn('oyuncu', tip, e));
    k.oyna([[0, {}]], -3 + Math.random() * 3);
    return k;
  }
  // git: yürüyerek git. d: geçen süre
  TABAN.git = function (x, hiz, y = this.y) {
    this.hedef = x;
    this.hy = y;
    this.y0 = this.y;
    this.x0 = this.x;
    if (hiz) this.hiz = hiz;
    return this;
  };
  TABAN.j = function (a, ge = 0) {
    if (this.h?.hv) {
      this.hay = [a, ge];
      return this;
    }
    return this.oyna(a, ge);
  };
  TABAN.yuru = function (d) {
    const u = this.hedef - this.x;
    if (abs(u) > 0.5) {
      this.hz = min(1, this.hz + d * 3) * (abs(u) < 30 ? max(0.35, abs(u) / 30) : 1);
      const a = min(abs(u), this.hiz * this.hz * d);
      this.x += Math.sign(u) * a;
      if (!this.geri) this.yon = Math.sign(u);
      if (this.hy !== undefined && this.hedef !== this.x0)
        this.y = this.y0 + (this.hy - this.y0) * kis((this.x - this.x0) / (this.hedef - this.x0));
      this.f += d * this.hiz * 0.017 * (0.5 / this.b) * max(0.6, this.hz);
    } else if (this.hz) {
      this.hz = max(0, this.hz - d * 5);
      if (!this.hz) if (this.varis) this.varis();
    }
  };
  TABAN.kare = function (c, t, d) {
    if (!this.elle) this.yuru(d);
    this.adim(this.f, this.hz);
    if (this.h?.hv) return this.hayvan(c, t, d);
    this.ilerle(d);
    this.boya(c);
  };
  const par = (c, v, ad) => {
    const q = v.p[ad];
    if (q) c.drawImage(v.c, q.sx * v.R, q.sy * v.R, q.w * v.R, q.H * v.R, q.x, q.y, q.w, q.H);
  };
  const don = (c, a, x, y) => {
    c.translate(x, y);
    c.rotate((a * PI) / 180);
    c.translate(-x, -y);
  };
  TABAN.boya = function (c) {
    const v = this.h;
    if (!v?.p || this.a <= 0.01) return;
    const m = this.d,
      t = this.t,
      p = this.p,
      h = this.hz,
      f = this.f,
      b = m.bak,
      bo = this.sec.boya,
      ink = karis(INK_, bo),
      alt = this.otur ? 404 : 604;
    c.save();
    c.globalAlpha *= this.a;
    c.translate(this.x, this.y);
    if (!this.golgesiz) {
      c.fillStyle = 'rgba(30,16,24,.28)';
      c.beginPath();
      c.ellipse(0, 2, (this.otur ? 130 : 88) * this.b, (this.otur ? 15 : 11) * this.b, 0, 0, TAU);
      c.fill();
    }
    c.translate(0, this.dy - (h ? abs(cos(f)) * 7 * h * this.b : 0));
    if (this.rot) c.rotate(this.rot);
    c.scale(this.b * this.yon * (this.sx ?? 1), this.b);
    c.translate(-150, -alt);
    if (this.kirp) {
      c.beginPath();
      c.rect(-300, -400, 900, 400 + this.kirp);
      c.clip();
    }
    const ne = sin(t * 1.9 + p),
      g = m.gul,
      gz = g > 0.05 ? abs(sin(t * 11)) : 0;
    don(c, m.eg + 0.35 * sin(t * 0.9 + p) + m.sers * 4 * sin(t * 3.4), 150, alt);
    c.translate(m.tit * 2.4 * sin(t * 47), -(m.zip > 0.05 ? m.zip * 22 * abs(sin(t * 6.5)) : 0) - gz * g * 2.5);
    const s = sin(f),
      co = cos(f),
      bcak = (ad, a, x, z) => {
        if (!v.p[ad]) return;
        c.save();
        c.translate(0, z);
        don(c, a, x, 404);
        par(c, v, ad);
        c.restore();
      };
    par(c, v, 'arka');
    if (this.otur) {
      par(c, v, 'bagdas');
      c.save();
      c.beginPath();
      c.rect(-100, -300, 500, 646);
      c.clip();
      par(c, v, 'govde');
      c.restore();
    } else {
      bcak('ayaka', 0, 130, -max(0, s) * 12 * h);
      bcak('ayakb', 0, 172, -max(0, -s) * 12 * h);
      bcak('bacakb', -s * 13 * h, 172, -max(0, -co) * 5 * h);
      bcak('bacaka', s * 13 * h, 130, -max(0, co) * 5 * h);
      par(c, v, 'govde');
    }
    const w = kis(m.kes);
    if (v.p.kesk && w <= 0.02 && !this.otur && !this.kesksiz) {
      c.save();
      don(c, sin(f - 0.9) * 11 * h + sin(t * 1.5 + p) * 1.6, 200, 332);
      par(c, v, 'kesk');
      c.restore();
    }
    // baş
    const yan = b + (m.hayir > 0.05 ? m.hayir * 0.75 * sin(t * 9) : 0),
      bx = yan * 8,
      by = m.bak2 * 4;
    c.save();
    c.translate(b * 5, m.bdy + ne * 1.2 - m.omz * 0.3 - gz * g * 2);
    don(c, m.bas + b * 2 + 0.9 * sin(t * 0.8 + p) + m.sers * 7 * sin(t * 3.4 + 1), 150, 146);
    par(c, v, 'bas');
    c.save();
    c.translate(bx, by);
    par(c, v, 'yuz');
    c.save();
    c.translate(0, -m.kas * 7);
    par(c, v, 'kas');
    c.restore();
    if (!this.kapali) {
      const kp = (t + p) % 3.9 < 0.14 ? 0.1 : 1,
        sy = max(0.08, kp * (1 - 0.62 * kis(m.kis)));
      c.save();
      c.translate(0, 84 * (1 - sy));
      c.scale(1, sy);
      par(c, v, 'goz');
      c.restore();
    }
    c.restore();
    par(c, v, 'basust');
    const kon = this.soz > t ? abs(sin(t * 13 + p)) * (0.35 + 0.65 * abs(sin(t * 4.3))) * 6 : 0,
      a = max(kon, g * 4.5);
    if (a > 0.6) {
      c.fillStyle = '#4a1a18';
      c.strokeStyle = ink;
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(150 + bx, (this.ay || 121) + m.bak2 * 3, 6 + g * 4, a, 0, 0, TAU);
      c.fill();
      c.stroke();
    }
    c.restore();
    par(c, v, 'boyun');
    // kollar
    const om = 190 - m.omz + ne * 1.1 + m.bdy * 0.4,
      ss = m.salla > 0.05 ? m.salla * sin(t * 9) : 0,
      kol = karis(v.kol || '#d9a47c', bo),
      ten = karis(v.ten || '#d9a47c', bo);
    const kolu = (sx, sy, [hx, hy, y_, ac]) => {
      let dx = hx - sx,
        dy = hy - sy,
        d = hypot(dx, dy) || 1;
      const L = 72,
        M = L * 2 - 1;
      if (d > M) {
        hx = sx + (dx / d) * M;
        hy = sy + (dy / d) * M;
        dx = hx - sx;
        dy = hy - sy;
        d = M;
      }
      const q = sqrt(L * L - (d * d) / 4) * y_ * 1.64,
        mx = sx + dx / 2 - (dy / d) * q,
        my = sy + dy / 2 + (dx / d) * q;
      return {
        H: [hx, hy],
        ciz() {
          c.lineCap = 'round';
          c.lineJoin = 'round';
          c.beginPath();
          c.moveTo(sx, sy);
          c.quadraticCurveTo(mx, my, hx, hy);
          c.strokeStyle = ink;
          c.lineWidth = 26;
          c.stroke();
          c.strokeStyle = kol;
          c.lineWidth = 20;
          c.stroke();
          c.save();
          c.translate(hx, hy);
          c.rotate(atan2(hy - my, hx - mx) + PI / 2);
          const P = ac > 0.5 ? EL_ : YUM;
          c.fillStyle = ten;
          c.fill(P);
          c.strokeStyle = ink;
          c.lineWidth = 2.6;
          c.stroke(P);
          c.restore();
        },
      };
    };
    if (!v.asa) kolu(104, om, m.ar).ciz();
    const ON = kolu(198, om, [m.on[0] + ss * 3, m.on[1] + ss * 4, m.on[2], m.on[3]]),
      H = ON.H;
    if (v.p.nefir && !this.borusuz) {
      const u = kis(m.nef),
        z = kis(m.nef * 5);
      c.save();
      c.translate(198 + (H[0] - 198) * z, 308 + (H[1] - 308) * z);
      c.rotate((96 * (1 - u) * PI) / 180);
      c.translate(-204, -127);
      par(c, v, 'nefir');
      c.restore();
      if (z <= 0.02) {
        c.save();
        c.translate(198, 308);
        c.lineCap = 'round';
        for (const [r, w] of [
          [ink, 11],
          [karis('#8f5530', bo), 5],
        ]) {
          c.strokeStyle = r;
          c.lineWidth = w;
          c.stroke(KAYIS_);
        }
        c.restore();
      }
    }
    if (v.p.keskul && w > 0.02) {
      c.save();
      c.translate(213 + (H[0] + 14 - 213) * w, 368 + (H[1] + 30 - 368) * w);
      don(c, 3 * sin(t * 2) + 4 * m.salla * sin(t * 17), 0, 0);
      par(c, v, 'keskul');
      c.restore();
    }
    // sapı kavrayan ya da kabı alttan tutan elde eşya öne gelir
    if (v.sab?.onde && this.E) ON.ciz();
    if (this.E) {
      c.save();
      c.translate(H[0] - 186, H[1] - 288);
      if (this.otur) {
        // oturanın değneği döşemenin altına uzanmaz
        c.beginPath();
        c.rect(-300, -900, 1000, 1306 - (H[1] - 288));
        c.clip();
      }
      if (ss) don(c, ss * 9, 186, 288);
      par(c, v, 'esya');
      c.restore();
    }
    // sahnenin kendi çizdiği eşya: avucun yerine asılır
    this.asili?.(c, H[0], H[1], t);
    if (!v.sab?.onde || !this.E) ON.ciz();
    c.restore();
  };
  // ——— HAYVAN ——— başı, kuyruğu, kulağı, dizleri oynar
  TABAN.hayvan = function (c, t, d) {
    const v = this.h;
    if (!v.p || this.a <= 0.01) return;
    const o = this.tip,
      a = this.hz,
      f = this.f * 1.15,
      P = o === 'geyik' ? [104, 60] : o === 'ayı' ? [70, 46] : [88, 76],
      K = o === 'geyik' ? [20, 58] : o === 'ayı' ? [20, 120] : [18, 82],
      U = o === 'geyik' ? [114, 6] : [88, 44],
      ne = sin(t * 2.1 + this.p),
      z = this.zip ? 16 * abs(sin(t * 7)) * this.zip : 0;
    c.save();
    c.globalAlpha *= this.a;
    c.translate(this.x, this.y);
    const b = this.b * 1.7;
    c.fillStyle = 'rgba(30,16,24,.28)';
    c.beginPath();
    c.ellipse(0, 1, 64 * b, 8 * b, 0, 0, TAU);
    c.fill();
    c.translate(0, this.dy);
    c.scale(b * this.yon, b);
    c.translate(-72, -160 - z - a * 3 * abs(sin(f)));
    if (o === 'ayı') {
      don(c, sin(f) * 4.5 * a + (this.sal || 0) * 5 * sin(t * 3.6), 70, 160);
    }
    let bi = 0;
    const kaf =
      (this.kafa || 0) +
      1.6 * sin(t * 0.9 + this.p) +
      (sin(t * 0.31 + this.p) > 0.72 ? (o === 'geyik' ? 14 : 9) : 0) * (1 - a);
    const bas = x => {
      c.save();
      c.translate(0, -ne * 1.3);
      don(c, kaf, P[0], P[1]);
      x();
      c.restore();
    };
    for (const ad in v.p) {
      const kr =
        ad === 'kuyruk'
          ? () => don(c, (6 + 14 * (this.kuy ?? 0.5)) * sin(t * (3 + 6 * (this.kuy ?? 0.5))), K[0], K[1])
          : null;
      if (/^(alt|ust)/.test(ad)) {
        const i = +ad[3],
          [x, y, x2, y2] = v.bacak[i],
          q = i % 2 ? 1 : -1,
          F = f + (i > 1 ? 1 : 0);
        c.save();
        don(c, q * 17 * sin(F) * a, x, y);
        if (ad[0] === 'a') don(c, max(0, -q * cos(F)) * 34 * a, x2, y2);
        par(c, v, ad);
        c.restore();
      } else if (ad === 'goz') {
        if ((t + this.p) % 4.1 > 0.13) bas(() => par(c, v, ad));
      } else if (ad === 'kulak')
        bas(() => {
          don(c, (t * 0.37 + this.p) % 1 < 0.05 ? 10 * sin(t * 40) : 0, U[0], U[1]);
          par(c, v, ad);
        });
      else if (ad.startsWith('kafa')) bas(() => par(c, v, ad));
      else if (ad.startsWith('kol')) {
        c.save();
        don(c, (ad === 'kol1' ? -1 : 1) * (this.kol || 0) * (108 + 10 * sin(t * 5)), ad === 'kol1' ? 110 : 30, 66);
        par(c, v, ad);
        c.restore();
      } else {
        c.save();
        if (kr) kr();
        else {
          c.translate(70, 160);
          c.scale(1 + 0.006 * ne, 1 + 0.014 * ne);
          c.translate(-70, -160);
        }
        par(c, v, ad);
        c.restore();
      }
    }
    c.restore();
  };
  // ilk açılışta film kendiliğinden başlar; kişilerin çizimleri (avlu.js) sayfanın sonunda yüklenir, onu bekle
  const dosyalar =
    document.readyState === 'loading'
      ? new Promise(ok => document.addEventListener('DOMContentLoaded', ok, { once: true }))
      : 0;
  return {
    kur,
    kisi,
    bas,
    hazirla: async L => {
      await dosyalar;
      return Promise.all(L.map(([t, s]) => bas(t, s)));
    },
    stok: () => [...bas_.entries()].map(([a, v]) => [a, v.c?.width, v.c?.height]),
  };
})();
