{
  // Sabit tablolar oyun_veri.js dosyasında
  const {
    AD,
    TIP,
    RENK,
    BOS,
    ACILIS,
    HAVAL,
    HAVASANS,
    TASCIZ,
    YOL_GONUL,
    SOZ,
    OZIS,
    NOKTA,
    MEVB,
    OLCU,
    SAAT,
    DOST,
    CERAG,
    TURAD,
    MALNE,
  } = window.OYUNVERI;
  const $ = i => document.getElementById(i),
    K = 'terkidiyar1';
  const HUY = { cezbe: 'Cezbe', cesaret: 'Cesaret', dil: 'Dil' };
  const SG = window.SIMGE,
    IK = SG.IK;
  const TAS = () =>
    `<span class="tas"><svg viewBox="40 -70 260 690" aria-hidden="true">${dervisSvg(S.tip, { yuru: 1, tk: S.tk })}</svg></span>`;
  const MEVSIM = ['', 'Kış. İsyan söylentisi', 'Bahar. Celâl ayaklandı', 'Güz. Teftiş yolda'];
  let S = JSON.parse(JSON.stringify(BOS));
  const acildi = k => !!S.hep || !!S.ac?.[k],
    ACKEY = {
      k: 'k',
      y: 'y',
      dost: 'y',
      feda: 'y',
      A: 'mal',
      K: 'mal',
      T: 'mal',
      D: 'mal',
      C: 'C',
      e: 'esya',
      m: 'mulk',
      ort: 'mulk',
      ac: 'mulk',
      yak: 'mulk',
      bos: 'mulk',
      tf: 'tef',
      is: 'is',
      n: 'nf',
      da: 'dar',
      g: 'yol',
      t: 'yol',
      o: 'yol',
      bac: 'mulk',
      gv: 'gorev',
    },
    SESSIZ = ['tf', 'is', 'da', 'bac'];
  function acKapi(k) {
    if (prova || acildi(k)) return 0;
    S.ac = { ...S.ac, [k]: 1 };
    S.acq = [...(S.acq || []), k];
    S.acad = S.adim;
    S.gun.unshift('Kapı açıldı: ' + ACILIS[k][0]);
    if (acildi('agac') && k !== 'agac') feyz(OGREN);
    if (k === 'yol') {
      const y = ['g', 't', 'o'].sort((a, b) => S[b] - S[a])[0];
      S[y] += 3;
    }
    return 1;
  }
  const OGREN = 5; // yeni bir şey öğrenmek de yoldur: her kapı Feyz verir
  // Karttaki seçimlerin istediği, ama henüz açılmamış kapılar. Sessiz olanlar kapıyı açmaz, yalnız işlemez
  const kartKapi = (k, hepsi) => {
    const L = new Set();
    if (S.hep) return L;
    for (const c of k?.c || []) {
      if (!acikMi(c)) continue;
      for (const e of Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]])
        for (const a in e || {}) {
          const q = ACKEY[a];
          if (
            q &&
            !acildi(q) &&
            (hepsi ||
              (!(q === 'esya' || ((q === 'mal' || q === 'C') && e[a] > 0)) &&
                !SESSIZ.includes(a) &&
                !['n', 'g', 't', 'o'].includes(a)))
          )
            L.add(q);
        }
    }
    return L;
  };
  // Vakti gelen kapılar: ikinci devirde toprak ve Teftiş, üçüncüde yollar, İsyan, Nefes, Kabz. Aynı anda değil, birer yürüyüş arayla
  function kapiVakti() {
    if (S.hep || asil) return;
    const son = S.gez.length > 1 || S.yil > 1519,
      d = son ? 9 : S.d,
      yd = S.yd || 0,
      V = [
        ['mulk', 2, 0],
        ['mal', 2, 1],
        ['tef', 2, 2],
        ['gorev', 2, 3],
        ['C', 2, 4],
        ['yol', 3, 0],
        ['is', 3, 1],
        ['nf', 3, 2],
        ['dar', 3, 4],
      ];
    for (const [k, dv, y] of V) if (!acildi(k) && (d > dv || (d === dv && yd >= y)) && acKapi(k) && !son) break;
    if (
      !acildi('yol') &&
      S.d === 2 &&
      yd >= 5 &&
      S.acad !== S.adim &&
      ['g', 't', 'o'].some(y => S[y] >= RUTBE[y].esik[0])
    )
      acKapi('yol');
    if (
      !acildi('gorev') &&
      S.adim >= 5 &&
      S.adim - (S.acad ?? -9) >= 2 &&
      S.kon &&
      verenHam().some(g => g.yer === S.kon)
    )
      acKapi('gorev');
  }
  // Yola çıkış: sınıfın kendi bildiği şey baştan açıktır
  const SINIFKAPI = { gazi: ['esya'], hurufi: ['nf'], sair: ['mal'], nefirci: ['is'], baci: ['mal'] };
  function yolaCik() {
    try {
      S.onk = JSON.parse(localStorage.getItem(ONCEKI) || 'null');
      localStorage.removeItem(ONCEKI);
    } catch (e) {
      S.onk = null;
    }
    S.f = 'zar';
    S.zrmin = S.zrl;
    if (S.zrl === 2) S.post = 0;
    S.gv = { al: {}, bit: [], dus: 0 };
    if (S.hep) {
      mezat(3);
      uygula(TIP[S.tip][3]);
      return;
    }
    S.ac = {};
    S.acq = [];
    S.y = 1;
    S.hep = 1;
    uygula(TIP[S.tip][3]);
    S.hep = 0;
    for (const k of SINIFKAPI[S.tip] || []) S.ac[k] = 1;
  }
  const yarali = id => !!S.yara?.includes(id);
  const havaT = () => ((!asil || egIzin.includes('hava')) && !S.ruya && S.hv?.n > 0 ? S.hv.t : ''),
    havaAd = (t = S.hv?.t, i = 0) => HAVAL[t === 'firtina' && S.d === 1 ? 'tipi' : t]?.[i] || '';
  function havaDon() {
    if (asil) return;
    const de = t => (S.not = ((S.not || '') + ' ' + t).trim());
    S.hvd ??= 0;
    if (S.hv?.n > 0) {
      if (!S.kon) S.hv.n = 1;
      if (--S.hv.n <= 0) {
        de(havaAd(S.hv.t, 3));
        S.hv = null;
        S.hvd = S.adim;
      }
      return;
    }
    if (!S.kon || S.adim < 5 || S.adim - S.hvd < 3) return;
    const yaz = S.bol === 'elmali' && S.d === 2;
    let u = Math.random();
    for (const t in HAVASANS[S.d]) {
      const p = HAVASANS[S.d][t] * (yaz ? 0.35 : 1);
      if ((u -= p) < 0) {
        S.hv = { t, n: 2 + (Math.random() < 0.4 ? 1 : 0) };
        de(havaAd(t, 2));
        return;
      }
    }
  }
  // SİSE KARIŞ: sonraki yürüyüşte tek zar atarsın, bey toprağında kimse seni görmez
  const beyYakin = () => SATILIR.some(i => S.mulk[i] === 'bey' && Math.abs(i - S.kon) <= 6 && i !== S.kon),
    damEl = () => DIYAR().top.find(t => (S.top?.[t] || 0) < 3);
  // HAYÂL PERDESİ: oynanan oyunun sözü o devrin sonuna kadar köylerde dolaşır. S.hzy: {t: tas|sofra|sabir, d: devir}
  const perde = t => S.hzy?.d === devirK() && S.hzy.t === t;
  const sisli = i => havaT() === 'sis' && !S.tay && S.f !== 'yeni' && Math.abs(halkaD(S.kon, i)) > 1;
  const yolRizik = (n = S.adim + (prova ? 1 : 0)) =>
      OZ('ayici', 1) && ['dag', 'su'].includes(KARELER[S.kon][1])
        ? 0
        : (havaT() === 'yagmur' ? 1 : 0) + (yarali('ayak') && n % 2 === 0 ? 1 : 0) + sofraYuk(n) + yolRizik_(n),
    yolRizik_ = n =>
      (Y('sefer1') && S.yd + (prova ? 1 : 0) <= 2) || (tak('Kanaat taşı') && n % 3 === 0)
        ? 0
        : kural('sivas') && S.d === 1 && n % 3 === 0 && !Y('sefer2')
          ? 2
          : 1;
  const zar = () => (egZar.length ? egZar.shift() : 1 + Math.floor(Math.random() * 6)),
    esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  {
    const tpEkle = (k, t) => {
        for (const c of k?.c || [])
          for (const e of Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]]) if (!e.gv || e.gv[0] === 'bit') e.tp = t;
      },
      bul = i =>
        Object.values(KARTLAR)
          .flat()
          .find(k => k.id === i);
    tpEkle(
      KARTLAR.koy.find(k => /^Sıraç/.test(k.b)),
      'sirac',
    );
    tpEkle(OZEL.hubyar, 'sirac');
    tpEkle(bul('sofra_s'), 'sirac');
    tpEkle(bul('ayi_s'), 'roman');
    tpEkle(
      KARTLAR.pazar.find(k => /^Zincirdeki/.test(k.b)),
      'roman',
    );
  }
  const HEPSI = {};
  Object.values(KARTLAR)
    .flat()
    .concat(Object.values(OZEL), PIR)
    .forEach(k => (HEPSI[k.id] = k));
  let acilis = 1; // açılışta boş oyun, var olan kaydın üstüne yazılmaz
  // Eğitim sürerken asıl oyun kenarda bekler, hiçbir şey kaydedilmez
  let asil = null,
    egIzin = '', // eğitimde kapalı duran işlerden o adımda açık olanlar
    egZar = [],
    egKart = '';
  // ÖNCEKİ DERVİŞ: yol bitince kim olduğu yazılır, sonraki yolculukta izine rastlanır
  const ONCEKI = 'terkidiyar_onceki',
    iziYaz = () => ({ ad: S.ad, tip: S.tip, son: S.son });
  // Kaydın sürümü: eski kayıtta bir alanın anlamı değişirse sayı bir artar, basla ve yukle içinde sv'ye bakılıp çevrilir.
  // Numarasız kayıt 2026 sonundan öncedir
  const KAYITSURUM = 1;
  const kayit = () => {
    if (asil || (acilis && S.f === 'yeni')) return;
    if (S.gun.length > 40) S.gun.length = 40;
    S.sv = KAYITSURUM;
    try {
      localStorage.setItem(K, JSON.stringify(S));
      if (S.f === 'son') localStorage.setItem(ONCEKI, JSON.stringify(iziYaz()));
      window.HATA?.kayitOldu(1);
    } catch (e) {
      window.HATA?.kayitOldu(0);
    }
    window.BASARIM?.bak(S);
  };
  const rut = (y, n) => S.rut[y] >= n;
  // YOL AĞACI: açılan dallar, Feyz ve Makam
  const mkD = () => S.mk - (S.sm || 0),
    Y = id => S.yt.includes(id),
    OZ = (t, k) => S.tip === t && Y(t + '_' + k),
    devirK = () => S.yil + '-' + S.d,
    kok = t => Y('kok') && S.tip === t,
    fxUst = (m = S.mk) => 14 + 3 * m;
  function feyz(n, c) {
    if (!n) return;
    S.fx += n;
    let y = 0;
    const uo = un(),
      mo = S.mk,
      su = suretUst(mkD());
    while (S.fx >= fxUst()) {
      S.fx -= fxUst();
      S.mk++;
      S.hm++;
      y++;
    }
    if (y) acKapi('agac');
    if (acildi('agac')) c?.push([`Feyz +${n}`, 0]);
    if (y) c?.push([`${S.mk}. makam: ${y > 1 ? y + ' Himmet' : 'bir Himmet'} kazandın`, 0]);
    if (suretUst(mkD()) > su) c?.push([`Suretin değişti: ${PORTRE[suretUst(mkD())][0]}`, 0]);
    if (un() > uo) c?.push([UNSOZ[un()].replace(/\.$/, ''), 1]);
    if (mo < DUSMK && S.mk >= DUSMK) c?.push(['Uyku kapısı açıldı: Heyhat Sahrası', 0]);
    return y;
  }
  Object.defineProperty(AGAC, 'kok', { enumerable: true, get: () => KOK[S.tip] || KOK.meczup });
  const sartVar = id => {
    const k = AGAC[id][7]?.[0];
    return (
      !k ||
      (k === 'hik'
        ? S.hikb?.length > 0
        : k === 'mk12'
          ? S.mk >= 12
          : k === 'kis'
            ? !!S.kisg || KARTLAR.mevsim.some(q => q.l[0] === 1 && S.gk[q.id])
            : !!S.gk[k])
    );
  };
  const dalAcik = id => !Y(id) && !Y(CIFT[id]) && AGAC[id][6].every(Y) && sartVar(id),
    meyve = id => /5$/.test(id),
    dalBedel = id => (AGAC[id][3] === 'tac' || AGAC[id][3] === 'kok' || meyve(id) ? 2 : 1);
  // Devirde kaç kez kullanıldığı sayılan güçler: [devir, kaç kez]
  const kez = (a, n) => (S.kez?.[a]?.[0] === devirK() ? S.kez[a][1] : 0) < n,
    kezSay = a => {
      const q = S.kez?.[a];
      S.kez = { ...S.kez, [a]: [devirK(), (q?.[0] === devirK() ? q[1] : 0) + 1] };
    };
  // MEVSİM: kışın geçit ve yayla kar altında, baharda yayla açılır, güzün hasat ve öşür
  const karda = i => S.d === 1 && !Y('sefer2') && (DIYAR().kar || []).includes(i),
    yayla = i => S.d === 2 && (DIYAR().kar || []).includes(i) && i !== DIYAR().gecit;
  // Rütbeye göre değişen sınırlar
  const TEFM = () => (rut('g', 2) ? 10 : 12) + (el('ocak') ? 3 : 0) + (Y('sefer4') ? 3 : 0),
    ISYM = () => (rut('g', 4) ? 6 : 8),
    NFM = () => (rut('t', 2) ? 2 : 3) + Y('sema2') + OZ('hurufi', 'b'),
    MALM = () => (rut('o', 1) ? 6 : 8) + (Y('sofra1') ? 3 : 0);
  // Takılan eşya. Her yerin bir sığası var; boş yer varsa eşya kendiliğinden takılır
  const tak = n => S.tk.includes(n),
    yerDolu = y => S.tk.filter(n => ESYALAR[n]?.[0] === y).length;
  function takVarsa(n) {
    const y = ESYALAR[n]?.[0];
    if (y && !tak(n) && yerDolu(y) < YERLER[y][1]) {
      S.tk.push(n);
      return 1;
    }
    return 0;
  }
  function takDuz() {
    S.tk = S.tk || [];
    for (const n of S.e) takVarsa(n);
  }
  // Huyun 5’ten sonrası ağır büyür: her iki puan bir sayılır
  const guc = h => {
    const g = Math.max(
      hamGuc(h),
      h !== 'dil' && OZ('sair', 't') ? hamGuc('dil') : 0,
      h === 'cesaret' && OZ('ayici', 't') ? hamGuc('cezbe') : 0,
    );
    return g > 5 ? 5 + Math.floor((g - 5) / 2) : g;
  };
  const NIN = ['ın', 'in', 'nin', 'ün', 'ün', 'in', 'nın', 'nin'];
  // HÂL GEÇİCİ, MAKAM KALICI: 9’dan sonra yürüyüşte 2, 6’dan sonra 1, altında iki yürüyüşte 1 solar; makamının tuttuğu tabanda durur
  const halTaban = () => Math.min(7, 2 + Math.floor(S.mk / 3)),
    solar = (n = S.adim + (prova ? 1 : 0)) =>
      S.h <= halTaban() ? 0 : S.h >= 9 ? Math.min(2, S.h - halTaban()) : S.h >= 6 || n % 2 === 0 ? 1 : 0;
  // KALABALIK SOFRA: 7 yoldaşta iki yürüyüşte bir, 10’da her yürüyüşte 1 Rızık fazla gider
  const sofraYuk = (n = S.adim + (prova ? 1 : 0)) => (S.y >= 10 ? 1 : S.y >= 7 ? +(n % 2 === 1) : 0);
  const hamGuc = h => {
    let g = TIP[S.tip][2][h];
    if (h === 'cesaret') g += rut('g', 1) + rut('g', 4) + el('turkmen');
    if (h === 'cezbe') g += el('isik');
    if (h === 'dil') g += el('avsar');
    for (const n of S.tk) g += ESYALAR[n]?.[4]?.[h] || 0;
    for (const y of S.yara || []) g += YARA[y][4][h] || 0;
    if (h === 'cezbe') {
      if (S.p) g += OZ('ayici', 3);
      if (tak('Geyik postu') && ['dag', 'ziyaret'].includes(KARELER[S.kon][1])) g += 1;
      if (S.p === 'geyik') g += 1 + Y('sema3');
      if (dostum('ayici')) g += 1;
      if (S.h >= 7) g += 1 + 2 * Y('semaB');
    }
    if (h === 'cesaret') {
      g += OZ('gazi', 1) + (OZ('gazi', 2) ? (S.yara || []).length : 0);
      if (S.p === 'köpek') g += 1 + Y('sema3');
      if (dostum('durmus')) g += 1;
      if (S.y >= 5) g += 1;
    }
    if (h === 'dil') g += (dostum('mirza') ? 1 : 0) + Y('sath1') + OZ('hurufi', 1);
    return g;
  };
  // Muhatap seni hatırlar: dostsa iş kolaylaşır, düşmansa zorlaşır, aynı numara iki kere yutulmaz
  const zorluk = c => {
    const m = HEPSI[S.kart]?.kim,
      z = S.iz[m],
      ek =
        (rut('o', 2) && ['bezirgan', 'kahya', 'bekci'].includes(m) ? 1 : 0) +
        (yarali('damga') && DEVLETLI.includes(m) ? 1 : 0) -
        (S.tip === 'gazi' && DEVLETLI.includes(m) ? 1 : 0);
    if (!z) return ek;
    return (
      ek +
      (z.ton === 'dost' ? -1 : z.ton === 'dusman' ? 1 : 0) +
      (!c[6] && z.huy === c[1][0] && z.ton !== 'dost' ? 1 : 0)
    );
  };
  const gonul = () => S.gon[S.kon] || 0;
  // Kendi ağacından gelen zar kolaylığı
  const ozZar = c => {
    if (!S.kon || S.ruya) return 0;
    const y = KARELER[S.kon][1],
      h = c[1][0],
      m = HEPSI[S.kart]?.kim;
    return (
      ((OZ('meczup', 2) && (y === 'dag' || y === 'su')) ||
      (OZ('nefirci', 3) && y === 'yol') ||
      (OZ('baci', 3) && y === 'koy') ||
      (OZ('hurufi', 3) && ['kadi', 'emin', 'molla'].includes(m)) ||
      (OZ('sair', 4) && h === 'dil' && S.mulk[S.kon] === 'bey')
        ? 2
        : 0) + (OZ('gazi', 3) && h === 'cesaret' && S.y >= 4 ? 1 : 0)
    );
  };
  const hedef = c =>
    c[1][1] +
    (c[6] ? 3 * (S.deli || 0) : 0) +
    zorluk(c) -
    ozZar(c) +
    zorN() +
    un() +
    zrl()[2] -
    (gonul() >= 3 ? 1 : 0) -
    (Y('sath2') && S.k >= 5 ? 1 : 0) -
    (Y('sath3') && S.kon && S.mulk[S.kon] === 'bey' ? 3 : 0) -
    (kok('ayici') && S.p === 'ayı' && c[1][0] === 'cesaret' ? 2 : 0);
  const cift = (a, b) => a === b && kok('hurufi'),
    PAY = () => (Y('sath5') ? 3 : 1) + (S.tip === 'hurufi'),
    kotuE = (c, e) => {
      if (!e || !(e.s > 0) || !((c[1][0] === 'dil' && Y('sathA')) || (c[1][0] === 'cesaret' && OZ('ayici', 'b'))))
        return e;
      const { s, ...k } = e;
      return k;
    };
  const zd = a => (a === 1 && OZ('hurufi', 't') ? 4 : a),
    harfNot = (a, b) => (zd(a) !== a || zd(b) !== b ? ' Gelen 1 senin harfindi, 4 sayıldı.' : '');
  const sans = (h, d) => {
    let n = 0;
    for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (zd(a) + zd(b) + guc(h) >= d || cift(a, b)) n++;
    return Math.round(n / 0.36);
  };
  const ozelK = k => k.ozl || k.dost || k.esik || k.cift || k.dus || k.gorev;
  // Her yeni donda yol bir derece sarplaşır, en çok 4’e kadar
  const zorN = (B = DIYAR()) => Math.max(B.zor, Math.min(4, B.zor + (S.don || 0)));
  // ADIN YÜRÜR (Marifet kapısındaki ölçü): makam yükseldikçe adın duyulur. Tarikat’ta dört, ötekilerde üç makamda bir zarlar birer zorlaşır; ilkinden sonra ağır Şüphe 1 fazla yazılır. 1.1’de üç kapı da biraz zorlaştı, oranlar araclar/deneme ile ölçülür. Yeni donda adını kimse bilmez
  // KAPILAR (zorluk): [ad, kime göre, zar farkı, adın duyulduğu makam aralığı, adın en çok kaç derece, neler değişir, adın kaçıncı derecelerinde Şüphe tabanı yükselir, ağır Şüphe adın kaçıncı derecesinde fazla yazılır]
  const ZORLUK = [
      [
        'Tarikat',
        'Yola ilk kez çıkana göre. Kolay kapı.',
        -1,
        4,
        4,
        [
          'Bütün zarlar 1 kolay.',
          '4, 8, 12 ve 16. makamda adın duyulur, her seferinde zarlar 1 zorlaşır.',
          'Adın ilk üç duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
          '4. makamdan sonra 2 ve üstü Şüphe artışları 1 fazla yazılır.',
          'Her devir dönüşünde Şüphe 1 artar.',
          'İlk yakalanışında kaleden bir çıkış yolu ararsın.',
          'Açlıktan ilk yığılışında biri seni kaldırır.',
        ],
        [1, 2, 3],
        1,
      ],
      [
        'Marifet',
        'Yolun kendi hâli. Orta kapı.',
        0,
        3,
        5,
        [
          'Zarlar olduğu gibi.',
          '3, 6, 9, 12 ve 15. makamda adın duyulur, her seferinde zarlar 1 zorlaşır.',
          'Adın ilk üç duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
          '3. makamdan sonra 2 ve üstü Şüphe artışları 1 fazla yazılır.',
          'Her devir dönüşünde Şüphe 1 artar.',
          'İlk iki yılda yakalanırsan kaleden bir çıkış yolu ararsın, sonra yakalanış sondur.',
          'Açlıktan ilk yığılışında biri seni kaldırır.',
        ],
        [1, 2, 3],
        1,
      ],
      [
        'Hakikat',
        'Yolu bilene göre. Zor kapı.',
        1,
        3,
        6,
        [
          'Bütün zarlar 1 zor.',
          '3, 6, 9, 12, 15 ve 18. makamda adın duyulur, her seferinde zarlar 1 daha zorlaşır.',
          'Adın ilk dört duyuluşunda Şüphe’nin inebileceği taban 1’er yükselir.',
          'Baştan beri 2 ve üstü Şüphe artışları 1 fazla yazılır.',
          'Her devir dönüşünde Şüphe 1 artar.',
          'İlk yakalanış da sondur.',
          'Açlıktan yığılırsan kaldıran olmaz.',
        ],
        [1, 2, 3, 4],
        0,
      ],
    ],
    zorNe = () =>
      `<p><b>${zrl()[0]}.</b> ${zrl()[1]}</p><ul>${zrl()[5]
        .map(x => `<li>${x}</li>`)
        .join('')}</ul>`,
    zorSec = ad =>
      `<div class="kapisec" role="radiogroup" aria-label="Yolun kapısı">${ZORLUK.map((z, i) => `<label><input type="radio" name="${ad}" value="${i}" ${i === (S.zrl ?? 1) ? 'checked' : ''}><b>${z[0]}</b><small>${['Kolay', 'Orta', 'Zor'][i]}</small></label>`).join('')}</div><div class="kapine" aria-live="polite">${zorNe()}</div>`,
    kapiKoy = n => {
      S.zrl = n;
      if (S.f !== 'yeni') {
        S.zrmin = Math.min(S.zrmin ?? 1, n);
        if (n === 2) S.post = 0;
      }
      kayit();
    },
    zrl = () => ZORLUK[S.zrl ?? 1] || ZORLUK[1];
  const un = () => Math.min(zrl()[4], Math.floor(mkD() / zrl()[3])),
    agirS = () => un() >= zrl()[7],
    adTaban = () => zrl()[6].filter(x => un() >= x).length,
    UNSOZ = new Proxy(
      {},
      {
        get: (_, n) =>
          +n
            ? [
                '',
                'Adın köyleri dolaşıyor',
                'Adın kadının defterinde',
                'Adın saraya vardı',
                'Adın fermanlarda geçiyor',
                'Adını duymayan kalmadı',
                'Adın menkıbelere karıştı',
              ][n] +
              `. Zarların ${+n} zor` +
              (zrl()[6].filter(x => +n >= x).length
                ? `, Şüphe tabanın ${zrl()[6].filter(x => +n >= x).length} yüksek`
                : '') +
              (+n >= zrl()[7] ? ', ağır Şüphe 1 fazla yazılır' : '') +
              '.'
            : '',
      },
    );
  // DEVLETİN GÖZÜ: her diyarın bir Şüphe tabanı var, zorluğu kadar
  const supTaban = (B = DIYAR()) => Math.max(rut('g', 3) ? 2 : 0, Math.min(3, zorN(B))) + adTaban();
  const kirp = (a, v, m) => {
      const o = S[a];
      S[a] = Math.max(0, Math.min(m, o + v));
      return S[a] - o;
    },
    isaret = f => (f > 0 ? '+' : '−') + Math.abs(f),
    // Olan bitenin cümlesi; hiçbir şey değişmediyse boş döner, ortada yalnız nokta kalmasın
    sonucYaz = c => (c.length ? c.map(x => x[0]).join(', ') + '.' : '');
  // Gelecek Şüphe'yi savan güçler. Hem uygula hem yazılar buradan okur; hiçbir şeyi değiştirmez
  function supOn(v) {
    const not = [];
    let kalkan = 0;
    if (kok('meczup') && ['dag', 'su', 'yol'].includes(KARELER[S.kon][1]) && !--v) not.push('Dağlar seni sakladı');
    if (v && kok('gazi') && kez('kalkan', 1)) {
      kalkan = 1;
      v = Math.max(0, v - 2);
      not.push('Kalkanın Şüpheyi savdı');
    }
    if (v && OZ('meczup', 'b') && S.k >= 6 && !--v) not.push('Deliye kimse bakmadı');
    return { v, not, kalkan };
  }
  function supSon(v) {
    if (v < 2) return v;
    const az =
      (rut('t', 3) ? 1 : 0) + (yarali('lal') ? 1 : 0) + (S.tip === 'gazi' ? 1 : 0) + (tak('Çoban kepeneği') ? 1 : 0);
    v = Math.max(1, v - az);
    return v + (v > 1 && agirS() ? 1 : 0);
  }
  function uygula(e) {
    const c = [];
    for (const a of Object.keys(e)) {
      let v = e[a];
      if (a === 'fz') {
        if (!prova) feyz(v, c);
        continue;
      }
      if (a === 'zk' || a === 'eg') {
        if (S.zn) {
          S.zn[a === 'zk' ? 'kom' : 'eg'] = 1;
          c.push([a === 'zk' ? 'Duvarın öbür yanında biri var' : 'Eğe sende', 0]);
        }
        continue;
      }
      if (a === 'nyt') {
        c.push(...HATIRA.niyetTut(v));
        continue;
      }
      if (a === 'izs') {
        if (S.izci) {
          S.izci = null;
          c.push(['Hafiye kalabalıkta izini yitirdi', 0]);
        }
        continue;
      }
      if (a === 'hg') {
        S.hgun = { n: v, b: S.bol };
        continue;
      }
      if (a === 'izk') {
        if (!prova && !S.izci && S.kon && acildi('mulk')) izKoy('Ambarın kilidi', c);
        continue;
      }
      if (a === 'kus') {
        // kavgadan yana olan yoldaş geri çekilmeye küser
        const d = S.dost.find(d => DOST_[d.id].sev?.g > 1);
        if (d && !(S.sonuc?.m || []).some(m => m[0] === d.id)) {
          d.b = Math.max(0, d.b - 1);
          c.push([DOST_[d.id].kisa + ' küstü', 1]);
        }
        continue;
      }
      if (a === 'ns') {
        c.push(...FASIL.nasip(v));
        continue;
      }
      if (a === 'yra') {
        c.push(...FASIL.yara(v));
        continue;
      }
      if (a === 's' && v > 0) {
        const q = supOn(v);
        if (q.kalkan) kezSay('kalkan');
        for (const n of q.not) c.push([n, 0]);
        v = q.v;
        e = { ...e, s: v };
        if (!v) continue;
      }
      if (!S.hep) {
        const q = ACKEY[a];
        if (q && !acildi(q)) {
          if (SESSIZ.includes(a)) continue;
          if (a === 'n') {
            kirp('nf', v, NFM());
            continue;
          }
          if (!['g', 't', 'o'].includes(a)) acKapi(q);
        }
      }
      if (a === 'e') {
        if (!S.e.includes(v)) {
          S.e.push(v);
          const t = takVarsa(v);
          c.push([v + ' aldın' + (t ? '' : ESYALAR[v]?.[0] ? ', heybende' : ''), 0]);
        } else c.push([v + ' zaten sende', 0], ...uygula({ A: 1 }));
      } else if (a === 'gv') {
        const [ne, id] = v;
        if (ne === 'al') {
          S.gv.al[id] = { a: 0 };
          c.push(['Görev: ' + GOREV[id].ad, 0]);
        } else if (ne === 'bit') {
          delete S.gv.al[id];
          if (!S.gv.bit.includes(id)) S.gv.bit.push(id);
          c.push(['Görev bitti: ' + GOREV[id].ad, 0]);
        }
      } else if (a === 'bac') {
        const f = kirp('r', -bacNe(), 10);
        c.push(f ? ['Bac ödedin, Rızık ' + isaret(f), 1] : ['Senden bac istemediler', 0]);
      } else if (a === 'm') {
        const i = SATILIR.includes(S.kon)
          ? S.kon
          : [...SATILIR]
              .filter(i => S.mulk[i] !== 'ortak')
              .sort((x, y) => Math.abs(x - S.kon) - Math.abs(y - S.kon))[0];
        if (i !== undefined) {
          S.mulk[i] = 'ortak';
          if (acildi('is')) kirp('isy', 1, ISYM());
          c.push([adi(i) + ' artık ortak', 0]);
        }
      } else if (a === 'tf') {
        const f = kirp('tef', v, TEFM());
        if (f) c.push(['Teftiş ' + isaret(f), f > 0]);
      } else if (a === 'is') {
        const f = kirp('isy', v, ISYM());
        if (f) c.push(['İsyan ' + isaret(f), 0]);
      } else if (a === 'n') {
        const f = kirp('nf', v, NFM());
        if (f) c.push(['Nefes ' + isaret(f), 0]);
      } else if (MAL[a]) {
        const o = S.mz[a];
        S.mz[a] = Math.max(0, Math.min(Math.max(o, MALM()), o + v));
        const f = S.mz[a] - o;
        if (f) c.push([MAL[a][0] + ' ' + isaret(f), f < 0]);
      } else if (a === 'G') {
        if (S.kon) {
          const o = gonul();
          S.gon[S.kon] = Math.max(0, Math.min(5, o + v));
          const f = gonul() - o;
          if (f) c.push([(f > 0 ? 'Buranın gönlü ' : 'Buranın gönlü ') + isaret(f), f < 0]);
        }
      } else if (a === 'da') S.dar = Math.max(0, Math.min(5, S.dar + v));
      else if (a === 'bast') S.dar = 0;
      else if (a === 'torba') {
        if (!S.e.includes('Fitne torbası')) {
          S.e.push('Fitne torbası');
          c.push(['Fitne torbası elinde', 0]);
        }
      } else if (a === 'iz') {
        S.iz[v] = { ton: 'dost', huy: '', ne: 'düşte yanıma oturdun', n: Math.max(1, S.iz[v]?.n || 0) };
        c.push([HATIR[v].ad + ' yumuşadı', 0]);
      } else if (a === 'at') {
        S.e = S.e.filter(q => q !== v);
        S.tk = S.tk.filter(q => q !== v);
        takDuz();
        c.push([v + ' gitti', 1]);
      } else if (a === 'yak') {
        const n = say('bey');
        for (const i of SATILIR) if (S.mulk[i] === 'bey') delete S.mulk[i];
        c.push([`Beyin ${n} yeri sahipsiz kaldı`, 0]);
      } else if (a === 'ac') {
        const b = SATILIR.filter(i => S.mulk[i] === 'bey')
          .sort(() => Math.random() - 0.5)
          .slice(0, 2);
        if (b.length < 2) b.push(...SATILIR.filter(i => !S.mulk[i]).slice(0, 2 - b.length));
        for (const i of b) S.mulk[i] = 'ortak';
        c.push(['Ortak oldu: ' + b.map(adi).join(', '), 0]);
      } else if (a === 'feda') {
        const d = [...S.dost].sort((x, y) => x.b - y.b)[0];
        if (d) c.push(...dostAyril(d.id, 'feda'));
        else c.push(...uygula({ y: -1 }));
      } else if (a === 'dost') {
        const [id, ne] = v;
        if (ne === 'gel') {
          if (!dostum(id)) {
            S.dost.push({ id, b: 3 });
            S.y = Math.min(10, S.y + 1);
            c.push([DOST_[id].kisa + ' bölüğe katıldı', 0], ['Yoldaş +1', 0]);
          }
        } else if (ne === 'kal') {
          const d = dostum(id);
          if (d) {
            d.b = 3;
            c.push([DOST_[id].kisa + ' kaldı', 0]);
          }
        } else c.push(...dostAyril(id, ne));
      } else if (a === 'tp') {
        S.top ??= {};
        const o = S.top[v] || 0;
        if (o < 3) {
          S.top[v] = o + 1;
          c.push([`${TOPLULUK[v][0]} ile yakınlık ${Math.min(o + 1, elE())}/${elE()}`, 0]);
          if (o + 1 === elE()) c.push(['El aldın: ' + TOPLULUK[v][1], 0]);
        }
      } else if (a === 'p') {
        if (S.p !== v) c.push([v[0].toUpperCase() + v.slice(1) + ' yoldaşın oldu', 0]);
        S.p = v;
      } else if (a === 'rut') {
        S.rut[v]++;
        const q = RUTBE[v];
        c.push([`${q.ad} ${ROMA[S.rut[v]]}: ${q.b[S.rut[v] - 1][0]}`, 0]);
        if (v === 't' && rut('t', 2)) S.nf = Math.min(S.nf, NFM());
        if (v === 'o') for (const m in S.mz) S.mz[m] = Math.min(S.mz[m], MALM());
      } else if (a === 'ret') {
        const y = v,
          q = RUTBE[y],
          f = Math.min(S[y], q.esik[S.rut[y]] - 3) - S[y];
        S[y] += f;
        S.retz = { ...S.retz, [y]: { t: S.adim, n: (S.retz?.[y]?.n || 0) + 1 } };
        c.push([q.ad + ' yolu ' + isaret(f), 0]);
      } else if (a === 'bos') {
        delete S.mulk[S.kon];
        c.push([adi(S.kon) + ' beyden kurtuldu', 0]);
      } else if (a === 'ort') {
        const L = SATILIR.filter(i => S.mulk[i] !== 'ortak')
          .sort((x, y) => (S.mulk[y] === 'bey') - (S.mulk[x] === 'bey'))
          .slice(0, v);
        for (const i of L) S.mulk[i] = 'ortak';
        if (L.length) c.push(['Ortak oldu: ' + L.map(adi).join(', '), 0]);
      } else {
        if (a === 'g' && v > 0 && rut('t', 4)) continue;
        const o = S[a];
        S[a] =
          a === 's'
            ? Math.max(Math.min(o, supTaban()), Math.min(10, o + supSon(v)))
            : Math.max(0, Math.min(a === 'g' || a === 't' || a === 'o' ? 199 : 10, o + v));
        const f = S[a] - o;
        if (a === 'k' && f > 0 && Y('sathB') && S.h < 10 && kez('melamet', 3)) {
          kezSay('melamet');
          c.push(...uygula({ h: 1 }).map(x => ['Hırkandan: ' + x[0], 0]));
        }
        if (acildi('is') && !/^(isyan|teftis)/.test(S.kart)) {
          if (a === 'g' && f > 0) kirp('isy', Math.min(2, f), ISYM());
          if (a === 'o' && v > 1) kirp('isy', 1, ISYM());
        }
        if (f && (acildi('yol') || !'gto'.includes(a)))
          c.push([AD[a] + ' ' + (f > 0 ? '+' : '−') + Math.abs(f), a === 's' ? f > 0 : f < 0 && a !== 'k']);
      }
    }
    while (S.y < S.dost.length) c.push(...dostAyril([...S.dost].sort((x, y) => x.b - y.b)[0].id, 'feda'));
    return c;
  }
  function bitti() {
    if (S.zn) return 0;
    if (S.r <= 0 && S.f === 'kart' && (devirMi(S.kart) || S.kart === 'son')) {
      S.r = 1;
      S.not = ((S.not || '') + ' Eşiğe aç vardın, ocak seni geri çevirmedi: Rızık 1.').trim();
    }
    if (S.r <= 0 && rut('o', 4) && say('ortak') >= 3) {
      S.r = 1;
      S.not = ((S.not || '') + ' Heyben boştu, ortak sofra seni aç bırakmadı: Rızık 1.').trim();
    }
    if (S.s >= 10 && rut('g', 3) && !S.kac && S.y >= 2) {
      S.kac = 1;
      S.s = 6;
      S.y = Math.max(S.dost.length, S.y - 2);
      S.not = ((S.not || '') + ' Seni kaleye götürürlerken bölüğün yolu kesti: Şüphe 6. Bu bir kere olur.').trim();
      S.gun.unshift('Bölüğün seni kaleden kaçırdı');
    }
    if (S.r <= 0 && OZ('baci', 't') && kez('kazan', 1)) {
      kezSay('kazan');
      S.r = 4;
      S.not = ((S.not || '') + ' Heyben boştu, Hatun Ana’nın kazanı kaynadı: Rızık 4.').trim();
    }
    if ((S.s >= 10 || S.r <= 0) && OZ('gazi', 't') && !S.gazk) {
      S.gazk = 1;
      const z = S.s >= 10;
      if (z) S.s = 5;
      if (S.r <= 0) S.r = 3;
      S.not = (
        (S.not || '') +
        (z
          ? ' Zindanın kapısına kadar götürdüler. Çaldıran’dan dönen buradan da döndü: Şüphe 5.'
          : ' Düştün, kalktın. Çaldıran’dan dönen açlıktan da döner: Rızık 3.') +
        ' Bu yolculukta bir kez olur.'
      ).trim();
      S.gun.unshift('Ölümden döndün');
    }
    if (S.s >= 10) {
      if (!asil && !prova && HATIRA.yakala()) return 2;
      S.f = 'son';
      S.son = 'zindan';
      return 1;
    }
    if (S.r <= 0) {
      if (S.post && !asil && !prova && FASIL.yigil()) return 2;
      if (S.post) {
        S.post = 0;
        S.r = 3;
        S.not =
          'Açlıktan yığıldın. Yoldaşların postuna sarıp seni ateşin yanına taşıdı. Bu yalnız bir kez olur. Rızık 3 oldu.';
        return 0;
      }
      S.f = 'son';
      S.son = 'aclik';
      return 1;
    }
    return 0;
  }
  let GOR = {};
  try {
    GOR = JSON.parse(localStorage.getItem('terkidiyar_gorulen') || '{}');
  } catch (e) {}
  const TOKATLI = ['tahrir', 'caesar', 'yanik', 'ulak', 'eskiya', 'gecit', 'niksari'];
  function cek(tur) {
    const tip = KARTLAR[tur] ? tur : 'yol',
      uy = k =>
        (k.yer || !k.bol || k.bol === S.bol) &&
        (!k.l || k.l.includes(S.d)) &&
        (!k.tip || k.tip === S.tip) &&
        (!k.yol || (rut(...k.yol) && !S.gk[k.id]));
    const L = (
      tur === 'sinif' || tur === 'rutbe' || tur === 'esrar' || tur === 'mulk'
        ? []
        : KARTLAR.yer.filter(k => k.yer.includes(S.kon) && (k.bol || 'tokat') === S.bol)
    )
      .concat(KARTLAR[tip].filter(k => S.bol === 'tokat' || !TOKATLI.includes(k.id)))
      .filter(uy);
    const ara = Object.keys(AGAC)
      .filter(id => !Y(id) && AGAC[id][7] && AGAC[id][6].every(Y))
      .map(id => AGAC[id][7][0]);
    const p = k =>
      (ara.includes(k.id) && !S.gk[k.id] ? -500 : 0) +
      (S.gk[k.id] || 0) * 100 +
      Math.min(6, GOR[k.id] || 0) * 1.1 +
      Math.random() * 1.6 -
      (k.yer || k.bol ? 1.2 : 0) -
      (!S.gk[k.id] && k.c.some(c => c.yara && acikMi(c)) ? 2 : 0); // yaranın açtığı kapı biraz öne gelir
    const kp = k => {
      if (S.hep) return 0;
      const n = kartKapi(k, 1),
        y = kartKapi(k);
      return (
        (n.has('mulk') ? 60 : 0) +
        (n.has('tef') ? 6 : 0) +
        Math.max(0, y.size - 1) * 25 +
        (y.size && S.adim - (S.acad ?? -9) < 3 ? 40 : 0)
      );
    };
    return L.map(k => [p(k) + kp(k), k.id]).sort((a, b) => a[0] - b[0])[0][1];
  }
  // DİYARA ÖZEL KART: diyarın kendi olayı önce gelir. Görüldüyse, içlerinden en az görülen çıkar
  const enAz = L => L.reduce((a, b) => ((S.gk[b] || 0) < (S.gk[a] || 0) ? b : a)),
    diyarKarti = (...L) => enAz([L[0] + '_' + S.bol, ...L].filter(i => HEPSI[i])),
    devirMi = id => /^devir[12]/.test(id),
    uyanisMi = id => /^d_uyan/.test(id);
  function gordum(id) {
    S.gk[id] = (S.gk[id] || 0) + 1;
    if (asil) return;
    GOR[id] = (GOR[id] || 0) + 1;
    try {
      localStorage.setItem('terkidiyar_gorulen', JSON.stringify(GOR));
    } catch (e) {}
  }
  // Her devirde en az bir, en çok iki pir ışıkta görünür; özel karelerin kartını bozmaz
  function pirGel() {
    const p = (S.pir ??= { g: [], d: 0, n: 0 });
    if (p.d !== S.d) {
      p.d = S.d;
      p.n = 0;
    }
    if (S.kon === 0 || KARELER[S.kon][2] || p.n > 1) return;
    const sans = p.n ? (S.h >= 6 ? 0.18 : 0.08) : S.kon >= 15 ? 1 : 0.3;
    if (Math.random() > sans) return;
    let a = PIR.filter(k => !p.g.includes(k.id) && (!k.bol || k.bol === S.bol));
    if (a.some(k => k.bol)) a = a.filter(k => k.bol);
    if (!a.length) return;
    const k = a[Math.floor(Math.random() * a.length)];
    p.g.push(k.id);
    p.n++;
    S.kart = k.id;
    S.nf = Math.min(NFM(), S.nf + 1 + tak('Teslim taşı'));
    if (tak('Teslim taşı') && S.s > supTaban()) S.s--;
  }
  let yuruyor = 0,
    tur = 0;
  // BEKLETME: zar dönerken, taş yürürken ekrana dokunan beklemez. Yanlış basmasın diye ilk ve son an sayılmaz
  let atla = null,
    atlaT = 0,
    atlaKilit = 0;
  // Geçmeyi bir kez kullanana kadar küçük bir hatırlatma çıkar
  const gecNot = () => {
    let g = 0;
    try {
      g = localStorage.getItem('terkidiyar_gecti');
    } catch (e) {}
    let e = document.getElementById('gecnot');
    if (g) return e?.remove();
    if (!e) {
      e = document.createElement('p');
      e.id = 'gecnot';
      e.textContent = 'Beklemeden geçmek için dokun';
      document.body.append(e);
    }
    e.className = '';
    void e.offsetWidth;
    e.className = 'var';
  };
  const beklet = (sn, f) => {
      const n = tur;
      atla = () => {
        if (n === tur) f();
      };
      atlaT = performance.now();
      if (sn) setTimeout(atla, sn);
      document.body.classList.add('gecilir');
      if (sn !== 620) gecNot();
    },
    atlaSil = () => {
      atla = null;
      document.body.classList.remove('gecilir');
    };
  const atlaBas = ev => {
    const z = performance.now();
    if (z < atlaKilit) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      return;
    }
    if (!atla || !yuruyor || ev.target.closest?.('header,#giris,#calar,[role=dialog]')) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    if (z - atlaT < 250) return;
    const f = atla;
    atlaSil();
    atlaKilit = z + 350;
    f();
    try {
      localStorage.setItem('terkidiyar_gecti', '1');
    } catch (e) {}
  };
  document.addEventListener('click', atlaBas, true);
  document.addEventListener(
    'keydown',
    ev => {
      if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat && !ev.target.closest?.('header,#giris')) atlaBas(ev);
    },
    true,
  );
  // Haritadaki durakların yeri (1600 x 1000)
  const NOKTALAR = [],
    TOKAT_NOK = [
      [960, 868],
      [782, 838],
      [612, 790],
      [452, 850],
      [285, 862],
      [142, 760],
      [238, 632],
      [132, 508],
      [262, 398],
      [140, 272],
      [300, 172],
      [478, 232],
      [626, 134],
      [790, 196],
      [946, 126],
      [1100, 212],
      [1262, 138],
      [1428, 212],
      [1486, 352],
      [1338, 436],
      [1476, 560],
      [1330, 668],
      [1462, 790],
      [1202, 820],
    ];
  // Eski kart masadan kalkar, sonra yenisi gelir
  function gecis(f) {
    if (AZ) return f();
    yuruyor = 1;
    const n = ++tur;
    $('olay').classList.remove('gel', 'cevir', 'sars');
    $('olay').classList.add('git');
    setTimeout(() => {
      if (n === tur) f();
    }, 330);
  }
  // MÜLK: beyin ve ortaklığın kareleri. Zaviye, türbe, kasaba ve özel kartlı kareler satılmaz
  let SATILIR = [],
    kurulu = '';
  // BÖLGE: haritayı, durakları ve yolu o diyara göre yeniden kurar
  const DIYAR = () => BOLGE[S.bol] || BOLGE.tokat,
    kural = b => S.bol === b,
    elE = () => (Y('sofra3') ? 2 : 3),
    el = t => (S.top?.[t] || 0) >= elE();
  function bolgeKur(id) {
    const B = BOLGE[id];
    kurulu = id;
    KARELER.splice(0, 24, ...B.kareler.map(q => [...q]));
    NOKTALAR.splice(0, 24, ...(BNOK[id] || TOKAT_NOK));
    SATILIR = KARELER.map((q, i) => i).filter(
      i => i && !KARELER[i][2] && !['kasaba', 'ziyaret'].includes(KARELER[i][1]),
    );
    document.querySelectorAll('.kare').forEach(k => k.remove());
    KARELER.forEach(([ad, tip], i) => {
      const [x, y] = NOKTALAR[i];
      $('tahta').insertAdjacentHTML(
        'beforeend',
        `<div class="kare" style="left:${x / 16}%;top:${y / 10}%;--r:${RENK[tip]}" role="img" aria-label="${ad.replace('- ', '')}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.yer(KARELER[i])}</svg><span>${ad.replace('- ', '&shy;')}</span></div>`,
      );
    });
    $('gorevs').className = 'g_' + id;
  }
  // Tokat’a yazılmış genel kartlar başka diyarda o diyarın adlarıyla konuşur
  const yerel = t => {
    const B = DIYAR();
    if (!B.y || typeof t !== 'string') return t;
    const [o, k, ek] = B.y;
    return t
      .replace(/bütün Kazova için/g, 'bütün ' + o + ' için')
      .replace(
        /Kazova’(da|ya|dan)/g,
        (m, e) =>
          o +
          (/[aıou][^aeıioöuü]*$/.test(o)
            ? { da: '’nda', ya: '’na', dan: '’ndan' }
            : { da: '’nde', ya: '’ne', dan: '’nden' })[e],
      )
      .replace(/Kazova/g, o)
      .replace(/Yeşilırmak’ın/g, 'suyun')
      .replace(/Tokat (kale|kadı|sanca|civar)/g, k + ' $1')
      .replace(/Tokat’ın/g, k + ek)
      .replace(/Niksar’da/g, k + '’da');
  };
  const tefAdim = (n = S.adim + (prova ? 1 : 0)) => {
    if (!acildi('tef') || havaT() === 'sis') return 0;
    const b = S.s >= 6 ? 2 : 1;
    // Kırşehir'de Teftiş zaten iki yürüyüşte bir dolar; sabır kıssası orada bunu dörtte bire indirir
    if (perde('sabir') && n % (kural('kirsehir') ? 4 : 2)) return 0;
    return kural('kirsehir') ? (n % 2 ? 0 : b) : kural('seyitgazi') ? b + 1 : b;
  };
  const sitma = h => (kural('elmali') && S.d === 2 && KARELER[h % 24][1] === 'su' ? 1 : 0);
  // Maraş göç yurdudur: yol ve dağ durağında bir oba doyurur
  // Asi ters akar: su durağında yazılanı geri götürür
  const asi = h => (kural('antakya') && KARELER[h % 24][1] === 'su' ? 1 : 0);
  // Konya ovası kuraktır: yol durağında gölge de su da yoktur
  const kurak = h => (kural('konya') && KARELER[h % 24][1] === 'yol' ? 1 : 0);
  const gocer = h => (kural('maras') && ['yol', 'dag'].includes(KARELER[h % 24][1]) ? 1 : 0);
  const say = t => SATILIR.filter(i => S.mulk[i] === t).length,
    adi = i => KARELER[i][0].replace('- ', ''),
    rast = a => a[Math.floor(Math.random() * a.length)];
  // bayrağın altında utandırılan adam bir daha bac istemez. Yer beyden çıkarsa kayıt da silinir
  const bacsiz = i => S.mulk[i] === 'bey' && !!S.bacs?.includes(S.bol + ':' + i),
    bacsizBak = () => {
      if (S.bacs?.length) S.bacs = S.bacs.filter(k => k.split(':')[0] !== S.bol || S.mulk[k.split(':')[1]] === 'bey');
    };
  const bacNe = (i = S.kon) =>
    rut('g', 2) || OZ('gazi', 4) || bacsiz(i) ? 0 : (say('bey') >= 6 ? 2 : 1) + (S.d === 3 ? 1 : 0);
  // Bir diyarın bütün toprağı ortak olunca büyük sofra kurulur: orada bir daha mezat olmaz, emin eli boş döner
  const sofrada = () => !!S.sofra?.[S.bol],
    sofraBak = () => {
      if (prova || sofrada() || !SATILIR.length || say('ortak') < SATILIR.length) return;
      (S.sofra ??= {})[S.bol] = S.yil;
      S.emin = null;
      S.gun.unshift(`${DIYAR().ad}: bütün toprak ortak, sofra kuruldu`);
      siraya('sofra');
    };
  const GECIKEN = 1; // ilk devirde satılmayan yerler ikincisinde mezata çıkar
  function mezat(n) {
    if (sofrada()) return [];
    const ad = [];
    while (n--) {
      const a = SATILIR.filter(i => !S.mulk[i] && !S.yapi[i] && i !== S.kon);
      if (!a.length) break;
      const i = rast(a);
      S.mulk[i] = 'bey';
      ad.push(adi(i));
    }
    return ad;
  }
  // YOLDAŞLAR
  const dostum = id => S.dost.find(d => d.id === id);
  let prova = 0,
    pvB = null;
  function dostAyril(id, ne) {
    const i = S.dost.findIndex(d => d.id === id);
    if (i < 0) return [];
    S.dost.splice(i, 1);
    S.y = Math.max(S.dost.length, S.y - 1);
    const ad = DOST_[id].kisa,
      c = [[ad + (ne === 'helal' ? ' helalleşip ayrıldı' : ne === 'feda' ? ' geride kaldı' : ' gitti'), 1]];
    if (
      (ne === 'git' && (id === 'saban' || S.s >= 4)) ||
      (!prova && ne === 'helal' && Math.random() < (id === 'saban' ? 0.6 : S.s >= 6 ? 0.35 : 0))
    ) {
      c[0][0] = ad + ' seni ele verdi';
      S.s = Math.min(10, S.s + 3);
      c.push(['Şüphe +3', 1]);
    }
    return c;
  }
  const acikMi = c => (!c.kos || c.kos(S)) && (!c.tip || c.tip === S.tip) && (!c.yol || rut(...c.yol));
  const uslu = e => (e.s < 0 && (e.h < 0 || e.k < 0)) || (e.r > 0 && e.h < 0);
  const kazanc = c => (Array.isArray(c[1]) ? c[2] : c[1]);
  function deger(id, c) {
    const d = DOST_[id],
      e = kazanc(c),
      z = Array.isArray(c[1]);
    let v = 0,
      ne = '',
      en = 0;
    for (const a in d.sev)
      if (e[a]) {
        const q = d.sev[a] * (a === 'p' ? 1 : e[a]);
        v += q;
        if (q > en && d.soz[a]) {
          en = q;
          ne = a;
        }
      }
    if (z) {
      v *= 0.85;
      if (d.huy === c[1][0]) {
        v += 1.5;
        if (en < 1.6) ne = 'huy';
      }
    }
    if (uslu(e)) {
      v += d.uslu;
      if (d.uslu > 0 && en < 3) ne = 'uslu';
    }
    if (e.m) v += id === 'gulbahar' || id === 'durmus' ? 2 : id === 'saban' ? -1 : 0;
    return [v, ne];
  }
  // Her yoldaşın gönlünden geçen seçim. En hevesli iki kişi konuşur
  function meclis(k) {
    if (!k.c.length || k.ozl || k.dost || k.esik || k.dus) return [];
    return S.dost
      .map(d => {
        const v = k.c.map(c => (acikMi(c) ? deger(d.id, c) : null)),
          ilk = Math.max(
            0,
            v.findIndex(q => q),
          ), // ilk seçim kapalı olabilir
          en = v.reduce((m, q, i) => (q && q[0] > v[m][0] ? i : m), ilk),
          kotu = v.reduce((m, q, i) => (q && q[0] < v[m][0] ? i : m), ilk),
          fark = v[en][0] - v[kotu][0];
        return {
          id: d.id,
          en,
          kotu,
          v: v.map(q => (q ? q[0] : 0)),
          fark,
          ne: v[en][1],
          kac: v[kotu][0] <= -1.5 && DOST_[d.id].soz.uslu && uslu(kazanc(k.c[kotu])),
        };
      })
      .filter(m => m.fark >= 1.6)
      .sort((a, b) => b.fark - a.fark);
  }
  const yuzCiz = (id, ek = '') => yuzYeni((DOST_[id] || HATIR[id]).yuz, ek);
  function meclisCiz(m) {
    if (!m.length) return '';
    const h = [...(S.kart + S.kon + S.d)].reduce((a, c) => a + c.charCodeAt(0), 0),
      ki = m.slice(0, HATIR[HEPSI[S.kart].kim] ? 1 : 2);
    return `<div class="meclis">${ki
      .map((q, i) => {
        const d = DOST_[q.id],
          tutar = i && ki[0].en !== q.en,
          s =
            tutar && h % 2
              ? d.atis[h % d.atis.length].replace('{o}', DOST_[ki[0].id].kisa)
              : q.kac && h % 3
                ? rast2(d.soz.uslu, h)
                : rast2(d.soz[q.ne] || Object.values(d.soz)[0], h + i);
        return `<p>${yuzCiz(q.id)}<span><b>${d.kisa}</b> ${s}</span></p>`;
      })
      .join('')}</div>`;
  }
  const rast2 = (a, h) => a[h % a.length];
  // HUY: +2 ters, −1 uygun, 0 fark etmez
  function uyum(c) {
    const e = kazanc(c),
      h = Array.isArray(c[1]) ? c[1][0] : '';
    if (uslu(e)) return 2;
    if (S.tip === 'meczup') return h === 'cezbe' || e.k >= 2 ? -1 : 0;
    if (S.tip === 'gazi') return h === 'cesaret' || e.g > 0 ? -1 : e.s < 0 && !h ? 2 : 0;
    if (S.tip === 'sair') return h === 'dil' ? -1 : (e.s <= -2 && !h) || (e.g >= 3 && !h) ? 2 : 0;
    if (S.tip === 'nefirci') return (e.k >= 1 && !(e.s < 0)) || e.is ? -1 : e.s <= -1 && !h ? 2 : 0;
    if (S.tip === 'baci') return e.o > 0 || e.y > 0 ? -1 : (e.g >= 2 && !h) || e.o < 0 ? 2 : 0;
    if (S.tip === 'ayici') return h === 'cezbe' || e.p ? -1 : e.t >= 2 && !h ? 2 : 0;
    return h === 'dil' ? -1 : h === 'cesaret' || (e.g >= 2 && !h) ? 2 : 0;
  }
  const kabzNe = c => {
    if (!acildi('dar')) return 0;
    const u = uyum(c);
    const w = u > 0 && rut('t', 3) ? 3 : u;
    return w > 0 && tak('Ayı postu') ? w - 1 : w;
  };
  // Devir dönerken rütbelerin getirdiği ve götürdüğü
  function devirRutbe() {
    const L = [],
      e = {};
    {
      const n = S.rut.g + S.rut.t + S.rut.o,
        q = Math.min(2, Math.ceil(n / 3)) + (S.k >= 8 && !Y('sathB') ? 1 : 0) + 1;
      if (q) L.push(...uygula({ s: q }).map(x => ['Adın yayıldı, ' + x[0], x[1]]));
      if (S.k > 2) L.push(...uygula({ k: -3 }).map(x => ['Halk unutur, ' + x[0], 0]));
      if (S.y > 6) L.push(...uygula({ y: 6 - S.y }).map(x => ['Kalabalık dağıldı, ' + x[0], x[1]]));
    }
    if (rut('t', 1)) {
      e.A = 2;
      e.k = -2;
    }
    if (rut('g', 4)) e.s = 1;
    L.push(...uygula(e).map(x => ['Rütbenden: ' + x[0], x[1]]));
    {
      const q = {};
      if (tak('Elifî taç')) q.h = 1;
      if (tak('Diş kolyesi')) q.k = 1;
      if (tak('Yol icazeti')) {
        q.s = -1;
        q.n = 1;
      }
      if (el('sirac')) q.h = (q.h || 0) + 1;
      if (el('barak')) q.r = (q.r || 0) + 2;
      if (kural('maras') && S.d === 3) q.s = (q.s || 0) + 1;
      if (el('mev')) {
        q.r = (q.r || 0) + 1;
        q.h = (q.h || 0) + 1;
      }
      if (el('nus')) q.s = (q.s || 0) - 1;
      if (el('erm')) {
        q.D = (q.D || 0) + 1;
        q.A = (q.A || 0) + 1;
      }
      if (kural('antakya')) q.r = (q.r || 0) - 1;
      if (yarali('kov')) q.h = (q.h || 0) + 2;
      if (kural('elmali')) q.K = 2;
      if (Y('sefer3')) {
        q.r = (q.r || 0) + 2;
        q.h = (q.h || 0) + 1;
      }
      if (Y('sema2')) q.n = (q.n || 0) + 1;
      if (Y('seferA')) q.n = (q.n || 0) + 2;
      if (Y('sema4')) q.C = (q.C || 0) + 1;
      if (OZ('hurufi', 'b')) q.n = (q.n || 0) + 1;
      if (OZ('hurufi', 4)) {
        q.tf = -2;
        q.s = (q.s || 0) - 1;
      }
      if (OZ('nefirci', 4)) {
        q.y = 1;
        q.is = 1;
      }
      if (Y('sofra5')) {
        const n = Object.keys(S.yapi).length;
        q.r = (q.r || 0) + Math.min(4, n);
        if (n > 2) q.s = (q.s || 0) - 1;
      }
      for (const n of S.tk) for (const a in ESYALAR[n]?.[5] || {}) q[a] = (q[a] || 0) + ESYALAR[n][5][a];
      L.push(...uygula(q).map(x => ['Bu diyardan, üstündekilerden ve ağacından: ' + x[0], x[1]]));
    }
    if (rut('o', 3)) {
      const b = SATILIR.filter(i => S.mulk[i] === 'bey');
      if (b.length) {
        const i = rast(b);
        S.mulk[i] = 'ortak';
        L.push(['Birlik ' + adi(i) + ' köyünü beyden aldı', 0]);
      }
    }
    if (rut('o', 4) && S.r > 5) {
      const f = S.r - 5;
      S.r = 5;
      L.push([`Fazla ${f} Rızık sofraya gitti`, 0], ...uygula({ y: 1 }));
    }
    return L;
  }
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
    const n = 3 + 2 * Y('sefer4');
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
    sizZor = (w, y) => (w === 'emin' ? 8 : y > 0 ? 7 : 9);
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
      soz = ` Zarlar ${a} ve ${b}, Dil ${g}. Toplam ${top}, gereken ${d}.${top < d && ok ? ' Ama zarlar çift, ebced tuttu.' : ''}`;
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
      if (S.adim !== an || S.f !== 'zar') return;
      if (AZ) ses(tuttu ? 'tuttu' : 'olmadi');
      isSonu();
      const t = $('tahta').querySelector('.ytas.' + w);
      if (!t || AZ) return;
      t.classList.add(tuttu ? 'kandi' : 'uyandi');
      setTimeout(() => t.classList.remove('kandi', 'uyandi'), 2600);
      if (tuttu && ne !== 'adak')
        duman(NOKTALAR[S.kon], NOKTALAR[w === 'izci' ? halkaY(S.kon, 4 * y) : (S.emin?.h[0] ?? S.kon)]);
    });
  }
  // KIRMIZI BAYRAK: beyin yerinde, devirde bir kez, konaktaki bir işin yerine. Halk hazırsa açılır: İsyan 5 ya da Yoldaş 4
  const bayrakVar = () =>
      (!asil || egIzin.includes('bayrak')) &&
      !!S.kon &&
      S.mulk[S.kon] === 'bey' &&
      (S.isy >= 5 || S.y >= 4) &&
      kez('bayrak', 1),
    bayrakZor = q => q.zor + zorN() - (gonul() >= 3 ? 1 : 0) - (Y('sath3') ? 3 : 0),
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
      `${ok ? q.tuttu : q.kac} Zarlar ${a} ve ${b}, ${HUY[q.huy]} ${g}. Toplam ${top}, gereken ${d}.${top < d && ok ? ' Ama zarlar çift, ebced tuttu.' : ''} ${sonucYaz(c)}`.trim();
    S.gun.unshift(`${yer}: bayrağın hesabı ${ok ? 'soruldu' : 'sorulamadı'}`);
    kayit();
    const an = S.adim;
    yuruyor = 1;
    ++tur;
    const bit = () => {
      yuruyor = 0;
      if (S.adim !== an || S.f !== 'zar') return;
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
          c?.push([adi(i) + ' ortaklıktan alındı, beye verildi', 1]);
        }
      } else {
        const eb = eh.find(i => !S.mulk[i] && !S.yapi[i]),
          m = eb !== undefined ? ((S.mulk[eb] = 'bey'), [adi(eb)]) : mezat(1);
        if (m.length) c?.push([m[0] + ' mezatta satıldı', 1]);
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
  // ANADOLU HARİTASI: açılan diyarlar seçilir, kapalılar kilitli durur
  const diyarAcik = id =>
    S.gez.includes(id) || S.gez.some(b => BOLGE[b].kom.includes(id) && S.gv.bit.includes(BOLGE[b].ana));
  const acikDiyar = () => Object.keys(BOLGE).filter(id => id !== S.bol && diyarAcik(id));
  const taze = () => S.gecAd === S.adim,
    gecitte = () =>
      !yuruyor &&
      !S.ruya &&
      !taze() &&
      ((Y('mekan') && S.f === 'zar') ||
        (S.f === 'zar' && (S.kon === 0 || S.kon === DIYAR().gecit)) ||
        (S.f === 'kart' && S.kart === 'son'));
  // günün saati: her yürüyüşte bir vakit geçer, yalnız ışığı değiştirir
  const VAKIT = ['sabah', 'ogle', 'aksam', 'gece'],
    vakit = () => VAKIT[S.adim % 4];
  let anSec = '';
  function anadoluAc(id) {
    anSec = id || S.bol;
    const o = $('anadolu');
    o.hidden = false;
    anadoluCiz();
    const y = o.querySelector('.anyer.secili');
    y?.focus({ preventScroll: true });
    if (y && EN() < 620) y.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  const anadoluKapa = () => {
    $('anadolu').hidden = true;
  };
  function anadoluCiz() {
    const X = q => [(q[0] - 25.5) * 82.9, (42.4 - q[1]) * 118],
      yol = [];
    for (const a in BOLGE)
      for (const b of BOLGE[a].kom)
        if (a < b) {
          const p = X(BOLGE[a].yer),
            q = X(BOLGE[b].yer),
            ac = diyarAcik(a) && diyarAcik(b);
          yol.push(
            `<path d="M${p}Q${(p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18} ${(p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.18} ${q}" class="${ac ? 'ac' : ''}"/>`,
          );
        }
    $('an-har').innerHTML =
      `<svg viewBox="0 0 1600 800" aria-hidden="true">${yol.join('')}</svg>` +
      Object.entries(BOLGE)
        .map(([id, B]) => {
          const [x, y] = X(B.yer),
            ac = diyarAcik(id),
            bu = id === S.bol,
            bit = S.gv.bit.includes(B.ana);
          return `<button class="anyer ${ac ? '' : 'kilitli'} ${bu ? 'bura' : ''} ${id === anSec ? 'secili' : ''}" data-an="${id}" style="left:${x / 16}%;top:${y / 8}%" aria-label="${B.ad}${ac ? '' : ', kilitli'}${bu ? ', buradasın' : ''}"><i>${ac ? `<svg viewBox="-9 -9 50 50">${{ tokat: IK.tekke, sivas: IK.ziyaret, kirsehir: IK.yol, ankara: IK.kasaba, seyitgazi: IK.tekke, dersim: IK.dag, elmali: IK.koy, maras: IK.yol, antakya: IK.su, konya: IK.ziyaret }[id]}</svg>` : '<svg viewBox="0 0 32 32"><path d="M9 15v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#f3e6c8" stroke-width="4"/><path d="M6 14h20v14H6z" fill="#f3e6c8"/><circle cx="16" cy="20" r="3" fill="#2a1a18"/></svg>'}</i><b>${B.ad}</b>${bu ? '<em>Buradasın</em>' : bit ? '<em>İşi bitti</em>' : ''}</button>`;
        })
        .join('');
    const B = BOLGE[anSec],
      ac = diyarAcik(anSec),
      bu = anSec === S.bol,
      P = PIR.find(k => k.bol === anSec) || HEPSI.p_savi,
      bit = S.gv.bit.includes(B.ana),
      kim = Object.values(BOLGE).filter(b => b.kom.includes(anSec)),
      kp = gecitte();
    $('an-bil').innerHTML =
      `<div class="anpir"><svg viewBox="40 -84 220 300" aria-hidden="true">${pirSvg(P.pir[1], { bas: 1 })}</svg></div><h2>${B.ad}</h2><p>${B.tan}</p><p class="ankur"><b>Buranın kuralı</b> ${B.kural}</p><p class="anzor"><b>Zorluk</b> ${[0, 1, 2, 3].map(i => `<i class="${i <= Math.min(3, zorN(B)) ? 'dolu' : ''}"></i>`).join('')} ${zorN(B) ? `Zarlar ${zorN(B)} zor, Şüphe ${Math.min(3, zorN(B))}’${NIN[Math.min(3, zorN(B))]} altına inmez` : 'Zarlar olağan'}, ${B.bey} yer beyin</p><div class="antop">${B.top.map(t => `<span style="--t:${TOPLULUK[t][3]}">${TOPLULUK[t][0]} <i>${'●'.repeat(Math.min(elE(), S.top?.[t] || 0))}${'○'.repeat(Math.max(0, elE() - (S.top?.[t] || 0)))}</i></span>`).join('')}</div><p><b>Ana iş</b> ${bit ? GOREV[B.ana].ad + ', bitti' : ac ? GOREV[B.ana].ad : 'Oraya varınca öğrenirsin'}. <b>Pir</b> ${P.pir[0]}</p>${bu ? '<p class="annot">Şimdi buradasın.</p>' : !ac ? `<p class="annot kil">Kilitli. Önce ${kim.map(b => b.ad + ' diyarının ana işini, “' + GOREV[b.ana].ad + '”').join(' ya da ')} bitir.</p>` : kp ? `<button class="ana" data-git="${anSec}">${S.gez.includes(anSec) ? 'Geri dön' : 'Yola düş'}: ${B.ad}<small>${S.gez.includes(anSec) ? (Y('seferB') ? 'Azığın yeter' : 'Yol 2 Rızık götürür') : Y('seferB') ? 'Rızık +5, Şüphe −3' : 'Rızık +2, Şüphe −1'}</small></button>` : taze() ? '<p class="annot">Yol açık. Ama daha yeni geldin, önce biraz yürü.</p>' : `<p class="annot">Yol açık. Çıkmak için ${adi(0)} ya da ${adi(DIYAR().gecit)} durağında ol.</p>`}`;
  }
  function yilDon() {
    Object.assign(S, {
      d: 1,
      yd: 0,
      kon: 0,
      zar: [],
      yapt: [],
      ruyad: 0,
      ilk: null,
      tefn: 0,
      isyn: 0,
      nef: 0,
      kart: '',
      f: 'zar',
      yedi: {},
      hed: {},
      yil: S.yil + 1,
    });
    if (S.pir) S.pir.d = 0;
    const c = uygula({ s: 1, r: 1 }),
      m = mezat(1);
    S.gun.unshift(`${S.yil}: ${DIYAR().ad} diyarında bir yıl daha`);
    S.hv = null;
    S.not =
      'Kar yeniden yağdı, sen gitmedin. ' +
      c.map(x => x[0]).join(', ') +
      (m.length ? `. ${m[0]} beye satıldı.` : '.') +
      (S.zrl !== 0 && S.zrl !== 2 && S.yil === 1521 && !S.znd
        ? ' Adın artık defterde: bundan sonra yakalanırsan kaleden çıkış yok.'
        : '');
    bitti();
    eski = null;
    kayit();
    gecis(() => {
      ciz(1);
      ses('kart');
    });
  }
  // Yeni diyara ilk varış: hesap da haritadaki yazı da buradan. Yeni diyarın Şüphe tabanı yüksekse Şüphe oraya doğru en çok VARIS_SUP çıkar
  const VARIS_SUP = 2;
  const ilkVaris = B => ({
    r: Math.min(10, S.r + 2 + 3 * Y('seferB')),
    s: Math.max(Math.min(supTaban(B), S.s + VARIS_SUP), S.s - 1 - 2 * Y('seferB')),
  });
  const varisYaz = B => {
    const v = ilkVaris(B),
      L = [
        ['Rızık', v.r - S.r],
        ['Şüphe', v.s - S.s],
      ].filter(q => q[1]);
    return L.length ? 'İlk varışta ' + L.map(q => q[0] + ' ' + isaret(q[1])).join(', ') + '.' : '';
  };
  function bolGec(id) {
    if (!gecitte() || !diyarAcik(id) || id === S.bol) return;
    const ilk = !S.gez.includes(id),
      B = BOLGE[id],
      eskiAd = DIYAR().ad;
    S.bolge[S.bol] = { mulk: S.mulk, yapi: S.yapi, gon: S.gon, yedi: {}, hed: {} };
    const b = S.bolge[id] || { mulk: {}, yapi: {}, gon: {}, yedi: {}, hed: {} };
    Object.assign(S, b);
    Object.assign(S, {
      bol: id,
      emin: null,
      izci: null,
      yd: 0,
      tay: 0,
      onc: '',
      kon: 0,
      d: 1,
      zar: [],
      yapt: [],
      hv: null,
      hvd: S.adim,
      tef: Math.floor(S.tef / 2),
      tefn: 0,
      isy: 0,
      isyn: 0,
      ilk: null,
      ruyad: 0,
      ruya: null,
      sira: [],
      nef: 0,
      bekle: null,
      yil: S.yil + 1,
      gecAd: S.adim,
      r: Y('seferB') ? S.r : Math.max(1, S.r - 2),
      ...(ilk ? ilkVaris(B) : {}),
    });
    if (S.pir) S.pir.d = 0;
    delete S.iz.kadi;
    if (ilk) S.gez = [...S.gez, id];
    bolgeKur(id);
    mezat(ilk ? B.bey : kural('dersim') ? 1 : 2);
    S.gun.unshift(`${S.yil}: ${eskiAd} geride kaldı, ${B.ad} diyarına vardın`);
    S.not = ilk
      ? ''
      : `Geri döndün, ${Y('seferB') ? 'azığın yetti' : 'yol 2 Rızık götürdü'}. Kurdukların yerinde, beyler de boş durmamış.`;
    S.not = (
      S.not +
      (S.zrl !== 0 && S.zrl !== 2 && S.yil === 1521 && !S.znd
        ? ' Adın artık defterde: bundan sonra yakalanırsan kaleden çıkış yok.'
        : '')
    ).trim();
    if (ilk && HEPSI[id + '_var']) {
      S.kart = id + '_var';
      S.f = 'kart';
      gordum(S.kart);
    } else {
      S.kart = '';
      S.f = 'zar';
    }
    anadoluKapa();
    eski = null;
    kayit();
    gecis(() => {
      ciz(1);
      ses('nefir');
    });
  }
  // AĞAÇ EKRANI
  let agSec = '',
    agSek = 'oz';
  // İki sekme: dervişin kendi ağacı ve ortak Yol ağacı. Kök ikisinde de durur. Eğitimde yalnız ortak ağaç görünür
  const agOz = () => agSek === 'oz' && !asil,
    agIdler = () => (agOz() ? [...OZAGAC.idler(S.tip), 'kok'] : Object.keys(AGAC)),
    agResim = (ek = '') => `gorseller/agac${agOz() ? '_' + S.tip : ''}${ek}.webp`;
  function agSekme(s) {
    if (agOynuyor || agSek === s) return;
    agSek = s;
    agSec = agIdler().find(dalAcik) || agIdler()[0];
    ses('tik');
    agacCiz();
  }
  function agacAc(id) {
    if (S.f === 'yeni' || yuruyor || agOynuyor) return;
    if (!agIdler().includes(id || agSec)) agSec = agIdler().find(dalAcik) || agIdler()[0];
    else if (id) agSec = id;
    $('agac').hidden = false;
    agacCiz();
    const y = $('agac').querySelector('.dugum.secili');
    if (y && EN() < 620) y.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  let agOynuyor = 0;
  // Düğüm çiçeği: kapalıyken tomurcuk, açılınca taç yapraklar yayılır
  const CICEK = (n, r, ic) =>
      Array.from(
        { length: n },
        (_, i) =>
          `<path transform="rotate(${(i * 360) / n})" d="M-${ic} -19Q-${ic + 3.5}-${r - 7} 0-${r} ${ic + 3.5}-${r - 7} ${ic} -19z"/>`,
      ).join(''),
    dugumSvg = id => {
      const m = meyve(id) || AGAC[id][3] === 'tac';
      return `<svg class="dsv" viewBox="-40 -40 80 80" aria-hidden="true"><g class="tacy" fill="var(--a)" stroke="#2a1a18" stroke-width="1.700" stroke-linejoin="round">${CICEK(m ? 14 : CIFT[id] ? 8 : 10, m ? 39 : 36, m ? 4 : 5)}</g><circle class="hal" r="25"/><circle class="yuv" r="22.500"/><svg class="smg" x="-17.500" y="-17.500" width="35" height="35" viewBox="0 0 48 48"><g stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" fill="none">${AGAC[id][8]}</g></svg></svg>`;
    };
  const YARIC = id => (AGAC[id][3] === 'tac' ? 125 : meyve(id) ? 150 : id === 'kok' ? 0 : CIFT[id] ? 78 : 98),
    agDurum = id => (Y(id) ? 'acik' : dalAcik(id) ? 'hazir' : CIFT[id] && Y(CIFT[id]) ? 'kuru' : 'kapali');
  function agacCiz() {
    const H = $('ag-har'),
      IDL = agIdler();
    if (!IDL.includes(agSec)) agSec = IDL.find(dalAcik) || IDL[0];
    H.style.backgroundImage = `url(${agResim()})`;
    H.classList.toggle('ozag', agOz());
    $('ag-bas').textContent = asil ? 'Yol ağacı' : 'Ağaçların';
    $('ag-acik').textContent = agOz()
      ? `Yalnız ${TIP[S.tip][0]} yürürken açılır, başka dervişin ağacı başkadır.`
      : 'Dal gövdeden uca doğru açılır. Çatalda iki tomurcuktan birini seçersin.';
    $('ag-sek').hidden = !!asil;
    $('ag-sek').innerHTML = [
      ['oz', OZAGAC.ad(S.tip)],
      ['ortak', 'Yol ağacı'],
    ]
      .map(
        ([i, ad]) =>
          `<button role="tab" data-agsek="${i}" aria-selected="${i === (agOz() ? 'oz' : 'ortak')}">${ad}</button>`,
      )
      .join('');
    H.innerHTML =
      `<svg class="agys" viewBox="0 0 1500 960" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="agyg"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="agym" maskUnits="userSpaceOnUse" x="0" y="0" width="1500" height="960">${IDL.filter(
        Y,
      )
        .map(
          id =>
            `<circle data-y="${id}" cx="${AGAC[id][4] * 1.5}" cy="${AGAC[id][5] * 1.5}" r="${YARIC(id)}" fill="url(#agyg)"/>`,
        )
        .join(
          '',
        )}</mask></defs><image href="${agResim('_yesil')}" width="1500" height="960" preserveAspectRatio="none" mask="url(#agym)"/><g id="ag-oz"></g></svg>` +
      IDL.map(id => {
        const a = AGAC[id],
          u = agDurum(id);
        return `<button class="dugum ${u} ${id === agSec ? 'secili' : ''} ${a[3]}${meyve(id) ? ' meyve' : ''}${CIFT[id] ? ' cift' : ''}" data-dal="${id}" style="left:${a[4] / 10}%;top:${a[5] / 6.4}%;--t:${DAL[a[3]][1]};--a:${DAL[a[3]][2]}" aria-label="${a[0]}, ${{ acik: 'açık', hazir: 'açılabilir', kuru: 'öteki tomurcuk açık', kapali: 'kapalı' }[u]}">${dugumSvg(id)}<b>${a[0]}</b></button>`;
      }).join('');
    const a = AGAC[agSec],
      bd = dalBedel(agSec),
      D = DAL[a[3]],
      eks = a[6].filter(i => !Y(i)).map(i => AGAC[i][0]),
      sr = a[7] && !sartVar(agSec) ? a[7][1] : '',
      yer = S.f !== 'son' && S.f !== 'bedel',
      es = CIFT[agSec],
      asi = es && Y(es);
    $('ag-bil').innerHTML =
      `<p class="agmk"><b>${S.mk}. makam</b><span class="fx"><i style="width:${(S.fx / fxUst()) * 100}%"></i></span>Feyz ${S.fx}/${fxUst()}, <b>${S.hm} Himmet</b><br>${(q => (q < PORTRE.length ? `Suretin ${SURET[q] + (S.sm || 0)}. makamda değişir` : 'Suretin çözüldü, bir ışık kaldı'))(suretUst(mkD()) + 1)}<br>${S.mk < DUSMK ? `Uyku kapısı ${DUSMK}. makamda açılır` : 'Uyku kapısı açık'}<br>${UNSOZ[un()] || `Adın ${zrl()[3]}. makamda duyulmaya başlar, zarlar zorlaşır`}</p><div class="agb" style="--t:${D[1]}"><i>${DALSIMGE(agSec)}</i><div><small>${D[0]}${es ? ', çatal' : meyve(agSec) ? ', dalın meyvesi' : agSec === 'kok' ? ', ' + TIP[S.tip][0] : ''}</small><h2>${a[0]}</h2></div></div><p class="agne">${a[1]}</p><p class="agsz">“${a[2]}”</p>${es && !asi && !Y(agSec) ? `<p class="agca">Çatalda iki tomurcuk var, yalnız biri açık durur. Öteki: <b>${AGAC[es][0]}</b>, ${AGAC[es][1].replace(/^[A-ZÇĞİÖŞÜ]/, x => x.toLocaleLowerCase('tr'))}.</p>` : ''}${agSec === 'kok' ? '<p class="agca">Kökteki güç dervişine göredir. Don değiştirirsen kök açık kalır, gücü yeni dervişinkine döner.</p>' : ''}${Y(agSec) ? '<p class="annot">Bu dal açık, gücü seninle.</p>' : eks.length || sr ? `<p class="annot kil">${eks.length ? 'Önce şunu aç: ' + eks.join(', ') + '. ' : ''}${sr ? sr + '.' : ''}</p>` : S.hm < bd ? `<p class="annot">${bd} Himmet ister. Kart oynadıkça Feyz birikir, her makam bir Himmet verir.</p>` : `${asi ? `<p class="agca">Şu an <b>${AGAC[es][0]}</b> açık. Aşılarsan o kurur, bu açılır.</p>` : ''}<button class="ana" data-dalac="${agSec}" ${yer ? '' : 'disabled'}>${asi ? 'Buraya aşıla' : agSec === 'kok' ? 'Kökü uyandır' : 'Bu dalı aç'}<small>${bd} Himmet, sende ${S.hm} var</small></button>`}<p class="agno">Feyz her olaydan gelir. Tutan zar, pir, mevsim olayı, rütbe ve biten iş daha çok verir. ${agOz() ? 'Kendi hikâyelerinin her bölümü de bir Himmet verir. Başka donda doğarsan bu ağaca verdiğin Himmet sana geri döner.' : 'Başka donda doğsan da bu ağaç seninle kalır. Himmet her dala yetmez, yolunu seç.'}</p>`;
  }
  // DAL AÇILIŞI: özsu kökten yürür, tomurcuk çatlar, çevresi yeşerir, yeni açılabilenler uyanır
  const AZbekle = ms => new Promise(r => setTimeout(r, ms));
  async function agacAn(id, eski) {
    const H = $('ag-har'),
      h = H.querySelectorAll('.dugum.hazir'),
      onceki = new Set([...h].map(b => b.dataset.dal)),
      bit = () => {
        agSec = id;
        agacCiz();
      };
    ses('tik');
    if (AZ || $('agac').hidden || !H.querySelector('.agys')) {
      bit();
      ses('tuttu');
      return;
    }
    agOynuyor = 1;
    H.classList.add('oynuyor');
    const d = H.querySelector(`[data-dal="${id}"]`),
      pt = AGYOL[id].split(' ').map(q => q.split(',').map(Number)),
      oz = $('ag-oz');
    $('ag-bil').querySelector('.ana')?.setAttribute('disabled', '');
    try {
      if (EN() < 960) d.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
      if (eski) {
        const y = H.querySelector(`[data-y="${eski}"]`),
          e = H.querySelector(`[data-dal="${eski}"]`);
        e.classList.remove('acik');
        e.classList.add('kuru', 'solan');
        y && canlaR(y, +y.getAttribute('r'), 0, 600);
        await AZbekle(420);
      }
      const yol = 'M' + pt.map(q => q.join(' ')).join('L');
      oz.innerHTML = `<path d="${yol}" class="oz1"/><path d="${yol}" class="oz2"/><g class="ozb"><circle r="24" fill="#ffe08a" opacity=".45"/><circle r="12" fill="#fff8dc"/></g>`;
      const p = oz.querySelector('.oz1'),
        L = p.getTotalLength(),
        bas = oz.querySelector('.ozb'),
        sure = Math.max(620, Math.min(1500, L * 1.15));
      ses('cerag');
      for (const x of oz.querySelectorAll('path')) {
        x.style.strokeDasharray = L;
        x.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
          duration: sure,
          easing: 'cubic-bezier(.45,.05,.4,1)',
          fill: 'both',
        });
      }
      await new Promise(r => {
        const t0 = performance.now(),
          k = t => {
            const u = Math.min(1, (t - t0) / sure),
              v = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u),
              q = p.getPointAtLength(L * v);
            bas.setAttribute('transform', `translate(${q.x} ${q.y})`);
            if (u < 1 && bas.isConnected && !document.hidden) requestAnimationFrame(k);
            else r();
          };
        requestAnimationFrame(k);
        setTimeout(r, sure + 300);
      });
      bas.remove();
      d.className = d.className.replace(/hazir|kuru|kapali/, 'acik') + ' patla';
      ses(id === 'kok' || meyve(id) || AGAC[id][3] === 'tac' ? 'pir' : 'tuttu');
      const m = H.querySelector('mask'),
        c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', AGAC[id][4] * 1.5);
      c.setAttribute('cy', AGAC[id][5] * 1.5);
      c.setAttribute('fill', 'url(#agyg)');
      c.setAttribute('r', 0);
      m.append(c);
      canlaR(c, 0, YARIC(id), 1000);
      const [x, y] = CANLI.orta(d);
      CANLI.kivilcim(x, y, 26, 240);
      yaprakSac(H, d, DAL[AGAC[id][3]], meyve(id) ? 22 : 14);
      oz.querySelectorAll('path').forEach(q =>
        q.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 250, fill: 'both' }),
      );
      await AZbekle(1050);
    } finally {
      agOynuyor = 0;
      H.classList.remove('oynuyor');
      bit();
    }
    const yeni = [...H.querySelectorAll('.dugum.hazir')].filter(b => !onceki.has(b.dataset.dal));
    yeni.forEach((b, i) => {
      b.style.animationDelay = i * 0.12 + 's';
      b.classList.add('uyan');
    });
    if (yeni.length) ses('kart');
    $('ag-bil').querySelector('.agb')?.classList.add('agyan');
  }
  function canlaR(c, a, b, ms) {
    const t0 = performance.now();
    (function k(t) {
      const u = Math.min(1, Math.max(0, (t - t0) / ms)),
        v = 1 - Math.pow(1 - u, 3);
      c.setAttribute('r', (a + (b - a) * v).toFixed(1));
      if (u < 1 && c.isConnected) requestAnimationFrame(k);
    })(t0);
  }
  function yaprakSac(H, d, D, n) {
    for (let i = 0; i < n; i++) {
      const y = document.createElement('i'),
        a = Math.random() * 6.283,
        u = 46 + Math.random() * 78,
        b = 9 + Math.random() * 9;
      y.className = 'ucy';
      y.style.cssText = `left:${d.style.left};top:${d.style.top};width:${b * 1.7}px;height:${b}px;background:${i % 3 ? D[2] : D[1]}`;
      H.append(y);
      const X = Math.cos(a) * u,
        Z = Math.sin(a) * u - 22,
        r = Math.random() * 360;
      y.animate(
        [
          { transform: `translate(-50%,-50%) rotate(${r}deg) scale(.2)`, opacity: 1 },
          {
            transform: `translate(calc(-50% + ${X}px),calc(-50% + ${Z}px)) rotate(${r + 160}deg) scale(1)`,
            opacity: 1,
            offset: 0.45,
          },
          {
            transform: `translate(calc(-50% + ${X * 1.25}px),calc(-50% + ${Z + 95}px)) rotate(${r + 420}deg) scale(.8)`,
            opacity: 0,
          },
        ],
        { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' },
      ).onfinish = () => y.remove();
    }
  }
  function dalAc(id) {
    const es = CIFT[id],
      asi = es && Y(es) && AGAC[id][6].every(Y);
    if ((!dalAcik(id) && !asi) || S.hm < dalBedel(id) || S.f === 'son' || S.f === 'bedel' || agOynuyor) return;
    S.hm -= dalBedel(id);
    S.yt = [...S.yt.filter(x => x !== es || !asi), id];
    if (id === 'sema2' || id === 'hurufi_b') S.nf = Math.min(NFM(), S.nf + 1);
    if (id === 'sema3' && !S.p) uygula({ p: 'geyik' });
    {
      const ag = OZAGAC.hepsi.includes(id) ? OZAGAC.ad(S.tip) : 'Yol ağacı';
      S.gun.unshift(asi ? `${ag}: ${AGAC[es][0]} kurudu, ${AGAC[id][0]} açıldı` : ag + ': ' + AGAC[id][0] + ' açıldı');
    }
    S.nf = Math.min(S.nf, NFM());
    kayit();
    ciz();
    agacAn(id, asi ? es : '');
  }
  // Rütbe yükseldikçe yolun kendi olayları daha sık çıkar
  const yolAday = () => KARTLAR.rutbe.filter(k => rut(...k.yol) && !S.gk[k.id]);
  function yolKarti() {
    const t = S.rut.g + S.rut.t + S.rut.o;
    return t && yolAday().length && Math.random() < Math.min(0.38, 0.1 + 0.07 * t);
  }
  // KENDİ HİKÂYEN: her dervişin iki hikâyesi var, üçer bölüm. Hiç görmediğin öne geçer. S.hik: {n: hangi hikâye, b: sıradaki bölüm, s: verdiğin cevaplar, ad: son bölümün yürüyüşü}
  const azGor = L => {
      const p = k => (GOR[k.id] || 0) + Math.random() * 0.5;
      return [...L].map(k => [p(k), k]).sort((a, b) => a[0] - b[0])[0]?.[1];
    },
    hikAra = (n, en) => n >= en || Math.random() < 0.4;
  // ESKİ DERVİŞİN GÖLGESİ: başka donda doğunca halk önceki ömrünün işlerini sana sorar.
  // S.glg: {ad, tip, yol: en çok yürüdüğü yol, yer: {diyar: {konak: yapı ya da 'ortak'}}, men: [kitabından cümleler], d: devir, n, a: son yürüyüş}
  function golgeKur(e) {
    const yer = {},
      at = (b, q) => {
        for (const i in q?.mulk) if (q.mulk[i] === 'ortak') (yer[b] ??= {})[i] = 'ortak';
        for (const i in q?.yapi) (yer[b] ??= {})[i] = q.yapi[i];
      };
    for (const b in e.bolge) at(b, e.bolge[b]);
    at(e.bol, e);
    const men = (e.men || [])
      .filter(q => !/^(yp|gl_|ny|ret)/.test(q.k))
      .map(q => window.MENAKIB?.cumle(q, 'bir derviş'))
      .filter(t => t && t.length < 130 && !t.includes('{'));
    return {
      ad: e.ad,
      tip: e.tip,
      son: e.son,
      yol: ['g', 't', 'o'].sort((a, b) => e[b] - e[a])[0],
      yer,
      men: men.sort(() => Math.random() - 0.5).slice(0, 4),
      n: 0,
      a: 0,
    };
  }
  function golgeSec() {
    if (!S.don) return 0;
    // Bu özellikten önce doğmuş donlar: kimin gölgesi olduğu bilinmez, izi yine durur
    const G = (S.glg ??= { tip: S.onk?.tip || '', yol: '', yer: {}, men: [], n: 0, a: 0 }),
      dv = devirK() + S.bol;
    if (S.adim < 4 || (G.a && S.adim - G.a < 6)) return 0;
    if (G.d === dv && G.n > 1) return 0;
    const y = G.yer[S.bol]?.[S.kon],
      duruyor = y && (y === 'ortak' ? S.mulk[S.kon] === 'ortak' : S.yapi[S.kon] === y),
      L = KARTLAR.golge.filter(k => !S.gk[k.id]),
      yerli = duruyor ? L.filter(k => (y === 'ortak' ? k.ort : k.yp === y)) : [];
    // Yolu zindanda ya da açlıkta biten ömrün kendi kırık olayları var, öteki izlerden önce çıkar
    const bitis = G.son || S.onk?.son,
      kirik = yerli.length ? [] : L.filter(k => k.son?.includes(bitis));
    if (Math.random() > (yerli.length ? 0.6 : kirik.length ? 0.3 : 0.16)) return 0;
    const A = yerli.length
      ? yerli
      : kirik.length && Math.random() < 0.7
        ? kirik
        : L.filter(k => !k.son && !k.yp && !k.ort && (!k.yolu || k.yolu === G.yol) && (!k.menk || G.men.length));
    if (!A.length) return 0;
    G.n = G.d === dv ? G.n + 1 : 1;
    G.d = dv;
    G.a = S.adim;
    S.kart = rast(A).id;
    return 1;
  }
  const buyuk1 = t => t.charAt(0).toLocaleUpperCase('tr') + t.slice(1);
  function ozSec() {
    const a = S.adim;
    S.hikb ??= [];
    if (S.onk && a >= 3 && (a >= 8 || Math.random() < 0.5)) {
      const k = KARTLAR.onceki.find(k => k.id === 'on_' + S.onk.tip);
      if (k && !S.gk[k.id]) {
        S.kart = k.id;
        return 1;
      }
    }
    if (golgeSec()) return 1;
    if (S.hik) {
      if (a - S.hik.ad < 3 || !hikAra(a - S.hik.ad, 6)) return 0;
    } else {
      const son = S.hikad || 0;
      if (S.hikb.length > 1 || (S.hikb.length ? a - son < 12 : a < 4) || !hikAra(S.hikb.length ? a - son - 8 : a, 7))
        return 0;
      const k = azGor(KARTLAR.ozhik.filter(k => k.tip === S.tip && !k.hik[2] && !S.hikb.includes(k.hik[1])));
      if (!k) return 0;
      S.hik = { n: k.hik[1], b: 0, s: [], ad: a };
    }
    S.kart = `hk_${S.tip}${S.hik.n + 1}${S.hik.b + 1}`;
    return 1;
  }
  // Bölüm bitince: Himmet, biraz Feyz, ve sonraki konakta kendi düşün
  function hikYurut(k, i, L) {
    if (!k.hik || !S.hik || prova) return;
    const h = S.hik;
    h.s.push(i);
    h.b++;
    h.ad = S.adim;
    acKapi('agac');
    S.hm++;
    L.push([h.b > 2 ? 'Hikâyen tamam: bir Himmet' : 'Kendi yolundan bir Himmet', 0]);
    if (h.b > 2) {
      S.hikb = [...S.hikb, h.n];
      S.hikad = S.adim;
      S.hik = null;
      S.gun.unshift('Hikâyen tamamlandı: ' + k.b);
    } else S.dusb = S.adim;
  }
  // Kendi düşlerin: hikâyenin ilk iki bölümünden sonra kendiliğinden gelir, Heyhat Sahrası’nda da fazladan bir kapıdır
  const ozDusSec = () => azGor(KARTLAR.ozruya.filter(k => k.tip === S.tip && !(S.dusg ??= []).includes(k.id)));
  function ozDus() {
    if (asil || S.f !== 'zar' || !S.dusb || S.adim <= S.dusb || !S.kon) return;
    S.dusb = 0;
    const k = ozDusSec();
    if (!k) return;
    S.ruya = { n: 0, kap: [], tek: 1 };
    S.kart = k.id;
    S.dusg.push(k.id);
    gordum(k.id);
    S.f = 'kart';
    S.not = 'Konakta gözün daldı. Bu düş kimsenin değil, senin.';
  }
  const ozMetin = t =>
      t
        .replace(/\{ben\}/g, () => esc(S.ad || 'Üryan'))
        .replace(/\{ad\}/g, () => esc(S.onk?.ad || 'Bir derviş'))
        .replace(/\{son\}/g, () => ONCEKI_SON[S.onk?.son] || ONCEKI_SON._)
        .replace(/\{(eski|Eski|Eskinin)\}/g, (m, a) => {
          const [t, in_] = IZLER.kim(S.glg?.tip);
          return a === 'eski' ? t : buyuk1(a === 'Eski' ? t : in_);
        })
        .replace(/\{menkibe\}/g, () => esc(S.glg?.men?.[0] || '')),
    ozGiris = k => (k.on && S.hik?.s.length ? (k.on[S.hik.s.at(-1)] || '') + ' ' : '');
  const ozEtiket = k => {
    const t = k.hik
      ? `Kendi hikâyen, ${k.hik[2] + 1}/3`
      : k.oz
        ? 'Kendi düşün'
        : k.glg
          ? 'Eski dervişin gölgesi'
          : KARTLAR.onceki.includes(k)
            ? 'Önceki yolculuğundan bir iz'
            : FASIL.etiket(k)
              ? FASIL.etiket(k)
              : k.kay || k.ozl
                ? esc(HATIRA.etiket(k))
                : KARTLAR.sinif.includes(k)
                  ? `Yalnız ${TIP[k.tip][0]} yaşar`
                  : '';
    return t ? `<p class="ozet">${t}</p>` : '';
  };
  // Kendi ağacının konağa varınca işleyen güçleri
  function ozVaris() {
    const y = KARELER[S.kon][1],
      T = [],
      ver = (a, n, e, t) => {
        if (!kez(a, n)) return;
        const c = uygula(e);
        if (c.length) {
          kezSay(a);
          T.push(`${t}: ${c.map(x => x[0]).join(', ')}.`);
        }
      };
    if (OZ('meczup', 1) && ['dag', 'su'].includes(y)) ver('tas', 3, { h: 1 }, 'Taşla konuştun');
    if (OZ('sair', 3) && ['pazar', 'kasaba'].includes(y)) ver('han', 2, { r: 1 }, 'Bir beyit, bir çorba');
    if (OZ('baci', 4) && y === 'koy') ver('sakla', 3, { s: -1 }, 'Kapı arkandan kapandı');
    if (OZ('ayici', 2) && y === 'dag') ver('bal', 3, { r: 1 }, 'Bal buldunuz');
    return T;
  }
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
        if (y.length && S.dost.length < 3 && (!S.tanis.length || Math.random() < 0.24)) {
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
        ? [
            [
              'Yedi diyarın dumanını birleştir',
              'yedi',
              yd >= 7,
              `Yedi diyarın ana işini ister, sende ${yd}. Sessiz son`,
            ],
          ]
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
        return {
          y: v + ' onlarda kalsın',
          e: { at: v },
          t: `Bedeli: ${v} artık başkasının duvarında.`,
          n: v + ' gider',
        };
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
      return sonuclan(k, k.c[q.i], q.e, q.t + ' ' + b.t, b.e);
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
    const k = devirK_(S.onc);
    S = { ...JSON.parse(S.onc), zmn: k, onc: '' };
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
    if (k.cat)
      S.sonuc.m = HATIRA.taraf(k, k.c.indexOf(c), S.sonuc.ok).filter(m => dostum(m[0]) && !(c.ara && S.sonuc.y));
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
    hikYurut(k, k.c.indexOf(c), L);
    window.MENAKIB?.kart(k, k.c.indexOf(c), S.sonuc.ok, e);
    FASIL.secildi(k, k.c.indexOf(c), S.sonuc.ok);
    if (k.id !== 'niyet') HATIRA.secildi(k, k.c.indexOf(c), e, S.sonuc.ok, L);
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
        ...uygula({ r: 2 + (tak('Şaban’ın kesesi') ? 2 : 0) + (S.nasip === 'azik' ? 2 : 0) }).map(x => [
          'Zaviye sofrası, ' + x[0],
          0,
        ]),
        ...uygula({ n: 1, C: 1 }),
        ...devirRutbe(),
      );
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
    goster(c[0], zarli);
  }
  // DEYİŞ: tutan bir karşılaşma kulağında bir dize bırakabilir. Uzun süre dize gelmezse kendiliğinden gelir
  function dizeKal(k, e) {
    delete S.sonuc.dz;
    S.diz ??= [];
    if (
      prova ||
      asil ||
      k.dus ||
      k.esik ||
      S.kart === 'son' ||
      S.sonuc.ok === false ||
      S.adim < 3 ||
      S.diz.length >= DEYIS.EN
    )
      return;
    if (
      !k.pir &&
      S.adim - (S.dizad || 0) < 5 &&
      Math.random() > 0.36 &&
      !(OZ('sair', 1) && S.sonuc.ok && S.sonuc.h === 'dil')
    )
      return;
    const i = DEYIS.sec(S.diz, k, e, S.sonuc.ton);
    if (i < 0) return;
    S.diz.push(i);
    S.dizad = S.adim;
    S.sonuc.dz = i;
  }
  // DEYİŞLE ARA BULMAK: iki yoldaşın kavgasında, üç dizeyle. Tutmazsa kavga masada kalır, yine birini seçersin
  const araHuy = () => (guc('cezbe') > guc('dil') ? 'cezbe' : 'dil');
  function araBul(i) {
    const k = HEPSI[S.kart],
      an = S.adim + S.kart;
    DEYIS.ac({
      ad: S.ad,
      elde: [...S.diz],
      b: 'Aralarına bir deyiş koy',
      x: `${k.cat.map(d => DOST_[d].kisa).join(' ile ')} seni dinleyecek.`,
      yuz: k.cat.map(d => yuzCiz(d)),
      ne: L => `${HUY[araHuy()]} zarı, gereken ${IZLER.araZor(L)}. Tutma şansı %${sans(araHuy(), IZLER.araZor(L))}`,
      dugme: L => `Söyle, şans %${sans(araHuy(), IZLER.araZor(L))}`,
      soyle(L, d) {
        if (S.f !== 'kart' || S.adim + S.kart !== an || !acikMi(k.c[i]) || !L.every(j => S.diz.includes(j))) return;
        yuruyor = 1;
        ++tur;
        // zar sahneden önce atılır: sahne sonunu bilsin diye. Oyuncu zarı sahnenin içinde görür
        const z = [zar(), zar()],
          son = gor => {
            yuruyor = 0;
            if (S.f === 'kart' && S.adim + S.kart === an) araSon(k, i, L, d, z, gor);
          };
        if (AZ) return DEYIS.soyle(d, L, () => son(0));
        const R = araHesap(L, z);
        SES.kis?.(0.2);
        SES.deyis?.();
        ANLAR.ara(
          {
            tip: S.tip,
            tk: S.tk,
            iki: k.cat.map(d => (d === 'ayici' ? 'ayici_' : d)),
            dize: d,
            ton: L.map(DEYIS.ton),
            uyak: DEYIS.uyak(L),
            zar: z,
            ad: HUY[araHuy()] + ' zarı',
            oldu: R.ok || R.yarim,
            soz: R.ok
              ? 'İkisi de başını salladı.'
              : R.yarim
                ? 'İkisi de sustu. Sözleri senin göğsüne oturdu.'
                : 'Meclis dağıldı. Biri haklı çıkacak.',
          },
          () => {
            SES.kis?.(1);
            son(1);
          },
        );
      },
    });
  }
  function araHesap(L, [a, b]) {
    const h = araHuy(),
      dd = IZLER.araZor(L),
      g = guc(h),
      top = zd(a) + zd(b) + g,
      ok = top >= dd || cift(a, b);
    return { h, dd, g, top, ok, yarim: !ok && top >= dd - PAY() };
  }
  function araSon(k, i, L, d, [a, b], gor) {
    if (Y('zaman') && S.zmn !== devirK()) {
      const { onc, ...e } = S;
      S.onc = JSON.stringify(e);
    }
    const { h, dd, g, top, ok, yarim } = araHesap(L, [a, b]),
      ad = t => t.replace('{a}', DOST_[k.cat[0]].kisa).replace('{b}', DOST_[k.cat[1]].kisa),
      z = `Zarlar ${a} ve ${b}, ${HUY[h]} ${g}. Toplam ${top}, gereken ${dd}.${top < dd && ok ? ' Ama zarlar çift, ebced tuttu.' : ''}`;
    kezSay('ara');
    S.r--;
    S.diz = S.diz.filter(j => !L.includes(j));
    S.dey = [d.join(' / '), ...(S.dey || [])].slice(0, 12);
    S.zar = [a, b];
    if (ok || yarim) {
      S.sonuc = { ok: true, y: yarim, h, z };
      zarGordu = gor;
      return sonuclan(
        k,
        k.c[i],
        yarim ? { h: -1 } : k.c[i][1],
        ad(yarim ? IZLER.ARA.kil : rast(IZLER.ARA.tuttu)),
        null,
        true,
      );
    }
    S.not = ad(IZLER.ARA.olmadi) + ' ' + z;
    kayit();
    zarGoster(gor ? null : HUY[h] + ' zarı', () => {
      ses('olmadi');
      ciz(1);
    });
  }
  function deyisAc() {
    DEYIS.ac({
      ad: S.ad,
      elde: [...S.diz],
      yer: KARELER[S.kon][2] === 'kadi' ? 'kadi' : KARELER[S.kon][1],
      yaz: ({ fz, ...e }) => etkiYaz(e) + (fz ? `, Feyz +${fz}` : ''),
      soyle(L, d) {
        if (S.f !== 'zar' || S.yapt.length >= HAK() || S.yapt.includes('deyis') || !L.every(i => S.diz.includes(i)))
          return;
        S.yapt.push('deyis');
        const yer = KARELER[S.kon][2] === 'kadi' ? 'kadi' : KARELER[S.kon][1],
          c = uygula(DEYIS.etki(L, yer));
        if (OZ('sair', 2)) c.push(...uygula({ fz: 3, r: 1 }));
        S.diz = S.diz.filter(i => !L.includes(i));
        S.dey = [d.join(' / '), ...(S.dey || [])].slice(0, 12);
        S.gun.unshift(`${adi(S.kon)}: “${d[0]}…” deyişini söyledin`);
        S.not = `${DEYIS.uyak(L) ? 'Uyak tuttu, dinleyen bir daha istedi.' : rast(['Söyledin, sustular, sonra biri mırıldanmaya başladı.', 'Sen bitirdin, onlar bitirmedi. Dize artık onların.', 'Bir çocuk ezberledi bile, yanlış ama güzel.'])} ${c.map(x => x[0]).join(', ') || 'Kimseye bir şey olmadı, olsun'}.`;
        kayit();
        const an = S.adim;
        yuruyor = 1;
        DEYIS.soyle(d, L, () => {
          yuruyor = 0;
          if (S.adim === an && S.f === 'zar') isSonu();
        });
      },
    });
  }
  let zarGordu = 0; // zar kısa sahnede görüldüyse masada bir daha atılmaz
  function goster(yazi, zarli) {
    kayit();
    const z = zarli && S.sonuc.z,
      n = ++tur;
    const bit = () => {
      if (n !== tur) return;
      ciz(1);
      const o = $('orta'),
        s = SOZ.find(q => q[0].test(yazi));
      o.className = '';
      void o.offsetWidth;
      if (s) CANLI.soz(s[1]);
      if (s && /Hav|Homm|Hırr/.test(s[1])) o.className = 'hayvanca';
      else if (z) KUKLA.sonuc(S.sonuc.ok, S.sonuc.h, S.sonuc.y);
      if (S.sonuc.pa) setTimeout(() => ses('akce'), z ? 600 : 250);
      if (z) {
        ses(S.sonuc.ok ? (S.sonuc.y ? 'kart' : 'tuttu') : 'olmadi');
        if (!S.sonuc.ok) {
          $('olay').classList.add('sars');
        } else {
          const [x, y] = CANLI.orta($('olay'));
          CANLI.kivilcim(x, y - 60, 34, 330);
        }
      }
    };
    const gordu = zarGordu;
    zarGordu = 0;
    if (!z || CANLI.az || gordu) return bit();
    ses('zar');
    const zk = CANLI.zarAt($('olay'), S.zar, HUY[S.sonuc.h] + ' zarı');
    yuruyor = 1;
    beklet(2100, () => {
      zk?.remove?.();
      bit();
    });
  }
  function basla_sec(i, b) {
    if (yuruyor) return;
    if (S.kart === 'son' && S.f === 'kart' && sonKart()[i][1] === 'harita') return anadoluAc();
    if (S.kart === 'son' && S.f === 'kart' && sonKart()[i][1] === 'yil') return yilDon();
    const kap = S.kart === 'son' && !sonKart()[i][2];
    if (kap) return;
    if (S.kart === 'son' && sonKart()[i][1] === 'istanbul')
      return FINAL.ac(
        {
          ad: S.ad,
          tip: S.tip,
          tk: S.tk,
          dost: S.dost.map(d => DOST_[d.id].kisa),
          yara: S.yara?.length,
          bey: say('bey'),
          ortak: say('ortak'),
          gun: HESAPGUNU.soru(S.hgun),
        },
        (k, f) => sec(i, [k, f]),
      );
    {
      const c = S.f === 'kart' && S.kart !== 'son' && HEPSI[S.kart].c[i];
      if (c?.oyn) return oynat(c);
      if (c?.ara) return araBul(i);
      if (c?.yara && !CANLI.az) {
        yuruyor = 1;
        ++tur;
        const an = S.adim + S.kart,
          k = HEPSI[S.kart];
        return ANLAR.yara(
          {
            tip: S.tip,
            tk: S.tk,
            yara: c.yara,
            yer: ANLAR.yerli(),
            kim: KADRO.kimler(k).map(q => q.slice(1)),
            soz: c[0],
          },
          () => {
            yuruyor = 0;
            if (S.f === 'kart' && S.adim + S.kart === an) sec(i);
          },
        );
      }
    }
    if (CANLI.az) return sec(i);
    yuruyor = 1;
    ++tur;
    for (const q of $('olay').querySelectorAll('.sec button')) {
      q.disabled = true;
      q.classList.add(q === b ? 'secildi' : 'soldu');
    }
    ses('cerag');
    const [x, y] = CANLI.orta(b.querySelector('.cerag') || b);
    CANLI.kivilcim(x, y - 10, 16, 170);
    beklet(620, () => sec(i));
  }
  const tipNe = () => {
    const t = TIP[S.tip];
    return `<b>${t[0]}.</b> ${t[1]}<br>Cezbe ${t[2].cezbe}, Cesaret ${t[2].cesaret}, Dil ${t[2].dil}. ${t[4]}.`;
  };
  const HAK = () => (Y('sofra4') ? 3 : 2) + (kok('nefirci') && S.yapt.includes('nefir') ? 1 : 0),
    ortakV = () =>
      (dostum('gulbahar') ? 2 : 1) + (S.d === 3 ? 1 : 0) + Y('sofraA') + OZ('baci', 1) + (S.nasip === 'sofra' ? 1 : 0);
  const toplaNe = () => {
    const t = (S.bol === 'tokat' ? TOPLA_YER : DIYAR().tas)[S.kon] || TOPLA[KARELER[S.kon][1]];
    if (!t) return t;
    const m = { ...t[1] };
    if (el('tahtaci')) m.K = (m.K || 0) + 1;
    if (Y('sofra1')) {
      const a = Object.keys(m).find(x => MAL[x] && m[x] > 0);
      if (a) m[a]++;
    }
    return [t[0], m];
  };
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
  function defterAc(ne) {
    dAcik = ne || '';
    const o = $('defterim');
    o.hidden = !ne;
    if (!ne) return;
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
    return b;
  };
  const tezgah = () => {
    const L = Object.keys(TEZGAH).filter(n => !S.e.includes(n)),
      h = S.d * 5 + S.kon + (S.don || 0) * 3;
    return L.map((n, i) => [(i * 7 + h * 3) % 11, n])
      .sort((a, b) => a[0] - b[0])
      .slice(0, Y('sath4') ? 4 : 3)
      .map(q => q[1]);
  };
  function tezgahAl(n) {
    if (!TEZGAH[n] || S.alis === devirK() + S.bol) return;
    S.alis = devirK() + S.bol;
    const b = tezBedel(n);
    if (S.e.includes(n) || !Object.entries(b).every(([a, v]) => S.mz[a] >= v)) return;
    for (const a in b) S.mz[a] -= b[a];
    const c = uygula({ e: n });
    S.not = c.map(x => x[0]).join(', ') + '. ' + ESYALAR[n][2];
    S.f = 'zar';
    ses('tuttu');
    gecis(() => ciz(1));
  }
  // RÜYA: 9. makamda açılır, başka donda da açık kalır; yalnız yeni oyunda kapanır. Her devirde bir kez, üç durak, sonra uyanış
  const DUSMK = 9,
    uykuVar = () => S.mk >= DUSMK && S.h >= 3 && S.ruyad !== S.d;
  function kapilar() {
    const g = (S.dusg ??= []),
      R_ = KARTLAR.ruya.filter(k => !k.bol || k.bol === S.bol),
      L = R_.filter(k => !g.includes(k.id) && (k.id !== 'd_torba' || S.e.includes('Fitne torbası'))),
      t = L.filter(k => k.id === 'd_torba'),
      o = L.filter(k => k.id !== 'd_torba').sort((a, b) => (b.bol ? 1 : 0) - (a.bol ? 1 : 0) || Math.random() - 0.5);
    const c = [...t, ...o].slice(0, 3);
    if (c.length < 3) {
      const son = g.slice(-6),
        E = R_.filter(k => g.includes(k.id) && k.id !== 'd_torba' && !son.includes(k.id)).sort(
          () => Math.random() - 0.5,
        );
      while (c.length < 3 && E.length) c.push(E.pop());
    }
    if (S.ruya.n === 2 + tak('Müttekâ') && S.h >= 7 && !g.includes('d_col')) c[c.length - 1] = KARTLAR.ruya2[0];
    {
      const v = KARTLAR.vahdet,
        i = v.findIndex(k => !g.includes(k.id));
      if (i >= 0 && c.length) c[c.length > 1 ? 1 : 0] = v[i];
    }
    if (!c.length) c.push(KARTLAR.ruya2[0]);
    {
      const o = ozDusSec();
      if (o) c.push(o);
    }
    return [...new Set(c)].map(k => k.id);
  }
  function uyu() {
    S.ruyad = S.d;
    S.gv.dus++;
    S.ruya = { n: 0, kap: [] };
    S.ruya.kap = kapilar();
    S.f = 'kap';
    S.not = '';
    kayit();
    gecis(() => {
      ciz(1);
      ses('dus');
    });
  }
  function kapiSec(id) {
    if (yuruyor || !S.ruya) return;
    S.kart = id;
    S.dusg.push(id);
    gordum(id);
    S.f = 'kart';
    kayit();
    gecis(() => {
      ciz(1);
      ses('pir');
    });
  }
  // Düşte görülen yol: uyanınca ilk zarda bir zar fazla
  function dusYol() {
    S.dyol = 1;
    return 'Düşünde bir yol gördün: ilk yürüyüşte bir zar fazla atarsın.';
  }
  function dusDevam() {
    const r = S.ruya;
    if (r.mnk) return FASIL.dusSira();
    if (r.tek) {
      S.ruya = null;
      S.f = 'zar';
      S.not = 'Gözünü açtın. Kimse daldığını görmemiş. ' + dusYol();
      return;
    }
    if (uyanisMi(S.kart)) {
      S.ruya = null;
      S.f = 'zar';
      S.not = 'Uyandın. Düşte aldığın, elinde kaldı. ' + dusYol();
      return;
    }
    r.n++;
    if (r.n < 3 + tak('Müttekâ')) {
      r.kap = kapilar();
      S.f = 'kap';
    } else {
      S.kart = diyarKarti('d_uyan');
      gordum(S.kart);
      S.f = 'kart';
    }
  }
  // BAŞKA DONDA DOĞMAK: yapıların ve ortak yerlerin senden sonra da ayakta kalır
  function donDeg(tip) {
    const e = S;
    S = JSON.parse(JSON.stringify(BOS));
    S.ad = e.ad;
    S.tip = tip;
    S.don = (e.don || 0) + 1;
    S.hep = e.hep;
    S.zrl = e.zrl;
    S.zrmin = e.zrmin;
    if (S.zrl === 2) S.post = 0;
    S.ac = { ...e.ac };
    S.acq = [...(e.acq || [])];
    for (const k of SINIFKAPI[tip] || []) S.ac[k] = 1;
    S.sm = e.mk;
    S.onk = { ad: e.ad, tip: e.tip, son: e.son };
    S.glg = golgeKur(e);
    try {
      localStorage.removeItem(ONCEKI);
    } catch (h) {}
    S.dusg = e.dusg || [];
    S.bol = e.bol;
    S.bolge = e.bolge;
    S.gez = e.gez;
    S.yil = e.yil;
    {
      const o = e.yt.filter(i => OZAGAC.hepsi.includes(i));
      S.yt = e.yt.filter(i => !o.includes(i));
      S.fx = e.fx;
      S.mk = e.mk;
      S.hm = e.hm + o.reduce((t, i) => t + dalBedel(i), 0);
    }
    for (const id in AGAC) {
      const k = AGAC[id][7]?.[0];
      if (e.gk[k]) S.gk[k] = 1;
    }
    S.kisg = e.kisg;
    S.gv.bit = (e.gv?.bit || []).filter(i => GOREV[i]?.ana);
    if (e.e.includes('Yol icazeti')) (S.e.push('Yol icazeti'), takDuz());
    S.gor = {};
    S.sofra = { ...e.sofra };
    S.yapi = { ...e.yapi };
    for (const i in e.mulk) if (e.mulk[i] === 'ortak') S.mulk[i] = 'ortak';
    S.f = 'zar';
    S.nf = 3;
    S.gun = [`Gâh ${DON_SOZ[tip]}. ${S.don + 1}. don.`];
    S.not =
      'Başka bir donda uyandın. Geçen ömründe kurdukların hâlâ ayakta, ama seni kimse tanımıyor. Yol her donda biraz daha sarp.';
    if (acildi('mulk')) mezat(3);
    uygula(TIP[tip][3]);
    eski = null;
    gecis(() => {
      ciz(1);
      ses('pir');
    });
  }
  const donlar = () => {
    const h = [...(S.ad + S.kon + S.adim)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    return Object.keys(TIP)
      .filter(t => t !== S.tip)
      .map((t, i) => [(h >>> i) % 17, t])
      .sort((a, b) => a[0] - b[0])
      .slice(0, 3)
      .map(q => q[1]);
  };
  // Konakta yapılabilecekler: [anahtar, ad, açıklama, etki, kapalı mı]
  const sifaVar = () =>
    S.sifa === S.adim ||
    OZ('baci', 'b') ||
    !!S.yapi[S.kon] ||
    !S.kon ||
    ['ziyaret', 'tekke'].includes(KARELER[S.kon][1]);
  const HAYRAT = 6,
    ayiEk = () => (S.p === 'ayı' && ['pazar', 'kasaba', 'koy'].includes(KARELER[S.kon][1]) ? 1 + Y('sema3') : 0),
    dilenEk = () =>
      OZ('baci', 1) +
      (dostum('saban') ? 1 : 0) +
      (tak('İşlemeli keşkül') ? 1 : 0) +
      (yarali('ayak') ? 1 : 0) +
      (el('roman') ? 1 : 0) +
      perde('sofra') +
      (S.d === 3 ? 1 : 0) +
      (S.nasip === 'kesk' && KARELER[S.kon][1] === 'koy' ? 1 : 0);
  function isler() {
    const t = toplaNe(),
      m = Y('sofra2') ? 0 : Math.max(0, 2 - tak('Köyün mayası') - rut('o', 1)),
      bos = SATILIR.includes(S.kon) && !S.mulk[S.kon],
      L = [
        [
          'nefir',
          'Nefir üfle',
          {
            ...(perde('tas') ? {} : { k: 1 }),
            ...(kok('nefirci') ? { n: 1 } : {}),
            ...(el('abdal') || S.tip === 'nefirci' ? {} : { s: kural('ankara') ? 2 : 1 }),
            is: (S.d === 2 ? 2 : 1) + perde('tas'),
            ...(S.tip === 'nefirci' || tak('Boynuzlu külah')
              ? { h: (S.tip === 'nefirci') + tak('Boynuzlu külah') + OZ('nefirci', 1) }
              : {}),
            ...(OZ('nefirci', 2) ? { tf: -1, ...(S.kon ? { G: 1 } : {}) } : {}),
          },
        ],
        [
          'sema',
          'Semah dön',
          { h: kural('seyitgazi') ? 2 : 1, ...(Y('sema1') ? {} : { r: -1 }) },
          !Y('sema1') && S.r < 2,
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
    saatler();
    bitti();
    ses('tuttu');
    gecis(() => ciz(1));
  }
  function eylem(a) {
    const q = isler().find(q => q[0] === a);
    if (!q || q[3]) return;
    let c;
    const o = $('orta');
    if (a === 'deyis') return deyisAc();
    if (a === 'insa' || a === 'tezgah' || a === 'siz' || a === 'bayrak') {
      if (a === 'siz') S.siz = sizKim();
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
      if (['pazar', 'kasaba'].includes(KARELER[S.kon][1]) && !Y('sema4')) uygula({ s: 1 });
      S.kart = cek('esrar');
      gordum(S.kart);
      S.f = 'kart';
      S.not =
        ['pazar', 'kasaba'].includes(KARELER[S.kon][1]) && !Y('sema4')
          ? 'Kalabalığın ortasında olmadı ya, oldu: Şüphe +1.'
          : '';
      kayit();
      gecis(() => {
        ciz(1);
        ses('pir');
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
      ses(a);
      borula();
    }
    if (a === 'nefir') {
      c = uygula(q[2]);
      S.not = 'Nefir vadiyi doldurdu. ' + yaz();
    }
    if (a === 'dilen') {
      c = uygula({ r: (zar() > 2 && !rut('g', 1) ? 2 : 1) + dilenEk(), h: S.h > 6 ? -1 : 0 });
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
      S.not = rast(FISILTI[KARELER[S.kon][1]] || FISILTI.yol) + ' ' + yaz();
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
    }
    if (a === 'oz') {
      c = uygula(q[2]);
      S.not = (rast(OZIS[S.tip][2]) + ' ' + yaz()).trim();
      if (OZIS[S.tip][3] === 'nefir') {
        ses('nefir');
        borula();
      } else ses('tuttu');
    }
    if (a === 'ortak') {
      c = uygula(q[2]);
      S.not = `${adi(S.kon)} artık kimsenin değil, herkesin. ` + sonucYaz(c.filter(x => !/ortak$/.test(x[0])));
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
    ciz();
  }
  // SEMAH: ilk dönüş güvenli, sonrakiler Cezbe zarı ister. Durunca kazanç senin; düşersen kazanç gider, Kınanma ve Şüphe gelir
  const SEMSOZ = [
      '',
      'Bir döndün. Yer hâlâ yerinde, sen de.',
      'İki döndün. Ağaçlar da dönmeye başladı.',
      'Üç döndün. Dönen sen misin, dünya mı, karıştı.',
      'Dört döndün. Dönen kalmadı, yalnız dönüş var.',
    ],
    SEMDUS = [
      'Ayağın yere, yer ayağına küstü. Düştün.',
      'Gök aşağı geldi, sen yukarı gittin, ortada buluşamadınız. Düştün.',
      'Bir an çok hafiftin. Sonra bütün ağırlığın birden geri geldi. Düştün.',
    ],
    SEMSON = 4,
    semHedef = () => 4 + 3 * S.sem.n - (yarali('ses') ? 2 : 0) - Y('sema1'),
    semDolu = () => S.h + S.sem.h >= 10,
    semYari = () => Y('semaA') || kural('konya'),
    // Düşünce ne olur: hem olan hem ekranda yazan hem önizleme buradan okur
    semDusus = () => (semYari() ? { k: 1, h: Math.ceil(S.sem.h / 2) } : { k: 1, s: 1 });
  function dondur(n) {
    if (AZ) return;
    BUYUK.ac({ sure: (0.56 - 0.1 * n) * (3 + 2 * n) * 1000 + 350, ad: 'Semah, ' + n + '. dönüş' });
    const o = $('orta');
    o.classList.remove('don', 'dustu', 'hayvanca');
    void o.offsetWidth;
    o.style.setProperty('--dn', 0.56 - 0.1 * n + 's');
    o.style.setProperty('--dk', 3 + 2 * n);
    o.classList.add('don');
    KUKLA.is('sema', (0.56 - 0.1 * n) * (3 + 2 * n));
  }
  // RİTİM: zar yerine bendire uyulur. Cezbe, dinmeyen ses ve ağacın semah dalı payı genişletir, vecd bir vuruş daha bağışlar
  function semahRitim() {
    if (S.f !== 'semah' || S.sem.n >= SEMSON || semDolu() || RITIM.acikMi()) return;
    const vecd = Y('sema5') && kez('vecd', 2),
      an = S.adim + S.kon;
    RITIM.oyna({
      tur: S.sem.n + 1,
      pay: Math.max(-0.02, guc('cezbe') * 0.009 + (yarali('ses') ? 0.03 : 0) + (Y('sema1') ? 0.015 : 0)),
      af: vecd ? 2 : 1,
      bit(ok, v, t) {
        if (S.f !== 'semah' || S.adim + S.kon !== an) return BUYUK.kapat();
        const z = !ok
          ? `${t ? t + ' vuruş tuttun, sonra' : 'Daha ilk vuruşlarda'} ayağın dolandı.`
          : `${v} vuruşun ${t === v ? 'hepsini' : t + ' tanesini'} tuttun.`;
        if (vecd && v - t > 1) kezSay('vecd');
        if (ok) {
          const m = S.sem;
          m.z = z;
          m.n++;
          m.h++;
          kayit();
          ses('sema');
          ciz();
          dondur(m.n);
        } else semahDus(z);
      },
    });
  }
  function semahDon() {
    if (S.f !== 'semah' || S.sem.n >= SEMSON || semDolu()) return;
    const m = S.sem,
      g = guc('cezbe'),
      dd = semHedef();
    let a = zar(),
      b = zar(),
      v = '';
    if (zd(a) + zd(b) + g < dd && !cift(a, b) && Y('sema5') && kez('vecd', 2)) {
      kezSay('vecd');
      v = `Vecd geldi, ${a} ve ${b} silindi. `;
      a = zar();
      b = zar();
    }
    m.z = `${v}Zarlar ${a} ve ${b}, Cezbe ${g}. Toplam ${zd(a) + zd(b) + g}, gereken ${dd}.${harfNot(a, b)}`;
    if (zd(a) + zd(b) + g >= dd || cift(a, b)) {
      m.n++;
      m.h++;
      kayit();
      ses('sema');
      ciz();
      dondur(m.n);
      return;
    }
    semahDus(m.z);
  }
  function semahDus(z) {
    const m = S.sem;
    S.f = 'zar';
    const yari = semYari(),
      c = uygula(semDusus()),
      kala = ['pazar', 'kasaba', 'koy'].includes(KARELER[S.kon][1]);
    S.not =
      `${rast(SEMDUS)} ${kala ? 'Çarşıdan biri “esrik bu” dedi, öteki gidip anlattı.' : 'Yoldan geçen biri gördü, gördüğünü de büyüttü.'} ${z} ${yari ? (Y('semaA') ? 'Çark seni yarı yolda tuttu, Hâl kazancının yarısı kaldı' : 'Bu şehir düşeni de dönmüş sayar, Hâl kazancının yarısı kaldı') : 'Hâl kazancın gitti'}. ${sonucYaz(c)}`.trim();
    S.gun.unshift(adi(S.kon) + ': semahta düştün');
    ses('olmadi');
    isSonu();
    if (S.f === 'zar' && !AZ) {
      const o = $('orta');
      o.className = '';
      void o.offsetWidth;
      o.className = 'dustu';
      KUKLA.is('dustu');
    }
  }
  // Semah yola bağlanır: üç dönüş yarayı yıkar, dört dönüş kalabalık yerde devirde bir yoldaş getirir
  const semYol = () => S.y < 7 && ['pazar', 'kasaba', 'koy', 'tekke'].includes(KARELER[S.kon][1]) && kez('semy', 1);
  function semahDur() {
    if (S.f !== 'semah') return;
    const m = S.sem;
    S.f = 'zar';
    const c = uygula({ h: m.h });
    S.not = `${['', 'Bir dönüp', 'İki dönüp', 'Üç dönüp', 'Dört dönüp'][m.n]} ayakta durdun. ${c.map(x => x[0]).join(', ') || 'Hâlin zaten doluydu'}.`;
    if (m.n > 2) {
      S.gun.unshift(`${adi(S.kon)}: ${m.n} dönüş semah`);
      S.sifa = S.adim;
      if (S.yara?.length) S.not += ' Üç dönüşten sonra yaran sızlamıyor: burada bedelsiz sarabilirsin.';
    }
    if (m.n > 3 && semYol()) {
      kezSay('semy');
      const y = uygula({ y: 1 });
      if (y.length) S.not += ` Seyredenlerden biri ardına düştü: ${y.map(x => x[0]).join(', ')}.`;
    }
    ses('tuttu');
    HATIRA.say('sema');
    isSonu();
  }
  // İPUCU: her kural ilk kez karşına çıkınca bir kere anlatılır
  const IPUCU = [
    [
      'bey',
      () => S.f === 'kart' && S.mulk[S.kon] === 'bey' && HEPSI[S.kart].id.startsWith('m_'),
      'Bu toprak beyin olmuş, can. Devlet burayı mezatta ona sattı, geçen bac öder. Köylüyle birlik olursan burayı geri alabilir, ortak yer yapabilirsin.',
    ],
    [
      'kim',
      () => S.f === 'kart' && S.iz[HEPSI[S.kart].kim],
      'Bu kişi seni tanıyor. Geçen sefer ne yaptıysan ona göre davranır. Dostun olan işini kolaylaştırır, aynı numarayı ise ikinci kez yutmaz. Eline, beline, diline sahip ol.',
    ],
    [
      'konak',
      () => S.f === 'zar' && S.kon,
      'Her konakta iki iş yapabilirsin. Dilenirsen Rızık gelir, semah dönersen Hâl. Halka karışırsan buranın gönlünü kazanırsın, işin kolaylaşır. Emeğin zayi olmaya.',
    ],
    [
      'rutbe',
      () => S.f === 'kart' && HEPSI[S.kart].esik,
      'Bir yolda epey yürüdün, rütbe kapıda. Pirin himmeti üstüne ola. Alırsan yeni bir güç ve onunla gelen bir yük senin olur. Geri çevirmek de bir yoldur, melamet bunu sever.',
    ],
    [
      'mezat',
      () => S.f === 'sonuc' && S.sonuc.c?.some(c => /^Mezatta/.test(c[0])),
      'Her devirde devlet iki yeri daha mezata çıkarır, bey alır. Tahtada kırmızı bayrak dikilir. Bey altı yere varırsa bac ikiye çıkar.',
    ],
    [
      'emin',
      () => S.f === 'zar' && !!S.emin,
      'Atlı emin yola çıktı, şerri defola. Haritada kırmızı halkalı yere gidiyor, varınca orayı beye verecek. Ondan önce oraya bir yapı kurarsan yön değiştirir. Emin’le aynı durağa düşme, Şüphe çeker.',
    ],
    [
      'izci',
      () => S.f === 'zar' && !!S.izci,
      'Tutmayan işin iz bıraktı, fenerli hafiye peşinde. Üzülme, Hızır darda kalanın yoldaşıdır. Birkaç yürüyüş sonra yetişir. Ortak bir yerde konaklarsan köylü izini süpürür.',
    ],
    [
      'soylenti',
      () => S.f === 'soylenti',
      'Yalan günahtır yavrum, ama zalimi yanlış köye yollamak sevaptan sayılır. Söylenti nereye giderse sen öbür yana yürü. Tutmazsa sesin sahibini bulurlar.',
    ],
    [
      'esya',
      () => S.f === 'zar' && S.e.length > S.tk.length,
      'Heybende takmadığın bir eşya var. Künyedeki eşya şeridine basarsan üstünü başını değiştirirsin. Yalnız taktığın işe yarar.',
    ],
    [
      'icazet',
      () => S.f === 'zar' && S.gez.length === 1 && acikDiyar().length > 0,
      'Yol açıldı, Hızır kılavuzun ola. Haritanın köşesindeki Anadolu düğmesine bas, yeni diyarı seç. Yola yalnız geçitten ya da zaviyeden çıkılır. Eşyan, yoldaşın, rütben seninle gelir.',
    ],
    [
      'gorev',
      () => S.f === 'zar' && S.kon && gorevler(S.kon).some(q => q[0] === 'al'),
      'Haritada ünlem olan durakta birinin derdi vardır. Dinle can, dinlemek hakkından yemez. Elinde en çok üç iş taşırsın.',
    ],
    [
      'himmet',
      () => S.hm > 0 && (S.f === 'zar' || S.f === 'sonuc'),
      'Aşk ola! Makamın yükseldi, bir Himmet kazandın. Künyendeki küçük ağaca bas, Yol ağacından bir dal aç. Dört dal var, tacında tayy-i zaman ile tayy-i mekân durur.',
    ],
    [
      'yara',
      () => S.f === 'zar' && !!S.yara?.length,
      'Bir yara aldın. Gücü de var, yükü de, künyende yazar. Zaviyede, ziyarette, kurduğun bir yapıda, bir pirden ya da düşten sonra sarabilirsin. İstersen sarma, onunla yürü. Dert de derman da aynı kapıdandır.',
    ],
    [
      'semah',
      () => S.f === 'semah' && S.sem.n === 1,
      'İlk dönüş herkesindir. Sonrası senin cesaretin: ister bendirin vuruşuna denk basarak dön, ister zarına güven. Her dönüş Hâl verir, her dönüş biraz daha zordur. Cezben yüksekse ikisi de kolaylaşır. Semahın kabul ola.',
    ],
    [
      'dize',
      () => S.f === 'sonuc' && S.sonuc.dz !== undefined,
      'Kulağına bir dize takıldı can. Üç dizen olunca konakta “Deyiş söyle” de, birleştir. Kavga dizesi halkı coşturur, sır dizesi Şüpheyi dağıtır, taşlama güldürür ama devlet de duyar.',
    ],
    [
      'hava',
      () => S.f === 'zar' && !!havaT(),
      'Gök kapandı. Hava bir şey alır, bir şey verir: yağmur azığını, sis gözünü, fırtına adımını keser, ama peşindekini de yorar. Geçer, her şey gibi.',
    ],
    [
      'hal',
      () => S.f === 'zar' && S.h >= 7 && S.adim > 1,
      'Hâlin yükseldi, aşk ola. Ama Hâl misafirdir, yürüdükçe solar. Kalıcı olan makamdır: makamın arttıkça Hâlin daha yukarıda durur. Dolu tutmak istersen semah dön.',
    ],
    [
      'sofra',
      () => S.f === 'zar' && S.y >= 7,
      'Bölüğün kalabalıklaştı, sofran da büyüdü. 7 yoldaş olunca yol daha çok Rızık ister. Devir dönünce fazlası evine dağılır.',
    ],
    [
      'uyku',
      () => S.f === 'zar' && S.kon && uykuVar(),
      'Uyku kapısı açıldı. Konakta “Uykuya yat” dersen Heyhat Sahrası’na geçersin. Zar atılmaz, üç durak seçersin, kazandığın uyanınca da sende kalır.',
    ],
    [
      'kis',
      () => S.f === 'zar' && S.d === 1 && S.kon,
      'Kış geldi, ocağın sönmeye. Kar tanesi olan duraklara uğranmaz, bahara açılırlar. Haritanın üstündeki mevsim yazısına basarsan her mevsimin ne getirdiğini görürsün.',
    ],
    [
      'kabz',
      () => S.f === 'zar' && S.dar >= 3,
      'İçin daralıyor yavrum. Huyuna ters davrandıkça Kabz dolar. Huyuna uygun bir şey yaparsan boşalır.',
    ],
  ];
  let IPG = [];
  try {
    IPG = JSON.parse(localStorage.getItem('terkidiyar_ipucu2') || '[]');
  } catch (e) {}
  const kapiYaz = k => `<b class="kapiad">${ACILIS[k][0]}</b> ${ACILIS[k][1]}`;
  function ipucu() {
    if (asil) return '';
    const an = S.f + S.kart + S.adim;
    if (['zar', 'kart', 'sonuc', 'kap'].includes(S.f)) {
      if (S.acs?.[1] === an) return kapiYaz(S.acs[0]);
      if (S.acq?.length) {
        S.acs = [S.acq[0], an];
        S.acq = S.acq.slice(1);
        kayit();
        return kapiYaz(S.acs[0]);
      }
    }
    if (S.ip && S.ip[1] === an) return IPUCU.find(q => q[0] === S.ip[0])[2];
    const q = IPUCU.find(q => !IPG.includes(q[0]) && q[1]());
    if (!q) return '';
    S.ip = [q[0], an];
    IPG.push(q[0]);
    try {
      localStorage.setItem('terkidiyar_ipucu2', JSON.stringify(IPG));
    } catch (e) {}
    return q[2];
  }
  // Muhatabın ilk sözü: önce karakterine, sonra geçen sefere göre
  function hatir(k) {
    const n = HATIR[k.kim];
    if (!n) return '';
    const z = S.iz[k.kim],
      ust = ['g', 't', 'o'].filter(y => rut(y, 2) && NAM[k.kim]?.[y]).sort((a, b) => S.rut[b] - S.rut[a])[0],
      na = ust && (S.nam[k.kim] === undefined || S.nam[k.kim] === ust + S.rut[ust] + S.adim) ? NAM[k.kim][ust] : '';
    if (na) S.nam[k.kim] = ust + S.rut[ust] + S.adim;
    const s = na || (z ? n[z.ton] : SINIF_SOZ[k.kim]?.[S.tip]);
    if (!s) return '';
    const f =
      z &&
      (z.ton === 'dost'
        ? 'Seni tanıyor, işin 1 kolay.'
        : z.ton === 'dusman'
          ? 'Seni tanıyor, işin 1 zor.'
          : 'Seni tanıyor.');
    return `<div class="hatir">${yuzCiz(k.kim)}<span><b>${n.ad}</b> ${s}${z ? `<small>${f} Aklında kalan: “${z.ne.replace(/[“”]/g, '')}”</small>` : ''}</span></div>`;
  }
  const mal = (a, v) => (v ? MAL[a][0] + ' ' + isaret(v) : '');
  const ETKI = {
    e: v => (S.e.includes(v) ? v + ' (sende var, yerine Adak +1)' : v),
    // Şüphe'yi savan güçler ne kadarını siliyorsa yazı da onu söyler
    s: v => {
      const n = v > 0 ? supSon(supOn(v).v) : v;
      return n ? AD.s + ' ' + isaret(n) : 'Şüphe gelmez';
    },
    zk: () => 'duvarın öbür yanıyla tanışırsın',
    eg: () => 'Eğe +1',
    nyt: v => HATIRA.niyetYaz(v),
    hg: () => '',
    izk: () => (S.izci ? '' : 'hafiye peşine düşer'),
    kus: () => {
      const d = S.dost.find(d => DOST_[d.id].sev?.g > 1);
      return d ? DOST_[d.id].kisa + ' küsebilir' : '';
    },
    ns: v => FASIL.NASIP[v][1],
    izs: () => (S.izci ? 'hafiye izini yitirir' : ''),
    yra: v => 'Yara: ' + YARA[v][0],
    tp: v => ((S.top?.[v] || 0) < 3 ? TOPLULUK[v][0] + ' ile yakınlaşırsın' : ''),
    gv: ([ne, id]) => (ne === 'al' ? `Görevi alırsın${GOREV[id].odul ? '. ' + odulYaz(id) : ''}` : ''),
    torba: () => 'Fitne torbasını kaparsın',
    iz: v => HATIR[v].ad + ' yumuşar',
    bac: () => (bacNe() ? 'Rızık −' + bacNe() : 'senden bac istemezler'),
    rut: v => `${RUTBE[v].ad} ${ROMA[S.rut[v] + 1]} olursun`,
    ret: v => `rütbeyi almazsın, ${RUTBE[v].ad} yolu ${RUTBE[v].esik[S.rut[v]] - 3} olur, uzun süre bir daha sorulmaz`,
    bos: () => 'burası beyden kurtulur',
    ort: v => v + ' yer ortak olur',
    m: () => 'burası ortak olur',
    tf: v => 'Teftiş ' + isaret(v),
    is: v => 'İsyan +' + v,
    n: v => 'Nefes +' + v,
    fz: v => 'Feyz +' + v,
    feda: () => 'bir yoldaş gider',
    yak: () => 'beyin bütün kareleri boşalır',
    ac: () => '2 kare ortak olur',
    bast: () => 'Kabz boşalır',
    da: v => (v > 0 ? 'Kabz +' + v : 'Kabz azalır'),
    A: v => mal('A', v),
    K: v => mal('K', v),
    T: v => mal('T', v),
    D: v => mal('D', v),
    C: v => mal('C', v),
    G: v => (v ? 'Gönül ' + isaret(v) : ''),
    at: v => v + ' gider',
    dost: ([id, ne]) =>
      ({
        gel: DOST_[id].kisa + ' katılır. ' + DOST_[id].iyi,
        kal: DOST_[id].kisa + ' kalır',
        git: DOST_[id].kisa + ' gider',
        helal: DOST_[id].kisa + ' ayrılır',
        feda: DOST_[id].kisa + ' ayrılır',
      })[ne],
  };
  // Görevin vaat ettiği eşya her son seçimde gelmiyorsa bunu baştan söyler
  function odulYaz(id) {
    const o = GOREV[id].odul;
    if (!o) return '';
    const L = (HEPSI[id + '_s']?.c || []).flatMap(c => (Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]])),
      bazen = o in ESYALAR && L.some(e => e?.e !== o);
    return (bazen ? 'Son seçimine göre: ' : 'Karşılığı: ') + o + (S.e.includes(o) ? ' (sende var)' : '');
  }
  function etkiYaz(e) {
    return Object.entries(e)
      .filter(
        ([a]) => S.hep || !ACKEY[a] || acildi(ACKEY[a]) || (!SESSIZ.includes(a) && !['n', 'g', 't', 'o'].includes(a)),
      )
      .map(([a, v]) => (ETKI[a] ? ETKI[a](v) : a === 'p' ? v : AD[a] + ' ' + (v > 0 ? '+' : '−') + Math.abs(v)))
      .filter(Boolean)
      .join(', ');
  }
  function borula() {
    const t = document.querySelector('.kare .tas');
    if (!t || AZ) return;
    t.classList.remove('uflee');
    void t.offsetWidth;
    t.classList.add('uflee');
    setTimeout(() => t.classList.remove('uflee'), 2300);
  }
  let tasGiyim = '';
  function tasKoy(n) {
    document.querySelectorAll('.kare').forEach((q, i) => {
      const b = i === n;
      if (q.classList.contains('burada') !== b) {
        q.classList.toggle('burada', b);
        q.querySelector('.tas')?.remove();
        if (b) q.insertAdjacentHTML('beforeend', TAS());
        tasGiyim = '' + S.tk;
      } else if (b && tasGiyim !== '' + S.tk) {
        q.querySelector('.tas')?.remove();
        q.insertAdjacentHTML('beforeend', TAS());
        tasGiyim = '' + S.tk;
      }
    });
  }
  const BEY = SG.BEY,
    ORTAK = SG.ORTAK;
  function mevsimCiz(yeni) {
    const t = $('tahta'),
      m = yeni || S.ruya ? '' : S.d;
    t.dataset.mv = m;
    $('orta').dataset.mv = m;
    HAREKET.haritaKoy(S.bol in BOLGE ? S.bol : 'tokat', S.ruya || yeni ? +t.dataset.sm || 0 : (t.dataset.sm = S.d));
    document.querySelectorAll('.kare').forEach((k, i) => {
      const v = yeni ? '' : karda(i) ? 'kar' : yayla(i) && S.yayl?.[i] !== S.yil ? 'yayla' : '';
      if ((k.dataset.kr || '') !== v) {
        k.dataset.kr = v;
        k.querySelector('.krs')?.remove();
        if (v) k.insertAdjacentHTML('beforeend', v === 'kar' ? SG.KAR : SG.YAYLA);
      }
      if (v) k.ariaLabel += v === 'kar' ? ', kar altında' : ', yayla açık';
    });
  }
  const havaSatir = () => {
    const t = havaT();
    return t
      ? `<p class="havas">${HAVA.simge(t, S.d === 1)}<span><b>${havaAd(t)}, ${S.hv.n} yürüyüş daha.</b> ${HAVAL[t][1]}</span></p>`
      : '';
  };
  const PERDE = {
      tas: ['Taşlama', 'Nefir üfleyince Kınanma gelmez, İsyan 1 fazla artar.'],
      sofra: ['Paylaşma oyunu', 'Dilenince Rızık 1 fazla.'],
      sabir: ['Sabır kıssası', 'Teftiş iki yürüyüşte bir durur.'],
    },
    perdeSatir = () =>
      S.hzy?.d === devirK()
        ? `<p class="havas perdes">${FASIL.perdeSimge(S.hzy.t)}<span><b>${PERDE[S.hzy.t][0]} dilden dile.</b> ${S.hzy.t === 'sabir' && kural('kirsehir') ? 'Teftiş dört yürüyüşte yalnız bir dolar.' : PERDE[S.hzy.t][1]} Bu devir boyunca.</span></p>`
        : '',
    yaraIpucu = L =>
      L.some(q => q[0].startsWith('sar_') && !q[3])
        ? '<p class="yaraip">Sarmazsan yolda bazı gözler bu izi tanır.</p>'
        : '';
  // Perde kapanınca oyunun gölgesi durağın üstüne mühür gibi düşer
  function perdeMuhur() {
    if (!S.hzy?.y || S.f !== 'zar') return;
    delete S.hzy.y;
    if (AZ) return;
    const [x, y] = NOKTALAR[S.kon],
      e = document.createElement('div');
    e.className = 'perdemuhur';
    e.style.cssText = `left:${x / 16}%;top:${y / 10}%`;
    e.innerHTML = FASIL.perdeSimge(S.hzy.t);
    $('tahta').append(e);
    setTimeout(() => e.remove(), 4200);
  }
  function havaCiz(yeni) {
    const t = yeni ? '' : havaT(),
      b = $('hava');
    b.hidden = !t;
    if (t) {
      b.innerHTML = HAVA.simge(t, S.d === 1) + havaAd(t);
      b.title = HAVAL[t][1];
    }
  }
  function mevsimAc() {
    const o = $('mevbil');
    if (!o.hidden || S.f === 'yeni' || S.ruya) {
      o.hidden = true;
      return;
    }
    const yz = kural('elmali');
    o.innerHTML =
      havaSatir() +
      [1, 2, 3]
        .map(
          i => `<p class="${i === S.d ? 'simdi' : ''}"><b>${yz && i === 2 ? 'Yaz' : MEVB[i][0]}</b> ${MEVB[i][1]}</p>`,
        )
        .join('');
    o.hidden = false;
  }
  // Önceki ömründen kalan yapının ve ortak yerin üstünde ince bir tütsü tüter
  const TUTSU =
    '<svg class="tutsu" viewBox="0 0 24 60" aria-hidden="true"><path d="M12 58q-8-10 0-19t0-19 2-18"/><path d="M13 58q8-9 1-18t-2-15"/></svg>';
  function mulkCiz() {
    hedefSil();
    const y = S.f === 'yol' ? yollar() : [];
    document.querySelectorAll('.kare').forEach((k, i) => {
      const m = S.f === 'yeni' ? '' : S.mulk[i] || '';
      if ((k.dataset.m || '') !== m) {
        k.dataset.m = m;
        k.querySelector('.mulk')?.remove();
        if (m) k.insertAdjacentHTML('beforeend', m === 'bey' ? BEY : ORTAK);
      }
      k.classList.toggle('bacsiz', S.f !== 'yeni' && bacsiz(i));
      {
        const y = S.f === 'yeni' ? '' : S.yapi[i] || '';
        if ((k.dataset.yp || '') !== y) {
          k.dataset.yp = y;
          k.querySelector('.yapi')?.remove();
          if (y) k.insertAdjacentHTML('beforeend', yapiCiz(y));
        }
      }
      {
        const e = S.f !== 'yeni' && !S.ruya && S.don && S.glg?.yer?.[S.bol]?.[i],
          v = !!e && (e === 'ortak' ? S.mulk[i] === 'ortak' : S.yapi[i] === e);
        if (v !== !!k.querySelector('.tutsu')) {
          if (v) k.insertAdjacentHTML('beforeend', TUTSU);
          else k.querySelector('.tutsu').remove();
        }
      }
      k.ariaLabel =
        adi(i) +
        (S.yapi[i] ? ', ' + YAPI[S.yapi[i]].ad : '') +
        (S.gon[i] ? ', gönül ' + S.gon[i] : '') +
        (m === 'bey' ? ', beyin malı' : m === 'ortak' ? ', ortak' : '');
    });
    document.querySelectorAll('.kare').forEach((k, i) => {
      const s = sisli(i);
      k.classList.toggle('sisli', s);
      if (s) k.ariaLabel = 'Sisin içinde bir durak';
    });
    for (const [n, h] of y) {
      const k = document.querySelectorAll('.kare')[h % 24];
      k.classList.add('hedef');
      k.dataset.n = n;
      k.insertAdjacentHTML('beforeend', S.tay ? '' : `<b class="kac">${n < 0 ? '−' + -n : h - S.kon}</b>`);
    }
  }
  window.YUZCIZ = k => (HATIR[k] ? yuzCiz(k) : '');
  SOZ_PIR(a => pirSvg(a, { bas: 1 }));
  // Kartta geçen kelimeler sözlüğe bağlanır
  const sozBag = k => {
    const L = SOZLUK_.bul([k.b, k.x, k.n, ...k.c.map(c => c[0])].join(' '));
    return L.length
      ? `<div class="sozbag">Sözlükte: ${L.map(s => `<button data-s="${s[0]}">${s[1]}</button>`).join('')}</div>`
      : '';
  };
  const zarCiz = () => {
    $('zar').innerHTML = S.zar.map(z => ZARYUZ(z)).join('');
  };
  const dilim = (n, m, r, ic = '') =>
    `<svg viewBox="0 0 36 36" aria-hidden="true">${Array.from({ length: m }, (_, i) => {
      const a = (i / m) * 6.2832 - 1.5708 + 0.07,
        b = ((i + 1) / m) * 6.2832 - 1.5708 - 0.07,
        p = (q, w) => `${(18 + w * Math.cos(q)).toFixed(1)} ${(18 + w * Math.sin(q)).toFixed(1)}`;
      return `<path d="M${p(a, 11)}L${p(a, 17)}A17 17 0 0 1 ${p(b, 17)}L${p(b, 11)}A11 11 0 0 0 ${p(a, 11)}z" fill="${i < n ? r : '#ffffff24'}"/>`;
    }).join('')}${ic}</svg>`;
  let acik = '',
    eski = null,
    eskiS = null,
    eskiM = null;
  const KUME = [
      ['ben', 'Ben', ['h', 'r', 'nf', 'dar']],
      ['halk', 'Halk', ['k', 'y', 'isy']],
      ['devlet', 'Devlet', ['s', 'tef']],
    ],
    OLKAP = { nf: 'nf', dar: 'dar', k: 'k', y: 'y', isy: 'is', tef: 'tef' },
    olVar = a => !OLKAP[a] || acildi(OLKAP[a]);
  let eskiAc = null;
  function olcuCiz(yeni) {
    pvSil();
    const o = $('olcu');
    o.hidden = yeni;
    if (yeni) {
      eski = eskiS = eskiM = eskiAc = null;
      return;
    }
    const once = eskiAc,
      var_ = [],
      yac = a => {
        var_.push(a);
        return once && !once.includes(a) ? ' yac' : '';
      };
    const bir = a => {
      const Q = OLCU[a];
      if (Q) {
        const f = eski ? S[a] - eski[a] : 0,
          t = a === 's' ? S.s >= 8 : a === 'r' ? S.r <= 2 : 0;
        return `<button data-o="${a}" aria-pressed="${acik === a}" class="${t ? 'tehlike' : ''}${yac(a)}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.OLCU[a]}</svg><b>${S[a]}</b><span>${AD[a]}</span><span class="c" style="--b:${Q[0]}"><i style="width:${S[a] * 10}%"></i>${Q[1] && Q[1] < 10 ? `<u style="left:${Q[1] * 10}%"></u>` : ''}</span>${f ? `<em>${f > 0 ? '+' : '−'}${Math.abs(f)}</em>` : ''}</button>`;
      }
      const [ad, m0, r] = SAAT[a],
        m = a === 'tef' ? TEFM() : a === 'isy' ? ISYM() : a === 'nf' ? NFM() : m0;
      return `<button data-o="${a}" aria-pressed="${acik === a}" class="st${eskiS && eskiS[a] !== S[a] ? ' oynadi' : ''}${a !== 'nf' && S[a] >= m - 1 ? ' yakin' : ''}${yac(a)}">${dilim(S[a], m, r, SG.SAAT[a])}<b>${S[a]}<small>/${m}</small></b><span>${ad}</span></button>`;
    };
    const ML = Object.keys(MAL).filter(a => acildi(a === 'C' ? 'C' : 'mal'));
    o.innerHTML = `<div class="kumeler">${KUME.map(([id, ad, L]) => {
      const V = L.filter(olVar);
      return V.length
        ? `<div class="kume k-${id}" style="--n:${V.length}"><small>${ad}</small><div>${V.map(bir).join('')}</div></div>`
        : '';
    }).join(
      '',
    )}</div>${ML.length ? `<div class="heybe ust" role="group" aria-label="Heyben"><em>Heyben</em>${ML.map(a => `<span data-mal="${a}" class="${eskiM && eskiM[a] !== S.mz[a] ? 'oynadi' : ''}">${malCiz(a)}<b>${S.mz[a]}</b><i>${MAL[a][0]}</i></span>`).join('')}</div>` : ''}${acik && olVar(acik) ? `<p class="olbil pop">${OLCU[acik]?.[2] || SAAT[acik][3]}${acik === 'h' ? ` <b>Şimdi makamın onu ${halTaban()}’${NIN[halTaban()]} altına düşürmez.</b>` : acik === 's' && supTaban() ? ` <b>Burada taban ${supTaban()}.</b>` : ''}${acik === 's' && un() ? ` ${UNSOZ[un()]}` : ''}</p>` : S.s >= 8 && !S.zn ? '<p class="uyar"><b>Yakalanmak üzeresin.</b> Şüpheyi düşürecek bir seçim ara.</p>' : S.r <= 2 ? '<p class="uyar"><b>Açsın.</b> Yürümeden önce dilen.</p>' : ''}`;
    eskiAc = var_;
    eskiM = { ...S.mz };
    eskiS = { tef: S.tef, isy: S.isy, dar: S.dar, nf: S.nf };
    eski = { h: S.h, k: S.k, s: S.s, r: S.r, y: S.y };
  }
  let rutAcik = '',
    yaraAcik = '',
    bolukAcik = '',
    panelAcik = false;
  const ek = n =>
    ({
      4: 'te',
      6: 'da',
      8: 'de',
      12: 'de',
      15: 'te',
      16: 'da',
      18: 'de',
      20: 'de',
      30: 'da',
      5: 'te',
      10: 'da',
      14: 'te',
      26: 'da',
      28: 'de',
      44: 'te',
      46: 'da',
      58: 'de',
      100: 'de',
    })[n] || 'de';
  $('kunye').addEventListener('click', ev => {
    if (ev.target.closest('[data-agac]')) return agacAc();
    if (ev.target.closest('[data-es]')) return defterAc('esya');
    {
      const y = ev.target.closest('[data-yr]')?.dataset.yr;
      if (y) {
        yaraAcik = yaraAcik === y ? '' : y;
        rutAcik = bolukAcik = '';
        kunyeCiz(false);
        $('kunye').querySelector(`[data-yr=${y}]`)?.focus({ preventScroll: true });
        return;
      }
    }
    const b = ev.target.closest('[data-r]');
    if (!b) return;
    rutAcik = rutAcik === b.dataset.r ? '' : b.dataset.r;
    yaraAcik = bolukAcik = '';
    kunyeCiz(false);
    $('kunye').querySelector(`[data-r=${b.dataset.r}]`).focus({ preventScroll: true });
  });
  const esikCiz = ([y, n]) => {
    const q = RUTBE[y].b[n - 1];
    return `<div class="esik" style="--m:${MADEN[n]}"><b>${RUTBE[y].ad} ${ROMA[n]}</b><span>${q[0]}</span><p><em class="ar">Güç</em> ${q[1]}</p><p><em class="ek">Yük</em> ${q[2]}</p></div>`;
  };
  const kapaliCiz = () => {
    const L = Object.keys(ACILIS).filter(k => !acildi(k)).length;
    return `<small class="kbas_">Kapılar</small><p class="kapali"><span aria-hidden="true">${Object.keys(ACILIS)
      .map(k => `<i class="${acildi(k) ? 'v' : ''}"></i>`)
      .join('')}</span>Önünde ${L} kapı daha var. Yürüdükçe açılır.</p>`;
  };
  function kunyeCiz(yeni) {
    const o = $('kunye');
    o.hidden = yeni;
    if (yeni) return;
    const kapi = { g: S.g >= KAPI().g, t: S.t >= KAPI().t, o: S.o >= 12 && say('ortak') >= 3 },
      kosul = { g: 'Kılıç ' + KAPI().g, t: 'Tekke ' + KAPI().t, o: 'Ortaklık 12 ve 3 ortak yer' };
    const yol = y => {
      const q = RUTBE[y],
        n = S.rut[y],
        alt = n ? q.esik[n - 1] : 0,
        ust = q.esik[n],
        w = ust ? Math.max(0, Math.min(100, ((S[y] - alt) / (ust - alt)) * 100)) : 100;
      return `<button class="y rt${n}" data-r="${y}" aria-expanded="${rutAcik === y}" style="--m:${MADEN[n]};--m2:${MADEN[Math.min(4, n + 1)]}"><b>${q.ad}${n ? ` <u>${ROMA[n]}</u>` : ''}</b><i style="--w:${w}%"></i><b>${ust ? S[y] + '/' + ust : S[y]}</b></button>${
        rutAcik === y
          ? `<div class="rd pop">${
              n
                ? q.b
                    .slice(0, n)
                    .map(
                      (b, i) =>
                        `<p><b style="color:${MADEN[i + 1]}">${ROMA[i + 1]}. ${b[0]}</b><br><em class="ar">＋</em> ${b[1]}<br><em class="ek">－</em> ${b[2]}</p>`,
                    )
                    .join('')
                : ''
            }${ust ? `<p class="son_"><b>${ust}’${ek(ust)} ${ROMA[n + 1]}. ${q.b[n][0]}</b><br><em class="ar">＋</em> ${q.b[n][1]}<br><em class="ek">－</em> ${q.b[n][2]}</p>` : ''}<p>Son kapısı (${q.kapi}): ${kapi[y] ? '<b>açık</b>' : kosul[y] + ' ister'}.</p></div>`
          : ''
      }`;
    };
    const eskiYuz = o.querySelector('.pcer')?.innerHTML,
      pn = suretKademe(mkD(), S.h),
      po = o.dataset.p,
      degis = po !== undefined && po !== '' + pn && o.dataset.ad === S.ad + S.tip;
    o.dataset.p = pn;
    o.dataset.ad = S.ad + S.tip;
    const V = a => olVar(a),
      n = L => L.filter(V).length,
      dn = S.dost.length + (S.p ? 1 : 0),
      hayvan = S.p ? S.p[0].toLocaleUpperCase('tr') + S.p.slice(1) : '',
      bir = (id, yz, ad, bag, iyi) =>
        `<button class="bl" data-bl="${id}" aria-expanded="${bolukAcik === id}" title="${iyi}">${yz}<span><b>${ad}</b>${bag}</span></button>${bolukAcik === id ? `<p class="blne pop"><b>${ad}.</b> ${iyi}.</p>` : ''}`;
    {
      const p = $('panel'),
        halk = n(KUME[1][2]);
      p.style.setProperty(
        '--sut',
        `minmax(236px,1.25fr) ${Math.max(3, n(KUME[0][2])) * 0.36}fr ${halk ? `${Math.max(halk, Math.min(3, dn)) * 0.38}fr ` : ''}${Math.max(1.6, n(KUME[2][2])) * 0.42}fr minmax(196px,1fr)`,
      );
      p.style.setProperty(
        '--alan',
        `"kim ben ${halk ? 'halk ' : ''}devlet yol" "kim huy ${halk ? 'boluk ' : ''}toprak heybe"`,
      );
      p.classList.toggle('halksiz', !halk);
      p.classList.toggle('acik', panelAcik || !!asil);
    }
    o.innerHTML = `<div class="kim${degis ? ' degis' : ''}"><div class="pcer">${portreCiz(S.tip, pn, S.tk)}</div><div class="kimic"><h2>${esc(S.ad)}</h2><div class="kimt">${TIP[S.tip][0]}<i title="${PORTRE[pn][1]}">${PORTRE[pn][0]}</i></div><div class="ku">${acildi('agac') ? `<button class="mkb${S.hm ? ' var' : ''}" data-agac="1" title="Feyz ${S.fx}/${fxUst()}. Yol ağacını aç"><svg viewBox="-2 -2 36 36" aria-hidden="true">${AGACIK}</svg><span><b>${S.mk}. makam</b><i style="--w:${(S.fx / fxUst()) * 100}%"></i></span>${S.hm ? `<em>${S.hm}</em>` : ''}</button>` : ''}${
      acildi('esya')
        ? `<button class="esbtn" data-es="1" aria-label="Eşyalarını aç" title="${S.tk.map(n => n + ': ' + ESYALAR[n][1]).join('. ') || 'Henüz takılı eşyan yok'}">${S.tk
            .slice(0, 4)
            .map(esyaCiz)
            .map(q => `<span>${q}</span>`)
            .join(
              '',
            )}${S.e.length > S.tk.length || S.tk.length > 4 ? `<b>+${S.e.length - Math.min(4, S.tk.length)}</b>` : S.e.length ? '' : '<b>Eşya yok</b>'}</button>`
        : ''
    }${(S.yara || []).map(y => `<button class="yrb" data-yr="${y}" aria-expanded="${yaraAcik === y}" title="${YARA[y][0]}" aria-label="Yara: ${YARA[y][0]}">${yaraCiz(y)}</button>${yaraAcik === y ? `<p class="yrne pop"><b>${YARA[y][0]}.</b> <em class="ar">Güç</em> ${YARA[y][1]}. <em class="ek">Yük</em> ${YARA[y][2]}.</p>` : ''}`).join('')}</div></div><button class="pac" data-pac="1" aria-expanded="${panelAcik}"><span>Künye</span></button></div>
<div class="g-huy k-ben">${[
      ['Cezbe', 'cezbe', 'Coşmak, semah, hayvanlar'],
      ['Cesaret', 'cesaret', 'Beye, kadıya kafa tutmak'],
      ['Dil', 'dil', 'Söz, şiir, ikna'],
    ]
      .map(
        ([a, h, t]) => `<div class="h" title="${t}. Zarına eklenir"><b>${a}</b><b>${guc(h)}</b><span>${t}</span></div>`,
      )
      .join('')}</div>
<div class="g-boluk k-halk${dn > 2 ? ' cok' : ''}">${S.dost.map(d => bir(d.id, yuzCiz(d.id), DOST_[d.id].kisa, `<i class="bag${d.b <= 1 ? ' az_' : ''}" aria-label="Bağ ${d.b}, en çok 6">${Array.from({ length: 6 }, (_, i) => `<u class="${i < d.b ? 'v' : ''}"></u>`).join('')}</i>`, DOST_[d.id].iyi + (d.b <= 1 ? '. Küsüyor' : d.b >= 5 ? '. Sana bağlı' : ''))).join('')}${S.p ? bir('hayvan', `<svg class="yuz" viewBox="${S.p === 'geyik' ? '0 -100 200 200' : S.p === 'ayı' ? '-10 -56 160 160' : '10 -6 160 160'}" aria-hidden="true"><rect x="-20" y="-110" width="260" height="300" fill="#9fbf83"/>${HAY[S.p] || ''}</svg>`, hayvan, `<small>${DOST[S.p]}</small>`, DOST[S.p]) : ''}${dn || !acildi('y') ? '' : '<p class="bosl">Bölüğünde henüz kimse yok.</p>'}</div>
<div class="g-toprak k-devlet">${acildi('mulk') ? `<div class="ktop"><div class="toprak" aria-hidden="true"><i style="flex:${say('bey')}" class="b"></i><i style="flex:${SATILIR.length - say('bey') - say('ortak')}"></i><i style="flex:${say('ortak')}" class="o"></i></div><p class="tp" title="${say('bey') >= 6 ? 'Bey tekel kurdu, bac 1 arttı.' : 'Bey 6 yere varırsa bac 1 artar.'}"><span><s class="b"></s>Bey <b>${say('bey')}</b></span><span><s class="o"></s>Ortak <b>${say('ortak')}</b></span>${Object.keys(S.yapi).length ? `<span>Yapı <b>${Object.keys(S.yapi).length}</b></span>` : ''}<span>${sofrada() ? 'Sofra kuruldu' : bacNe(-1) ? `Bac <b>${bacNe(-1)}</b>` : 'Bac yok'}</span></p></div>` : '<p class="bosl">Yakalanma sınırı 10.</p>'}</div>
<div class="g-yol">${acildi('yol') ? `<small class="kbas_">Yolun</small>${yol('g')}${yol('t')}${yol('o')}` : kapaliCiz()}</div>`;
    if (degis && eskiYuz && !AZ) HAREKET.yuz(eskiYuz, o.querySelector('.pcer'), pn > +po, PORTRE[pn][0]);
  }
  const AGACIK =
      '<path d="M16 30V16M16 22L7 14M16 20l9-8" stroke="#7a4a30" stroke-width="4" fill="none"/><g stroke="#2a1a18" stroke-width="1.500"><circle cx="7" cy="11" r="6" fill="#c9634a"/><circle cx="25" cy="10" r="6" fill="#5f9a5a"/><circle cx="16" cy="8" r="7" fill="#a98bcb"/></g>',
    devirK_ = t => {
      const e = JSON.parse(t);
      return e.yil + '-' + e.d;
    };
  function ciz(odak) {
    cizim(odak);
    if (!asil) {
      perdeMuhur();
      window.ANLAR?.bak(S, AN);
      window.HATA?.saglam(S);
    }
  }
  function cizim(odak) {
    if (kurulu !== (BOLGE[S.bol] ? S.bol : 'tokat')) {
      if (!BOLGE[S.bol]) S.bol = 'tokat';
      bolgeKur(S.bol);
    }
    yuruyor = 0;
    tur++;
    atlaSil();
    bilgiSil();
    document.querySelectorAll('.zarlar').forEach(e => e.remove());
    const once = eski;
    if (S.f === 'kart' && !S.hep && HEPSI[S.kart] && S.kart !== 'son')
      for (const k of kartKapi(HEPSI[S.kart])) acKapi(k);
    kayit();
    const yeni = S.f === 'yeni';
    tasKoy(yeni ? -1 : S.kon);
    taslar(yeni);
    $('tahta').classList.toggle('sisteyim', !yeni && !!S.sk);
    {
      const g = S.f === 'kart' || S.f === 'sonuc' || S.f === 'bedel' ? HEPSI[S.kart]?.pir : null;
      $('mevsim').textContent = yeni ? '' : S.ruya ? 'Heyhat Sahrası' : g ? g[0] : `${S.d}. devir. ${DIYAR().mev[S.d]}`;
      $('mevbil').hidden = true;
      havaCiz(yeni);
      $('yerad').textContent = yeni
        ? 'Tokat, 1519. Bir kalenderi dervişinin masa oyunu.'
        : `${DIYAR().ad}, ${S.yil}. ${S.gez.length > 1 ? S.gez.length + ' diyar gördün.' : 'Bir kalenderi dervişinin masa oyunu.'}`;
      $('andugme').hidden = yeni || !!S.ruya || !acildi('gorev');
    }
    $('kar').style.display = S.d === 1 ? '' : 'none';
    $('cicek').style.display = S.d === 2 ? '' : 'none';
    $('ates').style.display = S.d >= 2 && !yeni ? '' : 'none';
    const kk = HEPSI[S.kart],
      kartta = S.f === 'kart' || S.f === 'sonuc' || S.f === 'bedel',
      dus = !!S.ruya;
    const yr = yeni
        ? 'tekke'
        : kartta && kk?.pir
          ? 'ruya'
          : dus
            ? kartta
              ? (uyanisMi(S.kart) && kk?.yr
                  ? {}
                  : {
                      d_agac: 'r_agac',
                      d_nemrud: 'r_ates',
                      d_sehir: 'r_sehir',
                      d_geyik: 'r_av',
                      d_behlul: 'r_kopru',
                      d_uyan: 'r_kulhan',
                      d_har1: 'ruya',
                      d_har2: 'r_ates',
                      d_har3: 'r_kopru',
                      d_dukkan: 'r_sehir',
                    })[S.kart] ||
                kk?.yr ||
                'ruya'
              : 'ruya'
            : kartta && kk?.yr && !dus
              ? kk.yr
              : kartta && S.kart === 'kadi_tovbe'
                ? 'kadi'
                : S.f === 'son' && (S.son === 'riza' || S.son === 'bizim')
                  ? 'koy'
                  : S.f === 'son' && S.son === 'fena'
                    ? 'ruya'
                    : KARELER[S.kon][2] === 'kadi'
                      ? 'kadi'
                      : KARELER[S.kon][2] === 'magara'
                        ? 'magara'
                        : DIYAR().sahne[S.kon] || KARELER[S.kon][1],
      yp = yeni || dus || (kartta && (kk?.zn || kk?.ack)) ? '' : S.yapi[S.kon] || '',
      gor = kartta ? kk?.pir : null;
    {
      const z = $('zem');
      if (z.dataset.y !== yr) {
        if (z.dataset.y && !AZ) {
          const e = z.cloneNode();
          e.id = '';
          e.classList.add('eski');
          z.after(e);
          setTimeout(() => e.remove(), 950);
        }
        z.dataset.y = yr;
        z.style.backgroundImage = `url(gorseller/sahne_${yr}.webp)`;
      }
      window.SAHNEOYNA?.vakit(vakit());
      window.SAHNEOYNA?.sec(yr, yeni || dus ? 0 : S.d);
      if (z.dataset.k !== String(S.kon) + S.f.startsWith('kart')) {
        z.dataset.k = String(S.kon) + S.f.startsWith('kart');
        KUKLA.yerDegisti();
      }
      document.documentElement.dataset.vakit = yeni || dus ? '' : vakit();
    }
    {
      const r = dus && kartta ? FASIL.resim(kk) : '';
      $('orta').classList.toggle('kusdonu', !!r && FASIL.kusMu(kk));
      if (r) $('sahne').innerHTML = r;
      else {
        $('sahne').innerHTML =
          yp && !gor ? `<g transform="translate(880 440) scale(.34)">${YAPIBUYUK.YAPI[yp]}</g>` : '';
        if (kartta && kk?.glg)
          $('sahne').insertAdjacentHTML(
            'beforeend',
            `<g class="glgyer" transform="translate(268 -4) scale(.76)"><g class="glgs">${dervisSvg(TIP[S.glg?.tip] ? S.glg.tip : 'meczup').replace(/ id="kol"/, '')}</g></g>`,
          );
      }
    }
    kilikGiy(S.tip, yeni ? [] : S.tk);
    nisanTak(yeni ? { g: 0, t: 0, o: 0 } : S.rut, yeni ? null : S.tk);
    $('hayvan').style.display = gor ? 'none' : '';
    KADRO.ciz({
      S,
      k: kk,
      ne: S.f,
      yeni,
      dus,
      pir: gor,
      kon: S.bol + S.kon,
      mc: S.f === 'kart' && S.kart !== 'son' && kk ? meclis(kk) : null,
    });
    document.documentElement.dataset.kor = yeni
      ? 1
      : S.f === 'kart' && HEPSI[S.kart]?.hesap
        ? 'm' // Hesap Günü: kenarlardan meşale ışığı vurur
        : dus
          ? 'r'
          : gor
            ? Math.max(3, portreKademe(S.h))
            : portreKademe(S.h);
    // Şüphe 8 ve üstünde ekranın köşeleri kararır, ağır ağır soluk alır (#supgol)
    document.documentElement.classList.toggle('supheli', !yeni && !dus && S.f !== 'son' && S.s >= 8);
    document.documentElement.classList.toggle('duste', dus);
    $('dus3').innerHTML =
      S.f === 'kap'
        ? S.ruya.kap
            .map(
              id =>
                `<button data-kap="${id}"><svg viewBox="0 0 64 64" aria-hidden="true">${DUS_IK[id] || ''}</svg>${HEPSI[id].kapi}</button>`,
            )
            .join('')
        : '';
    mulkCiz();
    mevsimCiz(yeni);
    gorevIsaret();
    zarCiz();
    olcuCiz(yeni);
    if (dAcik && !yeni) defterAc(dAcik);
    kunyeCiz(yeni);
    $('gunce').innerHTML = S.gun.length
      ? S.gun
          .slice(0, 9)
          .map(g => `<li>${esc(g)}</li>`)
          .join('')
      : '<li>Henüz yola çıkılmadı.</li>';
    const o = $('olay'),
      yer = S.ruya ? 'Heyhat Sahrası' : S.zn ? (S.zn.ac ? 'Ocak başı' : 'Kale') : KARELER[S.kon][0].replace('- ', '');
    let H = '';
    const not = S.not ? `<p><b>${esc(S.not)}</b></p>` : '';
    if (yeni)
      H = `<h2>Dört vuruş</h2><p>Ustura önce sakala değdi: dünya sevgisi. Sonra bıyığa: benlik. Sonra saça: kibir. En son kaşa: perde. Pir aynayı uzattı. “Bu yüzü kimse tanımaz,” dedi. “Artık istediğin yere gidebilirsin.”</p><label for="ad"><b>Sana ne desinler?</b></label><input id="ad" maxlength="24" value="${esc(S.ad || 'Üryan Abdal')}"><p class="sor"><b>Yola kim çıkıyor?</b></p><div class="huylar" role="radiogroup" aria-label="Karakterin">${Object.entries(
        TIP,
      )
        .map(
          ([i, t]) =>
            `<label><input type="radio" name="tip" value="${i}" ${i === S.tip ? 'checked' : ''}>${kilikBas(i)}<span><b>${t[0]}</b></span></label>`,
        )
        .join(
          '',
        )}</div><div id="tipne">${tipNe()}</div><p class="sor"><b>Hangi kapıdan gireceksin?</b></p>${zorSec('zrl')}<label class="hepac"><input type="checkbox" id="hepac" ${S.hep ? 'checked' : ''}><span><b>Bütün kapılar açık</b><small>Oyunu biliyorsan işaretle. Boş bırakırsan her şey sırası gelince açılır, Muharrem Dede anlatır.</small></span></label><button class="ana" data-a="basla">Yola çık</button>`;
    const ip = yeni ? '' : ipucu(),
      IP = ip ? `<p class="ipucu"><b>Muharrem Dede</b> ${ip}</p>` : '',
      gn = !yeni && S.kon && !S.ruya ? gonul() : 0,
      GN = gn ? ` <span class="gonul" title="Buranın gönlü ${gn}/5">${'♥'.repeat(gn)}</span>` : '';
    if (S.f === 'zar') {
      const L = isler(),
        kal = HAK() - S.yapt.length,
        ac = q =>
          q[0].startsWith('sar_')
            ? `${YARA[q[0].slice(4)][0]} geçer. ${q[2].r ? 'Rızık −1' : 'Bedelsiz'}`
            : q[0] === 'dilen'
              ? `${S.ny?.id === 'dilen' ? 'Niyetini bozar. ' : ''}Rızık +${1 + dilenEk()}${rut('g', 1) ? '' : ' ya da +' + (2 + dilenEk())}${S.h > 6 ? ', Hâl −1' : ''}`
              : q[0] === 'hayrat'
                ? `Her malzemeden 2 gider. Gönül +1, Feyz +${HAYRAT}`
                : q[0] === 'insa'
                  ? 'Aşevi, çeşme, zaviye…'
                  : q[0] === 'esrar'
                    ? `Bir meclis kurulur. Cür’a −1${kusYol() ? '. ' + DOST_[kusYol().id].kisa + ' yumuşar' : ''}`
                    : q[0] === 'siz'
                      ? 'Bir söylenti bırak. Devirde bir'
                      : q[0] === 'bayrak'
                        ? 'Üç yolu var, zar ister. Devirde bir'
                        : q[0] === 'siskar'
                          ? 'Sonraki yolda tek zar. Bey toprağında bac yok'
                          : q[0] === 'tezgah'
                            ? q[3]
                              ? 'Bu devirde alacağını aldın'
                              : 'Eşya al, hakkından yemez. Devirde bir'
                            : q[0] === 'deyis'
                              ? S.diz.length < 3
                                ? `3 dize gerek, sende ${S.diz.length}`
                                : `${S.diz.length} dizen var, üçünü birleştir`
                              : q[0] === 'uyu'
                                ? 'Heyhat Sahrası, ' + (tak('Müttekâ') ? 'dört' : 'üç') + ' durak'
                                : q[0] === 'sema'
                                  ? etkiYaz(q[2]) +
                                    (S.yara?.length ? '. Üç dönüş yarayı uyuşturur' : '. Döndükçe artar')
                                  : etkiYaz(q[2]) || 'Bir avuç adak';
      H = `<p class="yer">${yer}${GN}</p><h2>${S.kon ? 'Konakta' : 'Yol seni bekliyor'}</h2>${IP}${not}${HATIRA.niyetSatir()}<p>${kal > 0 ? `Yola çıkmadan ${kal === 3 ? 'üç iş' : kal === 2 ? (S.yapt.length ? 'iki iş daha' : 'iki iş') : 'bir iş daha'} yapabilirsin.` : 'Bu konakta yapacağını yaptın.'} ${(n => {
        const y = yolRizik(S.adim + 1);
        return y
          ? `Bu yürüyüş ${y} Rızık götürür${sofraYuk(S.adim + 1) ? ', sofran kalabalık' : ''}.`
          : 'Bu yürüyüş Rızık götürmez.';
      })()}</p>${havaSatir()}${perdeSatir()}${yaraIpucu(L)}${gorevler(S.kon)
        .map(
          q =>
            `<button class="gvb ${q[0]}" data-gb="${q[0]}" data-g="${q[1]}" ${q[4] ? 'disabled' : ''}>${yuzYeni(GOREV[q[1]].yuz)}<span>${q[2]}<small>${q[3]}</small></span></button>`,
        )
        .join('')}${
        gecitte() && acikDiyar().length
          ? `<button class="gvb harb" data-har="1"><svg class="yuz" viewBox="-8 -8 48 48">${IK.yol}</svg><span>Anadolu haritasını aç<small>${acikDiyar()
              .map(i => BOLGE[i].ad)
              .join(', ')} yolu açık</small></span></button>`
          : ''
      }<div class="uc isler">${L.map(q => `<button data-e="${q[0]}" ${q[3] ? 'disabled' : ''}>${q[1]}<small>${ac(q)}</small></button>`).join('')}</div><button class="ana" data-a="yuru">Zar at</button>`;
    }
    if (S.f === 'tezgah')
      H = `<p class="yer">${yer}</p><h2>Tezgâh</h2><p>“Her şeyin karşılığı var,” diyor tezgâhtar, “akçeden başka.”</p><div class="yapilar tez">${tezgah()
        .map(
          n =>
            `<button data-al="${n}" ${Object.entries(tezBedel(n)).every(([a, v]) => S.mz[a] >= v) ? '' : 'disabled'}>${esyaCiz(n)}<span>${n}</span><small>${ESYALAR[n][1]}. ${YERLER[ESYALAR[n][0]][0]} taşınır.</small><small class="bd">${Object.entries(
              tezBedel(n),
            )
              .map(([a, v]) => `<i class="${S.mz[a] < v ? 'yok' : ''}">${malCiz(a)}${v}</i>`)
              .join('')}</small></button>`,
        )
        .join('')}</div><button class="yan" data-a="insayok">Vazgeç</button>`;
    if (S.f === 'semah') {
      const m = S.sem,
        son = m.n >= SEMSON,
        dl = semDolu();
      H = `<p class="yer">${yer}${GN}</p><h2>Semah</h2><div class="semd" role="img" aria-label="${m.n}. dönüş, en çok ${SEMSON}">${[1, 2, 3, 4].map(i => `<i class="${i <= m.n ? 'v' : ''}"></i>`).join('')}</div><p><b>${SEMSOZ[m.n]}</b></p>${m.z ? `<p class="zr">${m.z}</p>` : ''}<p>Durursan <b>Hâl +${m.h}</b> senin. ${son ? 'Bundan ötesi yok.' : dl ? 'Hâlin dolmak üzere, fazlası taşar.' : 'Bir daha dönersen Hâl 1 artar. Düşersen ' + (semYari() ? 'kazancın yarıya iner, <b>Kınanma +1</b>.' : 'kazancın gider, <b>Kınanma +1, Şüphe +1</b>.')}${m.n < 3 && S.yara?.length ? ' Üçüncü dönüşten sonra yaranı bedelsiz sararsın. Sarmazsan yolda bazı gözler bu izi tanır.' : ''}${m.n < 4 && semYol() ? ' Dördüncüde seyredenlerden biri ardına düşer.' : ''}</p><div class="uc isler semb"><button data-sm="dur">Dur<small>Hâl +${m.h}</small></button>${asil && !egIzin.includes('ritim') ? '' : `<button data-sm="ritim" class="ritb" ${son || dl ? 'disabled' : ''}>Ritimle dön<small>${son || dl ? 'Yeter' : 'Bendire uy, vuruşta bas'}</small></button>`}<button data-sm="don" ${son || dl ? 'disabled' : ''}>${asil ? 'Bir daha dön' : 'Zarla dön'}<small>${son || dl ? 'Yeter' : `Ayakta kalma %${sans('cezbe', semHedef())}, Cezbe zarı`}</small></button></div>`;
    }
    if (S.f === 'soylenti') {
      const w = S.siz || sizKim(),
        T = IZLER.IZ[w],
        p = y => `Dil zarı, tutma şansı %${sans('dil', sizZor(w, y))}`,
        n = w === 'izci' ? 'Hafiye 2 yürüyüş geri kalır' : 'Emin yön değiştirir, Teftiş −2',
        kp = y => w === 'emin' && !sizYer(y).length;
      H = `<p class="yer">${yer}${GN}</p><h2>${T.b}</h2>${IP}<p>${T.x} Tutmazsa Şüphe +2.</p><div class="sec">${[
        [
          'geri',
          'Geri yola yolla',
          kp(-1) ? 'Geride gidecek yeri yok' : `${p(-1)}. ${n}`,
          kp(-1),
          w === 'izci' ? 'Geri yürürsen yalan çözülür.' : '',
        ],
        [
          'ileri',
          'İleri yola yolla',
          kp(1) ? 'İleride gidecek yeri yok' : `${p(1)}. ${n}`,
          kp(1),
          w === 'izci' ? 'İleri yürürsen yalan çözülür.' : '',
        ],
        [
          'adak',
          'Bir çobana adak ver, o konuşsun',
          `Zar yok. Adak −1, ${w === 'izci' ? 'hafiye 1 yürüyüş geri kalır' : 'Teftiş −1'}`,
          S.mz.A < 1,
          '',
        ],
      ]
        .map(
          (q, i) =>
            `<button data-siz="${q[0]}" ${q[3] ? 'disabled' : ''} style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${q[1]}</span><small>${q[2]}. ${q[3] ? '' : q[4]}</small></button>`,
        )
        .join(
          '',
        )}<button data-a="insayok" style="animation-delay:.5s">${CERAG}<span>Vazgeç</span><small>Bugün yalan yok.</small></button></div>`;
    }
    if (S.f === 'bayrak') {
      const Q = HESAPGUNU.BAYRAK;
      H = `<p class="yer">${yer}${GN}</p><h2>${Q.b}</h2>${IP}<p>${Q.x}</p><div class="sec">${Object.entries(Q.yol)
        .map(([y, q], i) => {
          const kp = bayrakKapali(y),
            p = sans(q.huy, bayrakZor(q));
          return `<button data-byr="${y}" ${kp ? 'disabled' : ''} style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${q.ad}</span><small>${kp || `${HUY[q.huy]} zarı. ${q.pay ? 'Rızık −1. ' : ''}Tutarsa ${etkiYaz(q.e)}${q.ek ? ', ' + q.ek : ''}. Tutmazsa ${q.kot}.`}</small>${kp ? '' : `<span class="o ${p < 40 ? 'az' : p < 67 ? 'orta' : ''}">%${p}<span>şans</span></span>`}</button>`;
        })
        .join(
          '',
        )}<button data-a="insayok" style="animation-delay:.5s">${CERAG}<span>Vazgeç</span><small>Bez biraz daha sallansın.</small></button></div>`;
    }
    if (S.f === 'insa')
      H = `<p class="yer">${yer}${GN}</p><h2>Ne kuralım?</h2><p>Heybende: ${Object.keys(MAL)
        .slice(0, 4)
        .map(a => `${MAL[a][0]} ${S.mz[a]}`)
        .join(', ')}.</p><div class="yapilar">${Object.entries(YAPI)
        .map(
          ([id, y]) =>
            `<button data-k="${id}" ${karsila(y) && !dolu(id) ? '' : 'disabled'}>${yapiCiz(id)}<span>${y.ad}</span><small>${dolu(id) ? 'Bundan daha fazlasına gerek yok' : y.ne}</small><small class="bd">${Object.entries(
              bedeli(y),
            )
              .map(([a, v]) => `<i class="${S.mz[a] < v ? 'yok' : ''}">${malCiz(a)}${v}</i>`)
              .join('')}</small></button>`,
        )
        .join('')}</div><button class="yan" data-a="insayok">Vazgeç</button>`;
    if (S.f === 'yol') {
      const y = yollar();
      H = `<p class="yer">${yer}</p><h2>${S.tay ? 'Tayy-i mekân' : S.nef ? 'Nefesin seni nereye götürsün?' : 'Hangi yoldan?'}</h2><p>${S.nef ? 'Zarı dinlemiyorsun. İstediğin kadar ileri.' : S.tay ? 'Haritada parlayan duraklardan birine bas. Yol kalmadı, yalnız varmak var.' : S.zar.length === 1 ? `Siste tek zar yuvarlandı: ${S.zar[0]}. Bey toprağından bac ödemeden geçersin.` : new Set(S.zar).size === 1 ? `Zarların hepsi ${S.zar[0]}.` : `Zarlar ${S.zar.slice(0, -1).join(', ')} ve ${S.zar.at(-1)}. Birini seç.`}${!S.tay && S.d === 1 && !Y('sefer2') && (DIYAR().kar || []).length ? ' Kar altındaki duraklar atlanır.' : ''}${kural('dersim') && !S.nef && Math.max(...S.zar) > 4 ? ' Yol sarp, bir çırpıda en çok 4 durak.' : ''}${havaT() === 'firtina' && !S.nef && !S.tay && Math.max(...S.zar) > 3 ? ' ' + havaAd() + ' var, bir çırpıda en çok 3 durak.' : ''}${havaT() === 'sis' && !S.tay ? ' Sis çökmüş, iki durak ötesi seçilmiyor.' : ''} ${S.tay ? '' : 'Tahtada parlayan kareye de basabilirsin.'}</p><div class="yollar">${(S.tay
        ? []
        : y
      )
        .map(([n, h], i) => {
          const q = KARELER[h % 24],
            m = S.mulk[h];
          if (h < 24 && sisli(h))
            return `<button data-y="${n}" data-h="${h}" class="sisy" style="animation-delay:${0.1 + i * 0.07}s;--r:#cfd8de">${HAVA.simge('sis')}<span>Sisin içi</span><small>${n < 0 ? -n + ' geri' : h - S.kon + ' ileri'}</small></button>`;
          return `<button data-y="${n}" data-h="${h % 24}" style="animation-delay:${0.1 + i * 0.07}s;--r:${RENK[q[1]]}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.yer(q)}</svg><span>${h === 24 ? adi(0) : q[0].replace('- ', '')}</span><small>${n < 0 ? -n + ' geri' : h - S.kon + ' ileri'}${h === 24 ? '. Devir biter' : m === 'bey' ? `. <b class="kt">Beyin malı</b>${S.sk ? ', siste geçersin' : ''}` : m === 'ortak' ? '. <b class="iy">Ortak</b>' : ''}</small></button>`;
        })
        .join(
          '',
        )}</div>${S.tay ? '<button class="yan" data-a="tayyok">Vazgeç, zarı dinle</button>' : Y('mekan') && S.nf >= 2 && !S.nef ? '<button class="yan tayb" data-a="tay">Tayy-i mekân, dilediğin durağa var <b>2 Nefes</b></button>' : ''}${S.tay ? '' : S.nef ? '<button class="yan" data-a="nefyok">Vazgeç, zarı dinle</button>' : S.nf && acildi('nf') ? `<button class="yan" data-a="nef">Nefes harca, yolu kendin seç <b>${S.nf} nefesin var</b></button>` : ''}`;
    }
    if (S.f === 'kap')
      H = `<p class="yer">Heyhat Sahrası</p><h2>${['Uykuya vardın', 'Çöl sürüyor', 'Bir durak daha', 'Son durak'][S.ruya.n >= 2 + tak('Müttekâ') ? 3 : S.ruya.n]}</h2>${IP}<p>${['Tokat yok, yol yok, zar yok. Kumun üstünde üç şey görünüyor. Hangisine yürürsen o yaklaşacak.', 'Arkana baktın, geldiğin yer silinmiş. Yine üç şey görünüyor.', 'Müttekâna yaslandın, uyku seni bırakmadı. Üç şey daha görünüyor.', 'Ufuk ağarıyor. Uyanmadan bir yere daha varabilirsin.'][S.ruya.n >= 2 + tak('Müttekâ') ? 3 : S.ruya.n].replace(/([üÜ])ç şey/, (m, u) => (S.ruya.kap.length > 3 ? (u === 'ü' ? 'dört' : 'Dört') + ' şey' : m))}</p><div class="kapilar">${S.ruya.kap.map((id, i) => `<button data-kap="${id}" style="animation-delay:${0.15 + i * 0.12}s"><svg viewBox="0 0 64 64" aria-hidden="true">${DUS_IK[id] || ''}</svg><span>${HEPSI[id].kapi}</span></button>`).join('')}</div>`;
    if (S.f === 'bedel') {
      const k = HEPSI[S.kart];
      H = `<p class="yer">${yer}</p><h2>Oldu, ama bedeli var</h2><p>${S.sonuc.z} Kıl payı kaldı. İstediğini alırsın, karşılığında bir şey bırakırsın.</p><div class="sec">${S.sonuc.b.map((b, i) => `<button data-i="${i}" style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${b.y}</span><small>${b.n}</small></button>`).join('')}</div>`;
    }
    if (S.f === 'kart') {
      const k = HEPSI[S.kart],
        son = S.kart === 'son';
      const oz = c =>
          c.yol
            ? ` <em class="oz" style="color:${MADEN[c.yol[1]]}">${RUTBE[c.yol[0]].ad} ${ROMA[c.yol[1]]}</em>`
            : c.tip
              ? ` <em class="oz">${TIP[c.tip][0]}</em>`
              : c.yara
                ? ` <em class="yrk">${yaraCiz(c.yara)}${YARA[c.yara][0]}</em>`
                : c.ara
                  ? ' <em class="oz">Deyiş</em>'
                  : '',
        mc = son ? [] : meclis(k),
        yz = i =>
          mc
            .filter(m => m.en === i)
            .map(m => yuzCiz(m.id))
            .join(''),
        tr = c =>
          k.id.startsWith('bast') || ozelK(k)
            ? ''
            : acildi('dar') && uyum(c) > 0
              ? ' <b class="ters">Huyuna ters.</b>'
              : '',
        ny = c => (HATIRA.bozar(c) ? ' <b class="ters">Niyetini bozar.</b>' : ''),
        ct = i => (k.cat ? `<b>${HATIRA.tarafYaz(k, i)}</b>` : '');
      H = `<p class="yer">${yer}${GN}</p>${k.cat ? k.cat.map(d => yuzCiz(d, 'iri')).join('') : k.dost ? yuzCiz(k.dost, 'iri') : k.gorev ? yuzYeni(k.yuz, 'iri') : ''}${ozEtiket(k)}<h2>${k.b}</h2>${IP}${not}<p>${CANLI.belirt(
        ozMetin(
          ozGiris(k) +
            (k.esik && S.retz?.[k.esik[0]]
              ? 'Geçen sefer istememiştin, kimse de ısrar etmedi. Aradan zaman geçti, aynı söz yeniden açıldı. '
              : '') +
            yerel(k.x2 && (k.id === 'teftis' ? S.gk.teftis > 1 : S.deli) ? k.x2 : k.x)
              .replace('{iz}', S.izne?.[0] || 'Bir iş')
              .replace('{yer}', S.izne?.[1] || 'yol'),
        ),
      )}</p>${k.esik ? esikCiz(k.esik) : ''}${k.cat && (S.diz?.length || 0) < 3 && kez('ara', 1) ? '<p class="zr">Kulağında üç dize olsaydı aralarına bir deyiş koyabilirdin.</p>' : ''}<div class="sozler">${hatir(k)}${meclisCiz(mc)}</div><div class="sec">${(son
        ? sonKart()
        : k.c
      )
        .map((c, i) => {
          if (!son && !acikMi(c)) return '';
          if (son)
            return `<button class="${c[1] === 'istanbul' && c[2] ? 'enbuyuk' : ''}" data-i="${i}" style="animation-delay:${0.25 + i * 0.09}s" ${c[2] ? '' : 'disabled'}>${CERAG}<span>${c[0]}</span><small>${c[3]}</small></button>`;
          if (!Array.isArray(c[1]))
            return `<button data-i="${i}" ${c.yara ? 'class="yarali" ' : ''}style="animation-delay:${0.35 + i * 0.1}s">${CERAG}<span>${c[0]}${oz(c)}${yz(i)}</span><small>${ct(i)}${c.ne || etkiYaz(c[1]) || (k.gorev ? 'Bir şey değişmez' : 'Belli etmez')}.${tr(c)}${ny(c)}</small></button>`;
          const by = sans(c[1][0], hedef(c) - PAY()) - sans(c[1][0], hedef(c)),
            y = sans(c[1][0], hedef(c)),
            kotu = kotuE(c, c[6] && S.deli ? c[6][0] : c[4]);
          return `<button data-i="${i}" style="animation-delay:${0.35 + i * 0.1}s">${CERAG}<span>${c[0]}${oz(c)}${yz(i)}</span><small>${ct(i)}${HUY[c[1][0]]} zarı.${zorluk(c) ? ` ${zorluk(c) > 0 ? 'Zorlaştı +' : 'Kolaylaştı −'}${Math.abs(zorluk(c))}.` : ''}${tr(c)}${ny(c)}${c[6] && S.deli ? ' Numaranı biliyorlar.' : ''}${c[2]?.e && !S.e.includes(c[2].e) ? ` Tutarsa ${c[2].e}.` : ''}${kotu.s > 0 && supOn(kotu.s).v ? ' Tutmazsa Şüphe artar.' : kotu.r < 0 ? ' Tutmazsa Rızık azalır.' : ''}</small><span class="o ${y < 40 ? 'az' : y < 67 ? 'orta' : ''}">%${y}<span>${by ? `+%${by} bedelli` : 'şans'}</span></span></button>`;
        })
        .join('')}</div>${k.n ? `<details><summary>Tarih notu</summary>${k.n}</details>` : ''}${sozBag(k)}`;
    }
    if (S.f === 'sonuc') {
      const k = HEPSI[S.kart];
      H = `<p class="yer">${yer}</p><h2>${k.b}</h2>${IP}${S.sonuc.z ? `<p><b>${S.sonuc.y ? 'Oldu, bedelini ödedin.' : S.sonuc.ok ? 'Tuttu.' : 'Tutmadı.'}</b> ${S.sonuc.z}</p>` : ''}<p>${CANLI.belirt(HEPSI[S.kart].bol ? S.sonuc.t : yerel(S.sonuc.t))}</p><ul class="cip">${S.sonuc.c.map(c => `<li class="${c[1] ? 'kotu' : ''}">${c[0]}</li>`).join('')}</ul>${S.sonuc.yara ? yaraKutu(S.sonuc.yara) : ''}${S.sonuc.dz !== undefined ? DEYIS.kutu(S.sonuc.dz) : ''}${S.sonuc.m?.length ? `<div class="tepki">${S.sonuc.m.map(([id, v]) => `<span class="${v < 0 ? 'kt' : 'iy'}">${yuzCiz(id)}${DOST_[id].kisa} ${v > 0 ? 'memnun' : 'küstü'}</span>`).join('')}</div>` : ''}${S.hm ? `<button class="gvb himb" data-agac="1"><svg class="yuz" viewBox="-6 -6 44 44">${AGACIK}</svg><span>${S.hm} Himmetin var<small>Yol ağacından bir dal aç</small></span></button>` : ''}${S.onc && Y('zaman') && S.zmn !== devirK_(S.onc) ? `<button class="yan tayb" data-a="geri">Tayy-i zaman, bu seçimi geri sar <b>devirde bir</b></button>` : ''}<button class="ana" data-a="devam">Devam et</button>${k.n ? `<details><summary>Tarih notu</summary>${k.n}</details>` : ''}${sozBag(k)}`;
    }
    if (S.f === 'son') {
      const s = SONLAR[S.son];
      H = `${{ terk: 1, taht: 1 }[S.son] ? `<div class="finres" data-film="${S.son === 'terk' ? 'tahtbos' : 'oturus'}"></div>` : ''}<h2>${s[0]}</h2>${window.SONSAHNE?.var(S.son) ? '<button class="yan sonizle" data-son-izle="1">Sahneyi yeniden izle</button>' : ''}<button class="yan menoku" data-men="1">Menakıbnameni oku</button><p>${CANLI.belirt(yerel(s[1]))}</p>${{ terk: 1, taht: 1 }[S.son] ? FINAL.ozet(S.fin) : ''}<p><b>Devletin defteri:</b> ${yerel(DEFTER[S.son])}</p><p>${S.ilk === 'isyan' ? 'Önce borular çalmıştı, emin sonra geldi.' : S.ilk === 'teftis' ? 'Önce emin gelmişti, borular geç kaldı.' : 'Ne emin yetişti ne borular.'} Geride beyin ${say('bey')} yeri, halkın ${say('ortak')} ortak yeri kaldı.${
        Object.keys(S.yapi).length
          ? ' Ayakta kalanlar: ' +
            Object.entries(S.yapi)
              .map(([i, y]) => adi(i) + ' ' + YAPI[y].ad.toLocaleLowerCase('tr'))
              .join(', ') +
            '.'
          : ''
      }${S.dost.length ? ' Son güne kadar yanında: ' + S.dost.map(d => DOST_[d.id].kisa).join(', ') + '.' : ''}</p>${
        ['g', 't', 'o'].some(y => S.rut[y])
          ? `<p>Rütbelerin: ${['g', 't', 'o']
              .filter(y => S.rut[y])
              .map(y => `${RUTBE[y].ad} ${ROMA[S.rut[y]]}, ${RUTBE[y].b[S.rut[y] - 1][0]}`)
              .join('. ')}.</p>`
          : ''
      }<p><b>${esc(S.ad)}</b> yolu Hâl ${S.h}, Kınanma ${S.k} ve ${S.y} yoldaşla bitirdi.</p><div class="devriye"><h3>Başka bir donda doğ</h3><p class="gah">“${GAH[(S.adim + S.kon) % GAH.length]}”<small>Kaygusuz Abdal, Budalanâme</small></p><p>${S.don ? `Bu ${S.don + 1}. donundu. ` : ''}Yapıların, ortak yerlerin, makamın ve ağacın kalır, gerisini bırakırsın. Yol bir derece sarplaşır.</p><div class="donlar">${donlar()
        .map(
          t =>
            `<button data-a="don" data-t="${t}">${kilikBas(t)}<b>${TIP[t][0]}</b><small>Gâh ${DON_SOZ[t]}</small></button>`,
        )
        .join(
          '',
        )}</div></div>${{ terk: 1, taht: 1 }[S.son] ? FINAL.not : ''}<button class="ana" data-a="yeni">Baştan başla</button>`;
    }
    if (kaldi)
      H = `<div class="kaldik" role="status"><i aria-hidden="true">${portreDede()}</i><p>${kaldi}</p></div>` + H;
    o.innerHTML = H;
    o.classList.remove('gel', 'cevir', 'git', 'sars', 'hepsi');
    o.classList.toggle('esikli', S.f === 'kart' && !!HEPSI[S.kart]?.esik);
    o.classList.toggle('pirli', S.f === 'kart' && !!HEPSI[S.kart]?.pir);
    if (odak && !CANLI.az) {
      void o.offsetWidth;
      o.classList.add(S.f === 'sonuc' ? 'cevir' : 'gel');
    }
    if (S.f === 'son') HIKAYEOYNA.kart(o, S.tip, S.tk);
    {
      // Ocak başında odun çıtırdar; kışın ve gece dışında, açık yolda kır sesi gelir
      const ic = ['kadi', 'pazar', 'magara', 'ruya', 'zindan', 'ocak'].includes(yr),
        ocak = !yeni && !dus && ['tekke', 'ocak'].includes(yr),
        kir =
          !yeni &&
          !dus &&
          !ic &&
          S.f !== 'son' &&
          S.d !== 1 &&
          vakit() !== 'gece' &&
          !['deniz', 'makam', 'tunel', 'obruk'].includes(yr);
      HAVA.kur(yeni || dus ? '' : havaT(), S.d === 1, ic, ocak ? 'ocak' : kir ? 'acik' : '');
    }
    HAREKET.sahne({
      odak,
      buyuk: S.f === 'kart' && /^(isyan|teftis)/.test(S.kart) ? { sure: 2600, ad: HEPSI[S.kart].b, ofke: true } : null,
      yeni,
      dus,
      bol: S.bol,
      mv: yeni || dus ? 0 : S.d,
      vakit: yeni || dus ? '' : vakit(),
      sofra: !yeni && !dus && sofrada() ? SATILIR.map(i => NOKTALAR[i]) : null,
      ilkSofra: S.f === 'kart' && S.kart === 'sofra',
      kor: document.documentElement.dataset.kor,
      ne: S.f,
      an: S.f + S.kart + S.adim + (S.ruya ? S.ruya.n : ''),
      kon: S.bol + S.kon,
      pir: S.f === 'kart' ? gor : null,
    });
    HAREKET.sigdir();
    if (S.f === 'son') window.MENAKIB?.kaldir(S);
    if (S.f === 'son' && odak && sonGor !== S.adim + S.son + (S.don || 0)) {
      sonGor = S.adim + S.son + (S.don || 0);
      sonIzle();
    }
    if (once && !yeni) {
      const f = Object.keys(OLCU)
        .map(a => [a, S[a] - once[a]])
        .filter(q => q[1]);
      if (f.length) CANLI.ucur(f);
    }
    if (odak) {
      o.focus({ preventScroll: true });
      if (EN() < 620)
        (S.f === 'zar' ? $('olcu') : o).scrollIntoView({ block: 'start', behavior: AZ ? 'auto' : 'smooth' });
    }
  }
  let sonGor = '';
  const sonIzle = () =>
    window.SONSAHNE?.ac(S.son, {
      tip: S.tip,
      tk: S.tk,
      ad: S.ad,
      baslik: SONLAR[S.son][0],
      yazi: yerel(SONLAR[S.son][1]).replace(/<[^>]+>/g, ''),
    });
  // DİYARIN KAPANIŞI: ana iş bitince o diyarın küçük sahnesi bir kez oynar, yol sonra sürer
  const vedaVar = () =>
    S.f === 'sonuc' &&
    !S.ruya &&
    S.kart === DIYAR().ana + '_s' &&
    S.gv.bit.includes(DIYAR().ana) &&
    !S.veda?.[S.bol] &&
    !!window.SONSAHNE?.veda(S.bol);
  function vedaAc() {
    const b = S.bol,
      an = S.adim,
      ort = say('ortak');
    S.veda = { ...S.veda, [b]: 1 };
    kayit();
    const git = () => {
      if (S.bol === b && S.adim === an && S.f === 'sonuc') $('olay').querySelector('[data-a="devam"]')?.click();
    };
    if (
      !SONSAHNE.vedaAc(
        b,
        {
          tip: S.tip,
          tk: S.tk,
          ad: S.ad,
          ek:
            ort > 1
              ? `Arkanda ${ort} ortak yer kaldı.`
              : S.dost.length
                ? `Yanında ${S.dost.map(d => DOST_[d.id].kisa).join(', ')} vardı.`
                : '',
        },
        git,
      )
    )
      git();
  }
  const sifir = () => {
    const a = S.ad,
      t = S.tip,
      z = S.zrl;
    S = JSON.parse(JSON.stringify(BOS));
    S.ad = a;
    S.tip = t;
    S.zrl = z ?? 1;
    ciz(1);
  };
  // kart açılırken sahneye ya da haritaya basmak da yazıyı tamamlar
  $('orta').addEventListener('click', ev => {
    if (!ev.target.closest('button,a,summary,#olay')) $('olay').classList.add('hepsi');
  });
  $('olay').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) {
      if (!ev.target.closest('summary,label,input')) $('olay').classList.add('hepsi');
      return;
    }
    if (b.dataset.s) return SOZLUK_.ac(b.dataset.s);
    if (b.dataset.men) return MENAKIB.oku();
    if (b.dataset.sonIzle) return sonIzle();
    if (b.disabled || yuruyor) return;
    const d = b.dataset;
    if (d.i) basla_sec(+d.i, b);
    else if (d.e) eylem(d.e);
    else if (d.sm) d.sm === 'don' ? semahDon() : d.sm === 'ritim' ? semahRitim() : semahDur();
    else if (d.siz) izSal(d.siz);
    else if (d.byr) bayrakSor(d.byr);
    else if (d.k) insa(d.k);
    else if (d.al) tezgahAl(d.al);
    else if (d.gb) gorevAc(d.gb, d.g);
    else if (d.har) anadoluAc(acikDiyar().find(i => !S.gez.includes(i)) || acikDiyar()[0]);
    else if (d.a === 'basla') {
      S.ad = $('ad').value.trim() || 'Üryan Abdal';
      S.gun = ['Çehar darb oldun, zaviyeden çıktın.'];
      yolaCik();
      gecis(() => {
        ciz(1);
        ses('kart');
      });
    } else if (d.a === 'yuru') at();
    else if (d.a === 'insayok') {
      S.f = 'zar';
      gecis(() => ciz(1));
    } else if (d.y) yuru(+d.y);
    else if (d.a === 'nef' || d.a === 'nefyok') {
      S.nef = d.a === 'nef' ? 1 : 0;
      ciz(1);
    } else if (d.a === 'tay' || d.a === 'tayyok') {
      S.tay = d.a === 'tay' ? 1 : 0;
      ciz(1);
    } else if (d.a === 'geri') geriSar();
    else if (d.agac) agacAc();
    else if (d.a === 'don') donDeg(d.t);
    else if (d.kap) kapiSec(d.kap);
    else if (d.a === 'devam' && vedaVar()) vedaAc();
    else if (d.a === 'devam') {
      const es = KARTLAR.esrar.some(k => k.id === S.kart);
      S.f = 'zar';
      if (HATIRA.zindan());
      else if (bitti()) {
        S.ruya = null;
      } else if (S.ruya) {
        dusDevam();
        gecis(() => {
          ciz(1);
          ses('pir');
        });
        return;
      } else if (es && uykuVar()) return uyu();
      else if (S.sira.length) {
        let id;
        while ((id = S.sira.shift()) && HEPSI[id].dost && !dostum(HEPSI[id].dost));
        if (id) {
          S.kart = id;
          S.f = 'kart';
          gordum(id);
        }
      } else if (!asil && acildi('mulk') && HATIRA.niyetVakti()) {
        S.kart = 'niyet';
        S.f = 'kart';
        gordum('niyet');
      }
      ozDus();
      FASIL.dus();
      gecis(() => {
        ciz(1);
        ses(S.f !== 'kart' ? 'kart' : S.ruya ? 'dus' : /^isyan/.test(S.kart) ? 'nefir' : 'kart');
      });
    } else if (d.a === 'yeni') gecis(sifir);
  });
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
          S.r = Math.min(10, S.r - yolRizik() - (gz ? 0 : sitma(h) + kurak(h) - gocer(h)) + v);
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
    if (
      d.e === 'esrar' ||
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
          a === 'k' || a === 'isy' || !yon
            ? ''
            : (a === 's' || a === 'tef' || a === 'dar') === yon > 0
              ? 'kotu'
              : 'iyi',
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
  function orada(i, f) {
    const k = S.kon;
    S.kon = i;
    try {
      return f();
    } finally {
      S.kon = k;
    }
  }
  const bSat = (t, ad, y, ik = '') =>
      `<li class="b-${t}">${ik ? `<i>${ik}</i>` : '<i class="nk"></i>'}<span><b>${ad}</b>${y ? ' ' + y : ''}</span></li>`,
    mini = (ic, v = 48) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${ic}</svg>`;
  function durakBilgi(i) {
    if (sisli(i))
      return `<header><i style="--r:#cfd8de">${HAVA.simge('sis')}</i><div><h3>Sisin içi</h3><small>${i ? Math.abs(i - S.kon) + ' durak ' + (i > S.kon ? 'ileride' : 'geride') : 'Yolun ucu'}</small></div></header><p>Ne olduğu buradan seçilmiyor. Varınca görürsün.</p>`;
    const q = KARELER[i],
      oz = q[2],
      m = S.mulk[i],
      L = [],
      G = (t, a, y, ik) => L.push(bSat(t, a, y, ik)),
      yp = YAPI[S.yapi[i]],
      D = DIYAR(),
      st = SATILIR.includes(i),
      bos = st && !m;
    // görevler
    for (const g of verenler())
      if (g.yer === i)
        G(
          'al',
          'Yeni görev: ' + g.ad + '.',
          `${g.odul ? odulYaz(g.id) + '.' : 'Seni bekleyen biri var.'}${yanGorev() >= 3 ? ' Önce elindeki işlerden birini bitirmelisin.' : ''}`,
          '!',
        );
    if (!i && acildi('gorev') && !S.gv.al[D.ana] && !S.gv.bit.includes(D.ana))
      G(
        'al',
        'Ana görev: ' + GOREV[D.ana].ad + '.',
        `${D.ad} diyarının asıl işi, öbür diyarların yolunu bu açar.`,
        '!',
      );
    for (const id of buGorev()) {
      const g = GOREV[id],
        z = S.gv.al[id];
      if (g.ana && z.a < 3) {
        g.adim.slice(0, 3).forEach((a, n) => {
          if (!z.g?.[n] && gvYer(a, i)) G('git', g.ad + '.', a[0] + '. Ana görev, uğraman yeter.', '◆');
        });
        continue;
      }
      const a = g.adim[z.a];
      if (a[1].say || !gvYer(a, i)) continue;
      const is = a[1].iste;
      G(
        'git',
        g.ad + '.',
        `${a[0]}.${
          is
            ? ' İstenen: ' +
              Object.entries(is)
                .map(([x, v]) => `${MAL[x][0]} ${S.mz[x]}/${v}`)
                .join(', ') +
              '.'
            : ''
        }`,
        '◆',
      );
    }
    // seni bekleyen karşılaşma
    if (i && oz && (!S.gor?.[oz] || oz === 'kadi' || (oz === 'magara' && S.d === 3))) {
      const k = HEPSI[oz === 'magara' && S.d === 3 ? 'magara3' : oz];
      if (oz === 'kadi')
        G(
          'dik',
          'Kadının kapısı.',
          S.iz.kadi ? 'Seni tanıyor. Her uğrayışta huzuruna çıkarsın.' : 'Buraya düşen kadının huzuruna çıkar.',
          mini(IK.kadi),
        );
      else if (k) G('ozel', k.b + '.', 'Yalnız burada yaşanan bir karşılaşma.', mini(SG.yer(q)));
    }
    // devlet
    if (S.emin?.k === i) G('dik', 'Tahrir emini burada.', 'Yanına düşersen Şüphe +1.', mini(SG.OLCU.s));
    if (S.emin?.h.includes(i) && S.emin.k !== i)
      G(
        'dik',
        'Emin buraya geliyor.',
        `Teftiş dolunca (${S.tef}/${TEFM()}) burayı beye verir.${yp ? '' : ' Önce bir yapı kurarsan vazgeçer.'}`,
        mini(SG.OLCU.s),
      );
    if (S.izci?.k === i)
      G(
        'dik',
        'Hafiye burada.',
        `${S.izci.n} yürüyüş sonra sana yetişir. Ortak bir yere uğrarsan izini kaybeder.`,
        mini(SG.OLCU.s),
      );
    // toprak
    if (m === 'bey')
      G(
        'dik',
        'Beyin malı.',
        bacNe(i) ? `Uğrarsan adamı bac ister: Rızık −${bacNe(i)}.` : 'Senden bac istemezler.',
        SG.BEY,
      );
    else if (m === 'ortak')
      G(
        'iyi',
        'Ortak yer.',
        rut('o', 2) || S.yedi[i] !== S.d
          ? `Uğrarsan sofrada yerin hazır: Rızık +${ortakV()}.`
          : 'Bu devirde seni doyurdu.',
        SG.ORTAK,
      );
    if (sofrada() && st) G('iyi', 'Büyük sofra kuruldu.', 'Emin de bey de buraya dokunamaz.', mini(SG.OLCU.r));
    else if (bos && acildi('mulk'))
      G('', 'Kimsenin değil.', yp ? 'Ortaklaştırabilirsin.' : 'Ortaklaştırabilir ya da bir şey kurabilirsin.');
    if (yp) {
      const e = etkiYaz(rut('t', 2) ? { ...yp.ugra, r: (yp.ugra.r || 0) + 1 } : yp.ugra);
      G('iyi', yp.ad + ' ayakta.', e ? `Her uğrayışta ${e}.` : '', yapiCiz(S.yapi[i]));
    }
    if (S.gon[i])
      G(
        'iyi',
        `Gönül ${S.gon[i]}/5.`,
        S.gon[i] >= 3 ? 'Seni seviyorlar, her devirde bir adak bırakırlar.' : '3 olunca kapıda adak bırakırlar.',
        '♥',
      );
    // burada yapılabilecekler
    const t = i && acildi('mal') && orada(i, toplaNe);
    if (t)
      G(
        '',
        t[0] + '.',
        etkiYaz(t[1]) + '.',
        mini(SG.MAL[Object.keys(t[1]).find(a => SG.MAL[a] && t[1][a])] || SG.MAL.A),
      );
    if (q[1] === 'pazar' && acildi('mal')) {
      const z = orada(i, tezgah);
      if (z.length)
        G(
          '',
          'Tezgâhta:',
          S.alis === devirK() + S.bol ? 'bu devirde alacağını aldın.' : z.join(', ') + '.',
          mini(IK.pazar),
        );
    }
    if ((S.yara || []).length && orada(i, sifaVar)) G('iyi', 'Yaranı burada sarabilirsin.', '', '✚');
    // mevsim
    if (karda(i)) G('dik', 'Kar altında.', 'Yol buraya uğramaz, taş üstünden atlar.', SG.KAR);
    else if (yayla(i) && S.yayl?.[i] !== S.yil) G('iyi', 'Yayla açık.', 'İlk uğrayışta Rızık +1, Hâl +1.', SG.YAYLA);
    if (asi(i)) G('iyi', 'Ters akan su.', 'Durursan Asi yazılanı geri götürür, Şüphe −1.', mini(SG.OLCU.s));
    if (kurak(i)) G('dik', 'Kurak ova.', 'Durursan Rızık −1.', mini(SG.OLCU.r));
    if (gocer(i)) G('iyi', 'Göç yolu.', 'Durursan bir oba doyurur, Rızık +1.', mini(SG.OLCU.r));
    if (sitma(i)) G('dik', 'Sıtma var.', 'Uğrarsan Rızık −1.', mini(SG.OLCU.r));
    const ac = acikDiyar();
    if ((i === D.gecit || !i) && ac.length)
      G(
        'gec',
        i ? 'Geçit.' : 'Yol buradan da çıkar.',
        'Gidebileceğin diyarlar: ' + ac.map(a => BOLGE[a].ad).join(', ') + '.',
        '»',
      );
    const n = i - S.kon,
      yl = S.f === 'yol' && yollar().find(y => y[1] % 24 === i),
      uz = !n
        ? 'Buradasın.'
        : yl
          ? 'Zarın buraya yetiyor, basarsan yürürsün.'
          : !i
            ? `${24 - S.kon} durak ileride, varınca devir biter.`
            : n > 0
              ? `${n} durak ileride.`
              : `${-n} durak geride.`;
    return `<header><i style="--r:${RENK[q[1]]}">${mini(SG.yer(q))}</i><div><h3>${adi(i)}</h3><small>${oz === 'kadi' ? 'Kadı' : TURAD[q[1]][0]}. ${uz}</small></div></header><p>${oz === 'kadi' ? 'Mahkeme burada kurulur.' : TURAD[q[1]][1]}</p>${L.length ? `<ul>${L.join('')}</ul>` : ''}`;
  }
  function diyarBilgi(id) {
    const B = BOLGE[id],
      ac = diyarAcik(id),
      bu = id === S.bol,
      bit = S.gv.bit.includes(B.ana),
      L = [],
      G = (t, a, y, ik) => L.push(bSat(t, a, y, ik)),
      v = bu ? S : S.bolge?.[id],
      P = PIR.find(k => k.bol === id) || HEPSI.p_savi,
      z = S.gv.al[B.ana];
    G(
      bit ? 'iyi' : 'al',
      'Ana görev: ' + GOREV[B.ana].ad + '.',
      bit
        ? 'Bitti.'
        : z
          ? `${
              GOREV[B.ana].adim
                .slice(0, 3)
                .filter((_, i) => !z.g?.[i])
                .map(a => a[0])
                .join('. ') ||
              GOREV[B.ana].adim[3]?.[0] ||
              ''
            }.`
          : 'Daha almadın.',
      bit ? '✓' : '!',
    );
    {
      const n = Object.keys(S.gv.al).filter(i => GOREV[i]?.bol === id && !GOREV[i].ana);
      if (n.length) G('git', 'Orada yarım işin var:', n.map(i => GOREV[i].ad).join(', ') + '.', '◆');
    }
    G('', 'Kuralı.', B.kural);
    G(zorN(B) ? 'dik' : '', 'Zorluk.', zorN(B) ? `Zarlar ${zorN(B)} zor.` : 'Zarlar olağan.');
    G(
      '',
      'Topluluklar.',
      B.top.map(t => `${TOPLULUK[t][0]} (${S.top?.[t] || 0}/${elE()}): ${TOPLULUK[t][1]}`).join('. ') + '.',
    );
    G('ozel', 'Pir.', P.pir[0] + '.');
    if (v && (bu || S.gez.includes(id))) {
      const s = t => Object.values(v.mulk || {}).filter(x => x === t).length;
      G(
        '',
        'Bıraktığın gibi:',
        `beyin ${s('bey')}, ortak ${s('ortak')} yer, ${Object.keys(v.yapi || {}).length} yapı.`,
      );
    }
    if (S.sofra?.[id])
      G('iyi', 'Büyük sofra kuruldu.', 'Bütün toprağı ortak, mezat yok, emin eli boş döner.', mini(SG.OLCU.r));
    if (!ac)
      G(
        'dik',
        'Yolu kapalı.',
        'Önce ' +
          Object.values(BOLGE)
            .filter(b => b.kom.includes(id))
            .map(b => b.ad + ' ana görevini')
            .join(' ya da ') +
          ' bitir.',
      );
    else if (!bu) G('gec', 'Yolu açık.', S.gez.includes(id) ? 'Dönüş 2 Rızık götürür.' : varisYaz(B), '»');
    return `<header><i style="--r:#f3dfb0">${mini({ tokat: IK.tekke, sivas: IK.ziyaret, kirsehir: IK.yol, ankara: IK.kasaba, seyitgazi: IK.tekke, dersim: IK.dag, elmali: IK.koy, maras: IK.yol, antakya: IK.su, konya: IK.ziyaret }[id])}</i><div><h3>${B.ad}</h3><small>${bu ? 'Şimdi buradasın.' : S.gez.includes(id) ? 'Daha önce geldin.' : 'Hiç gitmedin.'}</small></div></header><p>${B.tan}</p><ul>${L.join('')}</ul>`;
  }
  document.body.insertAdjacentHTML('beforeend', '<aside id="bilgi" role="tooltip" hidden></aside>');
  let bilSaat = 0,
    bilYer = null;
  function bilgiSil() {
    clearTimeout(bilSaat);
    bilYer = null;
    $('bilgi').hidden = true;
  }
  function bilgiAc(e) {
    if (yuruyor || S.f === 'yeni' || !e.isConnected) return bilgiSil();
    const an = e.dataset.an;
    if (!an && S.ruya) return;
    const o = $('bilgi'),
      i = an ? 0 : [...document.querySelectorAll('.kare')].indexOf(e);
    if (i < 0) return;
    o.innerHTML = an ? diyarBilgi(an) : durakBilgi(i);
    o.hidden = false;
    o.style.left = o.style.top = '0px';
    const r = e.getBoundingClientRect(),
      w = o.offsetWidth,
      h = o.offsetHeight,
      P = 10,
      M = 16;
    let x = r.right + M,
      y = r.top + r.height / 2 - h / 2;
    if (x + w > innerWidth - P) x = r.left - M - w;
    if (x < P) {
      x = r.left + r.width / 2 - w / 2;
      y = r.top - M - h;
      if (y < P) y = r.bottom + M + 12;
    }
    o.style.left = Math.max(P, Math.min(innerWidth - w - P, x)) + 'px';
    o.style.top = Math.max(P, Math.min(innerHeight - h - P, y)) + 'px';
    o.classList.remove('gel');
    void o.offsetWidth;
    o.classList.add('gel');
  }
  const bilNe = t => {
    const y = t.closest?.('.ytas');
    if (y) return document.querySelectorAll('.kare')[+y.dataset.k];
    return t.closest?.('.kare,.anyer');
  };
  for (const id of ['tahta', 'an-har']) {
    $(id).addEventListener('pointerover', ev => {
      if (ev.pointerType === 'touch') return;
      const e = bilNe(ev.target);
      if (e === bilYer) return;
      bilgiSil();
      if (!e) return;
      bilYer = e;
      bilSaat = setTimeout(() => bilgiAc(e), 140);
    });
    $(id).addEventListener('pointerleave', bilgiSil);
  }
  // dokunmatik ekranda: durağa bir kez dokun. Zarın yettiği durakta dokunmak yürütür, bilgi için basılı tut
  let bilDok = 0;
  $('tahta').addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'touch') return;
    const e = bilNe(ev.target);
    clearTimeout(bilDok);
    if (e?.classList.contains('hedef'))
      bilDok = setTimeout(() => {
        bilYer = e;
        bilgiAc(e);
        bilDok = -1;
      }, 420);
  });
  $('tahta').addEventListener('pointerup', () => {
    if (bilDok > 0) clearTimeout(bilDok);
  });
  $('tahta').addEventListener('pointercancel', () => {
    if (bilDok > 0) clearTimeout(bilDok);
  });
  $('tahta').addEventListener('contextmenu', ev => {
    if (bilNe(ev.target) && matchMedia('(pointer:coarse)').matches) ev.preventDefault();
  });
  $('tahta').addEventListener(
    'click',
    ev => {
      if (bilDok === -1) {
        bilDok = 0;
        ev.stopImmediatePropagation();
        return;
      }
      if (!matchMedia('(hover:none)').matches) return;
      const e = bilNe(ev.target);
      if (!e || e.classList.contains('hedef')) return;
      const ayni = bilYer === e;
      bilgiSil();
      if (!ayni) {
        bilYer = e;
        bilgiAc(e);
      }
    },
    true,
  );
  addEventListener(
    'pointerdown',
    ev => {
      if (!$('bilgi').hidden && !bilNe(ev.target)) bilgiSil();
    },
    true,
  );
  addEventListener('scroll', bilgiSil, { passive: true });
  addEventListener('keydown', ev => {
    if (ev.key === 'Escape') bilgiSil();
  });
  const PANSEC = '[data-mal],[data-o],[data-r],.h,[data-bl],[data-yr],.esbtn,.mkb,.tp,.toprak',
    PANDOK = '[data-mal],.h,.tp,.toprak';
  function panNe(e) {
    const D = e.dataset;
    if (e.title) {
      D.t = e.title;
      e.removeAttribute('title');
    }
    const t = D.t || '';
    if (D.mal) return [malCiz(D.mal), MAL[D.mal][0], MALNE[D.mal]];
    if (D.o)
      return OLCU[D.o]
        ? [`<svg viewBox="0 0 48 48" aria-hidden="true">${SG.OLCU[D.o]}</svg>`, AD[D.o], OLCU[D.o][2]]
        : ['', SAAT[D.o][0], SAAT[D.o][3]];
    if (D.r) {
      const q = RUTBE[D.r],
        n = S.rut[D.r],
        u = q.esik[n];
      return [
        '',
        q.ad + ' yolu',
        (n ? `Rütben: ${ROMA[n]}. ${q.b[n - 1][0]}. ` : '') +
          (u ? `${u} olunca ${ROMA[n + 1]}. rütbe gelir: ${q.b[n][0]}. ` : '') +
          'Ayrıntısı için bas.',
      ];
    }
    if (D.bl === 'hayvan') return ['', e.querySelector('b').textContent, t + '.'];
    if (D.bl) return [yuzCiz(D.bl), DOST_[D.bl].ad, t + '.'];
    if (D.yr) return [yaraCiz(D.yr), YARA[D.yr][0], `<b>Güç</b> ${YARA[D.yr][1]}. <b>Yük</b> ${YARA[D.yr][2]}.`];
    if (e.matches('.h')) return ['', e.querySelector('b').textContent, t + '.'];
    if (e.matches('.esbtn')) return ['', 'Eşyaların', t + '. Tak, çıkar diye bas.'];
    if (e.matches('.mkb')) return ['', S.mk + '. makam', t + '.'];
    return [
      '',
      'Toprak kimin?',
      `Beyde ${say('bey')} yer, ortakta ${say('ortak')} yer. ${bacNe(-1) ? `Bey toprağından geçerken ${bacNe(-1)} Rızık bac verirsin. ` : ''}${say('bey') >= 6 ? 'Bey tekel kurdu, bac 1 arttı.' : 'Bey 6 yere varırsa bac 1 artar.'}`,
    ];
  }
  function panAc(e) {
    if (S.f === 'yeni' || !e.isConnected || e.ariaPressed === 'true' || e.ariaExpanded === 'true') return;
    const o = $('bilgi'),
      [ik, ad, ne] = panNe(e);
    o.innerHTML = `<header>${ik ? `<i style="--r:#f3dfb0">${ik}</i>` : ''}<div><h3>${ad}</h3></div></header><p>${ne}</p>`;
    o.hidden = false;
    o.style.left = o.style.top = '0px';
    const r = e.getBoundingClientRect(),
      w = o.offsetWidth,
      h = o.offsetHeight,
      y = r.bottom + 14;
    o.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + 'px';
    o.style.top = (y + h > innerHeight - 10 ? Math.max(10, r.top - h - 14) : y) + 'px';
    o.classList.remove('gel');
    void o.offsetWidth;
    o.classList.add('gel');
  }
  $('panel').addEventListener('pointerover', ev => {
    if (ev.pointerType === 'touch') return;
    const e = ev.target.closest(PANSEC);
    if (e === bilYer) return;
    bilgiSil();
    if (!e) return;
    bilYer = e;
    panNe(e);
    bilSaat = setTimeout(() => panAc(e), 140);
  });
  $('panel').addEventListener('pointerleave', bilgiSil);
  $('panel').addEventListener('click', ev => {
    const e = ev.target.closest(PANDOK);
    if (e && matchMedia('(hover:none)').matches) {
      bilgiSil();
      bilYer = e;
      panAc(e);
    } else bilgiSil();
  });
  const parla = ev => {
    const h = ev.target.closest?.('[data-h]')?.dataset.h;
    document.querySelectorAll('.kare.parla').forEach(k => k.classList.remove('parla'));
    if (h) document.querySelectorAll('.kare')[h].classList.add('parla');
  };
  $('olay').addEventListener('pointerover', parla);
  $('olay').addEventListener('focusin', parla);
  $('tahta').addEventListener('click', ev => {
    const k = ev.target.closest('.kare.hedef');
    if (k && !yuruyor && S.f === 'yol') yuru(+k.dataset.n);
  });
  $('olay').addEventListener('input', ev => {
    if (ev.target.id === 'ad') S.ad = ev.target.value;
    if (ev.target.id === 'hepac') S.hep = +ev.target.checked;
    if (ev.target.name === 'zrl') {
      S.zrl = +ev.target.value;
      ev.target.closest('.kapisec').nextElementSibling.innerHTML = zorNe();
      ev.target
        .closest('.kapisec')
        .nextElementSibling.scrollIntoView({ block: 'nearest', behavior: AZ ? 'auto' : 'smooth' });
      ses('kart');
    }
    if (ev.target.name === 'tip') {
      S.tip = ev.target.value;
      $('tipne').innerHTML = tipNe();
      kilikGiy(S.tip);
      ses('kart');
    }
    kayit();
  });
  $('defterim').addEventListener('click', defterTik);
  $('mevsim').addEventListener('click', mevsimAc);
  $('hava').addEventListener('click', mevsimAc);
  $('mevbil').addEventListener('click', mevsimAc);
  $('agdugme').addEventListener('click', () => agacAc());
  $('agac').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (ev.target.id === 'agac' || b?.dataset.kapa) {
      $('agac').hidden = true;
      return;
    }
    if (b?.dataset.agsek) return agSekme(b.dataset.agsek);
    if (b?.dataset.dalac) return dalAc(b.dataset.dalac);
    if (b?.dataset.dal) {
      agSec = b.dataset.dal;
      ses('tik');
      agacCiz();
    }
  });
  addEventListener(
    'keydown',
    ev => {
      if (!$('agac').hidden && ev.key === 'Escape') {
        ev.stopImmediatePropagation();
        $('agac').hidden = true;
      }
    },
    true,
  );
  $('andugme').addEventListener('click', () => {
    if (!yuruyor) anadoluAc();
  });
  $('anadolu').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (ev.target.id === 'anadolu' || b?.dataset.kapa) return anadoluKapa();
    if (b?.dataset.git) return bolGec(b.dataset.git);
    if (b?.dataset.an) {
      anSec = b.dataset.an;
      ses('tik');
      anadoluCiz();
      $('anadolu').querySelector('.anyer.secili')?.focus();
    }
  });
  addEventListener(
    'keydown',
    ev => {
      if (!$('anadolu').hidden && ev.key === 'Escape') {
        ev.stopImmediatePropagation();
        anadoluKapa();
      }
    },
    true,
  );
  $('gvdugme').addEventListener('click', () => {
    if (S.f !== 'yeni') defterAc(dAcik ? '' : 'gorev');
  });
  $('gorevs').addEventListener('click', () => defterAc('gorev'));
  $('topdugme').addEventListener('click', () => {
    if (S.f !== 'yeni') defterAc(dAcik === 'top' ? '' : 'top');
  });
  addEventListener(
    'keydown',
    ev => {
      if (dAcik && ev.key === 'Escape') {
        ev.stopImmediatePropagation();
        if (!HEYBE.vazgec()) defterAc('');
      }
    },
    true,
  );
  $('dus3').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (b) kapiSec(b.dataset.kap);
  });
  $('olcu').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    acik = acik === b.dataset.o ? '' : b.dataset.o;
    olcuCiz(false);
    $('olcu').querySelector(`[data-o=${b.dataset.o}]`).focus();
  });
  // Geniş ekranda künye sağda üçüncü sütun, dar panelde tahtanın altında
  $('panel').addEventListener('click', ev => {
    if (ev.target.closest('[data-o]')) {
      if (rutAcik || yaraAcik || bolukAcik) {
        rutAcik = yaraAcik = bolukAcik = '';
        kunyeCiz(false);
      }
    } else if (acik && ev.target.closest('[data-bl],[data-yr],[data-r]')) {
      acik = '';
      olcuCiz(false);
    }
    const a = ev.target.closest('[data-pac]');
    if (a) {
      panelAcik = !panelAcik;
      $('panel').classList.toggle('acik', panelAcik);
      a.setAttribute('aria-expanded', panelAcik);
    }
    const b = ev.target.closest('[data-bl]')?.dataset.bl;
    if (b) {
      bolukAcik = bolukAcik === b ? '' : b;
      kunyeCiz(false);
      $('kunye').querySelector(`[data-bl="${b}"]`)?.focus({ preventScroll: true });
    }
  });
  // açılan bilgi, dışarı basınca kapanır
  addEventListener('pointerdown', ev => {
    if (ev.target.closest('#panel,#bilgi,#egitim') || (!acik && !rutAcik && !yaraAcik && !bolukAcik) || S.f === 'yeni')
      return;
    acik = rutAcik = yaraAcik = bolukAcik = '';
    document.querySelectorAll('#panel .pop').forEach(e => e.remove());
    document.querySelectorAll('#panel [aria-pressed=true]').forEach(e => (e.ariaPressed = 'false'));
    document.querySelectorAll('#kunye [aria-expanded=true]').forEach(e => {
      if (!e.dataset.pac) e.ariaExpanded = 'false';
    });
  });
  const basla = d => {
    try {
      const v = d && d.f ? d : JSON.parse(localStorage.getItem(K) || 'null');
      if (v && v.f) {
        S = { ...S, ...v };
        if (!v.ac && v.f !== 'yeni') S.hep = 1;
        if (!v.tk) takDuz();
        if (v.yt === undefined && S.f !== 'yeni') feyz(Math.min(220, (S.adim || 0) * 4));
      }
    } catch (e) {}
    const ilk = () => {
      ciz();
      acilis = 0;
    };
    if ((S.f === 'son' || (S.ruya && HEPSI[S.kart]?.rs?.includes('aslan'))) && document.readyState === 'loading')
      addEventListener('DOMContentLoaded', ilk);
    else ilk();
  }; // İstanbul sonlarının yazısı final.js ile gelir, son kartı onu bekler. Düşteki aslanın binicisi de avlu.js'i bekler
  HATIRA.bagla({
    uygula,
    etkiYaz,
    get S() {
      return S;
    },
  });
  FASIL.bagla({
    get S() {
      return S;
    },
    kartlar: () => Object.values(HEPSI),
    azGor,
    gordum,
    dusYol,
    guc,
    sahne: () => (KARELER[S.kon][2] === 'kadi' ? 'kadi' : DIYAR().sahne[S.kon] || KARELER[S.kon][1]),
  });
  let kaldi = ''; // Muharrem Dede'nin hatırlatması: ilk seçimde kalkar
  $('olay').addEventListener(
    'click',
    ev => {
      if (kaldi && ev.target.closest('button,.kaldik')) {
        kaldi = '';
        $('olay').querySelector('.kaldik')?.remove();
      }
    },
    true,
  );
  window.OYUN = {
    hatirlat() {
      kaldi = asil ? '' : FASIL.kaldik(S);
      if (kaldi) ciz();
    },
    agacDuruyor: () => !agOynuyor,
    zorSec,
    zorAd: () => zrl()[0],
    zorNe,
    kapiKoy,
    egit: {
      basla: d => {
        asil ??= S;
        S = { ...JSON.parse(JSON.stringify(BOS)), ...d, tk: [] };
        eski = null;
        tur++;
        ciz();
      },
      bitir: () => {
        if (!asil) return;
        S = asil;
        asil = null;
        egIzin = '';
        egZar = [];
        egKart = '';
        eski = null;
        yuruyor = 0;
        tur++;
        ciz();
      },
      zar: L => (egZar = [...L]),
      kart: id => (egKart = id),
      izin: x => (egIzin = x),
      // ilk bekleyen yan işin durağı
      gorevYeri: () => verenHam()[0]?.yer,
      yama: o => {
        Object.assign(S, o);
        ciz();
      },
      mesgul: () => !!yuruyor,
      var: () => !!asil,
    },
    durum: () => S,
    bilgi: id => HEPSI[id],
    yeni: sifir,
    uygunMu: s =>
      !!s &&
      typeof s === 'object' &&
      !Array.isArray(s) &&
      TIP[s.tip] !== undefined &&
      !!BOLGE[s.bol || 'tokat'] &&
      typeof s.ad === 'string' &&
      s.f !== 'yeni' &&
      ['h', 'k', 's', 'r', 'y', 'kon', 'd'].every(a => Number.isFinite(s[a])) &&
      s.kon >= 0 &&
      s.kon < 24 &&
      (!s.kart || !!HEPSI[s.kart]) &&
      Object.entries(BOS).every(
        ([a, v]) =>
          s[a] === undefined ||
          s[a] === null ||
          v === null ||
          typeof v !== 'object' ||
          Array.isArray(s[a]) === Array.isArray(v),
      ),
    kaydet: () => kayit(),
    yer: k => {
      const B = BOLGE[k.bol] || BOLGE.tokat;
      return `${B.kareler[k.kon]?.[0].replace('- ', '') || ''}, ${B.ad}`;
    },
    yukle: d => {
      S = { ...JSON.parse(JSON.stringify(BOS)), ...d };
      if (!d.ac) S.hep = 1;
      if (!d.tk) takDuz();
      delete S.zaman;
      eski = null;
      ciz();
    },
  };
  const AN = {
    ad: id => DOST_[id].kisa,
    don: () => `Gâh ${DON_SOZ[S.tip]}. ${S.don + 1}. don.`,
    rut: v => ({
      ad: RUTBE[v].b[S.rut[v] - 1][0],
      soz: `${RUTBE[v].ad} yolunda ${ROMA[S.rut[v]]}. makam. Pir nişanı taktı, bölük el bağladı.`,
    }),
    eski: () => ({ eski: TIP[S.glg?.tip] ? S.glg.tip : 'meczup', ad: S.glg?.ad || '', son: S.glg?.son || S.onk?.son }),
  };
  const ses = a => window.SES?.efekt(a);
  const HEYBE = HEYBE_KUR({
    get S() {
      return S;
    },
    tak,
    yerDolu,
    esyaCiz,
    nisanCiz,
    giyilir,
    ses,
    tazele() {
      ciz();
      defterAc('esya');
    },
  });
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => asil || S);
  if (hot?.ready) hot.ready(basla);
  else basla(hot?.data);
}
