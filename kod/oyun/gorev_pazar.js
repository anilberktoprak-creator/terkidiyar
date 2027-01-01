// GOREV PAZAR: görevler, defter, pazar tezgâhı
// GÖREVLER
const esyaCiz = n => `<svg class="es" viewBox="0 0 48 48" aria-hidden="true">${ESYALAR[n]?.[3] || ''}</svg>`;
const gvYer = (q, k) => (q[1].yer === undefined ? false : [].concat(q[1].yer).includes(k)),
  gvSay = q => (q === 'dus' ? S.gv.dus : say('ortak'));
const gvAdim = id => GOREV[id].adim[S.gv.al[id].a];
// Aynı anda en çok beş kapıda iş vardır; biri bitince yenisi açılır
const verenler = () => (acildi('gorev') ? verenHam() : []),
  verenHam = () => {
    const L = Object.values(GOREV).filter(
        g =>
          !g.ana &&
          g.bol === S.bol &&
          (g.id !== 'dus' || S.mk >= DUSMK) &&
          !S.gv.bit.includes(g.id) &&
          !S.gv.al[g.id] &&
          S.red?.[g.id] !== S.adim,
      ),
      t = (S.don || 0) * 5 + S.gv.bit.length;
    return L.map((g, i) => [(g.yer * 7 + t * 3 + [...S.ad].length) % 13, g])
      .sort((a, b) => a[0] - b[0])
      .slice(0, 5)
      .map(q => q[1]);
  };
const buGorev = () => Object.keys(S.gv.al).filter(i => GOREV[i]?.bol === S.bol),
  yanGorev = () => buGorev().filter(i => !GOREV[i].ana).length;
// Ana görevde üç kapı sırasız gezilir
function gorevVar(k) {
  for (const id of buGorev()) {
    const G = GOREV[id],
      z = S.gv.al[id],
      L = [];
    if (G.ana) {
      z.g ??= {};
      G.adim.slice(0, 3).forEach((q, i) => {
        if (!z.g[i] && gvYer(q, k)) {
          z.g[i] = 1;
          L.push(`${G.ad}: ${Object.keys(z.g).length}/3.`);
        }
      });
      z.a = Object.keys(z.g).length >= 3 ? 3 : 0;
    } else
      for (let q; (q = G.adim[z.a]) && z.a < G.adim.length - 1;) {
        if (q[1].say ? gvSay(q[1].say) >= q[1].hedef : gvYer(q, k) && !q[1].iste) {
          z.a++;
          L.push(`${G.ad}: ${G.adim[z.a][0]}.`);
        } else break;
      }
    if (L.length) S.not = ((S.not || '') + ' ' + L.join(' ')).trim();
  }
}
// Bu konakta görevle ilgili ne var
function gorevler(k) {
  const L = [];
  if (S.ruya) return L;
  for (const id of buGorev()) {
    const G = GOREV[id],
      z = S.gv.al[id],
      q = G.adim[z.a],
      son = z.a === G.adim.length - 1;
    if (q[1].say || !gvYer(q, k) || (G.ana && z.a < 3)) continue;
    const i = q[1].iste,
      yet = !i || Object.entries(i).every(([a, v]) => S.mz[a] >= v);
    if (son || i)
      L.push([
        son ? 'bitir' : 'ver',
        id,
        G.ad,
        i
          ? Object.entries(i)
              .map(([a, v]) => `${MAL[a][0]} ${S.mz[a]}/${v}`)
              .join(', ')
          : q[0],
        !yet,
      ]);
  }
  for (const g of verenler())
    if (g.yer === k)
      L.push([
        'al',
        g.id,
        g.ad,
        yanGorev() >= 3 ? 'Önce elindeki işlerden birini bitir' : 'Seni bekleyen biri var',
        yanGorev() >= 3,
      ]);
  {
    const a = DIYAR().ana;
    if (k === 0 && acildi('gorev') && !S.gv.al[a] && !S.gv.bit.includes(a))
      L.push(['al', a, GOREV[a].ad, 'Buranın ana işi. Yolu bu açar']);
  }
  return L;
}
function gorevAc(ne, id) {
  const q = gorevler(S.kon).find(q => q[0] === ne && q[1] === id);
  if (!q || q[4] || yuruyor) return;
  const st = S.gv.al[id] && gvAdim(id),
    i = st?.[1].iste;
  if (i) for (const a in i) S.mz[a] -= i[a];
  if (ne === 'ver') {
    S.gv.al[id].a++;
    S.not = `${GOREV[id].ad}: ${gvAdim(id)[0]}.`;
    kayit();
    ses('tuttu');
    gecis(() => ciz(1));
    return;
  }
  S.kart = id + (ne === 'al' ? '_b' : '_s');
  S.f = 'kart';
  S.not = '';
  kayit();
  gecis(() => {
    ciz(1);
    ses('kart');
  });
}
function gorevIsaret() {
  const G = {};
  if (S.f !== 'yeni' && !S.ruya) {
    for (const g of verenler()) G[g.yer] = 'al';
    if (acildi('gorev') && !S.gv.al[DIYAR().ana] && !S.gv.bit.includes(DIYAR().ana)) G[0] = 'al';
    for (const id of buGorev()) {
      const g = GOREV[id],
        z = S.gv.al[id];
      if (g.ana && z.a < 3)
        g.adim.slice(0, 3).forEach((q, i) => {
          if (!z.g?.[i]) G[q[1].yer] = 'anag';
        });
      else {
        const q = g.adim[z.a];
        if (!q[1].say) for (const k of [].concat(q[1].yer)) G[k] = g.ana ? 'anag' : 'git';
      }
    }
    const y = DIYAR().gecit;
    if (!G[y] && acikDiyar().length) G[y] = 'gec';
  }
  document.querySelectorAll('.kare').forEach((k, i) => {
    const v = G[i] || '';
    if ((k.dataset.gv || '') !== v) {
      k.dataset.gv = v;
      k.querySelector('.gvi')?.remove();
      if (v)
        k.insertAdjacentHTML('beforeend', `<em class="gvi ${v}">${v === 'al' ? '!' : v === 'gec' ? '»' : '◆'}</em>`);
    }
  });
  $('agsay').textContent = (S.f !== 'yeni' && S.hm) || '';
  $('agdugme').hidden = S.f === 'yeni' || !acildi('agac');
  $('gvdugme').hidden = S.f === 'yeni' || !acildi('gorev');
  $('topdugme').hidden = S.f === 'yeni';
  if (S.f === 'yeni') $('agac').hidden = true;
  const L = S.f === 'yeni' ? [] : buGorev(),
    o = $('gorevs');
  o.hidden = !L.length || !!S.ruya;
  o.innerHTML = `<b>Görevler</b>${L.map(id => {
    const g = GOREV[id],
      z = S.gv.al[id],
      q = g.adim[z.a];
    return `<span class="${g.ana ? 'ana_' : ''}"><i>${g.ad}</i>${
      g.ana && z.a < 3
        ? `${Object.keys(z.g || {}).length}/3: ${g.adim
            .slice(0, 3)
            .map((q, i) => (z.g?.[i] ? '' : adi(q[1].yer)))
            .filter(Boolean)
            .join(', ')}`
        : q[1].say
          ? `${q[0]} (${Math.min(gvSay(q[1].say), q[1].hedef)}/${q[1].hedef})`
          : q[0]
    }</span>`;
  }).join('')}`;
  $('gvsay').textContent = L.length || '';
}
// Heybe ve görev defteri
let dAcik = '';
const ozDefter = () => {
  const b = S.hikb || [],
    bol = n => KARTLAR.ozhik.filter(k => k.tip === S.tip && k.hik[1] === n),
    sat = (n, k) =>
      `<article><div><b>${k === 3 ? bol(n)[2].b : bol(n)[Math.max(0, k - 1)].b}</b><ol>${bol(n)
        .map(
          (q, i) =>
            `<li class="${i < k ? 'ok' : i === k ? 'su' : ''}">${i < k ? q.b : i === k ? 'Devamı yolda seni bulacak' : '…'}</li>`,
        )
        .join('')}</ol></div></article>`;
  return `<div class="dgor ozhikd"><h3>Kendi hikâyen</h3>${b.map(n => sat(n, 3)).join('')}${S.hik?.b ? sat(S.hik.n, S.hik.b) : ''}${!b.length && !S.hik?.b ? `<p>${TIP[S.tip][0]} olarak yürürken yalnız sana ait bir hikâye başlayacak. Yolda kendiliğinden gelir.</p>` : ''}</div>`;
};
let dOdak = null;
function defterAc(ne) {
  dAcik = ne || '';
  const o = $('defterim'),
    yeniAc = !!ne && o.hidden;
  if (yeniAc) dOdak = document.activeElement;
  o.hidden = !ne;
  if (!ne) {
    dOdak?.isConnected && dOdak.focus({ preventScroll: true });
    dOdak = null;
    return;
  }
  $('d-ic').innerHTML =
    ne === 'top'
      ? `<div class="dtop"><p>Bir toplulukla ${elE() === 2 ? 'iki' : 'üç'} kere yakınlaşırsan ondan el alırsın, verdiği güç hep seninle kalır. Yakınlık, onların duraklarındaki olaylardan ve görevlerden gelir.</p>${Object.entries(
          TOPLULUK,
        )
          .map(([i, t]) => {
            const n = S.top?.[i] || 0,
              nerede = Object.values(BOLGE)
                .filter(b => b.top.includes(i))
                .map(b => b.ad)
                .join(', ');
            return `<article class="${n >= elE() ? 'tamam' : ''}" style="--t:${t[3]}"><i>${'●'.repeat(Math.min(n, elE()))}${'○'.repeat(Math.max(0, elE() - n))}</i><b>${t[0]}</b><span>${t[2]}</span><small>${nerede}. ${n >= elE() ? 'El aldın' : 'El alınca'}: ${t[1]}</small></article>`;
          })
          .join('')}</div>`
      : ne === 'esya'
        ? HEYBE.ciz()
        : `<div class="dgor"><h3>Elindeki işler</h3>${
            Object.keys(S.gv.al)
              .map(id => {
                const g = GOREV[id],
                  z = S.gv.al[id];
                return `<article>${yuzYeni(g.yuz)}<div><b>${g.ad}</b>${g.bol !== S.bol ? ` <small>(${BOLGE[g.bol].ad})</small>` : ''}<ol>${g.adim.map((q, i) => `<li class="${g.ana && i < 3 ? (z.g?.[i] ? 'ok' : 'su') : i < z.a ? 'ok' : i === z.a ? 'su' : ''}">${q[0]}</li>`).join('')}</ol>${g.odul ? `<small>${odulYaz(id)}</small>` : ''}</div>${g.ana ? '' : `<button data-birak="${id}">Bırak</button>`}</article>`;
              })
              .join('') || '<p>Henüz bir işin yok. Haritada ünlem gördüğün durakta biri seni bekliyor.</p>'
          }</div><div class="dgor"><h3>Bekleyenler</h3>${
            verenler()
              .map(g => `<p>${adi(g.yer)}: <b>${g.ad}</b></p>`)
              .join('') || '<p>Şimdilik kimse.</p>'
          }<h3>Bitirdiklerin</h3>${S.gv.bit.map(i => `<p>${GOREV[i]?.ad}</p>`).join('') || '<p>Henüz yok.</p>'}</div>${ozDefter()}`;
  {
    const f = $('d-ic').querySelector('.dfig svg>g');
    if (f) KUKLA.dervis(f, S.tip, { kol: GIYIM.kol(S.tip, S.tk) || KILIK[S.tip].kolRenk || KILIK[S.tip].ten });
  }
  document.querySelectorAll('#defterim [data-sek]').forEach(b => {
    b.classList.toggle('simdi', b.dataset.sek === ne);
    if (b.dataset.sek === 'gorev') b.hidden = !acildi('gorev');
  });
  if (yeniAc)
    (o.querySelector('[data-sek].simdi:not([hidden])') || o.querySelector('[data-kapa]'))?.focus({
      preventScroll: true,
    });
}
const giyilir = () => S.f !== 'yeni' && S.f !== 'son' && S.f !== 'bedel' && !yuruyor;
function defterTik(ev) {
  if (ev.target.id === 'defterim') return defterAc('');
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.sek) defterAc(d.sek);
  else if (d.kapa) defterAc('');
  else if (d.cik || d.tak) HEYBE.bas(d);
  else if (!giyilir()) return;
  else if (d.birak) {
    delete S.gv.al[d.birak];
    (S.red ??= {})[d.birak] = S.adim;
    uygula({ k: 1 });
    ses('tik');
  }
  if (d.birak) {
    ciz();
    defterAc(dAcik);
  }
}
// PAZAR TEZGÂHI: her uğrayışta üç eşya
const tezBedel = n => {
  const b = { ...TEZGAH[n] };
  for (let i = el('ahi') + 2 * Y('sath4'); i > 0; i--)
    for (const a in b) {
      if (b[a] > 1) b[a]--;
      else if (Object.keys(b).length > 1) delete b[a];
    }
  if (MIRAS.cileVar(S, 'kitlik')) b.A = (b.A || 0) + 1;
  return b;
};
const tezgah = () => {
  const L = Object.keys(TEZGAH).filter(n => !S.e.includes(n) && MIRAS.acikEsya(n)),
    h = S.d * 5 + S.kon + (S.don || 0) * 3,
    karma = n => {
      let x = h * 31 + 17;
      for (let i = 0; i < n.length; i++) x = (x * 33 + n.charCodeAt(i)) % 997;
      return x - (MIRAS.SIR_ESYA?.[n] ? 180 : 0);
    };
  return L.map(n => [karma(n), n])
    .sort((a, b) => a[0] - b[0])
    .slice(0, Y('sath4') ? 4 : 3)
    .map(q => q[1]);
};
function tezgahAl(n) {
  if (!TEZGAH[n] || S.alis === devirK() + S.bol) return;
  const b = tezBedel(n);
  if (S.e.includes(n) || !Object.entries(b).every(([a, v]) => S.mz[a] >= v)) return;
  S.alis = devirK() + S.bol;
  for (const a in b) S.mz[a] -= b[a];
  const c = uygula({ e: n });
  S.not = c.map(x => x[0]).join(', ') + '. ' + ESYALAR[n][2];
  S.f = 'zar';
  kayit();
  ses('tuttu');
  gecis(() => ciz(1));
}
