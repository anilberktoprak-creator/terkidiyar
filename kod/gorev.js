// EŞYALAR VE GÖREVLER
// Eşya: [yer, ne işe yarar (kısa), hikâyesi, simge, {huy}]. Yalnız takılan eşya işe yarar.
const YERLER = {
  bas: ['Başında', 1],
  boyun: ['Boynunda', 1],
  bel: ['Belinde', 1],
  el: ['Elinde', 2],
  sirt: ['Sırtında', 1],
  koyun: ['Koynunda', 2],
  ayak: ['Ayağında', 1],
};
const cK = 'stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"';
const ESYALAR = {
  'Teber': [
    'el',
    'Cesaret +1',
    'Uzun saplı derviş baltası. Yolda odun keser, tekkede benliği.',
    `<path d="M12 44L32 6" stroke="#2a1a18" stroke-width="7"/><path d="M12 44L32 6" stroke="#8a5a34" stroke-width="4"/><path d="M24 12Q8 14 5 28q15 2 24-5zM29 6q12 0 15 11-8 7-16 3z" fill="#dfe6ea" ${cK}/>`,
    { cesaret: 1 },
  ],
  'Çerağ': [
    'el',
    'Cezbe +1',
    'Bir ocaktan uyandırılmış ışık. Taşıyan yalnız yürümez.',
    `<path d="M8 30h32q-3 13-16 13T8 30z" fill="#8f5530" ${cK}/><path d="M24 29q-13-4-9-17 2 5 5 5 1-9 7-14-1 8 4 12 6 11-7 14z" fill="#f0702a" ${cK}/><path d="M24 28q-5-3-2-9 4 1 4-3 5 8-2 12z" fill="#ffe08a"/>`,
    { cezbe: 1 },
  ],
  'Mecmua': [
    'koyun',
    'Dil +2',
    'Kenarları yanmış bir defter. İçinde nefes, reçete, küfür, dua, hepsi karışık.',
    `<path d="M8 8h30v32H8z" fill="#b5352a" ${cK}/><path d="M12 8v32" stroke="#e0a92e" stroke-width="3"/><path d="M18 16h15M18 22h13M18 28h15" stroke="#f3dfb0" stroke-width="2.600"/>`,
    { dil: 2 },
  ],
  'Kırık kılıç': [
    'bel',
    'Cesaret +1',
    'Çaldıran’dan kalma. Kırık ama gölgesi bütün.',
    `<path d="M10 38L30 14l6 2 1 6-22 20z" fill="#c9d2d8" ${cK}/><path d="M8 32l10 10M6 44l6-6" stroke="#8a5a34" stroke-width="5"/>`,
    { cesaret: 1 },
  ],
  'Yarım yaprak': [
    'koyun',
    'Dil +1',
    'Mirza’nın yarım kalmış yaprağı. Yarısı okunur, yarısı sezilir.',
    `<path d="M10 6h26l-5 8 4 8-7 7 2 8-20 4z" fill="#f3e6c8" ${cK}/><path d="M15 14h12M15 20h11M15 26h8" stroke="#1f4e8c" stroke-width="2.400"/>`,
    { dil: 1 },
  ],
  'Ayının zili': [
    'ayak',
    'Cezbe +1',
    'Zincirden çözülen ayının zili. Yürüdükçe hatırlatır.',
    `<path d="M10 14q14-10 28 0" fill="none" stroke="#6b3b2a" stroke-width="4"/><path d="M12 32q0-16 12-16t12 16l3 4H9z" fill="#e0a92e" ${cK}/><circle cx="24" cy="40" r="4" fill="#8a5a1a" ${cK}/>`,
    { cezbe: 1 },
  ],
  'Köyün mayası': [
    'koyun',
    'Ortaklaştırmak 1 Rızık ucuz',
    'Gülbahar’ın köyünden kalan tek şey. Beze sarılı, hâlâ canlı.',
    `<path d="M8 24q0-14 16-14t16 14q0 16-16 16T8 24z" fill="#f3e6c8" ${cK}/><path d="M18 10q-4-6 0-8M30 10q4-6 0-8" stroke="#b5352a" stroke-width="3" fill="none"/><path d="M14 24q4-5 8 0M26 28q4-5 8 0" stroke="#c9a262" stroke-width="2.400" fill="none"/>`,
  ],
  'Şaban’ın kesesi': [
    'bel',
    'Her devirde 2 Rızık',
    'Dibi delik sanılır, değildir. Şaban saklamayı bilirdi.',
    `<path d="M14 16h20q10 26-10 26T14 16z" fill="#c98a4a" ${cK}/><path d="M12 16q12 5 24 0M18 14l-3-8M30 14l3-8" stroke="#8e1d16" stroke-width="3.500" fill="none"/>`,
  ],
  'Fitne torbası': [
    '',
    'Bir düşte açılır',
    'Aksakallının omzundan kaptın. Bazen kendi kendine gülüyor.',
    `<path d="M12 18h24q12 26-12 26T12 18z" fill="#4a2a4a" ${cK}/><path d="M10 18q14 6 28 0M16 14l-4-8M24 15V5M32 14l4-8" stroke="#e0a92e" stroke-width="3" fill="none"/><path d="M19 29l4 2M29 29l-4 2M19 36q5 4 10 0" stroke="#ff8a3a" stroke-width="2.400" fill="none"/>`,
  ],
  'Diş kolyesi': [
    'boyun',
    'Cesaret +1. Her devirde Kınanma +1',
    'Kurt, ayı, bir ikisi insan. Isırmak isteyenlerin dişi.',
    `<path d="M6 8q2 26 18 26T42 8" fill="none" stroke="#6b3b2a" stroke-width="3"/><g fill="#fdf6e8" ${cK}><path d="M8 20l2 11 5-8zM16 29l1 12 6-9zM25 33l3 11 4-12zM34 27l5 9 1-12z"/></g>`,
    { cesaret: 1 },
  ],
  'Tavk-ı Haydarî': [
    'boyun',
    'Cezbe +2, Dil −1',
    'Dövme demirden ağır halka. Takınca söz kısalır, yürek uzar.',
    `<ellipse cx="24" cy="22" rx="17" ry="14" fill="none" stroke="#2a1a18" stroke-width="10"/><ellipse cx="24" cy="22" rx="17" ry="14" fill="none" stroke="#aeb9c2" stroke-width="6"/><circle cx="24" cy="38" r="5" fill="#aeb9c2" ${cK}/>`,
    { cezbe: 2, dil: -1 },
  ],
  'Teslim taşı': [
    'boyun',
    'Bir pirle karşılaşınca Nefes 1 fazla gelir, Şüphe 1 azalır',
    'Hacıbektaş taşından, on iki dilimli. Boynuna takan, teslim olduğunu hatırlar.',
    `<path d="M10 2q4 10 14 10T38 2" fill="none" stroke="#7a2018" stroke-width="3"/><path d="${Array.from(
      { length: 24 },
      (_, i) => {
        const a = (i * Math.PI) / 12,
          R = i % 2 ? 12 : 16;
        return (i ? 'L' : 'M') + (24 + R * Math.sin(a)).toFixed(1) + ' ' + (28 - R * Math.cos(a)).toFixed(1);
      },
    ).join(
      '',
    )}z" fill="#f0d79a" ${cK}/><circle cx="24" cy="28" r="5" fill="#fff3cf" stroke="#b5853a" stroke-width="2"/>`,
  ],
  'Elifî taç': [
    'bas',
    'Her devirde Hâl +1',
    'Tepesinde tek çizgi: elif. Başka süsü yok, başka söze gerek de.',
    `<path d="M8 38Q10 6 24 4q14 2 16 34-16-7-32 0z" fill="#fdf6e8" ${cK}/><path d="M24 6v26" stroke="#1f5a52" stroke-width="4"/><path d="M6 37q18-9 36 0v6q-18-8-36 0z" fill="#1f5a52" ${cK}/>`,
  ],
  'Boynuzlu külah': [
    'bas',
    'Cezbe +1. Nefir üflemek Hâl +1 da verir',
    'Barak Baba’nın giydiği söylenen türden. Çocuklar sever, kadılar sevmez.',
    `<path d="M10 36Q12 16 24 14t14 22q-14-6-28 0z" fill="#8f5530" ${cK}/><path d="M13 24Q0 22 2 4q6 10 16 12zM35 24q13-2 11-20-6 10-16 12z" fill="#f6eddc" ${cK}/><path d="M8 35q16-8 32 0v6q-16-7-32 0z" fill="#d0442b" ${cK}/>`,
    { cezbe: 1 },
  ],
  'Kanaat taşı': [
    'bel',
    'Her üçüncü yürüyüş Rızık götürmez',
    'Kuşağın altında, boş mideye bastırılan yassı taş.',
    `<path d="M4 20h40v9H4z" fill="#b5352a" ${cK}/><path d="M13 25q0-13 11-13t11 13q0 12-11 12T13 25z" fill="#b9b3ad" ${cK}/><path d="M18 21q5-4 10-2" stroke="#fff" stroke-width="2.400" fill="none"/>`,
  ],
  'İşlemeli keşkül': [
    'el',
    'Dilenince Rızık 1 fazla',
    'Kenarına “Hû” kazınmış. Boş uzatılınca mahcup eden bir hâli var.',
    `<path d="M5 22q19 8 38 0-2 20-19 20T5 22z" fill="#5a2f18" ${cK}/><path d="M5 22q19 8 38 0" stroke="#e0a92e" stroke-width="4" fill="none"/><path d="M8 20Q14 2 24 3t16 17" stroke="#8b98a3" stroke-width="3" fill="none" stroke-dasharray="4 3"/><path d="M16 34q8 4 16 0" stroke="#e0a92e" stroke-width="2.400" fill="none"/>`,
  ],
  'Müttekâ': [
    'el',
    'Düşte bir durak fazla',
    'Kısa, başı eğri dayanak. Yatmadan uyumak isteyenin işi.',
    `<path d="M24 44V14" stroke="#2a1a18" stroke-width="8"/><path d="M24 44V14" stroke="#8a5a34" stroke-width="5"/><path d="M6 14q8-10 18-4 10-6 18 4-9 5-18 2-9 3-18-2z" fill="#c98a4a" ${cK}/>`,
  ],
  'Ayı postu': [
    'sirt',
    'Huyuna ters gelince Kabz 1 az dolar',
    'Ağır, sıcak, biraz da kendi fikri var.',
    `<path d="M24 4q8 4 14 2 2 8 6 10-5 9-1 16-4 4-3 11-9-5-16-2-7-3-16 2 1-7-3-11 4-7-1-16 4-2 6-10 6 2 14-2z" fill="#5a3420" ${cK}/><circle cx="24" cy="16" r="6" fill="#8a5a34"/><circle cx="22" cy="15" r="1.300"/><circle cx="26" cy="15" r="1.300"/>`,
  ],
  'Geyik postu': [
    'sirt',
    'Cezbe +1, dağda ve türbede +2',
    'Kimse vurmamış, yolda bulunmuş. Benekleri geceleri yerinde durmaz.',
    `<path d="M24 4q7 5 14 2 1 8 6 10-5 8-1 16-4 4-3 11-9-5-16-2-7-3-16 2 1-7-3-11 4-8-1-16 5-2 6-10 7 3 14-2z" fill="#c98a4a" ${cK}/><g fill="#fdf1e3"><circle cx="17" cy="17" r="2.500"/><circle cx="29" cy="15" r="2.500"/><circle cx="24" cy="24" r="2.500"/><circle cx="16" cy="30" r="2.500"/><circle cx="32" cy="29" r="2.500"/></g>`,
    { cezbe: 1 },
  ],
  'Çoban kepeneği': [
    'sirt',
    'Şüphe 2 ve üstü artacakken 1 az artar',
    'İçine giren dağdan sayılır. Muhafızlar koyunlara bakmaz.',
    `<path d="M14 10q10-8 20 0l10 32q-20 6-40 0z" fill="#e9dcc0" ${cK}/><path d="M24 8v34" stroke="#8a5a34" stroke-width="2.600"/><path d="M10 34q14 5 28 0" stroke="#b5352a" stroke-width="3" fill="none"/>`,
  ],
  'Usta çekici': [
    'el',
    'Bir şey kurarken Kereste ve Taş 1 ucuz',
    'Turhallı ahi ustanın çekici. Sapında üç kuşağın eli.',
    `<path d="M14 44L28 18" stroke="#2a1a18" stroke-width="8"/><path d="M14 44L28 18" stroke="#8a5a34" stroke-width="5"/><path d="M16 8l22 10-5 10-22-10z" fill="#8b949a" ${cK}/>`,
  ],
  'Sahte berat': [
    'koyun',
    'Teftiş dolunca bir kez boşa çıkarır, sonra yanar',
    'Mührü tam, tarihi eksik. Emin acele ediyorsa yutar.',
    `<path d="M8 6h32v36H8z" fill="#f3e6c8" ${cK}/><path d="M13 13h22M13 19h20M13 25h14" stroke="#2a1a18" stroke-width="2"/><circle cx="31" cy="33" r="7" fill="#b5352a" ${cK}/><path d="M28 33h6M31 30v6" stroke="#f3e6c8" stroke-width="2"/>`,
  ],
  'Yol icazeti': [
    'koyun',
    'Her devirde Şüphe −1 ve Nefes +1',
    'Üç kapıdan el aldığını yazan bir kâğıt. Tokat’ın dışındaki yollar bunu soracak.',
    `<path d="M10 8q-6 0-6 5t6 5h22q-3 10 0 20H12q8 6 24 4 8-2 8-8H38V13q0-5-5-5z" fill="#f3e6c8" ${cK}/><path d="M14 23h14M14 29h13" stroke="#1f5a52" stroke-width="2.400"/><path d="M18 13h14" stroke="#e0a92e" stroke-width="3"/>`,
  ],
};
// Pazar tezgâhı: ne karşılığında
const TEZGAH = {
  'Boynuzlu külah': { A: 4 },
  'Kanaat taşı': { A: 2, T: 4 },
  'İşlemeli keşkül': { A: 5, K: 3 },
  'Çoban kepeneği': { A: 3, K: 2 },
  'Geyik postu': { A: 5 },
  'Tavk-ı Haydarî': { D: 5 },
  'Teber': { D: 3, K: 2 },
  'Çerağ': { A: 3 },
};
// GÖREVLER. yer: görevi verenin durağı. adim: [ne yazsın, {yer}|{iste,yer}|{say,hedef}]. b: ilk kart, s: son kart
const GOREV = {};
{
  const N = 'Kişiler ve olay kurmacadır.';
  const g = (window.GOREV_YAZ = (id, ad, yer, yuz, b, al, adim, s, c, ek = {}) => {
    GOREV[id] = { id, ad, yer, yuz, adim, odul: ek.odul || '', ana: ek.ana, bol: ek.bol || 'tokat' };
    (KARTLAR.gorev ??= []).push(
      {
        id: id + '_b',
        gorev: id,
        yuz,
        b: ad,
        x: b,
        n: ek.n || N,
        c: [
          [al[0], { gv: ['al', id], ...(al[2] || {}) }, al[1]],
          ['Şimdi olmaz', {}, 'Başıyla “anladım” dedi. Bekleyecek, başka çaresi yok.'],
        ],
      },
      {
        id: id + '_s',
        gorev: id,
        yuz: ek.yuz2 || yuz,
        b: ek.b2 || ad,
        x: s,
        n: ek.n || N,
        c: c.map(q =>
          Array.isArray(q[1])
            ? [q[0], q[1], { gv: ['bit', id], ...q[2] }, q[3], { gv: ['bit', id], ...q[4] }, q[5]]
            : [q[0], { gv: ['bit', id], ...q[1] }, q[2]],
        ),
      },
    );
  });
  const kadin = { deri: '#dba67a', yazma: '#fdf6e8' },
    yasli = { deri: '#c98a5e', sakal: '#f1ece2', kulah: '#7a4526' },
    usta = { deri: '#c98a5e', sakal: '#2b1526', bas: '#1f7a45' },
    asik = { deri: '#dba67a', biyik: 1, sac: '#2b1526', tac: '#d0442b' },
    genc = { deri: '#dba67a', sac: '#2b1526' },
    teber = { deri: '#b5794f', biyik: 1, sac: '#1b1517', bas: '#1f4e8c' };
  g(
    'muhur',
    'Üç kapı',
    0,
    yasli,
    'Işıklar’ın piri eşikte oturuyor. “Tokat’ın üç kapısı var,” diyor. “Biri baltayla açılır, biri duayla, biri ateşle. Üçünden de el almadan dağın ötesine yol sorma.”',
    ['“Üçüne de varırım”', 'Avucunu açtı, boştu. “Dolunca gel,” dedi.'],
    [
      ['Gürgençukuru’nda Hubyar’dan el al', { yer: 7 }],
      ['Gazi türbesinde bir gece dur', { yer: 12 }],
      ['Mağarada Celâl’in yüzüne bak', { yer: 17 }],
      ['Işıklar zaviyesine dön', { yer: 0 }],
    ],
    'Pir avucuna bakıyor: talaş, mum, kül. Üçü birbirine karışmış. “Tamam,” diyor. Eski bir kâğıt çıkarıyor, adını yazmadan önce soruyor: “Hangi adla?”',
    [
      [
        '“Yolda bana ne derlerse onunla”',
        { e: 'Yol icazeti', h: 2, n: 1 },
        'Adın yerine bir çizgi çekti. Elif gibi duruyordu.',
      ],
      ['“Adsız kalsın”', { e: 'Yol icazeti', t: 2, h: 1 }, 'Boş yeri üfledi. “En ağır ad budur,” dedi.'],
      [
        '“Bölüğün adıyla”',
        { e: 'Yol icazeti', y: 1, o: 2 },
        'Hepinizin adını yan yana yazdı. Satır taştı, kâğıdın arkasına geçti.',
      ],
    ],
    { ana: 1, odul: 'Yol icazeti' },
  );
  g(
    'mektup',
    'Yazmacının mektubu',
    1,
    kadin,
    'Yazma basan kadın etrafına bakıp koynundan katlı bir bez çıkarıyor. Kâğıt değil bez, üstüne kalıpla basılmış işaretler. “Oğlum Niksar’da,” diyor, “kale duvarında çalışıyor. Okuma bilmez ama bunu bilir.”',
    ['Bezi al', '“Elma dalı iyiyim demek,” dedi. “İki elma dalı, gel demek.” Bezde üç tane vardı.'],
    [['Bezi Niksar’a ulaştır', { yer: 11 }]],
    'Oğlan taş taşıyor, sırtı yara. Bezi görünce harcı bırakıyor, parmağıyla dalları sayıyor. Üçte duruyor. “Üç ne demek?” diyor sana.',
    [
      [
        '“Üç, kaç demek”',
        ['cesaret', 8],
        { g: 2, y: 1, A: 2 },
        'O gece iskele bir kişi eksildi. Ustabaşı saydı, saydı, kendini de saydı.',
        { s: 2, g: 1 },
        'Bekçi de saymayı biliyormuş. Oğlan yine de gitti, sen koştun.',
      ],
      [
        '“Bilmiyorum, sen ne duyuyorsan o”',
        { h: 2, A: 2 },
        'Uzun uzun baktı. “Annem yaşlanmış,” dedi. Bunu nereden çıkardığını sormadın.',
      ],
      [
        'Yarasını sar, yükünü akşama kadar sen taşı',
        { o: 2, T: 2, r: -1 },
        'Akşam bezi başına bağladı. Üç dal alnının ortasına geldi.',
      ],
    ],
    { odul: 'Adak, yol puanı' },
  );
  g(
    'ayi',
    'Zinciri boş',
    4,
    { deri: '#b5794f', sakal: '#2b1526', bas: '#d0442b' },
    'Kervan yolunda bir çingene obası. Yaşlı adam boş bir zincir tutuyor. “Yavruydu,” diyor. “Beyin avcıları aldı, Deveci Dağı’na götürdüler. Dövüştürecekler. Ben oynatırdım, evet, ama dövmezdim.” Zinciri sana uzatıyor. Sonra geri çekiyor.',
    [
      '“Zincire gerek yok, bana sesini öğret”',
      'Homurdandı. Sen homurdandın. Oba üç kere güldü, dördüncüde sustu: olmuştu.',
    ],
    [['Yavruyu Deveci Dağı’nda bul', { yer: 20 }]],
    'Dağın eteğinde bir çukur, çukurda yavru ayı. Avcılar ateş başında zar atıyor. Yavru seni görmeden önce duyuyor.',
    [
      [
        'Öğrendiğin gibi homurdan',
        ['cezbe', 8],
        { p: 'ayı', h: 2, k: 1 },
        'Yavru çukurun kenarına tırmandı. Avcılar iki ayı gördüklerine yemin ettiler. Obaya döndüğünde yaşlı adam “kalsın sende,” dedi. “Beni unuttu, seni unutmamış.”',
        { s: 1, h: 1 },
        'Avcılar sana güldü, taş attı. Yavru gürültüde kaçtı, dağa. Belki de iyisi buydu.',
      ],
      [
        'Zarlarına otur, yavruyu ortaya koydur',
        ['dil', 8],
        { e: 'Ayı postu', o: 1 },
        'Üst üste üç kere kazandın. Yavruyu dağa saldın, yanında kazandığın postu da sırtına aldın: anasınınmış.',
        { A: -2, h: 1 },
        'Kaybettin. Sonra yavruyu bakışından utanıp saldılar. Paranı vermediler.',
      ],
      [
        'Avcılara kim için avlandıklarını sor',
        { g: 1, o: 1, e: 'Ayı postu' },
        'Biri zarı yere bıraktı. “Bey için,” dedi. “Dişini bile bize vermez.” O gece ip kesilmiş, kimse kesmemiş.',
      ],
    ],
    {
      odul: 'Ayı ya da Ayı postu',
      n: 'Oba ve kişiler kurmacadır. Ayı oynatıcılığı Anadolu’da çoğunlukla Roman topluluklarla anılır.',
    },
  );
  g(
    'ilac',
    'Ateşli çocuk',
    5,
    kadin,
    'Almus’ta bir kapı açık, içeriden inilti geliyor. Kadın dört gündür uyumamış. “Canik yaylasında bir ot var,” diyor. “Mor. Kokusu ekşi. Hekim altın istedi, ben sana tarif ediyorum.”',
    ['Tarifi ezberle, çık', '“Güneş vurmadan kopar,” diye bağırdı arkandan. “Vurunca küser.”'],
    [
      ['Canik yaylasından mor otu topla', { yer: 13 }],
      ['Otu Sonisa’daki ebeye yetiştir', { yer: 14 }],
    ],
    'Sonisa’daki ebe otu kokluyor, dilinin ucuna değdiriyor. “Doğru ot,” diyor. “Çocuk da burada, dün getirdiler.” Çocuk seni görünce soruyor: “Kaşın niye yok?”',
    [
      [
        '“Sana verdim, bak”',
        { h: 2, G: 2, r: 2 },
        'Alnını yokladı, kaşlarını buldu, güldü. Ateşi o gülüşle mi düştü otla mı, ebe de bilmiyor.',
      ],
      [
        'Otu kaynat, başında bekle',
        { t: 2, e: 'Çoban kepeneği' },
        'Sabaha karşı terledi. Dedesi gelip üstüne kendi kepeneğini örttü: “Üşümüşsün.”',
      ],
      [
        'Ebeye tarifi yazdır, herkes öğrensin',
        { o: 3, G: 1 },
        'Yazan bulunmadı, herkes ezberledi. Hekim o yaz iki kere fiyat kırdı.',
      ],
    ],
    { odul: 'Çoban kepeneği' },
  );
  g(
    'davul',
    'Teber obası',
    10,
    teber,
    'Kelkit vadisinde çadırlar. Davul, zurna, bir de senin bilmediğin bir dil. “Bize Abdal derler,” diyor çeribaşı, “biz kendimize Teber deriz. Senin elindeki baltanın adı bizim adımız. Akraba mıyız?” Artova’da düğün var, davulcuları hasta.',
    [
      'Davulu sırtla',
      'İki söz öğretti kendi dilinden. Biri “gel” demekti, öbürünün ne demek olduğunu söylemedi, güldü.',
    ],
    [['Davulu Artova’daki düğüne yetiştir', { yer: 21 }]],
    'Düğün evi sessiz. Bey yasak koymuş: isyan zamanı davul çalınmaz. Gelin tarafı suratsız, damat tarafı aç. Davul sırtında.',
    [
      [
        'Vur!',
        ['cezbe', 8],
        { k: 2, h: 2, is: 2, e: 'Boynuzlu külah' },
        'İlk vuruşta kapılar açıldı. Sabaha kadar durmadı. Teberler ertesi gün yetişti: “Bizden çalmışsın,” dediler, külahı başına koydular.',
        { s: 2, k: 2, h: 1 },
        'İlk vuruşta kapılar kapandı. İkincide biri açıldı. Bir tek o evde düğün oldu.',
      ],
      [
        'Davulu ters çevir, sofra yap',
        { o: 2, r: 2, G: 1 },
        'Yasak davulu çalmayaymış, üstünde yemeye değil. Herkes dizini vurarak oynadı.',
      ],
      [
        'Beyin adamına Teberce selam ver',
        ['dil', 8],
        { A: 3, k: 1 },
        'Adam anlamadı, cahil görünmemek için başını salladı. İzin sayıldı.',
        { s: 1, k: 1 },
        'Adam anlamadı, ama kızdı. Demek ki doğru söylemişsin.',
      ],
    ],
    {
      odul: 'Boynuzlu külah',
      yuz2: teber,
      n: 'Kırşehir çevresindeki Abdal toplulukları kendilerine Teber der, kendi aralarında “Teberce” denen gizli bir dil konuşur. Dirlik ve davul ustalığı kuşaktan kuşağa geçer. Bu oba ve düğün kurmacadır.',
    },
  );
  g(
    'dus',
    'Bana bir düş getir',
    11,
    { deri: '#a9714a', sakal: '#4a3a34', bas: '#6b4a34' },
    'Niksar hamamının külhancısı otuz yıldır düş görmüyor. “Ateşi bekleyen uyumaz,” diyor. “Bana bir tane getir. Başkasının olsun, razıyım. İyi kötü fark etmez, içinde su olsun yeter.”',
    [
      '“Görürsem getiririm”',
      'Kürekle ateşin bir yanını sana ayırdı. “Burada uyuyan çok gördüm,” dedi, “hepsi bir şey görmüş gibi kalktı.”',
    ],
    [
      ['Heyhat Sahrası’nda bir düş gör', { say: 'dus', hedef: 1 }],
      ['Düşü birine anlat: Gazi türbesi ya da Niksar', { yer: [11, 12] }],
    ],
    'Düşünü anlatıyorsun. Çöl, kapılar, aksakallı. Külhancı dinlerken gözleri kapanıyor. Ateş kendi kendine yanıyor.',
    [
      [
        'Sessizce kürek at, uyandırma',
        { h: 2, e: 'Müttekâ' },
        'Sabah uyandı: “Su gördüm,” dedi. “Çok su.” Duvardaki müttekâyı sana verdi. “Bununla ayakta da görülür.”',
      ],
      [
        'Düşün sonunu değiştir, güzel bitsin',
        ['dil', 8],
        { t: 2, e: 'Müttekâ' },
        'Şehrin on iki kapısını da açtın. Külhancı uykusunda bir kapıdan girdi.',
        { h: 1, e: 'Müttekâ' },
        '“Yalan burası,” dedi gözü kapalı. “Ama güzel yalan.” Müttekâyı yine de verdi.',
      ],
    ],
    { odul: 'Müttekâ', b2: 'Emanet düş' },
  );
  g(
    'saz',
    'Rehin saz',
    14,
    asik,
    'Sonisa’da bir âşık, elleri boşlukta tel arıyor. “Sazımı Zile pazarında rehine verdim,” diyor. “İki adaklık borç. Şimdi parmaklarım uyanık, sesim uyuyor.”',
    ['“Getiririm”', 'Boş kucağıyla bir hava çaldı arkandan. Duymadın ama ayağın uydu.'],
    [
      ['Zile pazarında sazı 2 Adak ile kurtar', { yer: 19, iste: { A: 2 } }],
      ['Sazı Artova’da konaklayan âşığa ver', { yer: 21 }],
    ],
    'Âşık sazı kucağına alıyor, önce kokluyor. “Tefeci çalmış,” diyor, “akordu paraya göre.” Teli çözüyor, yeniden bağlıyor. “Ne istersin?”',
    [
      [
        '“Beni içinde söyleme, yolu söyle”',
        { t: 1, o: 1, e: 'Elifî taç' },
        'O geceden sonra Kazova’da bir türkü dolaştı. Kimse kimin olduğunu bilmedi. Başındaki tacı sana bıraktı: “Bu da adsız.”',
      ],
      ['“Beylere bir taşlama”', { g: 2, is: 2, k: 1 }, 'Üç kıta yetti. Dördüncüyü halk ekledi, en ağırı oydu.'],
      [
        'Yanına otur, dem tut',
        ['cezbe', 7],
        { h: 3, e: 'Elifî taç' },
        'Sesin sesine karıştı. Sabah tacını başında buldun, kendisi gitmişti.',
        { h: 1, k: 1 },
        'Köpekler eşlik etti. Âşık onları daha çok beğendi.',
      ],
    ],
    { odul: 'Elifî taç' },
  );
  g(
    'defter',
    'Eksik sayfa',
    15,
    { deri: '#c98a5e', sakal: '#8a8178', bas: '#8f5530' },
    'Kazovalı köylü avucunu gösteriyor: buğday değil, toz. “Turhal’daki kâtip bizi iki kere yazmış,” diyor. “Bir köy, iki vergi. Ölülerimizi de yazmış. Dedem yirmi yıldır vergi veriyor, mezardan.”',
    [
      '“Defterin yerini söyle”',
      '“Zile’ye götürüyorlar,” dedi. “Mührü orada basacaklar. Mühür kuruyunca hepimiz ölürüz.”',
    ],
    [['Deftere Zile’de yetiş', { yer: 18 }]],
    'Zile hanında kâtip uyuyor, defter yastığının altında. Kapıda bir muhafız esniyor. Sayfa numarası aklında.',
    [
      [
        'Yaprağı yırt, ağzına at',
        ['cesaret', 8],
        { g: 1, o: 3, s: 1, G: 1 },
        'Mürekkep acıydı. Köy o yıl bir kere vergi verdi, ölüler hiç.',
        { s: 3, o: 1 },
        'Kâtip uyandı, sen çiğniyordun. Yaprak gitti ama yüzün kaldı.',
      ],
      [
        'Ölülerin yanına “öldü” yaz',
        ['dil', 8],
        { t: 1, o: 2, e: 'Sahte berat' },
        'Kâtibin yazısını taklit ettin. O kadar benzedi ki yanına boş bir berat da yazdın, kendine.',
        { s: 2, k: 1 },
        'Birini yanlış yazdın. Zile’de sapasağlam bir bezirgân o sabah resmen öldü.',
      ],
      [
        'Kâtibi uyandır, dedeyi anlat',
        { h: 1, o: 1, e: 'Sahte berat' },
        'Dinledi, dinledi. “Benim de dedem yazılı,” dedi. Sana mühürlü boş bir kâğıt uzattı, tekrar uyudu ya da öyle yaptı.',
      ],
    ],
    {
      odul: 'Sahte berat',
      n: 'Tahrir defterlerine itiraz ve yeniden sayım belgelerde görülür. Bu olay ve kişiler kurmacadır.',
    },
  );
  g(
    'usta',
    'Ahinin ocağı',
    16,
    usta,
    'Turhal’da bir demirci, dükkânının ortasında yanmayan ocağa bakıyor. “Bey demiri kapattı,” diyor. “Ahi dediğin, kapısı, sofrası, alnı açık olandır. Kapım açık, alnım açık, sofram boş. Dört parça demir bulsam yine çekiç sesi çıkar.”',
    ['“Bulurum”', 'Çırağı seni kapıya kadar geçirdi. “Usta geceleri örse vuruyor,” dedi, “üstünde bir şey yokken.”'],
    [['Demirciye 4 Demir getir: Turhal ya da Zile', { yer: [16, 18], iste: { D: 4 } }]],
    'Demirler ateşe giriyor. İlk çekiç inince sokakta kapılar açılıyor, fırıncı, dokumacı, semerci. Usta terini siliyor: “Ne dövelim sana?”',
    [
      [
        '“Bana değil, köye saban”',
        { o: 3, G: 2, e: 'Usta çekici' },
        'Üç saban döküldü. Çekici sana verdi: “Artık senin de elin alıştı.”',
      ],
      [
        '“Kılıç”',
        { g: 3, is: 1, e: 'Usta çekici' },
        'Uzun baktı. Sonra kapıyı kapattı ve dövdü. Çekici bırakıp gitti, bir daha o eli kullanmayacakmış.',
      ],
      ['“Hiç. Ses yeter”', { h: 2, e: 'Usta çekici' }, 'Güldü. Akşama kadar boş örse vurdu, bütün çarşı dinledi.'],
    ],
    {
      odul: 'Usta çekici',
      n: 'Ahilik 13. yüzyıldan beri Anadolu esnafının ahlak ve dayanışma örgütüydü, 16. yüzyılda loncalara dönüşmüştü. “Kapısı, sofrası, alnı açık” sözü ahilere atfedilir. Usta kurmacadır.',
    },
  );
  g(
    'oglan',
    'Kapıda bir çocuk',
    9,
    kadin,
    'İskefsir’de samanlığın içinden bir çift göz. Kadın fısıldıyor: “Yarın toplayıcılar gelecek, boyu uzunları alıyorlar. Bu benim değil, komşunun. Komşu gitti, geri gelmedi. Canik’te dayısı var.”',
    ['Çocuğu postunun altına al', '“Adın ne?” dedin. “Unuttum desem olur mu?” dedi. Olurdu.', { s: 1 }],
    [['Çocuğu Canik yaylasına götür', { yer: 13 }]],
    'Yaylada dayısı onu tanımıyor önce. Çocuk ıslık çalıyor, üç notalı bir ıslık. Adam elindeki kovayı düşürüyor.',
    [
      [
        'Onlarla bir gece kal',
        { h: 1, r: 3, y: 1 },
        'Üç ayrı kap getirdiler, üçünde de aynı süt. Çocuk sabah adını hatırladı, sana söyledi.',
      ],
      [
        'Dağdakilere de haber sal',
        { g: 2, is: 2 },
        'Ertesi gece yaylada dokuz ateş yandı. Toplayıcılar aşağıdan saydı, geri döndü.',
      ],
      ['Islığı öğren', { h: 2, n: 1 }, 'Üç nota. Ne zaman çalsan bir yerlerde biri başını kaldırıyor.'],
    ],
    {
      odul: 'Yoldaş ya da Nefes',
      n: 'Devşirme kural olarak Hristiyan köylerden yapılırdı; çocuğun kimliği oyunda bilerek açık bırakıldı. Kişiler kurmacadır.',
    },
  );
  g(
    'degirmen',
    'Değirmenin taşı',
    2,
    { deri: '#dba67a', sakal: '#f1ece2', bas: '#fdf6e8' },
    'Yeşilırmak kıyısında değirmen dönüyor, un çıkmıyor. “Taşı çatladı,” diyor değirmenci. “Bey yenisini getirir, ama değirmeni alır. Dört taş bulsak yontarız.” Suyun sesi boşa gidiyor.',
    ['“Taş benden”', 'Eline çatlak taştan bir parça verdi: “Buna benzesin,” dedi. Her taş biraz benziyordu.'],
    [['Değirmene ya da Gümenek ustasına 4 Taş götür', { yer: [2, 3], iste: { T: 4 } }]],
    'Taşlar yontuldu, yerine oturdu. Su verildi. Önce gıcırtı, sonra bir homurtu, sonra un. Köy kapıda sıraya girmiş.',
    [
      [
        'İlk unu sırayla herkese',
        { o: 3, G: 2 },
        'Sıranın sonunda beyin kâhyası da vardı. O da bir avuç aldı, utanarak.',
      ],
      ['Taşın altına avucunu tut', { h: 3 }, 'Un ılıktı. Buğdayın son sıcağı. Bir an sen de öğütüldün.'],
      [
        'Değirmenciye bir çanak iste',
        { e: 'İşlemeli keşkül', r: 2 },
        'Babasından kalma bir keşkül çıkardı, kenarı yazılı. “Un ölçerdik bununla,” dedi. “Sen insan ölçersin.”',
      ],
    ],
    { odul: 'İşlemeli keşkül' },
  );
  g(
    'sofra',
    'Üç köyün sofrası',
    21,
    { deri: '#c98a5e', yazma: '#e0a92e' },
    'Artovalı kocakarı bir bez seriyor, uçları yamalı. “Eskiden bu üç köyü alırdı,” diyor. “Bey girince küçüldü. Üç yer yine ortak olsa, bez kendiliğinden uzar.”',
    ['“Uzatırız”', 'Bezin bir ucunu kesip sana verdi. “Bunu geri getir,” dedi, “yanında da köyleri.”'],
    [
      ['Üç yeri ortaklaştır', { say: 'ortak', hedef: 3 }],
      ['Bezi Artova’ya ya da zaviyeye getir', { yer: [21, 0] }],
    ],
    'Bez yere seriliyor. Üç köyden gelenler oturuyor, yer kalmıyor, yer açılıyor. Kocakarı sana bakıyor: “Gördün mü, uzadı.”',
    [
      ['En sona sen otur', { h: 2, o: 3 }, 'Sana yalnız kaşık kaldı. Herkes bir kaşık verdi, en çok sen yedin.'],
      [
        'Boynundakini çıkarıp ortaya koy',
        { e: 'Teslim taşı', t: 2 },
        'Kocakarı da kendi boynundakini çıkardı: on iki dilimli bir taş. “Teslim olduğun şey bu sofra olsun,” dedi.',
      ],
      ['Bezi ikiye böl, iki sofra olsun', { o: 2, y: 2 }, 'Yarısı dağa gitti. Orada da uzamış, öyle diyorlar.'],
    ],
    { odul: 'Teslim taşı' },
  );
}
