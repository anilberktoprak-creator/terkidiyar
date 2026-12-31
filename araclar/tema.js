// TEMA ÇEVİRİCİ: oyunun bütün stillerini okur, renkleri bir temanın paletine çevirir. Böylece her pencere kendiliğinden temaya girer,
// sonradan eklenen stiller de. Elle yazılan düzeltmeler stiller/tasbaski.css içindedir ve çevrilenin üstüne biner.
// TAŞBASKI: kâğıt zemin, tek mürekkep, köşeli kutular; ışıltı ve gölge yok, kırmızı yalnız tehlike ve asıl iş için
const postcss = require('postcss');
const MUREKKEP = '#181512',
  AL = '#b33524',
  AK = '#efe0bc',
  DEGISKEN = {
    '--murekkep': '#2a1a18',
    '--kagit': '#f1e2c2',
    '--koyu': '#12284a',
    '--altin': '#e0a92e',
    '--al': '#b5352a',
    '--leylak': '#e6cfa0',
    '--zemin': '#16345e',
    '--su': '#2b93a0',
  };
const ayir = h => {
  h = h.slice(1);
  if (h.length < 5) h = [...h].map(c => c + c).join('');
  return [0, 2, 4, 6].map(i => (i < h.length ? parseInt(h.slice(i, i + 2), 16) : 255));
};
const onalti = n =>
  Math.round(Math.max(0, Math.min(255, n)))
    .toString(16)
    .padStart(2, '0');
const yaz = (h, a) => h + (a < 0.995 ? onalti(a * 255) : '');
// algıya uygun açıklık, doygunluk, renk açısı (OKLCH)
function lch([r, g, b]) {
  const [R, G, B] = [r, g, b].map(v => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)),
    l = Math.cbrt(0.4122 * R + 0.5363 * G + 0.0815 * B),
    m = Math.cbrt(0.2119 * R + 0.6807 * G + 0.1074 * B),
    s = Math.cbrt(0.0883 * R + 0.2817 * G + 0.6299 * B),
    A = 1.978 * l - 2.4286 * m + 0.4506 * s,
    Z = 0.0259 * l + 0.7827 * m - 0.8087 * s;
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, Math.hypot(A, Z), ((Math.atan2(Z, A) * 180) / Math.PI + 360) % 360];
}
function rgb(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180),
    b = C * Math.sin((H * Math.PI) / 180),
    l = (L + 0.3963 * a + 0.2158 * b) ** 3,
    m = (L - 0.1056 * a - 0.0639 * b) ** 3,
    s = (L - 0.0895 * a - 1.2915 * b) ** 3;
  return (
    '#' +
    [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2684 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s]
      .map(v => onalti(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(0, v) ** (1 / 2.4) - 0.055)))
      .join('')
  );
}
const kirmizi = (L, C, H) => C > 0.1 && (H < 45 || H > 345) && L < 0.72,
  altin = (L, C, H) => C > 0.08 && H > 55 && H < 105 && L > 0.6;
function zemin(L, C, H, a) {
  if (kirmizi(L, C, H)) return yaz(L < 0.33 ? '#8b2a1d' : AL, a);
  if (L > 0.93 && a < 0.45) return yaz(MUREKKEP, a * 0.55);
  if (L > 0.82) return yaz(altin(L, C, H) && C > 0.1 ? '#dcc078' : AK, a);
  if (altin(L, C, H)) return yaz('#c4963d', a);
  if (C < 0.03 && L < 0.35) return yaz(MUREKKEP, a);
  if (L < 0.56) return yaz(L < 0.27 ? '#e5d4ae' : L < 0.4 ? '#ebdcb7' : '#d6c397', a > 0.5 ? Math.min(1, a * 1.15) : a);
  return yaz(rgb(L, C * 0.6, H), a);
}
function yazi(L, C, H, a, ustunde) {
  if (ustunde) return yaz(L > 0.55 ? '#f7ebcd' : MUREKKEP, a);
  if (C > 0.09 && (H < 48 || H > 340) && L < 0.82) return yaz('#a32c1c', a);
  if (C > 0.1 && !altin(L, C, H) && H > 105) return yaz(rgb(0.42, Math.min(C, 0.08), H), a);
  return yaz(L > 0.45 && L < 0.62 ? '#4a3b2f' : MUREKKEP, a < 1 ? Math.max(a, 0.75) : 1);
}
function kenar(L, C, H, a) {
  if (kirmizi(L, C, H) && L > 0.45) return yaz(AL, a);
  return yaz(MUREKKEP, L > 0.9 && a < 0.6 ? a * 0.9 : a);
}
// çizim renkleri: tersine dönmez, yalnız solar
function cizim(L, C, H, a) {
  if (L < 0.27) return yaz(MUREKKEP, a);
  if (kirmizi(L, C, H)) return yaz(L > 0.6 ? '#c56a4c' : L < 0.4 ? '#7f2a1d' : AL, a);
  const mor = H > 285 && H < 345;
  return yaz(rgb(0.27 + 0.68 * ((L - 0.2) / 0.8) ** 1.02, C * (mor ? 0.25 : H > 105 ? 0.52 : 0.72), H), a);
}
const RENK = /#[0-9a-f]{3,8}\b/gi,
  VAR = /var\((--[a-z]+)\)/g;
const cevir = (v, f, ...ek) =>
  v
    .replace(VAR, (t, n) => DEGISKEN[n] || t)
    .replace(RENK, h => {
      const [r, g, b, a] = ayir(h);
      return f(...lch([r, g, b]), a / 255, ...ek);
    });
const TURLER = (p, { zemin, yazi, kenar, cizim }) =>
  /^(background|background-color|background-image)$/.test(p)
    ? zemin
    : /^(color|caret-color|text-decoration.*|-webkit-text-fill-color)$/.test(p)
      ? yazi
      : /^(border|outline)/.test(p) && !/radius|image|width|style|offset/.test(p)
        ? kenar
        : /^(fill|stroke|stop-color|accent-color)$/.test(p)
          ? cizim
          : null;
// KÖKBOYASI PERDE: açıklık değişmez, yalnız boya değişir. Lacivert ceviz ağacına, altın safrana, mor kökboyaya döner
function kokboyasi_(L, C, H, a) {
  if (L < 0.2) return yaz('#1f130d', a);
  if (L > 0.94) return yaz(rgb(L * 0.985, 0.03, 85), a);
  if (C < 0.018) return yaz(L > 0.9 ? rgb(L * 0.985, 0.03, 85) : rgb(L, 0.02, 60), a);
  if (H > 200 && H < 300) {
    if (L < 0.52) return yaz(rgb(0.15 + L * 0.72, 0.048, 50), a);
    return yaz(rgb(L * 0.96, C * 0.6, 238), a);
  }
  if (H >= 300 && H < 345) return yaz(rgb(L, C * 0.7, 32), a);
  if (H >= 165) return yaz(H < 200 ? rgb(L * 0.88, C * 0.75, 235) : rgb(L, C * 0.92, 28), a);
  if (H < 45) return yaz(rgb(L * 0.96, C * 0.92, 30), a);
  if (H < 105) return yaz(L > 0.88 ? rgb(L * 0.99, C * 1.05, 84) : rgb(L * 0.95, C * 0.95, 74), a);
  return yaz(rgb(L * 0.95, C * 0.8, 118), a);
}
// KİLİM VE KEÇE: lacivert zemin koyu kök kırmızısı yüne döner, düğmeler çivit kalır (stiller/kilim.css), kâğıt ham yün olur
function kilim_(L, C, H, a) {
  if (L < 0.2) return yaz('#22130f', a);
  if (L > 0.94) return yaz(rgb(L * 0.975, 0.028, 88), a);
  if (C < 0.018) return yaz(L > 0.9 ? rgb(L * 0.975, 0.028, 88) : rgb(L, 0.022, 45), a);
  if (H > 200 && H < 300) {
    if (L < 0.52) return yaz(rgb(0.16 + L * 0.66, 0.066, 28), a);
    return yaz(rgb(L * 0.95, C * 0.55, 248), a);
  }
  if (H >= 300 && H < 345) return yaz(rgb(L, C * 0.7, 10), a);
  if (H >= 165) return yaz(H < 200 ? rgb(L * 0.86, C * 0.7, 245) : rgb(L, C * 0.85, 24), a);
  if (H < 45) return yaz(rgb(L * 0.96, C * 0.86, 30), a);
  if (H < 105) return yaz(L > 0.88 ? rgb(L * 0.98, C * 0.95, 86) : rgb(L * 0.95, C * 0.88, 78), a);
  return yaz(rgb(L * 0.93, C * 0.7, 125), a);
}
// MURAKKA: âharlı kâğıt üstüne sepya yazı, sulu boya renkler, altın cetvel. Kırmızı asıl iş ve tehlike, lacivert başlık
const SEPYA = '#33231a',
  MAL = '#a63a2b',
  KAGIT = '#fbf4e1';
function mZemin(L, C, H, a) {
  if (kirmizi(L, C, H)) return yaz(L < 0.33 ? '#863024' : MAL, a);
  if (L > 0.93 && a < 0.45) return yaz('#8a6a3c', a * 0.6);
  if (L > 0.82) return yaz(altin(L, C, H) && C > 0.1 ? '#edd596' : KAGIT, a);
  if (altin(L, C, H)) return yaz('#dcb45a', a);
  if (C < 0.03 && L < 0.35) return yaz(SEPYA, a);
  if (L < 0.56) return yaz(L < 0.27 ? '#f0e2c0' : L < 0.4 ? '#f7ecd2' : '#e6d6ae', a > 0.5 ? Math.min(1, a * 1.15) : a);
  return yaz(rgb(L, C * 0.72, H), a);
}
function mYazi(L, C, H, a, ustunde) {
  if (ustunde) return yaz(L > 0.55 ? '#fdf5e0' : SEPYA, a);
  if (C > 0.09 && (H < 48 || H > 340) && L < 0.82) return yaz('#9c3021', a);
  if (altin(L, C, H) && C > 0.1) return yaz('#7a4f12', a);
  if (C > 0.1 && H > 105) return yaz(rgb(0.42, Math.min(C, 0.09), H), a);
  return yaz(L > 0.45 && L < 0.62 ? '#5a4231' : SEPYA, a < 1 ? Math.max(a, 0.78) : 1);
}
function mKenar(L, C, H, a) {
  if (kirmizi(L, C, H) && L > 0.45) return yaz(MAL, a);
  return yaz(altin(L, C, H) ? '#b98a34' : '#5b4028', L > 0.9 && a < 0.6 ? a * 0.9 : a);
}
function mCizim(L, C, H, a) {
  if (L < 0.27) return yaz('#3b2a20', a);
  return yaz(rgb(0.3 + 0.67 * ((L - 0.2) / 0.8) ** 1.02, C * (H > 285 && H < 345 ? 0.5 : 0.78), H), a);
}
const TASBASKI = { on: 'tb_', zemin, yazi, kenar, cizim, duz: 1, acik: /#(b33524|8b2a1d|181512)(?![0-9a-f])/i },
  KOKBOYASI = { on: 'kp_', zemin: kokboyasi_, yazi: kokboyasi_, kenar: kokboyasi_, cizim: kokboyasi_ },
  KILIM = { on: 'kl_', zemin: kilim_, yazi: kilim_, kenar: kilim_, cizim: kilim_ },
  MURAKKA = {
    on: 'mr_',
    zemin: mZemin,
    yazi: mYazi,
    kenar: mKenar,
    cizim: mCizim,
    duz: 1,
    acik: /#(a63a2b|863024|33231a)(?![0-9a-f])/i,
  };
function donustur(css, K) {
  const { zemin, yazi, kenar, cizim } = K,
    TUR = p => TURLER(p, K);
  const kok = postcss.parse(css);
  kok.walkAtRules(/^(font-face|import|charset)$/, q => q.remove());
  kok.walkDecls(d => {
    const p = d.prop,
      eski = d.value,
      kural = d.parent;
    let v = eski;
    if (!K.duz && /shadow$|^filter$/.test(p)) v = cevir(eski, kenar);
    // telefonda açılan küçük pencerenin çerçevesi ve arkasındaki karartma gölgeyle çizilir, düz temada da kalır
    else if (p === 'box-shadow' && /100vmax/.test(eski)) v = cevir(eski, kenar);
    else if (p === 'box-shadow') v = /inset/.test(eski) && !/,/.test(eski) ? cevir(eski, kenar) : 'none';
    else if (p === 'text-shadow') v = 'none';
    else if (/^border.*radius$/.test(p)) {
      if (!/%|999|50em/.test(eski) && +(eski.match(/[\d.]+(?=px)/g) || []).sort((a, b) => b - a)[0] > 2)
        v = K.duz ? '1px' : eski.replace(/(\d+)px/g, (t, n) => Math.min(+n, 5) + 'px');
    } else if (/^filter$/.test(p) && /drop-shadow/.test(eski)) v = 'none';
    else if (p.startsWith('--') && RENK.test(eski)) {
      RENK.lastIndex = 0;
      v = cevir(eski, p === '--koyu' || p === '--zemin' ? zemin : p === '--kagit' || p === '--leylak' ? yazi : cizim);
    } else {
      const f = TUR(p);
      if (f === yazi) {
        // aynı kuralın zemini kırmızı ya da mürekkep kalıyorsa yazı açık kalır
        const z = kural.nodes?.filter(n => n._z !== undefined || /^background/.test(n.prop || '')).pop(),
          b = z && (z._z ?? cevir(z.value, zemin));
        v = cevir(eski, yazi, !!b && K.acik?.test(b) && !/url/.test(b));
      } else if (f) v = cevir(eski, f);
      if (/^background/.test(p)) {
        v = v.replace(/gorseller\/(?!desen|imlec)(\w+)/g, `gorseller/${K.on}$1`);
      }
    }
    if (p !== d.prop) return;
    d._z = /^background/.test(p) ? v : undefined;
    d._yeni = v !== eski;
    d.value = v;
  });
  // renk, köşe, gölge satırlarının hepsi kalır: değişmeyeni de yazmazsak sıralama bozulur, eski kural yenisini ezer
  kok.walkAtRules(/keyframes$/, q => {
    let boyali = 0;
    q.walkDecls(d => void (boyali |= d._yeni));
    if (boyali) q._tut = 1;
    else q.remove();
  });
  kok.walkDecls(d => {
    for (let a = d.parent; a && a.type !== 'root'; a = a.parent) if (a._tut) return;
    if (!d._yeni && !TUR(d.prop) && !/shadow|radius|^filter$|^background/.test(d.prop)) d.remove();
  });
  // kırmızı ya da mürekkep zeminde kendi yazı rengi olmayan kutu açık yazı alır
  if (K.duz)
    kok.walkRules(k => {
      if (k.nodes.some(n => n.prop === 'color') || /::|^\d|from|to$/.test(k.selector)) return;
      const z = k.nodes.filter(n => n._z).pop();
      if (z && /^#(b33524|8b2a1d|181512|a63a2b|863024|33231a)$/i.test(z.value.trim()))
        k.append({ prop: 'color', value: '#f6eeda' });
    });
  kok.walkComments(c => c.remove());
  for (let i = 0; i < 3; i++)
    kok.walk(n => {
      if ((n.type === 'rule' || n.type === 'atrule') && n.nodes && !n.nodes.length) n.remove();
    });
  return kok.toString();
}
module.exports = {
  tasbaski: t => donustur(t, TASBASKI),
  kokboyasi: t => donustur(t, KOKBOYASI),
  kilim: t => donustur(t, KILIM),
  murakka: t => donustur(t, MURAKKA),
  cizim,
  lch,
  ayir,
};
