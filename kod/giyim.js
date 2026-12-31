// GİYİM: takılan eşyayı dervişin üstüne çizer.
// Her eşyanın bedende kendi yeri vardır, yerler birbirine değmez:
//   baş: külahın yerine · boyun: göğsün ortası · koyun: kuşağın üstünde iki yan · bel: kuşak ve sol kalça
//   direk: sol eldeki sırık · yan: sırığın solu · sağ: sağ kolun arkası · kalça: keşkülün yeri · ön: eteğin ortası
{
  const D = '#8a5a34',
    ALT = '#e0a92e',
    DEM = '#c9d2d8',
    KEM = '#f3e6c8';
  const cift = (d, c, w, k = 5) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + k}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ayna = s => s + `<g transform="translate(300 0) scale(-1 1)">${s}</g>`;
  const es = (n, s, c = '') => `<g data-es="${n}"${c ? ` class="${c}"` : ''}>${s}</g>`;

  // ——— BAŞ ———
  const TAC = {
    'Elifî taç': `<path d="M107 58Q108-36 150-50q42 14 43 108-43-18-86 0z" fill="#fdf6e8" ${cz()}/><path d="M126-24q-8 34-7 72M174-24q8 34 7 72" stroke="#cbbf9f" stroke-width="2.600" fill="none"/><path d="M150-36V40" stroke="#1f5a52" stroke-width="8" stroke-linecap="round"/><path d="M101 54q49-23 98 0v19q-49-20-98 0z" fill="#1f5a52" ${cz()}/>`,
    'Kızıl taç': `<path d="M140-22v-24q10-9 20 0v24z" fill="#c22f25" ${cz()}/><path d="M106 58Q102-14 138-26h24q36 12 32 84-44-18-88 0z" fill="#c22f25" ${cz()}/><path d="M150-44V40M134-22q-14 30-14 68M166-22q14 30 14 68" stroke="${KEM}" stroke-width="3.400" fill="none"/><path d="M99 54q51-27 102 0 5 12-1 23-50-23-100 0-6-11-1-23z" fill="#fdf6e8" ${cz()}/><path d="M104 66q24-16 50-14M130 60q36-12 66 6" stroke="#b9a99a" stroke-width="2.400" fill="none"/><circle cx="150" cy="54" r="8" fill="${ALT}" ${cz(2.2)}/>`,
    'Boynuzlu külah': `<path d="M106 56q2-64 44-70 42 6 44 70-44-20-88 0z" fill="#6f3f22" ${cz()}/>${ayna(`<path d="M114 26Q52 26 58-52q18 42 64 48z" fill="#f6eddc" ${cz()}/><path d="M92 20l10-25M76 9l14-20" stroke="${INK}" stroke-width="10"/><path d="M92 20l10-25M76 9l14-20" stroke="${ALT}" stroke-width="6"/>`)}<path d="M101 54q49-23 98 0v18q-49-20-98 0z" fill="#d0442b" ${cz()}/><g fill="${ALT}" ${cz(1.8)}>${[
      [112, 58],
      [131, 51],
      [150, 49],
      [169, 51],
      [188, 58],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y + 3}" r="6"/>`)
      .join('')}</g>`,
  };
  const TUY = `<path d="M0 6Q-22-34 0-96 22-40 0 6z" fill="#fdf6e8" ${cz(2.6)}/><path d="M0 14V-76M0-20l-10-10M0-38l-9-11M0-28l10-11M0-46l8-11" stroke="#8a7f70" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  // tüy: başta ne varsa onun boş yanına sokulur [x, y, açı, boy]
  const TUYYER = {
    meczup: [189, 74, 24, 0.95],
    gazi: [112, 60, -24, 0.95],
    hurufi: [188, 60, 22, 1],
    sair: [112, 60, -24, 0.95],
    nefirci: [176, 46, 7, 0.95],
    baci: [186, 54, 24, 1],
    ayici: [150, 20, 0, 0.8],
  };
  const basi = (tip, n) =>
    TAC[n]
      ? es(n, TAC[n])
      : n
        ? es(
            n,
            (([x, y, a, o]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${o})">${TUY}</g>`)(TUYYER[tip]),
          )
        : '';

  // ——— BOYUN ———
  const yildiz = (r1, r2) =>
    Array.from({ length: 24 }, (_, i) => {
      const a = (i * Math.PI) / 12,
        r = i % 2 ? r2 : r1;
      return (i ? 'L' : 'M') + (r * Math.sin(a)).toFixed(1) + ' ' + (-r * Math.cos(a)).toFixed(1);
    }).join('') + 'z';
  const HALKA_ = 'M126 147Q101 152 101 164A49 19 0 0 0 199 164Q199 152 174 147';
  const BOYUN = {
    'Tavk-ı Haydarî': `${cift(HALKA_, '#75828d', 13, 6)}<path d="M106 168q42 26 82 6" fill="none" stroke="#dfe7ec" stroke-width="3" stroke-linecap="round"/><g fill="#aeb9c2" ${cz(2.2)}><circle cx="112" cy="176" r="6"/><circle cx="188" cy="176" r="6"/></g><circle cx="150" cy="190" r="12" fill="#aeb9c2" ${cz()}/><path d="M144 186q4-5 9-3" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>`,
    'Kangal tasması': `<g fill="${DEM}" ${cz(2.2)}>${[
      [-62, 0],
      [-40, 6],
      [-18, 9],
      [0, 10],
      [18, 9],
      [40, 6],
      [62, 0],
    ]
      .map(([a]) => {
        const r = (a * Math.PI) / 180;
        return `<path transform="translate(${(150 + 44 * Math.sin(r)).toFixed(1)} ${(160 + 17 * Math.cos(r)).toFixed(1)}) rotate(${(-a * 0.8).toFixed(0)})" d="M-8 0L0 27 8 0z"/>`;
      })
      .join(
        '',
      )}</g>${cift('M130 148Q107 152 107 160A43 16 0 0 0 193 160Q193 152 170 148', D, 11, 6)}<g fill="${ALT}">${[
      -50, -25, 0, 25, 50,
    ]
      .map(a => {
        const r = (a * Math.PI) / 180;
        return `<circle cx="${(150 + 43 * Math.sin(r)).toFixed(1)}" cy="${(160 + 16 * Math.cos(r)).toFixed(1)}" r="2.800"/>`;
      })
      .join('')}</g>`,
    'Hızır bezi': `<path d="M106 160q44 26 88 0l4 13q-20 20-40 22l10 40-17-9-10 12-3-43q-24-4-36-22z" fill="#1f8a55" ${cz()}/><path d="M116 176q34 15 68 0" fill="none" stroke="#a9dcb8" stroke-width="4" stroke-linecap="round"/><circle cx="148" cy="190" r="10" fill="#2fa56a" ${cz()}/>`,
    'Diş kolyesi': `<path d="M112 168q38 66 76 0" fill="none" stroke="${INK}" stroke-width="7"/><path d="M112 168q38 66 76 0" fill="none" stroke="#6b3b2a" stroke-width="4"/><g fill="#fdf6e8" ${cz(2)}><path d="M113 173l0 25 13-14zM125 186l2 28 13-19zM138 197l12 34 12-34q-12 5-24 0zM160 195l13 19 2-28zM174 184l13 14 0-25z"/></g>`,
    'Teslim taşı': `<path d="M118 166l32 38 32-38" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M118 166l32 38 32-38" fill="none" stroke="#b5352a" stroke-width="4" stroke-linejoin="round"/><g transform="translate(150 220)"><path d="${yildiz(20, 15.5)}" fill="#f0d79a" ${cz(2.6)}/><circle r="7" fill="#fff3cf" stroke="#b5853a" stroke-width="2.600"/></g>`,
  };
  const boynu = (n, t) =>
    (n === 'Tavk-ı Haydarî' || n === 'Kangal tasması' ? '' : n ? es(n, BOYUN[n]) + TAVK(t) : TAVK(t)) +
    (n === 'Tavk-ı Haydarî' || n === 'Kangal tasması' ? es(n, BOYUN[n]) : '');

  // ——— SIRT ——— ar: bedenin arkası, on: göğsün iki yanı, kol: yenin rengi
  const post = (c, b, pence) => ({
    ar: `<path d="M102 168Q74 190 80 290 70 380 80 438l-6 34 14-6 6 12 10-14 8 6 4-30q34 12 68 0l4 30 8-6 10 14 6-12 14 6-6-34q10-58 0-148 6-100-22-122z" fill="${c}" ${cz()}/>${
      b
        ? `<g fill="${b}">${[
            [88, 330],
            [96, 372],
            [86, 410],
            [212, 330],
            [204, 372],
            [214, 410],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`)
            .join('')}</g>`
        : ''
    }`,
    on: ayna(
      `<path d="M93 178q12-15 44-14 0 26-7 42l5 8-8 8 3 12-8 8 1 12q-10 14-24 4l-6-12-6-4 3-14-6-8 5-14q-3-16 4-28z" fill="${c}" ${cz()}/>${b ? `<g fill="${b}"><circle cx="112" cy="184" r="5"/><circle cx="121" cy="200" r="4"/><circle cx="103" cy="206" r="5"/><circle cx="114" cy="222" r="5"/><circle cx="106" cy="240" r="4"/></g>` : `<path d="M106 184l-4 12M120 188l-4 12M104 210l-2 12M116 212l-3 12M108 232l-1 10" stroke="${koyu(c, -0.45)}" stroke-width="3.400" stroke-linecap="round"/>`}${pence ? `<g fill="#fdf6e8" ${cz(1.6)}><path d="M98 254l2 15 7-9zM107 258l4 16 5-14zM116 256l6 12 2-17z"/></g>` : `<path d="M101 252l8 5 12-4 1 14-9 4-10-5z" fill="#3a2420" ${cz(2.2)}/>`}`,
    ),
  });
  const SIRT = {
    'Ayı postu': { renk: '#4a2a1a', ...post('#4a2a1a', '', 1) },
    'Geyik postu': { renk: '#c98a4a', benek: '#fdf1e3', ...post('#c98a4a', '#fdf1e3', 0) },
    'Çoban kepeneği': {
      renk: '#dcc99c',
      kol: '#dcc99c',
      ar: `<path d="M100 166Q76 184 78 300q-4 120-2 196 74 22 148 0 2-76-2-196 2-116-22-134z" fill="#c9b382" ${cz()}/>`,
      on: ayna(
        `<path d="M94 176q14-14 40-14-4 40-14 86-6 60-6 130l-2 116q-20 6-36 0 0-120 10-200 0-70 8-118z" fill="#dcc99c" ${cz()}/><path d="M124 168q-6 40-14 82-6 60-6 130l-2 112" fill="none" stroke="#b5352a" stroke-width="4"/><path d="M77 470q14 5 34 1" fill="none" stroke="#b5352a" stroke-width="5"/>`,
      ),
    },
    'Sof hırka': {
      renk: '#cfd9e6',
      kol: '#cfd9e6',
      ar: `<path d="M102 168Q82 190 84 300q-8 80-10 140 76 22 152 0-2-60-10-140 2-110-18-132z" fill="#a9bbd0" ${cz()}/>`,
      on: ayna(
        `<path d="M96 175q12-12 40-13-6 40-16 84-6 40-6 90l-4 108q-20 6-38 0 2-78 14-140 0-80 10-129z" fill="#cfd9e6" ${cz()}/><path d="M131 164q-6 40-16 82-6 40-6 90l-4 106" fill="none" stroke="#3f6596" stroke-width="5"/><path d="M92 340q-6 50-8 96" fill="none" stroke="#8fa5c0" stroke-width="2.600"/>`,
      ),
    },
  };

  {
    const zik = (x, y, n, w) => `M${x} ${y}` + Array.from({ length: n }, (_, i) => `l${w} ${i % 2 ? 9 : -9}`).join('');
    SIRT['Yarım kilim'] = {
      renk: '#a83a5b',
      ar: `<path d="M100 166Q80 186 80 280l-2 100 8 10 9-10 10 12 11-12 11 12 12-12 11 12 12-12 11 12 11-12 11 12 9-10 8 8-2-100q0-94-20-114z" fill="#2f7f96" ${cz()}/>`,
      on: ayna(
        `<path d="M94 176q14-14 40-14-4 36-13 76l-7 50H82q0-76 12-112z" fill="#a83a5b" ${cz()}/><path d="M82 288h32l-4 74-6 9-7-8-8 9-9-10z" fill="#2f7f96" ${cz()}/><path d="M83 282h32" stroke="#e0a92e" stroke-width="6"/><path d="${zik(92, 214, 4, 8)}M88 256l7-8 7 8 7-8 7 8" fill="none" stroke="#f3e6c8" stroke-width="4" stroke-linejoin="round"/><path d="M84 322l7-8 7 8 7-8 6 7" fill="none" stroke="#f3e6c8" stroke-width="4" stroke-linejoin="round"/>`,
      ),
    };
  }

  SIRT['Kara keçe'] = {
    renk: '#2c2a33',
    kol: '#2c2a33',
    ar: `<path d="M102 168Q80 190 82 300q-8 90-10 170 78 24 156 0-2-80-10-170 2-110-20-132z" fill="#1f1d26" ${cz()}/>`,
    on: ayna(
      `<path d="M96 175q12-12 40-13-6 40-16 84-6 40-6 90l-4 136q-20 6-38 0 2-96 14-168 0-80 10-129z" fill="#2c2a33" ${cz()}/><path d="M131 164q-6 40-16 82-6 40-6 90l-4 134" fill="none" stroke="#7d7a8a" stroke-width="4"/><path d="M80 446l7-8 7 8 7-8 7 8" fill="none" stroke="#7d7a8a" stroke-width="3.400"/>`,
    ),
  };

  // ——— KOYUN ——— kuşağın üstünden görünür; (0,0) kuşağın üst kenarı
  const KOYUN = {
    'Mecmua': `<path d="M-15 2l-2-42h32l1 42z" fill="#b5352a" ${cz(2.6)}/><path d="M-10 0l-1-38" stroke="${ALT}" stroke-width="4"/><path d="M-3-30h12M-3-22h10" stroke="#f3dfb0" stroke-width="3"/>`,
    'Yarım yaprak': `<path d="M-14 2l-1-40 9-3 5 6 6-8 5 7 7-5-3 14 4 9-4 10 1 10z" fill="${KEM}" ${cz(2.6)}/><path d="M-9-27h15M-9-19h18M-9-11h12" stroke="#1f4e8c" stroke-width="2.800"/>`,
    'Köyün mayası': `<path d="M-17 2q-4-26 12-32h10q16 6 12 32z" fill="${KEM}" ${cz(2.6)}/><path d="M-6-30q-10-6-7-13 6-2 13 7 7-9 13-7 3 7-7 13z" fill="#fdf6e8" ${cz(2.2)}/><path d="M-7-29h14" stroke="#b5352a" stroke-width="5"/><path d="M-10-10q4-5 8 0M4-14q4-5 8 0" stroke="#b9925a" stroke-width="2.600" fill="none"/>`,
    'Sahte berat': `<path d="M-15 2v-44h30v44z" fill="${KEM}" ${cz(2.6)}/><path d="M-9-35h18M-9-28h14" stroke="${INK}" stroke-width="2.400"/><circle cx="3" cy="-13" r="8.500" fill="#b5352a" ${cz(2.2)}/><path d="M-1-13h8M3-17v8" stroke="${KEM}" stroke-width="2.200"/>`,
    'Yol icazeti': `<path d="M-9 2v-42h18v42z" fill="${KEM}" ${cz(2.6)}/><path d="M-9-40q9-8 18 0-9 7-18 0z" fill="#d9c496" ${cz(2.4)}/><path d="M-10-18h20" stroke="#1f5a52" stroke-width="7"/><path d="M7-16l7 10M7-17l9 3" stroke="#1f5a52" stroke-width="3.400" stroke-linecap="round"/>`,
    'Munzur suyu': `<path d="M-17 2q-3-24 10-28h14q13 4 10 28z" fill="${D}" ${cz(2.6)}/><path d="M-6-26v-10H6v10z" fill="#a9dadb" ${cz(2.2)}/><path d="M-5-36v-7H5v7z" fill="#6b3b2a" ${cz(2.2)}/><path d="M-11-10q5-6 11 0t11 0" stroke="#a9dadb" stroke-width="4" fill="none"/>`,
    'Şimşir tarak': `<path d="M-15-22q15-9 30 0v10h-30z" fill="#e0b562" ${cz(2.6)}/><path d="M-15-34h30v13h-30z" fill="#e0b562" ${cz(2.4)}/><path d="M-10-34v13M-5-34v13M0-34v13M5-34v13M10-34v13" stroke="${INK}" stroke-width="2"/><path d="M-8-17q8-4 16 0" fill="none" stroke="#b5352a" stroke-width="3"/>`,
    'Toprak mendili': `<path d="M-17 2q-3-22 10-27h14q13 5 10 27z" fill="#8a5a34" ${cz(2.6)}/><path d="M-15-14q15 8 30 0l3 16h-36z" fill="${KEM}" ${cz(2.4)}/><path d="M0-25q-16-14-15-3 4 8 15 3 11 5 15-3 1-11-15 3z" fill="#2f7f96" ${cz(2.4)}/><path d="M-9-5h18" stroke="#a83a5b" stroke-width="4"/>`,
    'Yol lokması': `<path d="M-16 2l-1-22q17-9 34 0l-1 22z" fill="#fdf6e8" ${cz(2.6)}/><path d="M-12-22Q-10-38 0-38t12 16q-12-6-24 0z" fill="#c98a4a" ${cz(2.4)}/><path d="M-5-32l4 5M3-33l4 5" stroke="#8a5226" stroke-width="2.400"/><path d="M-15-10q15-7 30 0" stroke="#c9463a" stroke-width="4" fill="none"/>`,
    'Harâbî’nin kâğıdı': `<path d="M-15 2v-36h19l8 8V2z" fill="#f6ecd2" ${cz(2.6)}/><path d="M4-34v8h8" fill="none" ${cz(2)}/><path d="M-10-20h14M-10-12h16" stroke="#1f3f73" stroke-width="2.800"/><path d="M8 0L15-44l6 1L13 0z" fill="#1f3f73" ${cz(2)}/>`,
    'Ters ayna': `<path d="M-5 2v-12h10V2z" fill="#8a5a34" ${cz(2.4)}/><ellipse cx="0" cy="-24" rx="14" ry="17" fill="#c9932e" ${cz(2.6)}/><ellipse cx="0" cy="-24" rx="9.5" ry="12" fill="#cfe2ec" ${cz(2.2)}/><path d="M-5-31l10 14M5-31l-10 14" stroke="#1f4e8c" stroke-width="2.200"/>`,
    'Eski mühür': `<path d="M-4 2v-14h8V2z" fill="#8a5a34" ${cz(2.2)}/><circle cx="0" cy="-24" r="14" fill="#b5352a" ${cz(2.6)}/><circle cx="0" cy="-24" r="9" fill="#f0bd3a" ${cz(2.2)}/><path d="M-5-24h10M0-29v10" stroke="${INK}" stroke-width="2.400"/>`,
    'Kül hokkası': `<path d="M-12 2l2-24h20l2 24z" fill="#4f4950" ${cz(2.6)}/><path d="M-10-28h20v7h-20z" fill="#c9932e" ${cz(2.4)}/><path d="M-6-10q6-6 12 0t-12 6" fill="none" stroke="#ffd27a" stroke-width="2.600"/>`,
  };

  // ——— BEL ———
  const KUSAK = {
      etek: 'M100 310q50 16 100 0l2 20q-52 16-104 0z',
      kaftan: 'M88 316q62 19 124 0l1 24q-63 19-126 0z',
      baci: 'M96 306q54 17 108 0l2 22q-56 17-112 0z',
    },
    bedeni = t => (t === 'hurufi' || t === 'sair' ? 'kaftan' : t === 'baci' ? 'baci' : 'etek');
  const BELY = { etek: 0, kaftan: 8, baci: -4 };
  const BEL = {
    'Kırık kılıç': () =>
      `<g transform="translate(99 317) rotate(5)"><path d="M-7 6h14l2 62-6 7-1-9-5 12-4-8z" fill="${DEM}" ${cz(2.6)}/><path d="M0 14v46" stroke="#8b98a3" stroke-width="2.400"/><path d="M-15 0h30v8h-30z" fill="${ALT}" ${cz(2.4)}/><path d="M-4 0v-17h8V0z" fill="#6b3b2a" ${cz(2.4)}/><circle cy="-20" r="5" fill="${ALT}" ${cz(2.2)}/></g>`,
    'Şaban’ın kesesi': () =>
      `<g transform="translate(-6 0)"><path d="M104 324l8 22M122 328l-6 18" ${cz(3)} fill="none"/><path d="M102 348q-16 38 12 42 30-2 15-42-14 6-27 0z" fill="#c98a4a" ${cz(2.6)}/><path d="M99 338q15 8 32 0l-3 12q-13 6-26 0z" fill="#dba05e" ${cz(2.4)}/><path d="M101 349q14 6 28 0" stroke="#8e1d16" stroke-width="5" fill="none"/><path d="M108 368q6 5 13 0" stroke="#8a5226" stroke-width="2.600" fill="none"/></g>`,
    'Kanaat taşı': b =>
      `<path d="${KUSAK[b]}" fill="#b5352a" ${cz(2.6)}/><path d="${b === 'kaftan' ? 'M88 328q62 19 124 0' : b === 'baci' ? 'M95 317q55 17 110 0' : 'M99 320q51 16 102 0'}" fill="none" stroke="#7e1f18" stroke-width="2.400"/><g transform="translate(150 ${b === 'kaftan' ? 338 : b === 'baci' ? 326 : 330})"><ellipse rx="21" ry="16" fill="#b9b3ad" ${cz()}/><path d="M-11-4q7-7 15-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
    'Ahi şeddi': b =>
      `<g transform="translate(110 ${b === 'kaftan' ? 334 : 326})"><path d="M-6 4l-12 62 14 4L4 6zM0 4l6 70 14-3L10 2z" fill="#1f7a45" ${cz(2.6)}/><path d="M-17 57l14 4M5 64l14-3" stroke="${ALT}" stroke-width="5"/></g><path d="${KUSAK[b]}" fill="#1f7a45" ${cz(2.6)}/><path d="${b === 'kaftan' ? 'M88 328q62 19 124 0' : b === 'baci' ? 'M95 317q55 17 110 0' : 'M99 320q51 16 102 0'}" fill="none" stroke="#7fc08f" stroke-width="2.600" stroke-dasharray="8 6"/><circle cx="110" cy="${b === 'kaftan' ? 335 : b === 'baci' ? 322 : 326}" r="10" fill="${ALT}" ${cz(2.4)}/>`,
    'Ney': b =>
      `<g transform="translate(106 ${b === 'kaftan' ? 330 : 322}) rotate(24)">${cift('M0-46V78', '#e0b562', 9)}<path d="M-5-22h10M-5 4h10M-5 30h10M-5 56h10" stroke="#a4683a" stroke-width="3"/><path d="M-6-56H6v12H-6z" fill="#3a2a30" ${cz(2.2)}/><g fill="${INK}"><circle cy="16" r="2"/><circle cy="24" r="2"/><circle cy="38" r="2"/><circle cy="46" r="2"/></g></g>`,
    'Yılan kamçı': () =>
      `<g transform="translate(-7 13)">${cift('M116 324q-22 14-8 32 18 14 22-4-2-18-20-10-18 14-6 38 10 12 4 26', '#6fa05a', 7)}<path d="M112 322q-4-14 8-17 13 0 12 11-6 10-20 6z" fill="#6fa05a" ${cz(2.6)}/><circle cx="123" cy="311" r="2.200" fill="${INK}"/><path d="M132 313l9-2M132 314l8 4" stroke="#c22f25" stroke-width="2.400"/></g>`,
    'Tuz çanağı': () =>
      `<g transform="translate(106 336)"><path d="M0-10l-8 18M12-8l6 16" ${cz(2.6)} fill="none"/><path d="M-18 8h38q-3 22-19 22T-18 8z" fill="#e9e2d8" ${cz(2.6)}/><path d="M-12 8q6-9 13-6t13 6z" fill="#fffaf0" ${cz(2.2)}/><path d="M-10 17h22" stroke="#9aa6b0" stroke-width="2.600"/></g>`,
  };

  // ——— EL ———
  const TEBER_ = `<path d="M62 176Q32 179 9 158-15 187 9 216 32 199 62 202z" fill="#dfe6ea" ${cz()}/><path d="M12 166q-15 21 0 42" stroke="#fff" stroke-width="4" fill="none"/><path d="M50 182q-14 1-22-3M50 196q-14 0-22 4" stroke="${ALT}" stroke-width="3.400" fill="none"/><path d="M70 178q24-2 32 16-14 16-32 10z" fill="#dfe6ea" ${cz()}/><path d="M66 168v44" stroke="${INK}" stroke-width="15"/><path d="M66 170v40" stroke="${ALT}" stroke-width="9"/>`;
  const BALTA = `<path d="M-5-128q-16-3-32 6-4 18 3 34 14-6 29-6z" fill="${DEM}" ${cz()}/><path d="M-32-118q-3 14 2 25" stroke="#fff" stroke-width="3" fill="none"/><path d="M-7-132H7v38H-7z" fill="#8b949a" ${cz(2.4)}/>`;
  const CEKIC = `<path d="M-26-134h40l8 6v18l-8 6h-40z" fill="#8b949a" ${cz()}/><path d="M-20-127h30" stroke="#dfe6ea" stroke-width="3.400"/>`;
  const MUT = `<path d="M-33-118q-4-16 10-20 14-2 23 8 9-10 23-8 14 4 10 20-16 8-26-2h-14q-10 10-26 2z" fill="#c98a4a" ${cz()}/><path d="M-24-126q8-4 14 1M10-125q8-5 14-1" stroke="#f0c58a" stroke-width="3" fill="none"/>`;
  // sağda: kuşağa sokulu, sap elin altından geçer
  const sokulu = (uc, c = D) => `<g transform="translate(200 332) rotate(33)">${cift('M0 0V-128', c, 8)}${uc}</g>`;
  // solda: sırığın kendisi. Sırık çizilidir, uç onun üstüne oturur
  const direkte = (uc, y = 296) => `<g transform="translate(66 ${y})">${uc}</g>`;
  const DAVUL = (x, y) =>
    `<g transform="translate(${x} ${y})"><circle r="35" fill="#c9463a" ${cz()}/><circle r="25" fill="${KEM}" ${cz(2.4)}/><path d="M-30-6l6 2M30-6l-6 2M-30 8l6-2M30 8l-6-2M-8-30l2 6M8-30l-2 6M-8 30l2-6M8 30l-2-6" stroke="${ALT}" stroke-width="3.400"/><path d="M-9-3q9-9 18 0-3 12-9 12t-9-12z" fill="none" stroke="#b5352a" stroke-width="3"/></g>`;
  const FENER = `<path d="M64 214H30" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M64 214H30" stroke="${D}" stroke-width="4.500" stroke-linecap="round"/><g class="gy-sal"><path d="M30 216v14M30 230l-14 24M30 230l14 24" ${cz(2.4)} fill="none"/><path class="gy-alev" d="M30 256q-16-6-10-26 4 6 6 6 0-14 8-20 0 12 6 18 6 16-10 22z" fill="#f0702a" ${cz(2.2)}/><path d="M30 254q-7-4-3-13 5 2 4-5 7 13-1 18z" fill="#ffe08a"/><path d="M8 254h44q-3 20-22 20T8 254z" fill="#8f5530" ${cz(2.6)}/><path d="M13 261q17 6 34 0" stroke="${ALT}" stroke-width="3.400" fill="none"/></g>`;
  const KUDUM = y =>
    `<g transform="translate(0 ${y})" class="gy-sal"><path d="M138 330v42M167 330v42" ${cz(2.8)} fill="none"/>${[
      [138, 374],
      [167, 378],
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x - 15} ${y}h30q0 30-15 30t-15-30z" fill="#b5853a" ${cz(2.6)}/><path d="M${x - 10} ${y + 8}l6 14M${x + 10} ${y + 8}l-6 14" stroke="#7a5420" stroke-width="2.400"/><ellipse cx="${x}" cy="${y}" rx="15" ry="6" fill="${KEM}" ${cz(2.4)}/>`,
      )
      .join('')}</g>`;
  const KESKUL = `<path d="M196 330l14 44" ${cz(3)} fill="none"/><path d="M180 370q28-11 66 2-2 45-34 45t-32-47z" fill="#a4501f" ${cz()}/><path d="M184 386q28 11 58 0M190 401q22 9 46 0" fill="none" stroke="#ffd76a" stroke-width="3.400"/><path d="M204 391q4 8 9 0 4 8 9 0" fill="none" stroke="#fff3c4" stroke-width="2.800"/><path d="M180 370q32 14 66 2" fill="none" stroke="${INK}" stroke-width="10"/><path d="M180 370q32 14 66 2" fill="none" stroke="#ffd76a" stroke-width="6"/><circle cx="213" cy="378" r="5" fill="#2f9aa8" ${cz(1.8)}/><path d="M187 368q24-38 52 2" fill="none" stroke="#dfe6ea" stroke-width="4" stroke-dasharray="6 4"/><path d="M212 418v12M207 430h10l2 10h-14z" fill="#b5352a" ${cz(2)}/>`;
  // İki elin eşyası nereye gider: aynı yere iki eşya düşmez
  function elYeri(L) {
    const v = n => L.includes(n),
      y = {};
    if (v('Teber')) y['Teber'] = 'direk';
    if (v('Çerağ')) y['Çerağ'] = 'yan';
    if (v('İşlemeli keşkül')) y['İşlemeli keşkül'] = 'kalca';
    if (v('Kudüm')) y['Kudüm'] = 'on';
    if (v('Usta çekici')) y['Usta çekici'] = 'sag';
    if (v('Teber davulu')) y['Teber davulu'] = v('Usta çekici') ? 'yan' : 'sag';
    if (v('Tahtacı baltası')) y['Tahtacı baltası'] = v('Usta çekici') || v('Teber davulu') ? 'direk' : 'sag';
    if (v('Müttekâ')) y['Müttekâ'] = v('Teber') ? 'sag' : 'direk';
    if (v('Kırık kopuz')) y['Kırık kopuz'] = v('Usta çekici') || v('Teber davulu') ? 'yan' : 'sag';
    return y;
  }

  const ZIL = (x, y) =>
    `<g data-es="Ayının zili"><path d="M${x - 19} ${y - 4}q19 9 38-2" ${cz(11)} fill="none"/><path d="M${x - 19} ${y - 4}q19 9 38-2" stroke="#b5352a" stroke-width="6" fill="none"/>${[-13, 0, 13].map((d, i) => `<path d="M${x + d - 7} ${y + 13 + (i === 1 ? 3 : 0)}q0-14 7-14t7 14z" fill="${ALT}" ${cz(2)}/><circle cx="${x + d}" cy="${y + 15 + (i === 1 ? 3 : 0)}" r="2.600" fill="#8a5a1a" ${cz(1.4)}/>`).join('')}</g>`;
  const SIRLICAN = (x, y) =>
    `<g data-es="Sırlı çan"><path d="M${x - 18} ${y - 3}q18 8 36-2" ${cz(10)} fill="none"/><path d="M${x - 18} ${y - 3}q18 8 36-2" stroke="#3a7a78" stroke-width="5.5" fill="none"/><path d="M${x - 10} ${y + 14}q0-15 10-15t10 15l2 3H${x - 12}z" fill="#3a7a78" ${cz(2.2)}/><path d="M${x - 8} ${y + 8}h16" stroke="${ALT}" stroke-width="3"/><circle cx="${x}" cy="${y + 19}" r="3.400" fill="${ALT}" ${cz(1.6)}/></g>`;
  const KOPUZ = (x, y, r) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 12q0-20 20-22t20 22q0 18-20 18t-20-18z" fill="#b87a3a" ${cz(2.6)}/><path d="M-5-10V-96h10v86z" fill="#d9a464" ${cz(2.4)}/><path d="M-3 22V-92M2 22V-92" stroke="#f6e6c8" stroke-width="1.800"/><path d="M6 12q8-12 10-22" fill="none" stroke="#f6e6c8" stroke-width="1.600"/><circle cx="0" cy="8" r="5" fill="#6b3b2a"/></g>`;

  const sinif = {};
  for (const [y, o] of Object.entries({
    bas: { ...TAC, 'Kaz tüyü': 1 },
    boyun: BOYUN,
    sirt: SIRT,
    koyun: KOYUN,
    bel: BEL,
    ayak: { 'Ayının zili': 1, 'Sırlı çan': 1 },
    el: {
      'Teber': 1,
      'Çerağ': 1,
      'İşlemeli keşkül': 1,
      'Kudüm': 1,
      'Usta çekici': 1,
      'Teber davulu': 1,
      'Tahtacı baltası': 1,
      'Müttekâ': 1,
      'Kırık kopuz': 1,
    },
  }))
    for (const n in o) sinif[n] = y;
  const SIRA = Object.keys(sinif),
    tek = (L, y) => L.find(n => sinif[n] === y) || '',
    hep = (L, y) => SIRA.filter(n => sinif[n] === y && L.includes(n));
  const saga = {
    'Usta çekici': () => sokulu(CEKIC),
    'Tahtacı baltası': () =>
      sokulu(
        `<g transform="scale(-1 1)">${BALTA}</g><path d="M-6-60H6M-6-52H6" stroke="#b5352a" stroke-width="5"/>`,
        '#c98a4a',
      ),
    'Müttekâ': () => sokulu(MUT),
    'Teber davulu': () =>
      `<path d="M192 178l64 34" ${cz(9)} fill="none"/><path d="M192 178l64 34" stroke="#6b3b2a" stroke-width="5" fill="none"/>${DAVUL(274, 236)}`,
    'Kırık kopuz': () => KOPUZ(224, 304, 34),
  };
  const direge = {
    'Teber': () => TEBER_,
    'Tahtacı baltası': () => direkte(BALTA + '<path d="M-6-84H6M-6-76H6" stroke="#b5352a" stroke-width="5"/>'),
    'Müttekâ': () => `<g transform="translate(63 250) scale(.86)">${MUT}</g>`,
  };
  const yana = {
    'Çerağ': () => FENER,
    'Teber davulu': () =>
      `<path d="M64 214L38 236" ${cz(8)} fill="none"/><path d="M64 214L38 236" stroke="#6b3b2a" stroke-width="4" fill="none"/>${DAVUL(28, 262)}`,
    'Kırık kopuz': () => KOPUZ(32, 294, -26),
  };
  const ELDE = (L, yer, F) => {
    const e = hep(L, 'el'),
      y = elYeri(e);
    return e
      .filter(n => y[n] === yer)
      .map(n => es(n, F[n]()))
      .join('');
  };

  window.GIYIM = {
    sinif,
    elYeri,
    // dervişin kılığı, üstündekilerle birlikte
    kilik(tip, L) {
      const k = KILIK[tip] || KILIK.meczup,
        s = SIRT[tek(L, 'sirt')],
        b = tek(L, 'bas'),
        bn = tek(L, 'boyun');
      return {
        ...k,
        kolRenk: s?.kol || k.kolRenk,
        bas: TAC[b] && tip !== 'baci' ? basi(tip, b) : k.bas + basi(tip, b),
        govde: () =>
          k.govde({
            post: !s,
            dis: !bn,
            cansol: !tek(L, 'bel') && !s?.kol,
            cansag: !tek(L, 'bel') && !s?.kol && !L.includes('Kudüm'),
          }),
        boyun: boynu(bn, tip),
        sirt: s,
      };
    },
    kol: (tip, L = []) => SIRT[tek(L, 'sirt')]?.kol,
    arka: L => {
      const n = tek(L, 'sirt');
      return n ? es(n, SIRT[n].ar) : '';
    },
    on(tip, L) {
      const n = tek(L, 'sirt'),
        b = bedeni(tip),
        bl = tek(L, 'bel');
      return (
        (n ? es(n, SIRT[n].on) : '') +
        hep(L, 'koyun')
          .map((q, i) =>
            es(q, `<g transform="translate(${i ? 165 : 129} ${317 + BELY[b]}) rotate(${i ? 3 : -3})">${KOYUN[q]}</g>`),
          )
          .join('') +
        (bl ? es(bl, `<g${BEL[bl].length ? '' : ` transform="translate(0 ${BELY[b]})"`}>${BEL[bl](b)}</g>`) : '') +
        ELDE(L, 'on', { 'Kudüm': () => KUDUM(BELY[b]) }) +
        ELDE(L, 'sag', saga)
      );
    },
    // semah dönüşünde arkadan görünenler: post ve hırka sırtı örter, önde duranlar görünmez
    sirti(tip, L) {
      const n = tek(L, 'sirt'),
        bn = tek(L, 'boyun'),
        bl = tek(L, 'bel'),
        b = tek(L, 'bas'),
        bd = bedeni(tip),
        kus = { 'Kanaat taşı': '#b5352a', 'Ahi şeddi': '#1f7a45' }[bl];
      return {
        post: !n,
        cansol: !bl && !SIRT[n]?.kol,
        cansag: !bl && !SIRT[n]?.kol,
        yan: ELDE(L, 'sag', saga),
        ust: (kus ? `<path d="${KUSAK[bd]}" fill="${kus}" ${cz(2.6)}/>` : '') + (n ? SIRT[n].ar : ''),
        boyun:
          bn === 'Tavk-ı Haydarî'
            ? cift(HALKA_, '#75828d', 13, 6)
            : bn === 'Kangal tasması'
              ? BOYUN[bn]
              : TAVK(tip, '', '', 1),
        bas: oz =>
          TAC[b] && tip !== 'baci' ? TAC[b].replace(/<circle cx="150" cy="54"[^>]*>/, '') : oz + basi(tip, b),
      };
    },
    keskul: L => (L.includes('İşlemeli keşkül') ? KESKUL : ''),
    zil: (L, x, y) => (L.includes('Ayının zili') ? ZIL(x, y) : '') + (L.includes('Sırlı çan') ? SIRLICAN(x, y) : ''),
    // sol eldeki sırık. rutbe: sancak zaten çizildiyse sırığı bir daha çizme
    direk(L, sancak) {
      const u = ELDE(L, 'direk', direge);
      return (
        (sancak
          ? ''
          : cift('M66 604V150', '#7a4a30', 7) +
            (u
              ? ''
              : `<circle cx="66" cy="148" r="8" fill="${ALT}" ${cz(2.4)}/><path d="M66 166q-20 4-24 26l10-4 4 10q8-12 10-24z" fill="#1f7a45" ${cz(2.2)}/><path d="M58 164h16v9H58z" fill="#1f7a45" ${cz(2.2)}/>`)) +
        u +
        ELDE(L, 'yan', yana)
      );
    },
    direkVar: L => hep(L, 'el').some(n => ['direk', 'yan'].includes(elYeri(L)[n])),
  };
}
