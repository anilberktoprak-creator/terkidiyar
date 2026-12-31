// KADRO: sahneye gelen herkes. Yoldaşlar, yolda çıkan insanlar, pirler ve hayvanlar burada durur, bakar, konuşur, tepki verir.
// Çizim insan.js ile avlu.js'ten, eklemler kukla.js'ten gelir. Oyun her çizimde KADRO.ciz çağırır, kadro yalnız değişeni oynatır.
{
  const NS = 'http://www.w3.org/2000/svg',
    S = Math.sin,
    kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    ras = a => a[(Math.random() * a.length) | 0],
    $ = i => document.getElementById(i),
    n1 = x => x.toFixed(1);
  const J = KUKLA.JEST;
  // el sallama, alkış, kol kavuşturma
  J.selam = [
    [0, { on: [250, 96, 1, 1], bas: -3, kas: 0.9, gul: 0.5, eg: 1 }],
    [0.25, { on: [282, 104, 1, 1], kas: 0.9, gul: 0.5 }],
    [0.5, { on: [250, 96, 1, 1], kas: 0.9, gul: 0.6 }],
    [0.75, { on: [282, 104, 1, 1], kas: 0.9, gul: 0.6 }],
    [1, { on: [250, 96, 1, 1], kas: 0.8, gul: 0.5 }],
    [1.25, { on: [280, 106, 1, 1], gul: 0.5 }],
    [1.6],
  ];
  J.alkis = [0, 1, 2, 3, 4, 5]
    .flatMap(i => [
      [i * 0.32, { on: [176, 224, -1, 1], ar: [140, 226, 1, 1], gul: 0.6, bas: 2 }],
      [i * 0.32 + 0.16, { on: [214, 216, -1, 1], ar: [104, 218, 1, 1], gul: 0.6 }],
    ])
    .concat([[1.95]]);
  J.kus = [[0, { on: [118, 246, -1, 0], ar: [176, 236, 1, 0], kas: -1, bas: -3, eg: -2 }], [2.6]];
  // Dede Garkın yumak sarar, Habib-i Neccar koşar gibi sallanır
  J.egir = [0, 1, 2, 3, 4]
    .flatMap(i => [
      [i * 0.44, { on: [196, 214, 1, 0.4], ar: [120, 250, 1, 0.4], bas: 7, bak2: 0.9, gul: 0.3 }],
      [i * 0.44 + 0.11, { on: [214, 236, 1, 0.4], ar: [112, 250, 1, 0.4], bas: 7 }],
      [i * 0.44 + 0.22, { on: [196, 258, 1, 0.4], ar: [120, 250, 1, 0.4], bas: 8 }],
      [i * 0.44 + 0.33, { on: [176, 236, 1, 0.4], ar: [126, 250, 1, 0.4], bas: 7 }],
    ])
    .concat([[2.3]]);
  J.kos = [0, 1, 2, 3, 4, 5]
    .flatMap(i => [
      [i * 0.34, { on: [232, 196, 1, 0], ar: [92, 268, 1, 0], eg: 9, omz: 4, bas: -3, kas: 0.8 }],
      [i * 0.34 + 0.17, { on: [206, 272, 1, 0], ar: [112, 204, 1, 0], eg: 9, omz: -4, bas: -3, kas: 0.8 }],
    ])
    .concat([[2.2]]);
  // Mevlânâ’nın kolları açık, bir avucu göğe, bir avucu yere bakar, ağır ağır salınır
  J.sema2 = [0, 1, 2, 3]
    .flatMap(i => [
      [i * 0.7, { on: [268, 104, 0.5, 1], ar: [28, 214, -0.5, 1], eg: 6, bas: 8, kis: 0.8 }],
      [i * 0.7 + 0.35, { on: [262, 118, 0.5, 1], ar: [34, 200, -0.5, 1], eg: -6, bas: -6, kis: 0.8 }],
    ])
    .concat([[2.9]]);
  J.tasa = [[0, { on: [190, 62, 1, 0], ar: [78, 300, 1, 0], bas: 7, bak2: 0.8, kas: 1.2 }], [2.2]];

  // ——— ELDEKİLER ——— avucun yeri (186,288)
  const c2 = (w = 2.6) => cz(w),
    sap = (d, w = 8) =>
      `<path d="${d}" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#7a4a30" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  // dikili: yere basan sırık ya da kucakta tutulan şey, tutan el jest yaparken onu sallamaz
  // uzun: yerden baştan yukarı sırık. kavra: sapı saran el, parmaklar öne gelir. avucta: kabı alttan tutan el
  const uzun = (s, x = 192) => `<g class="dikili uzun kavra">${s}${PARMAK(x, 287)}</g>`,
    kavra = s => `<g class="kavra">${s}${PARMAK(186, 287)}</g>`,
    avucta = (s, y) => `<g class="avucta" transform="translate(0 ${y})">${s}</g>`,
    EL = {
      balta: () => kavra(sap('M186 330V200') + `<path d="M184 206q34-22 48 6-6 26-46 20z" fill="#c9d2d8" ${c2()}/>`),
      cekic: () => kavra(sap('M186 320V232') + `<path d="M164 220h44v24h-44z" fill="#8b98a3" ${c2()}/>`),
      asa: () => uzun(sap('M192 596V150', 7)),
      degnek: () => uzun(sap('M194 596Q188 380 192 176q2-34-22-26', 7), 191),
      kepce: () =>
        kavra(sap('M186 330V214', 6) + `<path d="M164 196q22 26 44 0 0 30-22 30t-22-30z" fill="#a4683a" ${c2()}/>`),
      testi: () =>
        `<path d="M170 296q-20 40 0 62h34q20-22 0-62z" fill="#c9634a" ${c2()}/><path d="M176 280h22v18h-22z" fill="#b5532f" ${c2()}/>`,
      fener: () =>
        `<path d="M186 290v16" ${c2()} /><path d="M170 306h32l6 40h-44z" fill="#ffd76a" ${c2()}/><path d="M166 306h40l-20-14z" fill="#5a3420" ${c2()}/><circle cx="186" cy="328" r="26" fill="#ffc45a" opacity=".35"/>`,
      kilic: () =>
        `<path d="M190 296l64 108q-2 14-14 10L178 304z" fill="#dfe7ec" ${c2()}/><path d="M172 304l28-16" stroke="#e0a92e" stroke-width="9" stroke-linecap="round"/>`,
      mizrak: () => uzun(sap('M192 596V60', 6) + `<path d="M192 14l14 46h-28z" fill="#c9d2d8" ${c2()}/>`),
      kagit: () =>
        `<path d="M166 266h42v52h-42z" fill="#f3ead8" ${c2()} transform="rotate(-8 186 290)"/><path d="M174 280l24-3M175 290l24-3M176 300l16-2" stroke="${INK}" stroke-width="2"/>`,
      // Kanuni’nin mektubu: açılmış tomar, tuğra, kızıl mühür
      mektup: () =>
        `<g transform="rotate(-6 186 290)"><path d="M150 214h76v104h-76z" fill="#fdf6e8" ${c2()}/><path d="M144 206q44-12 88 0v14q-44-12-88 0zM144 314q44-12 88 0v14q-44-12-88 0z" fill="#e0a92e" ${c2(2.2)}/><path d="M168 250q-12-20 6-22 14 2 8 20M176 248v-24M186 248v-26M196 248v-22M164 250q26 10 46-4 10-12-6-12-12 4-4 14" fill="none" stroke="#8a5a12" stroke-width="3" stroke-linecap="round"/><path d="M162 268h50M162 278h50M162 288h34" stroke="${INK}" stroke-width="2.2"/><circle cx="208" cy="302" r="10" fill="#c9302a" ${c2(2.2)}/></g>`,
      tepsi: () =>
        avucta(
          `<g class="dikili"><ellipse cx="196" cy="280" rx="46" ry="12" fill="#c98a4a" ${c2()}/><path d="M162 276q34-44 68 0z" fill="#fdf6e8" ${c2()}/></g>`,
          -14,
        ),
      cocuk: () =>
        `<g class="dikili"><path d="M160 262q-8 44 26 50 38-6 26-50z" fill="#fdf6e8" ${c2()}/><circle cx="188" cy="258" r="17" fill="#e0ae82" ${c2()}/><path d="M182 260q6 5 12 0" ${c2(2)} fill="none"/></g>`,
      kurek: () => uzun(sap('M190 510V120', 7) + `<path d="M176 504h28l6 92h-40z" fill="#a4683a" ${c2()}/>`, 191),
      odun: () =>
        `<g class="dikili" transform="translate(186 296) rotate(-12)"><path d="M-44-12h88v14h-88zM-38 2h84v14h-84zM-46-26h82v14h-82z" fill="#8f5530" ${c2()}/><path d="M-6-28v46" stroke="#e0a92e" stroke-width="5"/></g>`,
      cuval: () =>
        `<path d="M168 292q-34 60 20 66 52-6 18-66z" fill="#d9b98a" ${c2()}/><path d="M170 296q18 10 34 0" stroke="#7a4a30" stroke-width="5" fill="none"/>`,
      kitap: () =>
        `<path d="M160 268h52v44h-52z" fill="#1f5a52" ${c2()}/><path d="M166 312h46v7h-46z" fill="#f3ead8" ${c2(2)}/>`,
      saz: () =>
        `<g class="dikili" transform="rotate(-34 186 290)"><path d="M182 296V92" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M182 296V92" stroke="#7a4526" stroke-width="8" stroke-linecap="round"/><path d="M170 96h24M172 110h20M173 124h18" stroke="#f0bd3a" stroke-width="5" stroke-linecap="round"/><path d="M182 272q-46 16-42 66 6 44 42 44t42-44q4-50-42-66z" fill="#c98a4a" ${c2(3)}/><path d="M154 330q28-14 56 0" stroke="#8f5530" stroke-width="3" fill="none"/><circle cx="182" cy="318" r="7" fill="#3a2420"/><path d="M177 366V100M182 366V98M187 366V100" stroke="#fff3d0" stroke-width="1.600"/><path d="M186 268q18 8 10 26" stroke="#c22f25" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
      buhur: () =>
        avucta(
          `<path d="M168 304h36q-2 26-18 26t-18-26z" fill="#c98a4a" ${c2()}/><path d="M178 330h16l6 12h-28z" fill="#a4683a" ${c2()}/><g class="buhur" fill="none" stroke="#f3ead8" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M180 296q-12-18 2-34t-2-32"/><path d="M194 296q12-16-2-30t4-28"/></g>`,
          -48,
        ),
      dut: () =>
        avucta(
          `<g class="dikili"><path d="M160 300h54l-7 30h-40z" fill="#c98a4a" ${c2()}/><path d="M160 300q4-26 22-20 8-18 22-2 16 2 10 22z" fill="#5f9a4c" ${c2()}/><path d="M172 292l8-8M192 292l6-12" stroke="#2f5a34" stroke-width="2.400"/></g>`,
          -38,
        ),
      ney: () =>
        `<g class="dikili" transform="rotate(52 186 290)"><path d="M186 330V130" stroke="${INK}" stroke-width="13"/><path d="M186 328V132" stroke="#e0b562" stroke-width="8"/><path d="M182 160h8M182 196h8M182 232h8M182 268h8M182 304h8" stroke="#a4683a" stroke-width="3"/><path d="M180 122h12v14h-12z" fill="#3a2a30" ${c2(2)}/></g>`,
      tesbih: () =>
        `<g fill="#7a2018" ${c2(1.6)}>${Array.from({ length: 12 }, (_, i) => `<circle cx="${n1(188 + 14 * S(i * 0.524))}" cy="${n1(318 + 24 * Math.cos(i * 0.524))}" r="5"/>`).join('')}</g>`,
    };

  // ——— KİŞİLER ——— yüz tarifi portrelerle aynı, sahnede de aynı kişi olduğu belli olsun
  const g_ = () => window.AVLU.parca;
  const GIYSI = {
    yelek: (a, b, c = '#5d6b4a') => YELEK(a, b) + g_().SALVAR(c),
    kaftan: (a, b = '#f3ead8', c = '#e0a92e') => KAFTAN(a, b, c),
    post: (a = '#8a5a34', b = '#8f5530') => POST(a) + ETEK(b),
    onluk: (a = '#efe6d2', b = '#8f5530') =>
      YELEK(a, b) + g_().SALVAR('#5d6b4a') + `<path d="M112 326h76l10 120q-48 16-96 0z" fill="#b57b45" ${cz(2.6)}/>`,
  };
  const yuzlu = (y, o = {}) => {
    const g = yuzRenk(y);
    return g_().kisi({
      ten: y.deri,
      kol: o.kol || g,
      govde:
        o.govde ||
        (y.yazma
          ? GIYSI.yelek(g, g === '#b5352a' ? '#1f5a52' : '#7a2018', '#c98a4a')
          : y.post
            ? GIYSI.post()
            : y.tac
              ? GIYSI.kaftan(g)
              : GIYSI.yelek(g, '#8a5a34')),
      yuz: yuzBas(y, 1),
      el: o.el ? EL[o.el]() : '',
      halka: o.halka ?? (y.post ? 1 : 0),
      // tarifte ayakkabı yazmıyorsa kılığına göre
      ay: o.ay || (y.yazma ? 'nakis' : y.tac ? 'mest' : 'carik'),
    });
  };
  const D_ = id => DOST_[id].yuz,
    H_ = id => window.HATIR[id].yuz;
  // Toplulukların yüzleri
  const YUZLER = {
    avsar: { deri: '#c98a5e', sakal: '#4a3428', baslik: 'avsar' },
    avsarkadin: { deri: '#d9a47c', baslik: 'avsarkadin' },
    avsarnine: { deri: '#c98a5e', sac: '#e8e2da', baslik: 'avsarkadin' },
    barak: { deri: '#b5764a', sac: '#2b1526', biyik: 1, baslik: 'barak' },
    barakkadin: { deri: '#c98a5e', baslik: 'barakkadin' },
    nus: { deri: '#cf9468', sakal: '#f1ece2', baslik: 'nus' },
    nuskadin: { deri: '#dba67a', baslik: 'nuskadin' },
    ermenikadin: { deri: '#e0ae82', baslik: 'ermenikadin' },
    ermenikiz: { deri: '#e6b48c', baslik: 'ermenikiz' },
    mevlevi: { deri: '#d9a47c', sakal: '#6a4a34', baslik: 'mevlevi' },
    neyzen: { deri: '#c98a5e', sakal: '#e8e2da', baslik: 'mevlevi' },
    mevcan: { deri: '#e0ae82', sac: '#3a2420', baslik: 'mevlevi' },
    divane: { deri: '#c98a5e', kassiz: 1, baslik: 'mevlevi' },
  };
  // Mevlevî tennuresi: beli dar, eteği geniş; üstünde kolları uzun kara hırka ya da kısa destegül
  const TENNURE = (hirka, etek = '#fdf6e8') =>
    `<path d="M104 316q46 14 92 0 10 96 48 178-96 32-188 0 38-82 48-178z" fill="${etek}" ${cz()}/><path d="M116 334q-10 90-38 162M136 338q-6 90-18 168M164 338q6 90 18 168M184 334q10 90 38 162" fill="none" stroke="#b9a99a" stroke-width="2.800"/><path d="M98 172q52-20 104 0 12 66 8 150-60 18-120 0-4-84 8-150z" fill="${hirka || etek}" ${cz()}/><path d="M134 164l16 34 16-34v154h-32z" fill="#fdf6e8" ${cz(2.4)}/><path d="M94 306q56 18 112 0l2 20q-58 18-116 0z" fill="#3a2a30" ${cz(2.4)}/>`;
  const HIRKA = c =>
    [1, -1]
      .map(
        q =>
          `<g transform="translate(150 0) scale(${q} 1)"><path d="M20 164q42 0 54 24 14 130 18 262-20 14-44 8 4-150-28-294z" fill="${c}" ${cz()}/><path d="M66 210q10 110 12 232" fill="none" stroke="${koyu(c, 0.35)}" stroke-width="2.600"/></g>`,
      )
      .join('');
  // omuzdan inen aba ya da kepenek, ve bellerindeki çizgili önbez
  const ABA = (c, k, y, cizgili = 0) =>
    [1, -1]
      .map(
        q =>
          `<g transform="translate(150 0) scale(${q} 1)"><path d="M26 166q44 0 60 40 10 ${y - 330} 6 ${y - 200}-26 14-58 4 4-${y - 230}-8-${y - 160}z" fill="${c}" ${cz()}/>${
            cizgili
              ? `<path d="M50 176Q60 260 52 ${y + 6}M70 188Q80 280 74 ${y + 4}" fill="none" stroke="${k}" stroke-width="7"/>`
              : `<path d="M37 ${y - 34}l8-9 8 9 8-9 8 9 8-9 8 8" fill="none" stroke="${k}" stroke-width="5"/><path d="M46 200q14 40 12 90" fill="none" stroke="${koyu(c, 0.3)}" stroke-width="2.600"/>`
          }</g>`,
      )
      .join('');
  const ONBEZ = r =>
    `<path d="M112 336h76l12 132q-50 16-100 0z" fill="${r[0]}" ${cz(2.6)}/><path d="M108 372q42 9 84 0M103 428q47 12 94 0" stroke="${r[1]}" stroke-width="12" fill="none"/><path d="M106 400l9-8 9 10 9-10 9 11 9-11 9 11 9-11 9 10 9-10 7 7" stroke="${r[3]}" stroke-width="4.500" fill="none"/><path d="M101 452q49 13 98 0" stroke="${r[2]}" stroke-width="7" fill="none"/>`;
  // Saray kavuğu: yüksek külah, çevresinde kalın tülbent. tas: önünde sorguç
  const KAVUK = (c, tas) =>
    `<path d="M112 20Q112-62 150-72 188-62 188 20z" fill="${c}" ${cz()}/><path d="M122-30q28-12 56 0" stroke="${koyu(c, 0.35)}" stroke-width="3.4" fill="none"/><path d="M96 60Q76 4 110 0q40-14 80 0 34 4 14 60-54-20-108 0z" fill="#fdf6e8" ${cz()}/><path d="M94 42q48-42 108-32M104 54q50-34 104-28" fill="none" stroke="#b9a99a" stroke-width="2.8"/>${tas ? `<path d="M150 2q-10-26 2-44 12 20-2 44z" fill="#f3ead8" ${cz(2.4)}/><circle cx="150" cy="10" r="8" fill="#1f7a5a" ${cz(2.4)}/>` : ''}`;
  // kısa tarif: [yüz, giysi seçenekleri]
  const T = {
    durmus: () =>
      yuzlu(D_('durmus'), {
        ay: 'cizme #5f3a24',
        kol: '#b5352a',
        govde: GIYSI.yelek('#b5352a', '#5f3a24', '#3d4a5a'),
        el: 'kilic',
      }),
    gulbahar: () =>
      yuzlu(D_('gulbahar'), {
        ay: 'nakis #8f5530 #efe6d2 #1f5a52',
        kol: '#c9463a',
        govde: GIYSI.yelek('#c9463a', '#1f5a52', '#c98a4a'),
        el: 'kepce',
      }),
    mirza: () => yuzlu(D_('mirza'), { ay: 'mest', kol: '#2f8f9a', govde: GIYSI.kaftan('#2f8f9a'), el: 'kitap' }),
    saban: () =>
      yuzlu(D_('saban'), {
        ay: 'carik',
        kol: '#e0a92e',
        govde: GIYSI.yelek('#e0a92e', '#8f5530', '#7a5bb0'),
        el: 'cuval',
      }),
    ayici_: () => yuzlu(D_('ayici'), { kol: '#5a3420', govde: KILIK.ayici.govde(), halka: 1 }),
    kadi_: () =>
      yuzlu(H_('kadi'), { ay: 'mest', kol: '#6b2440', govde: GIYSI.kaftan('#6b2440', '#e0a92e'), el: 'kitap' }),
    bekci: () =>
      yuzlu(H_('bekci'), {
        ay: 'yemeni #2a2230',
        kol: '#0e4b52',
        govde: GIYSI.yelek('#0e4b52', '#5f3a24', '#5d4a3a'),
        el: 'mizrak',
      }),
    kahya: () =>
      yuzlu(H_('kahya'), { ay: 'yemeni #e0a92e', kol: '#7d4a88', govde: GIYSI.kaftan('#7d4a88'), el: 'kagit' }),
    bezirgan: () =>
      yuzlu(H_('bezirgan'), {
        ay: 'yemeni #1f5a52',
        kol: '#8e1d16',
        govde: GIYSI.kaftan('#8e1d16', '#e0a92e'),
        el: 'cuval',
      }),
    subasi: () =>
      yuzlu(H_('subasi'), {
        ay: 'cizme #e0a92e',
        kol: '#1f4e8c',
        govde: GIYSI.yelek('#1f4e8c', '#c22f25', '#3a2a24'),
        el: 'kilic',
      }),
    emin: () => yuzlu(H_('emin'), { ay: 'mest', kol: '#1f4e8c', govde: GIYSI.kaftan('#1f4e8c'), el: 'kagit' }),
    ulak: () =>
      yuzlu(
        { deri: '#d59a6c', sac: '#2b1526', biyik: 1, kulah: '#c9302a' },
        { ay: 'cizme #5f3a24', kol: '#1f5a52', govde: GIYSI.yelek('#1f5a52', '#e0a92e', '#8e1d16'), el: 'mektup' },
      ),
    katip: () =>
      g_().kisi({
        ay: 'mest',
        ten: '#e0ae82',
        kol: '#7d4a88',
        govde: GIYSI.kaftan('#7d4a88', '#f3ead8', '#e0a92e'),
        b: { biyik: '#3a2420', kas: '#3a2420', cizgi: 1 },
        bas: KAVUK('#1f4e8c'),
        el: EL.kitap(),
      }),
    // Saray mollası: kaşı uzamış dervişin kendisi
    mollam: () =>
      g_().kisi({
        ay: 'mest',
        kol: '#1f5a52',
        govde: GIYSI.kaftan('#1f5a52', '#fdf6e8', '#e0a92e'),
        b: { sakal: '#4a3428', kas: '#2b1526' },
        bas: KAVUK('#c9302a', 1),
      }),
    kocakari: () =>
      yuzlu(H_('kocakari'), {
        ay: 'nakis #5f3a24 #cfc8be #7a2018',
        kol: '#6b4630',
        govde: GIYSI.yelek('#6b4630', '#7a2018', '#4a5560'),
        el: 'kepce',
      }),
    coban: () =>
      yuzlu(H_('coban'), {
        ay: 'carik',
        kol: '#efe6d2',
        govde: GIYSI.kaftan('#e8dcc0', '#c9a878', '#8a5a34'),
        el: 'degnek',
      }),
    kayikci: () =>
      yuzlu(H_('kayikci'), {
        ay: 'yemeni #8f5530',
        kol: '#efe6d2',
        govde: GIYSI.yelek('#efe6d2', '#2f8f9a', '#1f4e8c'),
        el: 'kurek',
      }),
    kervan: () =>
      yuzlu(H_('kervan'), {
        ay: 'cizme #8f5530',
        kol: '#a4683a',
        govde: GIYSI.kaftan('#a4683a', '#1f7a45'),
        el: 'asa',
      }),
    hubyar: () =>
      yuzlu(H_('hubyar'), { ay: 'carik', kol: '#efe6d2', govde: GIYSI.yelek('#efe6d2', '#5f3a24'), el: 'balta' }),
    molla_: () =>
      yuzlu(H_('molla'), {
        ay: 'mest #1f4e8c',
        kol: '#3d5a4a',
        govde: GIYSI.kaftan('#3d5a4a', '#f3ead8', '#c9bba8'),
        el: 'kitap',
      }),
    ihtiyar: () =>
      yuzlu(
        { deri: '#cf9468', sakal: '#f1ece2', tac: '#fdf6e8' },
        { ay: 'yemeni #8f5530', kol: '#6b8a7a', govde: GIYSI.kaftan('#6b8a7a'), el: 'degnek' },
      ),
    nine: () =>
      yuzlu(
        { deri: '#c98a5e', sac: '#e8e2da', yazma: '#efe6d2' },
        {
          ay: 'nakis #5f3a24 #cfc8be #7a5bb0',
          kol: '#7a5bb0',
          govde: GIYSI.yelek('#7a5bb0', '#5a3420', '#4a5560'),
          el: 'degnek',
        },
      ),
    kiz: () =>
      yuzlu(
        { deri: '#e6b48c', sac: '#5a3420', yazma: '#f0bd3a' },
        { ay: 'nakis #c9463a #fdf6e8 #2f8f9a', kol: '#2f8f9a', govde: GIYSI.yelek('#2f8f9a', '#c9463a', '#dc93a4') },
      ),
    genc: () =>
      yuzlu(
        { deri: '#dda277', sac: '#2b1526', kulah: '#c9463a' },
        { ay: 'yemeni', kol: '#efe6d2', govde: GIYSI.yelek('#efe6d2', '#1f5a52', '#8a5a34') },
      ),
    usta: () =>
      yuzlu(
        { deri: '#d59a6c', sac: '#4a3428', biyik: 1, bas: '#8e1d16' },
        { ay: 'yemeni #8f5530', kol: '#efe6d2', govde: GIYSI.onluk(), el: 'cekic' },
      ),
    demirci: () =>
      yuzlu(
        { deri: '#b5653f', sac: '#1f181b', biyik: 1, bas: '#3a2a24' },
        { ay: 'yemeni #3a2a24', kol: '#7d7466', govde: GIYSI.onluk('#7d7466', '#3a2a24'), el: 'cekic' },
      ),
    oduncu: () =>
      yuzlu(
        { deri: '#c98a5e', sakal: '#5a3420', kulah: '#1f5a45' },
        { ay: 'carik', kol: '#8a5a34', govde: GIYSI.yelek('#8a5a34', '#3d5a4a', '#5d4a3a'), el: 'balta' },
      ),
    ermeni: () =>
      yuzlu(
        { deri: '#d9a47c', sakal: '#a8a098', kulah: '#4a3a4a' },
        { ay: 'yemeni #2a2230', kol: '#6b6478', govde: GIYSI.onluk('#6b6478', '#4a3a4a'), el: 'cekic' },
      ),
    kesis: () =>
      yuzlu(
        { deri: '#dda277', sakal: '#4a4a4a', kulah: '#2a2430' },
        {
          ay: 'yemeni #2a2230 #4a4552',
          kol: '#3a3444',
          govde: GIYSI.kaftan('#3a3444', '#1f1a26', '#8b98a3'),
          el: 'tesbih',
        },
      ),
    cellat: () =>
      yuzlu(
        { deri: '#c98a5e', sac: '#1f181b', biyik: 1, bas: '#1f181b' },
        { ay: 'cizme #2a2230', kol: '#5a1f1a', govde: GIYSI.kaftan('#5a1f1a', '#2a1a18', '#8b98a3') },
      ),
    bey: () =>
      yuzlu(
        { deri: '#e0ae82', sakal: '#4a3428', tac: '#e0a92e' },
        { ay: 'cizme #e0a92e', kol: '#8e1d16', govde: GIYSI.kaftan('#8e1d16', '#f3ead8') },
      ),
    asker: () =>
      yuzlu(
        { deri: '#d59a6c', sac: '#2b1526', biyik: 1, bas: '#1f7a45' },
        { ay: 'cizme #c9302a', kol: '#c9302a', govde: GIYSI.yelek('#c9302a', '#3d4a5a', '#1f4e8c'), el: 'mizrak' },
      ),
    sipahi: () =>
      yuzlu(
        { deri: '#c98a5e', sakal: '#2b1526', bas: '#8f5530' },
        { ay: 'cizme #5f3a24', kol: '#5f3a24', govde: GIYSI.yelek('#5f3a24', '#8b98a3', '#3d4a5a'), el: 'kilic' },
      ),
    // konağından atılan ağa ve kaçan gelin: ikisinin de yazısında ayağı çıplak
    agayalin: () =>
      yuzlu(
        { deri: '#e0ae82', sakal: '#4a3428', tac: '#e0a92e' },
        { ay: 'yalin #e0ae82', kol: '#8e1d16', govde: GIYSI.kaftan('#8e1d16', '#f3ead8') },
      ),
    gelin: () =>
      yuzlu(
        { deri: '#e6b48c', sac: '#5a3420', yazma: '#c9302a' },
        { ay: 'yalin #e6b48c', kol: '#c9463a', govde: GIYSI.yelek('#c9463a', '#8e1d16', '#dc93a4') },
      ),
    // atı alınan ulak: yaya kalmış, ayakları bezle sarılı
    atsiz: () =>
      yuzlu(
        { deri: '#d59a6c', sac: '#2b1526', biyik: 1, kulah: '#c9302a' },
        { ay: 'bez', kol: '#1f5a52', govde: GIYSI.yelek('#1f5a52', '#8a5a34', '#5d4a3a') },
      ),
    seyh: () =>
      yuzlu(
        { deri: '#d59a6c', sakal: '#f7f3ea', tac: '#1f7a45' },
        { ay: 'mest', kol: '#efe6d2', govde: GIYSI.kaftan('#efe6d2', '#1f7a45'), el: 'tesbih' },
      ),
    abdal: () =>
      yuzlu(
        { deri: '#cf9468', sakal: '#6b4630', kulah: '#efe6d2', post: 1 },
        { kol: '#cf9468', govde: GIYSI.post('#6b4630', '#4f8a4c'), el: 'asa' },
      ),
    meczup: () =>
      g_().kisi({
        ten: '#d9a47c',
        kol: '#d9a47c',
        govde: GIYSI.post('#a4683a', '#c9463a'),
        halka: 1,
        yuz: basCiz({ ten: '#d9a47c', kupe: 1, cizgi: 1 }),
        bas: '<path d="M124 62q9-5 18 0M158 62q9-5 18 0" fill="none" stroke="#c22f25" stroke-width="3" stroke-linecap="round"/>',
        el: '',
      }),
    hafiye: () =>
      yuzlu(
        { deri: '#d9a47c', sac: '#3a2a24', biyik: 1, bas: '#4a5560' },
        {
          ay: 'yemeni #2a2230 #8b98a3',
          kol: '#4a5560',
          govde: GIYSI.kaftan('#4a5560', '#2a3038', '#8b98a3'),
          el: 'fener',
        },
      ),
    odulcu: () => yuzlu({ deri: '#dda277', sac: '#4a3428', biyik: 1, bas: '#1f4e8c' }, { ay: 'yemeni', el: 'tepsi' }),
    lohusa: () =>
      yuzlu(
        { deri: '#e3b48c', sac: '#5a3420', yazma: '#dc93a4' },
        {
          ay: 'nakis #dc93a4 #fdf6e8 #c9463a',
          kol: '#1f5a52',
          govde: GIYSI.yelek('#1f5a52', '#c9463a', '#7a5bb0'),
          el: 'cocuk',
        },
      ),
    asik_dertli: () =>
      yuzlu(
        { deri: '#cf9468', sakal: '#e8e2da', kulah: '#8f5530' },
        { ay: 'carik', kol: '#7a5bb0', govde: GIYSI.kaftan('#7a5bb0', '#f3ead8'), el: 'saz' },
      ),
    asik_zohre: () =>
      yuzlu(
        { deri: '#d59a6c', sac: '#2b1526', yazma: '#c9302a' },
        { ay: 'nakis', kol: '#1f7a6a', govde: GIYSI.yelek('#1f7a6a', '#7a2018', '#c98a4a'), el: 'saz' },
      ),
    asik_veli: () =>
      yuzlu(
        { deri: '#b5764a', sakal: '#4a3428', tac: '#efe6d2' },
        { ay: 'yemeni #8f5530', kol: '#3d5a4a', govde: GIYSI.kaftan('#3d5a4a', '#f3ead8', '#e0a92e'), el: 'saz' },
      ),
    hayalci: () =>
      yuzlu(
        { deri: '#a4683a', sac: '#1f181b', biyik: 1, bas: '#e0a92e' },
        { ay: 'yemeni #e0a92e', kol: '#8e1d16', govde: GIYSI.kaftan('#8e1d16', '#1f5a52', '#e0a92e'), el: 'fener' },
      ),
    oduncukadin: () =>
      yuzlu(
        { deri: '#d9a47c', sac: '#3a2420', yazma: '#c9463a' },
        { ay: 'carik', kol: '#1f4e8c', govde: GIYSI.yelek('#1f4e8c', '#e0a92e', '#5d6b4a'), el: 'odun' },
      ),
    harabi: () =>
      g_().kisi({
        ay: 'potin #1f181b #1f2f5c',
        ten: '#e0ae82',
        kol: '#1f2f5c',
        govde: GIYSI.kaftan('#1f2f5c', '#f3ead8'),
        yuz: basCiz({ ten: '#e0ae82', biyik: '#2a1a18', kas: '#2a1a18', kupe: 0 }),
        bas: `<path d="M108 52q-4-46 42-48 46 2 42 48-42-14-84 0z" fill="#1f2f5c" ${cz()}/><path d="M106 50q44-18 90 0l12 12q-54-16-106 0z" fill="#131d3a" ${cz()}/><circle cx="150" cy="26" r="6" fill="#e0a92e"/>`,
        el: EL.kagit(),
      }),
    // Mevlevîler
    mevlevi: () => yuzlu(YUZLER.mevlevi, { ay: 'mest #2f2630', kol: '#3a3440', govde: TENNURE('') + HIRKA('#3a3440') }),
    neyzen: () =>
      yuzlu(YUZLER.neyzen, { ay: 'mest #2f2630', kol: '#7a4a30', govde: TENNURE('') + HIRKA('#7a4a30'), el: 'ney' }),
    mevcan: () => yuzlu(YUZLER.mevcan, { ay: 'mest #8f5530', kol: '#1f6a68', govde: TENNURE('#1f6a68'), el: 'kepce' }),
    divane: () =>
      yuzlu(YUZLER.divane, { kol: '#c98a5e', govde: GIYSI.post('#8a5a34', '#1f6a68'), el: 'degnek', halka: 1 }),
    // Maraş ve Antakya’nın toplulukları: başlık BASLIK’ta, giysi burada
    avsar: () =>
      yuzlu(YUZLER.avsar, {
        ay: 'carik',
        kol: '#e8dcc0',
        govde: GIYSI.yelek('#efe6d2', '#7a2018', '#3d4a5a') + ABA('#e8dcc0', '#b5352a', 430),
        el: 'degnek',
      }),
    avsarkadin: () =>
      yuzlu(YUZLER.avsarkadin, {
        ay: 'nakis #c22f25 #fdf6e8 #1f5a52',
        kol: '#b5352a',
        govde: GIYSI.kaftan('#b5352a', '#f3ead8') + ONBEZ(['#1f5a52', '#e0a92e', '#c22f25', '#2f6fa8']),
        el: 'kepce',
      }),
    avsarnine: () =>
      yuzlu(YUZLER.avsarnine, {
        ay: 'nakis #5f3a24 #efe6d2 #7a2018',
        kol: '#5a3a5a',
        govde: GIYSI.kaftan('#5a3a5a', '#f3ead8', '#c98a4a') + ONBEZ(['#7a2018', '#e0a92e', '#3d4a5a', '#c98a4a']),
        el: 'degnek',
      }),
    barak: () =>
      yuzlu(YUZLER.barak, {
        ay: 'cizme #b5352a',
        kol: '#f3ead8',
        govde: GIYSI.kaftan('#f3ead8', '#fdf6e8', '#b5352a') + ABA('#8a5a34', '#f3ead8', 400, 1),
        el: 'tesbih',
      }),
    barakkadin: () =>
      yuzlu(YUZLER.barakkadin, {
        ay: 'yemeni #c22f25 #4a2f6b',
        kol: '#a8437a',
        govde: GIYSI.kaftan('#a8437a', '#2a2036', '#dfe7ec') + ONBEZ(['#2a2036', '#4a2f6b', '#2a2036', '#dfe7ec']),
        el: 'testi',
      }),
    nus: () =>
      yuzlu(YUZLER.nus, {
        ay: 'yemeni #8f5530 #fdf6e8',
        kol: '#fdf6e8',
        govde: GIYSI.kaftan('#fdf6e8', '#cfe6d6', '#2f8a63') + ABA('#6f9a86', '#fdf6e8', 380),
        el: 'degnek',
      }),
    nuskadin: () =>
      yuzlu(YUZLER.nuskadin, {
        ay: 'nakis #2f6fa8 #fdf6e8 #2f8a63',
        kol: '#2f6fa8',
        govde: GIYSI.kaftan('#2f6fa8', '#fdf6e8', '#2f8a63') + ONBEZ(['#fdf6e8', '#2f8a63', '#fdf6e8', '#e0a92e']),
        el: 'buhur',
      }),
    ermenikadin: () =>
      yuzlu(YUZLER.ermenikadin, {
        ay: 'nakis #2a2230 #fdf6e8 #8e1d3a',
        kol: '#6b2440',
        govde: GIYSI.kaftan('#6b2440', '#efe6d2', '#c9d2d8') + ONBEZ(['#fdf6e8', '#c22f25', '#fdf6e8', '#1f5a52']),
        el: 'kepce',
      }),
    ermenikiz: () =>
      yuzlu(YUZLER.ermenikiz, {
        ay: 'nakis #2a2230 #fdf6e8 #e0a92e',
        kol: '#fdf6e8',
        govde: GIYSI.kaftan('#c98a4a', '#fdf6e8', '#8e1d3a') + ONBEZ(['#8e1d3a', '#f0bd3a', '#8e1d3a', '#fdf6e8']),
        el: 'dut',
      }),
  };
  const BOYU = {
      mevcan: 0.94,
      cocuk: 0.64,
      kiz: 0.86,
      genc: 0.94,
      gelin: 0.86,
      ermenikiz: 0.88,
      avsarnine: 0.95,
      cocuk2: 0.58,
    },
    HAYV = { geyik: 0.86, 'köpek': 0.84, 'ayı': 0.92, kurt: 0.9 };
  const ciziv = t => (T[t] ? T[t]() : window.AVLU.KIM[t === 'cocuk2' ? 'cocuk' : t].c());

  // ——— KART KART KİM GELİR ——— '+' önce kartın kendi kişisi gelir, sonra yazılan. '-' kimse gelmez
  const KART = {};
  for (const s of `yuf:bey,tuccar ayna:tuccar sinif:molla,koylu keskul:kadin,koylu mecmua:ihtiyar ayi:koylu,ayı tefeci:+koylu kukla:usta,cocuk tartici:ihtiyar,bezirgan esir:tuccar,cocuk w_comlek:usta cuma:+koylu kahin:kadin,cocuk tahrir:+nine subasi:+asker caesar:ermeni kesim:+koylu kul:yeniceri hamam:genc cellat:cellat munazara:+genc subasi2:+ w_borek:odulcu w_zahid:molla,cocuk
sofra:kadin,koylu kopek:köpek muhtar:koylu,komsu siraz:ihtiyar dugun:kadin,komsu imece:+cocuk yanik:kiz kurak:molla,koylu dogum:kadin imamborc:molla kocakari2:+cocuk w_sahte:seyh,koylu w_vaiz:molla,koylu w_is:koylu,kahya kervan:+tuccar catal:abdal,hurufi ulak:asker gazi:ihtiyar eskiya:sipahi beka:abdal surgun:koylu,lohusa dilsiz:cocuk kervan2:+tuccar w_uyuyan:abdal w_kosk:ihtiyar
geyik:geyik tavk:demirci elif:abdal,nefirci yalniz:- dis:abdal mevcut:abdal hulul:kadin aslan:sair kartal:+ coban2:+köpek ari:- w_dis:ihtiyar gecit:+ yikan:- degirmen:usta fena:- agabogul:koylu,komsu balikci:+ kayikci2:+koylu niksari:ihtiyar danisment:cocuk huruf:genc caput:kadin turbedar:ihtiyar
m_cit:+koylu m_ambar:+kadin m_kopru:+kadin m_mera:+coban m_golge:+ m_kira:+ihtiyar m_tohum:+koylu m_senet:+ m_dilsizkoy:+cocuk teftis:+asker isyan:koylu,sipahi teftis2:+molla teftis3:+ isyan2:koylu,kadin isyan3:bey isyan_yg:asker,koylu isyan_yo:kadin,koylu isyan_yt:koylu,kadin bast_meczup:koylu bast_gazi:bey bast_hurufi:- bast_sair:bey bast_nefirci:- bast_baci:bey bast_ayici:-
y_bakir:demirci y_yazma:kadin,tuccar y_kopru:usta y_ana:koylu y_orman:oduncu y_tahta:oduncu,koylu y_cati:+ y_sal:kayikci y_kaplica:bey,köpek y_asma:lohusa y_burc:yeniceri y_medrese:+genc y_ruya:ihtiyar y_sis:abdal y_bag:ermeni y_ova:+koylu y_dehliz:ihtiyar y_el:sipahi y_kovuk:sipahi y_zindan:- y_panayir:tuccar,cocuk y_deve:- y_kurt:kurt,koylu y_kar:tuccar,kadin y_harami:sipahi
sv_oba:seyh sv_kis:kadin sv_pasa:bey,koylu sv_balik:ihtiyar sv_defter:kadin,komsu sv_kopru:ihtiyar sv_medrese:molla,genc kr_teber:ihtiyar,koylu kr_davul:bey,koylu kr_ahi:usta,cocuk kr_kuyu:molla kr_asik:koylu kr_comlek:usta an_sof:kadin,komsu an_lonca:bey,usta an_roman:demirci an_bayram:ihtiyar an_hisar:asker an_karasar:genc sg_mahya:seyh,nefirci sg_yetim:abdal,koylu sg_hashas:kadin sg_yunus:koylu sg_ulak:asker
dr_cem:seyh,kiz dr_asiret:koylu,coban dr_vank:kesis dr_bey:bey dr_goze:coban dr_yaban:oduncu dr_gecit:kadin,koylu el_tahtaci:oduncu el_kadin:oduncukadin el_gemi:molla el_duden:kayikci el_elma:tuccar el_batik:kayikci e_hayran:seyh,abdal e_harf:abdal,hurufi e_baskin:abdal,seyh e_uyku:- e_pir:seyh,abdal e_koylu:koylu,abdal e_atli:seyh,abdal e_sofu:molla,seyh
s_mec1:kadin s_mec2:abdal s_gaz1:sipahi s_gaz2:cocuk,cocuk2 s_hur1:bey s_hur2:molla s_sai1:bey s_sai2:oduncu s_nef1:- s_nef2:- s_bac1:tuccar s_bac2:kadin,komsu s_ayi1:koylu s_ayi2:bey esik_g1:ihtiyar,koylu esik_g2:coban esik_g3:sipahi,koylu esik_g4:nefirci,sipahi esik_t1:koylu esik_t2:abdal,seyh esik_t3:molla esik_t4:abdal esik_o1:cocuk esik_o2:kocakari esik_o3:koylu,kadin esik_o4:tahsildar
rg_cocuk:cocuk,cocuk2 rg_ana:kadin rg_dilekce:koylu,kadin rg_basi:ihtiyar rg_hain:sipahi rt_kavga:abdal,nefirci rt_adakci:bey,kadin rt_kopya:nefirci rt_vakif:bey rt_ayna:koylu ro_kasik:kadin,koylu ro_tembel:koylu ro_teklif:bezirgan ro_kacak:agayalin,cocuk ro_buyuk:genc,ihtiyar kv_gt:sipahi,abdal kv_go:sipahi,koylu kv_to:cocuk
d_seyh:seyh d_torba:seyh d_agac:- d_pazar:- d_sayvan:seyh d_geyik:- d_nemrud:- d_behlul:- d_sehir:- d_hesap:molla d_balik:- d_dukkan:- d_col:- d_uyan:- d_har1:harabi d_har2:harabi d_har3:harabi mk_tipi:- mk_ocak:kadin,cocuk mk_hizir:koylu mk_kurt:cocuk,cocuk2 mb_hidrellez:kadin,kiz mb_sel:koylu mb_goc:nine,tahsildar mb_leylek:koylu mg_osur:tahsildar,koylu mg_yaprak:molla mg_cebelu:sipahi,kadin mg_bag:ihtiyar,bey
hf_iz:hafiye hf_kilik:meczup hf_kagit:hafiye hf_yevmiye:hafiye eg_sofra:nine eg_kahya:kahya magara:sipahi,koylu magara3:cocuk tekeli:+ devir1:nefirci,hurufi devir2:seyh,abdal son:abdal,nefirci nusayri:ihtiyar w_mal:- sivas_var:coban sv_han:ihtiyar sv_kapi:koylu sv_banaz:cocuk kirsehir_var:abdal,seyh kr_kadincik:kadin,komsu kr_delik:ihtiyar,cocuk kr_malya:koylu ankara_var:- an_cubuk:coban an_ayas:koylu an_ahi:ihtiyar
seyitgazi_var:nefirci,abdal sg_suca:ihtiyar sg_uryan:ihtiyar sg_midas:coban sg_kutahya:asker dersim_var:oduncukadin dr_duvar:ihtiyar dr_firin:koylu dr_duzgun:ihtiyar elmali_var:- el_yanar:kadin el_kaya:coban el_yalinli:nine maras_var:avsarkadin,barakkadin mr_uyur:ihtiyar,köpek mr_duluk:coban mr_tas:cocuk,cocuk2 mr_agit:avsarnine,avsarkadin mr_sinir:avsar mr_kopek:köpek,barak mr_uzun:barak,tahsildar mr_ali:tuccar,asker mr_ors:demirci,sipahi mr_firat:kayikci mr_garkin:cocuk antakya_var:kayikci at_hizir:nuskadin,cocuk at_sutun:coban at_tunel:kayikci at_defne:oduncu at_cakil:kiz,nine at_ihtiyar:nus at_dolap:usta,ihtiyar at_tamga:tahsildar,ermeni at_corba:ermenikadin,ermeni at_dut:ermenikiz,tahsildar at_yilan:kayikci at_belen:koylu,genc konya_var:tuccar kn_sems:kadin,mevlevi kn_turbe:mevlevi kn_obruk:ihtiyar kn_ak:kesis,neyzen kn_post:seyh kn_kapi:mevlevi,mevcan kn_tahta:mevcan kn_cekic:usta,cocuk kn_divane:divane,abdal kn_ates:nine kn_su:kadin,kahya kn_gok:cocuk,cocuk2 kn_sille:kadin,tuccar`.split(
    /\s+/,
  )) {
    const i = s.indexOf(':');
    KART[s.slice(0, i)] = s.slice(i + 1);
  }
  const KIMDEN = { kadi: 'kadi_', molla: 'molla_' },
    DOSTTAN = { ayici: 'ayici_' };
  // kartın kadrosu: [anahtar, tip, hazır çizim]
  function kimler(k) {
    if (!k || k.pir) return [];
    if (k.cat) return k.cat.map(d => ['d:' + d, DOSTTAN[d] || d]);
    if (k.dost) return [['d:' + k.dost, DOSTTAN[k.dost] || k.dost]];
    if (k.gorev && k.yuz) return [['g:' + k.gorev, '', () => (T[k.yuz.kim] || (() => yuzlu(k.yuz)))()]];
    const q = KART[k.id] || k.kd,
      L = [];
    if (k.kim && (!q || q[0] === '+')) L.push(['k:' + k.kim, KIMDEN[k.kim] || k.kim]);
    if (q && q !== '-') for (const t of (q[0] === '+' ? q.slice(1) : q).split(',')) if (t) L.push([k.id + ':' + t, t]);
    return L;
  }

  // ——— HAYVAN ——— başı, kuyruğu, kulağı ayrı oynar. Kukla ile aynı dilden anlar
  const HD = { kafa: 0, kx: 0, cok: 0, zip: 0, sal: 0, kul: 0, kol: 0, agiz: 0, kuy: 0.35, don: 0 };
  const HJ = {
    ilgi: [[0, { kafa: -7, kul: 1, kuy: 0.8 }], [1.6]],
    koklar: [[0, { kafa: 24, kx: 4, kuy: 0.5 }], [1.8, { kafa: 12 }], [2.3]],
    hopla: [[0, { zip: 1, kuy: 1.4, kafa: -8, kul: 0.6 }], [1.5, { kuy: 1.2 }], [2.4]],
    sin: [[0, { cok: 1, kafa: 14, kul: -1, kuy: 0 }], [2.2, { kafa: 4, kul: -0.4, kuy: 0.2 }], [3]],
    havla: [[0, { kafa: -30, agiz: 1, kol: 1, kul: -0.7, kuy: 0.9 }], [2.1, { kafa: -6 }], [2.6]],
    sema: [[0, { sal: 1, kuy: 1.2, kol: 1, kafa: -6 }]],
    konus: [[0, { kafa: -12, agiz: 1, kuy: 1 }], [0.4, { kafa: 0 }], [0.6, { kafa: -12, agiz: 1, kuy: 1 }], [1]],
  };
  const HES = {
    kalp: 'ilgi',
    gul: 'hopla',
    cosku: 'hopla',
    selam: 'hopla',
    alkis: 'hopla',
    kork: 'sin',
    utan: 'sin',
    kiz: 'havla',
    sersem: 'sin',
    tasa: 'sin',
    nefir: 'havla',
    dusun: 'koklar',
  };
  class Hayvan {
    constructor(kok, o = {}) {
      this.kok = kok;
      this.o = o;
      const q = c => kok.querySelector(c);
      this.K = q('.h-kafa');
      this.Y = q('.h-kuyruk');
      this.B = q('.h-govde');
      this.U = q('.h-kulak');
      this.A = q('.h-agiz');
      this.L = [...kok.querySelectorAll('.h-kol')];
      this.B4 = [...kok.querySelectorAll('.h-bacak')];
      this.D4 = this.B4.map(e => e.querySelector('.h-alt'));
      this.G = q('.h-goz');
      this.P = [...kok.querySelectorAll('.h-pati')];
      kok.classList.add('hayvanli');
      this.t = Math.random() * 20;
      this.d = { ...HD };
      this.v = {};
      this.temel = {};
      this.poz = {};
      this.sira = [];
      this.bos = this.t + 2 + Math.random() * 4;
      this.f = 0;
      this.adg = 0;
      KUKLA.ekle(this);
      this.ciz();
    }
    durus() {
      return this;
    }
    birak() {
      this.sira = [];
      this.poz = {};
      return this;
    }
    konus() {
      this.oyna('konus');
      return this;
    }
    adim(f, g) {
      this.f = f;
      this.adg = g;
    }
    sil() {
      KUKLA.cikar(this);
    }
    oyna(j, ge = 0) {
      const L = HJ[HES[j] || j] || (typeof j === 'string' ? HJ.ilgi : null);
      if (!L || window.AZ) return this;
      this.sira = this.sira.filter(q => q[0] <= this.t + ge);
      for (const [t, m] of L) this.sira.push([this.t + ge + t, m || {}]);
      this.bos = this.t + ge + 5 + Math.random() * 6;
      return this;
    }
    ilerle(d) {
      this.t += d;
      while (this.sira.length && this.t >= this.sira[0][0]) this.poz = this.sira.shift()[1];
      if (!this.sira.length && this.t > this.bos) {
        this.bos = this.t + 5 + Math.random() * 7;
        if (!Object.keys(this.poz).length && !this.adg) this.oyna(ras(['ilgi', 'koklar', 'ilgi']));
      }
      const h = { ...HD, ...this.poz };
      for (const a in HD) {
        let v = this.v[a] || 0,
          x = this.d[a];
        const n = Math.ceil(d / 0.017);
        for (let i = 0; i < n; i++) {
          v += (((h[a] - x) * 90 - v * 15) * d) / n;
          x += (v * d) / n;
        }
        this.d[a] = x;
        this.v[a] = v;
      }
      this.ciz();
    }
    ciz() {
      const m = this.d,
        t = this.t,
        o = this.o.tur,
        P = o === 'geyik' ? [104, 60] : o === 'ayı' ? [70, 46] : [88, 76],
        ne = S(t * 2.1),
        y = (e, s) => e?.setAttribute('transform', s),
        z = m.zip > 0.05 ? m.zip * 16 * Math.abs(S(t * 7)) : 0,
        sl = m.sal * S(t * 3.6),
        a = this.adg;
      y(
        this.kok.querySelector('.h-tum'),
        `translate(${n1(sl * 7)} ${n1(-z - a * 3 * Math.abs(S(this.f)))}) rotate(${n1(sl * 5 + (this.P.length ? a * 5 * S(this.f) : 0))} 70 160)`,
      );
      // ayı iki ayak üstünde yalpalar: ağırlık bir yana geçince öteki ayak kalkar
      this.P.forEach((e, i) => {
        const k = a * Math.max(0, (i ? -1 : 1) * S(this.f));
        y(
          e,
          `translate(${n1((i ? -1 : 1) * k * 3)} ${n1(-k * 10)}) rotate(${n1((i ? 1 : -1) * k * 9)} ${i ? 107 : 33} 160)`,
        );
      });
      y(
        this.B,
        `translate(0 ${n1(m.cok * 9)}) translate(70 160) scale(${(1 + 0.006 * ne).toFixed(3)} ${(1 + 0.014 * ne - 0.07 * m.cok).toFixed(3)}) translate(-70 -160)`,
      );
      y(
        this.K,
        `translate(${n1(m.kx)} ${n1(m.cok * 13 - ne * 1.3)}) rotate(${n1(m.kafa + 1.6 * S(t * 0.9) + sl * 5 + (m.agiz > 0.3 ? 2.4 * S(t * 13) : 0))} ${P[0]} ${P[1]})`,
      );
      const kp = o === 'geyik' ? [20, 58] : o === 'ayı' ? [20, 120] : [18, 82];
      y(
        this.Y,
        `translate(0 ${n1(m.cok * (9 + 0.07 * (160 - kp[1])))}) rotate(${n1((6 + 16 * m.kuy) * S(t * (3 + 6 * m.kuy)) - m.cok * 24)} ${kp[0]} ${kp[1]})`,
      );
      const kl = o === 'geyik' ? [114, 6] : [88, 44];
      y(this.U, `rotate(${n1(-m.kul * 14 + ((t * 0.37) % 1 < 0.05 ? 10 * S(t * 40) : 0))} ${kl[0]} ${kl[1]})`);
      if (this.A) this.A.style.opacity = m.agiz > 0.3 && S(t * 15) > -0.3 ? 1 : 0;
      if (this.G) y(this.G, t % 4.1 < 0.13 ? 'translate(0 0) scale(1 .1)' : '');
      if (this.G && t % 4.1 < 0.13) this.G.style.opacity = 0;
      else if (this.G) this.G.style.opacity = 1;
      this.L.forEach((e, i) =>
        y(
          e,
          `translate(0 ${n1(m.cok * 7)}) rotate(${n1((i ? -1 : 1) * (m.kol * (108 + 10 * S(t * 5 + i))))} ${i ? 110 : 30} 66)`,
        ),
      );
      // bacak öne giderken dizden bükülür, basarken düzelir
      this.B4.forEach((e, i) => {
        const q = i % 2 ? 1 : -1,
          f = this.f + (i > 1 ? 1 : 0),
          l = this.D4[i];
        const c = m.cok > 0.01 ? `translate(0 160) scale(1 ${(1 - 0.17 * m.cok).toFixed(3)}) translate(0 -160) ` : '';
        y(e, a ? `${c}rotate(${n1(q * 17 * S(f) * a)} ${e.dataset.x} ${e.dataset.y})` : c);
        y(l, a ? `rotate(${n1(Math.max(0, -q * Math.cos(f)) * 34 * a)} ${l.dataset.x} ${l.dataset.y})` : '');
      });
    }
  }
  const hayvanCiz = (t, o) =>
    `<g transform="scale(${o})"><g transform="translate(-70 -160)"><ellipse cx="72" cy="161" rx="66" ry="8" fill="#3a2a20" opacity=".28"/>${HAY[t]}</g></g>`;

  // ——— SAHNEDEKİLER ———
  let K = null,
    ark = null,
    on = null;
  const L = new Map();
  let sonAn = '',
    gor = true,
    sira = 0,
    sohbet = 0;
  const orta = $('orta');
  new IntersectionObserver(e => (gor = e[e.length - 1].isIntersecting)).observe(orta);
  const acik = () =>
    gor && $('giris').hidden && !window.INTRO?.acikMi() && !window.FINAL?.acikMi() && !window.ORTULU?.();
  const kap = () => {
    if (K?.isConnected) return K;
    K = document.createElementNS(NS, 'g');
    K.id = 'kadro';
    K.innerHTML = '<g></g><g></g>';
    $('dervis').before(K);
    [ark, on] = K.children;
    return K;
  };
  // geniş ekranda sahne sağa uzar; görünen sağ kenar
  const sag = () =>
    orta.clientHeight ? Math.max(1000, Math.min(1700, (orta.clientWidth / orta.clientHeight) * 460)) : 1000;
  class Oyuncu {
    constructor(key, tip, ciz, o) {
      this.key = key;
      this.tip = tip;
      this.hv = HAYV[tip] ? 1 : 0;
      this.boy = this.hv ? HAYV[tip] * 1.25 : 0.62 * (BOYU[tip] || 1);
      this.x = o.x;
      this.hedef = o.x;
      this.y = o.y || 439;
      this.kat = o.kat || 1;
      this.yon = o.yon || -1;
      this.f = Math.random() * 6;
      this.hz = 0;
      this.v = 0;
      this.giden = 0;
      const g = (this.g = document.createElementNS(NS, 'g'));
      g.classList.add('kisi_');
      g.innerHTML = this.hv ? hayvanCiz(tip, 1) : ciz();
      (o.arka ? ark : on).append(g);
      this.k = this.hv
        ? new Hayvan(g, { tur: tip === 'kurt' ? 'köpek' : tip, acik })
        : new KUKLA.Kukla(g, {
            acik,
            ...(KILIK[tip]
              ? { ten: KILIK[tip].ten, kol: KILIK[tip].kolRenk || KILIK[tip].ten, nefir: tip === 'nefirci' }
              : {}),
          });
      this.k.once = d => this.yuru(d);
      this.k.durus({ bak: 1 });
      this.koy();
    }
    koy() {
      const o = this.boy * this.kat,
        e = this.hv ? 1 : -1;
      this.g.setAttribute(
        'transform',
        this.hv
          ? `translate(${n1(this.x)} ${n1(this.y)}) scale(${(o * this.yon).toFixed(3)} ${o.toFixed(3)})`
          : `translate(${n1(this.x)} ${n1(this.y - (this.hz ? Math.abs(Math.cos(this.f)) * 7 * this.hz * o : 0))}) scale(${(o * this.yon).toFixed(3)} ${o.toFixed(3)}) translate(-150 -604)`,
      );
    }
    yer(x, o = {}) {
      this.y = o.y || 439;
      const kt = o.kat || 1;
      if (o.arka !== undefined) {
        const h = o.arka ? ark : on;
        if (this.g.parentNode !== h) h.append(this.g);
      }
      this.kat = kt;
      if (window.AZ || o.hemen) {
        this.x = this.hedef = x;
        this.hz = 0;
        this.koy();
        return this;
      }
      this.hedef = x;
      this.geri = o.geri;
      this.koy();
      return this;
    }
    yuru(d) {
      const u = this.hedef - this.x;
      if (Math.abs(u) <= 1) {
        if (this.hz) {
          this.hz = 0;
          this.v = 0;
          if (!this.hv) KUKLA.adimla(this.g, 0, 0);
          this.k.adim(0, 0);
          this.koy();
          this.geri = 0;
          this.varis?.();
          this.varis = null;
        }
        if (this.giden) this.sil();
        return;
      }
      this.hz = kis(Math.abs(u) / 50, 0.3);
      this.v = Math.min(this.v + d * 900, this.giden ? 380 : 300);
      const a = Math.min(Math.abs(u), this.v * this.hz * d);
      this.x += Math.sign(u) * a;
      if (!this.geri) this.yon = Math.sign(u);
      this.f += d * 8.5 * Math.max(0.5, this.hz) * (this.geri ? -1 : 1);
      if (!this.hv) KUKLA.adimla(this.g, this.f, this.hz);
      this.k.adim(this.f, this.hz);
      this.koy();
      if (Math.abs(this.hedef - this.x) <= 1) this.x = this.hedef;
      if (this.x === this.hedef) this.yon = this.don || this.yon;
    }
    bak(yon) {
      this.don = yon;
      if (!this.hz) {
        this.yon = yon;
        this.koy();
      }
      return this;
    }
    git() {
      this.giden = 1;
      L.delete(this.key);
      if (window.AZ || !acik()) return this.sil();
      this.k.birak().durus({});
      this.don = 0;
      this.geri = 0;
      this.hedef = sag() + 110;
      L.set('git' + ++sira, this);
      this.key = 'git' + sira;
    }
    sil() {
      L.delete(this.key);
      this.k.sil();
      this.g.remove();
    }
  }
  const bosalt = () => {
    for (const a of [...L.values()]) a.sil();
    L.clear();
  };
  // söz sırası: konuşan elini oynatır, ağzı kımıldar
  const soyle = (a, j, ge, sn = 2.4) => {
    if (!a || a.giden) return;
    a.k.oyna(j, ge);
    if (!a.hv)
      setTimeout(() => {
        if (L.has(a.key) && acik()) a.k.konus(sn);
      }, ge * 1000);
  };
  const sozden = x =>
    /(ağlı|utan|yere bak|yalvar)/.test(x)
      ? 'utan'
      : /(gülümsü|gülüyor|kahkaha|güldü)/.test(x)
        ? 'gul'
        : /(fısılda|alçak ses|kenara çek)/.test(x)
          ? 'fisil'
          : /(bağır|yüksek sesle|“[^”]*!”)/.test(x)
            ? 'kiz'
            : /“[^”]*\?”/.test(x)
              ? 'sor'
              : /“/.test(x)
                ? 'soyle'
                : 'bak';
  // yoldaşların yeri: kartta arkada, konakta ateş başında
  const KARTYER = [298, 72, 366, 20, 428],
    KONAKYER = [548, 640, 728, 812, 896],
    MECYER = [84, 276, 356, 494, 20];

  let sonO = null,
    ro = 0;
  new ResizeObserver(() => {
    if (!sonO || !$('giris').hidden) return;
    cancelAnimationFrame(ro);
    ro = requestAnimationFrame(() => ciz(sonO));
  }).observe(orta);
  function ciz(o) {
    sonO = o;
    if (!window.AVLU || (!window.DOST_ && typeof DOST_ === 'undefined')) return;
    const { S: s, k } = o,
      ne = o.ne,
      kartta = ne === 'kart' || ne === 'sonuc' || ne === 'bedel';
    kap();
    pirle(o);
    hayvanla(o);
    if (o.yeni || o.pir || ne === 'kap' || ne === 'son') {
      KABAK.bitir();
      bosalt();
      sonAn = '';
      return;
    }
    const an = o.kon + '|' + o.dus,
      yeniYer = !sonAn || sonAn.split('~')[0] !== an,
      evre = ne + (kartta ? s.kart : ''),
      yeniEvre = sonAn !== an + '~' + evre + '~' + s.adim;
    sonAn = an + '~' + evre + '~' + s.adim;
    const W = sag(),
      // esrar meclisi: herkes ateşin çevresine oturur, kabak elden ele dolaşır (kabak.js)
      kbk = kartta && !o.dus ? KABAK.tur(k, s, ne) : '',
      mec = kbk === 'meclis' || kbk === 'cila',
      anl = kartta && kbk !== 'ates' ? kimler(k) : [],
      dostlar =
        o.dus || (kartta && (k?.zn || k?.ack || k?.sry)) ? [] : s.dost.map(d => ['d:' + d.id, DOSTTAN[d.id] || d.id]),
      ist = new Map();
    if (kartta && s.kart === 'son' && dostlar.length) anl.length = 0;
    const ton = k?.kim && ne === 'kart' ? s.iz[k.kim]?.ton : '',
      gn = kis((W - 1000) / 420),
      nd = dostlar.filter(q => !anl.some(w => w[0] === q[0])).length,
      ax = o.dus ? 620 : 496 + gn * (130 + 34 * nd);
    anl.forEach((q, i) =>
      ist.set(q[0], { q, x: i ? ax + (HAYV[q[1]] ? 150 : 112) + gn * 34 : ax + (HAYV[q[1]] ? 20 : 0), ana: i ? 2 : 1 }),
    );
    if (mec) {
      // önde pir ile yanındaki; kapıda duran en sağda kalır
      let x = 436;
      for (const [key, p] of [...ist].sort(
        (a, b) => KABAK.ayakta(k, a[1].q[1], s, ne) - KABAK.ayakta(k, b[1].q[1], s, ne),
      )) {
        p.ayak = KABAK.ayakta(k, p.q[1], s, ne);
        p.x = p.ayak ? 690 : x;
        x += 124;
        ist.set(key, p);
      }
    }
    let i = 0;
    for (const q of dostlar) {
      if (ist.has(q[0])) continue;
      if (mec) {
        ist.set(q[0], { q, x: MECYER[i++], arka: 1, kat: 0.84, y: 420 });
        continue;
      }
      const y = kartta
        ? KARTYER[i] + gn * (i === 1 || i === 3 ? 0 : i === 0 ? 6 : i === 2 ? 28 : 46)
        : KONAKYER[i] + gn * i * 24;
      i++;
      ist.set(q[0], { q, x: y, arka: kartta ? 1 : 0, kat: kartta ? 0.82 : 0.94, y: kartta ? 424 : 437 });
    }
    for (const a of [...L.values()])
      if (!a.giden && !ist.has(a.key)) {
        if (yeniYer) a.sil();
        else a.git();
      }
    for (const [key, p] of ist) {
      let a = L.get(key);
      const dost = key[0] === 'd',
        yon = p.arka || (dost && !kartta && p.x < 300) ? 1 : -1;
      if (!a) {
        const uzak = dost ? p.x - 250 : !yeniYer && p.ana ? W + 90 : p.x;
        a = new Oyuncu(key, p.q[1], p.q[2] || (() => ciziv(p.q[1])), {
          x: window.AZ || !acik() || mec ? p.x : uzak,
          y: p.y,
          kat: p.kat,
          arka: p.arka,
          yon,
        });
        L.set(key, a);
        a.yer(p.x, { y: p.y, kat: p.kat, arka: p.arka });
      } else if (yeniYer && dost && !window.AZ) {
        a.x = p.x - 250;
        a.yer(p.x, { y: p.y, kat: p.kat, arka: p.arka });
      } else if (yeniEvre) a.yer(p.x, { y: p.y, kat: p.kat, arka: p.arka });
      else if (Math.abs(a.hedef - p.x - (a.ek || 0)) > 0.5) {
        const f = p.x + (a.ek || 0) - a.hedef;
        a.x += f;
        a.hedef += f;
        a.koy();
      }
      if (yeniEvre) a.ek = 0;
      if (mec && yeniEvre) a.yer(p.x, { y: p.y, kat: p.kat, arka: p.arka, hemen: 1 });
      a.asil = p;
      a.don = kartta && p.arka && p.x < (mec ? KABAK.ATESX : ax) ? 1 : -1;
      if (!kartta && dost) a.don = -1;
      if (!a.hz) a.bak(a.don);
    }
    if (kbk) {
      const H = [{ ad: 'D', x: 196, y: 438.7, s: 0.68, yon: 1, k: KUKLA.D }];
      if (mec)
        for (const [key, p] of ist) {
          const a = L.get(key);
          if (a && !a.hv && !p.ayak)
            H.push({ ad: key, x: p.x, y: a.y, s: a.boy * a.kat, yon: a.don, k: () => (L.get(key) === a ? a.k : null) });
        }
      KABAK.kur(kbk, sonAn, k.id, H, acik);
    } else KABAK.bitir();
    if (!yeniEvre || window.AZ) return;
    const D = KUKLA.D(),
      A = anl[0] && L.get(anl[0][0]),
      B = anl[1] && L.get(anl[1][0]),
      ds = [...L.values()].filter(a => a.key[0] === 'd' && a !== A && !a.giden);
    for (const a of L.values()) {
      if (!a.giden) a.k.birak().durus({ bak: 1, ...(BOYU[a.tip] < 0.7 ? { bak2: -1 } : {}) });
    }
    if (ne === 'kart' && A) {
      // mecliste söz, kabak dervişe geçince başlar
      const g = mec ? 3.6 : yeniYer ? 1 : 0.7;
      D?.durus({ bak: 1, ...(BOYU[A.tip] < 0.7 || A.hv ? { bak2: 1 } : {}) });
      if (ton) hatirla(A, ton, g, ax);
      else if (A.hv) A.k.oyna(k.id === 'kopek' ? 'kiz' : 'ilgi', g);
      else {
        soyle(A, kbk === 'kusak' ? 'goster' : sozden(k.x || ''), g + 0.3);
        B && (B.hv ? B.k.oyna('ilgi', g + 1) : B.k.oyna(ras(['bak', 'dusun', 'omuz']), g + 1.6));
      }
      // yoldaşlar sırayla akıl verir
      (o.mc || []).forEach((m, j) => {
        const a = L.get('d:' + m.id);
        if (a && a !== A) soyle(a, ras(['soyle', 'goster', 'fisil']), g + 3 + j * 2.6, 2);
      });
    } else if (ne === 'sonuc' && A) tepki(A, B, s.sonuc || {}, ds, D);
    else if (ne === 'sonuc') for (const a of ds) a.k.oyna(s.sonuc?.ok === false ? 'tasa' : 'gul', 0.6);
    else if (!kartta) {
      D?.durus({});
      sohbet = performance.now() + 5000;
    }
    // yoldaş küstüyse ya da sevindiyse belli eder
    if (ne === 'sonuc')
      for (const [id, v] of s.sonuc?.m || []) {
        const a = L.get('d:' + id);
        if (!a) continue;
        if (v > 0) a.k.birak().oyna('cosku', 1);
        else a.k.birak().durus({ on: [118, 246, -1, 0], ar: [176, 236, 1, 0], kas: -1, bak: -1, bas: 4 });
      }
  }
  // SENİ HATIRLAYANLAR: geçen sefer ne yaptıysan karşına öyle çıkar
  const KAVUSUK = { on: [118, 246, -1, 0], ar: [176, 236, 1, 0], kas: -1, bas: -3 };
  const kay_ = (a, x, o = {}) => {
    a.ek = (a.ek || 0) + x;
    a.yer(a.asil.x + a.ek, o);
  };
  function hatirla(a, ton, g, ax) {
    const k = a.k;
    if (ton === 'dost') {
      kay_(a, -46);
      k.durus({ bak: 1, gul: 0.25, kas: 0.4 });
      k.oyna('selam', g);
      soyle(a, 'kalp', g + 1.9);
    } else if (ton === 'dusman') {
      kay_(a, 70, { hemen: 1 });
      a.bak(1);
      k.durus({ ...KAVUSUK, bak: -0.9 });
      k.oyna([[0, { ...KAVUSUK, bak: -1, kas: -1.3 }], [1.6, { ...KAVUSUK, bak: 0.6, bas: -6 }], [3.4]], g + 0.8);
      setTimeout(
        () => {
          if (L.has(a.key)) k.konus(1.8);
        },
        (g + 1) * 1000,
      );
    } else if (ton === 'deli') {
      k.oyna('kork', g - 0.2);
      setTimeout(() => {
        if (L.has(a.key) && !a.giden) kay_(a, 96, { geri: 1 });
      }, g * 1000);
      soyle(a, 'hayir', g + 3);
      k.durus({ bak: 1, eg: -3, kas: 0.9, omz: 4 });
    } else if (ton === 'boyun') {
      k.durus({ bak: 1, bas: -5, gul: 0.3 });
      soyle(a, 'ac', g);
      k.oyna('gul', g + 2.4);
    } else {
      k.durus({ bak: 1, bas: -3, gul: 0.35 });
      soyle(a, 'goster', g);
      k.oyna('gul', g + 2.2);
    }
  }
  // SEÇİMDEN SONRA: karşındaki ne duyduysa onu yapar
  function tepki(a, b, r, ds, D) {
    const t = r.ton || 'dost',
      k = a.k,
      kac = x => kay_(a, x, { geri: 1 });
    D?.durus({ bak: 1 });
    if (a.hv) k.oyna(r.ok === false ? 'sin' : 'hopla', 0.3);
    else if (a.key[0] === 'd') {
      k.oyna(L.has(a.key) ? 'kalp' : 'utan', 0.4);
      k.oyna('gul', 2);
    } else if (t === 'dost') {
      k.durus({ bak: 1, gul: 0.25 });
      k.oyna('kalp', 0.4);
      soyle(a, ras(['gul', 'soyle']), 2, 1.6);
    } else if (t === 'deli') {
      k.oyna(ras(['kork', 'sersem']), 0.2);
      setTimeout(() => L.has(a.key) && !a.giden && kac(70), 300);
      k.durus({ bak: 1, kas: 1 });
    } else if (t === 'dusman') {
      if (r.ok) {
        k.oyna('kork', 0.2);
        setTimeout(() => L.has(a.key) && !a.giden && kac(60), 300);
        k.durus({ bak: 1, ...KAVUSUK, bas: 2 });
      } else {
        soyle(a, 'kiz', 0.3);
        k.durus({ ...KAVUSUK, bak: 1 });
      }
    } else if (t === 'boyun') {
      k.durus({ bak: 1, bas: -4, gul: 0.3 });
      soyle(a, 'ac', 0.4);
      k.oyna('gul', 2.4);
    } else {
      soyle(a, 'gul', 0.3, 1.6);
      k.oyna('omuz', 2.3);
    }
    if (b)
      b.k.oyna(
        b.hv
          ? 'ilgi'
          : t === 'galip'
            ? 'tasa'
            : t === 'deli'
              ? 'gul'
              : t === 'dusman'
                ? r.ok
                  ? 'cosku'
                  : 'utan'
                : 'gul',
        0.9,
      );
    for (const d of ds)
      d.k.oyna(
        r.ok === false
          ? ras(['tasa', 'omuz', 'dusun'])
          : t === 'boyun'
            ? ras(['tasa', 'hayir'])
            : ras(['gul', 'kalp', 'cosku']),
        0.7 + Math.random() * 0.8,
      );
  }
  // konakta yoldaşlar kendi aralarında konuşur
  setInterval(() => {
    if (window.AZ || !sohbet || performance.now() < sohbet || document.hidden || !acik()) return;
    const d = [...L.values()].filter(a => a.key[0] === 'd' && !a.giden && !a.hz && !a.arka);
    sohbet = performance.now() + 4500 + Math.random() * 5000;
    if (!d.length || !sonAn.includes('~zar')) return;
    const a = ras(d),
      i = d.indexOf(a),
      b = d[i + 1] || d[i - 1];
    if (!b) {
      soyle(a, ras(['soyle', 'gokbak', 'dusun']), 0, 2);
      return;
    }
    const sg = b.x > a.x;
    a.bak(sg ? 1 : -1);
    b.bak(sg ? -1 : 1);
    soyle(a, ras(['soyle', 'sor', 'goster', 'fisil', 'yukari']), 0.2, 2);
    soyle(b, ras(['gul', 'omuz', 'hayir', 'kalp', 'dusun']), 2.2, 1.4);
    setTimeout(() => {
      for (const q of [a, b]) if (L.has(q.key) && !q.giden) q.bak((q.don = -1));
    }, 4300);
  }, 600);

  // ——— PİR ——— ışığın içinde donup kalmaz
  const PIRJ = {
    p_barak: ['cosku', 'ac'],
    p_kaygusuz: ['gul', 'omuz'],
    p_battal: ['dusun', 'rahat'],
    p_otman: ['kiz', 'goster'],
    p_hallac: ['ac', 'yukari'],
    p_savi: ['kalp', 'gokbak'],
    p_selman: ['ac', 'kalp'],
    p_nesimi: ['yukari', 'kalp'],
    p_bedreddin: ['goster', 'dusun'],
    p_ilyas: ['yigit', 'goster'],
    p_suca: ['omuz', 'gul'],
    p_tahir: ['gul', 'dusun'],
    p_kadincik: ['ac', 'kalp'],
    p_evran: ['dusun', 'soyle'],
    p_bayram: ['kalp', 'soyle'],
    p_pirsultan: ['yigit', 'kalp'],
    p_kureys: ['yukari', 'soyle'],
    p_abdalmusa: ['ac', 'yukari'],
    p_bektas: ['kalp', 'yukari'],
    p_garkin: ['egir', 'ac'],
    p_habib: ['kos', 'goster'],
    p_mevlana: ['sema2', 'ac'],
  };
  let P = null,
    pid = '',
    pev = '';
  function pirle(o) {
    const e = $('pir'),
      s = o.S;
    if (!o.pir) {
      if (pid) {
        P?.sil();
        P = null;
        pid = pev = '';
        e.innerHTML = '';
      }
      return;
    }
    const id = s.kart,
      ev = o.ne;
    if (pid !== id) {
      P?.sil();
      pid = id;
      pev = '';
      e.innerHTML = `<g transform="translate(654 428) scale(-.63 .63) translate(-150 -604)"><defs><radialGradient id="pnurg"><stop stop-color="#fff0c0"/><stop offset=".45" stop-color="#ffc45a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient></defs><circle class="pnur" cx="150" cy="300" r="420" fill="url(#pnurg)"/>${pirSvg(o.pir[1])}</g>`;
      const g = e.querySelector('.govde2');
      P = new KUKLA.Kukla(e, { acik, ten: o.pir[1].deri });
      if (o.pir[1].nur) P.a.remove();
      P.durus({ bak: 1 });
    }
    if (pev === ev) return;
    const ilk = !pev;
    pev = ev;
    if (window.AZ) return;
    const j = PIRJ[id] || ['yukari', 'kalp'],
      D = KUKLA.D();
    if (ev === 'kart') {
      const g = ilk ? 2.1 : 0.4;
      D?.durus({ bak: 1, bas: 3 });
      D?.oyna('kalp', g + 0.4);
      P.oyna(j[0], g);
      setTimeout(() => pid === id && P?.konus(3.4), (g + 0.3) * 1000);
      P.oyna(j[1], g + 3);
    } else if (ev === 'sonuc') {
      const kt = s.sonuc?.ok === false;
      P.oyna(kt ? 'dusun' : 'kalp', 0.4);
      P.oyna(kt ? 'hayir' : j[1], 2.6);
      setTimeout(() => pid === id && P?.konus(2.4), 2600);
      const n = e.querySelector('.pnur');
      n?.classList.add('parla');
      setTimeout(() => n?.classList.remove('parla'), 1700);
      D?.oyna(kt ? 'utan' : 'kalp', 1.6);
    }
  }

  // ——— YANINDAKİ HAYVAN ———
  let H = null,
    ht = '',
    hx = 0,
    hh = 0,
    hv = 0,
    hf = 0,
    hyer = '';
  // yeni konağa dervişin ardından yürüyerek gelir
  const hkoy = () =>
    $('hayvan').firstChild?.setAttribute(
      'transform',
      `translate(${n1(hx)} 442) scale(${{ geyik: 0.95, 'ayı': 0.92 }[ht] || 0.88})`,
    );
  function hyuru(d) {
    const u = hh - hx;
    if (Math.abs(u) < 1) {
      if (hv) {
        hv = 0;
        H.adim(0, 0);
        hx = hh;
        hkoy();
      }
      return;
    }
    const h = kis(Math.abs(u) / 50, 0.3);
    hv = Math.min(hv + d * 900, 290);
    hx += Math.sign(u) * Math.min(Math.abs(u), hv * h * d);
    hf += d * 8.5 * Math.max(0.5, h);
    H.adim(hf, h);
    hkoy();
  }
  function hayvanla(o) {
    const e = $('hayvan'),
      t = o.S.p || '',
      ilk = !hyer,
      yer = o.kon + '|' + o.dus,
      yeni = hyer !== yer || t !== ht;
    hyer = yer;
    if (t !== ht || (t && !e.firstChild)) {
      H?.sil();
      H = null;
      ht = t;
      e.innerHTML = '';
      if (t && HAY[t]) {
        e.innerHTML = '<g></g>';
        e.firstChild.innerHTML = hayvanCiz(t, 1);
        H = new Hayvan(e, { tur: t, acik });
        H.once = hyuru;
      }
    }
    const kartta = ['kart', 'sonuc', 'bedel'].includes(o.ne);
    hh = kartta ? (['meclis', 'cila'].includes(KABAK.tur(o.k, o.S, o.ne)) ? 790 : 394) : 392;
    if (H && yeni && !ilk && !window.AZ && acik()) {
      hx = hh - 270;
      hv = 0;
    } else if (yeni || window.AZ || Math.abs(hh - hx) < 3) hx = hh;
    hkoy();
    if (H && !window.AZ && o.ne === 'sonuc' && H.an !== o.S.adim + o.S.kart) {
      H.an = o.S.adim + o.S.kart;
      H.oyna(o.S.sonuc?.ok === false ? 'sin' : 'hopla', 0.6);
    }
  }
  // dervişin işine yanındakiler de katılır
  function is(a, sn = 3) {
    if (window.AZ) return;
    const d = [...L.values()].filter(q => q.key[0] === 'd' && !q.giden);
    if (a === 'sema') {
      H?.birak().oyna('sema');
      setTimeout(() => H?.birak(), sn * 1000);
      d.forEach((q, i) => {
        for (let t = 0; t < sn; t += 2) q.k.oyna('alkis', t + i * 0.13);
      });
    } else if (a === 'nefir' || a === 'baskin') {
      H?.oyna('havla', 0.5);
      d.forEach((q, i) => q.k.oyna(q.tip === 'saban' ? 'kork' : 'cosku', 0.7 + i * 0.2));
    } else if (a === 'dustu') {
      H?.oyna('sin');
      d.forEach((q, i) => q.k.oyna(i % 2 ? 'tasa' : 'gul', 0.6 + i * 0.2));
    } else if (a.startsWith('sar_')) {
      H?.oyna('koklar');
      d[0]?.k.oyna('tasa', 0.4);
    } else {
      H?.oyna('ilgi', 0.5);
      d.forEach((q, i) => q.k.oyna(ras(['bak', 'kalp', 'gul']), 1.2 + i * 0.3));
    }
  }
  window.KADRO = {
    yeniden: () => {
      if (sonO) ciz(sonO);
    },
    ciz,
    is,
    kimler,
    KART,
    T,
    ciziv,
    yuzlu,
    EL,
    uzun,
    Hayvan,
    hayvanCiz,
    Oyuncu,
    sag,
    bosalt,
    L,
    hal: () => [...L.values()].map(a => [a.key, Math.round(a.x), a.giden]),
  };
}
