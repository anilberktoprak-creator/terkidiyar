// MİRAS: Çileler/Yeminler, Tekke Emaneti, Kırk Makam Yatay Sır Havuzu, Ocakta Eşya İşleme ve Yol Külliyatı.
// Dengeyi bozmaz: yeni ölçü yok, çileler ve emanet isteğe bağlı, her kolaylığın bir bedeli var.
{
  const AD = 'terkidiyar_miras',
    cK = 'stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"',
    esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    IYI_SON = s => s && !['zindan', 'aclik', 'molla'].includes(s);

  // ——— 1. ÇİLELER / YEMİNLER (isteğe bağlı ustalık mühürleri) ———
  const CILELER = [
    {
      id: 'sukut',
      ad: 'Sükût yemini',
      muhur: 'Sükût mührü',
      soz: 'Dilin kapalı, gözün açık.',
      yuk: 'Tüm Dil zarları 1 zorlaşır.',
      tat: 'Hâl 6 ve üstündeyken yürüyüşte yarı hızda solar.',
      r: '#1f4e8c',
      ik: `<circle cx="24" cy="24" r="18" fill="#1f4e8c" ${cK}/><path d="M14 25q10-7 20 0M16 17l16 14" stroke="#f6e6c8" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    },
    {
      id: 'kitlik',
      ad: 'Kıtlık yılı',
      muhur: 'Kıtlık mührü',
      soz: 'Ambarlar boş, kazan küçük.',
      yuk: 'Rızık 4 başlar; devir sofrası 1 Rızık verir, tezgâh 1 Adak pahalıdır.',
      tat: 'Az lokma gözü açar: Rızık 3 ve altındayken yürüyüşte Hâl solmaz.',
      r: '#9c5221',
      ik: `<circle cx="24" cy="24" r="18" fill="#9c5221" ${cK}/><path d="M13 24q11 6 22 0-2 11-11 11T13 24z" fill="#f3dfb0" ${cK}/><path d="M18 17l12-6" stroke="#f6e6c8" stroke-width="2.600" stroke-linecap="round"/>`,
    },
    {
      id: 'yalin',
      ad: 'Yalınayak çilesi',
      muhur: 'Yalınayak mührü',
      soz: 'Üstünde yük değil, yalnız yol.',
      yuk: 'Aynı anda en fazla 3 eşya takabilirsin.',
      tat: 'Her yürüyüşte 1 Feyz fazla kazanırsın.',
      r: '#1f7a45',
      ik: `<circle cx="24" cy="24" r="18" fill="#1f7a45" ${cK}/><path d="M19 35q-3-7-1-15t6-7q5 1 4 9-1 7-4 13z" fill="#f3dfb0" ${cK}/><circle cx="19" cy="12" r="2" fill="#f3dfb0"/><circle cx="24" cy="11" r="2" fill="#f3dfb0"/><circle cx="28" cy="13" r="1.800" fill="#f3dfb0"/>`,
    },
    {
      id: 'teftis',
      ad: 'Sıkı teftiş',
      muhur: 'Defter mührü',
      soz: 'Defterler taze, atlılar yolda.',
      yuk: 'Her diyarda Şüphe tabanı 1 yüksek, Teftiş 2 adım çabuk dolar.',
      tat: 'Sıkı gözetim gözünü açar: yola çıkarken ve her yeni devirde +1 Nefes kazanırsın.',
      r: '#b5352a',
      ik: `<circle cx="24" cy="24" r="18" fill="#b5352a" ${cK}/><path d="M14 14h20v20H14z" fill="#f6e6c8" ${cK}/><path d="M18 20h12M18 25h9M18 30h11" stroke="#2a1a18" stroke-width="2"/>`,
    },
    {
      id: 'tekdon',
      ad: 'Tek don',
      muhur: 'Tek don mührü',
      soz: 'Bu can bir kere yürür.',
      yuk: 'Açlık kurtuluşu, kaleden kaçış ve başka donda doğma kapalıdır.',
      tat: 'Tek ömür derin işler: tutan her zarda +1 fazla Feyz kazanırsın.',
      r: '#6a4b9e',
      ik: `<circle cx="24" cy="24" r="18" fill="#6a4b9e" ${cK}/><path d="M24 10l9 14-9 14-9-14z" fill="#f3cf6a" ${cK}/><circle cx="24" cy="24" r="3.500" fill="#2a1a18"/>`,
    },
    {
      id: 'gurbet',
      ad: 'Gurbet çilesi',
      muhur: 'Gurbet mührü',
      soz: 'Gönül zor ısınır, kalabalık dağılır.',
      yuk: 'En fazla 2 adlı yoldaş katılır; her devir dönüşünde Şüphe 1 fazla artar.',
      tat: 'Gurbet yolcuyu hafifletir: her yeni diyara geçişte +1 Nefes ve +1 Rızık bulursun.',
      r: '#3d5a58',
      ik: `<circle cx="24" cy="24" r="18" fill="#3d5a58" ${cK}/><path d="M11 32l8-13 6 8 4-6 8 11z" fill="#f3dfb0" ${cK}/>`,
    },
  ];
  const CILE_MAP = Object.fromEntries(CILELER.map(q => [q.id, q]));

  // ——— 2. OCAKTA EŞYA İŞLEME / YAMA (tur içi inşa, her artının bir bedeli var) ———
  const YAMALAR = {
    ocak: {
      id: 'ocak',
      ad: 'Ocak mührü',
      bedel: { A: 2, D: 1 },
      arti: 'Cesaret +1',
      yuk: 'Dil −1',
      soz: 'Demir kızarır, söz sertleşir.',
      huy: { cesaret: 1, dil: -1 },
      r: '#b5352a',
      ik: `<circle cx="24" cy="24" r="18" fill="#b5352a" ${cK}/><path d="M24 10q9 10 6 19-2 6-6 6t-6-6q-3-9 6-19z" fill="#f3cf6a" ${cK}/><path d="M24 19q4 5 2.5 10-1 3-2.5 3t-2.5-3Q20 24 24 19z" fill="#fff6d6"/>`,
    },
    sir: {
      id: 'sir',
      ad: 'Sır yaması',
      bedel: { A: 2, K: 1 },
      arti: 'Cezbe +1',
      yuk: 'Cesaret −1',
      soz: 'İçeri dönersin, yumruk hafifler.',
      huy: { cezbe: 1, cesaret: -1 },
      r: '#6a4b9e',
      ik: `<circle cx="24" cy="24" r="18" fill="#6a4b9e" ${cK}/><path d="M11 24q13-11 26 0-13 11-26 0z" fill="#f6e6c8" ${cK}/><circle cx="24" cy="24" r="5" fill="#1f4e8c" ${cK}/><circle cx="24" cy="24" r="2" fill="#f3cf6a"/>`,
    },
    harf: {
      id: 'harf',
      ad: 'Harf kazıma',
      bedel: { A: 2, T: 1 },
      arti: 'Dil +1',
      yuk: 'Cezbe −1',
      soz: 'Harf keskinleşir, vecd soğur.',
      huy: { dil: 1, cezbe: -1 },
      r: '#1f4e8c',
      ik: `<circle cx="24" cy="24" r="18" fill="#1f4e8c" ${cK}/><path d="M25 12v20q0 6-6 6-4 0-5-3" fill="none" stroke="#f6e6c8" stroke-width="3.6" stroke-linecap="round"/><circle cx="17" cy="18" r="2.6" fill="#f3cf6a"/>`,
    },
    tuz: {
      id: 'tuz',
      ad: 'Sofra duası',
      bedel: { A: 1, K: 1, T: 1 },
      arti: 'Dilenince Rızık +1',
      yuk: 'Semahta zarlar 1 zorlaşır',
      soz: 'Kazan büyür, ayak yere ağır basar.',
      huy: {},
      r: '#1f7a45',
      ik: `<circle cx="24" cy="24" r="18" fill="#1f7a45" ${cK}/><path d="M12 24h24q-2 11-12 11T12 24z" fill="#f3dfb0" ${cK}/><path d="M18 19q2-5 0-8M24 18q2-5 0-8M30 19q2-5 0-8" fill="none" stroke="#f6e6c8" stroke-width="2.2" stroke-linecap="round"/>`,
    },
    golge: {
      id: 'golge',
      ad: 'İs sürmesi',
      bedel: { A: 1, D: 1, K: 1 },
      arti: '3+ Şüphe artışı 1 azalır (devirde 1, kepenekle binmez)',
      yuk: 'Cesaret −1, işlenince Hâl −2',
      soz: 'Parıltısı gider, gölgeye karışır.',
      huy: { cesaret: -1 },
      hemen: { h: -2 },
      r: '#4a3d42',
      ik: `<circle cx="24" cy="24" r="18" fill="#4a3d42" ${cK}/><path d="M27 12a12 12 0 1 0 7 21 10 10 0 1 1-7-21z" fill="#e9dfc8" ${cK}/>`,
    },
  };

  // ——— 3. KIRK MAKAM YATAY SIR HAVUZU (4 / 8 / 12 / 18 çerağ) ———
  const SIR_ESYA = {
    'Ters ayna': {
      cerag: 4,
      tez: { A: 2, T: 1 },
      def: [
        'koyun',
        'Zar tutmazsa Feyz +2, Kınanma +1',
        'Bakana kendi sırtını gösteren küçük bakır ayna. Yenilgiyi derse çevirir.',
        `<ellipse cx="24" cy="20" rx="13" ry="15" fill="#c9932e" ${cK}/><ellipse cx="24" cy="20" rx="9" ry="11" fill="#cfe2ec" ${cK}/><path d="M20 14l8 12M28 14l-8 12" stroke="#1f4e8c" stroke-width="2"/><path d="M21 35h6v9h-6z" fill="#8a5a34" ${cK}/>`,
      ],
    },
    'Kırık kopuz': {
      cerag: 4,
      tez: { K: 2, A: 1 },
      def: [
        'el',
        'Deyiş söyleyince Hâl +1 fazla; semah 1 Rızık fazla götürür',
        'Üç telinden biri kopuk. Sesi ince ama uzağa gider.',
        `<path d="M12 36q0-10 9-11t9 11q0 8-9 8t-9-8z" fill="#b87a3a" ${cK}/><path d="M21 25L35 6" stroke="#2a1a18" stroke-width="6" stroke-linecap="round"/><path d="M21 25L35 6" stroke="#d9a464" stroke-width="3" stroke-linecap="round"/><path d="M17 35l16-24M22 38l14-22" stroke="#f6e6c8" stroke-width="1.4"/>`,
      ],
    },
    'Tuz çanağı': {
      cerag: 4,
      tez: { A: 1, T: 1 },
      def: [
        'bel',
        'Yoldaşla aynı seçimde Rızık +1 (devirde 2); dilenince Rızık 1 az',
        'Kaya tuzundan oyulmuş çanak. Bölüğün sofrasını tutar, tek ele dar gelir.',
        `<path d="M8 22h32q-3 17-16 17T8 22z" fill="#e9e2d8" ${cK}/><path d="M13 22q5-7 11-5t11 5z" fill="#fffaf0" ${cK}/><path d="M14 29h20" stroke="#9aa6b0" stroke-width="2"/>`,
      ],
    },
    'Eski mühür': {
      cerag: 12,
      tez: { D: 2, A: 1 },
      def: [
        'koyun',
        'Bey toprağında bac 1 az; her bey durağında Kınanma +1',
        'Yazısı silinmiş eski bir sancak mührü. Kapı açar, yüz kızartır.',
        `<circle cx="24" cy="26" r="14" fill="#b5352a" ${cK}/><circle cx="24" cy="26" r="9" fill="#f0bd3a" ${cK}/><path d="M21 12l3-6 3 6z" fill="#8a5a34" ${cK}/><path d="M19 26h10M24 21v10" stroke="#2a1a18" stroke-width="2"/>`,
      ],
    },
    'Sırlı çan': {
      cerag: 12,
      tez: { D: 1, T: 2 },
      def: [
        'ayak',
        'Hafiye 1 yürüyüş geç yetişir; kasabada 2+ Şüphe 1 fazla',
        'Çıngırağı bezle sarılı çan. Dağda yol şaşırtır, çarşıda ses verir.',
        `<path d="M13 32q0-18 11-18t11 18l3 4H10z" fill="#3a7a78" ${cK}/><path d="M16 25h16" stroke="#f0bd3a" stroke-width="3"/><circle cx="24" cy="40" r="4" fill="#e0a92e" ${cK}/>`,
      ],
    },
    'Kül hokkası': {
      cerag: 12,
      tez: { K: 1, A: 2 },
      def: [
        'koyun',
        'Hâl 4 ve altındayken Cezbe +2; Hâl 8 ve üstündeyken Cezbe −1',
        'İçinde mürekkep değil ocak külü var. Zorda kalınca parlar.',
        `<path d="M13 18h22l3 22H10z" fill="#4f4950" ${cK}/><path d="M16 12h16v6H16z" fill="#c9932e" ${cK}/><path d="M19 27q5-5 10 0t-10 6" stroke="#ffd27a" stroke-width="2.200" fill="none"/>`,
      ],
    },
  };

  // Mevcut ESYALAR ve TEZGAH tablolarına Sır eşyalarını ekle (tezgâhta çerağ kapısıyla süzülür)
  if (typeof ESYALAR !== 'undefined')
    for (const [ad, q] of Object.entries(SIR_ESYA)) {
      if (!ESYALAR[ad]) ESYALAR[ad] = q.def;
      if (typeof TEZGAH !== 'undefined' && !TEZGAH[ad]) TEZGAH[ad] = q.tez;
    }

  // 8 Çerağ: 7 Dervişin Alternatif Başlangıç Kökü (aynı güç bandı, farklı strateji)
  const KOK2 = {
    meczup: [
      'Deli rüzgâr',
      'Kınanma 6 ve üstündeyken her yürüyüşte 1 Feyz gelir; kasaba ve pazarda zarlar 1 zorlaşır',
      'Bana güldükçe yol kısaldı.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M6 20q10-10 20-2t16-4M8 30q12-8 22 0t12-4M12 40q10-6 18 0" stroke="#fdf1e3" stroke-width="3.200"/><circle cx="34" cy="14" r="4" fill="#f0bd3a"/>',
    ],
    gazi: [
      'Sancak gölgesi',
      'En az 2 adlı yoldaş varken Cesaret +1 ve her devir ilk Şüphe 1 az; yalnız yürürken Cesaret −1',
      'Tek başıma ağır, bölükle hafif.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M12 6v38" stroke="#f3e2bd" stroke-width="3.400"/><path d="M14 8l24 6-6 9 6 9-24-4z" fill="#b5352a"/><circle cx="24" cy="19" r="3.500" fill="#f0bd3a"/>',
    ],
    hurufi: [
      'Nokta sırrı',
      'Tutan Dil zarı Teftiş’i 1 azaltır (devirde 2); Şüphe 8 ve üstündeyken Cezbe −1',
      'Bütün defter tek noktaya sığar.',
      'kok',
      500,
      574,
      [],
      null,
      '<circle cx="24" cy="24" r="16" fill="#1f4e8c"/><circle cx="24" cy="24" r="8" fill="#fdf1e3"/><circle cx="24" cy="24" r="3.500" fill="#b5352a"/>',
    ],
    sair: [
      'Yanık tel',
      'Deyiş söyleyince 1 dize kulağında kalır ve +1 Hâl gelir; aynı devirde ikinci deyiş 1 Rızık götürür',
      'İki dize yetti, üçüncüyü rüzgâr söyledi.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M10 38L36 8M16 40L40 14" stroke="#f0bd3a" stroke-width="2.600"/><path d="M24 28q-7-6-2-14 4 4 7 1 3 8-5 13z" fill="#ff8a2a"/>',
    ],
    nefirci: [
      'Kısık boynuz',
      'Siste ya da gece nefir üflemek Teftiş −1 ve Hâl +1 verir; gündüz nefir İsyan getirir ama Şüphe +1 çeker',
      'Gece üflenen boruyu yalnız uyanıklar duyar.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M8 34Q20 34 30 22T42 8l1 10Q34 32 22 38 12 42 8 38z" fill="#9cc3e4"/><path d="M12 12a9 9 0 1 0 10 10 7 7 0 1 1-10-10z" fill="#f0bd3a"/>',
    ],
    baci: [
      'Kül ocağı',
      'Ortak yere uğrayınca 1 Adak da gelir (devirde 1) ve dilenmeden +1 Gönül doğar; bey toprağında bac 1 artar',
      'Ortak ateşin külü bile bereketlidir.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M8 36h32l-4 7H12z" fill="#8a5a34"/><path d="M13 36q4-12 11-12t11 12z" fill="#d0442b"/><path d="M19 36q3-7 5-7t5 7z" fill="#ffe08a"/>',
    ],
    ayici: [
      'Sırdaş post',
      'Hayvanın yanındayken semah zarları 1 kolaylaşır; ama dilenmede ayı ek Rızık getirmez',
      'İkimiz birden dönünce meydan susar.',
      'kok',
      500,
      574,
      [],
      null,
      '<path d="M14 40Q10 24 24 10q14 14 10 30z" fill="#7a4a30"/><circle cx="24" cy="24" r="7" fill="#e0a92e"/><path d="M20 24q4-4 8 0" stroke="#2a1a18" stroke-width="2"/>',
    ],
  };

  // 18 Çerağ: 3 Nadir "Kırklar / Hızır" Karşılaşması (mevcut 10 diyarın havuzuna katılır)
  const SIR_KART = [
    {
      tur: 'su',
      k: {
        id: 'sir_hizir',
        sir: 18,
        b: 'Boz atlı yolcu',
        x: 'Su başında yaşlı bir adam, ayakkabısı kuru, oysa ırmağı yeni geçmiş. “İki işim var,” diyor. “Bir lokma ekmeğin varsa ver, yolun açılsın; yoksa yaranı göster, elimi süreyim.”',
        n: 'Anadolu ve Alevi-Bektaşi geleneğinde Hızır, darda kalanın ve yolcunun yanında su kıyısında ya da boz atıyla belirir.',
        c: [
          [
            'Ekmeğinden böl, uzat',
            { r: -1, s: -2, tf: -2, fz: 4 },
            'Lokmayı almadı, suyuna dokundu. “İzin yıkandı,” dedi. Arkana baktığında atın izi suda kalmıştı.',
          ],
          [
            '“Ekmeğim kendime zor, hikmet ver”',
            ['cezbe', 8],
            { h: 2, n: 1, fz: 5 },
            '“Dara düşen yalnız aç değildir,” dedi. Avucuna soğuk bir çakıl koydu, için açıldı.',
            { k: 1, fz: 2 },
            'Gülümsedi. “Sözün doğrusu buydu, yine de boş dönme.”',
          ],
          [
            '“Kimsin?” diye sor',
            { t: 2, h: 1 },
            '“Adımı bilenin bana işi düşmez,” dedi ve söğütlerin arasında kayboldu.',
          ],
        ],
      },
    },
    {
      tur: 'dag',
      k: {
        id: 'sir_kirklar',
        sir: 18,
        b: 'Tek üzüm tanesi',
        x: 'Dağ kovuğunda bir ateş, etrafında kimse yok ama kırk kâse dizili. Ortada tek bir kuru üzüm duruyor. Bir ses geliyor içeriden: “Bölüştürebilirsen otur, bölüştüremezsen yürü.”',
        n: 'Kırklar Meclisi menkıbesinde tek bir üzüm tanesinin ezilip kırk cana şerbet olması, eşitlik ve birlik simgesidir.',
        c: [
          [
            'Üzümü suya ez, kırk kâseye birer damla dök',
            ['dil', 8],
            { o: 2, h: 2, fz: 5 },
            'Kâselerin hepsi doldu. Kimse görünmedi ama dağ sabaha kadar ılıktı.',
            { h: 1, r: -1 },
            'Son kâseye damla yetmedi; kendi payını döktün, o zaman tamam oldu.',
          ],
          [
            'Kırk birinci kâseyi bırakıp sus',
            { t: 2, s: -1, fz: 3 },
            'Ateş bir kez çıtırdadı. Çıkarken sırtında garip bir hafiflik vardı.',
          ],
          [
            'Üzümü cebine at: “Yolda aç biri çıkar”',
            { r: 2, k: 1, o: 1 },
            'Kovuktan bir kahkaha yükseldi. “En doğru cevabı karnı aç olan verirmiş.”',
          ],
        ],
      },
    },
    {
      tur: 'yol',
      k: {
        id: 'sir_ayna',
        sir: 18,
        b: 'Senden önce yürüyen ad',
        x: 'Han kapısında bir delikanlı, başında senin derviş kılığın, dilinde senin adın. “Ben oyum,” diyor köylülere. Seni görünce donakalıyor: “Ağabey, adın ekmek getiriyordu, kızma.”',
        n: 'Kurmacadır. Ünü kendinden önce yürüyen abdal ve dervişler etrafında benzer halk anlatıları doğmuştur.',
        c: [
          [
            '“Adı sen al, yükünü de taşı”',
            { s: -2, k: 1, fz: 4 },
            'Delikanlı bir an düşündü, sonra güldü. Hafiyeler iki hafta yanlış kapı çaldı.',
          ],
          [
            'Yanına otur, ona bir deyiş öğret',
            ['dil', 7],
            { y: 1, h: 2, fz: 4 },
            'İki dizeyi kaptı. Ertesi gün iki köy ötede aynı türküyü duydun.',
            { k: 1, s: 1 },
            'Yanlış ezberledi; ama halk yanlışını daha çok sevdi.',
          ],
          [
            '“Bari beyden bac istemeyi unutma”',
            { g: 2, is: 1, s: 1 },
            'Gözleri parladı. “Bunu da deftere yazarlar mı?” dedi. “Yazarlar.”',
          ],
        ],
      },
    },
  ];

  if (typeof KARTLAR !== 'undefined')
    for (const q of SIR_KART) if (!KARTLAR[q.tur].some(x => x.id === q.k.id)) KARTLAR[q.tur].push(q.k);

  // Yaşayan hafıza karşılaşmaları: Kendi Deyişinin Yankısı ve Tekke Emaneti’nin Hikâyesi
  if (typeof OZEL !== 'undefined') {
    OZEL.miras_deyis = {
      id: 'miras_deyis',
      ozl: 1,
      b: 'Kendi sözün karşına çıktı',
      x: 'Han kapısında genç bir âşık bağlamasını tıngırdatıyor. Kulak kesildin: söylediği senin eski deyişin — “{deyis}”. Bitirince kalabalık başını salladı; biri “Bunu {ben} söylemiş derler” dedi.',
      n: 'Kurmacadır. Anadolu’da gezgin dervişlerin ve âşıkların deyişleri kendilerinden önce başka diyarlara ulaşırdı.',
      c: [
        [
          'Yanına otur, bir dize daha ekle',
          { G: 1, fz: 4, h: 1, s: 1 },
          'Delikanlı seni tanıyınca eli titredi. Meydan susup dinledi; köşedeki kâtip de adını yeniden yazdı.',
        ],
        [
          '“Benden duymadın” de, başını eğip geç',
          { s: -1, k: 1, fz: 2 },
          'Sözünün senden bağımsız yürüdüğünü gördün. Adın unutulursa sözün daha rahat gezer.',
        ],
      ],
    };
    OZEL.miras_emanet = {
      id: 'miras_emanet',
      ozl: 1,
      b: 'Emaneti tanıyan biri',
      x: 'Ocak başında yaşlı bir yolcu gözünü üstündeki {em_esya} eşyasından alamıyor. Yanına yanaşıp fısıldadı: “Bunu bir zamanlar {em_ad} taşırdı. {em_soz}”',
      n: 'Kurmacadır. Eski dervişlerden kalan eşyalar tekkelerde elden ele geçer, taşıyana hem itibar hem dikkat getirirdi.',
      c: [
        [
          '“Yolunu ben sürüyorum” de, emaneti göster',
          { fz: 4, r: 1, G: 1, tf: 1 },
          'İhtiyar başını eğip azığından bölüştü. Kapıdaki gözler de o gece adını deftere geçirdi.',
        ],
        [
          '“Yalnız ödünç aldım” de, adı sakla',
          { fz: 3, h: 1, s: -1 },
          '“İyi edersin,” dedi ihtiyar. “Bazı adlar eşyadan ağırdır.”',
        ],
      ],
    };
  }

  // ——— KALICI DEPO (terkidiyar_miras) ———
  const YOK = { emanet: [], cile: [], esya: [], hat: [], yama: [], ozdus: [] };
  let M = JSON.parse(JSON.stringify(YOK));
  try {
    const o = JSON.parse(localStorage.getItem(AD) || 'null');
    if (o && typeof o === 'object') {
      if (Array.isArray(o.emanet)) M.emanet = o.emanet.filter(x => x && typeof x.esya === 'string').slice(0, 7);
      for (const k of ['cile', 'esya', 'hat', 'yama', 'ozdus'])
        if (Array.isArray(o[k])) M[k] = o[k].filter(x => typeof x === 'string');
    }
  } catch (e) {}
  const yaz = () => {
    try {
      localStorage.setItem(AD, JSON.stringify(M));
    } catch (e) {}
  };
  const ekle = (k, L) => {
    let d = 0;
    for (const x of L || [])
      if (x && !M[k].includes(x)) {
        M[k].push(x);
        d = 1;
      }
    return d;
  };
  const cerag = () => window.BASARIM?.say?.() || 0;
  const acikEsya = n => !SIR_ESYA[n] || cerag() >= SIR_ESYA[n].cerag;
  const acikKok2 = () => cerag() >= 8;
  const cileAcik = () => cerag() >= 10 || (window.BASARIM?.hafiza?.()?.son?.length || 0) >= 1 || M.cile.length > 0;
  const AGIR_EMANET = ['Yol icazeti', 'Sof hırka', 'Munzur suyu', 'Kızıl taç', 'Teslim taşı', 'Müttekâ'];
  const emanetBedel = esya => (AGIR_EMANET.includes(esya) ? { s: 2, r: -1 } : { s: 1, r: -1 });

  const emanetler = () => M.emanet.filter(x => typeof ESYALAR !== 'undefined' && ESYALAR[x.esya]?.[0]);
  function emanetBirak(k) {
    if (!k || !k.esya || typeof ESYALAR === 'undefined' || !ESYALAR[k.esya]?.[0]) return 0;
    const id = [k.ad, k.tip, k.esya, k.yama || ''].join('|');
    M.emanet = [
      {
        id,
        esya: k.esya,
        yama: k.yama || '',
        ad: k.ad || 'Adsız',
        tip: k.tip || 'meczup',
        yil: k.yil || 1519,
        sonad: k.sonad || '',
      },
      ...M.emanet.filter(x => x.id !== id && x.esya !== k.esya),
    ].slice(0, 7);
    ekle('esya', [k.esya]);
    if (k.yama) ekle('yama', [k.yama]);
    yaz();
    return 1;
  }

  // Her kayıtta Külliyat + Çile mühürlerini güncelle (eğitimde çalışmaz)
  function bak(S) {
    if (!S || S.f === 'yeni' || window.OYUN?.egit?.var?.()) return;
    let d = 0;
    d |= ekle('esya', S.e || []);
    d |= ekle('hat', S.hatg || []);
    d |= ekle('yama', Object.values(S.yama || {}));
    d |= ekle(
      'ozdus',
      (S.dusg || []).filter(i => /^r_/.test(i)),
    );
    if (S.f === 'son' && IYI_SON(S.son) && Array.isArray(S.cile) && S.cile.length) {
      d |= ekle(
        'cile',
        S.cile.filter(id => CILE_MAP[id]),
      );
    }
    if (d) yaz();
  }

  // Kayıt dosyası aktarımı
  const disa = () => ({ emanet: M.emanet, cile: M.cile, esya: M.esya, hat: M.hat, yama: M.yama, ozdus: M.ozdus });
  function birles(v) {
    if (!v || typeof v !== 'object') return;
    let d = 0;
    for (const k of ['cile', 'esya', 'hat', 'yama', 'ozdus']) d |= ekle(k, v[k]);
    if (Array.isArray(v.emanet))
      for (const x of v.emanet)
        if (x?.esya && !M.emanet.some(q => q.id === x.id)) {
          M.emanet.push(x);
          d = 1;
        }
    M.emanet = M.emanet.slice(0, 7);
    if (d) yaz();
  }

  // Yardımcılar (oyun motoru kullanır)
  const cileVar = (S, id) => Array.isArray(S?.cile) && S.cile.includes(id);
  const maxTak = S => (cileVar(S, 'yalin') ? 3 : 99);
  const yamaVar = (S, id) => (S?.tk || []).some(n => S?.yama?.[n] === id);
  const yamaHuy = (S, h) => {
    let g = 0;
    for (const n of S?.tk || []) {
      const y = YAMALAR[S?.yama?.[n]];
      if (y?.huy?.[h]) g += y.huy[h];
    }
    return g;
  };
  const yamaSay = S => Object.keys(S?.yama || {}).length;

  // ——— 5. YOL KÜLLİYATI (Silüetli Keşif ve Sır Defteri) ———
  const ESIK4 = [
    [4, 'İlk üç Sır eşyası', 'Pazar tezgâhına Ters ayna, Kırık kopuz ve Tuz çanağı açılır.'],
    [8, 'Yedi dervişin ikinci kökü', 'Yol ağacında her derviş için alternatif başlangıç kökü açılır.'],
    [12, 'Üç Sır eşyası daha', 'Pazar tezgâhına Eski mühür, Sırlı çan ve Kül hokkası açılır.'],
    [
      18,
      'Kırklar eşikleri',
      'Anadolu yollarına üç nadir karşılaşma (Boz atlı yolcu, Tek üzüm tanesi, Senden önce yürüyen ad) katılır.',
    ],
  ];
  const SON_IPUCU = {
    fena: 'Hâl 8’e varıp kendi adını suya bırakınca.',
    kilic: 'Kılıç yolunu doldurup borunu alarak dağa çıkınca.',
    zaviye: 'Tekke yolunu doldurup taşlığa bir zaviye açınca.',
    sir: 'Hubyar’la karşılaşıp 5 yoldaşla sırrı ocağa emanet edince.',
    bektasi: 'Üç devrin sonunda Bektaşi dergâhına sığınınca.',
    zindan: 'Şüphe on olup kaleden çıkış kalmayınca.',
    aclik: 'Heybe boşalıp kaldıran kalmayınca.',
    riza: 'Ortaklık 12 ve 3 ortak kareyle dağın görünmeyen yüzüne yürüyünce.',
    beka: 'Hâl 8 ve Ortaklık 8 ile silindiğin yerden halka dönünce.',
    huruc: 'Kılıç yolunda IV. rütbeye varıp boruyu bütün ova için üfleyince.',
    asitane: 'Tekke yolunda IV. rütbeye varıp kırk kapılı dergâhta kalınca.',
    bizim: 'Ortaklık yolunda IV. rütbeye varıp ovayı ovaya bırakınca.',
    molla: 'Sarayın mektubuna imza atıp kavuk giyince.',
    yedi: 'Yedi diyarın ana işini bitirip dumanları birleştirince.',
    terk: 'Yedi diyarın ana işini bitirip İstanbul’da uzatılan tahta sırt çevirince.',
    taht: 'Yedi diyarın ana işini bitirip İstanbul’da tahta oturunca.',
  };
  const dusListe = () =>
    typeof KARTLAR !== 'undefined'
      ? [
          ...(KARTLAR.ruya || []),
          ...(KARTLAR.vahdet || []),
          ...(KARTLAR.ruya2 || []).filter(k => !/^d_uyan/.test(k.id)),
          ...(KARTLAR.ozruya || []),
          ...(window.FASIL?.dusler?.() || []),
        ]
      : [];

  function ozetSayi() {
    const B = window.BASARIM?.hafiza?.() || { dus: [], pir: [], son: [] },
      esTop = typeof ESYALAR !== 'undefined' ? Object.keys(ESYALAR).length : 47,
      snTop = typeof SONLAR !== 'undefined' ? Object.keys(SONLAR).length : 16,
      dsL = dusListe(),
      dsTop = dsL.length || 66,
      dsGor = dsL.filter(k => (B.dus || []).includes(k.id) || M.ozdus.includes(k.id)).length,
      prTop = typeof PIR !== 'undefined' ? PIR.length : 22,
      htTop = typeof HATIRA !== 'undefined' && HATIRA.hepsi ? HATIRA.hepsi().length : 37;
    const gor = M.esya.length + (B.son?.length || 0) + dsGor + (B.pir?.length || 0) + M.hat.length + M.cile.length;
    const top = esTop + snTop + dsTop + prTop + htTop + CILELER.length;
    return [gor, top];
  }

  let kok = null,
    acik = 0,
    sek = 'sir',
    donus = null,
    odak = null,
    silOnay = '';

  function kokKur() {
    if (kok || typeof document === 'undefined' || !document.createElement) return;
    kok = document.createElement('div');
    kok.id = 'kulliyat';
    kok.hidden = true;
    kok.setAttribute('role', 'dialog');
    kok.setAttribute('aria-modal', 'true');
    kok.setAttribute('aria-label', 'Yol Külliyatı');
    document.body?.append?.(kok);
    kok.addEventListener?.('click', ev => {
      const b = ev.target.closest?.('button,[data-lvtur]');
      if (!b) return;
      const d = b.dataset;
      if (d.emsil) {
        window.SES?.efekt?.('tik');
        if (silOnay !== d.emsil) {
          silOnay = d.emsil;
          b.textContent = 'Emin misin?';
          b.classList.add('onayla');
          return;
        }
        silOnay = '';
        M.emanet = M.emanet.filter(x => x.id !== d.emsil);
        yaz();
        ciz();
        return;
      }
      silOnay = '';
      if (d.lvtur) {
        levhaAc(d.lvtur, d.lvid);
        return;
      }
      window.SES?.efekt?.('tik');
      if (d.kul === 'kapat') kapat();
      else if (d.ksek) {
        sek = d.ksek;
        ciz();
        kok.querySelector(`[data-ksek="${sek}"]`)?.focus?.({ preventScroll: true });
      }
    });
    kok.addEventListener?.('keydown', ev => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const k = ev.target.closest?.('[data-lvtur]');
      if (!k || ev.target.closest?.('button')) return;
      ev.preventDefault();
      levhaAc(k.dataset.lvtur, k.dataset.lvid);
    });
    addEventListener(
      'keydown',
      ev => {
        if (!acik || window.LEVHA?.acikMi?.()) return;
        if (ev.key === 'Tab') {
          const L = [...kok.querySelectorAll('button,[tabindex="0"]')];
          if (!L.length) return;
          const i = L.indexOf(document.activeElement);
          ev.preventDefault();
          L[(i + (ev.shiftKey ? -1 : 1) + L.length) % L.length].focus();
          return;
        }
        if (ev.key !== 'Escape') return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        kapat();
      },
      true,
    );
  }

  function levhaAc(t, id) {
    if (!window.LEVHA) return;
    const B = window.BASARIM?.hafiza?.() || { dus: [], pir: [], son: [] };
    let L = [],
      i = 0;
    if (t === 'pir') {
      L = (typeof PIR !== 'undefined' ? PIR : []).filter(k => (B.pir || []).includes(k.id));
      i = L.findIndex(k => k.id === id);
    } else if (t === 'esya') {
      L = (typeof ESYALAR !== 'undefined' ? Object.entries(ESYALAR) : []).filter(([ad]) => M.esya.includes(ad));
      i = L.findIndex(([ad]) => ad === id);
    } else if (t === 'son') {
      L = (typeof SONLAR !== 'undefined' ? Object.entries(SONLAR) : []).filter(([k]) => (B.son || []).includes(k));
      i = L.findIndex(([k]) => k === id);
    } else if (t === 'dus') {
      L = dusListe().filter(k => (B.dus || []).includes(k.id) || M.ozdus.includes(k.id));
      i = L.findIndex(k => k.id === id);
    } else if (t === 'hat') {
      L = (typeof HATIRA !== 'undefined' && HATIRA.hepsi ? HATIRA.hepsi() : []).filter(k => M.hat.includes(k.id));
      i = L.findIndex(k => k.id === id);
    } else if (t === 'cile') {
      L = CILELER.map(q => ({ ...q, _acik: M.cile.includes(q.id) }));
      i = L.findIndex(q => q.id === id);
    } else if (t === 'emanet') {
      L = emanetler();
      i = L.findIndex(x => x.id === id);
    }
    if (L.length) window.LEVHA.ac(t, L, Math.max(0, i));
  }

  function ciz() {
    kokKur();
    if (!kok) return;
    const B = window.BASARIM?.hafiza?.() || { dus: [], pir: [], son: [] },
      c = cerag(),
      [gor, top] = ozetSayi();
    const esListe = typeof ESYALAR !== 'undefined' ? Object.entries(ESYALAR) : [],
      snListe = typeof SONLAR !== 'undefined' ? Object.entries(SONLAR) : [],
      dsListe = dusListe(),
      dsGor = dsListe.filter(k => (B.dus || []).includes(k.id) || M.ozdus.includes(k.id)).length,
      prListe = typeof PIR !== 'undefined' ? PIR : [],
      htListe = typeof HATIRA !== 'undefined' && HATIRA.hepsi ? HATIRA.hepsi() : [];
    const sekmeler = [
      ['sir', `Sır & Çile (${M.cile.length}/${CILELER.length})`],
      ['esya', `Eşyalar (${M.esya.length}/${esListe.length})`],
      ['son', `Sonlar (${(B.son || []).length}/${snListe.length})`],
      ['dus', `Düşler (${dsGor}/${dsListe.length})`],
      ['pir', `Pirler (${(B.pir || []).length}/${prListe.length})`],
      ['hat', `Hatıralar (${M.hat.length}/${htListe.length})`],
    ];
    let ic = '';
    if (sek === 'sir') {
      const em = emanetler();
      ic = `<section class="kl-bol"><h3>Kırk Makam Sır Defteri <small>${Math.min(c, 18)}/18 çerağ</small></h3><div class="kl-esik">${ESIK4.map(([n, ad, ac]) => `<article class="${c >= n ? 'kl-ac' : 'kl-kap'}"><i>${n} çerağ</i><div><b>${ad}</b><span>${ac}</span></div><em>${c >= n ? 'Açık' : `${n - c} çerağ kaldı`}</em></article>`).join('')}</div></section>
<section class="kl-bol"><h3>Çile Mühürleri <small>${M.cile.length}/${CILELER.length}</small></h3><p class="kl-not">Yeni oyunda seçtiğin bir çileyle yolu düşmeden bitirince mührü burada ve Menakıbname’nde yanar.</p><div class="kl-grid">${CILELER.map(
        q => {
          const ok = M.cile.includes(q.id);
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}" style="--r:${q.r}" data-lvtur="cile" data-lvid="${esc(q.id)}" role="button" tabindex="0"><svg viewBox="0 0 48 48" aria-hidden="true">${q.ik}</svg><div><b>${q.ad}</b><span>${q.yuk}</span><small>${q.tat}</small></div></article>`;
        },
      ).join('')}</div></section>
<section class="kl-bol"><h3>Tekke Emanetleri <small>${em.length}/7</small></h3><p class="kl-not">Biten bir yolculuktan tek bir eşyayı (varsa yamasıyla) rafa bırakıp yeni dervişine bedeliyle devredebilirsin.</p>${
        em.length
          ? `<div class="kl-grid">${em
              .map(x => {
                const y = YAMALAR[x.yama];
                return `<article class="kl-kart acik" data-lvtur="emanet" data-lvid="${esc(x.id)}" role="button" tabindex="0"><svg viewBox="0 0 48 48" aria-hidden="true">${ESYALAR[x.esya]?.[3] || ''}</svg><div><b>${esc(x.esya)}${y ? ` <em>(${y.ad})</em>` : ''}</b><span>${esc(x.ad)} (${x.yil}) emaneti.</span><small>${ESYALAR[x.esya]?.[1] || ''}${y ? ` · ${y.arti}, ${y.yuk}` : ''}</small></div><button class="kl-sil" data-emsil="${esc(x.id)}" title="Raftan kaldır">Kaldır</button></article>`;
              })
              .join('')}</div>`
          : '<p class="kl-bos">Henüz rafta emanet yok. Bir yolu düşmeden bitirdiğinde ya da Menakıbname rafındaki bir kitabın içinden emanet bırakabilirsin.</p>'
      }</section>`;
    } else if (sek === 'esya') {
      ic = `<div class="kl-grid">${esListe
        .map(([ad, e]) => {
          const ok = M.esya.includes(ad),
            sr = SIR_ESYA[ad],
            yer = typeof YERLER !== 'undefined' && e[0] ? YERLER[e[0]][0] : 'Heybede';
          const ipucu = sr
            ? `${sr.cerag} çerağ yanınca pazar tezgâhına açılır.`
            : typeof TEZGAH !== 'undefined' && TEZGAH[ad]
              ? 'Pazar tezgâhında karşına çıkabilir.'
              : 'Bir görevin ya da karşılaşmanın karşılığı.';
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}"${ok ? ` data-lvtur="esya" data-lvid="${esc(ad)}" role="button" tabindex="0"` : ''}><svg viewBox="0 0 48 48" aria-hidden="true">${e[3] || ''}</svg><div><b>${ok ? esc(ad) : '???'}</b><span>${ok ? `${esc(e[1])}. (${yer})` : ipucu}</span>${ok ? `<small>${esc(e[2])}</small>` : ''}</div></article>`;
        })
        .join('')}</div>`;
    } else if (sek === 'son') {
      ic = `<div class="kl-grid">${snListe
        .map(([id, s]) => {
          const ok = (B.son || []).includes(id);
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}"${ok ? ` data-lvtur="son" data-lvid="${esc(id)}" role="button" tabindex="0"` : ''}><div><b>${ok ? esc(s[0]) : 'Keşfedilmemiş son'}</b><span>${
            ok
              ? esc(
                  String(s[1])
                    .replace(/<[^>]+>/g, '')
                    .slice(0, 140),
                ) + '…'
              : SON_IPUCU[id] || 'Yolun ve seçimlerin belirler.'
          }</span></div></article>`;
        })
        .join('')}</div>`;
    } else if (sek === 'dus') {
      const TIPAD = {
        meczup: 'Meczup',
        gazi: 'Gazi',
        hurufi: 'Hurufi',
        sair: 'Işık şairi',
        nefirci: 'Nefirci',
        baci: 'Rum bacısı',
        ayici: 'Ayı oynatan',
      };
      ic = `<div class="kl-grid">${dsListe
        .map(k => {
          const ok = (B.dus || []).includes(k.id) || M.ozdus.includes(k.id),
            ip = k.tip
              ? `${TIPAD[k.tip] || 'Özel derviş'} olarak uykuya yatınca görünür.`
              : 'Heyhat Sahrası’nda bir kapının ardında.';
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}"${ok ? ` data-lvtur="dus" data-lvid="${esc(k.id)}" role="button" tabindex="0"` : ''}><svg viewBox="0 0 64 64" aria-hidden="true">${(typeof DUS_IK !== 'undefined' && DUS_IK[k.id]) || ''}</svg><div><b>${ok ? esc(k.kapi || k.b) : 'Görülmeyen düş'}</b><span>${ok ? esc(k.b) : ip}</span></div></article>`;
        })
        .join('')}</div>`;
    } else if (sek === 'pir') {
      ic = `<div class="kl-grid">${prListe
        .map(k => {
          const ok = (B.pir || []).includes(k.id),
            bol = k.bol && typeof BOLGE !== 'undefined' ? BOLGE[k.bol]?.ad : 'Anadolu yolları';
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}"${ok ? ` data-lvtur="pir" data-lvid="${esc(k.id)}" role="button" tabindex="0"` : ''}><div><b>${ok ? esc(k.pir[0]) : 'Işıkta bir pir'}</b><span>${ok ? esc(k.b) : `${bol} taraflarında ışıkta görünür.`}</span></div></article>`;
        })
        .join('')}</div>`;
    } else if (sek === 'hat') {
      ic = `<div class="kl-grid">${htListe
        .map(k => {
          const ok = M.hat.includes(k.id);
          return `<article class="kl-kart${ok ? ' acik' : ' sil'}"${ok ? ` data-lvtur="hat" data-lvid="${esc(k.id)}" role="button" tabindex="0"` : ''}><div><b>${ok ? esc(k.b) : 'Geri dönmeyen söz'}</b><span>${ok ? esc(String(k.x).slice(0, 120)) + '…' : 'Eski bir kararın başka bir diyarda geri dönmesiyle açılır.'}</span></div></article>`;
        })
        .join('')}</div>`;
    }

    kok.innerHTML = `<div class="kl-ust"><h2>Yol Külliyatı <small>${gor}/${top}</small></h2><button class="kl-kapat" data-kul="kapat">Kapat</button></div><nav class="kl-sek" role="tablist">${sekmeler.map(([id, ad]) => `<button role="tab" data-ksek="${id}" aria-selected="${id === sek}">${ad}</button>`).join('')}</nav><div class="kl-ic" tabindex="0">${ic}</div>`;
  }

  function ac(f) {
    kokKur();
    if (!kok) return;
    acik = 1;
    odak = document.activeElement;
    donus = f;
    ciz();
    kok.hidden = false;
    kok.querySelector('.kl-kapat')?.focus?.({ preventScroll: true });
    window.SES?.efekt?.('kart');
  }
  function kapat() {
    if (!acik || !kok) return;
    acik = 0;
    kok.hidden = true;
    kok.innerHTML = '';
    donus?.();
    if (odak?.isConnected) odak.focus({ preventScroll: true });
  }

  window.MIRAS = {
    CILELER,
    CILE_MAP,
    YAMALAR,
    SIR_ESYA,
    SON_IPUCU,
    KOK2,
    cerag,
    acikEsya,
    acikKok2,
    cileAcik,
    emanetBedel,
    kok2: tip => KOK2[tip] || KOK2.meczup,
    emanetler,
    emanetBirak,
    cileVar,
    maxTak,
    yamaVar,
    yamaHuy,
    yamaSay,
    bak,
    disa,
    birles,
    ozetSayi,
    ac,
    kapat,
    acikMi: () => !!acik,
  };
}
