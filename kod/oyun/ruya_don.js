// RUYA DON: düş kapıları, başka donda doğmak
// RÜYA: 9. makamda açılır, başka donda da açık kalır; yalnız yeni oyunda kapanır. Her devirde bir kez, üç durak, sonra uyanış
const DUSMK = 9,
  uykuVar = () => S.mk >= DUSMK && S.h >= 3 && S.ruyad !== S.d;
function kapilar() {
  const g = (S.dusg ??= []),
    R_ = KARTLAR.ruya.filter(k => (!k.bol || k.bol === S.bol) && (!k.ayna || k.ayna(S))),
    L = R_.filter(k => !g.includes(k.id) && (k.id !== 'd_torba' || S.e.includes('Fitne torbası'))),
    t = L.filter(k => k.id === 'd_torba'),
    ay = L.filter(k => k.ayna),
    o = L.filter(k => k.id !== 'd_torba' && !k.ayna).sort(
      (a, b) => (b.bol ? 1 : 0) - (a.bol ? 1 : 0) || Math.random() - 0.5,
    );
  const c = [...t, ...ay, ...o].slice(0, 3);
  if (c.length < 3) {
    const son = g.slice(-6),
      E = R_.filter(k => g.includes(k.id) && k.id !== 'd_torba' && !son.includes(k.id)).sort(() => Math.random() - 0.5);
    while (c.length < 3 && E.length) c.push(E.pop());
  }
  if (S.ruya.n === 2 + tak('Müttekâ') && S.h >= 7 && !g.includes('d_col')) c[c.length - 1] = KARTLAR.ruya2[0];
  {
    const v = KARTLAR.vahdet,
      i = v.findIndex(k => !g.includes(k.id));
    if (i >= 0 && c.length) c[c.length > 1 ? 1 : 0] = v[i];
  }
  if (!c.length) c.push(KARTLAR.ruya2[0]);
  {
    const o = ozDusSec();
    if (o) c.push(o);
  }
  return [...new Set(c)].map(k => k.id);
}
function uyu() {
  S.ruyad = S.d;
  S.gv.dus++;
  S.ruya = { n: 0, kap: [] };
  S.ruya.kap = kapilar();
  S.f = 'kap';
  S.not = '';
  kayit();
  gecis(() => {
    ciz(1);
    ses('dus');
  });
}
function kapiSec(id) {
  if (yuruyor || !S.ruya) return;
  S.kart = id;
  S.dusg.push(id);
  gordum(id);
  S.f = 'kart';
  kayit();
  gecis(() => {
    ciz(1);
    ses('pir');
  });
}
// Düşte görülen yol: uyanınca ilk zarda bir zar fazla
function dusYol() {
  S.dyol = 1;
  return 'Düşünde bir yol gördün: ilk yürüyüşte bir zar fazla atarsın.';
}
function dusDevam() {
  const r = S.ruya;
  if (r.mnk) return FASIL.dusSira();
  if (r.tek) {
    S.ruya = null;
    S.f = 'zar';
    S.not = 'Gözünü açtın. Kimse daldığını görmemiş. ' + dusYol();
    gorevVar(S.kon);
    return;
  }
  if (uyanisMi(S.kart)) {
    S.ruya = null;
    S.f = 'zar';
    S.not = 'Uyandın. Düşte aldığın, elinde kaldı. ' + dusYol();
    gorevVar(S.kon);
    return;
  }
  r.n++;
  if (r.n < 3 + tak('Müttekâ')) {
    r.kap = kapilar();
    S.f = 'kap';
  } else {
    S.kart = diyarKarti('d_uyan');
    gordum(S.kart);
    S.f = 'kart';
  }
}
// BAŞKA DONDA DOĞMAK: yapıların ve ortak yerlerin senden sonra da ayakta kalır
function donDeg(tip) {
  const e = S;
  S = JSON.parse(JSON.stringify(BOS));
  S.ad = e.ad;
  S.tip = tip;
  S.don = (e.don || 0) + 1;
  S.hep = e.hep;
  S.zrl = e.zrl;
  S.zrmin = e.zrmin;
  S.cile = [...(e.cile || [])];
  S.kok2 = e.kok2 || 0;
  if (S.zrl === 2 || MIRAS.cileVar(S, 'tekdon')) S.post = 0;
  if (MIRAS.cileVar(S, 'kitlik')) S.r = Math.max(1, S.r - 2);
  S.ac = { ...e.ac };
  S.acq = [...(e.acq || [])];
  for (const k of SINIFKAPI[tip] || []) S.ac[k] = 1;
  S.sm = e.mk;
  S.onk = { ad: e.ad, tip: e.tip, son: e.son };
  S.glg = golgeKur(e);
  try {
    localStorage.removeItem(ONCEKI);
  } catch (h) {}
  S.dusg = e.dusg || [];
  S.bol = e.bol;
  S.bolge = e.bolge;
  S.gez = e.gez;
  S.yil = e.yil;
  {
    const o = e.yt.filter(i => OZAGAC.hepsi.includes(i));
    S.yt = e.yt.filter(i => !o.includes(i));
    S.fx = e.fx;
    S.mk = e.mk;
    S.hm = e.hm + o.reduce((t, i) => t + dalBedel(i), 0);
  }
  for (const id in AGAC) {
    const k = AGAC[id][7]?.[0];
    if (e.gk[k]) S.gk[k] = 1;
  }
  S.kisg = e.kisg;
  if (e.mek) S.mek = e.mek; // padişah bir kez yazar
  S.gv.bit = (e.gv?.bit || []).filter(i => GOREV[i]?.ana);
  if (e.e.includes('Yol icazeti')) (S.e.push('Yol icazeti'), takDuz());
  S.gor = {};
  S.sofra = { ...e.sofra };
  S.yapi = { ...e.yapi };
  for (const i in e.mulk) if (e.mulk[i] === 'ortak') S.mulk[i] = 'ortak';
  S.f = 'zar';
  S.nf = 3;
  S.gun = [`Gâh ${DON_SOZ[tip]}. ${S.don + 1}. don.`];
  S.not =
    'Başka bir donda uyandın. Geçen ömründe kurdukların hâlâ ayakta, ama seni kimse tanımıyor. Yol her donda biraz daha sarp.';
  if (acildi('mulk')) mezat(3);
  uygula(TIP[tip][3]);
  eski = null;
  gecis(() => {
    ciz(1);
    ses('pir');
  });
}
const donlar = () => {
  const h = [...(S.ad + S.kon + S.adim)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return Object.keys(TIP)
    .filter(t => t !== S.tip)
    .map((t, i) => [(h >>> i) % 17, t])
    .sort((a, b) => a[0] - b[0])
    .slice(0, 3)
    .map(q => q[1]);
};
