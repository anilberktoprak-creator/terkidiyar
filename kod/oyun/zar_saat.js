// ZAR SAAT: zarın görünüşü, Hesap Günü yolu, dolan saatler, zar atma, gidilecek kareler
// Söylenti haritada duman gibi gider
function duman([x, y], [a, b]) {
  const t = $('tahta');
  t.querySelector('.sduman')?.remove();
  const mx = (x + a) / 2 + (b - y) * 0.22,
    my = (y + b) / 2 - Math.abs(a - x) * 0.18 - 40;
  t.insertAdjacentHTML(
    'beforeend',
    `<svg class="sduman" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M${x} ${y}Q${mx} ${my} ${a} ${b}"/><path pathLength="100" d="M${x} ${y}Q${mx + 26} ${my - 30} ${a} ${b}"/></svg>`,
  );
  setTimeout(() => t.querySelector('.sduman')?.remove(), 3400);
}
// Zarı masada göster, sonra devam et
function zarGoster(ad, f) {
  if (!ad || CANLI.az) return f();
  ses('zar');
  const zk = CANLI.zarAt($('olay'), S.zar, ad);
  yuruyor = 1;
  ++tur;
  beklet(2100, () => {
    zk?.remove?.();
    yuruyor = 0;
    f();
  });
}
function taslar(yeni) {
  const t = $('tahta');
  for (const [a, v] of [
    ['emin', S.emin],
    ['izci', S.izci],
  ]) {
    let e = t.querySelector('.ytas.' + a);
    if (yeni || S.ruya || !v) {
      e?.remove();
      continue;
    }
    const y = !e;
    if (y) {
      t.insertAdjacentHTML('beforeend', `<span class="ytas ${a}">${TASCIZ[a]}</span>`);
      e = t.querySelector('.ytas.' + a);
    }
    const [x, z] = NOKTALAR[v.k];
    if (!y && !AZ && e.dataset.k !== '' + v.k) HAREKET.kos(e, x / 16 - parseFloat(e.style.left));
    e.dataset.k = v.k;
    e.classList.toggle('sisli', sisli(v.k));
    e.style.left = x / 16 + '%';
    e.style.top = z / 10 + '%';
    e.ariaLabel =
      a === 'emin' ? `Tahrir emini. Gittiği yer: ${v.h.map(adi).join(', ')}` : `Hafiye. ${v.n} yürüyüş sonra yetişir`;
  }
  document
    .querySelectorAll('.kare')
    .forEach((k, i) => k.classList.toggle('emhedef', !yeni && !S.ruya && !!S.emin?.h.includes(i)));
}
// Sayaçlar dolunca kartları sıraya girer
// HESAP GÜNÜ: yolculukta bir kez, en çok yürünen yolun kartı. Berabere ya da yol daha gençse olağan isyan gelir
const hesapYol = () => {
  if (S.hgun || asil || !acildi('yol')) return '';
  const [a, b] = ['g', 't', 'o'].sort((x, y) => S[y] - S[x]);
  return S[a] >= 6 && S[a] > S[b] ? 'isyan_y' + a : '';
};
function saatler(c) {
  sofraBak();
  bacsizBak();
  if (!prova && S.s >= 7) HATIRA.boz('sir', c);
  if (!prova && S.mz.A + S.mz.K + S.mz.T + S.mz.D >= 16 && !S.gk.w_mal) siraya('w_mal');
  if (!prova && SARAY.vakti(S, un())) siraya('sr_mektup');
  if (S.dar >= 5) {
    S.dar = 0;
    siraya('bast_' + S.tip);
  }
  if (S.isy >= ISYM()) {
    S.isy = 0;
    S.ilk ??= 'isyan';
    S.isyn = (S.isyn || 0) + 1;
    siraya(hesapYol() || diyarKarti('isyan', 'isyan2', 'isyan3'));
    if (OZ('nefirci', 't')) {
      const L = uygula({ s: -3, h: 1, ort: 1 }).map(x => ['Sur: ' + x[0], x[1]]);
      if (c) c.push(...L);
      else S.not = ((S.not || '') + ' Sur üflendi. ' + sonucYaz(L.map(x => [x[0].slice(5)]))).trim();
    }
  }
  if (S.tef >= TEFM() && tak('Sahte berat')) {
    S.tef = 0;
    S.e = S.e.filter(q => q !== 'Sahte berat');
    S.tk = S.tk.filter(q => q !== 'Sahte berat');
    takDuz();
    c?.push(['Sahte berat emini geri çevirdi, sonra yandı', 0]);
    if (!c)
      S.not = (
        (S.not || '') + ' Emin kapıya geldi, sahte beratı öpüp başına koydu ve döndü. Berat bir işe yaradı, bitti.'
      ).trim();
  }
  if (S.tef >= TEFM() && sofrada()) {
    S.tef = 0;
    S.emin = null;
    const t = 'Emin geldi, defteri açtı, yazacak ad bulamadı. Eli boş döndü';
    if (c) c.push([t, 0]);
    else S.not = ((S.not || '') + ' ' + t + '.').trim();
  }
  if (S.tef >= TEFM()) {
    const eh = S.emin?.h || [];
    S.emin = null;
    S.tef = 0;
    S.ilk ??= 'teftis';
    S.tefn++;
    const o = SATILIR.filter(i => S.mulk[i] === 'ortak' && !S.yapi[i] && !rut('t', 4));
    if (o.length) {
      for (let n = rut('o', 3) ? 2 : 1; n-- && o.length;) {
        const hi = o.findIndex(q => eh.includes(q)),
          i = o.splice(hi >= 0 ? hi : Math.floor(Math.random() * o.length), 1)[0];
        S.mulk[i] = 'bey';
        const m = adi(i) + ' ortaklıktan alındı, beye verildi';
        if (c) c.push([m, 1]);
        else S.not = ((S.not || '') + ' ' + m + '.').trim();
      }
    } else {
      const eb = eh.find(i => !S.mulk[i] && !S.yapi[i]),
        m = eb !== undefined ? ((S.mulk[eb] = 'bey'), [adi(eb)]) : mezat(1);
      if (m.length) {
        const y = m[0] + ' mezatta satıldı';
        if (c) c.push([y, 1]);
        else S.not = ((S.not || '') + ' ' + y + '.').trim();
      }
    }
    siraya(diyarKarti('teftis', 'teftis2', 'teftis3'));
  }
  if (acildi('yol'))
    for (const y of ['g', 't', 'o'])
      if (S.rut[y] < 4 && S[y] >= RUTBE[y].esik[S.rut[y]] && !retli(y)) siraya('esik_' + y + (S.rut[y] + 1));
  if (acildi('yol')) for (const k of KARTLAR.kavsak) if (!S.gk[k.id] && k.cift.every(y => rut(y, 2))) siraya(k.id);
  for (const d of S.dost) {
    if (d.b <= 0) siraya('git_' + d.id);
    else if (d.b >= 6 && !S.dilek.includes(d.id)) {
      S.dilek.push(d.id);
      siraya('dilek_' + d.id);
    }
  }
  eminYuru(c);
}
function at() {
  if (yuruyor) return;
  if (S.sk) S.zar = [zar()];
  else {
    S.zar = [zar(), zar(), ...(Y('sefer5') ? [zar()] : []), ...(S.dyol ? [zar()] : [])];
    S.dyol = 0;
  }
  S.not = '';
  S.nef = 0;
  S.f = 'yol';
  kayit();
  if (AZ) return ciz(1);
  yuruyor = 1;
  ++tur;
  $('zar').innerHTML = '';
  const zk = CANLI.zarAt($('tahta'), S.zar);
  ses('zar');
  $('olay')
    .querySelectorAll('button')
    .forEach(b => (b.disabled = true));
  if (EN() < 620) $('tahta').scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(() => zk.remove(), 1950);
  beklet(1950, () => {
    zk.remove();
    ciz(1);
  });
}
// Gidilebilecek yerler: iki zardan biri, ileri ya da geri. Nefes harcanırsa altısı birden
function yollar() {
  if (S.tay)
    return Array.from({ length: 23 }, (_, i) => i + 1)
      .filter(i => i !== S.kon && !karda(i))
      .map(i => [i - S.kon, i]);
  const z = S.nef
      ? [1, 2, 3, 4, 5, 6]
      : [...new Set(S.zar.map(n => Math.min(kural('dersim') ? 4 : 6, havaT() === 'firtina' ? 3 : 6, n)))].sort(
          (a, b) => a - b,
        ),
    r = z.map(n => [n, Math.min(24, S.kon + n)]);
  if (!S.nef) for (const n of z) if (S.kon - n > 0) r.push([-n, S.kon - n]);
  const g = new Set();
  return r
    .map(([n, h]) => {
      const y = n < 0 ? -1 : 1;
      while (h > 0 && h < 24 && karda(h)) h += y;
      return [h - S.kon, h];
    })
    .filter(q => (q[1] > 0 || q[0] > 0) && q[0] && !g.has(q[1]) && g.add(q[1]));
}
