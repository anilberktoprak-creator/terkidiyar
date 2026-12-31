// HAYVANLAR: geyik, kangal, kurt, ayı. İnsanlarla aynı mürekkep çizgisi, aynı boya.
// Yüzleri sağa bakar, ayakları y=160'ta. Eklem yerleri kadro.js'teki MAFSAL'da durur; h-* adları oradan oynatılır
{
  const cz_ = w => cz(w),
    tuy = (d, c, w = 1.8, o = 0.75) =>
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const golge = (d, o = 0.2) => `<path d="${d}" fill="${INK}" stroke="none" opacity="${o}"/>`,
    isik = (d, o = 0.2) => `<path d="${d}" fill="#fff" stroke="none" opacity="${o}"/>`;
  // bacak iki parça: üst parça kalçadan, alt parça dizden döner. Dikişte çizgi görünmez
  const bacak = (x, y, dx, dy, ust, cizgi, alt, ek = '') =>
    `<g class="h-bacak" data-x="${x}" data-y="${y}"><g class="h-alt" data-x="${dx}" data-y="${dy}">${alt}</g>${ust}${cizgi ? `<path d="${cizgi}" fill="none"/>` : ''}${ek}</g>`;
  const goz = (x, y, r, ak = '#fffaf0') =>
    `<g class="h-goz"><circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.34}" fill="${ak}" stroke="none"/></g>`;

  // ——— GEYİK ———
  const G = { a: '#c9854a', k: '#9d6236', b: '#f6e4c6', t: '#4a2f22' };
  const gOn = (x, c) =>
    bacak(
      x,
      84,
      x + 1,
      122,
      `<path d="M${x - 9} 80q-1 24 5 44h9q6-22 6-44z" fill="${c}" stroke="none"/>`,
      `M${x - 9} 86q0 20 5 38M${x + 11} 76q2 26-6 48`,
      `<path d="M${x - 4} 119q5-4 9 0l-1 30h-7z" fill="${c}"/><path d="M${x - 4} 147h9l4 13h-15z" fill="${G.t}"/><path d="M${x + 1} 151v8" stroke="#8a6a56" stroke-width="1.600"/>`,
    );
  const gArka = (x, c, ek) =>
    bacak(
      x,
      80,
      x - 6,
      121,
      `<path d="M${x - 14} 66q-3 26 1 38 0 12 2 20h10q3-12 12-24 9-16 4-36z" fill="${c}" stroke="none"/>`,
      `M${x - 14} 64q-3 24 1 40 0 12 2 20M${x + 14} 88q-10 14-13 18-3 9-4 18`,
      `<path d="M${x - 12} 118q6-5 11 1 0 8-1 30h-7q0-18-3-31z" fill="${c}"/><path d="M${x - 10} 147h9l5 13h-15z" fill="${G.t}"/><path d="M${x - 5} 151v8" stroke="#8a6a56" stroke-width="1.600"/>`,
      ek,
    );
  const boynuz = (d, k) =>
    `<g fill="none"><path d="${d}" stroke="${INK}" stroke-width="11.500"/><path d="${k}" stroke="${INK}" stroke-width="9.500"/><path d="${d}" stroke="#8a5a3a" stroke-width="6.500"/><path d="${k}" stroke="#8a5a3a" stroke-width="4.500"/><path d="${d}" stroke="#d9b088" stroke-width="1.600" transform="translate(-1.300 0)"/></g>`;
  const geyik = `<g class="h-tum" ${cz(3)}>${gArka(42, G.k)}${gOn(94, G.k)}
<path class="h-kuyruk" d="M20 54Q6 46 3 60q-1 13 9 17 8-3 11-13z" fill="${G.b}"/>
<g class="h-govde"><path d="M19 60Q23 42 45 42q20 5 42 0 18-4 27 6 8 14 2 31-9 15-31 15-24-3-42 3-20 1-25-15-2-12 1-22z" fill="${G.a}"/>
<path d="M44 95q22-7 41-4 17 0 27-10-3 13-27 14-22-2-41 1z" fill="${G.b}" stroke="none"/>${golge('M22 82q30 10 62 2 22-2 32-16-2 24-31 26-24-3-42 3-17 0-21-15z', 0.13)}
<path d="M19 58q-3 16 2 27 9-10 7-29z" fill="${G.b}" stroke="none"/>
<path d="M28 47q28 5 56-2" stroke="${G.t}" stroke-width="3.400" fill="none" opacity=".55"/>
<g fill="${G.b}" stroke="none"><ellipse cx="42" cy="55" rx="4" ry="3.200"/><ellipse cx="55" cy="57" rx="4" ry="3.200"/><ellipse cx="68" cy="56" rx="4" ry="3.200"/><ellipse cx="81" cy="53" rx="3.600" ry="3"/><ellipse cx="47" cy="67" rx="3.600" ry="3"/><ellipse cx="61" cy="69" rx="3.600" ry="3"/><ellipse cx="75" cy="67" rx="3.600" ry="3"/><ellipse cx="54" cy="79" rx="3" ry="2.500"/><ellipse cx="69" cy="80" rx="3" ry="2.500"/></g></g>
${gArka(30, G.a, `<g fill="${G.b}" stroke="none"><ellipse cx="30" cy="74" rx="3.400" ry="2.800"/><ellipse cx="25" cy="86" rx="3" ry="2.500"/></g>` + tuy('M40 82q-3 9-9 15M37 74q0 6-3 10', G.k))}${gOn(106, G.a)}
<g class="h-kafa">${boynuz('M130-15Q142-34 137-56 134-72 145-86', 'M138-36q13-4 17-18M137-58q12-5 15-19M133-22q12 0 18-11')}
<path d="M80 50Q99 36 105 6q1-19 18-22 11-1 20 7l18 10q8 4 6 12-3 8-14 7-12-1-19 6-7 22-13 48-10 15-27 4-10-8-14-28z" fill="${G.a}" stroke="none"/>
<path d="M124 38q-3 20-7 36-7 13-21 8 14-12 15-40 7 2 13-4z" fill="${G.b}" stroke="none"/><path d="M128 27q8-7 17-8l20-3q-3 5-12 4-12-1-19 6-3 7-5 14-4-6-1-13z" fill="${G.b}" stroke="none"/>
${golge('M84 52q14-10 21-26 0 18-12 34-4 0-9-8z', 0.14)}
<path d="M82 48Q99 36 105 6q1-19 18-22 11-1 20 7l18 10q8 4 6 12-3 8-14 7-12-1-19 6-7 22-13 48" fill="none"/>
${tuy('M99 40q-4 8-9 12M105 48q-3 10-8 15M116 50q-1 9-4 16M108 26q-1 6-3 9', G.k)}
<path class="h-agiz" d="M147 18l17-1-6 10-9 1z" fill="#8e1d16" opacity="0"/>
${boynuz('M119-14Q98-34 104-60 107-76 121-88', 'M102-44q-14-4-19-20M104-62q-12-4-14-18M110-26q-10-1-15 5')}
<path class="h-kulak" d="M111-5Q99-22 78-20q5 18 30 24z" fill="${G.a}"/>
<path d="M156 3q9-2 12 3 1 6-5 7-7-2-7-10z" fill="${INK}" stroke-width="2"/><path d="M149 17q6 1 11-1" fill="none" stroke-width="2.200"/>
${isik('M118-9q8-5 16 0-8 0-16 0z', 0.3)}<path d="M127 1q7-9 17-2-3 8-10 7-5-1-7-5z" fill="${G.b}" stroke="none"/>${goz(136, 1, 4.8)}<path d="M126 0q8-9 19-1" fill="none" stroke-width="2.600"/><path d="M127-1l-6-3" stroke-width="2"/></g></g>`;

  // ——— KANGAL İLE KURT ——— aynı iskelet, başka post
  const itOn = (x, c, p, ek = '') =>
    bacak(
      x,
      100,
      x + 1,
      130,
      `<path d="M${x - 10} 92q0 22 3 40h13q6-18 7-40z" fill="${c}" stroke="none"/>`,
      `M${x - 10} 98q0 18 3 34M${x + 12} 92q0 22-5 40`,
      `<path d="M${x - 7} 127h13l1 22q9 1 9 9v2h-22q-2-14-1-33z" fill="${p}"/><path d="M${x + 6} 160v-5M${x + 11} 160v-5" stroke-width="1.800"/>`,
      ek,
    );
  const itArka = (x, c, p, ek = '') =>
    bacak(
      x,
      100,
      x - 6,
      134,
      `<path d="M${x - 15} 82q-3 24 0 34 2 12 3 20h11q3-10 10-18 10-14 7-34z" fill="${c}" stroke="none"/>`,
      `M${x - 15} 80q-2 24 0 36 2 12 3 20M${x + 14} 104q-10 12-12 16-3 8-3 16`,
      `<path d="M${x - 13} 131q7-4 12 2l0 16q9 1 9 9v2h-21q-1-14 0-29z" fill="${p}"/><path d="M${x - 1} 160v-5M${x + 4} 160v-5" stroke-width="1.800"/>`,
      ek,
    );
  const it =
    o => `<g class="h-tum" ${cz(3)}><g class="h-kuyruk">${o.kuyruk}</g>${itArka(38, o.k, o.k2)}${itOn(88, o.k, o.k2)}
<g class="h-govde"><path d="${o.govde}" fill="${o.a}"/>${o.govdeEk}</g>
${itArka(27, o.a, o.p, tuy('M38 104q-3 8-9 14M36 95q0 6-3 10', o.k))}${itOn(100, o.a, o.p)}
<g class="h-kafa">${o.kafa}</g></g>`;
  const K = { a: '#dcb27a', k: '#b98a56', p: '#f3e2c4', m: '#3a2822' };
  const kangal = it({
    a: K.a,
    k: K.k,
    k2: '#cfa873',
    p: K.p,
    kuyruk: `<path d="M20 86Q-10 80-10 52-8 28 14 30q15 4 11 18-4 9-12 4 2-8-4-7-7 3-4 14 5 13 22 18z" fill="${K.a}"/><path d="M14 30q15 4 11 18-4 9-12 4 2-8-4-7-3 1-4 5-2-12 9-20z" fill="${K.m}" stroke="none"/>${tuy('M-4 52q0 14 12 22M2 60q3 9 12 14', K.k)}`,
    govde: 'M13 84Q14 66 38 66q24 4 46 0 22-1 26 14 5 22-6 36-10 8-26 5-20-8-36-2-22 2-28-12-3-12-1-23z',
    govdeEk: `<path d="M42 118q18-8 36 0 14 4 26-4-6 9-24 7-20-8-38-3z" fill="${K.p}" stroke="none"/>${golge('M14 100q30 12 62 6 20-2 33-14-2 20-9 26-10 6-24 3-18-8-34-2-24 2-28-19z', 0.1)}${tuy('M44 74q12 3 22 1M50 83q10 3 20 1M58 92q8 2 15 0M36 80q3 4 8 5', K.k)}`,
    kafa: `<path d="M72 78Q74 40 100 36q17-2 25 11l22 8q9 5 5 14-3 8-14 7-12 2-16 9-2 20-14 33-20 4-32-10-7-14-4-30z" fill="${K.a}" stroke="none"/><path d="M112 84q9 2 10 1-2 20-14 33-9 2-16-1 14-12 20-33z" fill="${K.p}" stroke="none"/>
<path d="M114 56q8-8 14-5l19 5q9 5 5 13-3 8-14 7-12 1-17 8-11-12-7-28z" fill="${K.m}" stroke="none"/>
<path d="M76 66Q80 38 100 36q17-2 25 11l22 8q9 5 5 14-3 8-14 7-12 2-16 9-2 20-14 33" fill="none"/>${tuy('M78 88q2 8 8 14M86 82q2 9 8 15M96 96q2 5 6 8', K.k)}
<path d="M75 84q16 20 46 9l-1 11q-28 12-46-8z" fill="#a8322a"/><g fill="#d9dde0" stroke-width="1.700"><path d="M80 94l-6 8 11-3zM93 101l-3 10 10-8zM109 102l2 10 6-11z"/></g>
<path class="h-agiz" d="M126 74l22-2-7 13-13 1z" fill="#c0453a" opacity="0"/>
<path class="h-kulak" d="M86 42q-17 4-17 24 1 12 9 14 12-10 18-32z" fill="${K.m}"/>
<path d="M142 53q10-1 12 6-1 7-8 6-6-4-4-12z" fill="#120c0c" stroke-width="2"/>${isik('M145 55q4-1 6 1-3 1-6 0z', 0.6)}<path d="M128 73q8 2 15-1" fill="none" stroke="#120c0c" stroke-width="2.200"/>
<path d="M104 52q6-7 14-2-3 7-8 6-4-1-6-4z" fill="${K.p}" stroke="none"/>${goz(111, 52, 4.2)}<path d="M103 46q7-5 14-1" fill="none" stroke-width="2.400"/>`,
  });
  const Q = { a: '#8d929c', k: '#5c616c', p: '#d9dde2', m: '#3f434d' };
  const kurt = it({
    a: Q.a,
    k: Q.k,
    k2: '#6d727d',
    p: Q.p,
    kuyruk: `<path d="M20 78Q-2 84-10 108q-6 18-2 30 12-4 20-18 10-14 20-24z" fill="${Q.k}"/><path d="M-12 138q-4-12 2-28 4 8 12 10-6 12-14 18z" fill="${Q.m}" stroke="none"/>${tuy('M8 92q-8 8-11 18M14 98q-7 7-10 16', Q.p, 1.8, 0.5)}`,
    govde:
      'M13 86Q16 70 36 70l10-3 8 3 10-4 8 3 12-5q22 0 26 16 5 20-8 32l-8 5-5-3-8 5q-20-12-36-4-24 6-31-8-3-10-1-21z',
    govdeEk: `<path d="M44 114q16-6 34 5l8-5 5 3 9-5 5-10q-12 8-28 8-18-2-33 4z" fill="${Q.p}" stroke="none"/><path d="M34 70l12-3 8 3 10-4 8 3 12-5 12 3q-10 16-32 14-20-2-30-11z" fill="${Q.m}" stroke="none" opacity=".75"/>${tuy('M44 88l7 6M56 90l7 6M68 90l7 6M50 100l7 5M64 102l7 5', Q.k)}`,
    kafa: `<path d="M106 44L112 20l10 26z" fill="${Q.k}"/><path d="M70 82Q74 46 100 40q16-2 25 9l25 9q8 5 3 12-3 6-14 6-10 3-16 10l-3 12-7 2-3 9-9 0-6 8-8-5q-13-6-17-30z" fill="${Q.a}" stroke="none"/>
<path d="M112 66q12 6 27 2l12-3q3 4-1 7-4 4-12 4-9 3-15 10l-3 12-7 2-3 9-9 0-6 8-6-4q16-14 14-34 2-12 9-13z" fill="${Q.p}" stroke="none"/>
<path d="M78 62Q84 43 100 40q16-2 25 9l25 9q8 5 3 12-3 6-14 6-10 3-16 10l-3 12-7 2-3 9-9 0-6 8-8-5" fill="none"/>${tuy('M80 76l2 12M88 74l2 14M84 94l5 9M97 84l1 12', Q.k)}
<path d="M102 44q12-4 22 5l24 8-30 1q-12-2-16-14z" fill="${Q.k}" stroke="none" opacity=".7"/>
<path class="h-agiz" d="M124 74l24-3-8 14-13 1z" fill="#8e1d16" opacity="0"/>
<g class="h-kulak"><path d="M82 50L84 16l20 25z" fill="${Q.a}"/><path d="M88 42l0-14 9 13z" fill="${Q.m}" stroke="none"/></g>
<path d="M144 56q9-1 11 5-1 6-7 5-6-3-4-10z" fill="#120c0c" stroke-width="2"/><path d="M126 73q9 2 18-2" fill="none" stroke-width="2.200"/>
<path d="M107 57q7-7 15-1-4 6-9 5-4-1-6-4z" fill="#f0b53a" stroke-width="1.600"/>${goz(115, 57, 3)}<path d="M104 52l17 1" fill="none" stroke-width="3"/>`,
  });

  // ——— AYI ——— ayakta, yüzü bize dönük; kolları semahta kalkar
  const A = { a: '#7a4a2e', k: '#54301f', i: '#a87248', b: '#d6a36e' };
  const pence = (x, y) =>
    `<g fill="#efe3cc" stroke-width="1.500"><path d="M${x - 9} ${y}q-2 6 1 10 4-4 3-10zM${x - 2.5} ${y + 2}q-1 6 2 10 3-4 2-10zM${x + 4.5} ${y}q0 6 4 9 2-5 0-10z"/></g>`;
  const kolu = (d, t, x) => `<g class="h-kol">${pence(x, 114)}<path d="${d}" fill="${A.a}"/>${tuy(t, A.k, 2)}</g>`;
  const ayi = `<g class="h-tum" ${cz(3)}><path class="h-kuyruk" d="M18 122q-14-4-12 8 6 9 16 3z" fill="${A.k}"/>
<g class="h-govde"><path d="M18 128q-8 18-3 32h42q4-14-3-26zM122 128q8 18 3 32H83q-4-14 3-26z" fill="${A.k}"/>
<path d="M36 44Q16 58 13 82l-5 6 4 5-5 8 5 5-4 8 6 4-2 8q6 20 30 21 28 5 56 0 24-1 30-21l-2-8 6-4-4-8 5-5-5-8 4-5-5-6q-3-24-23-38-34-14-68 0z" fill="${A.a}"/>
<path d="M70 72q-26 2-29 34 0 28 29 33 29-5 29-33-3-32-29-34z" fill="${A.i}" stroke="none"/><path d="M44 62q26 20 52 0-6 20-26 24-20-4-26-24z" fill="#f0d9ae" stroke="none"/>${golge('M12 122q28 22 58 20 30 2 58-20-4 26-30 27-28 5-56 0-26-1-30-27z', 0.16)}
${tuy('M56 94l-3 9M70 96v10M84 94l3 9M62 112l-2 9M78 112l2 9M52 120l-2 7M88 120l2 7', A.k, 2)}${tuy('M24 92l-3 9M28 108l-2 9M116 92l3 9M112 108l2 9', A.k, 2)}</g>
<g class="h-pati"><path d="M14 156q0-10 18-10t20 12q-1 3-4 3H18q-4 0-4-5z" fill="${A.a}"/><path d="M24 161v-6M33 161v-7M42 161v-6" stroke-width="1.900"/></g><g class="h-pati"><path d="M126 156q0-10-18-10t-20 12q1 3 4 3h30q4 0 4-5z" fill="${A.a}"/><path d="M98 161v-6M107 161v-7M116 161v-6" stroke-width="1.900"/></g>
${kolu('M36 54Q10 70 8 102q0 14 11 16 13 0 15-12 1-18 16-34z', 'M18 90l-1 8M25 94l0 9M26 78l-3 7', 20)}${kolu('M104 54q26 16 28 48 0 14-11 16-13 0-15-12-1-18-16-34z', 'M122 90l1 8M115 94l0 9M114 78l3 7', 120)}
<g class="h-kafa"><g fill="${A.a}"><circle cx="40" cy="-26" r="14"/><circle cx="100" cy="-26" r="14"/></g><g fill="${A.b}" stroke="none"><circle cx="41" cy="-24" r="7"/><circle cx="99" cy="-24" r="7"/></g>
<path d="M70-38q30 0 40 22 6 14 3 27l5 5-6 5 1 7-7 2-3 7-7-1q-12 11-26 11t-26-11l-7 1-3-7-7-2 1-7-6-5 5-5q-3-13 3-27 10-22 40-22z" fill="${A.a}"/>
<path d="M70-38q-9 12-7 32h14q2-20-7-32z" fill="${A.k}" stroke="none" opacity=".45"/>${tuy('M36 4l-3 8M40 18l-2 8M104 4l3 8M100 18l2 8M48 30l0 6M92 30l0 6M58-30l-4 6M82-30l4 6', A.k, 2)}
<path d="M70 4q15 0 20 12 2 14-9 19-11 5-22 0-11-5-9-19 5-12 20-12z" fill="${A.b}" stroke-width="2.400"/>
<path class="h-agiz" d="M58 25q12 18 24 0z" fill="#8e1d16" opacity="0"/><path d="M59 8q11-7 22 0 1 7-11 12Q58 15 59 8z" fill="${INK}"/>${isik('M63 8q5-3 10-1-5 2-10 1z', 0.5)}<path d="M70 19v6M60 27q6 4 10-2 4 6 10 2" fill="none" stroke-width="2.200"/>
<g fill="${A.b}" stroke="none" opacity=".8"><ellipse cx="53" cy="-6" rx="8" ry="6"/><ellipse cx="87" cy="-6" rx="8" ry="6"/></g>${goz(54, -5, 4.6)}${goz(86, -5, 4.6)}<path d="M44-15q8-5 15-1M96-15q-8-5-15-1" fill="none" stroke="${A.k}" stroke-width="4"/>
</g></g>`;
  window.HAY = { geyik, 'köpek': kangal, kurt, 'ayı': ayi };
  // Temada her şekil kendi konturunu ve boyasını taşır: doku, konturu olan şekle biner (tema.js)
  if (window.TEMA)
    for (const ad in HAY) {
      const k = document.createElement('div');
      k.innerHTML = `<svg>${HAY[ad]}</svg>`;
      for (const e of k.querySelectorAll('path,circle,ellipse,rect'))
        for (const n of ['fill', 'stroke', 'stroke-width'])
          if (!e.hasAttribute(n)) {
            const v = e.parentNode.closest(`[${n}]`)?.getAttribute(n);
            if (v) e.setAttribute(n, v);
          }
      HAY[ad] = k.firstChild.innerHTML;
    }
}
