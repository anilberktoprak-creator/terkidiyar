// İNSANLAR: hepsi aynı elden. Kılık tarihî tasvirlerden: omuzda post, belde kısa etek, keşkül, nefir, halkalar, dağlama izleri.
// Vücut kutusu 300 x 620, ayak tabanı y=604, baş merkezi (150,80)
const INK = '#2a1a18',
  cz = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const koyu = (c, t = 0.3) => {
  const A = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
    B = [42, 26, 24];
  return (
    '#' +
    A.map((a, i) =>
      Math.max(0, Math.min(255, Math.round(a + (B[i] - a) * t)))
        .toString(16)
        .padStart(2, '0'),
    ).join('')
  );
};
const cizgiUz = (d, c, w) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// ——— BAŞ ——— o: {ten, sakal, biyik, sac, kas, tac, goz:'acik'|'kapali', kupe, cizgi:0..3, harf}
function basCiz(o = {}) {
  const t = o.ten || '#dba67a',
    k = koyu(t, 0.34),
    c = o.cizgi ?? 1;
  return `
${o.sacArka ? `<path d="M106 84Q98 14 150 10q52 4 44 74 4 40 14 62-24 4-30-20H122q-6 24-30 20 10-22 14-62z" fill="${o.sacArka}" ${cz(2.6)}/>` : ''}
<path d="M111 88q-13-6-11 7 2 14 14 13M189 88q13-6 11 7-2 14-14 13" fill="${t}" ${cz(2.6)}/>
<path d="M112 76Q110 20 150 18 190 20 188 76 188 112 168 130 150 144 132 130 112 112 112 76z" fill="${t}" ${cz(3)}/>
<path d="M184 60q5 40-18 68 24-14 22-52z" fill="${k}" opacity=".35"/><ellipse cx="138" cy="36" rx="13" ry="7" fill="#fff" opacity=".22" transform="rotate(-24 138 36)"/>
<path d="M126 104q7 4 12 1M176 104q-7 4-11 1" stroke="#c0563f" stroke-width="7" opacity=".28" stroke-linecap="round" fill="none"/>
${c > 0 ? `<g fill="none" stroke="${k}" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M132 48q18-6 38 0M130 56q20-7 42 0"/><path d="M130 108q-3 8 1 14M172 107q4 8-1 15"/>${c > 1 ? '<path d="M119 84l-6-3M119 88l-7 1M182 84l6-3M182 88l6 1M136 40q14-5 30 0M140 126q10 5 20 0M124 96q6 5 13 3M178 96q-6 5-13 3"/>' : ''}${c > 2 ? '<path d="M122 64l8 26M127 62l7 22M178 64l-8 26M174 62l-6 20M134 118l-4 8M168 118l3 8M128 34l10 10M166 30l-8 12M145 24v12"/>' : ''}</g>` : ''}
${o.goz === 'kapali' ? `<path d="M122 84q10 7 20 0M160 84q10 7 20 0" fill="none" ${cz(2.8)}/>` : `<g class="goz"><path d="M120 84q10-10 23-1-11 9-23 1zM159 83q12-9 22 1-11 8-22-1z" fill="#fffaf0" ${cz(2.2)}/><circle cx="133" cy="83" r="${o.goz === 'acik' ? 3.4 : 4.4}"/><circle cx="170" cy="83" r="${o.goz === 'acik' ? 3.4 : 4.4}"/></g>`}
${o.kas ? `<path d="M116 72q14-11 28-2M158 70q13-9 27 2" fill="none" stroke="${o.kas}" stroke-width="5.500" stroke-linecap="round"/>` : `<path d="M118 73q13-7 25-1M159 72q12-6 24 1" fill="none" stroke="${k}" stroke-width="1.8" stroke-linecap="round"/>`}
<path d="M150 80q-4 16-9 24 7 7 15 2" fill="none" ${cz(2.4)}/>
${o.sakal ? `<path d="M112 90q6 20 22 18 16-8 32 0 18 2 22-18 6 ${o.uzun ? 80 : 54}-38 ${o.uzun ? 96 : 66}-42-${o.uzun ? 16 : 12}-38-${o.uzun ? 96 : 66}z" fill="${o.sakal}" ${cz(2.6)}/><g fill="none" stroke="${koyu(o.sakal, 0.28)}" stroke-width="1.8" opacity=".8"><path d="M126 116q4 22 12 34M150 122v${o.uzun ? 50 : 26}M174 116q-4 22-12 34M138 120q2 18 6 28M162 120q-2 18-6 28"/></g><path d="M139 116q11 6 22 0-11-4-22 0z" fill="#a8453a" ${cz(1.6)}/>` : `<path d="M137 118q13 6 26-1" fill="none" ${cz(2.6)}/><path d="M143 124q7 3 13 0" fill="none" stroke="${k}" stroke-width="1.8" stroke-linecap="round"/>`}
${o.biyik ? `<path d="M151 109q-14-6-32 9 18 2 32-4 14 6 32 4-18-15-32-9z" fill="${o.biyik}" ${cz(1.8)}/>` : ''}
${o.sac ? `<path d="M110 74Q104 12 150 10q46 2 40 64-4-26-16-34-22 10-46 0-14 8-18 34z" fill="${o.sac}" ${cz(2.6)}/>` : ''}
${o.pos ? `<path d="M150 104q-20-9-34 7-9 11-22 5-7-5-2-13-13 1-13 13 2 18 22 17 18-1 28-9 10-5 21-3 11-2 21 3 10 8 28 9 20 1 22-17 0-12-13-13 5 8-2 13-13 6-22-5-14-16-34-7z" fill="${o.pos}" ${cz(2.6)}/><g fill="none" stroke="${koyu(o.pos, 0.3)}" stroke-width="1.700" stroke-linecap="round"><path d="M145 109q-15-3-26 8M144 115q-13-1-22 7M155 109q15-3 26 8M156 115q13-1 22 7M105 125q-10 1-15-5M195 125q10 1 15-5"/></g>` : ''}
${o.gozluk ? `<g fill="#dff0f5" fill-opacity=".28" stroke="${INK}" stroke-width="5"><circle cx="131" cy="83" r="17"/><circle cx="171" cy="83" r="17"/></g><path d="M148 81q2-4 6 0M114 80l-7-3M188 80l6-3" stroke="${INK}" stroke-width="4.500" fill="none"/><path d="M121 76q4-6 10-6M161 76q4-6 10-6" stroke="#fff" stroke-width="2.400" fill="none"/>` : ''}
${o.harf ? '<g fill="none" stroke="#0e4b52" stroke-width="3.200" stroke-linecap="round"><path d="M116 72q14-12 28-2M158 70q13-10 27 2M150 80q-4 16-9 24M122 112q-6 10 4 16M176 112q8 8-3 16M144 44q8-10 14 0 0 8-14 10"/></g>' : ''}
${o.yara ? '<path d="M172 92l12 22M170 100l10-4M175 109l9-5" fill="none" stroke="#a8453a" stroke-width="3" stroke-linecap="round"/>' : ''}
${o.kupe === 0 ? '' : KUPE(o.kupe)}`;
}
// Boyundaki halkanın ön yarısı göğsün üstünden geçer, arka yarısı boynun ardında kalır; yanlarda yalnız ucu görünür
const TAVK_YOL = 'M130.500 149.900Q114 153 114 160A36 12 0 0 0 186 160Q186 153 169.500 149.900';
const cifte = (d, c, w, w2) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w2}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Her dervişin küpesi ve halkası kendine göre. Küpe kulak memesinden (104,118) ve (196,118) sarkar
const KUPE_L = {
  // ham demir halka, ucunda bir köpek dişi
  meczup: `${cifte('M0-9a9 9 0 1 0 .1 0', '#aeb9c2', 7, 3.4)}<path d="M-5 9Q-6 24 1 31 8 22 6 9z" fill="#fdf6e8" ${cz(2.2)}/>`,
  // ağzı aşağı bakan pirinç hilal
  gazi: `<path d="M0-9v5" ${cz(3)}/><path d="M-11-5Q-17 18 0 20 17 18 11-5 9 10 0 10-9 10-11-5z" fill="#f0b83a" ${cz(2.6)}/><circle cy="-8" r="3.500" fill="#f0b83a" ${cz(2)}/>`,
  // gümüş çubuktan elif, altında firuze nokta
  hurufi: `<circle cy="-6" r="4.500" fill="#e8edf0" ${cz(2.2)}/><path d="M-3.500-2Q-5 12-2 22L4 20Q5 8 3.500-2z" fill="#e8edf0" ${cz(2.2)}/><path d="M0 24l7 7-7 7-7-7z" fill="#2fb3bd" ${cz(2.2)}/>`,
  // mercan taneli, püsküllü
  sair: `<path d="M-5 14L-8 34H8L5 14z" fill="#d0442b" ${cz(2.4)}/><path d="M-3 18l-1 14M3 18l1 14" stroke="#7e1f18" stroke-width="1.800"/><circle cy="-4" r="5" fill="#e0a92e" ${cz(2.2)}/><circle cy="7" r="7.500" fill="#e8674c" ${cz(2.4)}/>`,
  // çıngırak
  nefirci: `<path d="M0-8v8" ${cz(3)}/><path d="M-10 16Q-11 0 0-1 11 0 10 16z" fill="#e0a92e" ${cz(2.6)}/><path d="M-12 16h24" ${cz(5)}/><circle cy="21" r="4" fill="#8f5530" ${cz(2)}/>`,
  // üç akçe
  baci: `<circle cy="-3" r="7" fill="#f3cf6a" ${cz(2.2)}/><circle cx="-7" cy="11" r="6.500" fill="#e0a92e" ${cz(2.2)}/><circle cx="7" cy="11" r="6.500" fill="#e0a92e" ${cz(2.2)}/>`,
  // çözülen zincirden iki bakla
  ayici: `${cifte('M0-9q8 0 8 10T0 11-8 1 0-9z', '#c9793f', 7, 3.6)}${cifte('M0 9q7 0 7 9T0 27-7 18 0 9z', '#c9793f', 7, 3.6)}`,
  '': `<circle r="9" fill="none" stroke="${INK}" stroke-width="6.500"/><circle r="9" fill="none" stroke="#e8edf0" stroke-width="3.200"/>`,
};
function KUPE(t) {
  const s = KUPE_L[t] || KUPE_L[''];
  return `<g transform="translate(104 118)">${s}</g><g transform="translate(196 118) scale(-1 1)">${s}</g>`;
}
// c, p: halkanın rengi ve ışığı (hâl aynasında kızarır); arka: sırttan bakışta önde sarkanlar görünmez
const TAVK = (t = '', c, p, arka) => {
  const o = TAVK_YOL,
    h = (r, isik, w = 8) =>
      cifte(o, c || r, w + 5, w).replace(/ stroke-linecap="round"/g, '') +
      `<path d="M117 163q32 14 62 2" fill="none" stroke="${p || isik}" stroke-width="2.200" stroke-linecap="round"/>`,
    // halkanın üstünde a derecedeki yer
    y = (a, r = 36, d = 12) => {
      const q = (a * Math.PI) / 180;
      return [+(150 + r * Math.sin(q)).toFixed(1), +(160 + d * Math.cos(q)).toFixed(1)];
    },
    on = s => (arka ? '' : s);
  switch (t) {
    // kalın demir halka, önünde top
    case 'meczup':
      return (
        h('#aeb9c2', '#f4f7f8', 9) +
        on(
          `<circle cx="150" cy="174" r="8" fill="${c || '#aeb9c2'}" ${cz(2.4)}/><circle cx="147" cy="171" r="2.200" fill="#fff"/>`,
        )
      );
    // perçinli koyu çelik, önünde küçük kalkan
    case 'gazi':
      return (
        h('#6f7f8c', '#c9d2d8', 10) +
        [-68, -42, 42, 68]
          .map(a => `<circle cx="${y(a)[0]}" cy="${y(a)[1]}" r="3.200" fill="#f0b83a" ${cz(1.6)}/>`)
          .join('') +
        on(
          `<path d="M137 164h26q2 18-13 27-15-9-13-27z" fill="#f0b83a" ${cz(2.6)}/><circle cx="150" cy="174" r="5" fill="#b5352a" ${cz(1.8)}/>`,
        )
      );
    // ince gümüş halka, üç harf levhası
    case 'hurufi':
      return (
        h('#dfe7ec', '#fff', 5) +
        on(
          [
            [-38, 0],
            [0, 1],
            [38, 0],
          ]
            .map(([a, b]) => {
              const [x, z] = y(a);
              return `<path d="M${x} ${z + 2}l${b ? 10 : 7} ${b ? 13 : 9}-${b ? 10 : 7} ${b ? 13 : 9}-${b ? 10 : 7}-${b ? 13 : 9}z" fill="${b ? '#2fb3bd' : '#dfe7ec'}" ${cz(2.2)}/>`;
            })
            .join('') + '<path d="M150 180v13" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/>',
        )
      );
    // al ve sarı burma ip, ucunda mercan
    case 'sair':
      return (
        cifte(o, c || '#e0a92e', 14, 9).replace(/ stroke-linecap="round"/g, '') +
        `<path d="${o}" fill="none" stroke="${c ? p : '#b5352a'}" stroke-width="9" stroke-dasharray="5 6"/>` +
        on(
          `<path d="M146 184l-4 20h16l-4-20z" fill="#b5352a" ${cz(2.2)}/><circle cx="150" cy="178" r="8" fill="#e8674c" ${cz(2.4)}/>`,
        )
      );
    // tunç halka, üç çıngırak
    case 'nefirci':
      return (
        h('#b9793a', '#f3cf8a', 7) +
        on(
          [-40, 0, 40]
            .map(a => {
              const [x, z] = y(a);
              return `<g transform="translate(${x} ${z + 9})"><circle r="7" fill="#f0b83a" ${cz(2.2)}/><path d="M-4 1h8M0 1v5" ${cz(1.8)}/></g>`;
            })
            .join(''),
        )
      );
    // altın halka, sıra sıra akçe
    case 'baci':
      return (
        h('#e0a92e', '#fff0b8', 5) +
        on(
          [-58, -30, 0, 30, 58]
            .map(a => {
              const [x, z] = y(a);
              return `<circle cx="${x}" cy="${z + 7}" r="6.500" fill="#f3cf6a" ${cz(2)}/><path d="M${x - 2} ${z + 7}h4" stroke="#a8761c" stroke-width="1.800"/>`;
            })
            .join(''),
        )
      );
    // ayının çözülen zinciri: bakır baklalar, önde açık kalan son bakla
    case 'ayici':
      return (
        `<path d="${o}" fill="none" stroke="${INK}" stroke-width="7"/>` +
        [-88, -64, -42, -21, 0, 21, 42, 64, 88]
          .map((a, i) => {
            const [x, z] = y(a);
            return `<ellipse transform="translate(${x} ${z}) rotate(${(-a * 0.55).toFixed(0)})" rx="${i % 2 ? 5 : 8.5}" ry="${i % 2 ? 4 : 6}" fill="${i % 2 ? c || '#8a4a24' : 'none'}" stroke="${INK}" stroke-width="${i % 2 ? 2 : 6.5}"/>${i % 2 ? '' : `<ellipse transform="translate(${x} ${z}) rotate(${(-a * 0.55).toFixed(0)})" rx="8.500" ry="6" fill="none" stroke="${c || '#c9793f'}" stroke-width="3.200"/>`}`;
          })
          .join('') +
        on(cifte('M150 178q-7 3-7 11t7 10M154 199q4-1 5-5', c || '#c9793f', 7, 3.6))
      );
  }
  return h('#aeb9c2', '#f4f7f8') + on(`<circle cx="150" cy="173" r="6.500" fill="${c || '#aeb9c2'}" ${cz(2.4)}/>`);
};
const benek = L =>
  `<g fill="#3d2115" opacity=".75">${L.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
const POST = (c = '#a4683a') =>
  `<path d="M96 176q12-22 40-14 26 22 52 74 14 26 18 58-12-8-18 4-8-14-20-4-26-46-60-66-18-26-12-52z" fill="${c}" ${cz()}/><path d="M104 180l-12 8 13 3-10 11 14 1M196 268l12 2-6 10 11 5" fill="none" stroke="${koyu(c, 0.4)}" stroke-width="3"/>${benek(
    [
      [118, 184, 6],
      [134, 206, 5],
      [152, 222, 7],
      [168, 250, 5],
      [184, 272, 6],
      [120, 210, 4],
    ],
  )}`;
const ETEK = (c, d = '') =>
  `<g class="eteg"><path d="M104 316q46 14 92 0 10 62 22 104-10 12-20 2-12 14-24 3-12 13-24 1-14 12-26-1-12 10-24-4-8 8-18-2 12-52 22-103z" fill="${c}" ${cz()}/><g fill="none" stroke="${koyu(c, 0.35)}" stroke-width="2.600"><path d="M118 336q-6 40-12 78M140 340q-2 40-4 80M162 340q2 40 8 80M182 336q8 36 16 78"/></g>${d}</g><path d="M102 312q48 15 96 0l2 16q-50 15-100 0z" fill="#e0a92e" ${cz(2.4)}/><circle cx="150" cy="326" r="9" fill="#d0442b" ${cz(2.2)}/>`;
const KAFTAN = (c, ic, k = '#e0a92e') =>
  `<path d="M98 172q52-20 104 0 16 60 12 146 8 90 16 196-34 14-60 4l-20-60-20 60q-28 10-60-4 8-106 16-196-4-86 12-146z" fill="${c}" ${cz()}/><path d="M138 166l12 22 12-22-4 300h-16z" fill="${ic}" ${cz(2.4)}/><path d="M138 166l-2 300M162 166l2 300" stroke="${k}" stroke-width="4" fill="none"/><g fill="none" stroke="${koyu(c, 0.35)}" stroke-width="2.600"><path d="M104 220q-4 60-4 110M196 220q4 60 4 110M92 350q-6 80-10 150M112 350q-4 80-4 160M208 350q6 80 10 150M188 350q4 80 4 160"/></g><path d="M90 318q60 18 120 0l1 20q-61 18-122 0z" fill="${k}" ${cz(2.4)}/>`;
// ——— SINIFLAR ———
const KILIK = {
  meczup: {
    ten: '#dba67a',
    zemin: '#d9b45a',
    govde: (g = {}) =>
      (g.post === false ? '' : POST()) +
      ETEK(
        '#c9463a',
        '<path d="M100 424l8 14 10-12 12 16 12-14 14 14 12-14 14 14 10-14 12 12" fill="none" stroke="#8e1d16" stroke-width="3"/>',
      ) +
      (g.dis === false
        ? ''
        : `<path d="M116 172q34 34 68 0" fill="none" stroke="#6b3b2a" stroke-width="3"/><g fill="#fdf6e8" ${cz(1.6)}><path d="M121 178l3 15 6-11zM133 186l3 17 7-14zM147 190l3 18 7-18zM161 187l4 16 6-18zM174 180l5 13 3-16z"/></g>`),
    bas: '',
  },
  gazi: {
    ten: '#d59a6c',
    zemin: '#c97a5a',
    yara: 1,
    govde: (g = {}) =>
      (g.post === false ? '' : POST('#5f3a24')) +
      ETEK('#1f7a45') +
      `<path d="M98 176q14-10 30-10l6 146q-18 0-32-4-10-70-4-132zM202 176q-14-10-30-10l-6 146q18 0 32-4 10-70 4-132z" fill="#b5352a" ${cz()}/><path d="M128 166l6 146M172 166l-6 146" stroke="#e0a92e" stroke-width="5"/><path d="M196 330l34 92" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M196 330l34 92" stroke="#7a4a30" stroke-width="9" stroke-linecap="round"/><path d="M184 338l26-10" stroke="#e0a92e" stroke-width="8" stroke-linecap="round"/>`,
    bas: `<path d="M108 56Q112-26 150-34q38 8 42 90-42-16-84 0z" fill="#c9302a" ${cz()}/><path d="M124 34q4-40 18-58M150 30v-62M176 34q-4-40-18-58" stroke="#8e1d16" stroke-width="2.600" fill="none"/><path d="M104 52q46-22 92 0l0 18q-46-20-92 0z" fill="#fdf6e8" ${cz()}/><path d="M176 0q30-34 54-30-6 30-44 52z" fill="#fdf6e8" ${cz(2.4)}/><path d="M186 14q16-20 32-32" stroke="#b9a99a" stroke-width="2" fill="none"/>`,
  },
  hurufi: {
    ten: '#dba67a',
    ay: 'mest #2f8f9a',
    zemin: '#7fb5b5',
    harf: 1,
    govde: () =>
      KAFTAN('#f3ead8', '#2f8f9a', '#1f4e8c') +
      '<g fill="none" stroke="#1f4e8c" stroke-width="4" stroke-linecap="round"><path d="M106 214q10 12 20 0M116 230v2M104 262q14-18 18 0v14M112 296v-24M178 210v30M196 252q-14 14-20-4M182 284q10-14 20 0M90 370q14 14 26 0M103 388v2M96 420q18-20 22 2M190 380v34M206 440q-16 14-22-6M196 470q8-12 18 0M98 470v-26"/></g>',
    bas: `<path d="M106 58Q108-22 150-28q42 6 44 86-44-18-88 0z" fill="#1f5a52" ${cz()}/><path d="M150-28v78M128-14q-10 30-8 66M172-14q10 30 8 66" stroke="#e0a92e" stroke-width="4" fill="none"/><path d="M102 56q48-22 96 0l0 18q-48-20-96 0z" fill="#fdf6e8" ${cz()}/><circle cx="150" cy="-30" r="6" fill="#e0a92e" ${cz(2)}/>`,
  },
  sair: {
    ten: '#dba67a',
    zemin: '#a98bcb',
    govde: () =>
      `<path d="M224 150l30-96" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M224 150l30-96" stroke="#8f5530" stroke-width="7" stroke-linecap="round"/><path d="M196 226q-10-60 30-84 34 40 0 92-16 18-30-8z" fill="#c98a4a" ${cz()}/>` +
      KAFTAN('#7a5bb0', '#f3ead8') +
      `<path d="M160 336l40-8 5 30-41 8z" fill="#8f5530" ${cz(2.4)}/><path d="M168 344l26-5M169 352l24-5" stroke="#f3ead8" stroke-width="2.400"/>`,
    bas: `<path d="M112 54q0-70 38-92 38 22 38 92-38-16-76 0z" fill="#d0442b" ${cz()}/><path d="M104 52q46-22 92 0l0 18q-46-20-92 0z" fill="#fdf6e8" ${cz()}/><path d="M110 60q40-16 80 0" stroke="#b9a99a" stroke-width="2.400" fill="none"/><path d="M188 48q26-48 10-88 30 30 8 92z" fill="#2f8f9a" ${cz(2.4)}/><path d="M192 44q16-36 10-66" stroke="#fdf6e8" stroke-width="2" fill="none"/><circle cx="122" cy="52" r="8" fill="#e0a92e" ${cz(2)}/>`,
  },
  nefirci: {
    ten: '#cf9468',
    zemin: '#d9a07a',
    govde: (g = {}) =>
      (g.post === false ? '' : POST('#8a5a34')) +
      ETEK(
        '#4f8a4c',
        `<g fill="#e0a92e" ${cz(2)}>${g.cansol === false ? '' : '<circle cx="112" cy="346" r="9"/><circle cx="132" cy="353" r="9"/>'}${g.cansag === false ? '' : '<circle cx="168" cy="353" r="9"/><circle cx="188" cy="346" r="9"/>'}</g><path d="${g.cansol === false ? '' : 'M112 350v5M132 357v5'}${g.cansag === false ? '' : 'M168 357v5M188 350v5'}" ${cz(2)}/>`,
      ),
    bas: `<path d="M106 56q2-60 44-66 42 6 44 66-44-20-88 0z" fill="#8f5530" ${cz()}/><path d="M112 24q-48-4-46-68 16 34 60 44zM188 24q48-4 46-68-16 34-60 44z" fill="#f6eddc" ${cz()}/><path d="M84-4q10-6 14-14M96 8q10-6 12-14M216-4q-10-6-14-14M204 8q-10-6-12-14" stroke="#b9a99a" stroke-width="2.600" fill="none"/><path d="M102 54q48-22 96 0l0 16q-48-20-96 0z" fill="#d0442b" ${cz()}/>`,
  },
  baci: {
    ten: '#e3b48c',
    ay: 'nakis #b5352a #fdf6e8 #1f4e8c',
    zemin: '#dc93a4',
    kiz: 1,
    kolRenk: '#1f4e8c',
    govde: () =>
      `<path d="M98 172q52-20 104 0 14 70 4 140 24 110 30 236-86 26-172 0 6-126 30-236-10-70 4-140z" fill="#1f4e8c" ${cz()}/><g fill="none" stroke="#123059" stroke-width="2.800"><path d="M84 400q-6 70-8 140M216 400q6 70 8 140M104 220q0 40 2 70M196 220q0 40-2 70"/></g><path d="M132 168l18 34 18-34z" fill="#fdf6e8" ${cz(2.4)}/><path d="M108 322q42 14 84 0l14 160q-56 18-112 0z" fill="#c9463a" ${cz()}/><path d="M104 380q46 16 92 0M100 430q50 18 100 0" stroke="#e0a92e" stroke-width="5" stroke-dasharray="10 6" fill="none"/><path d="M98 308q52 16 104 0l2 18q-54 16-108 0z" fill="#e0a92e" ${cz(2.4)}/><path d="M76 530q74 24 148 0l1 14q-75 24-150 0z" fill="#e0a92e" ${cz(2)}/>`,
    bas: `<path fill-rule="evenodd" d="M150-6q62 4 56 84 2 70 26 104-30 14-50-6l6-34q12-30 4-70-4-26-42-28-38 2-42 28-8 40 4 70l6 34q-20 20-50 6 24-34 26-104-6-80 56-84z" fill="#fdf6e8" ${cz()}/><path d="M104 46q46-26 92 0l2 14q-48-24-96 0z" fill="#d0442b" ${cz(2.4)}/><g fill="#e0a92e" ${cz(1.6)}><circle cx="118" cy="49" r="6"/><circle cx="134" cy="42" r="6"/><circle cx="150" cy="40" r="6"/><circle cx="166" cy="42" r="6"/><circle cx="182" cy="49" r="6"/></g><path d="M88 120q-8 30-16 48M212 120q8 30 16 48" stroke="#c9bba8" stroke-width="2.600" fill="none"/>`,
  },
  ayici: {
    ten: '#cf9468',
    zemin: '#9fbf83',
    govde: (g = {}) =>
      (g.post === false
        ? ''
        : `<path d="M92 176q58-26 116 0 26 90 4 170-14-10-20 4-10-12-22 0l-8-150h-24l-8 150q-12-12-22 0-6-14-20-4-22-80 4-170z" fill="#5a3420" ${cz()}/><path d="M96 220l-10 12M94 260l-8 14M206 220l10 12M208 260l8 14" stroke="#3a2015" stroke-width="4"/>`) +
      ETEK('#a4683a'),
    bas: `<path d="M102 96Q86-24 150-28q64 4 48 124l-14-10q6-44-4-60-30-18-60 0-10 16-4 60z" fill="#5a3420" ${cz()}/><circle cx="110" cy="-8" r="18" fill="#5a3420" ${cz()}/><circle cx="190" cy="-8" r="18" fill="#5a3420" ${cz()}/><circle cx="110" cy="-8" r="8" fill="#c98a5e"/><circle cx="190" cy="-8" r="8" fill="#c98a5e"/><path d="M120 30q30-22 60 0-6 18-30 18t-30-18z" fill="#8a5a34" ${cz(2.4)}/><path d="M142 22q8-6 16 0l-8 9z" fill="${INK}"/><circle cx="128" cy="8" r="4" fill="#e0a92e"/><circle cx="172" cy="8" r="4" fill="#e0a92e"/>`,
  },
};
for (const t in KILIK) KILIK[t].tur = t;
const KIL_BAS = k => ({ ten: k.ten, harf: k.harf, yara: k.yara, kupe: k.tur });
const DAG = L =>
  `<g fill="none" stroke="#a8453a" stroke-width="3.400" stroke-linecap="round">${L.map(([x, y, h = 16]) => `<path d="M${x} ${y}q-3 ${h / 2} 0 ${h}"/>`).join('')}</g>`;
// ayak bileğindeki halka yalnız kalenderî dervişlerde olur; öbür insanlar halka: 0 ile çizilir, ayakkabı giyer
const HALKA = d =>
  `<path d="${d}" stroke="${INK}" stroke-width="12" fill="none"/><path d="${d}" stroke="#e0a92e" stroke-width="7" fill="none"/>`;
// ——— AYAKKABI ——— kalenderî derviş yalınayak gezer (yedi dervişten yalnız Hurufi ile Bacı giyer), öbür herkes giyinik basar. ay: 'tür renk paça nakış'
// carik: ham deri, bağları dolağın üstünden çapraz çıkar. yemeni: alçak deri pabuç, içinde çorap. nakis: nakışlı yün çorapla yemeni
// cizme: dize kadar deri. mest: yumuşak konçlu mest, üstüne pabuç. bez: ayağa sarılı çaput. potin: bugünün ayakkabısı
// yalin: çıplak ayak, renk tenidir; yalnız yazısı öyle diyen kişide
// Çizim sol ayak içindir, sağ ayak onun aynasıdır. Taban y=604
const AYAKKABI = (ay = 'yemeni') => {
  const [tur, r_, p_, n_] = ay.split(' '),
    r =
      r_ ||
      { carik: '#8f5f38', yemeni: '#b5352a', nakis: '#7a2018', cizme: '#8e1d16', mest: '#e0a92e', bez: '#d9c9a8' }[
        tur
      ] ||
      '#2a2230',
    p = p_ || '#efe6d2',
    k = koyu(r, 0.4),
    pk = koyu(p, 0.32),
    paca = `<path d="M112 400Q104 470 113 540L112 590H146L143 540q10-70 8-140z" fill="${p}" ${cz()}/>`,
    kat = `<path d="M124 500q-2 34 1 60M136 506q2 30-1 54" fill="none" stroke="${pk}" stroke-width="2.200" stroke-linecap="round"/>`,
    // alçak pabuç: burnu hafif kalkık, ağzı açık
    pabuc = `<path d="M109 577Q104 587 96 588 90 588 86 583 80 592 87 600 91 604 99 604H147Q153 592 147 575 128 588 109 577z" fill="${r}" ${cz()}/><path d="M90 599q28 3 57-1" fill="none" stroke="${k}" stroke-width="3" stroke-linecap="round"/><path d="M110 585q17 8 37-1" fill="none" stroke="${k}" stroke-width="2"/>`;
  switch (tur) {
    case 'carik':
      return (
        paca +
        `<path d="M110 508q18 8 35-3M111 524q17 8 33-3M112 540q16 8 32-3" fill="none" stroke="${pk}" stroke-width="2" stroke-linecap="round"/><path d="M112 506L144 526 112 546 146 568M145 506L112 526 144 546 111 568" fill="none" stroke="#5a3420" stroke-width="3.400" stroke-linejoin="round"/><path d="M110 566Q106 582 95 585 88 584 85 575 77 588 85 598 89 604 98 604H147Q154 590 147 564 129 576 110 566z" fill="${r}" ${cz()}/><path d="M112 572l3 7M121 575l1 7M130 576l0 7M139 574l-2 7" stroke="#f0dcb4" stroke-width="2.600" stroke-linecap="round"/><path d="M92 597q26 4 54-1" fill="none" stroke="${k}" stroke-width="2.600" stroke-linecap="round"/>`
      );
    case 'nakis': {
      const n = n_ || '#b5352a';
      return (
        paca +
        `<path d="M110 512q18 8 35-1M112 552q16 7 32 0" fill="none" stroke="${n}" stroke-width="4"/><path d="M112 536l6-9 6 10 6-10 6 10 7-10" fill="none" stroke="${n}" stroke-width="3.400" stroke-linejoin="round"/><path d="M118 568l4-5 4 5 4-5 4 5 4-5" fill="none" stroke="${n}" stroke-width="2.600"/>` +
        pabuc
      );
    }
    case 'cizme':
      return (
        paca +
        `<path d="M105 484Q104 524 112 556L111 574Q106 587 96 588 90 588 86 582 79 592 86 600 90 604 98 604H147Q154 590 146 572L145 556Q153 520 152 482 129 496 105 484z" fill="${r}" ${cz()}/><path d="M106 494q23 11 46-2" fill="none" stroke="#e0a92e" stroke-width="4"/><path d="M116 512q0 26 5 44M113 560q14 8 31-1M114 569q14 7 30-1M90 598q28 4 57-1" fill="none" stroke="${k}" stroke-width="2.600" stroke-linecap="round"/><path d="M140 508q2 20-3 38" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".25"/>`
      );
    case 'mest':
      return (
        paca +
        `<path d="M110 540Q113 560 108 590H148L145 538Q128 548 110 540z" fill="#2f2630" ${cz()}/><path d="M129 550v26" stroke="#6b5a66" stroke-width="2.400" stroke-linecap="round"/>` +
        pabuc
      );
    case 'bez':
      return (
        paca +
        `<path d="M112 530Q114 560 108 578 98 584 92 592 88 602 98 604H147Q152 590 146 568L144 528Q128 536 112 530z" fill="${r}" ${cz()}/><path d="M112 544q18 8 33-3M112 558q18 9 34-3M109 574q22 10 38-3M96 592q26-8 52-2" fill="none" stroke="${k}" stroke-width="2.600" stroke-linecap="round"/><path d="M113 538l-15 7 9 4-7 8 14-5" fill="${r}" ${cz(2.2)}/>`
      );
    case 'yalin':
      return `<path data-yalin="1" d="M112 400Q104 470 116 540L108 582q-16 18-2 20h44q6-8-6-18l-2-44q10-70 8-136z" fill="${r}" ${cz()}/><path d="M122 470q6 8 16 2M126 500q0 30 2 50M118 592q8 4 20 2" fill="none" stroke="${k}" stroke-width="2.400" stroke-linecap="round"/>`;
    case 'potin':
      return (
        paca +
        kat +
        `<path d="M110 572Q106 582 95 584 84 588 84 597V601H149Q151 586 147 570 128 580 110 572z" fill="${r}" ${cz()}/><path d="M83 602h67" ${cz(6)}/><path d="M114 582l10 3M112 588l10 3" stroke="#f3ead8" stroke-width="2.600" stroke-linecap="round"/>`
      );
  }
  return paca + kat + pabuc;
};
// ek: [sol, sağ] ayak bileğine takılanlar. ad: uzun etekte yalnız ayak oynar
const BACAKLAR = (ay, ek = [], ad = 'bacak') => {
  const a = AYAKKABI(ay);
  return `<g class="${ad} b"><g transform="translate(306 0) scale(-1 1)">${a}</g>${ek[1] || ''}</g><g class="${ad} a">${a}${ek[0] || ''}</g>`;
};
// bağdaş kuranın ayağında yün çorap
const CORAP = (c = '#efe6d2', n = '#b5352a') =>
  `<path d="M112 388q-30 16-48 2 6-18 34-16zM188 388q30 16 48 2-6-18-34-16z" fill="${c}" ${cz(2.6)}/><path d="M86 377l-6 15M94 377l-5 16M214 377l6 15M206 377l5 16" stroke="${n}" stroke-width="3"/>`;
// Sapı kavrayan parmaklar: avuç sapın arkasında, parmak uçları önünde. x: sapın ortası, y: avucun ortası
const PARMAK = (x, y, t = 'currentColor') =>
  `<g fill="${t}" ${cz(2.2)}>${[-9, -1, 7].map((d, i) => `<rect x="${x - 12}" y="${y + d}" width="${[17, 18, 16][i]}" height="8.500" rx="4.200"/>`).join('')}</g>`;
// ——— BÜTÜN VÜCUT ———
function govdeCiz(k, o = {}) {
  const t = o.ten || k.ten,
    g = koyu(t, 0.32),
    kr = k.kolRenk || t;
  return `
<ellipse cx="152" cy="606" rx="92" ry="11" fill="#3a2a20" opacity=".28"/>
${k.ay ? BACAKLAR(k.ay, k.kiz ? o.zil : [HALKA('M108 556q18 10 38 2') + (o.zil?.[2] || ''), HALKA('M160 558q20 8 38-2') + (o.zil?.[3] || '')], k.kiz ? 'ayak' : 'bacak') : k.kiz || o.uzunEtek ? `<g class="ayak a"><path d="M118 556q-14 34 0 44h36l-2-44z" fill="${t}" ${cz()}/>${o.zil?.[0] || ''}</g><g class="ayak b"><path d="M152 556v44h36q12-10-2-44z" fill="${t}" ${cz()}/>${o.zil?.[1] || ''}</g>` : o.halka === 0 ? BACAKLAR(o.ay) : `<g class="bacak b"><path data-yalin="1" d="M152 404q0 66 12 136l-2 44q-8 14 0 18h44q14-4-4-20l-8-42q8-70-2-140z" fill="${t}" ${cz()}/><path d="M170 470q8 6 16-2M180 500q2 30 0 50M172 592q10 4 22 0" fill="none" stroke="${g}" stroke-width="2.400" stroke-linecap="round"/>${HALKA('M160 564q20 8 40-2')}${o.zil?.[3] || ''}</g><g class="bacak a"><path data-yalin="1" d="M112 400Q104 470 116 540L108 582q-16 18-2 20h44q6-8-6-18l-2-44q10-70 8-136z" fill="${t}" ${cz()}/><path d="M122 470q6 8 16 2M126 500q0 30 2 50M118 592q8 4 20 2" fill="none" stroke="${g}" stroke-width="2.400" stroke-linecap="round"/>${HALKA('M108 562q18 10 38 2')}${o.zil?.[2] || ''}</g>`}
<path d="M98 178q52-20 104 0 14 66-4 150H102q-18-84-4-150z" fill="${t}" ${cz()}/><path d="M132 122v44q18 14 36 0v-44z" fill="${t}" ${cz()}/><path d="M134 134q16 14 32 0v14q-16 10-32 0z" fill="${g}" opacity=".4"/>
<g fill="none" stroke="${g}" stroke-width="2.600" stroke-linecap="round"><path d="M112 190q18 6 32 0M156 190q16 6 32 0M112 226q18 20 36 4M152 230q20 16 36-4M150 236v70M122 262q14 6 24 2M178 262q-14 6-24 2M126 284q12 5 20 1M174 284q-12 5-20 1"/></g><circle cx="126" cy="222" r="2.600" fill="${g}"/><circle cx="174" cy="222" r="2.600" fill="${g}"/>
${DAG([
  [108, 240, 18],
  [114, 250, 14],
])}
${k.govde()}${o.on || ''}
${
  o.arkaKol ??
  `<g class="arkol${o.direk ? ' dolu' : ''}">${cizgiUz('M104 188Q70 236 74 300L66 322', kr, 20)}${
    kr === t
      ? DAG([
          [80, 232, 18],
          [88, 226, 16],
          [74, 252, 16],
        ])
      : ''
  }<path d="M58 312q-6 22 8 26 16 0 16-20-6-14-24-6z" fill="${t}" ${cz(2.6)}/></g>`
}
${o.direk ? `<g class="direkon">${o.direk}${PARMAK(66, 321, t)}</g>` : ''}
${o.kup === 0 ? '' : `<g class="kesk"${o.keskul ? ' data-es="İşlemeli keşkül"' : ''}>${o.keskul || `<path d="M196 330l14 46" ${cz(3)} fill="none"/><path d="M184 372q24-10 58 2-2 38-30 38t-28-40z" fill="#5a2f18" ${cz()}/><path d="M184 372q28 12 58 2" fill="none" stroke="#e0a92e" stroke-width="5"/><path d="M190 370q22-36 46 2" fill="none" stroke="#8b98a3" stroke-width="3.500" stroke-dasharray="6 4"/>`}</g>`}`;
}
const NEFIR = `<g transform="translate(153 121)"><path d="M0-6Q46 6 78-30 96-54 128-66l16 40Q112-22 92 6 54 34 0 8z" fill="#f6eddc" ${cz()}/><path d="M124-68q22 14 22 46" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M124-68q22 14 22 46" stroke="#d0442b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 0l5 14M54-6l9 13M70-20l12 12" stroke="#b9a99a" stroke-width="3" fill="none"/><path d="M8-4l1 11" stroke="#e0a92e" stroke-width="6"/></g>`;
const KAYIS = 'M-8 12Q6 22 22 9';
const kolNefir = (c, t) =>
  `<g id="kol">${NEFIR}${cizgiUz('M198 188Q270 184 212 131', c, 20)}<g transform="translate(-17 -9)"><path d="M208 122q18-12 28 4 2 18-16 22-18-6-12-26z" fill="${t}" ${cz(2.6)}/><path d="M212 130l14-4M214 138l14-2" stroke="${koyu(t, 0.4)}" stroke-width="2"/></g>${
    c === t
      ? DAG([
          [238, 172, 14],
          [230, 180, 14],
        ])
      : ''
  }</g>`;
// haritada yürüyen: boru elinde, aşağıda; üflerken kalkar
const kolYuru = (c, t) =>
  `<g class="kol-in"><g transform="translate(212 316) rotate(100) translate(-204 -127)">${NEFIR}</g>${cizgiUz('M198 188Q228 246 212 316', c, 20)}<path transform="translate(212 316)" d="M-11 4q-5-20 10-22 16 0 13 20-10 12-23 2z" fill="${t}" ${cz(2.6)}/></g>`;
// nisan: [rütbe, takılılar] verilirse sancak, hâle ve sırık da çizilir
// tk: takılı eşyalar. Verilmezse derviş kendi kılığıyla çizilir (açılış ekranı). direk: sırık başka katmanda çizilmediyse
function dervisSvg(tip, o = {}) {
  const L = o.tk || [],
    k = GIYIM.kilik(tip, L),
    kr = k.kolRenk || k.ten,
    N = o.nisan,
    direk = N ? direkCiz(...N) : L.length && GIYIM.direkVar(L) ? GIYIM.direk(L) : '';
  return `<g class="govde2"><g class="sirik">${N && !o.nisansiz ? nisanCiz(N[0]) : ''}</g>${GIYIM.arka(L)}${govdeCiz(k, { direk, on: GIYIM.on(tip, L), keskul: GIYIM.keskul(L), zil: k.kiz ? [GIYIM.zil(L, 130, 566), GIYIM.zil(L, 176, 566)] : [0, 0, GIYIM.zil(L, 127, 566), GIYIM.zil(L, 180, 566)] })}<g class="bas2">${basCiz(KIL_BAS(k))}${k.bas}</g>${k.boyun}${o.kolsuz ? '' : o.yuru ? kolYuru(kr, k.ten) + kolNefir(kr, k.ten).replace('id="kol"', 'class="kol-bo"') : kolNefir(kr, k.ten)}</g>`;
}
// ——— SIRT ——— semah dönüşünde arkadan görünüş. Çizim önden bakar gibidir, dönerken kukla onu aynalar.
// SIRTI: {g: kılığın arkası, b: başlığın arkası}. Yazılmayan başlık iki yandan da aynıdır
const tokasiz = s => s.replace(/<circle cx="150" cy="326"[^>]*>/, ''),
  KAFTAN_SIRT = (c, k = '#e0a92e') =>
    `<path d="M98 172q52-20 104 0 16 60 12 146 8 90 16 196-80 22-160 0 8-106 16-196-4-86 12-146z" fill="${c}" ${cz()}/><path d="M116 170q34 22 68 0" fill="none" stroke="${k}" stroke-width="4"/><g fill="none" stroke="${koyu(c, 0.35)}" stroke-width="2.600"><path d="M150 184V312M150 344V524M104 220q-4 60-4 110M196 220q4 60 4 110M92 350q-6 80-10 150M120 350q-4 80-6 164M208 350q6 80 10 150M180 350q4 80 6 164"/></g><path d="M90 318q60 18 120 0l1 20q-61 18-122 0z" fill="${k}" ${cz(2.4)}/>`;
const SIRTI = {
  meczup: { g: g => (g.post ? POST() : '') + tokasiz(KILIK.meczup.govde({ post: false, dis: false })) },
  gazi: {
    g: g =>
      tokasiz(ETEK('#1f7a45')) +
      `<path d="M98 176q52-22 104 0 10 62 4 132-56 14-112 0-6-62 4-132z" fill="#b5352a" ${cz()}/><path d="M116 170q34 20 68 0M96 302q54 14 108 0" stroke="#e0a92e" stroke-width="5" fill="none"/><path d="M150 186v118M118 192q10 50 4 108M182 192q-10 50-4 108" stroke="#7e1f18" stroke-width="2.600" fill="none"/><path d="M196 330l34 92" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M196 330l34 92" stroke="#7a4a30" stroke-width="9" stroke-linecap="round"/><path d="M184 338l26-10" stroke="#e0a92e" stroke-width="8" stroke-linecap="round"/>`,
  },
  hurufi: {
    g: () =>
      KAFTAN_SIRT('#f3ead8', '#1f4e8c') +
      '<g fill="none" stroke="#1f4e8c" stroke-width="4" stroke-linecap="round"><path d="M108 214q10 12 20 0M118 230v2M108 262q14-18 18 0v14M182 210v30M196 262q-14 14-20-4M98 380q14 14 26 0M111 398v2M100 440q18-20 22 2M190 380v34M206 450q-16 14-22-6"/></g>',
  },
  sair: {
    g: () =>
      KAFTAN_SIRT('#7a5bb0') +
      `<path d="M100 188Q150 210 204 246" fill="none" stroke="${INK}" stroke-width="11"/><path d="M100 188Q150 210 204 246" fill="none" stroke="#8f5530" stroke-width="6"/>` +
      KILIK.sair.govde().split('<path d="M98 172')[0],
    b: k => k.bas.replace(/<circle cx="122" cy="52"[^>]*>/, ''),
  },
  nefirci: { g: g => (g.post ? POST('#8a5a34') : '') + tokasiz(KILIK.nefirci.govde({ ...g, post: false })) },
  baci: {
    g: () =>
      `<path d="M98 172q52-20 104 0 14 70 4 140 24 110 30 236-86 26-172 0 6-126 30-236-10-70 4-140z" fill="#1f4e8c" ${cz()}/><g fill="none" stroke="#123059" stroke-width="2.800"><path d="M84 400q-6 70-8 128M216 400q6 70 8 128M150 350v176M118 350q-8 90-10 180M182 350q8 90 10 180M104 220q0 40 2 70M196 220q0 40-2 70"/></g><path d="M98 308q52 16 104 0l2 18q-54 16-108 0z" fill="#e0a92e" ${cz(2.4)}/><path d="M146 328l-18 66 14 6 10-64zM154 328l18 66-14 6-10-64z" fill="#c9463a" ${cz(2.4)}/><path d="M150 326q-30-24-36 0 6 22 36 0 30-24 36 0-6 22-36 0z" fill="#c9463a" ${cz(2.4)}/><path d="M76 530q74 24 148 0l1 14q-75 24-150 0z" fill="#e0a92e" ${cz(2)}/>`,
    b: () =>
      `<path d="M150-6q62 4 56 84 2 70 26 104-82 26-164 0 24-34 26-104-6-80 56-84z" fill="#fdf6e8" ${cz()}/><path d="M150 72v112M126 76q0 60-20 108M174 76q0 60 20 108M88 120q-8 30-16 48M212 120q8 30 16 48" stroke="#c9bba8" stroke-width="2.600" fill="none"/><path d="M95 60q55-22 110 0l1 14q-56-20-112 0z" fill="#d0442b" ${cz(2.4)}/>`,
  },
  ayici: {
    g: g =>
      tokasiz(ETEK('#a4683a')) +
      (g.post
        ? `<path d="M92 176q58-26 116 0 26 90 4 170-14-10-20 4-10-12-22 0-20 12-40 0-12-12-22 0-6-14-20-4-22-80 4-170z" fill="#5a3420" ${cz()}/><path d="M96 220l-10 12M94 260l-8 14M206 220l10 12M208 260l8 14M128 214l-5 14M172 214l5 14M150 236v16M122 268l-4 14M178 268l4 14M150 290v14" stroke="#3a2015" stroke-width="4" stroke-linecap="round"/><ellipse cx="150" cy="344" rx="15" ry="13" fill="#6f4630" ${cz(2.6)}/>`
        : ''),
    b: () =>
      `<circle cx="110" cy="-8" r="18" fill="#5a3420" ${cz()}/><circle cx="190" cy="-8" r="18" fill="#5a3420" ${cz()}/><path d="M102 96Q86-24 150-28q64 4 48 124 2 34-10 54-38 16-76 0-12-20-10-54z" fill="#5a3420" ${cz()}/><path d="M150 0v16M128 14l-4 14M172 14l4 14M150 46v16M122 60l-3 14M178 60l3 14M136 88l-2 14M164 88l2 14M150 116v14" stroke="#3a2015" stroke-width="4" stroke-linecap="round" fill="none"/>`,
    kupe: 1,
  },
};
function dervisSirt(tip, L = []) {
  const E = GIYIM.sirti(tip, L),
    S = SIRTI[tip] || SIRTI.meczup,
    k = KILIK[tip] || KILIK.meczup,
    t = k.ten,
    g = koyu(t, 0.32),
    kd = koyu(t, 0.34),
    KP = KUPE(k.tur);
  return {
    govde: `${E.yan}<path d="M98 178q52-20 104 0 14 66-4 150H102q-18-84-4-150z" fill="${t}" ${cz()}/><path d="M132 122v44q18 14 36 0v-44z" fill="${t}" ${cz()}/><path d="M134 130q16 12 32 0v12q-16 9-32 0z" fill="${g}" opacity=".4"/><path d="M150 188V306M116 200q22 8 20 46M184 200q-22 8-20 46M132 292q8 6 12 16M168 292q-8 6-12 16" fill="none" stroke="${g}" stroke-width="2.600" stroke-linecap="round"/>${S.g(E)}${E.ust}${E.boyun}`,
    bas: `<path d="M111 88q-13-6-11 7 2 14 14 13M189 88q13-6 11 7-2 14-14 13" fill="${t}" ${cz(2.6)}/><path d="M132 156V126Q112 112 112 76 110 20 150 18 190 20 188 76 188 112 168 126V156z" fill="${t}"/><path d="M112 78Q110 20 150 18 190 20 188 78 187 92 182 102 176 98 170 108 160 104 150 110 140 104 130 108 124 98 118 102 113 92 112 78z" fill="${koyu(t, 0.2)}"/><path d="M132 156V126Q112 112 112 76 110 20 150 18 190 20 188 76 188 112 168 126V156" fill="none" ${cz()}/><ellipse cx="138" cy="36" rx="13" ry="7" fill="#fff" opacity=".2" transform="rotate(-24 138 36)"/><path d="M143 118q-2 12 0 24M157 118q2 12 0 24" fill="none" stroke="${kd}" stroke-width="2.200" stroke-linecap="round"/>${k.harf ? '<path d="M142 76q8-10 14 0 0 8-14 10" fill="none" stroke="#0e4b52" stroke-width="3.200" stroke-linecap="round"/>' : ''}${S.kupe ? '' : KP}${E.bas(S.b ? S.b(k) : k.bas)}${S.kupe ? KP : ''}`,
  };
}
// Rütbeler sırığa, hâleye ve kuşağa işlenir. nisanCiz gövdenin arkasında kalanlar, direkCiz elde tutulan sırık
const SAP = d => `<path d="${d}" stroke="${INK}" stroke-width="13"/><path d="${d}" stroke="#7a4a30" stroke-width="8"/>`;
function direkCiz(r, tk) {
  if (r.g) return SAP('M66 604V196') + (tk ? GIYIM.direk(tk, 1) : '');
  return tk
    ? GIYIM.direk(tk)
    : `<path d="M66 604V150" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M66 604V150" stroke="#7a4a30" stroke-width="7" stroke-linecap="round"/><path d="M62 176q-44-6-58 26 28 18 58 6zM70 182q22 0 28 14-12 14-28 8z" fill="#c9d2d8" ${cz()}/>`;
}
function nisanCiz(r) {
  const M = n => MADEN[n];
  return (
    (r.t
      ? `<g transform="translate(150 74)">${Array.from({ length: 8 + r.t * 4 }, (_, i) => `<path transform="rotate(${(i * 360) / (8 + r.t * 4)}) translate(0 ${-92 - r.t * 4})" d="M-8 8Q-11-10 0-${18 + r.t * 4} 11-10 8 8z" fill="${M(r.t)}" ${cz(1.8)}/>`).join('')}<circle r="${88 + r.t * 4}" fill="none" stroke="${M(r.t)}" stroke-width="${3 + r.t}"/></g>`
      : '') +
    (r.g
      ? `<g transform="translate(66 604)"><path d="M0 0V-${470 + r.g * 20}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0V-${470 + r.g * 20}" stroke="#7a4a30" stroke-width="8" stroke-linecap="round"/><g transform="translate(0 -${466 + r.g * 20})"><path d="M0 4q-${30 + r.g * 9}-12-${54 + r.g * 12} 2q14 18 0 ${32 + r.g * 9}q${24 + r.g * 6}-12 ${54 + r.g * 12} 0z" fill="#c9302a" stroke="${M(r.g)}" stroke-width="5"/><circle cy="-8" r="10" fill="${M(r.g)}" ${cz(2.4)}/></g></g>`
      : '') +
    (r.o
      ? `<g transform="translate(262 604)"><path d="M-${34 + r.o * 5}-${26 + r.o * 3}h${68 + r.o * 10}q0 ${26 + r.o * 3}-${34 + r.o * 5} ${26 + r.o * 3}t-${34 + r.o * 5}-${26 + r.o * 3}z" fill="#3a2420" stroke="${M(r.o)}" stroke-width="5"/>${Array.from({ length: r.o }, (_, i) => `<circle cx="${(i - (r.o - 1) / 2) * 18}" cy="-${12 + r.o}" r="5" fill="${M(r.o)}"/>`).join('')}<path d="M-14-${36 + r.o * 3}q-8-12 0-24M12-${36 + r.o * 3}q-8-12 0-24" stroke="#fdf6e8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`
      : '')
  );
}
let giyili = '';
function kilikGiy(tip, tk = [], r = { g: 0 }, ntk = null) {
  const z = tip + '|' + tk + '|' + r.g + '|' + (ntk ? 1 : 0);
  if (giyili === z) return;
  const ilk = !giyili.startsWith(tip + '|');
  giyili = z;
  const e = document.getElementById('dervisic');
  e.innerHTML = dervisSvg(tip, { kolsuz: 1, tk, nisansiz: 1, nisan: [r, ntk] });
  KUKLA.giydir(e, tip, { kol: GIYIM.kol(tip, tk), tk });
  return !ilk;
}
function nisanTak(r) {
  const e = document.getElementById('nisan'),
    z = r.g + '-' + r.t + '-' + r.o;
  if (e.dataset.z === z) return;
  e.dataset.z = z;
  e.innerHTML = nisanCiz(r);
}
const bust = (ic, o = {}) =>
  `<svg class="${o.s || 'kbas'}" viewBox="${o.v || '50 -52 200 250'}" aria-hidden="true">${ic}</svg>`;
const OMUZ = (c, t, p = '') =>
  `<path d="M58 214q4-44 56-50h72q52 6 56 50z" fill="${c}" ${cz()}/><path d="M132 124v42q18 14 36 0v-42z" fill="${t}" ${cz()}/>${p}`;
const omuzRenk = k =>
  k.sirt?.renk ||
  k.kolRenk ||
  { hurufi: '#f3ead8', sair: '#7a5bb0', ayici: '#5a3420', gazi: '#b5352a' }[
    Object.keys(KILIK).find(q => KILIK[q].zemin === k.zemin)
  ] ||
  k.ten;
const omuzPost = k =>
  k.sirt
    ? k.sirt.benek
      ? `<g fill="${k.sirt.benek}">${[
          [78, 190],
          [96, 202],
          [108, 182],
          [222, 190],
          [204, 202],
          [192, 182],
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`)
          .join('')}</g>`
      : ''
    : k.zemin === KILIK.meczup.zemin || k.zemin === KILIK.nefirci.zemin
      ? `<path d="M58 214q2-40 44-48 30 8 44 48z" fill="#a4683a" ${cz()}/>${benek([
          [84, 196, 5],
          [104, 184, 5],
          [116, 204, 6],
        ])}`
      : '';
const kilikBas = (tip, tk = []) => {
  const k = GIYIM.kilik(tip, tk);
  return bust(OMUZ(omuzRenk(k), k.ten, omuzPost(k)) + basCiz(KIL_BAS(k)) + k.bas + k.boyun);
};
// Hâl aynası
const portreCiz = (tip, sr, tk = []) => {
  const n = [0, 1, 1, 2, 3, 3, 4][sr],
    isi = sr === 2,
    coz = sr === 5,
    bn = tk.find(n => GIYIM.sinif[n] === 'boyun'),
    k = GIYIM.kilik(tip, tk),
    Y = (x, y, r, f = '#ffd76a') =>
      `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3z" fill="${f}"/>`,
    z = [
      ['#b9b39a', '#8f8a76'],
      [k.zemin, '#f3dfb0'],
      ['#d8803a', '#f0b45a'],
      ['#5a1f1a', '#b5482a'],
      ['#140a10', '#5a2418'],
    ][n];
  if (isi) z.splice(0, 2, '#e3a860', '#f6dc9c');
  const omz = OMUZ(omuzRenk(k), k.ten, omuzPost(k)),
    yuz =
      basCiz({
        ...KIL_BAS(k),
        harf: k.harf || n === 2 || n === 3,
        cizgi: [1, 1, 2, 3][n],
        goz: n === 3 ? 'kapali' : '',
        ...(n ? {} : k.kiz ? { kas: INK, sacArka: '#3a2420' } : { sakal: '#3a2420', sac: '#3a2420', kas: '#3a2420' }),
      }) + k.bas;
  return `<svg class="portre" viewBox="62 -38 176 236" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${PORTRE[sr][0]}"><defs><radialGradient id="pz" cy=".42" r=".7"><stop stop-color="${z[1]}"/><stop offset="1" stop-color="${z[0]}"/></radialGradient><linearGradient id="coz" x1="0" x2="1" y1=".6" y2=".3"><stop offset=".4" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="cozm" maskUnits="userSpaceOnUse" x="40" y="-60" width="220" height="280"><rect x="40" y="-60" width="220" height="280" fill="url(#coz)"/></mask></defs><rect x="40" y="-60" width="220" height="280" fill="url(#pz)"/>
${n >= 2 ? `<g opacity="${n === 2 ? 0.5 : 0.9}">${Array.from({ length: 18 }, (_, i) => `<path transform="translate(150 74) rotate(${i * 20}) translate(0 -${n === 4 ? 86 : 92})" d="M-9 8Q-12-12 0-30 12-12 9 8z" fill="${i % 2 ? '#e0a92e' : '#d8481f'}" ${cz(1.4)}/>`).join('')}</g>` : ''}
${
  n === 4
    ? `<g opacity=".3">${omz}${k.bas}</g><g class="isik"><path d="M150 0q46 60 34 108-8 34-34 40-26-6-34-40Q104 60 150 0z" fill="#f59a2e" ${cz(2.4)}/><path d="M150 46q24 34 17 66-5 22-17 26-12-4-17-26-7-32 17-66z" fill="#fff0b8"/></g>${Y(92, 20, 8)}${Y(214, 34, 7)}${Y(96, 120, 6)}${Y(210, 120, 8)}`
    : coz
      ? `${omz}<g mask="url(#cozm)">${yuz}</g><g class="toz">${[
          [168, 10, 10],
          [190, 34, 8],
          [204, 64, 12],
          [182, 76, 7],
          [212, 100, 8],
          [196, 122, 10],
          [176, 104, 7],
          [218, 20, 7],
          [172, 130, 6],
          [160, 52, 6],
          [222, 140, 7],
          [186, -12, 8],
        ]
          .map(a => Y(...a))
          .join('')}</g>`
      : omz + yuz
}
${bn && !k.boyun.includes(TAVK(k.tur)) ? '' : TAVK(k.tur, isi ? '#d98a5e' : n === 2 ? '#ff8a3a' : n === 3 ? '#ffb35a' : n === 4 ? '#ffe3a0' : '', n > 1 ? '#fff3c4' : isi ? '#fff' : '')}${bn ? `<g transform="translate(0 -6)">${k.boyun.replace(TAVK(k.tur), '')}</g>` : ''}</svg>`;
};
// Yoldaş ve muhatap yüzleri
const YUZ_ZEMIN = ['#d9b45a', '#a98bcb', '#7fb5b5', '#dc93a4', '#9fbf83', '#d9a07a'];
const yuzH = y =>
    [...((y.deri || '') + (y.tac || '') + (y.sakal || '') + (y.yazma || ''))].reduce((a, c) => a + c.charCodeAt(0), 0),
  yuzRenk = y => (y.post ? '#8a5a34' : ['#7a5bb0', '#1f4e8c', '#1f7a45', '#b5352a', '#2f8f9a'][yuzH(y) % 5]);
// Toplulukların başlıkları: yüz tarifinde baslik: 'avsar' diye yazılır, portrede de sahnede de aynı çizim çıkar
const ORTU = (c, k = '') =>
  `<path fill-rule="evenodd" d="M150-4q60 4 54 82 2 60 22 88-30 10-46-6l6-28q10-28 4-64-4-26-40-28-36 2-40 28-6 36 4 64l6 28q-16 16-46 6 20-28 22-88-6-78 54-82z" fill="${c}" ${cz()}/>${k}`;
const PULLAR = (y, e, c, n = 7, r = 5) =>
  `<g fill="${c}" ${cz(1.8)}>${Array.from({ length: n }, (_, i) => {
    const u = (i / (n - 1)) * 2 - 1;
    return `<circle cx="${(150 + u * 42).toFixed(1)}" cy="${(y + e * u * u).toFixed(1)}" r="${r}"/>`;
  }).join('')}</g>`;
const ORGU = c =>
  [1, -1]
    .map(
      q =>
        `<g transform="translate(150 0) scale(${q} 1)"><path d="M42 70q16 40 8 78 4 44-6 74" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M42 70q16 40 8 78 4 44-6 74" fill="none" stroke="${c}" stroke-width="11.500" stroke-linecap="round"/><path d="M47 96l12 6M46 116l12 6M45 138l11 6M45 160l11 6M42 182l11 6" ${cz(2)}/><path d="M36 214h16v12h-16z" fill="#c22f25" ${cz(2)}/></g>`,
    )
    .join('');
const BASLIK = {
  // taşbaskıda subaşı ile Durmuş ayrılsın diye: birinde sarıklı börk ve sorguç, birinde eski keçe külah
  subasi: () =>
    `<path d="M114 22Q112-40 150-52 188-40 186 22z" fill="#b5352a" ${cz()}/><path d="M132-34q-6 24-4 48M168-34q6 24 4 48" fill="none" stroke="#7a2018" stroke-width="2.600"/><path d="M178-6q26-22 20-60 22 24 0 66z" fill="#fdf6e8" ${cz(2.4)}/><path d="M97 56Q86 16 120 6q34-12 66 2 28 12 17 48-52-24-106 0z" fill="#fdf6e8" ${cz()}/><path d="M100 42q42-32 92-26M106 24q44-20 90 14M132 5q40 6 66 38" fill="none" stroke="#b9a99a" stroke-width="2.600"/>`,
  durmus: () =>
    `<path d="M106 54Q102-2 138-22q18-8 26 4 30 22 30 72-44-18-88 0z" fill="#a08a68" ${cz()}/><path d="M124-4q14 8 34 2M118 16q26 10 60 0" fill="none" stroke="#6b5638" stroke-width="2.800"/><path d="M104 60q46-24 92 0l0-17q-46-22-92 0z" fill="#7a4f2e" ${cz()}/>`,
  avsar: () =>
    `<path d="M108 48Q112-26 146-40q42 8 48 88-44-20-86 0z" fill="#a9764a" ${cz()}/><path d="M124-4q24-12 54 0M118 18q32-14 68 0" fill="none" stroke="#7a4f2e" stroke-width="3"/><path d="M99 60q51-30 102 0l-2-26q-49-26-98 0z" fill="#3a2a30" ${cz()}/><path d="M104 46q46-24 92 0" fill="none" stroke="#d0442b" stroke-width="5" stroke-dasharray="9 6"/><path d="M196 44q18 8 14 40l-12-4q2-20-8-28z" fill="#3a2a30" ${cz(2.4)}/>`,
  avsarkadin: () =>
    ORTU('#fdf6e8') +
    `<path d="M103 54q47-28 94 0l-6-52q-41-22-82 0z" fill="#c22f25" ${cz()}/><path d="M108 24q42-22 84 0" fill="none" stroke="#f0bd3a" stroke-width="5"/><path d="M112 12l8-8 8 6 8-8 8 6 8-7 8 7 8-6 8 7 8-5" fill="none" stroke="#fdf6e8" stroke-width="3"/>` +
    PULLAR(39, 13, '#f0bd3a'),
  barak: () =>
    ORTU(
      '#fdf6e8',
      '<g stroke="#b5352a" stroke-width="2.200" fill="none"><path d="M112 14q38-22 76 0M102 78q-2 44-18 78M94 84q0 36-14 62M198 78q2 44 18 78M206 84q0 36 14 62"/></g>',
    ) +
    `<path d="M102 46q48-26 96 0" fill="none" stroke="${INK}" stroke-width="19"/><path d="M103 41q47-25 94 0M102 51q48-26 96 0" fill="none" stroke="#4a3a34" stroke-width="5.500"/>`,
  barakkadin: () =>
    ORTU('#4a2f6b') +
    `<path d="M100 54q50-28 100 0l8-66q-58-34-116 0z" fill="#2a2036" ${cz()}/><path d="M96 14q54-30 108 0M94-4q56-32 112 0" fill="none" stroke="#a8437a" stroke-width="7"/><path d="M99 34q51-28 102 0" fill="none" stroke="#e0a92e" stroke-width="4"/>` +
    PULLAR(38, 14, '#dfe7ec', 8, 4.6),
  nus: () =>
    `<path d="M118 20Q122-18 150-20q28 2 32 40z" fill="#2f8a63" ${cz()}/><path d="M99 58Q92 14 150 8q58 6 51 50-51-22-102 0z" fill="#fdf6e8" ${cz()}/><path d="M103 44q42-30 94-20M112 26q42-14 84 20M130 12q26 4 58 30" fill="none" stroke="#b9a99a" stroke-width="2.600"/>`,
  nuskadin: () =>
    ORTU(
      '#fdf6e8',
      `<path d="M103 48q47-26 94 0l-1-13q-46-24-92 0z" fill="#2f8a63" ${cz(2.4)}/><path d="M112 37l4-4M126 31l4-3M142 28h5M158 28h5M173 31l4 3M187 36l4 4" stroke="#f0bd3a" stroke-width="4" stroke-linecap="round"/><path d="M90 146q-4 10-8 14M210 146q4 10 8 14" stroke="#2f8a63" stroke-width="5"/>`,
    ),
  ermenikadin: () =>
    ORTU('#f3ead8') +
    `<path d="M106 50q44-22 88 0l-10-54q-34-14-68 0z" fill="#8e1d3a" ${cz()}/><path d="M118 2q32-14 64 0" fill="none" stroke="#e0a92e" stroke-width="4"/><path d="M106 36q44-22 88 0" fill="none" stroke="#e0a92e" stroke-width="4"/>` +
    PULLAR(38, 13, '#f0bd3a', 9, 4),
  mevlevi: () =>
    `<path d="M106 56Q100 0 114-50 150-70 186-50 200 0 194 56 150 34 106 56z" fill="#b98a55" ${cz()}/><path d="M122-46Q112 0 118 46M136-52q-6 40-4 90" fill="none" stroke="#8f6538" stroke-width="2.600"/><path d="M168-50q10 44 8 90" fill="none" stroke="#dcb27a" stroke-width="5" stroke-linecap="round"/>`,
  mevlana: () =>
    `<path d="M112 30Q106-14 118-56q32-16 64 0 12 42 6 86z" fill="#b98a55" ${cz()}/><path d="M168-52q8 30 8 56" fill="none" stroke="#dcb27a" stroke-width="5" stroke-linecap="round"/><path d="M196 26q26 16 20 62 4 40-8 74l-16-6q10-40 2-76-4-24-14-34z" fill="#fdf6e8" ${cz()}/><path d="M98 58Q84 26 102 4q48-22 96 0 18 22 4 54-52-24-104 0z" fill="#fdf6e8" ${cz()}/><path d="M100 46q46-34 98-26M100 24q44-24 98 12M118 2q40 0 78 46M206 80q4 36-4 74" fill="none" stroke="#b9a99a" stroke-width="2.600"/>`,
  ermenikiz: () =>
    ORGU('#3a2420') +
    `<path d="M106 60Q104 10 150 8q46 2 44 52-10-26-44-26T106 60z" fill="#3a2420" ${cz()}/><path d="M112 32q38-20 76 0l-8-36q-30-12-60 0z" fill="#c9463a" ${cz()}/>` +
    PULLAR(28, 9, '#f0bd3a', 6, 4),
};
// Dönen semazen: sağ avuç göğe, sol avuç yere. Ayağı (150,560)'ta
const SEMAZEN = (sakal = '#6a4a34', ten = '#d9a47c') =>
  `<path d="M140 470l-3 62h18l-1-62z" fill="#fdf6e8" ${cz()}/><path d="M137 516l-1 30q-2 14 14 14h22q0-12-16-18l-1-26q-9 5-18 0z" fill="#2f2630" ${cz()}/><path d="M112 308Q100 390 8 452q-8 18 10 20 24 20 48 8 22 18 46 4 20 18 44 4 24 16 46 0 26 12 46-6 26 8 44-14 6-10-6-18-86-56-100-142z" fill="#fdf6e8" ${cz()}/><path d="M122 330Q112 420 66 478M136 332Q134 420 112 482M152 334v152M168 332q2 88 34 150M182 328q14 84 66 146" fill="none" stroke="#b9a99a" stroke-width="3"/><path d="M12 458q36 14 60 6 20 12 42 4 20 12 42 2 24 10 44-2 24 8 46-6 20 6 40-8" fill="none" stroke="#dccfb8" stroke-width="5"/>${[
    ['M190 196Q244 180 262 84', 'M250 86q-4-26 12-30 18 4 12 30z'],
    ['M110 196Q56 214 34 268', 'M22 262q-10 24 4 32 18 2 22-22z'],
  ]
    .map(
      ([a, e]) =>
        `<path d="${e}" fill="${ten}" ${cz(2.6)}/><path d="${a}" fill="none" stroke="${INK}" stroke-width="35" stroke-linecap="round"/><path d="${a}" fill="none" stroke="#fdf6e8" stroke-width="28" stroke-linecap="round"/>`,
    )
    .join(
      '',
    )}<path d="M134 136h34v40h-34z" fill="${ten}" ${cz(2.6)}/><path d="M98 176q52-22 104 0 6 70-14 136-38 10-76 0-20-66-14-136z" fill="#fdf6e8" ${cz()}/><path d="M134 168l16 40 16-40" fill="none" ${cz(2.6)}/><path d="M108 300q42 12 84 0l2 18q-44 12-88 0z" fill="#3a2a30" ${cz(2.4)}/><g transform="rotate(8 150 150)">${basCiz({ ten, sakal, kas: sakal, cizgi: 1, kupe: 0, goz: 'kapali' })}${BASLIK.mevlevi()}</g>`;
const yuzBas = y => {
  const h = yuzH(y);
  return `${basCiz({ ten: y.deri, sakal: y.sakal, biyik: y.biyik ? y.sac || INK : 0, sac: !y.tac && !y.kulah && !y.yazma && !y.baslik && y.sac, kas: y.kassiz ? 0 : y.sakal || y.sac || '#3a2420', kupe: y.kulah ? 1 : 0, cizgi: h % 3 })}${y.yazma ? `<path fill-rule="evenodd" d="M150-4q60 4 54 82 2 60 22 88-30 10-46-6l6-28q10-28 4-64-4-26-40-28-36 2-40 28-6 36 4 64l6 28q-16 16-46 6 20-28 22-88-6-78 54-82z" fill="${y.yazma}" ${cz()}/><path d="M106 44q44-22 88 0" stroke="#d0442b" stroke-width="7" stroke-dasharray="7 6" fill="none"/>` : ''}${y.tac ? `<path d="M98 54Q96 10 128-4q22-18 48 2 30 12 26 56-52-20-104 0z" fill="${y.tac}" ${cz()}/><path d="M104 40q30-30 78-32M100 52q44-34 98-14M126 0q30 4 60 40" stroke="${koyu(y.tac, 0.28)}" stroke-width="2.600" fill="none"/>` : ''}${y.kulah ? `<path d="M106 54Q118-30 158-34l32 88q-42-16-84 0z" fill="${y.kulah}" ${cz()}/>` : ''}${y.bas ? `<path d="M104 50q46-22 92 0l0 16q-46-20-92 0z" fill="${y.bas}" ${cz()}/>` : ''}${y.baslik ? BASLIK[y.baslik]() : ''}`;
};
function yuzYeni(y, ek = '') {
  const h = yuzH(y),
    g = yuzRenk(y);
  return `<svg class="yuz ${ek}" viewBox="52 -30 196 196" aria-hidden="true"><rect x="52" y="-30" width="196" height="196" fill="${YUZ_ZEMIN[h % 6]}"/>${OMUZ(g, y.deri)}${yuzBas(y)}</svg>`;
}
// Pirler: alev hâlesiyle
const HALE = `<g transform="translate(150 70)">${Array.from({ length: 22 }, (_, i) => `<path class="hdil" style="animation-delay:-${((i * 0.37) % 1.6).toFixed(2)}s" transform="rotate(${(i * 360) / 22})" d="M-13-84Q-18-112 0-${i % 2 ? 150 : 132} 16-112 13-84z" fill="${i % 2 ? '#f59a2e' : '#d8481f'}" ${cz(1.6)}/>`).join('')}<circle r="88" fill="#ffe3a0" ${cz(2.4)}/><circle r="78" fill="none" stroke="#e0a92e" stroke-width="3"/></g>`;
const pirTaki = a => ['', 'meczup', 'gazi', 'hurufi', 'sair', 'nefirci'][yuzH(a) % 6];
function pirSvg(a, o = {}) {
  const t = a.deri || '#e3b48c',
    sak = a.sakal,
    g = a.cubbe
      ? KAFTAN(a.cubbe, '#f3ead8')
      : a.yaprak
        ? `<g fill="#4f8a4c" ${cz(2.2)}>${[104, 128, 152, 176, 196].map((x, i) => `<path d="M${x} 312q-20 46 0 ${84 + (i % 2) * 14} 22-46 0-${84 + (i % 2) * 14}z"/>`).join('')}</g><path d="M100 312q50 14 100 0" stroke="#6b3b2a" stroke-width="7" fill="none"/>`
        : ETEK('#8f5530');
  const bs =
    (a.nur
      ? `<path d="M112 76Q110 20 150 18 190 20 188 76 188 112 168 130 150 144 132 130 112 112 112 76z" fill="#fffdf0" ${cz()}/><circle cx="150" cy="78" r="26" fill="#ffe9a8"/>`
      : basCiz({
          ten: t,
          sakal: sak,
          uzun: !!sak,
          biyik: a.biyik ? INK : 0,
          kas: sak || a.biyik ? sak || INK : 0,
          cizgi: 2,
          kupe: a.cubbe ? 0 : pirTaki(a),
        })) +
    (a.tac
      ? `<path d="M106 56Q104-36 150-46q46 10 44 102-44-18-88 0z" fill="${a.tac}" ${cz()}/><path d="M150-46v96M126-30q-10 40-8 82M174-30q10 40 8 82" stroke="${koyu(a.tac, 0.35)}" stroke-width="3" fill="none"/>`
      : '') +
    (a.boynuz ? KILIK.nefirci.bas : '') +
    (a.baslik ? BASLIK[a.baslik]() : '');
  if (o.bas) return HALE + OMUZ(a.cubbe || (a.post ? '#8a5a34' : t), t) + bs;
  return (
    '<g class="govde2">' +
    HALE +
    govdeCiz(
      { ten: t, kolRenk: a.cubbe, govde: () => (a.post ? POST('#8a5a34') : '') + g },
      { kup: 0, halka: a.cubbe ? 0 : 1, ay: a.ay || 'mest' },
    ) +
    `<g class="bas2">${bs}</g>` +
    // halka koldan önce gelir: elden sonra çizilen her şey ele bağlanır (kukla.js)
    (a.cubbe ? '' : TAVK(pirTaki(a))) +
    cizgiUz('M198 188Q236 240 214 282L186 292', a.cubbe || t, 20) +
    `<path d="M176 282q-14 6-8 18 14 8 24-4 0-16-16-14z" fill="${t}" ${cz(2.6)}/>` +
    '</g>'
  );
}
// MUHARREM DEDE İLE ANIL: hikâyeyi anlatan ve dinleyen
const DEDE_BAS = (o = {}) =>
  `<g transform="translate(150 80) scale(.93 1.03) translate(-150 -80)">${basCiz({ ten: '#d9a47c', cizgi: 3, kas: '#cfc8be', pos: '#e9e3d8', kupe: 0, ...o })}</g>`;
const ANIL_BAS = (o = {}) =>
  `<g transform="translate(150 84) scale(.95 .87) translate(-150 -84)">${basCiz({ ten: '#e6b48e', cizgi: 0, kas: '#1b1517', gozluk: 1, kupe: 0, goz: 'acik', ...o })}<path d="M108 80Q98 14 146 4q52-4 48 74-5-20-12-28-10 9-24 6 4-6 3-10-14 14-34 12 5-6 5-10-18 10-24 32z" fill="#1f181b" ${cz(2.6)}/><path d="M128 20q12-8 28-6M170 22q12 10 14 24" stroke="#5a4a52" stroke-width="3" fill="none" stroke-linecap="round"/>${o.saskin ? `<path d="M134 112h32v18h-32z" fill="#e6b48e"/><ellipse cx="150" cy="121" rx="6.500" ry="8" fill="#4a1a18" ${cz(2.2)}/>` : ''}</g>`;
const YELEK = (gomlek, yelek) =>
  `<path d="M92 176q58-26 116 0 18 60 12 150H80q-6-90 12-150z" fill="${gomlek}" ${cz()}/><path d="M92 176q18-10 38-12l16 162H84q-6-90 8-150zM208 176q-18-10-38-12l-16 162h62q6-90-8-150z" fill="${yelek}" ${cz()}/><path d="M130 164l20 34 20-34" fill="none" ${cz()}/><g fill="#e0a92e" ${cz(1.6)}><circle cx="141" cy="236" r="4"/><circle cx="143" cy="266" r="4"/><circle cx="145" cy="296" r="4"/></g><path d="M100 196l-4 110M116 190l4 126M200 196l4 110M184 190l-4 126" stroke="${koyu(yelek, 0.4)}" stroke-width="2.400"/>`;
const KAZAK = (c, d = '#f3ead8') =>
  `<path d="M102 178q48-22 96 0 14 60 10 148H92q-4-88 10-148z" fill="${c}" ${cz()}/><path d="M97 232q53 12 106 0l2 22q-55 12-110 0z" fill="${d}" ${cz(2)}/><path d="M100 244l10-7 10 9 10-7 10 9 10-7 10 9 10-7 10 9 10-7 8 6" fill="none" stroke="${c}" stroke-width="4"/><path d="M130 170q20 14 40 0" fill="none" stroke="${koyu(c, 0.35)}" stroke-width="7"/>`;
// Bektaşi teslim taşı: on iki dilimli, bal rengi taş
const TESLIM = (x, y, q = 1) =>
  `<path d="M116 158Q124 ${y - 34} ${x} ${y - 20 * q}Q176 ${y - 34} 184 158" fill="none" stroke="${INK}" stroke-width="7"/><path d="M116 158Q124 ${y - 34} ${x} ${y - 20 * q}Q176 ${y - 34} 184 158" fill="none" stroke="#7a2018" stroke-width="3.500"/><g transform="translate(${x} ${y}) scale(${q})"><path d="${Array.from(
    { length: 24 },
    (_, i) => {
      const a = (i * Math.PI) / 12 - Math.PI / 2,
        R = i % 2 ? 18.5 : 24;
      return (i ? 'L' : 'M') + (R * Math.cos(a)).toFixed(1) + ' ' + (R * Math.sin(a)).toFixed(1);
    },
  ).join(
    '',
  )}z" fill="#f0d79a" ${cz(3)}/><g stroke="#b5853a" stroke-width="1.800">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0-8V-21"/>`).join('')}</g><circle r="8" fill="#fff3cf" stroke="#b5853a" stroke-width="2"/><path d="M-11-14q5-6 12-7" stroke="#fffaf0" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
// bağdaş kurup oturan: taban y=404
function oturanSvg({ bas, ust, kol, bacak, ten, kolD, alt = '', corap = '' }) {
  return `<ellipse cx="150" cy="400" rx="136" ry="16" fill="#1a0f0a" opacity=".3"/><path d="M84 300Q10 330 22 378q40 34 128 14 88 20 128-14 12-48-62-78z" fill="${bacak}" ${cz()}/><path d="M60 372q60-34 150 6M240 372q-50-30-104-8" fill="none" stroke="${koyu(bacak, 0.4)}" stroke-width="3.500"/>${corap || `<path d="M112 388q-30 16-48 2 6-18 34-16zM188 388q30 16 48 2-6-18-34-16z" fill="${ten}" ${cz(2.6)}/>`}${ust}<path d="M134 124v44q16 14 32 0v-44z" fill="${ten}" ${cz()}/><g class="bas2">${bas}</g>${kolD || `${cizgiUz('M96 196Q62 252 86 318L118 340', kol, 24)}${cizgiUz('M204 196Q238 252 214 318L182 340', kol, 24)}<circle cx="124" cy="342" r="13" fill="${ten}" ${cz(2.6)}/><circle cx="176" cy="342" r="13" fill="${ten}" ${cz(2.6)}/>`}${alt}`;
}
const dedeOtur = () =>
  oturanSvg({
    bas: TESLIM(150, 226, 1.1) + DEDE_BAS(),
    ust: YELEK('#efe6d2', '#6b4630'),
    kol: '#efe6d2',
    bacak: '#4a5560',
    corap: CORAP('#e8dcc0', '#8a5a34'),
    ten: '#d9a47c',
    kolD: `${cizgiUz('M96 196Q62 252 86 318L118 340', '#efe6d2', 24)}<circle cx="124" cy="342" r="13" fill="#d9a47c" ${cz(2.6)}/><g class="elk">${cizgiUz('M204 196Q262 226 262 176L268 148', '#efe6d2', 24)}<path d="M256 146q-4-24 6-30 4 12 6 14l6-22q8 2 4 24 12-8 14 0-4 22-16 28-16 2-20-14z" fill="#d9a47c" ${cz(2.6)}/></g>`,
  });
const anilOtur = () =>
  oturanSvg({
    bas: ANIL_BAS(),
    ust: KAZAK('#b5352a'),
    kol: '#b5352a',
    bacak: '#2c4a78',
    corap: CORAP('#f3ead8', '#2c4a78'),
    ten: '#e6b48e',
  });
const portreDede = () =>
  `<svg viewBox="40 -34 220 256" aria-hidden="true"><path d="M36 236q4-66 70-74h88q66 8 70 74z" fill="#6b4630" ${cz()}/><path d="M112 164l-8 72h92l-8-72z" fill="#efe6d2" ${cz()}/><path d="M126 162l24 26 24-26" fill="none" ${cz()}/><path d="M133 122v44q17 16 34 0v-44z" fill="#d9a47c" ${cz()}/>${TESLIM(150, 194, 0.95)}<g class="bas2">${DEDE_BAS()}</g></svg>`;
const portreAnil = s =>
  `<svg viewBox="40 -34 220 256" aria-hidden="true"><path d="M54 236q6-62 62-70h68q56 8 62 70z" fill="#b5352a" ${cz()}/><path d="M134 122v42q16 14 32 0v-42z" fill="#e6b48e" ${cz()}/><path d="M124 164q26 20 52 0" fill="none" stroke="#7a2018" stroke-width="8"/><g class="bas2">${ANIL_BAS({ saskin: s })}</g></svg>`;
