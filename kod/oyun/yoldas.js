// YOLDAS: yoldaşlar, meclis, huy, rütbe devri
// YOLDAŞLAR
const dostum = id => S.dost.find(d => d.id === id);
let prova = 0,
  pvB = null;
function dostAyril(id, ne) {
  const i = S.dost.findIndex(d => d.id === id);
  if (i < 0) return [];
  S.dost.splice(i, 1);
  S.y = Math.max(S.dost.length, S.y - 1);
  const ad = DOST_[id].kisa,
    c = [[ad + (ne === 'helal' ? ' helalleşip ayrıldı' : ne === 'feda' ? ' geride kaldı' : ' gitti'), 1]];
  if (
    (ne === 'git' && (id === 'saban' || S.s >= 4)) ||
    (!prova && ne === 'helal' && Math.random() < (id === 'saban' ? 0.6 : S.s >= 6 ? 0.35 : 0))
  ) {
    c[0][0] = ad + ' seni ele verdi';
    S.s = Math.min(10, S.s + 3);
    c.push(['Şüphe +3', 1]);
  }
  return c;
}
const acikMi = c =>
  (!c.kos || c.kos(S)) &&
  (!c.tip || c.tip === S.tip) &&
  (!c.yol || rut(...c.yol)) &&
  (!c.dost || (dostum(c.dost)?.b || 0) >= 4);
const uslu = e => (e.s < 0 && (e.h < 0 || e.k < 0)) || (e.r > 0 && e.h < 0);
const kazanc = c => (Array.isArray(c[1]) ? c[2] : c[1]);
function deger(id, c) {
  const d = DOST_[id],
    e = kazanc(c),
    z = Array.isArray(c[1]);
  let v = 0,
    ne = '',
    en = 0;
  for (const a in d.sev)
    if (e[a]) {
      const q = d.sev[a] * (a === 'p' ? 1 : e[a]);
      v += q;
      if (q > en && d.soz[a]) {
        en = q;
        ne = a;
      }
    }
  if (z) {
    v *= 0.85;
    if (d.huy === c[1][0]) {
      v += 1.5;
      if (en < 1.6) ne = 'huy';
    }
  }
  if (uslu(e)) {
    v += d.uslu;
    if (d.uslu > 0 && en < 3) ne = 'uslu';
  }
  if (e.m) v += id === 'gulbahar' || id === 'durmus' ? 2 : id === 'saban' ? -1 : 0;
  return [v, ne];
}
// Her yoldaşın gönlünden geçen seçim. En hevesli iki kişi konuşur
function meclis(k) {
  if (!k.c.length || k.ozl || k.dost || k.esik || k.dus) return [];
  return S.dost
    .map(d => {
      const v = k.c.map(c => (acikMi(c) ? deger(d.id, c) : null)),
        ilk = Math.max(
          0,
          v.findIndex(q => q),
        ), // ilk seçim kapalı olabilir
        en = v.reduce((m, q, i) => (q && q[0] > v[m][0] ? i : m), ilk),
        kotu = v.reduce((m, q, i) => (q && q[0] < v[m][0] ? i : m), ilk),
        fark = v[en][0] - v[kotu][0];
      return {
        id: d.id,
        en,
        kotu,
        v: v.map(q => (q ? q[0] : 0)),
        fark,
        ne: v[en][1],
        kac: v[kotu][0] <= -1.5 && DOST_[d.id].soz.uslu && uslu(kazanc(k.c[kotu])),
      };
    })
    .filter(m => m.fark >= 1.6)
    .sort((a, b) => b.fark - a.fark);
}
const yuzCiz = (id, ek = '') => yuzYeni((DOST_[id] || HATIR[id]).yuz, ek);
function meclisCiz(m) {
  if (!m.length) return '';
  const h = [...(S.kart + S.kon + S.d)].reduce((a, c) => a + c.charCodeAt(0), 0),
    ki = m.slice(0, HATIR[HEPSI[S.kart].kim] ? 1 : 2);
  return `<div class="meclis">${ki
    .map((q, i) => {
      const d = DOST_[q.id],
        tutar = i && ki[0].en !== q.en,
        s =
          tutar && h % 2
            ? d.atis[h % d.atis.length].replace('{o}', DOST_[ki[0].id].kisa)
            : q.kac && h % 3
              ? rast2(d.soz.uslu, h)
              : rast2(d.soz[q.ne] || Object.values(d.soz)[0], h + i);
      return `<p>${yuzCiz(q.id)}<span><b>${d.kisa}</b> ${s}</span></p>`;
    })
    .join('')}</div>`;
}
const rast2 = (a, h) => a[h % a.length];
// HUY: +2 ters, −1 uygun, 0 fark etmez
function uyum(c) {
  const e = kazanc(c),
    h = Array.isArray(c[1]) ? c[1][0] : '';
  if (uslu(e)) return 2;
  if (S.tip === 'meczup') return h === 'cezbe' || e.k >= 2 ? -1 : 0;
  if (S.tip === 'gazi') return h === 'cesaret' || e.g > 0 ? -1 : e.s < 0 && !h ? 2 : 0;
  if (S.tip === 'sair') return h === 'dil' ? -1 : (e.s <= -2 && !h) || (e.g >= 3 && !h) ? 2 : 0;
  if (S.tip === 'nefirci') return (e.k >= 1 && !(e.s < 0)) || e.is ? -1 : e.s <= -1 && !h ? 2 : 0;
  if (S.tip === 'baci') return e.o > 0 || e.y > 0 ? -1 : (e.g >= 2 && !h) || e.o < 0 ? 2 : 0;
  if (S.tip === 'ayici') return h === 'cezbe' || e.p ? -1 : e.t >= 2 && !h ? 2 : 0;
  return h === 'dil' ? -1 : h === 'cesaret' || (e.g >= 2 && !h) ? 2 : 0;
}
const kabzNe = c => {
  if (!acildi('dar')) return 0;
  const u = uyum(c);
  const w = u > 0 && rut('t', 3) ? 3 : u;
  return w > 0 && tak('Ayı postu') ? w - 1 : w;
};
// Devir dönerken rütbelerin getirdiği ve götürdüğü
function devirRutbe() {
  const L = [],
    e = {};
  {
    const n = S.rut.g + S.rut.t + S.rut.o,
      q = Math.min(2, Math.ceil(n / 3)) + (S.k >= 8 && !Y('sathB') ? 1 : 0) + 1;
    if (q) L.push(...uygula({ s: q }).map(x => ['Adın yayıldı, ' + x[0], x[1]]));
    if (S.k > 0) L.push(...uygula({ k: -3 }).map(x => ['Halk unutur, ' + x[0], 0]));
    if (S.y > 6) L.push(...uygula({ y: 6 - S.y }).map(x => ['Kalabalık dağıldı, ' + x[0], x[1]]));
  }
  if (rut('t', 1)) {
    e.A = 2;
    e.k = -2;
  }
  if (rut('g', 4)) e.s = 1;
  L.push(...uygula(e).map(x => ['Rütbenden: ' + x[0], x[1]]));
  {
    const q = {};
    if (tak('Elifî taç')) q.h = 1;
    if (tak('Diş kolyesi')) q.k = 1;
    if (tak('Yol icazeti')) {
      q.s = -1;
      q.n = 1;
    }
    if (el('sirac')) q.h = (q.h || 0) + 1;
    if (el('barak')) q.r = (q.r || 0) + 2;
    if (kural('maras') && S.d === 3) q.s = (q.s || 0) + 1;
    if (el('mev')) {
      q.r = (q.r || 0) + 1;
      q.h = (q.h || 0) + 1;
    }
    if (el('nus')) q.s = (q.s || 0) - 1;
    if (el('erm')) {
      q.D = (q.D || 0) + 1;
      q.A = (q.A || 0) + 1;
    }
    if (kural('antakya')) q.r = (q.r || 0) - 1;
    if (yarali('kov')) q.h = (q.h || 0) + 2;
    if (kural('elmali')) q.K = 2;
    if (Y('sefer3')) {
      q.r = (q.r || 0) + 2;
      q.h = (q.h || 0) + 1;
    }
    if (Y('sema2')) q.n = (q.n || 0) + 1;
    if (Y('seferA')) q.n = (q.n || 0) + 2;
    if (Y('sema4')) q.C = (q.C || 0) + 1;
    if (OZ('hurufi', 'b')) q.n = (q.n || 0) + 1;
    if (OZ('hurufi', 4)) {
      q.tf = -2;
      q.s = (q.s || 0) - 1;
    }
    if (OZ('nefirci', 4)) {
      q.y = 1;
      q.is = 1;
    }
    if (Y('sofra5')) {
      const n = Object.keys(S.yapi).length;
      q.r = (q.r || 0) + Math.min(4, n);
      if (n > 2) q.s = (q.s || 0) - 1;
    }
    for (const n of S.tk) for (const a in ESYALAR[n]?.[5] || {}) q[a] = (q[a] || 0) + ESYALAR[n][5][a];
    L.push(...uygula(q).map(x => ['Bu diyardan, üstündekilerden ve ağacından: ' + x[0], x[1]]));
  }
  if (rut('o', 3)) {
    const b = SATILIR.filter(i => S.mulk[i] === 'bey');
    if (b.length) {
      const i = rast(b);
      S.mulk[i] = 'ortak';
      L.push(['Birlik ' + adi(i) + ' köyünü beyden aldı', 0]);
    }
  }
  if (rut('o', 4) && S.r > 5) {
    const f = S.r - 5;
    S.r = 5;
    L.push([`Fazla ${f} Rızık sofraya gitti`, 0], ...uygula({ y: 1 }));
  }
  return L;
}
