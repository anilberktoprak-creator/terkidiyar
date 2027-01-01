// BAGLANTI: kaydı açma, öteki dosyalara verilen işler (window.OYUN)
const kurDurum = d => {
  const b = JSON.parse(JSON.stringify(BOS)),
    v = { ...b, ...d };
  v.rut = { ...b.rut, ...(d.rut && typeof d.rut === 'object' ? d.rut : {}) };
  v.mz = { ...b.mz, ...(d.mz && typeof d.mz === 'object' ? d.mz : {}) };
  const gv = d.gv && typeof d.gv === 'object' ? d.gv : {};
  v.gv = {
    ...b.gv,
    ...gv,
    al: gv.al && typeof gv.al === 'object' && !Array.isArray(gv.al) ? { ...gv.al } : {},
    bit: Array.isArray(gv.bit) ? [...gv.bit] : [],
  };
  v.yama =
    d.yama && typeof d.yama === 'object' && !Array.isArray(d.yama)
      ? Object.fromEntries(Object.entries(d.yama).filter(([k, y]) => ESYALAR[k] && MIRAS?.YAMALAR?.[y]))
      : {};
  v.cile = Array.isArray(d.cile) ? d.cile.filter(c => !!MIRAS?.CILE_MAP?.[c]) : [];
  v.tk = Array.isArray(d.tk) ? d.tk.filter(n => typeof n === 'string' && !!ESYALAR[n]) : [];
  v.dost = Array.isArray(d.dost) ? d.dost.filter(q => q && typeof q === 'object' && DOST_[q.id]) : [];
  v.emanet =
    d.emanet && typeof d.emanet === 'object' && !Array.isArray(d.emanet) && ESYALAR[d.emanet.esya] ? d.emanet : null;
  return v;
};
const uygunMu_ = s =>
  !!s &&
  typeof s === 'object' &&
  !Array.isArray(s) &&
  TIP[s.tip] !== undefined &&
  !!BOLGE[s.bol || 'tokat'] &&
  typeof s.ad === 'string' &&
  s.f !== 'yeni' &&
  ['h', 'k', 's', 'r', 'y', 'kon', 'd'].every(a => Number.isFinite(s[a])) &&
  Number.isInteger(s.kon) &&
  s.kon >= 0 &&
  s.kon < 24 &&
  Number.isInteger(s.d) &&
  s.d >= 1 &&
  s.d <= 3 &&
  (!s.kart || !!HEPSI[s.kart]) &&
  (s.f !== 'kart' || !!HEPSI[s.kart]) &&
  (s.f !== 'son' || !!SONLAR[s.son]) &&
  (s.f !== 'sonuc' || (!!s.sonuc && typeof s.sonuc === 'object')) &&
  (s.f !== 'bedel' || (!!s.sonuc?.b && !!s.bekle)) &&
  (s.f !== 'semah' || (!!s.sem && typeof s.sem === 'object')) &&
  (s.f !== 'kap' || Array.isArray(s.ruya?.kap)) &&
  Object.entries(BOS).every(([a, v]) => {
    if (s[a] === undefined) return true;
    if (v === null) return true;
    if (typeof v === 'object')
      return s[a] !== null && typeof s[a] === 'object' && Array.isArray(s[a]) === Array.isArray(v);
    return true;
  });
const basla = d => {
  try {
    const v = d && d.f ? d : JSON.parse(localStorage.getItem(K) || 'null');
    if (uygunMu_(v)) {
      S = kurDurum(v);
      if (!v.ac && S.f !== 'yeni') S.hep = 1;
      if (!v.tk) takDuz();
      if (v.yt === undefined && S.f !== 'yeni') feyz(Math.min(220, (S.adim || 0) * 4));
    }
  } catch (e) {}
  const ilk = () => {
    ciz();
    acilis = 0;
  };
  if ((S.f === 'son' || (S.ruya && HEPSI[S.kart]?.rs?.includes('aslan'))) && document.readyState === 'loading')
    addEventListener('DOMContentLoaded', ilk);
  else ilk();
}; // İstanbul sonlarının yazısı final.js ile gelir, son kartı onu bekler. Düşteki aslanın binicisi de avlu.js'i bekler
HATIRA.bagla({
  uygula,
  etkiYaz,
  get S() {
    return S;
  },
});
FASIL.bagla({
  get S() {
    return S;
  },
  kartlar: () => Object.values(HEPSI),
  azGor,
  gordum,
  dusYol,
  guc,
  sahne: () => (KARELER[S.kon][2] === 'kadi' ? 'kadi' : DIYAR().sahne[S.kon] || KARELER[S.kon][1]),
});
let kaldi = ''; // Muharrem Dede'nin hatırlatması: ilk seçimde kalkar
$('olay').addEventListener(
  'click',
  ev => {
    if (kaldi && ev.target.closest('button,.kaldik')) {
      kaldi = '';
      $('olay').querySelector('.kaldik')?.remove();
    }
  },
  true,
);
window.OYUN = {
  hatirlat() {
    kaldi = asil ? '' : FASIL.kaldik(S);
    if (kaldi) ciz();
  },
  agacDuruyor: () => !agOynuyor,
  zorSec,
  zorAd: () => zrl()[0],
  zorNe,
  kapiKoy,
  egit: {
    basla: d => {
      asil ??= S;
      S = { ...JSON.parse(JSON.stringify(BOS)), ...d, tk: [] };
      eski = null;
      tur++;
      ciz();
    },
    bitir: () => {
      if (!asil) return;
      S = asil;
      asil = null;
      egIzin = '';
      egZar = [];
      egKart = '';
      eski = null;
      yuruyor = 0;
      tur++;
      ciz();
    },
    zar: L => (egZar = [...L]),
    kart: id => (egKart = id),
    izin: x => (egIzin = x),
    // ilk bekleyen yan işin durağı
    gorevYeri: () => verenHam()[0]?.yer,
    yama: o => {
      Object.assign(S, o);
      ciz();
    },
    mesgul: () => !!yuruyor,
    var: () => !!asil,
  },
  durum: () => S,
  bilgi: id => HEPSI[id],
  yeni: sifir,
  uygunMu: uygunMu_,
  kaydet: () => kayit(),
  yer: k => {
    const B = BOLGE[k.bol] || BOLGE.tokat;
    return `${B.kareler[k.kon]?.[0].replace('- ', '') || ''}, ${B.ad}`;
  },
  yukle: d => {
    S = kurDurum(d);
    if (!d.ac) S.hep = 1;
    if (!d.tk) takDuz();
    if (d.yt === undefined && S.f !== 'yeni') feyz(Math.min(220, (S.adim || 0) * 4));
    delete S.zaman;
    eski = null;
    ciz();
  },
};
const AN = {
  ad: id => DOST_[id].kisa,
  don: () => `Gâh ${DON_SOZ[S.tip]}. ${S.don + 1}. don.`,
  rut: v => ({
    ad: RUTBE[v].b[S.rut[v] - 1][0],
    soz: `${RUTBE[v].ad} yolunda ${ROMA[S.rut[v]]}. makam. Pir nişanı taktı, bölük el bağladı.`,
  }),
  eski: () => ({ eski: TIP[S.glg?.tip] ? S.glg.tip : 'meczup', ad: S.glg?.ad || '', son: S.glg?.son || S.onk?.son }),
};
const ses = a => window.SES?.efekt(a);
const HEYBE = HEYBE_KUR({
  get S() {
    return S;
  },
  tak,
  yerDolu,
  esyaCiz,
  nisanCiz,
  giyilir,
  ses,
  tazele() {
    ciz();
    defterAc('esya');
  },
});
const hot = window.claude?.hot;
hot?.snapshot?.(() => asil || S);
if (hot?.ready) hot.ready(basla);
else basla(hot?.data);
