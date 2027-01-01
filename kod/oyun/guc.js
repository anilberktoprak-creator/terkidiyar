// GUC: Yol Ağacı’nın etkileri, mevsim, giyilen eşya, güç ve zar hedefi, zorluk
// YOL AĞACI: açılan dallar, Feyz ve Makam
const mkD = () => S.mk - (S.sm || 0),
  Y = id => S.yt.includes(id),
  OZ = (t, k) => S.tip === t && Y(t + '_' + k),
  devirK = () => S.yil + '-' + S.d,
  kok = t => Y('kok') && S.tip === t && !S.kok2,
  kok2 = t => Y('kok') && S.tip === t && !!S.kok2,
  fxUst = (m = S.mk) => 14 + 3 * m;
function feyz(n, c) {
  if (!n) return;
  S.fx += n;
  let y = 0;
  const uo = un(),
    mo = S.mk,
    su = suretUst(mkD());
  while (S.fx >= fxUst()) {
    S.fx -= fxUst();
    S.mk++;
    S.hm++;
    y++;
  }
  if (y) acKapi('agac');
  if (acildi('agac')) c?.push([`Feyz +${n}`, 0]);
  if (y) c?.push([`${S.mk}. makam: ${y > 1 ? y + ' Himmet' : 'bir Himmet'} kazandın`, 0]);
  if (suretUst(mkD()) > su) c?.push([`Suretin değişti: ${PORTRE[suretUst(mkD())][0]}`, 0]);
  if (un() > uo) c?.push([UNSOZ[un()].replace(/\.$/, ''), 1]);
  if (mo < DUSMK && S.mk >= DUSMK) c?.push(['Uyku kapısı açıldı: Heyhat Sahrası', 0]);
  return y;
}
Object.defineProperty(AGAC, 'kok', {
  enumerable: true,
  get: () => (S.kok2 ? window.MIRAS?.kok2(S.tip) : null) || KOK[S.tip] || KOK.meczup,
});
const sartVar = id => {
  const k = AGAC[id][7]?.[0];
  return (
    !k ||
    (k === 'hik'
      ? S.hikb?.length > 0
      : k === 'mk12'
        ? S.mk >= 12
        : k === 'kis'
          ? !!S.kisg || KARTLAR.mevsim.some(q => q.l[0] === 1 && S.gk[q.id])
          : !!S.gk[k])
  );
};
const dalAcik = id => !Y(id) && !Y(CIFT[id]) && AGAC[id][6].every(Y) && sartVar(id),
  meyve = id => /5$/.test(id),
  dalBedel = id => (AGAC[id][3] === 'tac' || AGAC[id][3] === 'kok' || meyve(id) ? 2 : 1);
// Devirde kaç kez kullanıldığı sayılan güçler: [devir, kaç kez]
const kez = (a, n) => (S.kez?.[a]?.[0] === devirK() ? S.kez[a][1] : 0) < n,
  kezSay = a => {
    const q = S.kez?.[a];
    S.kez = { ...S.kez, [a]: [devirK(), (q?.[0] === devirK() ? q[1] : 0) + 1] };
  };
// MEVSİM: kışın geçit ve yayla kar altında, baharda yayla açılır, güzün hasat ve öşür
const karda = i => S.d === 1 && !Y('sefer2') && (DIYAR().kar || []).includes(i),
  yayla = i => S.d === 2 && (DIYAR().kar || []).includes(i) && i !== DIYAR().gecit;
// Rütbeye göre değişen sınırlar
const TEFM = () =>
    Math.max(
      6,
      (rut('g', 2) ? 10 : 12) + (el('ocak') ? 3 : 0) + (Y('sefer4') ? 3 : 0) - (MIRAS.cileVar(S, 'teftis') ? 2 : 0),
    ),
  ISYM = () => (rut('g', 4) ? 6 : 8),
  NFM = () => (rut('t', 2) ? 2 : 3) + Y('sema2') + OZ('hurufi', 'b'),
  MALM = () => (rut('o', 1) ? 6 : 8) + (Y('sofra1') ? 3 : 0);
// Takılan eşya. Her yerin bir sığası var; boş yer varsa eşya kendiliğinden takılır
const tak = n => S.tk.includes(n),
  yerDolu = y => S.tk.filter(n => ESYALAR[n]?.[0] === y).length;
function takVarsa(n) {
  const y = ESYALAR[n]?.[0];
  if (y && !tak(n) && yerDolu(y) < YERLER[y][1] && S.tk.length < MIRAS.maxTak(S)) {
    S.tk.push(n);
    return 1;
  }
  return 0;
}
function takDuz() {
  S.tk = S.tk || [];
  for (const n of S.e) takVarsa(n);
}
// Huyun 5’ten sonrası ağır büyür: her iki puan bir sayılır
const guc = h => {
  const g = Math.max(
    hamGuc(h),
    h !== 'dil' && OZ('sair', 't') ? hamGuc('dil') : 0,
    h === 'cesaret' && OZ('ayici', 't') ? hamGuc('cezbe') : 0,
  );
  return g > 5 ? 5 + Math.floor((g - 5) / 2) : g;
};
const NIN = ['ın', 'in', 'nin', 'ün', 'ün', 'in', 'nın', 'nin'];
// HÂL GEÇİCİ, MAKAM KALICI: 9’dan sonra yürüyüşte 2, 6’dan sonra 1, altında iki yürüyüşte 1 solar; makamının tuttuğu tabanda durur
const halTaban = () => Math.min(7, 2 + Math.floor(S.mk / 3)),
  solar = (n = S.adim + (prova ? 1 : 0)) =>
    S.h <= halTaban()
      ? 0
      : MIRAS.cileVar(S, 'kitlik') && S.r <= 3
        ? 0
        : (MIRAS.cileVar(S, 'sukut') && S.h >= 6) || (S.tip === 'meczup' && S.k >= 4)
          ? n % 2 === 0
            ? 1
            : 0
          : S.h >= 9
            ? Math.min(2, S.h - halTaban())
            : S.h >= 6 || n % 2 === 0
              ? 1
              : 0;
// KALABALIK SOFRA: 7 yoldaşta iki yürüyüşte bir, 10’da her yürüyüşte 1 Rızık fazla gider
const sofraYuk = (n = S.adim + (prova ? 1 : 0)) => (S.y >= 10 ? 1 : S.y >= 7 ? +(n % 2 === 1) : 0);
const hamGuc = h => {
  let g = TIP[S.tip][2][h];
  if (h === 'cesaret') g += rut('g', 1) + rut('g', 4) + el('turkmen');
  if (h === 'cezbe') g += el('isik');
  if (h === 'dil') g += el('avsar');
  for (const n of S.tk) g += ESYALAR[n]?.[4]?.[h] || 0;
  g += MIRAS.yamaHuy(S, h);
  for (const y of S.yara || []) g += YARA[y][4][h] || 0;
  if (h === 'cezbe') {
    if (S.p) g += OZ('ayici', 3);
    if (tak('Geyik postu') && ['dag', 'ziyaret'].includes(KARELER[S.kon][1])) g += 1;
    if (tak('Kül hokkası')) g += S.h <= 4 ? 2 : S.h >= 8 ? -1 : 0;
    if (kok2('hurufi') && S.s >= 8) g -= 1;
    if (S.p === 'geyik') g += 1 + Y('sema3');
    if (dostum('ayici')) g += 1;
    if (S.h >= 7) g += 1 + 2 * Y('semaB');
  }
  if (h === 'cesaret') {
    g += OZ('gazi', 1) + (OZ('gazi', 2) ? (S.yara || []).length : 0);
    if (kok2('gazi') && S.dost.length >= 2) g += 1;
    if (S.p === 'köpek') g += 1 + Y('sema3');
    if (dostum('durmus')) g += 1;
    if (S.y >= 5) g += 1;
  }
  if (h === 'dil') {
    g += (dostum('mirza') ? 1 : 0) + Y('sath1') + OZ('hurufi', 1);
  }
  return g;
};
// Muhatap seni hatırlar: dostsa iş kolaylaşır, düşmansa zorlaşır, aynı numara iki kere yutulmaz
const zorluk = c => {
  const m = HEPSI[S.kart]?.kim,
    z = S.iz[m],
    ek =
      (rut('o', 2) && ['bezirgan', 'kahya', 'bekci'].includes(m) ? 1 : 0) +
      (yarali('damga') && DEVLETLI.includes(m) ? 1 : 0) -
      (S.tip === 'gazi' && DEVLETLI.includes(m) ? 1 : 0);
  if (!z) return ek;
  return (
    ek + (z.ton === 'dost' ? -1 : z.ton === 'dusman' ? 1 : 0) + (!c[6] && z.huy === c[1][0] && z.ton !== 'dost' ? 1 : 0)
  );
};
const gonul = () => S.gon[S.kon] || 0;
// Kendi ağacından gelen zar kolaylığı
const ozZar = c => {
  if (!S.kon || S.ruya) return 0;
  const y = KARELER[S.kon][1],
    h = c[1][0],
    m = HEPSI[S.kart]?.kim;
  return (
    ((OZ('meczup', 2) && (y === 'dag' || y === 'su')) ||
    (OZ('nefirci', 3) && y === 'yol') ||
    (OZ('baci', 3) && y === 'koy') ||
    (OZ('hurufi', 3) && ['kadi', 'emin', 'molla'].includes(m)) ||
    (OZ('sair', 4) && h === 'dil' && S.mulk[S.kon] === 'bey')
      ? 2
      : 0) + (OZ('gazi', 3) && h === 'cesaret' && S.y >= 4 ? 1 : 0)
  );
};
const hedef = c =>
  c[1][1] +
  (c[6] ? 3 * (S.deli || 0) : 0) +
  zorluk(c) -
  ozZar(c) +
  zorN() +
  un() +
  zrl()[2] -
  (gonul() >= 3 ? 1 : 0) -
  (Y('sath2') && S.k >= 5 ? 1 : 0) -
  (Y('sath3') && S.kon && S.mulk[S.kon] === 'bey' ? 3 : 0) -
  (kok('ayici') && S.p === 'ayı' && c[1][0] === 'cesaret' ? 2 : 0) -
  (S.tip === 'meczup' && S.k >= 4 && c[1][0] === 'cezbe' ? 1 : 0) +
  (MIRAS.cileVar(S, 'sukut') && c[1][0] === 'dil' ? 1 : 0) +
  (kok2('meczup') && ['kasaba', 'pazar'].includes(KARELER[S.kon][1]) ? 1 : 0);
const cift = (a, b) => a === b && kok('hurufi'),
  PAY = () => (Y('sath5') ? 3 : 1) + (S.tip === 'hurufi'),
  kotuE = (c, e) => {
    if (!e || !(e.s > 0) || !((c[1][0] === 'dil' && Y('sathA')) || (c[1][0] === 'cesaret' && OZ('ayici', 'b'))))
      return e;
    const { s, ...k } = e;
    return k;
  };
const zd = a => (a === 1 && OZ('hurufi', 't') ? 4 : a),
  harfNot = (a, b) => (zd(a) !== a || zd(b) !== b ? ' Gelen 1 senin harfindi, 4 sayıldı.' : '');
const sans = (h, d) => {
  let n = 0;
  for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (zd(a) + zd(b) + guc(h) >= d || cift(a, b)) n++;
  return Math.round(n / 0.36);
};
const ozelK = k => k.ozl || k.dost || k.esik || k.cift || k.dus || k.gorev;
// Her yeni donda yol bir derece sarplaşır, en çok 4’e kadar
const zorN = (B = DIYAR()) => Math.max(B.zor, Math.min(4, B.zor + (S.don || 0)));
// ADIN YÜRÜR (Marifet kapısındaki ölçü): makam yükseldikçe adın duyulur. Tarikat’ta dört, ötekilerde üç makamda bir zarlar birer zorlaşır; ilkinden sonra ağır Şüphe 1 fazla yazılır. 1.1’de üç kapı da biraz zorlaştı, oranlar araclar/deneme ile ölçülür. Yeni donda adını kimse bilmez
// KAPILAR (zorluk): [ad, kime göre, zar farkı, adın duyulduğu makam aralığı, adın en çok kaç derece, neler değişir, adın kaçıncı derecelerinde Şüphe tabanı yükselir, ağır Şüphe adın kaçıncı derecesinde fazla yazılır]
const ZORLUK = [
    [
      'Tarikat',
      'Yola ilk kez çıkana göre. Kolay kapı.',
      -1,
      4,
      4,
      [
        'Bütün zarlar 1 kolay.',
        '4, 8, 12 ve 16. makamda adın duyulur, her seferinde zarlar 1 zorlaşır.',
        'Adın ilk üç duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
        '4. makamdan sonra 2 ve üstü Şüphe artışları 1 fazla yazılır.',
        'Her devir dönüşünde Şüphe 1 artar.',
        'İlk yakalanışında kaleden bir çıkış yolu ararsın.',
        'Açlıktan ilk yığılışında biri seni kaldırır.',
      ],
      [1, 2, 3],
      1,
    ],
    [
      'Marifet',
      'Yolun kendi hâli. Orta kapı.',
      0,
      3,
      5,
      [
        'Zarlar olduğu gibi.',
        '3, 6, 9, 12 ve 15. makamda adın duyulur, her seferinde zarlar 1 zorlaşır.',
        'Adın ilk üç duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
        '3. makamdan sonra 2 ve üstü Şüphe artışları 1 fazla yazılır.',
        'Her devir dönüşünde Şüphe 1 artar.',
        'İlk dört yılda yakalanırsan kaleden bir çıkış yolu ararsın, sonra yakalanış sondur.',
        'Açlıktan ilk yığılışında biri seni kaldırır.',
      ],
      [1, 2, 3],
      1,
    ],
    [
      'Hakikat',
      'Yolu bilene göre. Zor kapı.',
      1,
      3,
      6,
      [
        'Bütün zarlar 1 zor.',
        '3, 6, 9, 12, 15 ve 18. makamda adın duyulur, her seferinde zarlar 1 daha zorlaşır.',
        'Adın ilk dört duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
        'Baştan beri 2 ve üstü Şüphe artışları 1 fazla yazılır.',
        'Her devir dönüşünde Şüphe 1 artar.',
        'İlk yakalanış da sondur.',
        'Açlıktan yığılırsan kaldıran olmaz.',
      ],
      [1, 2, 3, 4],
      0,
    ],
  ],
  zorNe = () =>
    `<p><b>${zrl()[0]}.</b> ${zrl()[1]}</p><ul>${zrl()[5]
      .map(x => `<li>${x}</li>`)
      .join('')}</ul>`,
  zorSec = ad =>
    `<div class="kapisec" role="radiogroup" aria-label="Yolun kapısı">${ZORLUK.map((z, i) => `<label><input type="radio" name="${ad}" value="${i}" ${i === (S.zrl ?? 1) ? 'checked' : ''}><b>${z[0]}</b><small>${['Kolay', 'Orta', 'Zor'][i]}</small></label>`).join('')}</div><div class="kapine" aria-live="polite">${zorNe()}</div>`,
  kapiKoy = n => {
    S.zrl = n;
    if (S.f !== 'yeni') {
      S.zrmin = Math.min(S.zrmin ?? 1, n);
      if (n === 2) S.post = 0;
    }
    kayit();
  },
  zrl = () => ZORLUK[S.zrl ?? 1] || ZORLUK[1];
const un = () => Math.min(zrl()[4], Math.floor(mkD() / zrl()[3])),
  agirS = () => un() >= zrl()[7],
  adTaban = () => zrl()[6].filter(x => un() >= x).length,
  UNSOZ = new Proxy(
    {},
    {
      get: (_, n) =>
        +n
          ? [
              '',
              'Adın köyleri dolaşıyor',
              'Adın kadının defterinde',
              'Adın saraya vardı',
              'Adın fermanlarda geçiyor',
              'Adını duymayan kalmadı',
              'Adın menkıbelere karıştı',
            ][n] +
            `. Zarların ${+n} zor` +
            (zrl()[6].filter(x => +n >= x).length
              ? `, Şüphe tabanın ${zrl()[6].filter(x => +n >= x).length} yüksek`
              : '') +
            (+n >= zrl()[7] ? ', ağır Şüphe 1 fazla yazılır' : '') +
            '.'
          : '',
    },
  );
