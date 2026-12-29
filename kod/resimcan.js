// RESİM CANLI: resmin içine çizili bulut, duman, alev, fener, pencere ve dallar kıpırdar.
// Yerler resim birimiyle, 1600 x 900. Bulutlar zeminden ayrıldı: kapak_bulut ve yeni_bulut yaprağından gelir.
// Hareketin kendisi stiller/hareket.css içinde (.rc-). Animasyon kapalıyken her şey yerinde durur.
{
  // yapraktaki yerler: x, y, en, boy
  const YAPRAK = {
      k: ['kapak_bulut', 256, 86, [[0, 4, 253, 82]]],
      y: [
        'yeni_bulut',
        760,
        517,
        [
          [0, 0, 343, 109],
          [347, 0, 355, 110],
          [0, 114, 332, 110],
          [336, 114, 352, 107],
          [0, 228, 261, 85],
          [265, 228, 343, 109],
          [0, 341, 272, 85],
          [276, 341, 295, 91],
          [0, 436, 270, 81],
          [274, 436, 184, 56],
          [462, 436, 45, 46],
        ],
      ],
    },
    // bulut: [yaprak, sıra, x, y, ölçek, ne kadar kayar, kaç saniyede]
    // isik: [x, y, yarıçap], alev: [x, taban y, ölçek]
    R = {
      kapak: {
        bulut: [
          ['k', 0, 600, 63, 1, 46, 34],
          ['k', 0, 1328, 78, 1.08, -58, 41],
          ['k', 0, 478, 217, 0.67, 40, 29],
          ['k', 0, 912, 153, 0.8, -22, 37],
        ],
        isik: [
          [727, 480, 34],
          [1068, 469, 13],
          [1079, 485, 13],
          [1067, 502, 13],
          [1044, 513, 13],
          [1021, 519, 13],
        ],
        alev: [
          [727, 491, 0.86],
          [1068, 473, 0.27],
          [1079, 489, 0.27],
          [1067, 506, 0.27],
          [1058, 512, 0.27],
          [1044, 517, 0.27],
          [1021, 524, 0.27],
        ],
        duman: [727, 466],
        bayrak: 1,
      },
      yeni_catal: {
        bulut: [
          ['y', 1, 40, 47, 1, 74, 24],
          ['y', 0, 1246, 45, 1, -90, 27],
        ],
        caput: 1,
      },
      yeni_fisilti: {
        bulut: [
          ['y', 3, -52, 8, 1.06, 70, 26],
          ['y', 2, 361, 104, 1, 84, 23],
          ['y', 4, -98, 236, 1, 52, 21],
          ['y', 4, 1064, 189, 1, -48, 25],
          ['y', 3, 1244, 45, 1, -80, 28],
        ],
        isik: [
          [604, 430, 62],
          [98, 549, 46],
          [252, 540, 40],
          [437, 504, 32],
          [543, 504, 32],
          [679, 485, 26],
          [757, 485, 26],
          [1160, 475, 22],
          [1224, 475, 22],
        ],
      },
      yeni_meclis: {
        bulut: [
          ['y', 5, -30, 9, 1.05, 66, 26],
          ['y', 5, 1246, 45, 1, 46, 24],
        ],
        isik: [
          [207, 386, 66],
          [480, 424, 66],
          [639, 440, 66],
          [960, 440, 66],
          [1120, 424, 66],
          [1391, 382, 66],
        ],
      },
      yeni_golge: {
        bulut: [
          ['y', 6, 100, 102, 1, 64, 25],
          ['y', 8, 356, 217, 1, -62, 22],
          ['y', 7, 1215, 80, 1, 56, 27],
          ['y', 9, 1269, 209, 1, -34, 20],
        ],
        isik: [
          [1120, 616, 60],
          [1169, 624, 60],
        ],
        alev: [
          [1120, 629, 0.92],
          [1169, 635, 0.86],
        ],
      },
      yeni_meydan: {
        isik: [
          [327, 180, 70],
          [642, 180, 70],
          [958, 180, 70],
          [1271, 180, 70],
          [60, 575, 56],
          [150, 557, 56],
          [250, 567, 56],
          [1350, 573, 56],
          [1450, 543, 56],
          [1540, 557, 56],
        ],
        alev: [
          [60, 590, 1],
          [150, 572, 1],
          [250, 582, 1],
          [1350, 588, 1],
          [1450, 558, 1],
          [1540, 572, 1],
        ],
      },
    };
  let no = 0;
  const parca = (y, i, x, yy, o) => {
      const [ad, W, H, L] = YAPRAK[y],
        [a, b, c, d] = L[i];
      return `<svg x="${x}" y="${yy}" width="${(c * o).toFixed(1)}" height="${(d * o).toFixed(1)}" viewBox="${a} ${b} ${c} ${d}"><image href="gorseller/${ad}.webp" width="${W}" height="${H}"/></svg>`;
    },
    // her parça kendi vaktinde kıpırdar, hepsi aynı anda değil
    vakit = (i, s) => `animation-duration:${s}s;animation-delay:-${((i * 7.3 + 2) % s).toFixed(1)}s`;
  function ciz(ad) {
    const r = R[ad];
    if (!r) return '';
    const id = 'rcg' + ++no;
    let h = '<g class="rc" pointer-events="none">';
    (r.bulut || []).forEach(([y, i, x, yy, o, k, s], n) => {
      h += `<g class="rc-b" style="--k:${k}px;${vakit(n, s)}">${parca(y, i, x, yy, o)}</g>`;
    });
    if (r.bayrak)
      h += `<path d="M1013 228V171" stroke="#2a1a18" stroke-width="2.600" stroke-linecap="round"/><g class="rc-f"><path d="M1014 171q36 9 71-1l-17 17 18 15q-36 8-72 1z" fill="#c8402f" ${cz(2)}/><path d="M1020 184q14 3 30 1M1022 193q18 3 36 0" fill="none" stroke="#e8745a" stroke-width="1.600"/></g>`;
    if (r.duman)
      h += [0, 1]
        .map(
          i =>
            `<g transform="translate(${r.duman.join(' ')})"><path class="rc-d" style="animation-delay:-${i * 3.6}s" d="M0 0q-16-22-2-44t-6-46q-10-22 6-42" fill="none" stroke="#f0d3d6" stroke-width="5" stroke-linecap="round"/></g>`,
        )
        .join('');
    if (r.isik)
      h += `<radialGradient id="${id}"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset=".4" stop-color="#ffb24a" stop-opacity=".42"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>${r.isik.map(([x, y, c], i) => `<circle class="rc-i" style="${vakit(i, 2.6 + (i % 4) * 0.7)}" cx="${x}" cy="${y}" r="${c}" fill="url(#${id})"/>`).join('')}`;
    if (r.alev)
      h += r.alev
        .map(
          ([x, y, o], i) =>
            `<g transform="translate(${x} ${y}) scale(${o})"><g class="rc-a" style="${vakit(i, 0.7 + (i % 3) * 0.17)}"><path d="M0-31q14 18 0 31-14-13 0-31z" fill="#f08a2c" ${cz(2)}/><path d="M0-19q7 9 0 17-7-8 0-17z" fill="#ffe9a0"/></g></g>`,
        )
        .join('');
    if (r.caput) h += `<g class="rc-c">${parca('y', 10, CAPUT[0], CAPUT[1], 1)}</g>`;
    return h + '</g>';
  }
  const CAPUT = [892, 535];
  window.RESIMCAN = {
    ciz,
    // zemin ile aynı kırpılsın diye oran çağırandan gelir
    svg: (ad, oran) =>
      `<svg class="rc-tam" viewBox="0 0 1600 900" preserveAspectRatio="${oran}" aria-hidden="true">${ciz(ad)}</svg>`,
    // son ağaç: gövde durur, üç dal katı ayrı ayrı salınır
    agac: (x, y, w, h) =>
      `<g class="rc-ag"><image href="gorseller/son_agac.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>${[1, 2, 3].map(i => `<image class="rc-dal" style="transform-origin:${x + w / 2}px ${y + h * 0.56}px;${vakit(i, 3.4 + i * 0.6)}" href="gorseller/son_agac_${i}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`,
  };
}
