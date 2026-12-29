// YAPILARIN VE EMİNİN ATININ BÜYÜK ÇİZİMİ: kurulma sahnesinde ve durağın resminde bunlar görünür.
// Haritadaki küçük simgeler simge.js'tedir. Orta x=0, yer y=0; yapılar yaklaşık 620 x 480 birim.
{
  const n = x => +x.toFixed(1),
    c_ = (w = 3.4) => cz(w),
    // sabit dağılım: aynı taş her çizimde aynı yerde durur
    rs = i => {
      const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
      return v - Math.floor(v);
    },
    cizgi = (d, r, w = 2.4, o = 1) =>
      `<path d="${d}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`,
    golge = (d, o = 0.18) => `<path d="${d}" fill="${INK}" opacity="${o}"/>`;
  // taş örgü: sıra sıra, her sırada derzler kayar, bazı taşların rengi oynar
  const tas = (x0, y0, x1, y1, zemin, acik, koyu, sira = 34) => {
    let s = `<path d="M${x0} ${y0}H${x1}V${y1}H${x0}z" fill="${zemin}"/>`,
      d = '',
      no = x0 * 3 + y0;
    for (let y = y1; y > y0 + 4; y -= sira) {
      const u = Math.max(y0, y - sira);
      let x = x0 - rs(no) * 40;
      while (x < x1) {
        const w = 46 + rs(++no) * 34,
          a = Math.max(x0, x),
          b = Math.min(x1, x + w),
          r = rs(no + 0.5);
        if (b - a > 8 && y - u > 8) {
          if (r < 0.42)
            s += `<rect x="${n(a + 3)}" y="${n(u + 3)}" width="${n(b - a - 6)}" height="${n(y - u - 6)}" rx="7" fill="${r < 0.21 ? acik : koyu}" opacity=".75"/>`;
          if (b < x1) d += `M${n(b)} ${n(u + 3)}q${n(rs(no + 0.2) * 5 - 2.5)} ${n((y - u) / 2)} 0 ${n(y - u - 6)}`;
        }
        x += w;
      }
      if (u > y0) d += `M${x0} ${n(u)}q${n((x1 - x0) / 2)} ${n(rs(no) * 6 - 3)} ${x1 - x0} 0`;
    }
    return s + cizgi(d, INK, 1.7, 0.5);
  };
  // kiremit: yamuk damın içinde sıra sıra yarım aylar
  const dam = (xa, xb, yt, xc, xd, yb, r, k, a, sira = 22, gen = 26) => {
    let d = '',
      e = '',
      i = 0;
    for (let y = yt + sira; y < yb - 2; y += sira, i++) {
      const u = (y - yt) / (yb - yt),
        l = xa + (xc - xa) * u,
        q = xb + (xd - xb) * u,
        m = Math.round((q - l) / gen),
        w = (q - l) / m;
      let p = `M${n(l)} ${n(y)}`;
      for (let j = 0; j < m; j++) {
        p += `q${n(w / 2)} ${n(sira * 0.55)} ${n(w)} 0`;
        if (rs(i * 31 + j) < 0.16)
          e += `<path d="M${n(l + j * w + 2)} ${n(y - sira + 5)}h${n(w - 4)}v${n(sira - 6)}q${n(2 - w / 2)} ${n(sira * 0.5)} ${n(4 - w)} 0z" fill="${a}" opacity=".5"/>`;
      }
      d += p;
    }
    return `<path d="M${xa} ${yt}H${xb}L${xd} ${yb}H${xc}z" fill="${r}"/>${e}${cizgi(d, k, 2.2)}<path d="M${xa} ${yt}H${xb}L${xd} ${yb}H${xc}z" fill="none" ${c_(4)}/><path d="M${xa - 6} ${yt - 9}H${xb + 6}q7 8 0 16H${xa - 6}q-7-8 0-16z" fill="${a}" ${c_(3)}/>`;
  };
  const tahta = (x, y, w, h, r = '#a5683c', k = '#6b3b2a') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${r}" ${c_(3)}/>${w > h ? cizgi(`M${x + 10} ${n(y + h * 0.4)}q${n(w * 0.3)}-4 ${n(w * 0.5)} 0M${n(x + w * 0.55)} ${n(y + h * 0.7)}h${n(w * 0.3)}`, k, 1.7) : cizgi(`M${n(x + w * 0.4)} ${y + 10}q-4 ${n(h * 0.3)} 0 ${n(h * 0.5)}M${n(x + w * 0.7)} ${n(y + h * 0.5)}v${n(h * 0.3)}`, k, 1.7)}`;
  const ot = (x, r = '#c9463a') =>
      `<g>${cizgi(`M${x} 6q-4-16-12-22M${x} 6q0-18 2-28M${x} 6q5-14 13-18`, '#3f7a45', 3.4)}<circle cx="${x + 2}" cy="-24" r="5" fill="${r}" ${c_(1.6)}/></g>`,
    yer = (a, b) => `<ellipse cx="${(a + b) / 2}" cy="4" rx="${(b - a) / 2}" ry="17" fill="${INK}" opacity=".2"/>`,
    pencere = (x, y, w, h, r = '#ffd76a') =>
      `<path d="M${x} ${y + h}V${y + w / 2}q${w / 2}-${w * 0.7} ${w} 0V${y + h}z" fill="${r}" ${c_(3.4)}/>${cizgi(`M${x + w / 2} ${n(y + w * 0.15)}V${y + h}M${x} ${n(y + h * 0.6)}h${w}`, INK, 2.6)}<path d="M${x - 6} ${y + h}h${w + 12}v9h-${w + 12}z" fill="#e9dfcf" ${c_(2.6)}/>`,
    yildiz = (x, y, r, a, b) =>
      `<g transform="translate(${x} ${y})"><path d="${Array.from({ length: 16 }, (_, i) => {
        const q = (i * Math.PI) / 8,
          R = i % 2 ? r * 0.72 : r;
        return (i ? 'L' : 'M') + n(R * Math.sin(q)) + ' ' + n(-R * Math.cos(q));
      }).join('')}z" fill="${a}" ${c_(2)}/><circle r="${n(r * 0.36)}" fill="${b}" ${c_(1.6)}/></g>`;

  // ——— DEMİRCİ OCAĞI ——— taş duvar, kiremit dam, önü açık işlik: körük, örs, su teknesi, asılı nallar
  const ocak =
    yer(-330, 330) +
    // baca
    tas(118, -486, 182, -350, '#b98a72', '#d3a88c', '#96664f', 28) +
    `<path d="M118-486h64v136h-64z" fill="none" ${c_(4)}/><path d="M108-500h84v18h-84z" fill="#8f5a46" ${c_(3.4)}/>` +
    tas(-262, -262, 262, 0, '#c89a78', '#e0b896', '#a87458') +
    golge('M-262-262h524v26h-524z', 0.26) +
    `<path d="M-262-262h524V0h-524z" fill="none" ${c_(4)}/>` +
    dam(-216, 216, -392, -306, 306, -256, '#b5452f', '#7a2a1c', '#d9694a') +
    `<path d="M-306-256h612v14h-612z" fill="#8a5a34" ${c_(3)}/>` +
    // ocağın ağzı ve içi
    `<path d="M-168 0V-150Q-70-232 28-150V0z" fill="#241318" ${c_(5)}/>` +
    `<path d="M-168-150Q-70-232 28-150" fill="none" stroke="${INK}" stroke-width="27"/><path d="M-168-150Q-70-232 28-150" fill="none" stroke="#e6c9a0" stroke-width="20"/>` +
    cizgi('M-146-179l9 15M-116-197l6 17M-84-206l2 18M-52-206l-2 18M-22-196l-7 17M4-180l-10 15', INK, 2) +
    `<path d="M-146 0v-56h152V0z" fill="#7d6f78" ${c_(3.4)}/>` +
    cizgi('M-146-28H6M-108-56v28M-62-56v28M-18-56v28M-128-28V0M-84-28V0M-38-28V0', INK, 2, 0.6) +
    `<path d="M-128-56q8-20 30-18 12-14 32-6 22-8 34 6 18 0 20 18z" fill="#3a2226" ${c_(3)}/><g fill="#ff8a2a"><circle cx="-104" cy="-63" r="6"/><circle cx="-80" cy="-68" r="7"/><circle cx="-54" cy="-65" r="7"/><circle cx="-30" cy="-62" r="5"/></g><g fill="#ffd76a"><circle cx="-92" cy="-62" r="4"/><circle cx="-66" cy="-70" r="4"/><circle cx="-42" cy="-68" r="3.500"/></g>` +
    // körük
    `<g transform="translate(-214 -62)"><path d="M-46 34V-4M44 34V-4" stroke="${INK}" stroke-width="12"/><path d="M-46 34V-4M44 34V-4" stroke="#8a5a34" stroke-width="7"/><path d="M-60-40Q-10-66 40-34L84-14v10L40 6Q-10 24-60 2z" fill="#a5563a" ${c_(3.6)}/>${cizgi('M-38-45q-10 24 0 48M-16-50q-9 28 0 58M8-48q-7 26 0 54M28-40q-5 20 0 44', '#5f2a1c', 3)}<path d="M84-15l26 3v6L84-3z" fill="#8aa0b0" ${c_(2.6)}/><path d="M-60-40l-22-10M-60 2l-22 8" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-60-40l-22-10M-60 2l-22 8" stroke="#c98a5e" stroke-width="4.500" stroke-linecap="round"/></g>` +
    // örs, kütük, çekiç, saban demiri
    `<g transform="translate(118 0)"><path d="M-38 0q4-30 0-62h76q-4 32 0 62z" fill="#9a6238" ${c_(3.6)}/><ellipse cy="-62" rx="38" ry="9" fill="#e0b07a" ${c_(3)}/>${cizgi('M-18-50q3 22 0 42M4-50v44M22-50q-3 20 0 40', '#6b3b2a', 2)}<path d="M-62-116h104q14 2 26 10-14 14-46 14l2 16 14 12h-76l14-12 2-16q-34 0-40-24z" fill="#7f93a3" ${c_(3.8)}/>${cizgi('M-52-110h88', '#dfeaf0', 4)}<path d="M-20-122h58l22-7-4 11z" fill="#ff7a2a" ${c_(2.4)}/><path d="M-6-128l46-46" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-6-128l46-46" stroke="#a5683c" stroke-width="7" stroke-linecap="round"/><path d="M-26-138l22-22 18 18-22 22z" fill="#5f6f7c" ${c_(3.2)}/></g>` +
    // su teknesi
    `<g transform="translate(222 0)"><path d="M-34-46h84L42 0h-68z" fill="#8a5a34" ${c_(3.6)}/><ellipse cx="8" cy="-46" rx="42" ry="10" fill="#7cc0cc" ${c_(3)}/>${cizgi('M-14-47q10-4 20 0M14-44q8-3 16 0', '#e8f8fa', 2.4)}${cizgi('M-31-28h77M-28-12h70', '#3f4a54', 4)}</g>` +
    // duvarda asılı nallar, maşa, saban
    `<path d="M66-206h168" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M66-206h168" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/>` +
    [88, 122, 156]
      .map(
        x =>
          `<path d="M${x - 9}-170q-6-28 9-29 15 1 9 29" fill="none" stroke="${INK}" stroke-width="10"/><path d="M${x - 9}-171q-6-26 9-27 15 1 9 27" fill="none" stroke="#a9b8c4" stroke-width="5.500"/>`,
      )
      .join('') +
    cizgi('M188-204l8 56M206-204l-14 56', INK, 7) +
    cizgi('M188-204l8 56M206-204l-14 56', '#8aa0b0', 3) +
    `<path d="M216-204q22 10 18 44-20-6-24-38z" fill="#c9d2d8" ${c_(3)}/>` +
    `<g>${[
      [-306, -12],
      [-282, -12],
      [-258, -12],
      [-294, -33],
      [-270, -33],
      [-282, -54],
    ]
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="13" fill="#e0b07a" ${c_(3)}/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#9a6238" stroke-width="2"/>`,
      )
      .join('')}</g>` +
    ot(300);

  // ——— AŞEVİ ——— kireç badana, geniş kemer altında iki kazan, tezgâhta çanaklar
  const kazan = (x, s, c) =>
    `<g transform="translate(${x} ${-58 * s}) scale(${s * 0.86})"><path d="M-34 36l-12 30M34 36l12 30" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-30 66q4-26 12-22 6-14 16-6 10-10 14 6 12 2 16 22z" fill="#f0702a" ${c_(2.4)}/><path d="M-14 66q4-16 12-14 8 0 12 14z" fill="#ffd76a"/><path d="M-58-22q-4 60 58 60t58-60z" fill="${c}" ${c_(4)}/>${cizgi('M-46-6q4 34 34 40', '#fff3cf', 4, 0.45)}<ellipse cy="-22" rx="62" ry="13" fill="#8f5530" ${c_(4)}/><ellipse cy="-22" rx="50" ry="8.500" fill="#e8c06a"/><g fill="#c9463a"><circle cx="-20" cy="-24" r="4"/><circle cx="12" cy="-20" r="4"/></g><g fill="#5f9a5a"><circle cx="-4" cy="-26" r="3"/><circle cx="28" cy="-24" r="3"/></g><path d="M20-24l34-62" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M20-24l34-62" stroke="#c98a5e" stroke-width="4.500" stroke-linecap="round"/></g>`;
  const canak = (x, y, c) =>
    `<path d="M${x - 17} ${y - 15}h34q-2 15-17 15t-17-15z" fill="${c}" ${c_(2.6)}/><ellipse cx="${x}" cy="${y - 15}" rx="17" ry="4" fill="#fdf3d8" ${c_(2)}/>`;
  const asevi =
    yer(-330, 330) +
    `<path d="M-150-470h52v110h-52z" fill="#efe0c0" ${c_(3.6)}/><path d="M-160-484h72v16h-72z" fill="#c9463a" ${c_(3)}/>` +
    `<path d="M-268-268h536V0h-536z" fill="#f6e8cb" ${c_(4)}/>` +
    tas(-268, -44, 268, 0, '#d9c6a4', '#ecdcbd', '#bfa884', 44) +
    `<path d="M-268-44h536" ${c_(2.6)}/>` +
    cizgi('M-250-150q10-6 22 0M-244-96q14-5 24 0M236-120q10-5 20 1', '#cbb48c', 2.6) +
    golge('M-268-268h536v24h-536z', 0.2) +
    dam(-206, 206, -398, -316, 316, -262, '#c9463a', '#8e2a22', '#e2705a') +
    `<path d="M-316-262h632v14h-632z" fill="#8a5a34" ${c_(3)}/>` +
    `<path d="M-196 0V-128Q-10-272 176-128V0z" fill="#2a1a18" ${c_(5)}/><path d="M-196-128Q-10-272 176-128" fill="none" stroke="${INK}" stroke-width="25"/><path d="M-196-128Q-10-272 176-128" fill="none" stroke="#2f8f9a" stroke-width="18"/><path d="M-196-128Q-10-272 176-128" fill="none" stroke="#ffd76a" stroke-width="4" stroke-dasharray="2 17" stroke-linecap="round"/>` +
    // raf, asılı kepçe ve soğan
    tahta(-138, -146, 256, 11) +
    canak(-104, -147, '#c9463a') +
    canak(-62, -147, '#2f8f9a') +
    canak(-20, -147, '#e0a92e') +
    canak(24, -147, '#c9463a') +
    canak(66, -147, '#5f9a5a') +
    cizgi('M-122-134v34M-104-134v26M100-134v30', '#c98a5e', 4) +
    `<circle cx="-122" cy="-94" r="9" fill="#8aa0b0" ${c_(2.4)}/><circle cx="-104" cy="-102" r="8" fill="#8aa0b0" ${c_(2.4)}/><g fill="#e6c07a" ${c_(2)}><circle cx="94" cy="-100" r="8"/><circle cx="106" cy="-92" r="8"/><circle cx="96" cy="-82" r="8"/></g>` +
    kazan(-88, 1.04, '#b5652e') +
    kazan(66, 0.9, '#8f9aa4') +
    pencere(204, -206, 40, 66) +
    pencere(-252, -206, 40, 66) +
    // ekmek tezgâhı
    `<g transform="translate(236 0)">${tahta(-46, -58, 104, 12)}<path d="M-38-46V0M50-46V0" stroke="${INK}" stroke-width="11"/><path d="M-38-46V0M50-46V0" stroke="#a5683c" stroke-width="6"/>${[
      [-24, -66],
      [6, -66],
      [36, -66],
      [-8, -80],
      [22, -80],
    ]
      .map(
        ([x, y]) =>
          `<ellipse cx="${x}" cy="${y}" rx="18" ry="9" fill="#e8b060" ${c_(2.4)}/>${cizgi(`M${x - 7} ${y - 3}l4 5M${x + 3} ${y - 4}l4 5`, '#a5683c', 1.8)}`,
      )
      .join('')}</g>` +
    ot(-298, '#ffd76a');

  // ——— ÇEŞME ——— sivri kemer, içi çini, üstünde boş kitabe, yalak dolu
  const cesme =
    yer(-262, 262) +
    tas(-168, -352, 168, 0, '#e2d3b4', '#f4e8cd', '#c9b48e') +
    `<path d="M-168-352h336V0h-336z" fill="none" ${c_(4)}/>` +
    `<path d="M-198-352h396l-16-30h-364z" fill="#d9c6a4" ${c_(3.6)}/><path d="M-182-382Q-120-452 0-466 120-452 182-382z" fill="#6f8fa0" ${c_(4)}/>` +
    cizgi('M-120-384q40-52 118-80M-56-384q22-50 56-80M56-384q-22-50-54-80M120-384q-40-52-118-80', '#3f5a68', 2.6) +
    `<path d="M0-466v-22" ${c_(6)}/><circle cy="-496" r="9" fill="#ffd76a" ${c_(3)}/>` +
    golge('M-168-352h336v16h-336z') +
    `<path d="M-112-64V-214Q-92-292 0-318 92-292 112-214V-64z" fill="#17606c" ${c_(5)}/>` +
    `<path d="M-112-214Q-92-292 0-318 92-292 112-214" fill="none" stroke="${INK}" stroke-width="24"/><path d="M-112-214Q-92-292 0-318 92-292 112-214" fill="none" stroke="#c9463a" stroke-width="17"/><path d="M-112-214Q-92-292 0-318 92-292 112-214" fill="none" stroke="#f4e8cd" stroke-width="17" stroke-dasharray="20 20"/>` +
    [
      [-58, -206],
      [0, -206],
      [58, -206],
      [-29, -248],
      [29, -248],
      [-58, -122],
      [58, -122],
    ]
      .map(([x, y], i) => yildiz(x, y, 25, i % 2 ? '#f1e3c0' : '#4fb0ba', i % 2 ? '#c9463a' : '#ffd76a'))
      .join('') +
    `<path d="M-54-184h108v32h-108z" fill="#f6ecd2" ${c_(3)}/>${cizgi('M-46-168h92', '#e0a92e', 2)}` +
    // lüle, su, zincirli tas
    `<path d="M-13-134h26v18h-26z" fill="#e0a92e" ${c_(3)}/><path d="M-6-116h12v12h-12z" fill="#b5853a" ${c_(2.6)}/><path d="M-5-104q-3 30-2 58h14q1-28-2-58z" fill="#cdeef2" stroke="#7cc0cc" stroke-width="2"/>` +
    cizgi('M42-132q14 12 12 34', INK, 3) +
    `<path d="M42-98h24q-2 16-12 16t-12-16z" fill="#b5652e" ${c_(2.6)}/>` +
    `<path d="M-146-58h292l-14 58h-264z" fill="#cfc0a2" ${c_(4)}/><ellipse cy="-58" rx="146" ry="14" fill="#efe3c8" ${c_(3.4)}/><ellipse cy="-57" rx="124" ry="9" fill="#7cc0cc" ${c_(2.4)}/>${cizgi('M-30-58q14-6 28 0t28 0M-80-56q12-4 24 0M56-56q12-4 24 0', '#f0fbfc', 2.6)}` +
    `<g fill="none" stroke="#a08a64" stroke-width="3"><path d="M-104-30q18-16 36 0t36 0 36 0 36 0 36 0"/></g>` +
    [-1, 1]
      .map(
        s =>
          `<g transform="scale(${s} 1)">${tas(168, -46, 246, 0, '#d9c6a4', '#efe3c8', '#bfa884', 46)}<path d="M168-46h78V0h-78zM162-58h90v14h-90z" fill="#e9dcc0" fill-opacity=".001" ${c_(3.4)}/><path d="M162-58h90v13h-90z" fill="#efe3c8" ${c_(3.2)}/></g>`,
      )
      .join('') +
    `<path d="M196-58q-8-28 6-36h14q14 8 6 36z" fill="#b5652e" ${c_(3)}/><path d="M202-94v-10h14v10" fill="#c98a5e" ${c_(2.6)}/><path d="M221-88q16 6 2 22" fill="none" ${c_(4)}/>` +
    ot(-232, '#dc93a4') +
    ot(-206, '#ffd76a');

  // ——— ZAVİYE ——— kubbeli meydan evi, üç gözlü sundurma, yanında bacalı hücre
  const kemer = x =>
    `<path d="M${x - 38} 0V-104Q${x - 30}-146 ${x}-158 ${x + 30}-146 ${x + 38}-104V0z" fill="#2c1b22" ${c_(4)}/>`;
  const zaviye =
    yer(-334, 334) +
    // yan hücreler
    [-1, 1]
      .map(
        s =>
          `<g transform="scale(${s} 1)">${tas(176, -168, 306, 0, '#d8c4a0', '#ecdcbd', '#bca57e')}<path d="M176-168h130V0h-130z" fill="none" ${c_(3.8)}/><path d="M170-168Q180-232 242-240 302-232 312-168z" fill="#5f93a0" ${c_(4)}/>${cizgi('M206-170q8-48 36-68M278-170q-8-48-36-68', '#33606c', 2.4)}<path d="M242-240v-16" ${c_(5)}/><circle cx="242" cy="-261" r="6.500" fill="#ffd76a" ${c_(2.6)}/>${pencere(222, -120, 40, 62)}</g>`,
      )
      .join('') +
    // ana gövde ve kubbe
    tas(-184, -276, 184, 0, '#e6d4b0', '#f6e9cc', '#cbb48c') +
    `<path d="M-184-276h368V0h-368z" fill="none" ${c_(4)}/>` +
    `<path d="M-142-318h284v42h-284z" fill="#efe0c0" ${c_(3.6)}/>` +
    [-104, -52, 0, 52, 104]
      .map(x => `<path d="M${x - 11}-280v-18q11-16 22 0v18z" fill="#ffd76a" ${c_(2.6)}/>`)
      .join('') +
    `<path d="M-152-318Q-146-448 0-470 146-448 152-318z" fill="#2f8f9a" ${c_(4.4)}/><path d="M-126-326Q-112-428-14-456-86-404-90-326z" fill="#7cc6cc" opacity=".55"/>` +
    cizgi(
      'M-96-320q10-96 94-148M-36-320q4-90 36-148M36-320q-4-90-34-148M96-320q-10-96-92-148M-140-372q140-26 280 0',
      '#175660',
      2.6,
    ) +
    `<path d="M-160-324h320v13h-320z" fill="#e0a92e" ${c_(3)}/><path d="M0-470v-24" ${c_(6)}/><circle cy="-500" r="9" fill="#ffd76a" ${c_(3)}/><path d="M-9-519q9 11 18 0-1 15-9 15t-9-15z" fill="#ffd76a" ${c_(2.4)}/>` +
    // çini kuşak
    `<path d="M-184-262h368v30h-368z" fill="#1f4e8c" ${c_(3)}/>` +
    Array.from({ length: 11 }, (_, i) =>
      yildiz(-165 + i * 33, -247, 12, i % 2 ? '#f1e3c0' : '#4fb0ba', '#c9463a'),
    ).join('') +
    // sundurma
    `<path d="M-206-190h412l16 34h-444z" fill="#b5452f" ${c_(3.6)}/>${cizgi('M-196-174h392M-170-190l-8 34M-130-190l-6 34M-90-190l-4 34M-50-190l-2 34M-10-190v34M30-190l2 34M70-190l3 34M110-190l5 34M150-190l7 34', '#7a2a1c', 2)}` +
    `<path d="M-206-156h412V0h-412z" fill="#f1e3c0" ${c_(3.8)}/>` +
    kemer(-124) +
    kemer(0) +
    kemer(124) +
    // içerisi: kapı dışarı açılır, iki yanda kandil
    `<path d="M-26 0V-96Q0-134 26-96V0z" fill="#f0a63a"/><path d="M26 0V-98l24 12V8z" fill="#8a4a2a" ${c_(3)}/>${cizgi('M33-84V-2M41-80V2', '#5a2a18', 2)}<circle cx="32" cy="-46" r="3.500" fill="#ffd76a"/>` +
    [-124, 124]
      .map(
        x =>
          `<path d="M${x}-150v38" ${c_(2.4)}/><path d="M${x - 12}-112h24l-5 24h-14z" fill="#ffd76a" ${c_(2.6)}/><circle cx="${x}" cy="-98" r="26" fill="#ffd76a" opacity=".22"/><path d="M${x - 26} 0v-26h52V0z" fill="#8a5a34" ${c_(3)}/>`,
      )
      .join('') +
    [-186, -62, 62, 186]
      .map(
        x =>
          `<path d="M${x - 10} 0V-118h20V0z" fill="#efe0c0" ${c_(3.2)}/><path d="M${x - 16}-128h32v13h-32zM${x - 15}-10h30V2h-30z" fill="#d9c6a4" ${c_(2.8)}/>`,
      )
      .join('') +
    `<path d="M-216 0h432v12h-432z" fill="#d9c6a4" ${c_(3)}/>` +
    ot(-316) +
    ot(318, '#ffd76a');

  // ——— SAKLI EV ——— dışarıdan ahır, damı çayır; kapı aralığından ışık sızar
  const agac = (x, s) =>
    `<g transform="translate(${x} 0) scale(${s})"><path d="M-9 2V-60h18V2z" fill="#7a4526" ${c_(3.4)}/><path d="M0-268Q-44-150-46-70q46 26 92 0Q44-150 0-268z" fill="#2f6b4a" ${c_(4)}/>${cizgi('M-20-150q20 12 40 0M-30-112q30 16 60 0M-36-80q36 16 72 0M-10-196q10 7 20 0', '#17442e', 2.6)}</g>`;
  const sakli =
    yer(-320, 320) +
    agac(-262, 1.15) +
    agac(268, 1.3) +
    `<path d="M-300 0Q-286-150-186-226-90-322 26-312 168-300 232-190 292-110 300 0z" fill="#6fa85e" ${c_(4.4)}/>` +
    `<path d="M-268-20Q-250-140-164-206-84-286 14-288-70-250-130-160-176-96-190-20z" fill="#9acb7a" opacity=".55"/>` +
    cizgi(
      'M-226-120q8-14 4-26M-214-122q10-8 12-20M-120-236q4-14 0-24M-108-238q8-8 10-20M60-276q4-14 0-24M72-276q8-8 10-18M188-206q8-12 6-24M200-200q10-8 12-18M248-90q8-12 4-24',
      '#3f7a45',
      3.4,
    ) +
    [
      [-170, -182, '#c9463a'],
      [-60, -268, '#ffd76a'],
      [118, -266, '#fdf1f3'],
      [216, -150, '#dc93a4'],
      [-240, -70, '#fdf1f3'],
    ]
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="8" fill="${r}" ${c_(2)}/><circle cx="${x}" cy="${y}" r="3" fill="#e0a92e"/>`,
      )
      .join('') +
    // ön yüz: kaba taş ve kütük
    `<path d="M-178 0V-150Q-20-236 142-150V0z" fill="#a8896a" ${c_(4)}/><clipPath id="sakyuz"><path d="M-178 0V-150Q-20-236 142-150V0z"/></clipPath><g clip-path="url(#sakyuz)">${tas(-178, -204, 142, 0, '#b59a7c', '#cdb594', '#8f7458')}</g><path d="M-178 0V-150Q-20-236 142-150V0z" fill="none" ${c_(4)}/>` +
    `<path d="M-200-140Q-20-242 164-140l-8-28Q-20-268-192-168z" fill="#7a4a30" ${c_(4)}/>${cizgi('M-150-172q130-50 262 2M-176-156q30-14 50-20', '#4a2a1a', 2.4)}` +
    // ahır kapısı aralık, içeride ışık
    `<path d="M-92 0V-134H46V0z" fill="#f0a63a" ${c_(4.4)}/><path d="M-20 0V-126H40V0z" fill="#ffd76a" opacity=".8"/><path d="M2-60q-12-10-6-24 8-8 14 0 6 14-4 24 16 8 14 60h-32q-2-50 14-60z" fill="#7a4a30" opacity=".55"/>` +
    tahta(-92, -134, 24, 134) +
    tahta(-68, -134, 24, 134, '#b5784a') +
    tahta(-44, -134, 24, 134) +
    cizgi('M-90-108h66M-90-28h66M-88-32l62-72', '#5a2f1c', 8) +
    `<path d="M46 0V-134l30 14V10z" fill="#9a6238" ${c_(3.6)}/>${cizgi('M56-122V4M66-118V8', '#5a2f1c', 2)}<circle cx="-30" cy="-66" r="5" fill="#ffd76a" ${c_(2)}/>` +
    // saman, fener, yalancı ahır eşyası
    `<g transform="translate(-216 0)"><path d="M-54 2q4-62 50-70 50 8 56 70z" fill="#e8bd5a" ${c_(3.8)}/>${cizgi('M-34-8q8-26 22-40M-8-6q0-28 6-50M20-6q-2-26-10-44M36-8q-4-16-12-28M-20-52l-12-12M10-58l10-14', '#a87a2a', 2.6)}</g>` +
    `<path d="M110-146v24" ${c_(3)}/><path d="M98-122h24l4 32h-32z" fill="#ffd76a" ${c_(3)}/><circle cx="110" cy="-106" r="34" fill="#ffd76a" opacity=".22"/>` +
    `<g transform="translate(176 0)"><path d="M0 2L20-128M20-128l-14-30M20-128l2-34M20-128l18-28" fill="none" ${c_(8)}/><path d="M0 2L20-128M20-128l-14-30M20-128l2-34M20-128l18-28" fill="none" stroke="#c98a5e" stroke-width="4" stroke-linecap="round"/></g>` +
    ot(98, '#c9463a') +
    ot(-122, '#ffd76a');

  // ——— EMİNİN ATI ——— yüzü sağa bakar, toynakları y=0'da. İki parçalı dört bacak ayrı ayrı yürür (atYuru)
  const DON = { a: '#efe6d4', k: '#c9bca4', y: '#5a3a2c', t: '#4a3428' };
  const bacak = (ad, x, on, c) =>
    `<g class="at-${ad}" data-x="${x}" data-y="${on ? -122 : -118}"><g class="at-alt" data-x="${on ? x : x - 7}" data-y="-56">${
      on
        ? `<path d="M${x - 8}-62q8-7 16 0l-2 46h-12z" fill="${c}" ${c_(3.4)}/>`
        : `<path d="M${x - 16}-62q9-8 18 0l-4 46h-12z" fill="${c}" ${c_(3.4)}/>`
    }<path d="M${on ? x - 9 : x - 17}-20h17l7 20h-26z" fill="${DON.t}" ${c_(3)}/><path d="M${on ? x - 8 : x - 16}-27h15v8h-15z" fill="#fffaf0" ${c_(2)}/></g>${
      on
        ? `<path d="M${x - 17}-130Q${x - 16}-88 ${x - 9}-56h18Q${x + 17}-88 ${x + 19}-130z" fill="${c}" ${c_(3.4)}/>${cizgi(`M${x - 5}-62q5 4 10 0`, INK, 2)}`
        : `<path d="M${x - 33}-138Q${x - 36}-104 ${x - 22}-82q5 14 6 27h17q5-18 20-30 13-22 8-52z" fill="${c}" ${c_(3.4)}/>${cizgi(`M${x + 20}-90q-14 10-18 26`, INK, 1.8, 0.5)}`
    }</g>`;
  const AT_CIZ =
    `<ellipse cy="3" rx="128" ry="13" fill="${INK}" opacity=".22"/>` +
    bacak('b2', -46, 0, DON.k) +
    bacak('b4', 84, 1, DON.k) +
    `<g class="at-kuyruk"><path d="M-88-160Q-138-158-134-104-132-62-152-42-128-40-118-56-120-44-126-36-98-46-98-88-98-116-82-132z" fill="${DON.y}" ${c_(3.6)}/>${cizgi('M-100-148q-22 14-20 48 0 28-10 44M-92-138q-14 14-14 42 0 20-6 34', '#8a6248', 2.2)}</g>` +
    `<path d="M-94-152Q-86-182-48-180-6-170 30-176 66-184 86-162 102-142 92-114 78-90 38-90-8-80-46-92-88-94-98-124-100-140-94-152z" fill="${DON.a}" ${c_(4)}/>` +
    golge('M-92-118Q-50-96-8-98 50-96 92-128 90-92 40-91-8-81-46-93-84-96-92-118z', 0.12) +
    `<g fill="${DON.k}" opacity=".6"><ellipse cx="-70" cy="-150" rx="8" ry="6"/><ellipse cx="-54" cy="-162" rx="6" ry="4.500"/><ellipse cx="-62" cy="-134" rx="6" ry="4.500"/><ellipse cx="-80" cy="-134" rx="5" ry="4"/></g>` +
    bacak('b1', -66, 0, DON.a) +
    bacak('b3', 62, 1, DON.a) +
    `<path d="M-97-140Q-60-128-34-140M50-146q24 16 46 4" fill="none" ${c_(9)}/><path d="M-97-140Q-60-128-34-140M50-146q24 16 46 4" fill="none" stroke="#8e1d16" stroke-width="5"/><circle cx="74" cy="-137" r="7" fill="#ffd76a" ${c_(2.4)}/>` +
    `<g class="at-kafa"><path d="M124-268l4-30q12 10 12 28z" fill="${DON.k}" ${c_(3)}/><path d="M36-172Q74-196 88-236 98-268 122-274 140-276 150-260L184-216Q194-202 184-192 172-184 158-192 142-202 128-206 120-182 114-158 106-130 90-114 60-130 36-172z" fill="${DON.a}" ${c_(4)}/>` +
    golge('M128-206q-8 24-14 48-8 28-24 44-14-6-24-18 34-24 44-78 8 4 18 4z', 0.12) +
    `<path d="M164-196q-6-14 6-26l14 6q10 14 0 24-10 6-20-4z" fill="#dcb8a6" stroke="none"/><path d="M184-216Q194-202 184-192 172-184 158-192" fill="none" ${c_(4)}/><ellipse cx="179" cy="-206" rx="3" ry="4.500" fill="${INK}" transform="rotate(-24 179 -206)"/>${cizgi('M186-195q-9 2-15-4', INK, 2.6)}` +
    `<path d="M112-268l-4-32q18 8 22 28z" fill="${DON.a}" ${c_(3.4)}/><path d="M114-276l-1-13q8 5 10 13z" fill="#dcb8a6"/>` +
    `<path d="M126-280Q94-280 82-240 70-206 34-180q12 8 24-2-2 10 12-4 0 8 10-14 2 8 8-18 4 8 8-18 6 4 8-18 6 4 10-14 8-2 12-14 14 4 14 22 10-14-4-28-4-6-10-8z" fill="${DON.y}" ${c_(3.4)}/>${cizgi('M112-272q-18 8-24 36-8 26-34 48M122-268q-14 8-18 30', '#8a6248', 2.2)}` +
    `<path d="M142-246q6-8 14-1-3 8-9 7-4-1-5-6z" fill="#fffaf0" ${c_(2)}/><circle cx="150" cy="-244" r="4" fill="${INK}"/>${cizgi('M139-250q8-8 18-1', INK, 3)}` +
    cizgi('M130-262q-2 26 8 52M138-212q14-4 26-26M164-238l12 22M136-254l24-2', INK, 7.5) +
    cizgi('M130-262q-2 26 8 52M138-212q14-4 26-26M164-238l12 22M136-254l24-2', '#b5352a', 4) +
    `<circle cx="134" cy="-232" r="5.500" fill="#ffd76a" ${c_(2)}/><circle cx="164" cy="-202" r="6" fill="none" ${c_(4)}/><path class="at-dizgin" d="M164-202Q110-176 34-222" fill="none" ${c_(7)}/><path class="at-dizgin" d="M164-202Q110-176 34-222" fill="none" stroke="#b5352a" stroke-width="3.600"/></g>` +
    // haşa ve eyer
    `<path d="M-44-178Q0-168 46-178L56-112Q4-98-50-110z" fill="#b5352a" ${c_(3.8)}/><path d="M-41-166Q0-157 44-166L50-120Q4-108-45-118z" fill="none" stroke="#ffd76a" stroke-width="3.400"/>` +
    `<path d="M-49-110Q4-97 56-112" fill="none" stroke="#ffd76a" stroke-width="9" stroke-dasharray="3 4.500"/>` +
    [-26, 34].map(x => yildiz(x, -138, 11, '#ffd76a', '#1f5a52')).join('') +
    `<path d="M-40-182q-8-22 6-24 10 0 14 14Q4-184 24-194q6-18 18-14 10 6 0 28Q2-168-40-182z" fill="#7a4526" ${c_(3.8)}/>${cizgi('M-28-190Q2-178 32-188', '#c98a5e', 2.6)}` +
    // terkide defter ve hurç
    `<g transform="translate(-68 -190) rotate(-8)"><path d="M-24-14h46v26h-46z" fill="#f3e6c8" ${c_(3)}/><path d="M-24-24h46v14h-46z" fill="#1f5a52" ${c_(3)}/>${cizgi('M-18-4h34M-18 4h34', '#b59a6a', 1.8)}<path d="M-6-24v36M10-24v36" stroke="#8e1d16" stroke-width="3.600"/></g>`;
  // eminin öne bakan bacağı: eyerin üstünden iner, çizme üzengide durur
  const BINICI = `<path d="M-30-228Q-46-196-38-168-8-156 18-168L30-196 34-226z" fill="#1f4e8c" ${c_(3.8)}/><path d="M-26-206Q20-216 50-190 60-178 48-158L36-108 12-112 18-152Q-6-154-24-172z" fill="#2a5f9e" ${c_(3.8)}/>${cizgi('M-12-176q24 6 42-6M20-150q8 2 18 0', '#14335e', 2.4)}<path d="M8-122l32 6-3 26 26 10q6 10-4 12H8q-4-26 0-54z" fill="#c98a3a" ${c_(3.8)}/>${cizgi('M10-108l28 5M14-76h42', '#7a4526', 2.6)}<path d="M30-170Q28-120 32-66M12-64h42" fill="none" ${c_(6)}/><path d="M30-116v50M12-64h42" fill="none" stroke="#c9d2d8" stroke-width="3"/>`;
  const don = (e, a, x, y) => e?.setAttribute('transform', `rotate(${n(a)} ${x} ${y})`);
  window.YAPIBUYUK = {
    YAPI: { ocak, asevi, cesme, zaviye, sakli },
    AT: AT_CIZ,
    BINICI,
    // f: adımın fazı, h: 0 durur, 1 yürür, t: saat. Çapraz bacaklar birlikte atılır
    atYuru(e, f, h, t = 0) {
      for (const [ad, z] of [
        ['b1', 0],
        ['b2', Math.PI],
        ['b3', Math.PI],
        ['b4', 0],
      ]) {
        const b = e.querySelector('.at-' + ad),
          a = Math.sin(f + z),
          on = ad > 'b2',
          k = Math.max(0, Math.cos(f + z));
        don(b, -a * 21 * h, b.dataset.x, b.dataset.y);
        const q = b.firstElementChild;
        don(q, (on ? 1 : 0.8) * k * 40 * h, q.dataset.x, q.dataset.y);
      }
      don(e.querySelector('.at-kafa'), Math.sin(f * 2) * 2.6 * h + Math.sin(t * 1.4) * 1.3 * (1 - h), 60, -150);
      don(e.querySelector('.at-kuyruk'), Math.sin(t * 2.2) * 7 + 9 * h, -90, -150);
    },
  };
}
