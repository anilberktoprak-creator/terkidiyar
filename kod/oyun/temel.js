// TEMEL: tablolar, durum (S), açılan kapılar, hava, zar, kayıt
// Sabit tablolar oyun_veri.js dosyasında
const {
  AD,
  TIP,
  RENK,
  BOS,
  ACILIS,
  HAVAL,
  HAVASANS,
  TASCIZ,
  YOL_GONUL,
  SOZ,
  OZIS,
  NOKTA,
  MEVB,
  OLCU,
  SAAT,
  DOST,
  CERAG,
  TURAD,
  MALNE,
} = window.OYUNVERI;
const $ = i => document.getElementById(i),
  K = 'terkidiyar1';
const HUY = { cezbe: 'Cezbe', cesaret: 'Cesaret', dil: 'Dil' };
const SG = window.SIMGE,
  IK = SG.IK;
const TAS = () =>
  `<span class="tas"><svg viewBox="40 -70 260 690" aria-hidden="true">${dervisSvg(S.tip, { yuru: 1, tk: S.tk })}</svg></span>`;
const MEVSIM = ['', 'Kış. İsyan söylentisi', 'Bahar. Celâl ayaklandı', 'Güz. Teftiş yolda'];
let S = JSON.parse(JSON.stringify(BOS));
const acildi = k => !!S.hep || !!S.ac?.[k],
  ACKEY = {
    k: 'k',
    y: 'y',
    dost: 'y',
    feda: 'y',
    A: 'mal',
    K: 'mal',
    T: 'mal',
    D: 'mal',
    C: 'C',
    e: 'esya',
    m: 'mulk',
    ort: 'mulk',
    ac: 'mulk',
    yak: 'mulk',
    bos: 'mulk',
    tf: 'tef',
    is: 'is',
    n: 'nf',
    da: 'dar',
    g: 'yol',
    t: 'yol',
    o: 'yol',
    bac: 'mulk',
    gv: 'gorev',
  },
  SESSIZ = ['tf', 'is', 'da', 'bac'];
function acKapi(k) {
  if (prova || acildi(k)) return 0;
  S.ac = { ...S.ac, [k]: 1 };
  S.acq = [...(S.acq || []), k];
  S.acad = S.adim;
  S.gun.unshift('Kapı açıldı: ' + ACILIS[k][0]);
  if (acildi('agac') && k !== 'agac') feyz(OGREN);
  if (k === 'yol') {
    const y = ['g', 't', 'o'].sort((a, b) => S[b] - S[a])[0];
    S[y] += 3;
  }
  return 1;
}
const OGREN = 5; // yeni bir şey öğrenmek de yoldur: her kapı Feyz verir
// Karttaki seçimlerin istediği, ama henüz açılmamış kapılar. Sessiz olanlar kapıyı açmaz, yalnız işlemez
const kartKapi = (k, hepsi) => {
  const L = new Set();
  if (S.hep) return L;
  for (const c of k?.c || []) {
    if (!acikMi(c)) continue;
    for (const e of Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]])
      for (const a in e || {}) {
        const q = ACKEY[a];
        if (
          q &&
          !acildi(q) &&
          (hepsi ||
            (!(q === 'esya' || ((q === 'mal' || q === 'C') && e[a] > 0)) &&
              !SESSIZ.includes(a) &&
              !['n', 'g', 't', 'o'].includes(a)))
        )
          L.add(q);
      }
  }
  return L;
};
// Vakti gelen kapılar: ikinci devirde toprak ve Teftiş, üçüncüde yollar, İsyan, Nefes, Kabz. Aynı anda değil, birer yürüyüş arayla
function kapiVakti() {
  if (S.hep || asil) return;
  const son = S.gez.length > 1 || S.yil > 1519,
    d = son ? 9 : S.d,
    yd = S.yd || 0,
    V = [
      ['mulk', 2, 0],
      ['mal', 2, 1],
      ['tef', 2, 2],
      ['gorev', 2, 3],
      ['C', 2, 4],
      ['yol', 3, 0],
      ['is', 3, 1],
      ['nf', 3, 2],
      ['dar', 3, 4],
    ];
  for (const [k, dv, y] of V) if (!acildi(k) && (d > dv || (d === dv && yd >= y)) && acKapi(k) && !son) break;
  if (
    !acildi('yol') &&
    S.d === 2 &&
    yd >= 5 &&
    S.acad !== S.adim &&
    ['g', 't', 'o'].some(y => S[y] >= RUTBE[y].esik[0])
  )
    acKapi('yol');
  if (!acildi('gorev') && S.adim >= 5 && S.adim - (S.acad ?? -9) >= 2 && S.kon && verenHam().some(g => g.yer === S.kon))
    acKapi('gorev');
}
// Yola çıkış: sınıfın kendi bildiği şey baştan açıktır
const SINIFKAPI = { gazi: ['esya'], hurufi: ['nf'], sair: ['mal'], nefirci: ['is'], baci: ['mal'] };
function yolaCik() {
  try {
    S.onk = JSON.parse(localStorage.getItem(ONCEKI) || 'null');
    localStorage.removeItem(ONCEKI);
  } catch (e) {
    S.onk = null;
  }
  S.f = 'zar';
  S.zrmin = S.zrl;
  if (S.zrl === 2 || MIRAS.cileVar(S, 'tekdon')) S.post = 0;
  if (MIRAS.cileVar(S, 'kitlik')) S.r = Math.max(1, S.r - 2);
  if (MIRAS.cileVar(S, 'teftis')) S.nf = Math.min(NFM(), (S.nf || 0) + 1);
  S.gv = { al: {}, bit: [], dus: 0 };
  const emUygula = () => {
    const em = S.emanet;
    if (!em || !ESYALAR[em.esya]?.[0]) return;
    const bd = MIRAS.emanetBedel ? MIRAS.emanetBedel(em.esya) : { s: 1, r: -1 };
    const vardi = S.e.includes(em.esya);
    if (!vardi) S.e.push(em.esya);
    if (em.yama && MIRAS.YAMALAR[em.yama]) S.yama = { ...(S.yama || {}), [em.esya]: em.yama };
    if (vardi && !em.yama) {
      S.mz.A = Math.min(MALM(), S.mz.A + 2);
      S.s = Math.min(9, S.s + bd.s);
      S.r = Math.max(1, S.r + bd.r);
      S.gun.unshift(
        `Tekke emaneti: ${em.esya} zaten elindeydi, yerine 2 Adak ayrıldı (Şüphe +${bd.s}, Rızık ${bd.r}).`,
      );
      return;
    }
    takVarsa(em.esya);
    S.s = Math.min(9, S.s + bd.s);
    S.r = Math.max(1, S.r + bd.r);
    S.ac.esya = 1;
    S.gun.unshift(`Tekke emaneti: ${em.ad}’ın ${em.esya} eşyası (Şüphe +${bd.s}, Rızık ${bd.r}).`);
  };
  S.y = 1;
  if (S.hep) {
    uygula(TIP[S.tip][3]);
    emUygula();
    return;
  }
  S.ac = {};
  S.acq = [];
  S.hep = 1;
  uygula(TIP[S.tip][3]);
  S.hep = 0;
  for (const k of SINIFKAPI[S.tip] || []) S.ac[k] = 1;
  emUygula();
}
const yarali = id => !!S.yara?.includes(id);
const havaT = () => ((!asil || egIzin.includes('hava')) && !S.ruya && S.hv?.n > 0 ? S.hv.t : ''),
  havaAd = (t = S.hv?.t, i = 0) => HAVAL[t === 'firtina' && S.d === 1 ? 'tipi' : t]?.[i] || '';
function havaDon() {
  if (asil) return;
  const de = t => (S.not = ((S.not || '') + ' ' + t).trim());
  S.hvd ??= 0;
  if (S.hv?.n > 0) {
    if (!S.kon) S.hv.n = 1;
    if (--S.hv.n <= 0) {
      de(havaAd(S.hv.t, 3));
      S.hv = null;
      S.hvd = S.adim;
    }
    return;
  }
  if (!S.kon || S.adim < 5 || S.adim - S.hvd < 3) return;
  const yaz = S.bol === 'elmali' && S.d === 2;
  let u = Math.random();
  for (const t in HAVASANS[S.d]) {
    const p = HAVASANS[S.d][t] * (yaz ? 0.35 : 1);
    if ((u -= p) < 0) {
      S.hv = { t, n: 2 + (Math.random() < 0.4 ? 1 : 0) };
      de(havaAd(t, 2));
      return;
    }
  }
}
// SİSE KARIŞ: sonraki yürüyüşte tek zar atarsın, bey toprağında kimse seni görmez
const beyYakin = () => SATILIR.some(i => S.mulk[i] === 'bey' && Math.abs(i - S.kon) <= 6 && i !== S.kon),
  damEl = () => DIYAR().top.find(t => (S.top?.[t] || 0) < 3);
// HAYÂL PERDESİ: oynanan oyunun sözü o devrin sonuna kadar köylerde dolaşır. S.hzy: {t: tas|sofra|sabir, d: devir}
const perde = t => S.hzy?.d === devirK() && S.hzy.t === t;
const sisli = i => havaT() === 'sis' && !S.tay && S.f !== 'yeni' && Math.abs(halkaD(S.kon, i)) > 1;
const yolRizik = (n = S.adim + (prova ? 1 : 0)) =>
    OZ('ayici', 1) && ['dag', 'su'].includes(KARELER[S.kon][1])
      ? 0
      : (havaT() === 'yagmur' ? 1 : 0) + (yarali('ayak') && n % 2 === 0 ? 1 : 0) + sofraYuk(n) + yolRizik_(n),
  yolRizik_ = n =>
    (Y('sefer1') && S.yd + (prova ? 1 : 0) <= 2) || (tak('Kanaat taşı') && n % 3 === 0)
      ? 0
      : kural('sivas') && S.d === 1 && n % 3 === 0 && !Y('sefer2')
        ? 2
        : 1;
const zar = () => (egZar.length ? egZar.shift() : 1 + Math.floor(Math.random() * 6)),
  esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
{
  const tpEkle = (k, t) => {
      for (const c of k?.c || [])
        for (const e of Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]]) if (!e.gv || e.gv[0] === 'bit') e.tp = t;
    },
    bul = i =>
      Object.values(KARTLAR)
        .flat()
        .find(k => k.id === i);
  tpEkle(
    KARTLAR.koy.find(k => /^Sıraç/.test(k.b)),
    'sirac',
  );
  tpEkle(OZEL.hubyar, 'sirac');
  tpEkle(bul('sofra_s'), 'sirac');
  tpEkle(bul('ayi_s'), 'roman');
  tpEkle(
    KARTLAR.pazar.find(k => /^Zincirdeki/.test(k.b)),
    'roman',
  );
}
const HEPSI = {};
Object.values(KARTLAR)
  .flat()
  .concat(Object.values(OZEL), PIR)
  .forEach(k => (HEPSI[k.id] = k));
let acilis = 1; // açılışta boş oyun, var olan kaydın üstüne yazılmaz
// Eğitim sürerken asıl oyun kenarda bekler, hiçbir şey kaydedilmez
let asil = null,
  egIzin = '', // eğitimde kapalı duran işlerden o adımda açık olanlar
  egZar = [],
  egKart = '';
// ÖNCEKİ DERVİŞ: yol bitince kim olduğu yazılır, sonraki yolculukta izine rastlanır
const ONCEKI = 'terkidiyar_onceki',
  iziYaz = () => ({ ad: S.ad, tip: S.tip, son: S.son });
// Kaydın sürümü: eski kayıtta bir alanın anlamı değişirse sayı bir artar, basla ve yukle içinde sv'ye bakılıp çevrilir.
// Numarasız kayıt 2026 sonundan öncedir
const KAYITSURUM = 1;
const kayit = () => {
  if (asil || (acilis && S.f === 'yeni')) return;
  if (S.gun.length > 40) S.gun.length = 40;
  S.sv = KAYITSURUM;
  try {
    localStorage.setItem(K, JSON.stringify(S));
    if (S.f === 'son') localStorage.setItem(ONCEKI, JSON.stringify(iziYaz()));
    window.HATA?.kayitOldu(1);
  } catch (e) {
    window.HATA?.kayitOldu(0);
  }
  window.BASARIM?.bak(S);
  window.MIRAS?.bak(S);
};
const rut = (y, n) => S.rut[y] >= n;
