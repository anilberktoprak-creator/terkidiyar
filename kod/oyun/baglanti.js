// BAGLANTI: kaydı açma, öteki dosyalara verilen işler (window.OYUN)
const basla = d => {
  try {
    const v = d && d.f ? d : JSON.parse(localStorage.getItem(K) || 'null');
    if (v && v.f) {
      S = { ...S, ...v };
      if (!v.ac && v.f !== 'yeni') S.hep = 1;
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
  uygunMu: s =>
    !!s &&
    typeof s === 'object' &&
    !Array.isArray(s) &&
    TIP[s.tip] !== undefined &&
    !!BOLGE[s.bol || 'tokat'] &&
    typeof s.ad === 'string' &&
    s.f !== 'yeni' &&
    ['h', 'k', 's', 'r', 'y', 'kon', 'd'].every(a => Number.isFinite(s[a])) &&
    s.kon >= 0 &&
    s.kon < 24 &&
    (!s.kart || !!HEPSI[s.kart]) &&
    Object.entries(BOS).every(
      ([a, v]) =>
        s[a] === undefined ||
        s[a] === null ||
        v === null ||
        typeof v !== 'object' ||
        Array.isArray(s[a]) === Array.isArray(v),
    ),
  kaydet: () => kayit(),
  yer: k => {
    const B = BOLGE[k.bol] || BOLGE.tokat;
    return `${B.kareler[k.kon]?.[0].replace('- ', '') || ''}, ${B.ad}`;
  },
  yukle: d => {
    S = { ...JSON.parse(JSON.stringify(BOS)), ...d };
    if (!d.ac) S.hep = 1;
    if (!d.tk) takDuz();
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
