// SARAY: Kanuni’nin mektubu. Adın saraya varınca, 1521 ya da sonrasında, ömürde bir kez gelir.
// Üç cevap: geri yolla, şart koş, saraya git. Saraya giden üç kart görür, sonunda ya imzalar ya pencereden kaçar.
// S.mek = {n: cevap (şart tutunca 'yarim'), b: diyar}, S.sry = {b: kaçıncı oda, son: 'imza' | 'kac'}. İkisi de eski kayıtta yoktur, yok sayılır
{
  const M = window.MENAKIB.cumleler;
  const NOT =
      'Mektup kurmacadır. Süleyman 1520’de tahta geçince babasının sürgün ettiklerinden yüzlercesinin dönmesine izin verdi, zulmü görülen bazı memurları cezalandırdı. 1527’de İbrahim Paşa, eski haklarını geri verme sözüyle Türkmen beylerini Kalender’in yanından ayırdı.',
    kart = (id, b, x, c, kd, ek = {}) => ({ id, b, x, c, kd, n: NOT, ozl: 1, sr: 1, ...ek }),
    oda = (id, b, x, c, kd, yr) => kart(id, b, x, c, kd, { sry: 1, yr });
  const YAVUZ = 'Handa duydun: eski padişah ölmüş, yerine oğlu oturmuş. Hancı yeni akçeyi ısırdı, tadı aynıydı.';
  // Mektubun dervişe göre değişen satırı
  const SOZ = {
    gazi: 'Çaldıran’da babamın safındaydın. Alacağın kalmış, gel al.',
    meczup: 'Deli olduğunu söylediler. Sarayda bir kişi daha fark edilmez.',
    hurufi: 'Adımın harflerine bakmışsın. Ne gördüğünü yalnız bana söyle.',
    sair: 'Şiirini okudum. Ben de yazarım, Muhibbî derler. Gel, birbirimizi övelim.',
    nefirci: 'Borunu getir. Sarayda ben işaret edince üflersin.',
    baci: 'Molla kadın olmaz dediler. Haremde hoca ol, kazan da senin.',
    ayici: 'Ayıya da yer var. Zinciri biz veririz.',
  };
  KARTLAR.saray = [
    kart(
      'sr_mektup',
      'Tuğralı mektup',
      'Ulak atından iner inmez uzatıyor. Mühür yeni, mumu hâlâ ılık. “Işık taifesinden filan,” diye başlıyor, sonra adını doğru yazmışlar. “Babam kılıçla sorardı, ben kalemle soruyorum. Bu işlerden vazgeç, tövbe et, bana biat et. Sarayımda molla ol. Ben seni affedeyim, sen de kârlı çık. {mektup}” Altında Süleyman’ın tuğrası. Ulak bekliyor: “Cevabı ezberleyeceğim, kâğıt vermediler.”',
      [
        [
          'Mektubu geri yolla: “Ben zaten affettim”',
          { h: 2, y: 1, s: 1, sr: 'ret' },
          'Ulak iki kere tekrarladı, üçüncüsünde güldü. Handa herkes ezberledi.',
        ],
        [
          'Şart koş: “Önce köylerin defterini kapat”',
          ['dil', 6],
          { ort: 1, sr: 'yarim' },
          'Ulak yolda yine yetişti. Padişah tek bir köyü defterden silmiş, altına yazmış: “Gerisi için önce gel, biat et.” Kâğıdı geri verdin: “Ben bütün köyler dedim.” Yol devam ediyor.',
          { s: 3, sr: 'sart' },
          'Ulak şartını yolda bir de hancıya söylemiş, hancı kadıya. Cevap saraydan değil, kadıdan geldi.',
        ],
        ['Saraya git', { sr: 'yol' }, 'Yoldaşların bir şey demedi. Handaki köpek demiş gibi baktı.'],
      ],
      'ulak',
    ),
    oda(
      'sr_biat',
      'Biat kapısı',
      'Bir kâtip tövbe kâğıdını uzatıyor, öbürü eteği. Tövbe edeceğin şeyler önceden yazılmış, sonunda bir satır boş: “Varsa başka.” İpek etek tek bir yerinden parlıyor, herkes orayı öpmüş. İçeriden pilav kokusu geliyor.',
      [
        [
          'Eteği öp, kâğıdı imzala',
          { sr: 'biat', h: -1 },
          'Affedildin. Mühür vuruldu, adın bir defterden silinip ötekine yazıldı. Pilav iyiydi.',
        ],
        [
          'Boş satıra “eteğin tadı” yaz',
          { sr: 'biat', k: 1 },
          'Kâtip okudu, kurumasını bekledi, mühürledi. Anlamak başka kalemin işiydi. Affedildin.',
        ],
      ],
      'katip',
      'saray',
    ),
    oda(
      'sr_kavuk',
      'Kavuk',
      'Oda sıcak. Yatak öyle yumuşak ki içinde kendini bulamıyorsun. Askıda bir kavuk duruyor, tam senin ölçünde. Ölçünü kimse almamıştı. Aynaya bakıyorsun: kaşının yerinde ince bir gölge var. Geri geliyor.',
      [
        [
          'Kavuğu giy, uyu',
          { r: 1, h: -1 },
          'Kavuk tam oturdu. O gece düşün gelmiş, kapıda adını sormuşlar, içeri almamışlar.',
        ],
        [
          'Kavuğu yatağa yatır, sen yerde uyu',
          { h: 1, k: 1 },
          'Sabah çorbayı getiren yatağa selam verdi, kaşığı kavuğa uzattı. Farkı kimse anlamadı.',
        ],
      ],
      '-',
      'saray_oda',
    ),
    oda(
      'sr_defter',
      'İlk iş',
      '“Kolay iş,” diyor kâtip, önüne bir defter koyuyor. “Altına imza, o kadar.” Açıyorsun: ışık taifesi, köy köy. {adlar} Hokka dolu, kalem ıslak. Pencere aralık kalmış, dışarıda bahçe, bahçenin ardında yol.',
      [
        [
          'İmzala',
          { sr: 'imza' },
          'İmzan güzel oldu. Kâtip üfleyip kuruttu, altından yeni bir defter çıkardı. Hokka hiç boşalmıyordu.',
        ],
        [
          'Defteri kap, pencereden çık',
          { sr: 'kac', s: 3, k: 3, feda: 1 },
          'Bahçıvan gördü, güllerin arasını eliyle açtı. Defteri ilk dereye bıraktın, balıklar bir süre herkesin adını bildi. Kavuk hâlâ başındaydı.',
        ],
      ],
      'katip',
      'saray_oda',
    ),
  ];
  const [MEK, , , DEF] = KARTLAR.saray;
  MEK.c[2].ne = 'Affedilir, doyarsın. Dönüşü kolay değil';
  KARTLAR.saray[1].c.forEach((c, i) => (c.ne = `Şüphe en aza iner, Rızık 8 olur, ${i ? 'Kınanma +1' : 'Hâl −1'}`));
  DEF.c[0].ne = 'Bu, yolun sonudur';

  // ——— SON ———
  SONLAR.molla = [
    'Saray mollası',
    'Kaşların uzadı, kavuğun yakıştı. Her sabah sıcak ekmek geldi, her akşam bir defter. İmzan güzeldi, herkes söylerdi. Bir kış, kapıda kaşsız bir derviş yakaladılar, adını sordular. “Bende yok,” dedi, “içerideki mollada kaldı.” O gece ilk defa ekmek boğazından geçmedi.',
  ];
  DEFTER.molla = '“Mülhid iken molla olmuştur, maaşı bağlana.” Neyin bağlandığı sonradan anlaşıldı.';
  ONCEKI_SON.molla = 'Saraya girdi derler. İmzasını her defterde gördük, kendisini göremedik.';
  Object.assign(M, {
    'sr_mektup:0': 'Padişah onu affetmek istemiş, o padişahı çoktan affetmiş. Ulak bu cevabı ezberden okurmuş.',
    'sr_mektup:1':
      'Padişaha şart koşmuş: “Önce defteri kapat.” Padişah bir köyü silmiş, “gerisi için gel” demiş. “Ben bütün köyler dedim” deyip yürümüş.',
    'sr_mektup:1x': 'Padişaha şart koşmuş: “Önce defteri kapat.” Defter kapanmamış, ama şartı bütün hanlar öğrenmiş.',
    'sr_mektup:2': 'Bir gün padişahın mektubuna uyup saraya gitmiş. Burayı anlatan râvi sesini alçaltır.',
    'sr_biat:1': 'Tövbe kâğıdının boş satırına “eteğin tadı” yazmış. Kâğıt mühürlü, hâlâ saklarlarmış.',
    'sr_kavuk:1': 'Sarayda yatağına kavuğunu yatırmış, kendi yerde uyumuş. Sabah herkes kavuğa selam vermiş.',
    'sr_defter:0': 'Önüne bir defter koymuşlar, imzalamış.',
    'sr_defter:1':
      'Saraydan bir defterle pencereden çıkmış. Defteri dereye atmış, o derenin balığını tutan adını sayarmış.',
  });
  // ——— İSTANBUL ——— mektuba verilen cevap, padişaha sorulan sorulardan biri olur: [soru düğmesi, konuşma]
  const SORU = {
    ret: [
      'Mektubunun cevabını getirdim',
      [
        ['s', 'Bana buradan bir mektup gelmişti. Cevabını yürüyerek getirdim.'],
        ['p', 'Ulak söyledi. “Ben zaten affettim” demişsin. Kimi?'],
        ['s', 'Soranı.'],
        ['d', 'Padişahın elinde boş bir af kâğıdı vardı. İlk defa üstüne kimin adını yazacağını bilemedi.'],
      ],
    ],
    sart: [
      'Şartıma ne diyorsun?',
      [
        ['s', 'Bir şartım vardı. Bütün Anadolu cevabını bekliyor.'],
        ['p', 'Defteri kapatmak kolay mı sanırsın?'],
        ['s', 'Kolay. Şöyle.'],
        ['d', 'Derviş eğildi, defteri kapattı. Çıkan ses küçüktü. Kâtip parmağını içinde unutmuştu, bağırmadı.'],
      ],
    ],
    yarim: [
      'Şartımın gerisi ne oldu?',
      [
        ['s', 'Önce defteri kapat demiştim. Sen bir köyü sildin.'],
        ['p', 'Gerisi için gel dedim. Geldin.'],
        ['s', 'Geldim. Biat için değil, gerisi için.'],
        ['d', 'Derviş eğildi, defteri kapattı. Çıkan ses küçüktü. Kâtip parmağını içinde unutmuştu, bağırmadı.'],
      ],
    ],
    kac: [
      'Kavuğunuzu geri getirdim',
      [
        ['s', 'Kavuğunuzu geri getirdim. İçinde uyuyan bir adam vardı, onu yolda bıraktım.'],
        ['p', 'Yatağın hâlâ serili.'],
        ['s', 'Serili kalsın. Belki bir gün sen yorulursun.'],
        ['d', 'Kavuğu tahtın ayağına koydu. Padişah o gece ona iki kere baktı, derler.'],
      ],
    ],
    molla: [
      'Buradaki molla nasıl?',
      [
        ['s', 'Burada imzası güzel bir molla vardı. Nasıl?'],
        ['p', 'Geçen kış öldü. Defterler hâlâ onun imzasıyla yürür.'],
        ['s', 'Durdur. O bendim, bir önceki donumda.'],
        ['d', 'Kâtip hokkanın kapağını kapattı. Divanda ilk defa bir defter yarım kaldı.'],
      ],
    ],
  };

  // ——— KURALLAR ——— S her çağrıda oyundan gelir
  window.SARAY = {
    YAVUZ,
    // Yıl 1521’e dönünce Yavuz’un ölüm haberi, bir kez
    haber: S => (S.yil === 1521 ? ' ' + YAVUZ : ''),
    vakti: (S, un) => un >= 3 && S.yil >= 1521 && !S.mek && !S.gk.sr_mektup && !S.zn && !S.sry,
    soz: tip => SOZ[tip] || '',
    adlar: S => {
      const L = S.dost.map(d => DOST_[d.id].kisa);
      return L.length
        ? `Üçüncü yaprakta ${L.length > 1 ? L.slice(0, -1).join(', ') + ' ile ' + L.at(-1) : L[0]} var, ${L.length > 1 ? 'adları' : 'adı'} doğru yazılmış.`
        : 'Üçüncü yaprakta sana sofra açan evler var, adları doğru yazılmış.';
    },
    soru: m => SORU[m?.n] || null,
    etiket: S => (S.sry ? `Saray, ${(S.sry.b || 0) + 1}/3` : 'Saraydan'),
    // Sonuç okundu, “Devam et”e basıldı: sıradaki oda, son ya da yola dönüş. 1 dönerse iş burada biter
    ilerle(S) {
      const z = S.sry;
      if (!z) return 0;
      if (z.son === 'imza') {
        S.sry = null;
        S.f = 'son';
        S.son = 'molla';
        S.gun.unshift('Son: ' + SONLAR.molla[0]);
        return 1;
      }
      if (z.son === 'kac') {
        S.sry = null;
        S.not = 'Saray arkanda kaldı. Durak aynı durak, yalnız herkes sana biraz geç selam veriyor.';
        return 0;
      }
      if (S.kart !== 'sr_mektup') z.b++;
      S.kart = ['sr_biat', 'sr_kavuk', 'sr_defter'][Math.min(2, z.b)];
      S.gk[S.kart] = 1;
      S.f = 'kart';
      S.not = z.b ? '' : 'On altı gün at üstünde gittin. Atı da yolu da onlar seçti.';
      return 1;
    },
  };
}
