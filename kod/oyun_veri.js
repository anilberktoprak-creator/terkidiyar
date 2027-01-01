// OYUN VERİSİ: oyun.js'in kullandığı sabit tablolar ve metinler. Burada hesap yoktur, yalnız veri durur
{
  const AD = {
    h: 'Hâl',
    k: 'Kınanma',
    s: 'Şüphe',
    r: 'Rızık',
    y: 'Yoldaş',
    g: 'Kılıç yolu',
    t: 'Tekke yolu',
    o: 'Ortaklık yolu',
  };
  const TIP = {
    meczup: [
      'Meczup',
      'Hayvanlar ve dağlar seni tanır, akıllılar tanımaz.',
      { cezbe: 3, cesaret: 1, dil: 1 },
      { h: 1 },
      'Hâl 1 fazla. Kınanma 4 ve üstündeyken Cezbe zarları 1 kolaylaşır, Hâl yürüyüşte yarı hızda solar',
    ],
    gazi: [
      'Gazi',
      'Çaldıran’dan dönmüş, kılıcı bırakmış, öfkeyi bırakmamış.',
      { cezbe: 1, cesaret: 3, dil: 1 },
      { e: 'Teber' },
      'Teberle başlar. Kadı, emin, subaşı, bekçi ve kâhya karşısında zarı 1 kolaylaşır, büyük Şüphe artışları ona 1 az gelir',
    ],
    hurufi: [
      'Hurufi',
      'Harflerde yüz, yüzlerde harf görürsün.',
      { cezbe: 1, cesaret: 1, dil: 3 },
      { n: 1 },
      '1 Nefes fazla. Kıl payı aralığı 1 geniş: iki eksikle de iş olur, bedeli kalır',
    ],
    sair: [
      'Işık şairi',
      'Şiirlerin hanlarda okunur, adın bilinmez.',
      { cezbe: 2, cesaret: 1, dil: 2 },
      { A: 2, k: 1 },
      '2 Adak fazla',
    ],
    nefirci: [
      'Nefirci',
      'Boynuzun sesi üç dağdan duyulur. Susunca için daralır.',
      { cezbe: 2, cesaret: 2, dil: 1 },
      { is: 2, h: 1, A: 1 },
      'İsyan 2, Hâl 1, Adak 1 fazla başlar. Nefir üflemesi Şüphe çekmez, Hâl +1 ve durakta gönül kazandırır',
    ],
    baci: [
      'Rum bacısı',
      'Hatun Ana’nın yolundan. Kazanı da kuran sensin, kalabalığı da.',
      { cezbe: 1, cesaret: 2, dil: 2 },
      { y: 1, K: 1, A: 1 },
      '1 Yoldaş, 1 Adak, 1 Kereste fazla',
    ],
    ayici: [
      'Ayı oynatan',
      'Oynattığın ayı artık yoldaşın. Kim kimi oynatıyor, belli değil.',
      { cezbe: 3, cesaret: 1, dil: 1 },
      { p: 'ayı' },
      'Yanında ayısıyla başlar',
    ],
  };
  const RENK = {
    tekke: '#f7d877',
    pazar: '#f3a59b',
    kasaba: '#fdf1f3',
    koy: '#b9dcae',
    yol: '#ecd3a8',
    dag: '#d9b3d3',
    su: '#8fd0d8',
    ziyaret: '#f6c6dc',
  };
  const BOS = {
    f: 'yeni',
    ad: '',
    tip: 'meczup',
    h: 3,
    k: 2,
    s: 1,
    r: 6,
    y: 2,
    g: 0,
    t: 0,
    o: 0,
    e: [],
    p: '',
    deli: 0,
    d: 1,
    kon: 0,
    des: {},
    kart: '',
    son: null,
    zar: [],
    eylem: 0,
    gun: [],
    post: 1,
    nf: 2,
    nef: 0,
    tef: 0,
    tefn: 0,
    isy: 0,
    dar: 0,
    ilk: null,
    rut: { g: 0, t: 0, o: 0 },
    nam: {},
    adim: 0,
    mulk: {},
    yedi: {},
    dost: [],
    tanis: [],
    dilek: [],
    sira: [],
    bekle: null,
    mz: { A: 1, K: 0, T: 0, D: 0, C: 1 },
    yapi: {},
    gon: {},
    iz: {},
    gk: {},
    yapt: [],
    ip: null,
    tk: [],
    gv: { al: {}, bit: [], dus: 0 },
    tz: {},
    bol: 'tokat',
    bolge: {},
    gez: ['tokat'],
    yil: 1519,
    top: {},
    fx: 0,
    mk: 0,
    hm: 0,
    yt: [],
    yd: 0,
    vecd: '',
    zmn: '',
    yayl: {},
    emin: null,
    izci: null,
    yara: [],
    yarad: -9,
    sifa: -1,
    sofra: {},
    zrl: 1,
    zrmin: 1,
    hep: 0,
    ac: {},
    acq: [],
    acs: null,
    hv: null,
    hvd: 0,
    diz: [],
    dizad: 0,
    dey: [],
    hik: null,
    hikb: [],
    dusb: 0,
    onk: null,
    gazk: 0,
    retz: {},
    veda: {},
    znd: 0,
    zn: null,
    nasip: '',
    mnk: null,
    hat: [],
    hatg: [],
    hatn: null,
    ny: null,
    nyo: [],
    nyk: '',
    nyb: 0,
    men: [],
    nik: -1, // Niksarlı Ebubekir’in türbesinde ne yaptığı, Konya’da hatırlanır
    nus: -1, // Tokat’taki ihtiyara verilen cevap, Antakya’da hatırlanır
    hgun: null, // Hesap Günü: {n: yol ve seçim, b: diyar}
    bacs: [], // utandırılan bey yerleri, 'diyar:konak': burada bac istenmez
    cile: [], // seçili çile/yemin kimlikleri
    emanet: null, // Tekke Emaneti: {id, esya, yama, ad, tip, yil}
    emg: 0, // emanet yankısı yolda görüldü mü
    emBirak: '', // son ekranında emanete bırakılan eşya
    deyG: 0, // kendi deyişinin yankısı yolda görüldü mü
    yama: {}, // işlenmiş eşya yamaları: {esyaAdi: yamaId}
    kok2: 0, // 8 çerağla açılan alternatif derviş kökü seçili mi
  };
  // KAPILAR: her sistem ilk lazım olduğunda açılır, o an Muharrem Dede anlatır. S.hep: hepsi baştan açık
  const ACILIS = {
    k: [
      'Kınanma',
      'Bak, seni ayıplayan biri çıktı. Adına Kınanma derler, yukarıda Halk’ın altında durur. Korkma ondan: 6 ve üstündeyken her devirde Hâl getirir. 8 ve üstü dile düşürür.',
    ],
    y: [
      'Yoldaş',
      'Bu yol tek başına yürünmez. Yoldaşların sayısı artık yukarıda, Halk’ın altında. 5 olunca Cesaretin artar, 7 olunca sofra büyür, Rızık ister.',
    ],
    mal: [
      'Heybe',
      'Heybene bir şey düştü can. Adak, kereste, taş, demir: konakta toplarsın, biriktirip bir çeşme, bir aşevi kurarsın. Pazarda da eşyaya değişirsin.',
    ],
    C: [
      'Cür’adan',
      'Kuşağındaki cür’adanı unutma. Konakta dolaştırırsan bir meclis kurulur, o mecliste her şey konuşulur. Kalabalıkta yapma, göz çeker.',
    ],
    esya: [
      'Eşya',
      'Üstüne takacak bir şeyin oldu. Künyendeki eşya şeridine bas, tak ya da çıkar. Yalnız taktığın işe yarar.',
    ],
    gorev: [
      'Görevler',
      'Haritada ünlemler belirdi. Her birinde birinin derdi var, dinlersen sana iş düşer. Zaviyedeki ünlem bu diyarın asıl işidir, onu bitirene Anadolu açılır.',
    ],
    mulk: [
      'Toprak',
      'Kış bitti, devlet köyleri mezata çıkardı. Kırmızı bayraklı yer beyindir, geçenden bac ister. Boş yeri sen de ortaklaştırabilirsin, ortak yer seni doyurur.',
    ],
    tef: [
      'Teftiş',
      'Sarayda bir defter açıldı, adı Teftiş. Sen yürüdükçe dolar. Dolmaya yaklaşınca atlı emin haritaya çıkar, vardığı yeri beye verir. Oraya önce bir yapı kurarsan dokunamaz.',
    ],
    agac: [
      'Makam ve Yol ağacı',
      'Yürüdükçe içinde bir şey birikiyordu: Feyz. İlk makamın doldu, bir de Himmet kazandın. Künyendeki küçük ağaca bas, kendine bir dal aç.',
    ],
    yol: [
      'Yollar ve rütbe',
      'Baştan beri nasıl davrandıysan yolun o oldu: Kılıç, Tekke, Ortaklık. En çok yürüdüğün 3 arttı, hepsi künyende. Yol dolunca rütbe gelir, gücüyle de yüküyle de. Sonun da buna göre açılır.',
    ],
    is: [
      'İsyan ve nefir',
      'Halkın öfkesi de birikir yavrum. İsyan dolunca borular çalar. Konakta nefir üflersen çabuk dolar, ama Şüphe de duyar.',
    ],
    nf: [
      'Nefes',
      'Zara mahkûm değilsin. Bir Nefes harcarsan yolu kendin seçersin, bir ile altı arası. Her pirden ve her devirden bir tane gelir.',
    ],
    dar: [
      'Kabz',
      'İnsan huyuna ters yürürse içi daralır, buna Kabz derler. Beş olunca taşarsın. Huyuna uygun bir şey yaparsan boşalır.',
    ],
  };
  // HAVA: birkaç yürüyüş sürer, sonra geçer. S.hv: {t: tür, n: kalan yürüyüş}. Eğitimde ve düşte hava durudur
  const HAVAL = {
    yagmur: [
      'Yağmur',
      'Her yürüyüş 1 Rızık fazla götürür. Ama çamur izini yutar, ardında iz kalmaz.',
      'Yağmur başladı.',
      'Yağmur dindi.',
    ],
    sis: [
      'Sis',
      'İki durak ötesi seçilmez, nereye vardığını varınca görürsün. Ama seni de kimse seçemez: hafiye yaklaşamaz, Teftiş ilerlemez.',
      'Sis çöktü.',
      'Sis kalktı.',
    ],
    firtina: [
      'Fırtına',
      'Bir çırpıda en çok 3 durak gidilir. Ama devriye de evine çekilir, her yürüyüşte Şüphe 1 azalır.',
      'Fırtına koptu.',
      'Fırtına duruldu.',
    ],
    tipi: ['Tipi', '', 'Tipi bastırdı.', 'Tipi kesildi.'],
  };
  const HAVASANS = {
    1: { firtina: 0.13, sis: 0.09 },
    2: { yagmur: 0.17, sis: 0.07, firtina: 0.04 },
    3: { yagmur: 0.13, sis: 0.12, firtina: 0.06 },
  };
  const TASCIZ = {
    // yüzü sola bakar: haritada sağa giderken çizim aynalanır
    emin: '<svg viewBox="0 0 120 124"><ellipse cx="62" cy="119" rx="42" ry="4.500" fill="#2a1a18" opacity=".3"/><g stroke="#2a1a18" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M94 66q14 0 13 18-1 12 5 18-13 1-16-12-2-10-8-14z" fill="#5a3a2c"/><path d="M48 86l-3 14 2 17h8l-1-16 5-13zM88 84l3 15-4 18h8l5-19-3-16z" fill="#c9bca4"/><path d="M38 84l-8 12 0 21h8l1-17 11-12zM74 86l5 13-2 18h8l3-19-2-14z" fill="#efe6d4"/><path d="M34 70q4-10 18-10h32q16 0 16 14 0 16-14 17-12-4-24-1-16 4-24-2-6-6-4-18z" fill="#efe6d4"/><path d="M54 66Q46 50 38 42l-2-8-5 7q-6 2-9 10l-10 9q-3 5 2 8 6 2 12-3l6-1q2 14 10 22 12 2 12-20z" fill="#efe6d4"/><path d="M38 42q12 6 18 24l-6 2q-2-12-12-20z" fill="#5a3a2c"/><path d="M46 60h36l5 22q-20 7-44 0z" fill="#b5352a"/><path d="M45 78q20 6 40 0" fill="none" stroke="#ffd76a" stroke-width="3.500"/><path d="M52 62q-4-30 13-32 18 2 16 32-14 8-29 0z" fill="#1f4e8c"/><path d="M54 60l-7 14 3 13h9l-1-10 10-13z" fill="#2a5f9e"/><path d="M48 86h12v7H42q0-5 6-7z" fill="#5a3420"/><path d="M52 52q14 5 29 0" fill="none" stroke="#ffd76a" stroke-width="4"/><path d="M57 38L41 54" stroke-width="11"/><path d="M57 38L41 54" stroke="#1f4e8c" stroke-width="6"/><circle cx="40" cy="55" r="4.500" fill="#e3b48c"/><path d="M40 56L20 62" fill="none" stroke="#b5352a" stroke-width="2.600"/><path d="M52 18q0 18 11 18t12-18z" fill="#e3b48c"/><path d="M52 28q2 13 11 13 8-1 11-12-6 5-11 3-6 1-11-4z" fill="#6b6b6b"/><path d="M46 19Q43 3 63 2q21 1 18 17-17 6-35 0z" fill="#fdf1f3"/><path d="M48 14q14-9 30-8M51 19q14-7 29-6" fill="none" stroke="#b9a99a" stroke-width="2"/><path d="M59 3q-1-6 4-6t4 6z" fill="#c22f25"/><g transform="translate(86 52) rotate(14)"><path d="M-7-9H9V9H-7z" fill="#fdf1e3"/><path d="M-3-4h8M-3 0h8M-3 4h6" stroke-width="1.600"/></g></g><circle cx="26" cy="49" r="2" fill="#2a1a18"/><path d="M57 24l3 0" stroke="#2a1a18" stroke-width="2.400" stroke-linecap="round"/></svg>',
    izci: '<svg viewBox="0 0 80 104"><g stroke="#2a1a18" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M30 88l-3 12M46 88l5 12" stroke-width="7"/><path d="M38 14q-22 4-20 40l-4 36q24 8 48 0l-6-38q4-34-18-38z" fill="#4a3a5a"/><path d="M28 34q0-14 10-14t10 14q-10 12-20 0z" fill="#e3b48c"/><path d="M27 31h22" stroke-width="5"/><path d="M54 56l12-4" stroke="#4a3a5a" stroke-width="9"/><path d="M68 40v8M60 48h16l2 20H58z" fill="#ffd76a"/><path d="M22 60l14-3 2 15-14 3z" fill="#fdf1e3"/></g></svg>',
  };
  // Yoldaşın gönlü hangi yola yakınsa rütbe alınca bağı artar, uzaksa azalır
  const YOL_GONUL = {
    durmus: { g: 1, t: -1 },
    gulbahar: { o: 1, g: -1 },
    mirza: { t: 1, g: -1 },
    saban: { t: 1, g: -1, o: 1 },
    ayici: { t: -1, o: 1 },
  };
  // Zarı masaya at, sonra sonucu aç; derviş de sonuca göre davransın
  const SOZ = [
    [/havla|hırla/i, 'Hav! Hav!'],
    [/ayı gibi/i, 'Homm!'],
    [/rezil/i, 'Ü-ürüü!'],
    [/ilah yoktur|Kelimeyi yüksek/i, 'Hû!'],
    [/nefir|boru/i, 'Düüüt!'],
    [/Dört ayak/i, 'Hırrr!'],
  ];
  // Kendi ağacının çatalından açılan iş: [ad, etki, söz, dervişin hareketi]
  const OZIS = {
    meczup: [
      'Dağa ulu',
      { h: 1, k: 1, s: -1 },
      [
        'Uludun. Üç köyün köpeği cevap verdi, biri de insandı.',
        'Dağ sesini aldı, bir süre elinde tuttu, sonra geri verdi.',
      ],
      'nefir',
    ],
    gazi: [
      'Talim yaptır',
      { g: 1, is: 1, r: -1 },
      [
        'Sopayla başladılar, akşama kimse sopaya sopa demiyordu.',
        'Bir ihtiyar da sıraya girdi. “Unutmuşum,” dedi, unutmamıştı.',
      ],
      'ortak',
    ],
    hurufi: [
      'Yüz oku',
      { G: 1, fz: 2 },
      [
        'Kadının alnında dört harf vardı. Söyleyince elini yüzüne götürdü.',
        'Çocuk “bende ne yazıyor?” dedi. “Henüz ıslak,” dedin.',
      ],
      'karis',
    ],
    sair: [
      'Hicvet',
      { k: 1, o: 1, is: 1 },
      [
        'Kâhyayı üç kafiyede soydun. Dördüncüsünü halk tamamladı.',
        'Beyin bıyığına bir beyit astın. Akşama herkes ezberlemişti.',
      ],
      'karis',
    ],
    nefirci: [
      'Yuf çek',
      { g: 1, o: 1, k: 1, G: 1 },
      [
        'Zalimin kapısına üç kere yuf çektin. Kapı bir şey demedi, menteşesi dedi.',
        'Yufun ovada dolaştı, sahibini buldu.',
      ],
      'nefir',
    ],
    baci: [
      'Kazan kur',
      { G: 1, y: 1, r: -1 },
      ['Taş koydun, su koydun. Gerisini kapılar getirdi.', 'Kazan kaynayınca kimse kimseye kim olduğunu sormadı.'],
      'ortak',
    ],
    ayici: [
      'Ayı oynat',
      { r: 1, k: 1, A: 1 },
      [
        'Def çaldın, ayı oturdu. Sen oynadın, ayı el çırptı. En çok buna güldüler.',
        'İki ayak üstünde bir ayı, dört ayak üstünde bir derviş. Seyirci hangisine para atacağını şaşırdı.',
      ],
      'dilen',
    ],
  };
  const NOKTA = {
    1: [[16, 16]],
    2: [
      [9, 9],
      [23, 23],
    ],
    3: [
      [8, 8],
      [16, 16],
      [24, 24],
    ],
    4: [
      [9, 9],
      [23, 9],
      [9, 23],
      [23, 23],
    ],
    5: [
      [8, 8],
      [24, 8],
      [16, 16],
      [8, 24],
      [24, 24],
    ],
    6: [
      [9, 7],
      [23, 7],
      [9, 16],
      [23, 16],
      [9, 25],
      [23, 25],
    ],
  };
  const MEVB = [
    '',
    [
      'Kış',
      'Kar altındaki geçit ve yaylalara uğranmaz, taş oradan atlar. Herkes evinde: Halka karışınca Gönül 1 fazla artar.',
    ],
    ['Bahar', 'Yaylalar açılır, ilk uğrayışta Rızık ve Hâl verir. Nefir İsyanı 2 doldurur. Geçitler açık.'],
    ['Güz', 'Hasat: ortak yerler ve dilenmek 1 Rızık fazla verir. Öşür vakti: bac 1 artar.'],
  ];
  // [ad, renk, eşik, açıklama, simge]
  const OLCU = {
    h: [
      '#f0bd3a',
      7,
      'Hâl, içinin açıklığıdır. Gelir geçer: yürüdükçe solar, yüksekteyken daha çabuk. Makamın yükseldikçe daha az düşer. 7 ve üstündeyken Cezbe zarların güçlenir. Yıl sonuna 8 Hâl’le varırsan Fena ve Bekâ kapıları açılabilir.',
      '<circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="currentColor" stroke-width="2.4"/>',
    ],
    k: [
      '#d9b3d3',
      6,
      'Kınanma, halkın seni ne kadar ayıpladığıdır. 6 ve üstündeyken her devir sonunda Hâl kazandırır. 8 ve üstü dile düşmektir, devirde Şüphe 1 artar. Halk unutur: her devirde 3 azalır.',
      '<path d="M2 3h20v13H11l-6 6v-6H2z"/><path d="M12 5.5v5M12 12.4v1.8" stroke="#0a383e" stroke-width="2.6"/>',
    ],
    s: [
      '#ff8a7d',
      10,
      'Şüphe, devletin sana ne kadar göz diktiğidir. 10 olursa yakalanırsın. İlk yakalanışta kaleden bir çıkış yolu ararsın: Tarikat’ta her zaman, Marifet’te yalnız ilk dört yıl, Hakikat’te hiç. Devirler döndükçe rütben kadar adın da yayılır, Şüphe artar. Her diyarın bir tabanı vardır, Şüphe onun altına inmez.',
      '<path d="M1 12Q12-1 23 12 12 25 1 12z"/><circle cx="12" cy="12" r="4.5" fill="#0a383e"/>',
    ],
    r: [
      '#8fce9a',
      0,
      'Rızık, yiyeceğindir. Her yürüyüşte 1 azalır, bölüğün kalabalıksa daha çok. Biterse yol biter.',
      '<path d="M2 10h20q0 11-10 11T2 10z"/><path d="M8 7q-2-3 0-6M13 7q-2-3 0-6" stroke="currentColor" stroke-width="2" fill="none"/>',
    ],
    y: [
      '#8fd0d8',
      5,
      'Yoldaş, seninle yürüyenlerdir. 5 olunca Cesaret zarların güçlenir. Ama kalabalığın sofrası büyüktür: 7 kişi iki yürüyüşte bir, 10 kişi her yürüyüşte 1 Rızık fazla yer. Devir dönünce 6’dan fazlası dağılır.',
      '<circle cx="8" cy="7" r="4.5"/><circle cx="17" cy="8" r="3.6"/><path d="M0 22q0-9 8-9t8 9zM17.5 22q0-6-3-8.500 9-2.500 9.500 8.500z"/>',
    ],
  };
  // [ad, dolu, renk, açıklama]
  const SAAT = {
    tef: [
      'Teftiş',
      12,
      '#ff8a7d',
      'Teftiş, devletin sana ne kadar yaklaştığıdır. Her yürüyüşte 1, Şüphen 6 ve üstündeyse 2 dolar. Dolmasına 6 kala emin haritada yola çıkar, hedefi kırmızı halkayla işaretlenir. Dolunca vardığı yeri beye verir. Oraya önce bir yapı kurarsan yön değiştirir. Onunla aynı durağa düşersen Şüphe 1 artar.',
    ],
    isy: [
      'İsyan',
      8,
      '#f0bd3a',
      'İsyan, halkın öfkesidir. Kılıç ve Ortaklık yollarında ilerledikçe, yerleri ortaklaştırdıkça dolar. Dolunca borular çalar.',
    ],
    dar: [
      'Kabz',
      5,
      '#c79bdb',
      'Kabz, iç daralmandır. Huyuna ters davrandıkça dolar, huyunca davrandıkça boşalır. Dolunca bast gelir, taşarsın.',
    ],
    nf: [
      'Nefes',
      3,
      '#8fd0d8',
      'Nefes, zarı dinlememe hakkındır. Birini harcayınca 1 ile 6 arasında istediğin kadar ileri yürürsün. Her devirde ve her pirle karşılaşınca bir tane gelir.',
    ],
  };
  const DOST = { geyik: 'Cezbe +1', 'köpek': 'Cesaret +1', 'ayı': 'köyde, pazarda, kasabada dilenince 1 Rızık fazla' };
  const CERAG =
    '<svg class="cerag" viewBox="0 0 26 38" aria-hidden="true"><path d="M3 26h20q-2 10-10 10T3 26z" fill="#8f5530"/><path d="M13 27v-5" stroke="#2b1526" stroke-width="2"/><path class="a" d="M13 23q-8-3-6-11 1 3 3 3 0-8 5-13-1 6 3 9 4 9-5 12z" fill="#e8502a"/><path class="a" d="M13 23q-4-2-2-7 2 1 3-3 4 7-1 10z" fill="#ffd76a"/></svg>';
  // BİLGİ KUTUSU: durağın ya da diyarın üstüne gelince orada ne olduğu, gitmeden okunur
  const TURAD = {
    tekke: ['Tekke', 'Derviş ocağı. Yaran burada sarılır.'],
    pazar: ['Pazar', 'Kalabalık, alışveriş, kulak kabartan çok.'],
    kasaba: ['Kasaba', 'Devletin adamı eksik olmaz.'],
    koy: ['Köy', 'Halkın yeri. Gönül en kolay burada kazanılır.'],
    yol: ['Yol', 'Kimin çıkacağı belli olmaz.'],
    dag: ['Dağ', 'Odun, taş, bir de kendinle baş başa kalmak.'],
    su: ['Su başı', 'Taş toplanır, söz dinlenir.'],
    ziyaret: ['Ziyaret', 'Adak bağlanan yer. Yaran burada sarılır.'],
  };
  // PANEL: üstüne gelince ne olduğu yazar. Telefonda heybeye, huylara ve toprağa dokununca açılır
  const MALNE = {
    A: 'Halkın bıraktığı nezir. Aşevi, zaviye ve saklı ev kurmaya yarar, pazarda eşyaya değişilir. En çok ziyaretlerde ve köylerde toplanır.',
    K: 'Aşevi, zaviye ve saklı ev kurmaya yarar, pazarda eşyaya değişilir. En çok ormanda ve dağda toplanır.',
    T: 'Çeşme, zaviye ve demirci ocağı kurmaya yarar, pazarda eşyaya değişilir. En çok harabede, dağda ve su başında toplanır.',
    D: 'Çeşme, demirci ocağı ve saklı ev kurmaya yarar, pazarda eşyaya değişilir. En çok kasabada, pazarda ve yolda toplanır.',
    C: 'Kuşağındaki küçük kap. Konakta dolaştırırsan bir meclis kurulur, her seferinde biri eksilir.',
  };

  window.OYUNVERI = {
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
  };
}
