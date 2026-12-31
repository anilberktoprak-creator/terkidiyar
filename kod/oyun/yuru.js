// YURU: yürüyüş ve varılan yerin olayı, son kartı
function yuru(n) {
  if (yuruyor) return;
  const nere = S.kon,
    hedef_ = Math.max(0, Math.min(24, nere + n)),
    yon = n < 0 ? -1 : 1;
  const nefle = S.nef;
  if (S.nef) {
    S.nf--;
    S.nef = 0;
  }
  const tay = S.tay;
  if (tay) {
    S.nf = Math.max(0, S.nf - 2);
    S.tay = 0;
  }
  S.not = '';
  const gizli = S.sk && !tay;
  S.sk = 0;
  if (yon < 0) HATIRA.boz('geri');
  if (nefle) HATIRA.boz('nefes');
  S.yapt = [];
  S.adim++;
  S.yd = (S.yd || 0) + 1;
  S.r -= yolRizik();
  S.h -= solar();
  S.tef += tefAdim();
  S.yolda = (S.yolda || 0) + 1;
  if (MIRAS.cileVar(S, 'yalin')) feyz(1);
  if (kok2('meczup') && S.k >= 6) feyz(1);
  if (S.d === 1 && !tay) for (let k = nere + yon; k !== hedef_; k += yon) if (karda(k)) S.kisg = 1;
  S.kon = hedef_;
  if (nefle && OZ('nefirci', 'b') && uygula({ h: 1 }).length) S.not = 'Nefesini üflemedin, içinde büyüdü: Hâl +1.';
  if (S.kon >= 24) {
    S.kon = 0;
    HATIRA.devirSonu();
    S.kart = S.d < 3 ? diyarKarti('devir' + S.d) : 'son';
  } else {
    const q = KARELER[S.kon],
      o = q[2],
      m = S.mulk[S.kon],
      sizdi = gizli && m === 'bey';
    if (sizdi) {
      S.sg = S.adim;
      S.not = ((S.not || '') + ' Beyin adamı sise baktı, sis ona baktı. Yanından geçtin, bac soran olmadı.').trim();
    }
    if (o && (!S.gor?.[o] || o === 'kadi' || (o === 'magara' && S.d === 3))) {
      S.kart = o === 'magara' && S.d === 3 ? 'magara3' : o;
      (S.gor ??= {})[o] = 1;
      if (o === 'kadi')
        S.kart =
          S.iz.kadi && S.h >= 7 && !S.gk.kadi_tovbe
            ? 'kadi_tovbe'
            : S.iz.kadi?.n
              ? enAz(['kadi2', 'kadi3'])
              : diyarKarti('kadi');
    } else if (m === 'bey' && !sizdi) S.kart = cek('mulk');
    else if (!asil && (ozSec() || HATIRA.sec() || FASIL.sec(q[1])));
    else {
      const y = KARTLAR.yoldas.filter(k => !S.tanis.includes(k.dost) && !(k.dost === 'ayici' && S.tip === 'ayici'));
      if (
        y.length &&
        S.dost.length < (MIRAS.cileVar(S, 'gurbet') ? 2 : 3) &&
        (!S.tanis.length || Math.random() < 0.24)
      ) {
        S.kart = rast(y).id;
        S.tanis.push(HEPSI[S.kart].dost);
      } else {
        const mv = KARTLAR.mevsim.filter(
          k =>
            k.l.includes(S.d) &&
            (!k.bol || k.bol === S.bol) &&
            (S.gk[k.id] || 0) < S.gez.length &&
            S.mevk !== S.adim - 1,
        );
        if (mv.length && S.yd > 1 && Math.random() < (Y('sefer3') ? 0.3 : 0.17)) {
          const en = Math.min(...mv.map(k => S.gk[k.id] || 0));
          {
            const az = mv.filter(k => (S.gk[k.id] || 0) === en),
              oz = az.filter(k => k.bol);
            S.kart = rast(oz.length ? oz : az).id;
          }
          S.mevk = S.adim;
          if (S.d === 1) S.kisg = 1;
        } else {
          const sk = KARTLAR.sinif.filter(k => k.tip === S.tip && !S.gk[k.id]);
          S.kart = cek(S.adim > 2 && sk.length && Math.random() < 0.2 ? 'sinif' : yolKarti() ? 'rutbe' : q[1]);
          pirGel();
        }
      }
    }
    if (m === 'ortak' && (rut('o', 2) || S.yedi[S.kon] !== S.d)) {
      S.yedi[S.kon] = S.d;
      const v = ortakV();
      S.r = Math.min(10, S.r + v);
      S.not = ((S.not || '') + ` Burası ortak. Sofrada yerin hazır: Rızık +${v}.`).trim();
      if (Y('sofraA') && S.tef > 0) {
        S.tef--;
        S.not += ' Kırk ağız aynı şeyi söyledi: Teftiş −1.';
      }
      if (kok2('baci') && kez('kulocak', 1)) {
        kezSay('kulocak');
        uygula({ A: 1 });
        S.not += ' Kül ocağından bir adak geldi: Adak +1.';
      }
    }
    if (m === 'bey' && tak('Eski mühür')) {
      uygula({ k: 1 });
      S.not = ((S.not || '') + ' Eski mühür kapı açtı ama göz çekti: Kınanma +1.').trim();
    }
    if (
      !asil &&
      S.emanet &&
      !S.emg &&
      S.adim >= 4 &&
      S.e.includes(S.emanet.esya) &&
      ['koy', 'kasaba', 'pazar', 'tekke'].includes(KARELER[S.kon][1])
    ) {
      S.emg = 1;
      if (!S.sira.includes('miras_emanet')) S.sira.unshift('miras_emanet');
    }
    if (
      !asil &&
      S.dey?.length &&
      !S.deyG &&
      S.adim >= 8 &&
      ['koy', 'kasaba', 'pazar'].includes(KARELER[S.kon][1]) &&
      Math.random() < 0.28
    ) {
      S.deyG = 1;
      if (!S.sira.includes('miras_deyis')) S.sira.push('miras_deyis');
    }
    if (yayla(S.kon) && (S.yayl ??= {})[S.kon] !== S.yil) {
      S.yayl[S.kon] = S.yil;
      uygula({ r: 1, h: 1 });
      S.not = ((S.not || '') + ' Yayla açılmış, süt taze: Rızık +1, Hâl +1.').trim();
    }
    for (const t of ozVaris()) S.not = ((S.not || '') + ' ' + t).trim();
    if (sitma(S.kon)) {
      S.r--;
      S.not = ((S.not || '') + ' Su kıyısında sıtma var: Rızık −1.').trim();
    }
    if (kurak(S.kon) && S.r > 0) {
      S.r--;
      S.not = ((S.not || '') + ' Ova kurak, gölge yok: Rızık −1.').trim();
    }
    if (asi(S.kon) && S.s > supTaban()) {
      S.s--;
      S.not = ((S.not || '') + ' Asi yazılanı geri götürdü: Şüphe −1.').trim();
    }
    if (gocer(S.kon) && S.r < 10) {
      S.r++;
      S.not = ((S.not || '') + ' Göçen bir oba seni sofrasına aldı: Rızık +1.').trim();
    }
    const yp = YAPI[S.yapi[S.kon]];
    if (yp) {
      const L = uygula(rut('t', 2) ? { ...yp.ugra, r: (yp.ugra.r || 0) + 1 } : yp.ugra);
      if (Y('sofraB') && S.s > supTaban()) {
        L.push(...uygula({ s: -1 }));
      }
      S.not = (
        (S.not || '') + ` ${yp.ad} seni bekliyordu${L.length ? ': ' + L.map(x => x[0]).join(', ') : ''}.`
      ).trim();
    }
    if (gonul() >= 3 && (S.hed ??= {})[S.kon] !== S.d) {
      S.hed[S.kon] = S.d;
      uygula({ A: 1 });
      S.not = ((S.not || '') + ' Burası seni seviyor, kapıda bir adak bırakmışlar: Adak +1.').trim();
    }
  }
  if (S.kon && S.emin?.k === S.kon) {
    uygula({ s: 1 });
    S.not = ((S.not || '') + ' Emin de bu durakta, göz göze geldiniz: Şüphe +1.').trim();
  }
  izSur(yon);
  if (havaT() === 'firtina' && S.s > supTaban()) {
    S.s--;
    S.not = ((S.not || '') + ` Devriye ${S.d === 1 ? 'tipide' : 'fırtınada'} dışarı çıkmamış: Şüphe −1.`).trim();
  }
  havaDon();
  if (egKart) {
    S.kart = egKart;
    egKart = '';
  }
  gorevVar(S.kon);
  kapiVakti();
  gordum(S.kart);
  saatler();
  S.r = Math.max(0, S.r);
  S.f = 'kart';
  bitti();
  kayit();
  if (AZ) return ciz(1);
  if (tay) {
    yuruyor = 1;
    const nob = ++tur;
    hedefSil();
    ses('pir');
    beklet(0, () => {
      tasKoy(S.kon);
      ciz(1);
    });
    return HAREKET.tay(
      NOKTALAR[nere],
      NOKTALAR[S.kon],
      () => nob === tur && tasKoy(S.kon),
      () => nob === tur && ciz(1),
    );
  }
  // Taş kare kare yürür, kart sonra açılır
  yuruyor = 1;
  bilgiSil();
  const nob = ++tur;
  hedefSil();
  $('olay')
    .querySelectorAll('button')
    .forEach(b => (b.disabled = true));
  if (EN() < 620) $('tahta').scrollIntoView({ block: 'center', behavior: 'smooth' });
  const son = () => {
      if (nob === tur) {
        tasKoy(hedef_ % 24);
        ciz(1);
        ses(HEPSI[S.kart]?.pir ? 'pir' : 'kart');
      }
    },
    yol = [];
  for (let i = nere; ; i += yon) {
    yol.push(NOKTALAR[(i + 24) % 24]);
    if (i === hedef_) break;
  }
  beklet(0, () => {
    $('tahta').querySelector('.gezgin')?.remove();
    son();
  });
  const ilk = NOKTALAR[(nere - yon + 24) % 24],
    ucu = NOKTALAR[(hedef_ + yon + 24) % 24];
  HAREKET.yuru({
    yol,
    ilk,
    ucu,
    tas: TAS(),
    basla: () => tasKoy(-1),
    adim: () => ses('adim'),
    durak: n => {
      const k = document.querySelectorAll('.kare')[(nere + n * yon + 24) % 24];
      k?.classList.remove('bas');
      void k?.offsetWidth;
      k?.classList.add('bas');
    },
    gecerli: () => nob === tur,
    son,
  });
}
const hedefSil = () =>
  document.querySelectorAll('.kare.hedef').forEach(k => {
    k.classList.remove('hedef', 'parla');
    k.querySelector('.kac')?.remove();
  });
const KAPI = () => ({
  g: S.ilk === 'isyan' ? 7 : S.ilk === 'teftis' ? 9 : 8,
  t: S.ilk === 'isyan' ? 8 : S.ilk === 'teftis' ? 6 : 7,
});
function sonKart() {
  const q = KAPI(),
    o = say('ortak'),
    yd = Object.values(BOLGE).filter(b => S.gv.bit.includes(b.ana)).length;
  return [
    ...(acikDiyar().length
      ? [['Bitmedi. Anadolu haritasını aç', 'harita', true, 'Başka bir diyara geç, yol sürsün']]
      : []),
    ...(S.gv.bit.includes(DIYAR().ana)
      ? []
      : [
          [
            'Bir yıl daha bu diyarda kal',
            'yil',
            true,
            `“${GOREV[DIYAR().ana].ad}” işi yarım. Mevsim başa döner, beyler bir yer daha alır, Şüphe +1`,
          ],
        ]),
    ...(S.gez.length > 1
      ? [['İstanbul’a yürü', 'istanbul', yd >= 7, `Yedi diyarın ana işini ister, sende ${yd}. Oyunun en büyük sonu`]]
      : []),
    ...(S.gez.length > 1
      ? [['Yedi diyarın dumanını birleştir', 'yedi', yd >= 7, `Yedi diyarın ana işini ister, sende ${yd}. Sessiz son`]]
      : []),
    ...(rut('g', 4) ? [[yerel('Boruyu bütün Kazova için üfle'), 'huruc', true, 'Kılıç IV: büyük son']] : []),
    ...(rut('t', 4) ? [['Kırk kapılı dergâhta kal', 'asitane', true, 'Tekke IV: büyük son']] : []),
    ...(rut('o', 4) ? [['Ovayı ovaya bırak, halaya gir', 'bizim', true, 'Ortaklık IV: büyük son']] : []),
    ['Borunu al, dağa çık', 'kilic', S.g >= q.g, `Kılıç yolu ${q.g} ister, sende ${S.g}`],
    ['Taşlığa bir zaviye aç', 'zaviye', S.t >= q.t, `Tekke yolu ${q.t} ister, sende ${S.t}`],
    [
      'Görünmeyen yüze yürü, Rıza Şehri’ni kur',
      'riza',
      S.o >= 12 && o >= 3,
      `Ortaklık yolu 12 ve 3 ortak kare ister, sende ${S.o} ve ${o}`,
    ],
    [
      'Silindiğin yerden halka dön',
      'beka',
      S.h >= 8 && S.o >= 8,
      'Hâl 8 ve Ortaklık yolu 8 ister, sende ' + S.h + ' ve ' + S.o,
    ],
    ['Adını bırak, yalnız yürü', 'fena', S.h >= 8, 'Hâl 8 ister, sende ' + S.h],
    [
      'Sırrı baltalı dervişin ocağına emanet et',
      'sir',
      !!S.gor?.hubyar && S.y >= 5,
      'Hubyar’la karşılaşmak ve 5 yoldaş ister',
    ],
    ['Bektaşi dergâhına sığın', 'bektasi', true, 'Her zaman açık'],
  ];
}
