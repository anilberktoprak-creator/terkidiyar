// SECIM: bedel, seçim, sonucun yazılması
// Zar hedefe 1 ya da 2 eksik kalırsa iş olur, ama bir bedeli vardır; ikisinden birini oyuncu seçer
function bedelBul(e) {
  const a = ['tf'];
  if (S.s < 9 && !(e.s < 0)) a.push('s');
  if (S.r > 1) a.push('r');
  if (S.h > 1) a.push('h');
  if (S.y > S.dost.length) a.push('k');
  if (S.dost.length) a.push('d');
  if (S.e.length) a.push('e');
  for (let i = a.length; i-- > 1;) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, 2).map(q => {
    if (q === 'd') {
      const d = [...S.dost].sort((x, y) => x.b - y.b)[0],
        ad = DOST_[d.id].kisa;
      return {
        y: ad + ' rehin kalsın',
        e: { dost: [d.id, 'feda'] },
        t: `Bedeli: ${ad} arkanda kaldı. Dönüp bakmadın, bakamadın.`,
        n: ad + ' ayrılır',
      };
    }
    if (q === 'e') {
      const v = rast(S.e);
      return { y: v + ' onlarda kalsın', e: { at: v }, t: `Bedeli: ${v} artık başkasının duvarında.`, n: v + ' gider' };
    }
    const b = BEDEL[q];
    return { y: b[0], e: b[1], t: b[2], n: etkiYaz(b[1]) };
  });
}
function sec(i, fin) {
  if (Y('zaman') && S.f === 'kart' && S.kart !== 'son' && S.zmn !== devirK()) {
    const { onc, ...e } = S;
    S.onc = JSON.stringify(e);
  }
  if (S.kart === 'son') {
    const s = sonKart()[i];
    if (!s[2]) return;
    S.f = 'son';
    S.son = s[1] === 'istanbul' ? fin?.[0] || 'terk' : s[1];
    if (fin) S.fin = fin[1];
    S.gun.unshift('Son: ' + SONLAR[S.son][0]);
    goster(s[0]);
    return;
  }
  const k = HEPSI[S.kart];
  if (S.f === 'bedel') {
    const b = S.sonuc.b[i],
      q = S.bekle;
    S.bekle = null;
    return sonuclan(k, k.c[q.i], q.e, q.t + ' ' + b.t, b.e, true);
  }
  const c = k.c[i];
  let e, t;
  S.sonuc = {};
  S.sonuc.m = meclis(k)
    .map(m => [m.id, m.en === i ? 1 : m.kotu === i || m.v[m.en] - m.v[i] >= 2.5 ? -1 : 0])
    .filter(m => m[1]);
  if (Array.isArray(c[1])) {
    const h = c[1][0],
      d = hedef(c),
      g = guc(h),
      payi = PAY();
    let a = zar(),
      b = zar();
    if (h === 'cezbe' && Y('sema5') && zd(a) + zd(b) + g < d - payi && !cift(a, b) && kez('vecd', 2)) {
      kezSay('vecd');
      S.sonuc.v = `Vecd geldi, ${a} ve ${b} silindi.`;
      a = zar();
      b = zar();
    }
    const top = zd(a) + zd(b) + g,
      akil = top < d - payi && !cift(a, b) && OZ('meczup', 't') && kez('akil', 1),
      ok = top >= d || cift(a, b) || akil,
      yarim = !ok && top >= d - payi,
      bilinen = c[6] && S.deli;
    S.zar = [a, b];
    e = ok || yarim ? c[2] : kotuE(c, bilinen ? c[6][0] : c[4]);
    t = ok || yarim ? c[3] : bilinen ? c[6][1] : c[5];
    if (c[6]) S.deli = (S.deli || 0) + 1;
    S.sonuc.ok = ok || yarim;
    S.sonuc.agir = !S.sonuc.ok && (d - top >= 4 || a + b <= 3 || Math.random() < 0.6);
    S.sonuc.y = yarim;
    S.sonuc.h = h;
    S.sonuc.z = `${S.sonuc.v ? S.sonuc.v + ' ' : ''}Zarlar ${a} ve ${b}, ${HUY[h]} ${g}. Toplam ${top}, gereken ${d}.${harfNot(a, b)}${akil ? ' Ama akıl bağın koptu, iş kendiliğinden oldu.' : top < d && ok ? ' Ama zarlar çift, ebced tuttu.' : ''}`;
    if (akil) kezSay('akil');
    if (yarim) {
      S.sonuc.b = bedelBul(e);
      S.bekle = { i, e, t };
      S.f = 'bedel';
      return goster(c[0], 1);
    }
  } else {
    e = c[1];
    t = c[2];
    if (c.oyn && oynS) {
      [e, t] = oynS;
      oynS = null;
    }
  }
  sonuclan(k, c, e, t, null, Array.isArray(c[1]));
}
let oynS = null; // açılan pencerenin sonucu: [etki, söz]
function oynat(c) {
  const an = S.adim + S.kart;
  yuruyor = 1;
  ++tur;
  FASIL.oyna(c.oyn, (e, t) => {
    yuruyor = 0;
    if (S.f !== 'kart' || S.adim + S.kart !== an) return;
    oynS = [e, t];
    sec(HEPSI[S.kart].c.indexOf(c));
  });
}
function geriSar() {
  if (!S.onc || S.f !== 'sonuc' || yuruyor) return;
  let onc;
  try {
    onc = JSON.parse(S.onc);
  } catch (e) {
    S.onc = '';
    kayit();
    ciz();
    return;
  }
  const k = devirK_(S.onc);
  S = { ...onc, zmn: k, onc: '' };
  S.not = 'Zaman kıvrıldı, sözün ağzına geri döndü. Bir daha seç.';
  eski = null;
  kayit();
  gecis(() => {
    ciz(1);
    ses('pir');
  });
}
const TON = (c, e) => {
  const h = Array.isArray(c[1]) ? c[1][0] : '';
  if (h && S.sonuc.ok === false) return 'galip';
  if (uslu(e) || e.bac) return 'boyun';
  if (e.k >= 2 && !(e.g > 1)) return 'deli';
  if (e.g > 0 || h === 'cesaret') return 'dusman';
  return 'dost';
};
const kusYol = () => S.dost.filter(d => d.b < 3).sort((a, b) => a.b - b.b)[0];
function sonuclan(k, c, e, t, bedel, zarli) {
  S.sonuc.ton = TON(c, e);
  const izli = zarli && (bedel ? 0.45 : S.sonuc.ok === false ? 1 : 0);
  if (e.rut) S.sonuc.m = S.dost.map(d => [d.id, YOL_GONUL[d.id]?.[e.rut] || 0]).filter(m => m[1]);
  if (k.cat) S.sonuc.m = HATIRA.taraf(k, k.c.indexOf(c), S.sonuc.ok).filter(m => dostum(m[0]) && !(c.ara && S.sonuc.y));
  // Aynı çanaktan içince bağı en zayıf yoldaş yumuşar
  if (KARTLAR.esrar.includes(k) && kusYol()) {
    const d = kusYol();
    S.sonuc.m = [...(S.sonuc.m || []).filter(m => m[0] !== d.id), [d.id, 1]];
  }
  if (k.kim)
    S.iz[k.kim] = {
      ton: TON(c, e),
      huy: Array.isArray(c[1]) ? c[1][0] : '',
      ne: c[0],
      n: (S.iz[k.kim]?.n || 0) + 1,
      ok: S.sonuc.ok,
    };
  if (k.gorev && k.id.endsWith('_b') && !e.gv) (S.red ??= {})[k.gorev] = S.adim;
  S.sonuc.t = t;
  const L = (S.sonuc.c = uygula(e));
  if (bedel) L.push(...uygula(bedel));
  if (e.gv?.[0] === 'al') gorevVar(S.kon);
  hikYurut(k, k.c.indexOf(c), L);
  window.MENAKIB?.kart(k, k.c.indexOf(c), S.sonuc.ok, e);
  FASIL.secildi(k, k.c.indexOf(c), S.sonuc.ok);
  if (k.id !== 'niyet') {
    const hOnc = S.hat?.length || 0;
    HATIRA.secildi(k, k.c.indexOf(c), e, S.sonuc.ok, L);
    if ((S.hat?.length || 0) > hOnc) S.sonuc.izBirakti = 1;
  }
  if (zarli && S.sonuc.ok && MIRAS.cileVar(S, 'tekdon')) {
    feyz(1, L);
  }
  if (KARTLAR.onceki.includes(k)) S.onk = null;
  S.gun.unshift(k.b + ': ' + c[0]);
  S.not = '';
  if (izli) izBirak(k, L, izli);
  if (S.sonuc.agir) yaraAl(k, c[1][0], L);
  if (k.pir || uyanisMi(k.id)) S.sifa = S.adim;
  for (const m of S.sonuc.m || []) {
    const d = dostum(m[0]);
    if (d) d.b = Math.max(0, Math.min(6, d.b + m[1]));
  }
  if (zarli && S.sonuc.ok === false && tak('Ters ayna'))
    L.push(...uygula({ fz: 2, k: 1 }).map(x => ['Ters ayna: ' + x[0], x[1]]));
  if (zarli && S.sonuc.ok && S.sonuc.h === 'dil' && kok2('hurufi') && S.tef > 0 && kez('nokta', 2)) {
    kezSay('nokta');
    L.push(...uygula({ tf: -1 }).map(x => ['Nokta sırrı: ' + x[0], 0]));
  }
  if (S.sonuc.m?.some(m => m[1] > 0) && tak('Tuz çanağı') && kez('tuzcan', 2)) {
    kezSay('tuzcan');
    L.push(...uygula({ r: 1 }).map(x => ['Tuz çanağı: ' + x[0], 0]));
  }
  if (
    S.kon &&
    !('G' in e) &&
    !k.dost &&
    !k.dus &&
    (e.o > 0 || e.t > 1) &&
    S.sonuc.ok !== false &&
    ['koy', 'pazar', 'yol', 'dag', 'su', 'kasaba'].includes(KARELER[S.kon][1])
  )
    L.push(...uygula({ G: 1 }));
  if (!e.bast && !ozelK(k)) {
    const u = kabzNe(c),
      o = S.dar;
    S.dar = Math.max(0, Math.min(5, S.dar + u));
    if (S.dar !== o) L.push([u > 0 ? 'Huyuna ters geldi, Kabz +' + (S.dar - o) : 'İçin açıldı, Kabz −1', u > 0]);
  }
  {
    const e2 = {};
    if (KARTLAR.esrar.includes(k) && Y('sema4')) e2.h = 1;
    if (k.dus && tak('Harâbî’nin kâğıdı') && !uyanisMi(k.id)) e2.h = 1;
    if (e2.h) L.push(...uygula(e2));
    const bt = e.gv?.[0] === 'bit' ? (GOREV[e.gv[1]].ana ? 14 : 6) : 0;
    if (!(k.gorev && k.id.endsWith('_b') && !e.gv)) {
      if (kok('hurufi') && zarli && S.zar?.[0] === S.zar?.[1]) L.push(...uygula({ n: 1 }));
      if (kok('sair') && zarli && S.sonuc.ok && S.sonuc.h === 'dil') L.push(...uygula({ A: 1 }));
      if (zarli && OZ('hurufi', 2) && S.zar?.[0] + S.zar?.[1] === 7)
        L.push(...uygula({ n: 1 }).map(x => ['Otuz iki harf: ' + x[0], 0]));
      if (zarli && S.sonuc.ok && S.sonuc.h === 'cesaret' && OZ('gazi', 'b'))
        L.push(...uygula({ h: 1 }).map(x => ['Gömülen kılıç: ' + x[0], 0]));
      if (zarli && S.sonuc.ok && S.sonuc.h === 'dil' && OZ('sair', 'b') && S.s > supTaban() && kez('mahlas', 3)) {
        kezSay('mahlas');
        L.push(...uygula({ s: -1 }).map(x => ['Mahlassız: ' + x[0], 0]));
      }
      feyz(
        2 +
          (k.hik ? 2 : 0) +
          (e.k > 0 && OZ('meczup', 3) ? 2 : 0) +
          (kok('sair') && zarli && S.sonuc.ok && S.sonuc.h === 'dil' ? 2 : 0) +
          (zarli && S.sonuc.ok ? 1 : 0) +
          (k.pir ? 3 : 0) +
          (k.esik ? 4 : 0) +
          (k.mev ? 1 : 0) +
          (k.id.endsWith('_var') ? 5 : 0) +
          bt,
        L,
      );
    }
  }
  if (devirMi(S.kart)) {
    S.d++;
    S.yd = 0;
    S.zar = [];
    if (S.k >= 6) L.push(...uygula({ h: 1 }).map(x => ['Kınanmadan ' + x[0], 0]));
    L.push(
      ...uygula({
        r: (MIRAS.cileVar(S, 'kitlik') ? 1 : 2) + (tak('Şaban’ın kesesi') ? 2 : 0) + (S.nasip === 'azik' ? 2 : 0),
      }).map(x => ['Zaviye sofrası, ' + x[0], 0]),
      ...uygula({ n: 1, C: 1 }),
      ...devirRutbe(),
    );
    if (MIRAS.cileVar(S, 'gurbet')) L.push(...uygula({ s: 1 }).map(x => ['Gurbet çilesi: ' + x[0], 1]));
    if (MIRAS.cileVar(S, 'teftis')) L.push(...uygula({ n: 1 }).map(x => ['Sıkı teftiş: ' + x[0], 0]));
    const yeniT = acKapi('mulk'),
      m = mezat((kural('dersim') ? 1 : 2) + (yeniT ? GECIKEN : 0));
    if (yeniT) L.push(...uygula({ r: 1 }).map(x => ['Kış bitti, kiler açıldı, ' + x[0], 0]));
    if (S.d === 3) acKapi('yol');
    if (m.length) L.push(['Mezatta satıldı: ' + m.join(', '), 1]);
  }
  dizeKal(k, e);
  S.sonuc.m = (S.sonuc.m || []).filter(m => dostum(m[0]));
  saatler(L);
  // Oyunda parayla iş görülmez: akçe yalnız sözü geçince ya da bir yer mezatta satılınca şıngırdar
  if (
    /(^|[^a-zçğıöşü])(akçe(?! yok)|haraç|kese(yi|si|sin|nin|ne))/i.test(c[0] + ' ' + t) ||
    L.some(x => /^Mezatta satıldı/.test(x[0]))
  )
    S.sonuc.pa = 1;
  S.f = 'sonuc';
  goster(c[0], zarli && !bedel);
}
