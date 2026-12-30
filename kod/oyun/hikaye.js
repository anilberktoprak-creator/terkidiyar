// HIKAYE: dervişin kendi hikâyesi, eski dervişin gölgesi, öz düşler
// KENDİ HİKÂYEN: her dervişin iki hikâyesi var, üçer bölüm. Hiç görmediğin öne geçer. S.hik: {n: hangi hikâye, b: sıradaki bölüm, s: verdiğin cevaplar, ad: son bölümün yürüyüşü}
const azGor = L => {
    const p = k => (GOR[k.id] || 0) + Math.random() * 0.5;
    return [...L].map(k => [p(k), k]).sort((a, b) => a[0] - b[0])[0]?.[1];
  },
  hikAra = (n, en) => n >= en || Math.random() < 0.4;
// ESKİ DERVİŞİN GÖLGESİ: başka donda doğunca halk önceki ömrünün işlerini sana sorar.
// S.glg: {ad, tip, yol: en çok yürüdüğü yol, yer: {diyar: {konak: yapı ya da 'ortak'}}, men: [kitabından cümleler], d: devir, n, a: son yürüyüş}
function golgeKur(e) {
  const yer = {},
    at = (b, q) => {
      for (const i in q?.mulk) if (q.mulk[i] === 'ortak') (yer[b] ??= {})[i] = 'ortak';
      for (const i in q?.yapi) (yer[b] ??= {})[i] = q.yapi[i];
    };
  for (const b in e.bolge) at(b, e.bolge[b]);
  at(e.bol, e);
  const men = (e.men || [])
    .filter(q => !/^(yp|gl_|ny|ret)/.test(q.k))
    .map(q => window.MENAKIB?.cumle(q, 'bir derviş'))
    .filter(t => t && t.length < 130 && !t.includes('{'));
  return {
    ad: e.ad,
    tip: e.tip,
    son: e.son,
    yol: ['g', 't', 'o'].sort((a, b) => e[b] - e[a])[0],
    yer,
    men: men.sort(() => Math.random() - 0.5).slice(0, 4),
    n: 0,
    a: 0,
  };
}
function golgeSec() {
  if (!S.don) return 0;
  // Bu özellikten önce doğmuş donlar: kimin gölgesi olduğu bilinmez, izi yine durur
  const G = (S.glg ??= { tip: S.onk?.tip || '', yol: '', yer: {}, men: [], n: 0, a: 0 }),
    dv = devirK() + S.bol;
  if (S.adim < 4 || (G.a && S.adim - G.a < 6)) return 0;
  if (G.d === dv && G.n > 1) return 0;
  const y = G.yer[S.bol]?.[S.kon],
    duruyor = y && (y === 'ortak' ? S.mulk[S.kon] === 'ortak' : S.yapi[S.kon] === y),
    L = KARTLAR.golge.filter(k => !S.gk[k.id]),
    yerli = duruyor ? L.filter(k => (y === 'ortak' ? k.ort : k.yp === y)) : [];
  // Yolu zindanda ya da açlıkta biten ömrün kendi kırık olayları var, öteki izlerden önce çıkar
  const bitis = G.son || S.onk?.son,
    kirik = yerli.length ? [] : L.filter(k => k.son?.includes(bitis));
  if (Math.random() > (yerli.length ? 0.6 : kirik.length ? 0.3 : 0.16)) return 0;
  const A = yerli.length
    ? yerli
    : kirik.length && Math.random() < 0.7
      ? kirik
      : L.filter(k => !k.son && !k.yp && !k.ort && (!k.yolu || k.yolu === G.yol) && (!k.menk || G.men.length));
  if (!A.length) return 0;
  G.n = G.d === dv ? G.n + 1 : 1;
  G.d = dv;
  G.a = S.adim;
  S.kart = rast(A).id;
  return 1;
}
const buyuk1 = t => t.charAt(0).toLocaleUpperCase('tr') + t.slice(1);
function ozSec() {
  const a = S.adim;
  S.hikb ??= [];
  if (S.onk && a >= 3 && (a >= 8 || Math.random() < 0.5)) {
    const k = KARTLAR.onceki.find(k => k.id === 'on_' + S.onk.tip);
    if (k && !S.gk[k.id]) {
      S.kart = k.id;
      return 1;
    }
  }
  if (golgeSec()) return 1;
  if (S.hik) {
    if (a - S.hik.ad < 3 || !hikAra(a - S.hik.ad, 6)) return 0;
  } else {
    const son = S.hikad || 0;
    if (S.hikb.length > 1 || (S.hikb.length ? a - son < 12 : a < 4) || !hikAra(S.hikb.length ? a - son - 8 : a, 7))
      return 0;
    const k = azGor(KARTLAR.ozhik.filter(k => k.tip === S.tip && !k.hik[2] && !S.hikb.includes(k.hik[1])));
    if (!k) return 0;
    S.hik = { n: k.hik[1], b: 0, s: [], ad: a };
  }
  S.kart = `hk_${S.tip}${S.hik.n + 1}${S.hik.b + 1}`;
  return 1;
}
// Bölüm bitince: Himmet, biraz Feyz, ve sonraki konakta kendi düşün
function hikYurut(k, i, L) {
  if (!k.hik || !S.hik || prova) return;
  const h = S.hik;
  h.s.push(i);
  h.b++;
  h.ad = S.adim;
  acKapi('agac');
  S.hm++;
  L.push([h.b > 2 ? 'Hikâyen tamam: bir Himmet' : 'Kendi yolundan bir Himmet', 0]);
  if (h.b > 2) {
    S.hikb = [...S.hikb, h.n];
    S.hikad = S.adim;
    S.hik = null;
    S.gun.unshift('Hikâyen tamamlandı: ' + k.b);
  } else S.dusb = S.adim;
}
// Kendi düşlerin: hikâyenin ilk iki bölümünden sonra kendiliğinden gelir, Heyhat Sahrası’nda da fazladan bir kapıdır
const ozDusSec = () => azGor(KARTLAR.ozruya.filter(k => k.tip === S.tip && !(S.dusg ??= []).includes(k.id)));
function ozDus() {
  if (asil || S.f !== 'zar' || !S.dusb || S.adim <= S.dusb || !S.kon) return;
  S.dusb = 0;
  const k = ozDusSec();
  if (!k) return;
  S.ruya = { n: 0, kap: [], tek: 1 };
  S.kart = k.id;
  S.dusg.push(k.id);
  gordum(k.id);
  S.f = 'kart';
  S.not = 'Konakta gözün daldı. Bu düş kimsenin değil, senin.';
}
const ozMetin = t =>
    t
      .replace(/\{ben\}/g, () => esc(S.ad || 'Üryan'))
      .replace(/\{ad\}/g, () => esc(S.onk?.ad || 'Bir derviş'))
      .replace(/\{son\}/g, () => ONCEKI_SON[S.onk?.son] || ONCEKI_SON._)
      .replace(/\{(eski|Eski|Eskinin)\}/g, (m, a) => {
        const [t, in_] = IZLER.kim(S.glg?.tip);
        return a === 'eski' ? t : buyuk1(a === 'Eski' ? t : in_);
      })
      .replace('{mektup}', () => SARAY.soz(S.tip))
      .replace('{adlar}', () => SARAY.adlar(S))
      .replace(/\{menkibe\}/g, () => esc(S.glg?.men?.[0] || '')),
  ozGiris = k => (k.on && S.hik?.s.length ? (k.on[S.hik.s.at(-1)] || '') + ' ' : '');
const ozEtiket = k => {
  const t = k.hik
    ? `Kendi hikâyen, ${k.hik[2] + 1}/3`
    : k.oz
      ? 'Kendi düşün'
      : k.glg
        ? 'Eski dervişin gölgesi'
        : KARTLAR.onceki.includes(k)
          ? 'Önceki yolculuğundan bir iz'
          : FASIL.etiket(k)
            ? FASIL.etiket(k)
            : k.sr
              ? SARAY.etiket(S)
              : k.kay || k.ozl
                ? esc(HATIRA.etiket(k))
                : KARTLAR.sinif.includes(k)
                  ? `Yalnız ${TIP[k.tip][0]} yaşar`
                  : '';
  return t ? `<p class="ozet">${t}</p>` : '';
};
// Kendi ağacının konağa varınca işleyen güçleri
function ozVaris() {
  const y = KARELER[S.kon][1],
    T = [],
    ver = (a, n, e, t) => {
      if (!kez(a, n)) return;
      const c = uygula(e);
      if (c.length) {
        kezSay(a);
        T.push(`${t}: ${c.map(x => x[0]).join(', ')}.`);
      }
    };
  if (OZ('meczup', 1) && ['dag', 'su'].includes(y)) ver('tas', 3, { h: 1 }, 'Taşla konuştun');
  if (OZ('sair', 3) && ['pazar', 'kasaba'].includes(y)) ver('han', 2, { r: 1 }, 'Bir beyit, bir çorba');
  if (OZ('baci', 4) && y === 'koy') ver('sakla', 3, { s: -1 }, 'Kapı arkandan kapandı');
  if (OZ('ayici', 2) && y === 'dag') ver('bal', 3, { r: 1 }, 'Bal buldunuz');
  return T;
}
