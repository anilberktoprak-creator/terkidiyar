// Dokunuş hissi: tıklayınca kıvılcım, zar küpleri, ölçülere uçan ışıklar
{
  const cv = document.createElement('canvas');
  cv.id = 'kivilcim';
  cv.setAttribute('aria-hidden', 'true');
  cv.hidden = true;
  document.body.append(cv);
  const g = cv.getContext('2d');
  let P = [],
    don = 0,
    W,
    H,
    son = 0;
  const boy = () => {
    const o = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * o;
    cv.height = H * o;
    g.setTransform(o, 0, 0, o, 0, 0);
  };
  addEventListener('resize', boy);
  boy();
  const yildiz = (x, y, r, a) => {
    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const q = i % 2 ? r * 0.74 : r,
        z = a + (i * Math.PI) / 8;
      i ? g.lineTo(x + q * Math.cos(z), y + q * Math.sin(z)) : g.moveTo(x + q * Math.cos(z), y + q * Math.sin(z));
    }
    g.closePath();
  };
  function kare(t) {
    const d = Math.min(0.05, (t - (son || t)) / 1000);
    son = t;
    g.clearRect(0, 0, W, H);
    P = P.filter(p => (p.o += d / p.s) < 1);
    for (const p of P) {
      const k = 1 - p.o;
      g.globalAlpha = Math.min(1, k * 1.7);
      if (p.h) {
        if (p.o < 0) continue;
        g.globalAlpha = Math.min(1, k * 1.8);
        yildiz(p.x, p.y, p.b * (1 - k * k * k) + 6, p.o * 0.9 * p.yon);
        g.lineJoin = 'round';
        g.strokeStyle = '#2b1526';
        g.lineWidth = 4 + 7 * k;
        g.stroke();
        g.strokeStyle = p.r;
        g.lineWidth = 1.5 + 5 * k;
        g.stroke();
      } else if (p.i) {
        g.globalAlpha = 0.75 * k;
        g.beginPath();
        g.arc(p.x, p.y, 5 + p.b * (1 - k * k), 0, 7);
        g.strokeStyle = '#2b1526';
        g.lineWidth = 1.5 + 2.5 * k;
        g.stroke();
        g.strokeStyle = '#ffd76a';
        g.lineWidth = 0.8 + 1.4 * k;
        g.stroke();
      } else if (p.t) {
        p.x += p.vx * d;
        p.y += p.vy * d;
        p.vx *= 0.95;
        p.vy = p.vy * 0.94 + p.a * d;
        g.globalAlpha = k * 0.62;
        g.fillStyle = p.r;
        g.beginPath();
        g.arc(p.x, p.y, p.b * (1.9 - k), 0, 7);
        g.fill();
      } else {
        p.x += p.vx * d;
        p.y += p.vy * d;
        p.vy += p.a * d;
        p.vx *= 0.985;
        g.fillStyle = '#2b1526';
        g.beginPath();
        g.arc(p.x, p.y, p.b * k + 1.7, 0, 7);
        g.fill();
        g.fillStyle = p.r;
        g.beginPath();
        g.arc(p.x, p.y, p.b * k + 0.4, 0, 7);
        g.fill();
      }
    }
    g.globalAlpha = 1;
    if (P.length) requestAnimationFrame(kare);
    else {
      don = 0;
      g.clearRect(0, 0, W, H);
      cv.hidden = true;
    }
  }
  const baslat = () => {
    if (W !== innerWidth || H !== innerHeight) boy();
    if (!don) {
      don = 1;
      son = 0;
      cv.hidden = false;
      requestAnimationFrame(kare);
    }
  };
  const RENK = ['#ffd76a', '#f0bd3a', '#ff8a4d', '#fff3c4', '#c22f25'];
  const kivilcim = (x, y, n = 12, guc = 150) => {
    if (AZ) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.3,
        v = guc * (0.3 + Math.random() * 0.7);
      P.push({
        x,
        y,
        vx: v * Math.cos(a),
        vy: v * Math.sin(a) - guc * 0.35,
        a: 260,
        b: 2.5 + Math.random() * 3.5,
        s: 0.6 + Math.random() * 0.5,
        o: 0,
        r: RENK[(Math.random() * 5) | 0],
      });
    }
    baslat();
  };
  const halka = (x, y, b = 60, r = '#ffd76a', gec = 0, yon = 1) => {
    if (AZ) return;
    P.push({ h: 1, x, y, b, s: 0.75, o: -gec, r, yon });
    baslat();
  };
  // dokunuş izi: suya düşen damla gibi tek ince halka
  const iz = (x, y, b) => {
    if (AZ) return;
    P.push({ i: 1, x, y, b, s: 0.42, o: 0 });
    baslat();
  };
  // yerden kalkan toz
  const toz = (x, y, n = 5, guc = 40) => {
    if (AZ) return;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * Math.random(),
        v = guc * (0.4 + Math.random() * 0.6);
      P.push({
        t: 1,
        x: x + (Math.random() - 0.5) * 10,
        y,
        vx: v * Math.cos(a) * 1.3,
        vy: v * Math.sin(a) * 0.55,
        a: 14,
        b: 3 + Math.random() * 4,
        s: 0.55 + Math.random() * 0.35,
        o: 0,
        r: '#e9d3a4',
      });
    }
    baslat();
  };
  addEventListener(
    'pointerdown',
    e => {
      const bt = e.target.closest?.('button,summary,label,a');
      // her dokunuşta tek hafif iz. Büyük halka ve kıvılcım zarın, kazancın, pirin anına kalsın
      iz(e.clientX, e.clientY, bt ? 26 : 17);
      if (bt && !bt.disabled) setTimeout(() => window.SES?.efekt('tik'), 0);
    },
    true,
  );
  const orta = e => {
    const r = e.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  // zar küpü: yüzler ve o yüzü öne getiren dönüş
  const NK = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] },
    YUZ = {
      1: '',
      2: 'rotateY(90deg)',
      3: 'rotateX(90deg)',
      4: 'rotateX(-90deg)',
      5: 'rotateY(-90deg)',
      6: 'rotateY(180deg)',
    },
    DON = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  // TEMAYA ÖZEL ZARLAR: her temanın kendi malzemesi, çerçevesi, gözü ve 1 yüzü şemsesi vardır
  const ZARYUZ = (n, tm = window.TEMA || '') => {
    const Y = { 1: [25, 25], 3: [75, 25], 4: [25, 50], 5: [50, 50], 6: [75, 50], 7: [25, 75], 9: [75, 75] },
      yil = (r, f, c = 8, st = '#3a1a12', ic = 0.68) =>
        `<path d="${Array.from({ length: c * 2 }, (_, i) => {
          const q = i % 2 ? r * ic : r,
            a = (i * Math.PI) / c - Math.PI / 2;
          return (i ? 'L' : 'M') + (50 + q * Math.cos(a)).toFixed(1) + ' ' + (50 + q * Math.sin(a)).toFixed(1);
        }).join('')}z" fill="${f}" stroke="${st}" stroke-width="1.600" stroke-linejoin="round"/>`,
      don4 = p => [0, 90, 180, 270].map(a => `<g transform="rotate(${a} 50 50)">${p}</g>`).join('');

    // 1. TAŞBASKI: eski kitap gravürü, şimşir/kâğıt zemin, çapraz mürekkep taraması ve baskı gülü
    if (tm === 'tasbaski') {
      const goz = ([x, y], r = 8.4, k = 0) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${k ? '#9a2920' : '#1e1916'}"/><circle cx="${x}" cy="${y}" r="${(r * 0.56).toFixed(1)}" fill="none" stroke="#efe3cb" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="${(r * 0.22).toFixed(1)}" fill="#efe3cb"/>`,
        kose = don4(
          '<path d="M9 22V9h13M13 18l5-5M9 15l6-6" fill="none" stroke="#1e1916" stroke-width="1.300" stroke-linecap="round"/>',
        ),
        orta =
          n === 1
            ? yil(27, '#1e1916', 12, '#1e1916', 0.72) + yil(18, '#efe3cb', 12, '#1e1916', 0.65) + goz([50, 50], 9.2, 1)
            : n === 6
              ? '<path d="M50 18v64M46 24h8M46 76h8" stroke="#1e1916" stroke-width="1.400"/>'
              : n === 4
                ? '<path d="M50 38l8 12-8 12-8-12z" fill="none" stroke="#1e1916" stroke-width="1.500"/><circle cx="50" cy="50" r="2.200" fill="#9a2920"/>'
                : '';
      return `<svg class="zyuz" data-ham="1" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="10" fill="#231d19"/><rect x="2.500" y="2.500" width="95" height="95" rx="8" fill="#efe3cb"/><path d="M6 14h88M6 86h88M14 6v88M86 6v88" stroke="#1e1916" stroke-width=".6" opacity=".18"/><rect x="6" y="6" width="88" height="88" rx="5" fill="none" stroke="#1e1916" stroke-width="2.100"/><rect x="10" y="10" width="80" height="80" rx="3" fill="none" stroke="#1e1916" stroke-width="1" stroke-dasharray="3 2"/>${kose}${orta}${n === 1 ? '' : NK[n].map(k => goz(Y[k], n === 6 ? 7.8 : 8.5, k === 5)).join('')}</svg>`;
    }

    // 2. KÖKBOYASI PERDE: kehribar deve derisi, Tokat yazması köşebentleri, çivit ve kızıl oyma gözler
    if (tm === 'kokboyasi') {
      const goz = ([x, y], r = 8.8, c = '#a3221a') =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#4e1914" stroke-width="1.700"/><circle cx="${x}" cy="${y}" r="${(r * 0.56).toFixed(1)}" fill="none" stroke="#f8d88e" stroke-width="1.600"/><circle cx="${x}" cy="${y}" r="${(r * 0.25).toFixed(1)}" fill="#fff2cc"/>`,
        kose = don4(
          '<path d="M7 25Q8 8 25 7q-6 7-7 11-4 1-11 7z" fill="#a3221a" stroke="#4e1914" stroke-width="1.200"/><path d="M12 18q3-5 6-6" fill="none" stroke="#f8d88e" stroke-width="1.400"/>',
        ),
        orta =
          n === 1
            ? yil(28, '#193b5c', 8, '#4e1914', 0.62) +
              yil(19, '#a3221a', 8, '#f8d88e', 0.68) +
              goz([50, 50], 7.8, '#193b5c')
            : n === 2
              ? '<path d="M34 66q14-4 16-16t16-16" fill="none" stroke="#193b5c" stroke-width="2.400" stroke-linecap="round"/>'
              : n === 6
                ? '<path d="M50 18v64" stroke="#a3221a" stroke-width="2" stroke-dasharray="4 3"/>'
                : '';
      return `<svg class="zyuz" data-ham="1" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="14" fill="#591c16"/><rect x="2" y="2" width="96" height="96" rx="12" fill="#e6b157"/><rect x="5" y="5" width="90" height="90" rx="10" fill="#f2ca78"/><path d="M10 30q28 8 42-4t38 6M8 70q30-8 46 3t38-5" fill="none" stroke="#c8832c" stroke-width="2" opacity=".45"/><rect x="7" y="7" width="86" height="86" rx="9" fill="none" stroke="#591c16" stroke-width="2.100"/><rect x="11" y="11" width="78" height="78" rx="6" fill="none" stroke="#193b5c" stroke-width="1.300"/>${kose}${orta}${n === 1 ? '' : NK[n].map(k => goz(Y[k], n === 6 ? 8 : 8.8, k === 5 ? '#193b5c' : '#a3221a')).join('')}</svg>`;
    }

    // 3. KİLİM VE KEÇE: ham yün kenarlı bordo dokuma gövde, dikiş çerçevesi ve baklava kilim gözleri
    if (tm === 'kilim') {
      const bak = ([x, y], r = 9.4, ic = '#f5dfa8', dis = '#266d6b') =>
          `<path d="M${x} ${y - r}L${x + r} ${y} ${x} ${y + r} ${x - r} ${y}z" fill="${dis}" stroke="#2e1714" stroke-width="1.500" stroke-linejoin="round"/><path d="M${x} ${y - r * 0.56}L${x + r * 0.56} ${y} ${x} ${y + r * 0.56} ${x - r * 0.56} ${y}z" fill="${ic}"/>`,
        kose = don4(
          '<path d="M9 22v-6h6v-7h7" fill="none" stroke="#f5dfa8" stroke-width="2.400" stroke-linejoin="miter"/>',
        ),
        orta =
          n === 1
            ? bak([50, 50], 29, '#c9432d', '#f5dfa8') +
              bak([50, 50], 17, '#f5dfa8', '#1d4d5e') +
              bak([50, 50], 7, '#f5dfa8', '#c9432d')
            : n === 6
              ? '<path d="M50 18v64" stroke="#f5dfa8" stroke-width="1.300" stroke-dasharray="3 3" opacity=".65"/><path d="M50 45l4 5-4 5-4-5z" fill="none" stroke="#f5dfa8" stroke-width="1.400" opacity=".8"/>'
              : n === 4
                ? '<path d="M50 40l10 10-10 10-10-10zM50 45l5 5-5 5-5-5z" fill="none" stroke="#f5dfa8" stroke-width="1.300" opacity=".62"/>'
                : '';
      return `<svg class="zyuz" data-ham="1" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="12" fill="#3a1c18"/><rect x="2" y="2" width="96" height="96" rx="10" fill="#e6d2ad"/><rect x="6" y="6" width="88" height="88" rx="8" fill="#7d251d"/><path d="M8 22h84M8 36h84M8 50h84M8 64h84M8 78h84" stroke="#5c1812" stroke-width="1.200" opacity=".45"/><rect x="9.500" y="9.500" width="81" height="81" rx="5" fill="none" stroke="#f5dfa8" stroke-width="1.700" stroke-dasharray="5 3.5"/>${kose}${orta}${n === 1 ? '' : NK[n].map(k => bak(Y[k], n === 6 ? 8.4 : 9.4, '#f5dfa8', k === 5 ? '#1d4d5e' : '#2b7c78')).join('')}</svg>`;
    }

    // 4. MURAKKA: saray albümü fildişi âharlı zemin, lapis ve altın varak cedvel, 12 dilimli şemse
    if (tm === 'murakka') {
      const goz = ([x, y], r = 8.4, f = '#193b6e') =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#c89428" stroke-width="1.800"/><circle cx="${x}" cy="${y}" r="${(r * 0.42).toFixed(1)}" fill="#faf1dc"/>`,
        kose = don4(
          '<path d="M9 23V9h14q-4 7-7 7 0 4-7 7z" fill="#c89428" stroke="#193b6e" stroke-width="1"/><circle cx="13" cy="13" r="1.700" fill="#faf1dc"/>',
        ),
        orta =
          n === 1
            ? yil(27, '#c89428', 12, '#193b6e', 0.74) +
              yil(18, '#193b6e', 12, '#faf1dc', 0.7) +
              goz([50, 50], 7.6, '#9e242a')
            : n === 2
              ? '<path d="M35 65Q50 50 65 35" fill="none" stroke="#c89428" stroke-width="1.900"/><circle cx="50" cy="50" r="3.400" fill="#c89428"/>'
              : n === 4
                ? yil(11, '#c89428', 8, '#193b6e', 0.65)
                : n === 6
                  ? '<path d="M50 18v64" stroke="#c89428" stroke-width="1.500"/><circle cx="50" cy="50" r="3.500" fill="#193b6e" stroke="#c89428" stroke-width="1.200"/>'
                  : '';
      return `<svg class="zyuz" data-ham="1" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="13" fill="#16325e"/><rect x="2.500" y="2.500" width="95" height="95" rx="11" fill="#c89428"/><rect x="5" y="5" width="90" height="90" rx="9" fill="#faf1dc"/><rect x="8.500" y="8.500" width="83" height="83" rx="6" fill="none" stroke="#193b6e" stroke-width="1.500"/><rect x="11.500" y="11.500" width="77" height="77" rx="4" fill="none" stroke="#c89428" stroke-width="1.200"/>${kose}${orta}${n === 1 ? '' : NK[n].map(k => goz(Y[k], n === 6 ? 7.8 : 8.5, k === 5 ? '#9e242a' : '#193b6e')).join('')}</svg>`;
    }

    // 0. NAKIŞ (varsayılan): sarı kemik, kök boyası cetvel, köşede rumi, halkalı kakma göz. Birin yüzü şemse
    const goz = ([x, y], r = 8.6, b = '#a8281d') =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="#3a1a12" stroke-width="1.600"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#f3dfae" stroke-width="1.700"/><circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="#f3dfae"/>`,
      kose = don4(
        '<path d="M8 24V8h16q-3 9-9 9 0 5-7 7z" fill="#1f4e6e" stroke="#3a1a12" stroke-width="1.200"/><circle cx="12.500" cy="12.500" r="1.900" fill="#e0a92e"/>',
      ),
      orta =
        n === 1
          ? yil(27, '#a8281d') + yil(19, '#e0a92e') + goz([50, 50], 8, '#1f4e6e')
          : n === 2
            ? '<path d="M35 65Q46 62 50 50T65 35" fill="none" stroke="#1f4e6e" stroke-width="2.200"/><path d="M44 47q6-6 4-11M56 53q-6 6-4 11" fill="none" stroke="#1f7a45" stroke-width="2"/>'
            : n === 4
              ? yil(12, '#e0a92e') + '<circle cx="50" cy="50" r="3" fill="#1f7a45"/>'
              : n === 6
                ? '<path d="M50 20v60" stroke="#e0a92e" stroke-width="2"/><path d="M50 32l4 5-4 5-4-5zM50 58l4 5-4 5-4-5z" fill="#1f7a45" stroke="#3a1a12" stroke-width="1"/>'
                : '';
    return `<svg class="zyuz" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="13" fill="#7a5128"/><rect x="1.500" y="1.500" width="97" height="97" rx="12" fill="#ecd9ae"/><path d="M4 40q30-7 52-2t40-5M4 62q26 6 50 1t42 4M10 88q30-5 78 2M12 12q40 6 76-2" fill="none" stroke="#c9a868" stroke-width="1.300" opacity=".75"/><path d="M22 3l5 9-3 7M96 70l-9 4-3 8" fill="none" stroke="#a37c42" stroke-width="1"/><rect x="6" y="6" width="88" height="88" rx="8" fill="none" stroke="#a8281d" stroke-width="1.800"/><rect x="9.500" y="9.500" width="81" height="81" rx="6" fill="none" stroke="#d39a28" stroke-width="1.300"/>${kose}${orta}${n === 1 ? '' : NK[n].map(k => goz(Y[k], n === 6 ? 8 : 8.8, k === 5 ? '#1f4e6e' : '#a8281d')).join('')}</svg>`;
  };
  window.ZARYUZ = ZARYUZ;
  // ışık yukarıdan ve önden vurur: her yüzün tonu, durduğu yöne göre
  const ton = (z, f) => {
    const n = new DOMMatrix(
      `rotateX(-48deg) rotateY(-34deg) rotateX(90deg) rotateX(${DON[z][0]}deg) rotateY(${DON[z][1]}deg) ${YUZ[f]}`,
    ).transformPoint({ x: 0, y: 0, z: 1, w: 0 });
    return Math.round(100 * Math.min(1, 0.6 + 0.2 * Math.max(0, n.z) + 0.42 * Math.max(0, -n.y)));
  };
  const kup = (z, i) =>
    `<span class="zyer"><span class="kup" style="--x:${DON[z][0]}deg;--y:${DON[z][1]}deg;--g:${i * 0.09}s;--e:${i ? -9 : 7}deg">${[1, 2, 3, 4, 5, 6].map(f => `<i style="transform:${YUZ[f]} translateZ(var(--yb));--t:${ton(z, f)}%">${ZARYUZ(f)}</i>`).join('')}</span><s style="--g:${i * 0.09}s"></s></span>`;
  // Zarın yolu önceden hesaplanır: elden çıkar, üç kere seker, yuvarlana yuvarlana durur
  function zarYolu(i) {
    const K = 46,
      V = [0, 0.36, 0.62, 0.8, 0.91, 1],
      Z = [0, 92, 44, 17, 5],
      y0 = -150 - Math.random() * 50,
      x0 = -330 - i * 50,
      dn = (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 26),
      R1 = -(620 + Math.random() * 180),
      R2 = -(420 + Math.random() * 200),
      R3 = -(150 + Math.random() * 140),
      A = [],
      G = [];
    for (let k = 0; k <= K; k++) {
      const t = k / K,
        b = V.findIndex((v, n) => n && t <= v) - 1,
        u = (t - V[b]) / (V[b + 1] - V[b]),
        kal = Math.pow(1 - t, 2.1),
        z = b ? 4 * u * (1 - u) * Z[b] : 210 * (1 - u * u),
        x = x0 * kal,
        y = y0 * 0.35 * kal + dn * Math.sin(t * 3.1) * 0.5,
        d = Math.pow(1 - t, 1.7);
      A.push({
        offset: t,
        transform: `translate3d(${x.toFixed(1)}px,${(y - z * 0.82).toFixed(1)}px,${(z * 0.5).toFixed(1)}px) rotate(calc(var(--e) + ${(R3 * d).toFixed(1)}deg)) rotateX(${(R1 * d).toFixed(1)}deg) rotateY(${(R2 * d).toFixed(1)}deg) var(--dur)`,
      });
      const g = Math.max(0, 1 - z / 190);
      G.push({
        offset: t,
        transform: `translate(${(x + z * 0.16).toFixed(1)}px,${(y + z * 0.1).toFixed(1)}px) scale(${(0.55 + 0.45 * g).toFixed(2)})`,
        opacity: (0.2 + 0.8 * g).toFixed(2),
      });
    }
    return [A, G, V.slice(1, 5)];
  }
  function zarAt(yer, z, yazi) {
    const d = document.createElement('div'),
      harita = yer.id === 'tahta',
      B = yer.getBoundingClientRect(),
      kis = (x, a, b) => Math.max(a, Math.min(b, x));
    d.className = 'zarlar zsah' + (harita ? ' zhar' : '');
    // zar hep görünen yere düşer: yürüyüşte haritanın, seçimde ekranın ortasına
    {
      const dar = EN() < 620,
        x = harita && !dar ? kis(B.left + B.width / 2, 150, innerWidth - 150) : innerWidth / 2,
        y = harita && !dar ? kis(B.top + B.height * 0.52, 150, innerHeight - 130) : innerHeight * 0.47;
      d.style.setProperty('--zx', x + 'px');
      d.style.setProperty('--zy', y + 'px');
    }
    d.innerHTML = `<div>${z.map(kup).join('')}</div>${yazi ? `<p>${yazi}</p>` : ''}`;
    document.querySelectorAll('.zarlar').forEach(e => e.remove());
    document.body.append(d);
    if (!AZ)
      d.querySelectorAll('.zyer').forEach((y, i) => {
        const k = y.querySelector('.kup'),
          s = y.querySelector('s'),
          [A, G, V] = zarYolu(i),
          o = { duration: 1380, delay: i * 85, fill: 'both', easing: 'linear' };
        k.style.animation = s.style.animation = 'none';
        k.animate(A, o);
        s.animate(G, o);
        V.forEach((v, n) =>
          setTimeout(
            () => {
              if (!d.isConnected) return;
              const r = s.getBoundingClientRect();
              toz(r.left + r.width / 2, r.top + r.height / 2, [9, 6, 4, 2][n], [90, 64, 40, 24][n]);
              if (n && n < 3) {
                window.SES?.zarSesi
                  ? window.SES.zarSesi(window.TEMA || '', n)
                  : window.SES?.efekt(n === 1 ? 'tikir' : 'tikir2');
                if (window.TEL && !AZ && i === 0) navigator.vibrate?.(n === 1 ? 14 : 8);
              }
            },
            i * 85 + v * 1380,
          ),
        );
        setTimeout(
          () => {
            if (d.isConnected) {
              y.classList.add('durdu');
              const [x, q] = orta(k);
              kivilcim(x, q + 18, 7, 110);
            }
          },
          i * 85 + 1400,
        );
      });
    return d;
  }
  // kazanılan ve kaybedilenler, karttan ölçüye uçar
  function ucur(liste) {
    if (AZ) return;
    const k = document.querySelector('#olay .cip') || document.querySelector('#olay');
    if (!k) return;
    // Yerlerin hepsi baştan ölçülür: her sayıdan sonra ölçmek sayfayı her seferinde yeniden dizdirir
    const [x1, y1] = orta(k),
      yer = liste.map(([a]) => document.querySelector(`#olcu [data-o=${a}]`)).map(h => h && orta(h));
    liste.forEach(([a, f], i) => {
      if (!yer[i]) return;
      const [x2, y2] = yer[i],
        b = document.createElement('b');
      b.className = 'ucan' + (f < 0 ? ' eksi' : '');
      b.textContent = (f > 0 ? '+' : '−') + Math.abs(f);
      document.body.append(b);
      const bas = f > 0 ? [x1, y1] : [x2, y2],
        bit = f > 0 ? [x2, y2] : [x2, y2 + 70];
      b.animate(
        [
          { transform: `translate(${bas[0]}px,${bas[1]}px) scale(.5)`, opacity: 0 },
          {
            transform: `translate(${(bas[0] + bit[0]) / 2 + (f > 0 ? 40 : 0)}px,${(bas[1] + bit[1]) / 2 - (f > 0 ? 40 : 0)}px) scale(1.25)`,
            opacity: 1,
            offset: 0.45,
          },
          { transform: `translate(${bit[0]}px,${bit[1]}px) scale(.7)`, opacity: f > 0 ? 1 : 0 },
        ],
        { duration: 720, delay: 250 + i * 130, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'both' },
      ).onfinish = () => {
        b.remove();
        const y = document.querySelector(`#olcu [data-o=${a}]`);
        if (!y || document.hidden) return;
        y.animate(
          [
            { transform: 'none' },
            { transform: f > 0 ? 'scale(1.18)' : 'translateX(-5px)' },
            { transform: f > 0 ? 'none' : 'translateX(5px)' },
            { transform: 'none' },
          ],
          { duration: 330 },
        );
        if (f > 0) {
          const [q, w] = orta(y);
          kivilcim(q, w, 7, 100);
        }
        window.SES?.efekt(f > 0 ? 'dolu' : 'bos');
      };
    });
  }
  // yazı kelime kelime belirir
  const belirt = t =>
    AZ
      ? t
      : String(t)
          .split(' ')
          .map((w, i) => `<span class="kel" style="animation-delay:${70 + Math.min(i * 15, 900)}ms">${w}</span>`)
          .join(' ');
  function soz(y) {
    if (AZ) return;
    if (/Hav|Homm|Hırr/.test(y)) setTimeout(() => window.KUKLA?.is('hayvanca'), 0);
    const o = document.getElementById('orta');
    o.querySelector('.soz')?.remove();
    const s = document.createElement('div');
    s.className = 'soz';
    s.textContent = y;
    o.append(s);
    setTimeout(() => s.remove(), 1700);
  }
  window.CANLI = {
    toz,
    kivilcim,
    halka,
    orta,
    zarAt,
    ucur,
    belirt,
    soz,
    get az() {
      return AZ;
    },
  };
}

// KARTIN DEVAMI: bilgisayarda kart kâğıda sığmazsa altta haber verir, basınca iner (telefon sürümünün kendi haberi var)
{
  const o = document.getElementById('olay'),
    y = o?.closest('.yaprak');
  if (y && !window.TEL) {
    const b = document.createElement('button');
    b.id = 'devami';
    b.type = 'button';
    b.hidden = true;
    b.textContent = 'Devamı aşağıda';
    y.append(b);
    let son = 0;
    const bak = () => {
        son = 0;
        b.hidden = !(o.scrollHeight - o.clientHeight - o.scrollTop > 16 && getComputedStyle(o).overflowY !== 'visible');
      },
      iste = () => {
        if (!son) son = requestAnimationFrame(bak);
      };
    b.addEventListener('click', () =>
      o.scrollBy({ top: o.clientHeight * 0.8, behavior: window.AZ ? 'auto' : 'smooth' }),
    );
    o.addEventListener('scroll', iste, { passive: true });
    new MutationObserver(() => {
      iste();
      setTimeout(iste, 500);
    }).observe(o, { childList: true, subtree: true });
    new ResizeObserver(iste).observe(o);
  }
}
