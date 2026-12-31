// YARA EMIN: yaralar, Emin, sahte iz, kırmızı bayrak
// Geri çevrilen rütbe uzun süre bir daha sorulmaz, her geri çeviriş bu süreyi uzatır
const RETSURE = 40,
  retli = y => !!S.retz?.[y] && S.adim - S.retz[y].t < RETSURE * S.retz[y].n;
const siraya = id => {
  if (asil) return;
  if (!S.sira.includes(id) && S.kart !== id) S.sira.push(id);
};
// YARA: kıl payı bile sayılmayan zar yara açabilir; 4 eksikte ya da 1-1, 1-2'de kesin
function yaraAl(k, h, L) {
  if (prova || OZ('ayici', 't') || k.dus || k.pir) return;
  S.yara ??= [];
  if (S.yara.length >= 2 || S.adim - (S.yarad ?? -9) < 4) return;
  const A = (DEVLETLI.includes(k.kim) && !yarali('damga') && Math.random() < 0.6 ? ['damga'] : YARA_HUY[h]).filter(
    y => !yarali(y),
  );
  if (!A.length) return;
  const y = rast(A);
  S.yara = [...S.yara, y];
  S.yarad = S.adim;
  S.sonuc.yara = y;
  L.push(['Yara aldın: ' + YARA[y][0], 1]);
  S.gun.unshift('Yara: ' + YARA[y][0]);
}
// EMİN: Teftiş dolmaya altı kala haritaya çıkar, gideceği yere doğru yürür. Dolunca oradadır. Hedefine yapı kurarsan yön değiştirir
const EMUZAK = 6,
  halkaD = (a, b) => {
    const f = (((b - a) % 24) + 24) % 24;
    return f > 12 ? f - 24 : f;
  },
  halkaY = (a, f) => (((a + f) % 24) + 24) % 24,
  eminAday = () => {
    if (sofrada()) return [];
    const o = SATILIR.filter(i => S.mulk[i] === 'ortak' && !S.yapi[i] && !rut('t', 4));
    return o.length ? o : SATILIR.filter(i => !S.mulk[i] && !S.yapi[i]);
  };
function eminYuru(c) {
  if (prova) return;
  const T = TEFM(),
    A = eminAday(),
    soyle = t => (c ? c.push([t, 1]) : (S.not = ((S.not || '') + ' ' + t + '.').trim()));
  if (S.tef < T - EMUZAK || !A.length) {
    if (S.emin) {
      S.emin = null;
      soyle('Emin yarı yoldan döndü');
    }
    return;
  }
  let m = S.emin,
    yeni = !m;
  if (!m) {
    const k = KARELER.findIndex(q => q[2] === 'kadi');
    m = S.emin = { h: [], k: k < 0 ? 12 : k, b: k < 0 ? 12 : k, t0: S.tef };
  }
  const es = m.h[0],
    ort = S.mulk[A[0]] === 'ortak',
    n = ort && rut('o', 3) ? 2 : 1;
  m.h = m.h.filter(i => A.includes(i));
  while (m.h.length < Math.min(n, A.length)) m.h.push(rast(A.filter(i => !m.h.includes(i))));
  m.h.length = Math.min(m.h.length, n);
  if (m.h[0] !== es) {
    m.b = m.k;
    m.t0 = S.tef;
    soyle((yeni ? 'Emin yola çıktı: ' : 'Emin yön değiştirdi: ') + m.h.map(adi).join(', '));
  }
  m.k = halkaY(m.b, Math.round(halkaD(m.b, m.h[0]) * Math.min(1, (S.tef - m.t0) / Math.max(1, T - 1 - m.t0))));
}
// İZ: tutmayan zar iz bırakabilir. Hafiye izi sürer, üç yürüyüş sonra yetişir. Ortak yerde konaklarsan köylü izi süpürür
function izBirak(k, L, p) {
  if (
    prova ||
    (OZ('ayici', 4) && S.p) ||
    havaT() === 'yagmur' ||
    !acildi('mulk') ||
    S.izci ||
    S.adim - (S.izad ?? -9) < 6 ||
    ozelK(k) ||
    k.pir ||
    KARTLAR.hafiye.includes(k) ||
    !S.kon
  )
    return;
  if (Math.random() > p) return;
  izKoy(k.b, L);
}
function izKoy(b, L) {
  const n = 3 + 2 * Y('sefer4') + (tak('Sırlı çan') ? 1 : 0);
  S.izad = S.adim;
  S.izci = { k: S.kon, n, b, yer: adi(S.kon) };
  L.push([`Bir iz bıraktın, hafiye peşinde: ${n} yürüyüş`, 1]);
}
function izSur(yon) {
  const z = S.izci;
  if (!z || !S.kon) return;
  // Söylentinin gösterdiği yana yürürsen yalan çözülür
  const yl = z.yl;
  delete z.yl;
  if (S.mulk[S.kon] === 'ortak') {
    S.izci = null;
    S.not = ((S.not || '') + ' Köylü izini süpürdü, hafiye boş yola bakakaldı.').trim();
    return;
  }
  if (havaT() === 'sis') {
    S.not = ((S.not || '') + ' Hafiye siste yolunu yitirdi, yerinde sayıyor.').trim();
    return;
  }
  if (yl && yl === yon) {
    z.n = Math.max(1, z.n - 2);
    S.not = ((S.not || '') + ' Söylentinle aynı yana yürüdün, hafiye yalanı çözdü.').trim();
  } else if (yl) {
    S.not = ((S.not || '') + ' Hafiye hâlâ söylentinin peşinde.').trim();
    z.n--;
    return;
  }
  z.n--;
  z.k = halkaY(z.k, Math.round(halkaD(z.k, S.kon) / (z.n + 1)));
  if (z.n <= 0) {
    S.izne = [z.b, z.yer];
    S.izci = null;
    S.izad = S.adim;
    const en = Math.min(...KARTLAR.hafiye.map(k => S.gk[k.id] || 0));
    siraya(rast(KARTLAR.hafiye.filter(k => (S.gk[k.id] || 0) === en)).id);
  }
}
// SAHTE İZ: peşindekine söylenti bırakırsın. Her takipçiye devirde bir kez, konaktaki bir işinin yerine
const sizKim = () =>
    !S.kon || (asil && !egIzin.includes('siz'))
      ? ''
      : S.izci && kez('siz_izci', 1)
        ? 'izci'
        : S.emin?.h.length && Math.abs(halkaD(S.kon, S.emin.k)) <= 6 && kez('siz_emin', 1)
          ? 'emin'
          : '',
  sizYer = y => eminAday().filter(i => !S.emin.h.includes(i) && (y > 0 ? i > S.kon : i < S.kon)),
  sizZor = (w, y) =>
    (w === 'emin' ? 8 : y > 0 ? 7 : 9) +
    zrl()[2] +
    un() -
    (Y('sath2') && S.k >= 5 ? 1 : 0) -
    (OZ('sair', 4) && S.kon && S.mulk[S.kon] === 'bey' ? 2 : 0);
function izSal(ne) {
  const w = S.siz;
  if (S.f !== 'soylenti' || sizKim() !== w || yuruyor) return;
  const T = IZLER.IZ[w],
    y = ne === 'geri' ? -1 : 1,
    d = sizZor(w, y),
    z = w === 'izci' ? S.izci : S.emin;
  let ok = true,
    yarim = false,
    soz = '';
  if (ne === 'adak') {
    if (S.mz.A < 1) return;
  } else {
    if (w === 'emin' && !sizYer(y).length) return;
    const a = zar(),
      b = zar(),
      g = guc('dil'),
      top = zd(a) + zd(b) + g;
    S.zar = [a, b];
    ok = top >= d || cift(a, b);
    yarim = !ok && top >= d - PAY();
    soz = ` Zarlar ${a} ve ${b}, Dil ${g}. Toplam ${top}, gereken ${d}.${harfNot(a, b)}${top < d && ok ? ' Ama zarlar çift, ebced tuttu.' : ''}`;
  }
  kezSay('siz_' + w);
  S.yapt.push('siz');
  S.siz = '';
  S.f = 'zar';
  const tuttu = ok || yarim,
    c = uygula(ne === 'adak' ? { A: -1 } : yarim ? { s: 1 } : tuttu ? {} : { s: 2 });
  if (w === 'izci') {
    if (tuttu) {
      z.n += ne === 'adak' ? 1 : 2;
      c.unshift([`Hafiye ${z.n} yürüyüş geride`, 0]);
      if (ne !== 'adak') {
        z.k = halkaY(z.k, 2 * y);
        z.yl = y;
      }
    } else {
      z.n = Math.max(1, z.n - 1);
      c.push([`Hafiye ${z.n} yürüyüş geride`, 1]);
    }
  } else if (ne === 'adak') {
    S.tef = Math.max(0, S.tef - 1);
    c.unshift(['Teftiş −1', 0]);
  } else if (tuttu) {
    z.h = [rast(sizYer(y)), ...z.h.slice(1)];
    S.tef = Math.max(0, S.tef - 2);
    c.unshift(['Emin yön değiştirdi: ' + adi(z.h[0]), 0], ['Teftiş −2', 0]);
    z.b = z.k;
    z.t0 = S.tef;
  } else {
    S.tef = Math.min(TEFM() - 1, S.tef + 1);
    c.push(['Teftiş +1', 1]);
    if (eminAday().includes(S.kon) && !z.h.includes(S.kon)) {
      z.h = [S.kon, ...z.h.slice(1)];
      z.b = z.k;
      z.t0 = S.tef;
      c.push(['Emin buraya geliyor', 1]);
    }
  }
  if (tuttu) window.MENAKIB?.yaz('iz:' + w);
  S.not = `${tuttu ? T[ne] : T.kac}${yarim ? ' Söyleyenin dili biraz sürçtü.' : ''}${soz} ${sonucYaz(c)}`.trim();
  S.gun.unshift(`${adi(S.kon)}: ${T.ad.toLocaleLowerCase('tr')} ${tuttu ? 'tuttu' : 'tutmadı'}`);
  const dumanHedef = w === 'izci' ? halkaY(S.kon, 4 * y) : (S.emin?.h[0] ?? S.kon);
  saatler();
  bitti();
  kayit();
  const an = S.adim;
  yuruyor = 1;
  ++tur;
  const sahne = f =>
    AZ
      ? f()
      : ANLAR.iz(
          {
            tip: S.tip,
            tk: S.tk,
            kim: w,
            yon: ne === 'adak' ? -1 : y,
            adak: ne === 'adak',
            tuttu,
            zar: ne === 'adak' ? null : S.zar,
            ad: 'Dil zarı',
            soz: tuttu ? T[ne] : T.kac,
          },
          f,
        );
  sahne(() => {
    yuruyor = 0;
    if (S.adim !== an) return;
    if (S.f === 'son')
      return gecis(() => {
        ciz(1);
        ses('nefir');
      });
    if (S.f !== 'zar') return;
    if (AZ) ses(tuttu ? 'tuttu' : 'olmadi');
    isSonu();
    const t = $('tahta').querySelector('.ytas.' + w);
    if (!t || AZ) return;
    t.classList.add(tuttu ? 'kandi' : 'uyandi');
    setTimeout(() => t.classList.remove('kandi', 'uyandi'), 2600);
    if (tuttu && ne !== 'adak') duman(NOKTALAR[S.kon], NOKTALAR[dumanHedef]);
  });
}
// KIRMIZI BAYRAK: beyin yerinde, devirde bir kez, konaktaki bir işin yerine. Halk hazırsa açılır: İsyan 5 ya da Yoldaş 4
const bayrakVar = () =>
    (!asil || egIzin.includes('bayrak')) &&
    !!S.kon &&
    S.mulk[S.kon] === 'bey' &&
    (S.isy >= 5 || S.y >= 4) &&
    kez('bayrak', 1),
  bayrakZor = q =>
    q.zor +
    zorN() +
    zrl()[2] +
    un() -
    (gonul() >= 3 ? 1 : 0) -
    (Y('sath2') && S.k >= 5 ? 1 : 0) -
    (Y('sath3') ? 3 : 0) -
    (OZ('sair', 4) && q.huy === 'dil' ? 2 : 0) -
    (OZ('gazi', 3) && q.huy === 'cesaret' && S.y >= 4 ? 1 : 0),
  bayrakKapali = y =>
    y === 'o' && S.r < 2 ? 'Sofraya koyacak Rızık yok' : y === 't' && !bacNe() ? 'Burada zaten bac vermiyorsun' : '';
function bayrakSor(ne) {
  const q = HESAPGUNU.BAYRAK.yol[ne];
  if (!q || S.f !== 'bayrak' || !bayrakVar() || bayrakKapali(ne) || yuruyor) return;
  const a = zar(),
    b = zar(),
    g = guc(q.huy),
    d = bayrakZor(q),
    top = zd(a) + zd(b) + g,
    ok = top >= d || cift(a, b),
    i = S.kon,
    yer = adi(i);
  kezSay('bayrak');
  S.yapt.push('bayrak');
  S.zar = [a, b];
  S.f = 'zar';
  const c = q.pay ? uygula({ r: -q.pay }) : [];
  const dar = S.dar;
  c.push(...uygula(ok ? q.e : q.kotu));
  if (S.dar > dar) c.push(['Kabz +1', 1]);
  if (ok && ne === 't') {
    S.bacs = [...(S.bacs || []), S.bol + ':' + i];
    c.unshift(['Burada bac kalktı', 0]);
  }
  if (!ok && ne === 'g' && top <= d - 3) {
    S.sonuc = {};
    yaraAl({ kim: 'subasi' }, 'cesaret', c);
  }
  if (ok) window.MENAKIB?.yaz('byr:' + ne);
  S.not =
    `${ok ? q.tuttu : q.kac} Zarlar ${a} ve ${b}, ${HUY[q.huy]} ${g}. Toplam ${top}, gereken ${d}.${harfNot(a, b)}${top < d && ok ? ' Ama zarlar çift, ebced tuttu.' : ''} ${sonucYaz(c)}`.trim();
  S.gun.unshift(`${yer}: bayrağın hesabı ${ok ? 'soruldu' : 'sorulamadı'}`);
  saatler();
  bitti();
  kayit();
  const an = S.adim;
  yuruyor = 1;
  ++tur;
  const bit = () => {
    yuruyor = 0;
    if (S.adim !== an) return;
    if (S.f === 'son')
      return gecis(() => {
        ciz(1);
        ses('nefir');
      });
    if (S.f !== 'zar') return;
    if (AZ) ses(ok ? 'tuttu' : 'olmadi');
    isSonu();
  };
  if (AZ) return bit();
  ANLAR.bayrak(
    {
      tip: S.tip,
      tk: S.tk,
      yol: ne,
      tuttu: ok,
      zar: S.zar,
      ad: HUY[q.huy] + ' zarı',
      yer: ANLAR.yerli(),
      soz: ok ? q.tuttu : q.kac,
    },
    bit,
  );
}
