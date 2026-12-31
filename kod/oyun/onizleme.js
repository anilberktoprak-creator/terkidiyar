// ONIZLEME: seçimin üstüne gelince ne olacağının gösterilmesi
// ÖNİZLEME: seçimin üstüne gelince ne olacağı, asıl durum hiç değişmeden bir kopyada denenir
const PV = ['h', 'k', 's', 'r', 'y', 'tef', 'isy', 'dar', 'nf', 'g', 't', 'o'];
function dene(f) {
  const g = S;
  S = JSON.parse(JSON.stringify(g));
  prova = 1;
  try {
    f();
    return PV.map(a => S[a] - g[a]);
  } finally {
    S = g;
    prova = 0;
  }
}
function secimDene(k, c, e, bedel) {
  return dene(() => {
    uygula(e);
    if (bedel) uygula(bedel);
    if (!e.bast && !ozelK(k)) S.dar = Math.max(0, Math.min(5, S.dar + kabzNe(c)));
    if (devirMi(S.kart)) {
      S.d++;
      if (S.k >= 6) uygula({ h: 1 });
      uygula({ r: 2 + (tak('Şaban’ın kesesi') ? 2 : 0) + (S.nasip === 'azik' ? 2 : 0) });
      uygula({ n: 1 });
      devirRutbe();
    }
  });
}
// Dönen: olası sonuçların listesi. Tek sonuç varsa kesindir
function olasilik(b) {
  const d = b.dataset;
  if (b.disabled || yuruyor) return [];
  if (S.f === 'kart' && d.i && S.kart !== 'son') {
    const k = HEPSI[S.kart],
      c = k.c[+d.i];
    if (c.ara) return [dene(() => uygula({ r: -1, h: 1 })), dene(() => uygula({ r: -1 }))];
    if (!Array.isArray(c[1])) return [secimDene(k, c, c[1])];
    return [secimDene(k, c, c[2]), secimDene(k, c, kotuE(c, c[6] && S.deli ? c[6][0] : c[4]))];
  }
  if (S.f === 'bedel' && d.i) {
    const k = HEPSI[S.kart];
    return [secimDene(k, k.c[S.bekle.i], S.bekle.e, S.sonuc.b[+d.i].e)];
  }
  if (S.f === 'yol' && d.y) {
    const h = +d.h,
      gz = sisli(h),
      v = !gz && S.mulk[h] === 'ortak' && (rut('o', 2) || S.yedi[h] !== S.d) ? ortakV() : 0;
    return [
      dene(() => {
        S.r = Math.max(0, Math.min(10, S.r - yolRizik() - (gz ? 0 : sitma(h) + kurak(h) - gocer(h)) + v));
        S.h -= solar();
        S.tef = Math.min(TEFM(), S.tef + tefAdim());
        if (v && Y('sofraA') && S.tef > 0) S.tef--;
        if (S.nef) {
          S.nf--;
          if (OZ('nefirci', 'b')) S.h = Math.min(10, S.h + 1);
        }
        if (S.tay) S.nf = Math.max(0, S.nf - 2);
        if (!gz && yayla(h) && S.yayl[h] !== S.yil) {
          S.h = Math.min(10, S.h + 1);
          S.r = Math.min(10, S.r + 1);
        }
        if (havaT() === 'firtina' && S.s > supTaban()) S.s--;
        if (!gz && asi(h) && S.s > supTaban()) S.s--;
        if (!gz && h < 24) {
          const q = S.kon;
          S.kon = h;
          ozVaris();
          S.kon = q;
        }
        if (!gz && S.emin?.k === h) uygula({ s: 1 });
        const yp = YAPI[S.yapi[h]];
        if (yp && !gz) {
          const q = S.kon;
          S.kon = h;
          uygula(rut('t', 2) ? { ...yp.ugra, r: (yp.ugra.r || 0) + 1 } : yp.ugra);
          if (Y('sofraB') && S.s > supTaban()) uygula({ s: -1 });
          S.kon = q;
        }
      }),
    ];
  }
  if (d.sm)
    return d.sm === 'dur'
      ? [dene(() => uygula({ h: S.sem.h }))]
      : [dene(() => uygula({ h: S.sem.h + 1 })), dene(() => uygula(semDusus()))];
  if (d.byr) {
    const q = HESAPGUNU.BAYRAK.yol[d.byr],
      r = q.pay ? { r: -q.pay } : {};
    return [dene(() => uygula({ ...q.e, ...r })), dene(() => uygula({ ...q.kotu, ...r }))];
  }
  if (d.siz) return d.siz === 'adak' ? [] : [dene(() => {}), dene(() => uygula({ s: 2 }))];
  if (d.k) return [dene(() => uygula(YAPI[d.k].kur))];
  if (d.e === 'esrar')
    return ['pazar', 'kasaba'].includes(KARELER[S.kon][1]) && !Y('sema4') ? [dene(() => uygula({ s: 1 }))] : [];
  if (
    d.e === 'insa' ||
    d.e === 'tezgah' ||
    d.e === 'uyu' ||
    d.e === 'deyis' ||
    d.e === 'siz' ||
    d.e === 'bayrak' ||
    d.gb ||
    d.har
  )
    return [];
  if (d.e === 'dilen')
    return (rut('g', 1) ? [1] : [1, 2]).map(n =>
      dene(() => uygula({ r: n + dilenEk() + ayiEk(), h: S.h > 6 ? -1 : 0 })),
    );
  if (d.e) {
    const q = isler().find(q => q[0] === d.e);
    return q?.[2] ? [dene(() => uygula(q[2]))] : [];
  }
  return [];
}
function pvSil() {
  pvB = null;
  $('olcu').classList.remove('onde');
  document.querySelectorAll('.pv').forEach(q => q.remove());
  document.querySelectorAll('.pvli').forEach(q => q.classList.remove('pvli'));
}
function onizle(ev) {
  if (ev.pointerType === 'touch') return;
  const b = ev.target.closest?.('#olay button:not([data-s])') || null;
  if (b === pvB) return;
  pvSil();
  if (!b) return;
  pvB = b;
  const L = olasilik(b);
  let var_ = 0;
  PV.forEach((a, j) => {
    const v = L.map(q => q[j]);
    if (!v.some(Boolean)) return;
    const en = Math.min(...v),
      cok = Math.max(...v),
      kesin = en === cok,
      yon = en >= 0 ? 1 : cok <= 0 ? -1 : 0,
      iyi =
        a === 'k' || a === 'isy' || !yon ? '' : (a === 's' || a === 'tef' || a === 'dar') === yon > 0 ? 'kotu' : 'iyi',
      t = kesin ? isaret(en) : yon > 0 ? '▲' : yon < 0 ? '▼' : '▲▼',
      yer = j < 9 ? $('olcu').querySelector(`[data-o=${a}]`) : $('kunye').querySelectorAll('.y')[j - 9];
    if (!yer) return;
    var_ = 1;
    yer.classList.add('pvli');
    yer.insertAdjacentHTML('beforeend', `<em class="pv ${iyi}${kesin ? '' : ' belki'}">${t}</em>`);
    const c = yer.querySelector('.c');
    if (c && kesin)
      c.insertAdjacentHTML(
        'beforeend',
        `<s class="pv ${iyi}" style="left:${Math.min(S[a], S[a] + en) * 10}%;width:${Math.abs(en) * 10}%"></s>`,
      );
  });
  if (var_) $('olcu').classList.add('onde');
}
$('olay').addEventListener('pointerover', onizle);
$('olay').addEventListener('pointerleave', pvSil);
$('olay').addEventListener('focusin', onizle);
$('olay').addEventListener('focusout', pvSil);
$('olay').addEventListener('click', pvSil, true);
