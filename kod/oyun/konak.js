// KONAK: durakta yapılan işler, yapı kurma
// Konakta yapılabilecekler: [anahtar, ad, açıklama, etki, kapalı mı]
const sifaVar = () =>
  S.sifa === S.adim || OZ('baci', 'b') || !!S.yapi[S.kon] || !S.kon || ['ziyaret', 'tekke'].includes(KARELER[S.kon][1]);
const HAYRAT = 6,
  ayiEk = () =>
    kok2('ayici') ? 0 : S.p === 'ayı' && ['pazar', 'kasaba', 'koy'].includes(KARELER[S.kon][1]) ? 1 + Y('sema3') : 0,
  dilenEk = () =>
    OZ('baci', 1) +
    (dostum('saban') ? 1 : 0) +
    (tak('İşlemeli keşkül') ? 1 : 0) +
    (yarali('ayak') ? 1 : 0) +
    (el('roman') ? 1 : 0) +
    perde('sofra') +
    (S.d === 3 ? 1 : 0) +
    (S.nasip === 'kesk' && KARELER[S.kon][1] === 'koy' ? 1 : 0) +
    (MIRAS.yamaVar(S, 'tuz') ? 1 : 0) -
    (tak('Tuz çanağı') ? 1 : 0);
function isler() {
  const t = toplaNe(),
    m = Y('sofra2') ? 0 : Math.max(0, 2 - tak('Köyün mayası') - rut('o', 1)),
    bos = SATILIR.includes(S.kon) && !S.mulk[S.kon],
    gizliNefir = kok2('nefirci') && (havaT() === 'sis' || vakit() === 'gece'),
    semRizik = (Y('sema1') ? 0 : 1) + (tak('Kırık kopuz') ? 1 : 0),
    L = [
      [
        'nefir',
        'Nefir üfle',
        {
          ...(perde('tas') ? {} : { k: 1 }),
          ...(kok('nefirci') ? { n: 1 } : {}),
          ...(el('abdal') || (S.tip === 'nefirci' && !(kok2('nefirci') && !gizliNefir))
            ? {}
            : { s: kural('ankara') ? 2 : 1 }),
          is: (S.d === 2 ? 2 : 1) + perde('tas'),
          ...(S.tip === 'nefirci' || tak('Boynuzlu külah')
            ? { h: (S.tip === 'nefirci') + tak('Boynuzlu külah') + OZ('nefirci', 1) + (gizliNefir ? 1 : 0) }
            : {}),
          ...(S.tip === 'nefirci' && S.kon ? { G: 1 + OZ('nefirci', 2) } : {}),
          ...(OZ('nefirci', 2) || gizliNefir ? { tf: -(OZ('nefirci', 2) + gizliNefir) } : {}),
        },
      ],
      [
        'sema',
        'Semah dön',
        { h: kural('seyitgazi') ? 2 : 1, ...(semRizik ? { r: -semRizik } : {}) },
        semRizik > 0 && S.r <= semRizik,
      ],
      ['dilen', 'Dilen', null],
    ];
  if (S.kon) {
    L.push([
      'karis',
      'Halka karış',
      yarali('kov')
        ? { k: 1, ...(kok('baci') ? { r: 1 } : {}) }
        : {
            ...(kok('baci') ? { r: 1 } : {}),
            G: (kural('ankara') ? 2 : 1) + (S.d === 1 ? 1 : 0) + (yarali('damga') ? 1 : 0),
            ...(yarali('damga') ? { s: -1 } : {}),
          },
    ]);
    if (OZ('meczup', 4)) {
      const q = L.at(-1)[2];
      q.G = (q.G || 0) + 2;
      q.k = (q.k || 0) + 1;
    }
    if (OZ(S.tip, 'a')) {
      const [ad, e] = OZIS[S.tip];
      L.push(['oz', ad, e, !!e.r && e.r < 0 && S.r < 2]);
    }
    if (t) L.push(['topla', t[0], t[1]]);
    if (rut('g', 3) && S.mulk[S.kon] === 'bey') L.push(['baskin', 'Baskın yap', { bos: 1, D: 1, A: 1, s: 2, is: 1 }]);
    if (bos)
      L.push([
        'ortak',
        'Ortaklaştır',
        {
          ...(m ? { r: -m } : {}),
          o: 1,
          m: 1,
          ...(Y('sofra2') ? { G: 1 } : {}),
          ...(OZ('baci', 2) && S.y < 6 ? { y: 1 } : {}),
        },
        S.r <= m,
      ]);
    if (acildi('agac') && ['A', 'K', 'T', 'D'].every(a => S.mz[a] >= 2))
      L.push(['hayrat', 'Hayrat bırak', { A: -2, K: -2, T: -2, D: -2, G: 1, fz: HAYRAT }]);
    if (!S.yapi[S.kon] && S.mulk[S.kon] !== 'bey' && KARELER[S.kon][2] !== 'kadi')
      L.push(['insa', 'Bir şey kur', null]);
  }
  if (KARELER[S.kon][1] === 'pazar' && tezgah().length)
    L.push(['tezgah', 'Tezgâha bak', null, S.alis === devirK() + S.bol]);
  if (
    !asil &&
    acildi('esya') &&
    (S.kon === 0 || KARELER[S.kon][1] === 'ziyaret' || ['ocak', 'zaviye'].includes(S.yapi[S.kon])) &&
    S.tk.some(n => !S.yama?.[n])
  )
    L.push(['isle', 'Eşya işle', null]);
  if (uykuVar()) L.push(['uyu', 'Uykuya yat', null]);
  for (const y of S.yara || [])
    if (sifaVar())
      L.push([
        'sar_' + y,
        'Yaranı sar',
        S.sifa === S.adim || OZ('baci', 'b') ? {} : { r: -1 },
        S.sifa !== S.adim && !OZ('baci', 'b') && S.r < 2,
      ]);
  if (S.diz?.length && (!asil || egIzin.includes('deyis'))) L.push(['deyis', 'Deyiş söyle', null, S.diz.length < 3]);
  if (sizKim()) L.push(['siz', IZLER.IZ[sizKim()].ad, null]);
  if (bayrakVar()) L.push(['bayrak', HESAPGUNU.BAYRAK.ad, null]);
  if (S.kon && !asil) {
    const h = havaT();
    if (h === 'sis' && !S.sk && kez('siskar', 1) && beyYakin()) L.push(['siskar', 'Sise karış', {}]);
    if (
      (h === 'firtina' || h === 'yagmur') &&
      kez('dam', 1) &&
      ['koy', 'kasaba', 'pazar', 'tekke'].includes(KARELER[S.kon][1])
    )
      L.push([
        'dam',
        h === 'firtina' && S.d === 1 ? 'Ocak yak' : 'Dam onar',
        { K: -1, r: 2, G: 1, ...(damEl() ? { tp: damEl() } : {}) },
        S.mz.K < 1,
      ]);
  }
  if (S.mz.C > 0) L.push(['esrar', 'Cür’adanı dolaştır', null]);
  const ISKAPI = {
    nefir: 'is',
    topla: 'mal',
    insa: 'mal',
    tezgah: 'mal',
    esrar: 'C',
    ortak: 'mulk',
    baskin: 'mulk',
    bayrak: 'mulk',
    hayrat: 'mal',
    dam: 'mal',
    siskar: 'mulk',
    isle: 'esya',
  };
  return L.filter(q => !ISKAPI[q[0]] || acildi(ISKAPI[q[0]])).map(q => [
    ...q.slice(0, 3),
    !!q[3] || (q[0] !== 'tezgah' && (S.yapt.includes(q[0]) || S.yapt.length >= HAK())),
  ]);
}
const kacTane = id => Object.values(S.yapi).filter(y => y === id).length,
  dolu = id => kacTane(id) >= YAPI[id].en + Y('sofraB');
const bedeli = y => {
    const b = { ...y.bedel };
    if (tak('Usta çekici')) for (const a of ['K', 'T']) if (b[a]) b[a]--;
    if (el('ahi')) for (const a in b) if (b[a]) b[a]--;
    if (Y('sofraB')) for (const a in b) if (b[a]) b[a]--;
    for (const a in b) if (!b[a]) delete b[a];
    return b;
  },
  karsila = y => Object.entries(bedeli(y)).every(([a, v]) => S.mz[a] >= v);
function isleUygula(esya, yid) {
  const y = MIRAS.YAMALAR[yid];
  if (!y || !S.tk.includes(esya) || S.yama?.[esya]) return;
  if (MIRAS.yamaVar(S, yid) || (yid === 'golge' && esya === 'Çoban kepeneği')) return;
  if (!Object.entries(y.bedel).every(([a, v]) => S.mz[a] >= v)) return;
  for (const [a, v] of Object.entries(y.bedel)) S.mz[a] -= v;
  S.yama = { ...(S.yama || {}), [esya]: yid };
  const c = y.hemen ? uygula(y.hemen) : [];
  S.yapt.push('isle');
  S.not =
    `${esya} üstüne ${y.ad.toLocaleLowerCase('tr')} vuruldu: ${y.arti} (${y.yuk}). ${c.length ? sonucYaz(c) : ''}`.trim();
  S.gun.unshift(`${esya}: ${y.ad}`);
  S.f = 'zar';
  ses('cerag');
  setTimeout(() => ses('tuttu'), 140);
  isSonu();
}
function insa(id) {
  const y = YAPI[id];
  if (!karsila(y) || dolu(id) || S.yapi[S.kon]) return;
  {
    const b = bedeli(y);
    for (const a in b) S.mz[a] -= b[a];
  }
  S.yapi[S.kon] = id;
  const c = uygula(y.kur);
  S.yapt.push('insa');
  S.not = `${adi(S.kon)} konağında ${y.ad.toLocaleLowerCase('tr')} kuruldu. ${y.t} ${sonucYaz(c)}`.trim();
  S.gun.unshift(adi(S.kon) + ': ' + y.ad + ' kuruldu');
  HATIRA.say('cati');
  window.MENAKIB?.yaz('yp:' + id);
  S.f = 'zar';
  ses('tuttu');
  isSonu();
}
function eylem(a) {
  const q = isler().find(q => q[0] === a);
  if (!q || q[3]) return;
  let c;
  const o = $('orta');
  if (a === 'deyis') return deyisAc();
  if (a === 'insa' || a === 'tezgah' || a === 'siz' || a === 'bayrak' || a === 'isle') {
    if (a === 'siz') S.siz = sizKim();
    if (a === 'isle') S.isles = S.tk.find(n => !S.yama?.[n]) || '';
    S.f = a === 'siz' ? 'soylenti' : a;
    kayit();
    gecis(() => ciz(1));
    return;
  }
  S.yapt.push(a);
  {
    const nn = S.not;
    S.not = '';
    if (a === 'dilen') HATIRA.boz('dilen');
    S.nyn = S.not;
    S.not = nn;
  }
  o.className = '';
  void o.offsetWidth;
  KUKLA.is(a === 'oz' ? OZIS[S.tip][3] : { dam: 'topla', siskar: 'karis' }[a] || a);
  const yaz = () => sonucYaz(c);
  if (a === 'esrar') {
    S.mz.C--;
    const kc = ['pazar', 'kasaba'].includes(KARELER[S.kon][1]) && !Y('sema4') ? uygula({ s: 1 }) : [];
    S.kart = cek('esrar');
    gordum(S.kart);
    S.f = 'kart';
    S.not = kc.length ? 'Kalabalığın ortasında olmadı ya, oldu: ' + sonucYaz(kc) : '';
    saatler();
    bitti();
    kayit();
    gecis(() => {
      ciz(1);
      ses(S.f === 'son' ? 'nefir' : 'pir');
    });
    return;
  }
  if (a === 'uyu') {
    S.yapt.pop();
    S.yapt.push('uyu');
    return uyu();
  }
  if (a === 'sema') {
    if (q[2].r) uygula({ r: q[2].r });
    S.sem = { n: 1, h: q[2].h };
    S.f = 'semah';
    S.not = '';
    S.nyn = '';
    kayit();
    ses('sema');
    ciz();
    dondur(1);
    return;
  }
  if (a.startsWith('sar_')) {
    const y = a.slice(4);
    c = uygula(q[2]);
    S.yara = S.yara.filter(x => x !== y);
    S.not = `Yaranı yıkadın, bezi sıktın. ${YARA[y][0]} geçti, gücü de yükü de. ${c.length ? yaz() : ''}`.trim();
    S.gun.unshift('İyileşti: ' + YARA[y][0]);
    ses('tuttu');
  }
  if (a === 'nefir') {
    setTimeout(() => ses(a), 380);
    borula();
  }
  if (a === 'nefir') {
    c = uygula(q[2]);
    S.not = 'Nefir vadiyi doldurdu. ' + yaz();
  }
  if (a === 'dilen') {
    const rKaz = Math.max(1, (zar() > 2 && !rut('g', 1) ? 2 : 1) + dilenEk());
    c = uygula({ r: rKaz, h: S.h > 6 ? -1 : 0, ...(kok2('baci') && S.kon ? { G: 1 } : {}) });
    if (ayiEk()) c.push(...uygula({ r: ayiEk() }));
    S.not = 'Keşkülü uzattın. ' + (c.length ? yaz() : 'Heyben zaten dolu.');
  }
  if (a === 'baskin') {
    c = uygula(q[2]);
    S.not = 'Gece indiniz. Kimse ölmedi, bir tek senet yandı. ' + yaz();
    ses('nefir');
    borula();
  }
  if (a === 'hayrat') {
    c = uygula(q[2]);
    S.not =
      rast([
        'Yol kıyısına bir kuyu taşı, bir gölgelik, bir de çanak bıraktın. Adını soran olmadı.',
        'Köprünün kırık ayağını onardın. İlk geçen bir eşekti, durup sana baktı.',
        'Kapıya bir sergen çaktın, üstüne ekmek koydun. Kimin aldığını kimse bilmeyecek.',
      ]) +
      ' ' +
      yaz();
    ses('cerag');
  }
  if (a === 'karis') {
    c = uygula(q[2]);
    let ekNot = '';
    const gk = S.bol + ':' + S.kon;
    if (gonul() >= 3 && !(S.gonOdul || []).includes(gk)) {
      S.gonOdul = [...(S.gonOdul || []), gk];
      const yt = KARELER[S.kon][1],
        od =
          yt === 'koy'
            ? [{ h: 1, r: 1 }, 'Köylü gönülden bir tas sıcak çorba uzattı.']
            : yt === 'pazar'
              ? [{ A: 1 }, 'Esnaf gönül hakkı deyip bir avuç adak bıraktı.']
              : yt === 'kasaba'
                ? [{ s: -1 }, 'Mahalleli kol kanat gerdi, gözler üzerinden çekildi.']
                : [{ fz: 2 }, 'Sohbetten bir söz kulağında kaldı.'];
      c.push(...uygula(od[0]));
      ekNot = ' ' + od[1];
    }
    S.not = rast(FISILTI[KARELER[S.kon][1]] || FISILTI.yol) + ekNot + ' ' + yaz();
    ses('tik');
  }
  if (a === 'siskar') {
    kezSay('siskar');
    S.sk = 1;
    c = [];
    S.not = 'Sise girdin. Önce ayağın kayboldu, sonra sen. Şimdi seni gören, sisi gördüğünü sanır.';
    ses('pir');
  }
  if (a === 'dam') {
    kezSay('dam');
    c = uygula(q[2]);
    S.not =
      (havaT() === 'firtina' && S.d === 1
        ? 'Bir evin ocağı sönmüştü, son keresteni verdin. Tipi bacadan içeri baktı, vazgeçti. '
        : 'Damın deliğini kapadın. Yağmur bir süre aradı, bulamadı, komşuya gitti. Onu da kapadın. ') + yaz();
    ses('tuttu');
  }
  if (a === 'topla') {
    c = uygula(q[2]);
    S.not = 'Heyben ağırlaştı. ' + (yaz() || 'Yerin kalmamış.');
    ses('tik');
  }
  if (a === 'oz') {
    c = uygula(q[2]);
    S.not = (rast(OZIS[S.tip][2]) + ' ' + yaz()).trim();
    if (S.tip === 'meczup') {
      ses('kurt');
    } else if (S.tip === 'ayici') {
      ses('ayi');
      setTimeout(() => ses('tuttu'), 220);
    } else if (OZIS[S.tip][3] === 'nefir') {
      setTimeout(() => ses('nefir'), 380);
      borula();
    } else ses('tuttu');
  }
  if (a === 'ortak') {
    c = uygula(q[2]);
    S.not = `${adi(S.kon)} artık kimsenin değil, herkesin. ` + sonucYaz(c.filter(x => !/ortak$/.test(x[0])));
    ses('tuttu');
    gorevVar(S.kon);
  }
  if (a === 'karis') HATIRA.say('halk');
  S.not = (S.not || '').trim();
  if (S.nyn) {
    S.not = (S.not + ' ' + S.nyn.trim()).trim();
    S.nyn = '';
  }
  isSonu();
}
function isSonu() {
  saatler();
  if (bitti() === 2) {
    kayit();
    return gecis(() => {
      ciz(1);
      ses('nefir');
    });
  }
  if (S.f !== 'son' && S.sira.some(i => /^esik|^kv|^sofra$/.test(i))) {
    S.kart = S.sira.splice(
      S.sira.findIndex(i => /^esik|^kv|^sofra$/.test(i)),
      1,
    )[0];
    gordum(S.kart);
    S.f = 'kart';
    kayit();
    gecis(() => {
      ciz(1);
      ses('nefir');
    });
    return;
  }
  kayit();
  ciz();
}
