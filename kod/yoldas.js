// Yoldaşlar, mülk kavgası, teftiş, isyan ve kabz kartları.
// Ek etki anahtarları: bac, m (kareyi ortak yapar), tf Teftiş, is İsyan, n Nefes, dost [kim,ne], feda, yak, ac, bast
const DOST_ = {
  durmus: {
    ad: 'Dirliksiz Durmuş',
    kisa: 'Durmuş',
    ne: 'Dirliği elinden alınmış eski sipahi. Kavgadan yana.',
    iyi: 'Cesaret +1',
    sev: { g: 2, k: 0.3, s: 0.2, t: -0.8 },
    huy: 'cesaret',
    uslu: -3,
    yuz: window.TEMA
      ? { deri: '#d9a47c', sac: '#8a8178', biyik: 1, baslik: 'durmus' }
      : { deri: '#c98a5e', sac: '#2b1526', biyik: 1, bas: '#c22f25' },
    soz: {
      g: [
        '“Bu iş lafla olmaz. Ben o lafı yirmi yıl dinledim.”',
        '“Kılıcımı aldılar, elimi alamadılar.”',
        '“Vuralım. Sonra yine konuşuruz.”',
      ],
      huy: ['“Dik dur, arkandayım.”', '“Bunlar ancak bağırandan anlar.”'],
      k: ['“Utanacak biri varsa o biz değiliz.”'],
      uslu: ['“Baş eğme. Bir eğdin mi bir daha doğrulmuyor.”', '“Ben bir kere baş eğdim. Dirliğim o gün gitti.”'],
    },
    atis: ['“{o} iyi insandır ama harp görmemiş.”', '“{o} dinlenirse kışı zindanda geçiririz.”'],
  },
  gulbahar: {
    ad: 'Gülbahar Bacı',
    kisa: 'Gülbahar',
    ne: 'Yakılan bir köyden sağ çıkmış. Sofrayı kuran, bölüştüren.',
    iyi: 'Ortak karelerde 1 Rızık fazla',
    sev: { o: 2, y: 1.5, g: -0.8, r: 0.2 },
    huy: '',
    uslu: -1,
    yuz: { deri: '#dda277', sac: '#7a4526', yazma: '#fdf1f3' },
    soz: {
      o: [
        '“Önce sofra. Sofrası olan bir daha dağılmaz.”',
        '“Kimin diye sorma, kim aç diye sor.”',
        '“Bunu beraber yaparsak kimse geri alamaz.”',
      ],
      y: ['“Bir kişi daha, bir kaşık daha. Olur.”', '“Yalnız bırakma şunları.”'],
      r: ['“Aç ayı oynamaz, aç derviş de dönmez.”'],
    },
    atis: ['“{o} yine kendi bildiğini okuyor.”', '“{o} dediğini yapsaydık bizim köy iki kere yanardı.”'],
  },
  mirza: {
    ad: 'Harf Mirza',
    kisa: 'Mirza',
    ne: 'Medreseden kaçmış bir Hurufi. Her şeyi okur, en çok yüzleri.',
    iyi: 'Dil +1',
    sev: { h: 1.4, k: -0.4, r: -0.2 },
    huy: 'dil',
    uslu: -1,
    yuz: { deri: '#d59a6c', sac: '#2b1526', sakal: '#2b1526', tac: '#0e4b52' },
    soz: {
      h: [
        '“Burada bir mâna var, geçip gitme.”',
        '“Yüzüne bak, yazıyor.”',
        '“Bunu medresede öğretmezler. Öğretselerdi kaçmazdım.”',
      ],
      huy: ['“Söz aç. Kapı da sözle açılır.”', '“Bir cümle yeter, ama doğru cümle.”'],
      uslu: ['“Tövbe de bir kelimedir. Yalan söylersen harfler küser.”'],
    },
    atis: ['“{o} okumadan konuşuyor.”', '“{o} haklı olabilir. Ama yanlış harfle başladı.”'],
  },
  saban: {
    ad: 'Köse Şaban',
    kisa: 'Şaban',
    ne: 'Boğazına düşkün, canı tatlı. Sıkışınca ne yapacağı bilinmez.',
    iyi: 'Dilenince 1 Rızık fazla',
    sev: { r: 2, s: -1.6, k: -0.3 },
    huy: '',
    uslu: 2,
    yuz: { deri: '#e6b48c', kulah: '#8f5530' },
    soz: {
      r: [
        '“Karnım bu fikre evet diyor.”',
        '“Hak yolu uzun, azıksız gidilmez.”',
        '“Al şunu, sonra yine derviş oluruz.”',
      ],
      s: ['“Görünmeden geçelim, ne olur sanki?”', '“Kâtibin gözü üstümüzde. Benim de gözüm kapıda.”'],
      uslu: ['“Bir tövbe et, çıkalım. Hak içimizi biliyor.”'],
    },
    atis: ['“{o} konuşsun, ben koşmaya hazırlanıyorum.”', '“{o} dinlenirse akşama aç, sabaha asılı oluruz.”'],
  },
  ayici: {
    ad: 'Ayıcı Kalender',
    kisa: 'Ayıcı',
    ne: 'Köy köy gezip ayı oynatmış, bir gün zinciri çözmüş. Az konuşur, çok güler.',
    iyi: 'Cezbe +1',
    sev: { k: 1.6, h: 0.5, p: 4, t: -0.9 },
    huy: 'cezbe',
    uslu: -2,
    yuz: { deri: '#b5653f', sac: '#5a2f18', sakal: '#5a2f18', post: 1 },
    soz: {
      k: ['“Gülsünler. Gülen adam taş atamaz.”', '“Ayıp dedikleri, kendi korkuları.”'],
      p: ['“Hayvan yalan söylemez. Onu al.”'],
      huy: ['“Bırak kendini. Ayı da düşünerek oynamaz.”', '“Homm.” Sanırım evet demek istiyor.'],
      h: ['“Kulağını yere koy, o söyler.”'],
      uslu: ['“Zincir gördüm ben. Bu da zincir.”'],
    },
    atis: ['“{o} çok kelime kullanıyor.”', '“{o} bir kere ulusa rahatlardı.”'],
  },
};
// Sofrada oturanın yeni gelene ilk sözü: KARSILA[oturan][gelen]
const KARSILA = {
  durmus: {
    gulbahar: 'Durmuş kaşlarını indirdi: “Bacı gelmiş. Demek artık sıcak yemek var.”',
    mirza: 'Durmuş: “Kitap taşıyorsun. Taş atmayı da bilir misin?”',
    saban: 'Durmuş: “Bu ilk gürültüde kaçar. Yine de otursun, ayakları hızlıymış.”',
    ayici: 'Durmuş yer açtı: “Bilek diye buna derim. Yanıma otur.”',
  },
  gulbahar: {
    durmus: 'Gülbahar kâseyi uzattı: “Önce ye. Kavga soğumaz, çorba soğur.”',
    mirza: 'Gülbahar: “Bu çocuk günlerdir harf yemiş. Ekmeğin büyüğünü verin.”',
    saban: 'Gülbahar: “Doyunca başka biri olacaksın Şaban. Göreceğiz.”',
    ayici: 'Gülbahar iki kaşık koydu: “Biri sana, biri de içindeki ayıya.”',
  },
  mirza: {
    durmus: 'Mirza yüzüne baktı: “Alnında elif var. Doğru durmuş, eğilmemiş.”',
    gulbahar: 'Mirza: “Yüzünde yanmış bir köyün harfleri var. Yine de gülüyor.”',
    saban: 'Mirza: “Yüzünde tek harf okunuyor. O da açım diyor.”',
    ayici: 'Mirza eğilip baktı: “Bu yüzü okuyamadım. Sakalın altında kalmış.”',
  },
  saban: {
    durmus: 'Şaban ekmeğini arkasına sakladı: “Kılıcı bırakmış ama eli hâlâ kılıç tutuyor!”',
    gulbahar: 'Şaban: “Kepçeyle gelmiş! Hak yolunun en doğru yolcusu budur.”',
    mirza: 'Şaban: “Kitap ha? Ekmek sarılır ona. Yani, okuduktan sonra.”',
    ayici: 'Şaban bir karış geri kaydı: “Ayıyı bırakmış, değil mi? Emin miyiz?”',
  },
  ayici: {
    durmus: 'Ayıcı güldü: “Homm. Bunun da zinciri var. Boynunda değil, dişinde.”',
    gulbahar: 'Ayıcı tencereye baktı, sonra bacıya. Uzun uzun güldü.',
    mirza: 'Ayıcı: “Çok harf. Gel otur, ateş az konuşur.”',
    saban: 'Ayıcı kahkahayı bastı: “Korkma. Ayı seni görse o kaçar.”',
  },
};
{
  const G = (id, b, x, al, alT, ek) => ({
    id: 'gel_' + id,
    dost: id,
    b,
    x,
    n: 'Yoldaşlar kurmaca kişilerdir. Kalenderi bölüklerine topraksızların, kaçakların ve eski askerlerin karıştığı ise kaynaklarda anlatılır.',
    c: [[al, { dost: [id, 'gel'] }, alT], ...ek],
  });
  KARTLAR.yoldas = [
    G(
      'durmus',
      'Kılıcı kırık adam',
      'Yol kenarında kınını yastık yapmış biri. “On dört yıl sefere gittim,” diyor. “Döndüm, dirliğim bir bezirgâna satılmış. Kime küfredeceğimi soruyorum, herkes yukarıyı gösteriyor.”',
      '“Bizimle yürü, yukarıya beraber bakarız”',
      'Kınını yerden aldı, içine kuru ekmek koydu. “Bir işe yarasın.”',
      [['Azığını ver, yoluna git', { r: -1, h: 1 }, 'Ekmeği ikiye böldü, yarısını geri verdi. “Askerlikten kalma.”']],
    ),
    G(
      'gulbahar',
      'Külden çıkan kaşık',
      'Bir kadın, isli bir kazanı sırtına vurmuş yürüyor. “Köy yandı, kazan yanmadı,” diyor. “Ben de içine girecek insan arıyorum. Yemek için diyorum, korkma.”',
      '“Bizde ağız çok, kazan yok”',
      'Kazanı ateşe oturttu, herkese sırayla baktı, en zayıfa ilk kepçeyi verdi. O akşam bölüğün bir düzeni oldu.',
      [['Kazanı bir konak taşı, sonra ayrıl', { h: 1, o: 1 }, 'Ağırdı. O kazanı üç aydır taşıyordu.']],
    ),
    G(
      'mirza',
      'Duvara yazan',
      'Han duvarında genç bir molla, kömürle bir yüz çiziyor: kaşlar harf, kirpikler harf. “Hocam sildirdi, ben kaçtım,” diyor. “Sen silinmiş gibisin. Yüzün boş sayfa.”',
      '“Öyleyse gel, yaz”',
      'Kömürü cebine attı. Yol boyunca taşlara, kapılara, bir de uyuyan bir eşeğe harf yazdı.',
      [['Bir harf öğren, yoluna git', { h: 1 }, '“Fâ,” dedi. “Gerisi sende var.”']],
    ),
    G(
      'saban',
      'Sofranın ucundaki',
      'Üç gündür her sofranın ucunda aynı adam beliriyor. Kösedir, güler yüzlüdür, tabağı hep boştur. “Ben de dervişim,” diyor. “Yani, olabilirim. Yemek ne zaman?”',
      '“Otur, tabağını doldur”',
      'Doldurdu. Bir daha doldurdu. Sonra hiç beklenmedik bir şey yaptı: bulaşığı yıkadı.',
      [['“Yemek bitti, yol açık”', { s: -1 }, 'Omuz silkti, bir sonraki dumana doğru yürüdü.']],
    ),
    G(
      'ayici',
      'Zinciri çözülmüş',
      'Yol ortasında kocaman bir adam, elinde ucu boş bir zincir. “Ayıyı saldım,” diyor. “Zinciri de atacaktım, elim alışmış.” Uzun uzun düşünüyor. “Siz nereye?”',
      '“Hiçbir yere. Gel”',
      '“İyi,” dedi. “Ben de orayı arıyordum.” Zinciri ırmağa attı, ses çıkana kadar bekledi.',
      [
        [
          'Zinciri ondan al, at',
          { h: 1, k: 1 },
          'Rahat bir nefes aldı. Ellerine baktı, ne yapacağını bilemedi, sonra alkışladı.',
        ],
      ],
    ),
  ];
  const D = (id, b, x, c) => ({ id: 'dilek_' + id, dost: id, b, x, n: 'Yoldaşların hikâyeleri kurmacadır.', c });
  KARTLAR.dilek = [
    D(
      'durmus',
      'Durmuş’un dileği',
      'Gece nöbetinde Durmuş yanına oturuyor. “Benim köy şu sırtın ardında,” diyor. “Şimdi başkasının. Bir kere kapısına varsam. Kavga için değil. Yani, belki.”',
      [
        [
          'Beraber gidin, kapıyı çalın',
          ['cesaret', 8],
          { g: 2, o: 1, e: 'Kırık kılıç', is: 1 },
          'Kapıyı açan bezirgânın kâhyası, eski sipahiyi tanıyınca eşikten çekildi. Durmuş kırık kılıcını duvardan indirdi. “Bu benim,” dedi, gerisini istemedi.',
          { s: 2, e: 'Kırık kılıç' },
          'Köpekleri saldılar. Yine de duvardaki kılıcı kaptı. Kaçarken gülüyordu.',
        ],
        [
          '“Köy orada değil, burada” de',
          { h: 2, y: 1, e: 'Kırık kılıç' },
          'Uzun sustu. Sabah kırık kılıcını sana uzattı. “Bende durursa ben oraya giderim. Sende dursun.”',
        ],
      ],
    ),
    D(
      'gulbahar',
      'Gülbahar’ın dileği',
      'Gülbahar bir bez çıkarıyor, içinde kurumuş bir parça hamur. “Anamın mayası,” diyor. “Köyden bir bu kaldı. Bir yerde tutsun istiyorum. Yalnız benim olmayan bir yerde.”',
      [
        [
          'İlk ortak sofrada yoğurun',
          { o: 2, r: 2, e: 'Köyün mayası' },
          'Sabaha kadar başında beklediniz. Kabardı. Gülbahar ağlamadı, un eledi.',
        ],
        [
          'Mayayı her konağa bir parça bırakın',
          { h: 2, y: 2, e: 'Köyün mayası' },
          'Yandığı söylenen köy, o kış yedi köyde birden ekmek oldu.',
        ],
      ],
    ),
    D(
      'mirza',
      'Mirza’nın dileği',
      'Mirza koynundan yarısı yanmış bir yaprak çıkarıyor. “Hocam yaktı, ben kurtardım. Yarım kaldı,” diyor. “Bunun kalanını biri biliyor olmalı. Belki de kimse bilmiyordur, o zaman biz yazarız.”',
      [
        [
          'Kalanını beraber yazın',
          ['dil', 8],
          { h: 3, e: 'Yarım yaprak' },
          'Şafakta bitti. Yanık kenarla yeni satır arasında fark kalmadı. “Demek yanmamış,” dedi.',
          { h: 1, e: 'Yarım yaprak' },
          'Üç satır çıktı. “Üç satır da bir kitaptır,” dedi, inanmadan.',
        ],
        [
          '“Yarım kalsın, eksik yer kapıdır”',
          { h: 2, o: 1, e: 'Yarım yaprak' },
          'Yaprağı katlayıp sana verdi. O geceden sonra daha az konuştu, daha iyi konuştu.',
        ],
      ],
    ),
    D(
      'saban',
      'Şaban’ın dileği',
      'Şaban seni kenara çekiyor. Yüzünde ilk defa gülme yok. “Bana bir kese verdiler,” diyor. “Subaşının adamı. Yolunuzu söyleyeyim diye. Daha söylemedim. Söylemek de istemiyorum. Ama kese ağır.”',
      [
        [
          'Keseyi sofraya dök, sırrını sakla',
          { r: 3, s: -1, e: 'Şaban’ın kesesi' },
          'Kimseye bir şey demedin. O gece et vardı. Şaban ilk kez başkalarına kepçe tuttu.',
        ],
        [
          '“Yanlış yolu söyle, kese sende kalsın”',
          ['dil', 7],
          { s: -3, r: 1, e: 'Şaban’ın kesesi' },
          'Subaşı üç gün Çamlıbel’de kar kazdı. Şaban her akşam bu hikâyeyi yeniden anlattı, her seferinde kar arttı.',
          { s: 2, e: 'Şaban’ın kesesi' },
          'Yanlış yolu söylerken gözü doğru yola kaymış. Yine de keseyi getirdi.',
        ],
      ],
    ),
    D(
      'ayici',
      'Ayıcı’nın dileği',
      'Ayıcı ormanın kıyısında durmuş, kokluyor. “Burada,” diyor. “Saldığım. Gelir mi, gelmez mi?” Avucunda bir zil var, ayının boynundan çıkardığı.',
      [
        [
          'Zili çalmadan bekleyin',
          ['cezbe', 8],
          { h: 3, p: 'ayı', e: 'Ayının zili' },
          'Gece yarısı geldi. Zincirsiz, kendi isteğiyle. Ayıcı onu değil, o Ayıcı’yı kokladı, sonra yanınıza yattı.',
          { h: 2, e: 'Ayının zili' },
          'Gelmedi. Sabah çamurda iz vardı, sizin etrafınızda üç kere dönmüştü.',
        ],
        [
          '“Gelmemesi daha güzel” de',
          { h: 2, o: 1, e: 'Ayının zili' },
          'Düşündü. “Evet,” dedi. “O zaman gerçekten salmışım.” Zili sana verdi.',
        ],
      ],
    ),
  ];
  const AY = {
    durmus: ['“Ben dirliksiz kaldım, yönsüz kalmam. Siz yürüyün, ben kendi yolumu keserim.”'],
    gulbahar: ['Kazanını sırtlamış. “Sofrayı kurdum, siz masaya vurdunuz. Başka ağızlar da var.”'],
    mirza: ['“Yüzünü yanlış okumuşum,” diyor. Duvardaki resmini siliyor.'],
    saban: [
      'Azık torbası hazır, ayakkabısı ayağında. “Ben kötü adam değilim,” diyor kimse sormadan. “Ama korkuyorum. Korkan adama güvenilmez.”',
    ],
    ayici: ['Hiçbir şey demiyor. Eli havada boş bir zinciri tutar gibi duruyor.'],
  };
  KARTLAR.ayrilik = Object.entries(DOST_).map(([id, d]) => ({
    id: 'git_' + id,
    dost: id,
    b: d.kisa + ' gidiyor',
    x: `Ateş söndü, ${d.kisa} hâlâ ayakta. ${AY[id][0]}`,
    n: 'Küsen yoldaş, Şüphen yüksekse ayrılırken seni ele verebilir. Şaban her zaman verebilir.',
    c: [
      ['Postunu ikiye böl, yarısını ser', { r: -1, dost: [id, 'kal'] }, 'Yarım posta iki kişi sığmaz. Sığdınız.'],
      [
        '“Kal. Haklıydın”',
        ['dil', 8],
        { dost: [id, 'kal'] },
        'Bunu duymayı beklemiyordu. Çöktü, ateşe bir odun attı.',
        { dost: [id, 'git'] },
        'Söz geç geldi. Sırtı çoktan dönüktü.',
      ],
      [
        'Helalleş, yol ver',
        { h: 1, dost: [id, 'helal'] },
        'Sarıldınız. Hakkını helal etti. Yol ikiye ayrıldı, ikisi de yoldu.',
      ],
    ],
  }));
  KARTLAR.mulk = [
    {
      id: 'm_cit',
      b: 'Yeni çit',
      x: 'Geçen ay buradan geçmek bedavaydı. Şimdi yolun ortasında bir çit, çitin ortasında bir bekçi: “Burası satıldı. Geçen öder.” Arkasında kendi tarlasına kira veren bir köylü çapa sallıyor.',
      n: 'Bac, yoldan, köprüden ya da pazardan geçenden alınan resimdi. Gelir kaynaklarının açık artırmayla bir mültezime verilmesine iltizam denir.',
      c: [
        ['Bacı öde, geç', { bac: 1 }, 'Bekçi saydı, bir daha saydı. Çit gıcırdadı, kapandı.'],
        [
          'Köylüyü çağır, çiti beraber sökün',
          ['cesaret', 8],
          { m: 1, o: 2, s: 1 },
          'Çit iyi odundu. Akşam bütün köy onun ateşinde ısındı. Kimse kimin tarlası olduğunu sormadı.',
          { s: 3 },
          'Bir kazık söküldü, on atlı geldi.',
        ],
        [
          '“Çitin hangi tarafı satıldı, hava da dahil mi?”',
          ['dil', 8],
          { k: 1, o: 1, s: -1 },
          'Bekçi düşünmeye başladı. Sen geçerken hâlâ düşünüyordu.',
          { bac: 1, s: 1 },
          '“Dahil,” dedi. Hava parasını da aldı.',
        ],
      ],
    },
    {
      id: 'm_ambar',
      b: 'Mühürlü ambar',
      x: 'Hasat iyi olmuş. Ambar dolu, kapısı mühürlü, köy aç. “Fiyat baharda yükselir,” diyor kâhya, buğdaya hastaya bakar gibi şefkatle bakıyor.',
      n: 'Vurgunculuk için ürün saklamaya ihtikâr denir; Osmanlı belgelerinde muhtekir sıkça şikâyet konusudur. Sahne kurmacadır.',
      c: [
        ['Bacı öde, bakmadan geç', { bac: 1, h: -1 }, 'Bakmadın. Koku yine de geldi.'],
        [
          'Mührü sök, kapıyı aç',
          ['cesaret', 9],
          { m: 1, o: 2, r: 3, s: 2 },
          'Çocuklar buğdayın içine atladı. İlk kez bir ambar güldü.',
          { s: 3, g: 1 },
          'Mühür mumdandı, muhafız değildi.',
        ],
        [
          'Kadınlara sor: “Bu buğdayı kim ekti?”',
          ['dil', 9],
          { m: 1, o: 3, y: 1 },
          '“Ben,” dedi biri. Sonra öteki. Kâhya “ben” sesini saymayı otuzda bıraktı, anahtarı da orada bıraktı.',
          { s: 1, o: 1 },
          'Kimse cevap vermedi. Ama o gece herkes bu soruyla yattı.',
        ],
      ],
    },
    {
      id: 'm_kopru',
      b: 'Suyun sahibi',
      x: 'Pınarın başına bir kilit takmışlar. Kilidin sahibi gölgede oturuyor: “Su Allah’ın, kilit benim.”',
      n: 'Bu sahne kurmacadır. Suyun ve otlağın ortaklığı, göçebe töresinin temel kurallarındandı.',
      c: [
        ['Bacı öde, iç', { bac: 1 }, 'Su soğuktu. Ağzında demir tadı kaldı.'],
        [
          '“Hak benim, su da benim. Kilit kimin?” de ve sema dön',
          ['cezbe', 8],
          { m: 1, h: 2, k: 1, o: 1 },
          'Döndün, ıslandın, kilit açıldı ya da zaten açıktı. Herkes testisini kaptı.',
          { k: 2, bac: 1 },
          'Kilit dönmedi. Bir sen döndün.',
        ],
        [
          'Gece gel, kilidi değil pınarın yolunu değiştir',
          { o: 1, t: 2, r: -1, s: 1 },
          'Sabah pınar elli adım aşağıdan akıyordu. Kilit yerindeydi, vakur bir hâli vardı.',
        ],
      ],
    },
  ];
  KARTLAR.saat = [
    {
      id: 'teftis',
      b: 'Teftiş',
      x: 'Davul sesi. Tahrir emini, iki kâtip, on iki atlı. Defteri açıyorlar: kaç baş, kaç ocak, kaç dönüm. “Siz hangi sayfadasınız?” diye soruyor kâtip. Hiçbir sayfadasınız. Mesele de bu.',
      x2: 'Aynı davul, aynı defter. Bu defa kâtip sormuyor, sayfayı eliyle bulmuş gibi açıyor: “Işıklar. Geçen sefer yazamadıklarımız.”',
      n: 'Tahrir, vergi verecek nüfusun ve toprağın deftere yazılmasıydı. Gezgin dervişler tam da bu sayıma sığmadıkları için sorun sayılırdı.',
      c: [
        [
          'Dağ yolundan dolaş, görünme',
          { r: -2, s: -1 },
          'İki gün dere yatağında yürüdünüz. Defterde bir satır boş kaldı.',
        ],
        [
          'Sofrayı aç, emini de oturt',
          ['dil', 9],
          { o: 1, y: 1, s: -3 },
          'Emin üç lokma yedi, dördüncüde kalemi bıraktı. “Dervişandır, vergisi yoktur,” yazdırdı.',
          { s: 3 },
          'Yedi, ağzını sildi, hepinizi yazdı.',
        ],
        [
          'Nefirleri çal, atları ürküt',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Atlar gitti, defter çamura düştü. O sayfa hâlâ okunmaz.',
          { s: 3, feda: 1 },
          'Atlar alışkındı. Geri çekilirken biriniz ellerinde kaldı.',
        ],
      ],
    },
    {
      id: 'isyan',
      b: 'Boru sesi',
      x: 'Önce bir köyden, sonra ötekinden, sonra bütün Kazova’dan: borular. Topraksızlar, Türkmenler, dirliksizler yolda. Defterhanenin camında ateş rengi var. Hepsi sana bakıyor: “Şimdi ne?”',
      n: '1519’da Bozoklu Celâl’in çevresinde toplanan kalabalık Tokat yöresinde ayaklandı ve aynı yıl şiddetle bastırıldı. Bu sahne o günlerin havasından kurulmuş bir kurmacadır.',
      c: [
        [
          'Defterleri yakın',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Kâğıt iyi yandı. Sabah kimse kimseye ne borçlu olduğunu bilmiyordu. Beyin bütün toprakları bir gecede sahipsiz kaldı.',
        ],
        ['Ambarları açın', { o: 2, r: 3, s: 1, ac: 1 }, 'Kılıçtan önce kepçe dağıttınız. İki yer o gece ortak oldu.'],
        [
          'Yaralıları taşıyın',
          { h: 3, y: 1, t: 1, s: -1 },
          'İki taraftan da taşıdınız. Kanın rengi defterde yazmıyordu.',
        ],
      ],
    },
  ];
  KARTLAR.bast = [
    {
      id: 'bast_meczup',
      b: 'Bast: taştın',
      x: 'Kaç gündür akıllı uslu yürüyorsun. İçin daraldı, daraldı, bir yüzük kadar kaldı. Şimdi ayakların kendiliğinden gidiyor, boğazında bir uluma var. Artık tutulmaz.',
      n: 'Tasavvufta kabz iç daralması, bast ise açılıp ferahlamadır. Oyunda huyuna ters davrandıkça kabz dolar.',
      c: [
        [
          'Bırak ulusun',
          { h: 4, k: 3, s: 3, bast: 1 },
          'Köpekler cevap verdi, dağ cevap verdi, bir de minareden bir ses: “Yeter!” Yetmedi; subaşı da duydu.',
        ],
        [
          'Dağa koş, kimse görmesin',
          { h: 2, r: -2, s: -1, bast: 1 },
          'Bir gece ve bir gündüz. Döndüğünde sesin kısık, yüzün açıktı.',
        ],
        [
          'Yoldaşlarının ortasında dön',
          { h: 2, k: 2, r: -1, bast: 1 },
          'Çevrende halka oldular; biri ürktü ama düşeceğin yerde yine omuz vardı.',
        ],
      ],
    },
    {
      id: 'bast_gazi',
      b: 'Bast: taştın',
      x: 'Sustun, eğildin, “peki” dedin. Her “peki” göğsünde bir taş oldu. Bugün bir beyin uşağı “şöyle geç” dedi ve taşların hepsi birden kımıldadı.',
      n: 'Tasavvufta kabz iç daralması, bast ise açılıp ferahlamadır. Oyunda huyuna ters davrandıkça kabz dolar.',
      c: [
        [
          'Ferman tahtasını devir',
          { g: 3, h: 1, s: 3, is: 1, bast: 1 },
          'Tahta düştü, altından solucanlar çıktı. Kalabalık solucanlara baktı, sonra sana, sonra güldü.',
        ],
        [
          'Beyin atlarını çöz, sal',
          ['cesaret', 8],
          { g: 2, h: 2, k: 1, bast: 1 },
          'On iki at Kazova’ya doğru koştu. Hiçbiri arkasına bakmadı. Sen de öğrendin.',
          { s: 2, g: 1, bast: 1 },
          'Biri kaçtı, on biri yemliğe döndü. Alışkanlık.',
        ],
        [
          'Gece boyunca odun yar',
          { t: 2, r: -1, h: 1, bast: 1 },
          'Sabah bütün köyün odunu yarılmıştı. Kolların tutmadı ama içinin sesi kesildi.',
        ],
      ],
    },
    {
      id: 'bast_hurufi',
      b: 'Bast: taştın',
      x: 'Söylemediklerin birikti. Harfler dilinin altında kaynıyor; ağzını açsan alfabe dökülecek. Karşında bembeyaz bir konak duvarı var. Yeni badana.',
      n: 'Tasavvufta kabz iç daralması, bast ise açılıp ferahlamadır. Oyunda huyuna ters davrandıkça kabz dolar.',
      c: [
        [
          'Duvarı baştan başa yaz',
          { h: 3, k: 2, s: 3, o: 1, bast: 1 },
          'Sabah köylü duvarın önünde toplandı. Okuma bilen yoktu; herkes anladı, kadı da.',
        ],
        [
          'Meydanda konuş, durma',
          ['dil', 8],
          { h: 3, y: 1, k: 2, s: 1, bast: 1 },
          'İkindiden yatsıya. Sesin bitince bir çocuk son cümleni tamamladı.',
          { h: 1, k: 3, s: 2, bast: 1 },
          'Bir süre sonra yalnız keçi ve kâtip kaldı.',
        ],
        ['Hepsini suya yaz', { h: 2, r: -1, s: -1, bast: 1 }, 'Parmağınla ırmağa. Aç karnına yazdın, rahatladın.'],
      ],
    },
  ];
}
// Bedeli olan başarı: [anahtar, düğme, etki, sonuç cümlesi]
const BEDEL = {
  s: ['Adını deftere yazsınlar', { s: 1 }, 'Bedeli: kâtip adını bir kenara not etti.'],
  r: ['Azığını orada bırak', { r: -1 }, 'Bedeli: heyben hafifledi.'],
  h: ['Sesini yut, başını eğ', { h: -1 }, 'Bedeli: içinde bir çerağ kısıldı.'],
  tf: ['Haberin yukarı gitmesine göz yum', { tf: 2 }, 'Bedeli: bir atlı tozu dumana katıp gitti. Teftiş yaklaştı.'],
  k: ['Rezil ol, alay etsinler', { k: 2, y: -1 }, 'Bedeli: gülen çok oldu, utanıp ayrılan bir kişi.'],
  d: ['', { feda: 1 }, ''],
  e: ['', {}, ''],
};
