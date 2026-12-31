// BOLGE: mülk, bey toprağı, diyarın haritası ve kuralları, mezat
// MÜLK: beyin ve ortaklığın kareleri. Zaviye, türbe, kasaba ve özel kartlı kareler satılmaz
let SATILIR = [],
  kurulu = '';
// BÖLGE: haritayı, durakları ve yolu o diyara göre yeniden kurar
const DIYAR = () => BOLGE[S.bol] || BOLGE.tokat,
  kural = b => S.bol === b,
  elE = () => (Y('sofra3') ? 2 : 3),
  el = t => (S.top?.[t] || 0) >= elE();
function bolgeKur(id) {
  const B = BOLGE[id];
  kurulu = id;
  KARELER.splice(0, 24, ...B.kareler.map(q => [...q]));
  NOKTALAR.splice(0, 24, ...(BNOK[id] || TOKAT_NOK));
  SATILIR = KARELER.map((q, i) => i).filter(i => i && !KARELER[i][2] && !['kasaba', 'ziyaret'].includes(KARELER[i][1]));
  document.querySelectorAll('.kare').forEach(k => k.remove());
  KARELER.forEach(([ad, tip], i) => {
    const [x, y] = NOKTALAR[i];
    $('tahta').insertAdjacentHTML(
      'beforeend',
      `<div class="kare" style="left:${x / 16}%;top:${y / 10}%;--r:${RENK[tip]}" role="img" aria-label="${ad.replace('- ', '')}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.yer(KARELER[i])}</svg><span>${ad.replace('- ', '&shy;')}</span></div>`,
    );
  });
  $('gorevs').className = 'g_' + id;
}
// Tokat’a yazılmış genel kartlar başka diyarda o diyarın adlarıyla konuşur
const yerel = t => {
  const B = DIYAR();
  if (!B.y || typeof t !== 'string') return t;
  const [o, k, ek] = B.y;
  return t
    .replace(/bütün Kazova için/g, 'bütün ' + o + ' için')
    .replace(
      /Kazova’(da|ya|dan)/g,
      (m, e) =>
        o +
        (/[aıou][^aeıioöuü]*$/.test(o)
          ? { da: '’nda', ya: '’na', dan: '’ndan' }
          : { da: '’nde', ya: '’ne', dan: '’nden' })[e],
    )
    .replace(/Kazova/g, o)
    .replace(/Yeşilırmak’ın/g, 'suyun')
    .replace(/Tokat (kale|kadı|sanca|civar)/g, k + ' $1')
    .replace(/Tokat’ın/g, k + ek)
    .replace(/Niksar’da/g, k + '’da');
};
const tefAdim = (n = S.adim + (prova ? 1 : 0)) => {
  if (!acildi('tef') || havaT() === 'sis') return 0;
  const b = S.s >= 6 ? 2 : 1;
  // Kırşehir'de Teftiş zaten iki yürüyüşte bir dolar; sabır kıssası orada bunu dörtte bire indirir
  if (perde('sabir') && n % (kural('kirsehir') ? 4 : 2)) return 0;
  return kural('kirsehir') ? (n % 2 ? 0 : b) : kural('seyitgazi') ? b + 1 : b;
};
const sitma = h => (kural('elmali') && S.d === 2 && KARELER[h % 24][1] === 'su' ? 1 : 0);
// Maraş göç yurdudur: yol ve dağ durağında bir oba doyurur
// Asi ters akar: su durağında yazılanı geri götürür
const asi = h => (kural('antakya') && KARELER[h % 24][1] === 'su' ? 1 : 0);
// Konya ovası kuraktır: yol durağında gölge de su da yoktur
const kurak = h => (kural('konya') && KARELER[h % 24][1] === 'yol' ? 1 : 0);
const gocer = h => (kural('maras') && ['yol', 'dag'].includes(KARELER[h % 24][1]) ? 1 : 0);
const say = t => SATILIR.filter(i => S.mulk[i] === t).length,
  adi = i => KARELER[i][0].replace('- ', ''),
  rast = a => a[Math.floor(Math.random() * a.length)];
// bayrağın altında utandırılan adam bir daha bac istemez. Yer beyden çıkarsa kayıt da silinir
const bacsiz = i => S.mulk[i] === 'bey' && !!S.bacs?.includes(S.bol + ':' + i),
  bacsizBak = () => {
    if (S.bacs?.length) S.bacs = S.bacs.filter(k => k.split(':')[0] !== S.bol || S.mulk[k.split(':')[1]] === 'bey');
  };
const bacNe = (i = S.kon) =>
  rut('g', 2) || OZ('gazi', 4) || bacsiz(i)
    ? 0
    : Math.max(
        0,
        (say('bey') >= 6 ? 2 : 1) + (S.d === 3 ? 1 : 0) - (tak('Eski mühür') ? 1 : 0) + (kok2('baci') ? 1 : 0),
      );
// Bir diyarın bütün toprağı ortak olunca büyük sofra kurulur: orada bir daha mezat olmaz, emin eli boş döner
const sofrada = () => !!S.sofra?.[S.bol],
  sofraBak = () => {
    if (prova || sofrada() || !SATILIR.length || say('ortak') < SATILIR.length) return;
    (S.sofra ??= {})[S.bol] = S.yil;
    S.emin = null;
    S.gun.unshift(`${DIYAR().ad}: bütün toprak ortak, sofra kuruldu`);
    siraya('sofra');
  };
const GECIKEN = 1; // ilk devirde satılmayan yerler ikincisinde mezata çıkar
function mezat(n) {
  if (sofrada()) return [];
  const ad = [];
  while (n--) {
    const a = SATILIR.filter(i => !S.mulk[i] && !S.yapi[i] && i !== S.kon);
    if (!a.length) break;
    const i = rast(a);
    S.mulk[i] = 'bey';
    ad.push(adi(i));
  }
  return ad;
}
