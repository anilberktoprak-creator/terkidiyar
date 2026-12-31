// TEMALAR: görünüş seçenekleri. Kurallara dokunmaz, yalnız resimleri, renkleri ve kutuları değiştirir.
// Seçim ayarda durur (terkidiyar_ayar.tema), sayfa açılırken index.html okur ve temanın stilini indirir.
// Temanın resimleri gorseller/ içinde kendi ön adıyla durur: taşbaskıda tb_harita.webp gibi
{
  const TEMA = window.TEMA || '',
    ON = { tasbaski: 'tb_', kokboyasi: 'kp_', kilim: 'kl_', murakka: 'mr_' }[TEMA] || '',
    // eğitimdeki müzik kareleri temada kendi sahnesiyle gösterilir
    ES = {
      muzik_konya: 'sahne_kubbe',
      muzik_zindan: 'sahne_zindan',
      muzik_maras: 'sahne_oba',
      muzik_menzil: 'sahne_makam',
      muzik_sivas: 'sahne_dag',
      muzik_agit: 'sahne_r_agac',
      muzik_ankara: 'sahne_pazar',
      muzik_antakya: 'sahne_dolap',
      muzik_elmali: 'sahne_orman',
      muzik_kirsehir: 'sahne_ziyaret',
      muzik_seyitgazi: 'sahne_r_ates',
    };
  window.RESIM = ad => `gorseller/${ON}${(ON && ES[ad]) || ad}.webp`;
  window.TEMALAR = [
    {
      id: '',
      ad: 'Nakış',
      ne: 'Oyunun ilk günkü görünüşü. Canlı renkler, süslü çerçeveler.',
      r: 'gorseller/sahne_oba.webp',
    },
    {
      id: 'tasbaski',
      ad: 'Taşbaskı',
      ne: 'Eski kitap resimleri gibi. Mürekkep çizgi, soluk renk, sade kutular.',
      r: 'gorseller/tb_sahne_oba.webp',
    },
    {
      id: 'kokboyasi',
      ad: 'Kökboyası Perde',
      ne: 'Gölge oyunu perdesi ve Tokat yazması gibi. Boyalı deri, mum ışığı, damgalar.',
      r: 'gorseller/kp_sahne_oba.webp',
    },
    {
      id: 'kilim',
      ad: 'Kilim ve Keçe',
      ne: 'Dağlar, ağaçlar kilim gibi dokunmuş. Evler, insanlar dikişli keçe.',
      r: 'gorseller/kl_sahne_oba.webp',
    },
    {
      id: 'murakka',
      ad: 'Murakka',
      ne: 'Saray albümü gibi. Sulu boya minyatür, altın cetvel, ebru kâğıdı.',
      r: 'gorseller/mr_sahne_oba.webp',
    },
  ];
  if (TEMA) {
    const KILIM = TEMA === 'kilim',
      MURAKKA = TEMA === 'murakka', // sulu boya: renkler yerinde kalır, açılır; tarama yerine yumuşak gölge
      PERDE = TEMA === 'kokboyasi' || KILIM || MURAKKA; // ikisi de boya kazanından geçer, kumaş deseni ayrıdır
    // İNSANLAR, HAYVANLAR, SİMGELER: çizim kodu aynı kalır, sayfaya girerken renkleri solar ve sağ yanlarına tarama biner
    const MUREKKEP = MURAKKA ? '#3b2a20' : KILIM ? '#2a1c17' : PERDE ? '#2b1b13' : '#181512',
      ON_ = {},
      hx = n =>
        Math.round(Math.max(0, Math.min(255, n)))
          .toString(16)
          .padStart(2, '0');
    // Kökboyası: renkler doygun kalır ama hepsi aynı boya kazanından çıkar: kök kırmızısı, safran, çivit, ceviz, zeytin
    const KAZAN = [
      [0, 6, 0.86],
      [12, 11, 0.9],
      [28, 28, 0.96],
      [45, 38, 0.96],
      [60, 46, 0.86],
      [85, 68, 0.66],
      [120, 84, 0.56],
      [160, 110, 0.46],
      [185, 200, 0.6],
      [220, 208, 0.68],
      [250, 216, 0.55],
      [285, 340, 0.4],
      [330, 356, 0.62],
      [360, 366, 0.86],
    ];
    // yün boyası biraz daha soluk
    if (KILIM) for (const k of KAZAN) k[2] *= 0.88;
    if (MURAKKA)
      KAZAN.forEach((k, i) => {
        k[1] = [8, 12, 28, 42, 54, 82, 114, 154, 188, 214, 238, 292, 338, 368][i];
        k[2] = [0.76, 0.8, 0.9, 0.86, 0.76, 0.6, 0.54, 0.48, 0.52, 0.58, 0.5, 0.42, 0.52, 0.76][i];
      });
    const boyaPerde = (r, g, b, a, c, l) => {
      let i = 1;
      while (KAZAN[i][0] < a) i++;
      const [x0, y0, d0] = KAZAN[i - 1],
        [x1, y1, d1] = KAZAN[i],
        t = (a - x0) / (x1 - x0),
        H = i > 11 && i < 13 ? y0 + (y1 - y0) * t : i === 11 ? (t < 0.5 ? y0 : y1) : y0 + (y1 - y0) * t,
        C = c * (c < 0.12 ? 0.9 : d0 + (d1 - d0) * t) * 0.94,
        f = n => {
          const k = (n + ((H + 360) % 360) / 60) % 6;
          return -C * Math.max(0, Math.min(k, 4 - k, 1));
        },
        v = [f(5), f(3), f(1)],
        o = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2],
        L = MURAKKA ? 0.085 + 0.885 * l : 0.03 + 0.92 * l;
      return '#' + v.map((e, j) => hx(255 * (L + e - o + [0.02, 0.004, -0.03][j]))).join('');
    };
    const renk = h => {
      h = h.toLowerCase();
      if (ON_[h]) return ON_[h];
      let k = h.slice(1);
      if (k.length < 5) k = [...k].map(c => c + c).join('');
      const [r, g, b] = [0, 2, 4].map(i => parseInt(k.slice(i, i + 2), 16) / 255),
        son = k.slice(6),
        mx = Math.max(r, g, b),
        mn = Math.min(r, g, b),
        l = 0.3 * r + 0.59 * g + 0.11 * b,
        c = mx - mn;
      let a = 0,
        q;
      if (c) a = 60 * (mx === r ? ((g - b) / c + 6) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4);
      if (PERDE) return (ON_[h] = (l < 0.17 ? MUREKKEP : boyaPerde(r, g, b, a, c, l)) + son);
      // koyu renkler mürekkebe, kırmızı mühür kırmızısına, mor toprak rengine döner; ten ve sarı sıcak kalır
      if (l < 0.17) q = MUREKKEP;
      else if (c > 0.36 && (a < 14 || a > 345)) q = l > 0.52 ? '#cf8468' : l < 0.25 ? '#83301f' : '#b04330';
      else {
        const mor = a > 250 && a < 345,
          sic = a >= 14 && a < 60,
          d = mor ? 0.22 : sic ? 0.74 : a < 90 ? 0.6 : 0.5,
          L = 0.09 + 0.86 * l,
          K = [0.045, 0.012, -0.05]; // kâğıt sıcaklığı
        q = '#' + [r, g, b].map((v, i) => hx(255 * (L + (v - l) * d + K[i] * (0.4 + l)))).join('');
      }
      return (ON_[h] = q + son);
    };
    const RENK = /#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3,4}\b/gi,
      boya = t => t.replace(RENK, renk);
    // TARAMA: şeklin sağına doğru sıklaşıp kalınlaşan çizgiler. Her şekil kendi eniyle ölçeklenir
    let dur = '';
    [0.5, 0.585, 0.66, 0.73, 0.79, 0.845, 0.895, 0.94, 0.98].forEach((x, i) => {
      const k = 0.004 + i * 0.0022;
      dur += `<stop offset="${(x - k).toFixed(4)}" stop-opacity="0"/><stop offset="${(x - k).toFixed(4)}" stop-opacity=".78"/><stop offset="${(x + k).toFixed(4)}" stop-opacity=".78"/><stop offset="${(x + k).toFixed(4)}" stop-opacity="0"/>`;
    });
    // tende yalnız sağ kıyıda birkaç ince çizgi: yüz okunur kalır
    const ten = h => {
      const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      return r > 165 && g > 95 && g < 190 && b > 60 && b < 155 && r - g > 28 && r - g < 85 && g - b > 18 && g - b < 70;
    };
    const tDur = [0.84, 0.885, 0.925, 0.96]
      .map(
        x =>
          `<stop offset="${x - 0.006}" stop-opacity="0"/><stop offset="${x - 0.006}" stop-opacity=".5"/><stop offset="${x + 0.006}" stop-opacity=".5"/><stop offset="${x + 0.006}" stop-opacity="0"/>`,
      )
      .join('');
    // keçede kısa çapraz iplikler; perdede arkadan ışık alan boyalı deri: ortası sıcak, kenarı koyu
    const KUMAS = MURAKKA
      ? `<linearGradient id="tbtara" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#fff6dc" stop-opacity=".34"/><stop offset=".45" stop-color="#fff6dc" stop-opacity="0"/><stop offset=".6" stop-color="${MUREKKEP}" stop-opacity="0"/><stop offset="1" stop-color="${MUREKKEP}" stop-opacity=".26"/></linearGradient>`
      : KILIM
        ? `<pattern id="tbtara" width="12" height="12" patternUnits="userSpaceOnUse"><g stroke-width="1.5" stroke-linecap="round"><path d="M1.5 4.5l3-3M7.5 10.5l3-3" stroke="${MUREKKEP}" stroke-opacity=".3"/><path d="M7.5 1.5l3 3M1.5 7.5l3 3" stroke="#f4ead2" stroke-opacity=".42"/></g></pattern>`
        : `<linearGradient id="tbtara" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="${MUREKKEP}" stop-opacity=".2"/><stop offset=".2" stop-color="#ffdf9a" stop-opacity=".16"/><stop offset=".5" stop-color="#ffdf9a" stop-opacity=".22"/><stop offset=".72" stop-color="${MUREKKEP}" stop-opacity="0"/><stop offset="1" stop-color="${MUREKKEP}" stop-opacity=".34"/></linearGradient>`;
    const PTANIM = `<linearGradient id="tbten" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".2"/><stop offset=".55" stop-color="#ffe9b8" stop-opacity="0"/><stop offset=".78" stop-color="${MUREKKEP}" stop-opacity="0"/><stop offset=".8" stop-color="${MUREKKEP}" stop-opacity=".17"/></linearGradient>${KUMAS}`;
    const TANIM = PERDE
      ? PTANIM
      : `<linearGradient id="tbten" x1="0" y1="0" x2="1" y2=".22">${tDur.replace(/<stop/g, `<stop stop-color="${MUREKKEP}"`)}</linearGradient><linearGradient id="tbtara" x1="0" y1="0" x2="1" y2=".22">${dur.replace(/<stop/g, `<stop stop-color="${MUREKKEP}"`)}</linearGradient>`;
    const uygun = (dolgu, cizgi, kal, ozel) =>
      !ozel && kal >= 2 && dolgu && dolgu !== 'none' && dolgu[0] === '#' && cizgi && cizgi !== 'none';
    // yazı hâlindeki çizim: resme çevrilen oyuncular (oyuncu.js) buradan geçer
    const YOL = /<(path|ellipse|rect|circle)\b([^>]*?)\/>/g,
      oz = (s, ad) => (s.match(new RegExp(`\\b${ad}="([^"]*)"`)) || [])[1];
    const svg = t =>
      boya(t)
        .replace(/<(path|ellipse|rect|circle)\b([^>]*)><\/\1>/g, '<$1$2/>')
        .replace(YOL, (h, ad, s) => {
          const d = oz(s, 'fill');
          if (!uygun(d, oz(s, 'stroke'), +oz(s, 'stroke-width') || 0, d === MUREKKEP || /\bopacity=/.test(s))) return h;
          return (
            h +
            `<${ad}${s.replace(/\bfill="[^"]*"/, `fill="url(#${ten(d) ? 'tbten' : 'tbtara'})"`).replace(/\bstroke="[^"]*"/, 'stroke="none"')}/>`
          );
        });
    // TUVAL: yaprak, kuş, kelebek, kar, kıvılcım, hikâyedeki kollar gibi tuvale çizilen her şey de temanın boyasından geçer
    const tuval = v => (typeof v === 'string' && v[0] === '#' ? renk(v) : v),
      TV = CanvasRenderingContext2D.prototype,
      dur_ = CanvasGradient.prototype.addColorStop;
    for (const a of ['fillStyle', 'strokeStyle', 'shadowColor']) {
      const d = Object.getOwnPropertyDescriptor(TV, a);
      Object.defineProperty(TV, a, {
        ...d,
        set(v) {
          d.set.call(this, tuval(v));
        },
      });
    }
    CanvasGradient.prototype.addColorStop = function (x, v) {
      dur_.call(this, x, tuval(v));
    };
    window.TEMASVG = { svg: t => svg(t).replace(/(<svg\b[^>]*>)/, `$1<defs>${TANIM}</defs>`), boya, renk };
    const RNK = ['fill', 'stroke', 'stop-color', 'color'];
    const isle = (e, tara) => {
      if (e.nodeType !== 1 || e._tb) return;
      if (e.namespaceURI !== 'http://www.w3.org/2000/svg') return;
      if (e.closest?.('[data-ham], mask')) return;
      e._tb = 1;
      for (const a of RNK) {
        const v = e.getAttribute(a);
        if (v && v[0] === '#') e.setAttribute(a, renk(v));
      }
      const st = e.getAttribute('style');
      if (st && st.includes('#'))
        e.setAttribute(
          'style',
          st.replace(/(fill|stroke|color)\s*:\s*(#[0-9a-f]+)/gi, (t, a, c) => a + ':' + renk(c)),
        );
      if (!tara || !/^(path|ellipse|rect|circle)$/.test(e.localName)) return;
      const d = e.getAttribute('fill');
      if (
        uygun(
          d,
          e.getAttribute('stroke'),
          +e.getAttribute('stroke-width') || 0,
          d === MUREKKEP || e.id || e.hasAttribute('class') || e.hasAttribute('opacity') || e.hasAttribute('style'),
        )
      ) {
        const k = e.cloneNode(false);
        k.setAttribute('fill', ten(d) ? 'url(#tbten)' : 'url(#tbtara)');
        k.setAttribute('stroke', 'none');
        k.setAttribute('class', 'tbt');
        k._tb = 1;
        e.after(k);
      }
    };
    // yazı içinde renk taşıyan kutular: zemin ve değişkenler solar, açık yazı mürekkebe döner
    const htm = e => {
      const s = e.getAttribute?.('style');
      if (!s || e._tb || !s.includes('#') || e.closest('svg, [data-ham]')) return;
      e._tb = 1;
      e.setAttribute(
        'style',
        s.replace(/([\w-]+)\s*:([^;]*)/g, (t, a, d) =>
          a === 'color' ? `color:${koyult(d.trim())}` : a + ':' + boya(d),
        ),
      );
    };
    const koyult = d => {
      if (d[0] !== '#') return d;
      if (PERDE && !MURAKKA) return renk(d);
      const h = renk(d.slice(0, 7)),
        v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
        l = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2];
      return l < 95 ? h : '#' + v.map(x => hx((x * 92) / l)).join('');
    };
    const hepsi = n => {
      if (n.nodeType !== 1 || !n.isConnected || n.closest?.('[data-ham]')) return;
      const tara = !document.documentElement.classList.contains('hafif');
      isle(n, tara);
      htm(n);
      for (const e of n.querySelectorAll('[style*="#"]')) htm(e);
      for (const e of n.querySelectorAll?.('svg *') || []) isle(e, tara);
      if (n.ownerSVGElement) for (const e of n.querySelectorAll('*')) isle(e, tara);
    };
    const T = document.createElement('div');
    T.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${TANIM}</defs></svg>`;
    document.body.append(T.firstChild);
    hepsi(document.body);
    for (const i of document.querySelectorAll('img[src*="amblem"]')) i.src = RESIM('amblem');
    new MutationObserver(L => {
      for (const m of L) for (const n of m.addedNodes) hepsi(n);
    }).observe(document.body, { childList: true, subtree: true });
  }
}
