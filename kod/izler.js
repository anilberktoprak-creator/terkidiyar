// İZLER: taşınan yaranın açtığı seçenekler, önceki ömrün gölgesi, deyişle ara bulma ve sahte iz için metinler.
// Kurallar oyun.js içinde: golgeSec, araBul, izSal. Burada yalnız kartlar ve sözler durur
{
  const kart = id =>
    Object.values(KARTLAR)
      .flat()
      .find(k => k.id === id);
  const M = window.MENAKIB.cumleler;
  // ——— YARALI KAPILAR ——— [yara, kart, seçim, etki, sonuç, menakıbname sözü]. Seçenek kartın SONUNA eklenir:
  // sıra bozulursa eski seçimlere bağlı olaylar (hatira.js) yanlış karta bağlanır. Zar istemez, yara yoksa görünmez
  const KAPI = [
    [
      'damga',
      'subasi',
      'Damganı göster, sus',
      { s: -2, k: 1 },
      'Demirin izini tanıdılar. “Buna devlet bir kere vurmuş,” dedi en yaşlısı. “Bir de biz vurmayalım.”',
      'Yolunu kesen üç adama zindan damgasını göstermiş, konuşmamış. İz ondan iyi konuşmuş.',
    ],
    [
      'damga',
      'tahrir',
      'Damgalı kolunu deftere daya',
      { o: 1, g: 1, k: 1 },
      'Emin mührü tanıdı, kendi mührünü üstüne basmaya eli varmadı. O sayfa boş kaldı, bir köy de o sayfanın içinde.',
      'Damgalı kolunu vergi defterine dayamış. O sayfa boş kalmış, içinde bir köy varmış.',
    ],
    [
      'damga',
      'esir',
      'Zincirdeki çocuğa damganı göster',
      { y: 1, h: 1, s: 1 },
      'Küçük olan izi parmağıyla okudu. “Çıkılıyormuş,” dedi. Sabah zincir yerindeydi, içi boştu.',
      'Esir pazarında bir çocuğa damgasını göstermiş. Çocuk “çıkılıyormuş” demiş ve çıkmış.',
    ],
    [
      'cunun',
      'kahin',
      'İçindeki gülüşü bırak, dursun durabilirse',
      { h: 2, k: 2 },
      'Kuyruk önce seninle güldü, sonra korktu, sonra evine gitti. Hasta çocuk en son sustu.',
      'Ermiş sanıldığı bir kapıda gülmeye başlamış, duramamış. Kuyruk dağılmış, gülüş kalmış.',
    ],
    [
      'cunun',
      'hulul',
      'Kadının içindekiyle seninkini konuştur',
      { h: 2, n: 1 },
      'İkiniz sustunuz, içinizdekiler konuştu. Ayrılırken dört kişi vedalaştı.',
      'Dağda bir kadınla karşılıklı susmuşlar, içlerindekiler konuşmuş. Ne dediklerini ikisi de duymamış.',
    ],
    [
      'cunun',
      'subasi2',
      'Teklife gül, sustukça yine gül',
      { s: -2, k: 1 },
      'Subaşı önce kapıyı gösterdi, sonra kendi de güldü. “Bundan haberci olmaz,” dedi. Haklıydı.',
      'Subaşının teklifine o kadar gülmüş ki subaşı teklifini unutmuş.',
    ],
    [
      'ses',
      'w_vaiz',
      'Kulağındaki hûyu dışarı ver',
      { h: 2, G: 1, k: 1 },
      'Tek ses, uzun uzun. Vaiz nefes almak için durdu, senin ses durmadı. Köy iki gün o makamda yürüdü.',
      'Kulağındaki hûyu bir köy meydanına salmış. Vaiz susmuş, ses susmamış.',
    ],
    [
      'ses',
      'yalniz',
      'Dinmeyen sesi burada dinle',
      { h: 2, n: 1, r: -1 },
      'Kovuk sesi aldı, büyüttü, geri verdi. Üç gün ikisi konuştu, sen dinledin.',
      'Bir kovukta kulağındaki sesle üç gün oturmuş. Sonunda ses ona bir şey sormuş.',
    ],
    [
      'ses',
      'dugun',
      'Kulağındaki sesi alaya ver',
      { r: 2, G: 1, h: 1 },
      'Davulcuyu soran olmadı. Gelin at üstünde gözünü kapadı, alay bir süre yere basmadan yürüdü.',
      'Davulsuz bir düğünde kulağındaki sesi alaya vermiş. Alayın ayağı yerden kesilmiş, yalnız atınki basmış.',
    ],
    [
      'ofke',
      'm_kira',
      'Kapının önüne otur, yumruğunu dizine koy',
      { G: 2, g: 1, s: 1 },
      'Hiçbir şey söylemedin. Kâhya yumruğa baktı, yumruk ona. Akşama doğru “bir ay daha otursun,” dedi.',
      'Bir ihtiyarın kapısına oturup yumruğunu dizine koymuş. Ev o ay satılamamış.',
    ],
    [
      'ofke',
      'kervan',
      'Yolun ortasında dur, yalnız bak',
      { r: 2, g: 1, k: 1 },
      'Okçular yayını indirdi. Tüccar, kimsenin istemediği bir bacı kendi eliyle verdi.',
      'Bir kervanın önünde yalnız durup bakmış. Tüccar istenmeyen parayı üç kere uzatmış.',
    ],
    [
      'ofke',
      'kesim',
      'Yumruğunu kürsüye koy, kaldırma',
      { o: 2, g: 1, s: 1 },
      'Tellal üç kere “satıyorum” dedi, üçünde de yumruğuna baktı. Köylerden biri o gün satılamadı.',
      'Mezat kürsüsüne yumruğunu koymuş. Tellalın sesi yumruğun etrafından dolanamamış.',
    ],
    [
      'ayak',
      'surgun',
      'Dizinin en arkasına, topallayanlara katıl',
      { h: 2, o: 1, y: 1 },
      'Dizinin en arkası en yavaş yürüyenlerindi. Atlı seni onlardan saydı, sonra saymayı bıraktı.',
      'Sürgünlerin en arkasında, topallayanlarla yürümüş. O gün kervanın önü arkayı beklemiş.',
    ],
    [
      'ayak',
      'hf_iz',
      'Kendi ayağını da uzat, yan yana otur',
      { s: -3, h: 1 },
      'Bir taş, iki şiş ayak. Adam kâğıda “topallıyor, kaçamaz” yazdı, sonra seni bırakıp ayağına baktı.',
      'Peşindeki hafiyeyle bir taşa oturmuş, ikisi de ayağını ovmuş. Hangisi kaçan, belli değilmiş.',
    ],
    [
      'ayak',
      'keskul',
      'Aksaya aksaya bir tur at',
      { r: 3, h: -1 },
      'Çarşı senin için yavaşladı. Keşkül doldu, için biraz eksildi: son köşeyi gerekmediği hâlde aksadın.',
      'Çarşıda aksaya aksaya dilenmiş. Son köşede ayağı ağrımıyormuş, bunu bize kendi söyledi.',
    ],
    [
      'lal',
      'munazara',
      'Ağzını aç, dilinin tutulduğunu göster',
      { h: 1, s: -2 },
      'Altı kalem havada kaldı. Genç molla soruyu bir de kendine sordu, cevabı beğenmedi.',
      'Bir mollanın sorusuna tutulmuş diliyle cevap vermiş. Altı öğrenci de aynı boşluğu yazmış.',
    ],
    [
      'lal',
      'dilsiz',
      'Yanına otur, iki suskun olun',
      { h: 2, G: 1, n: 1 },
      'Bütün gün taşların başında konuştunuz, tek söz etmeden. Kalkarken en küçük taşı avucuna bıraktı.',
      'Dilsiz bir çocukla bütün gün susarak konuşmuş. Akşam ikisi de yorgunmuş.',
    ],
    [
      'lal',
      'hf_yevmiye',
      'Her sorusuna başını salla',
      { s: -2, k: 1 },
      '“Adı ne?” Salladın. “Nereden gelir?” Salladın. Dört kere “evet” yazdı, neye evet dediğini sonra çıkaramadı.',
      'Hafiyenin dört sorusuna başını sallamış. Kâğıtta dört evet varmış, hiç soru yokmuş.',
    ],
    [
      'kov',
      'cuma',
      'Kapının dışındakilerle kal',
      { h: 1, y: 1, k: 1 },
      'Dışarıda beş kişiydiniz: bir borçlu, bir dul, bir cüzzamlı, bir kaçak, bir sen. İçerideki dua duvarı aştı, size de yetti.',
      'Bir cuma vakti kapı dışında kalanlarla saf tutmuş. Safın başı sonu yokmuş, herkes kenardaymış.',
    ],
    [
      'kov',
      'w_is',
      '“Ben her kapıdan kovuldum. Senin kapın hangisi?”',
      { o: 2, k: 1 },
      'Irgat ambarın kapısına baktı, sonra beyin adamına. İkisi de onun değildi. Akşam sofrada sana yer açtı.',
      'Tarladakilere kendi kapılarını sormuş. Ambarın kapısı o akşam pek yalnız kalmış.',
    ],
    [
      'kov',
      'm_cit',
      '“Zaten kovuldum. Bu yana mı, o yana mı?”',
      { h: 1, s: -1 },
      'Bekçi çitin iki yanına baktı. Kovacak yer bulamayınca seni ortada bıraktı, sen de ortadan geçtin.',
      'Bir çit bekçisi onu kovacak yer bulamamış. Derviş çitin ortasından geçmiş, orası kimsenin değilmiş.',
    ],
  ];
  for (const [y, id, ad, e, t, m] of KAPI) {
    const k = kart(id),
      c = [ad, e, t];
    c.yara = y;
    c.kos = S => !!S.yara?.includes(y);
    k.c.push(c);
    M['yk:' + id] = m;
  }

  // ——— ESKİ DERVİŞİN GÖLGESİ ——— başka donda doğunca halk seni önceki ömrünle karıştırır.
  // {eski}: önceki derviş ("bir Rum bacısı"), {Eski}: cümle başında, {menkibe}: onun kitabından bir cümle
  // yp: önceki ömrün yapısının durduğu konak, ort: onun ortaklaştırdığı yer, yolu: en çok yürüdüğü yol. İlk seçim sahiplenir, ikinci bırakır
  const g = (id, kd, b, x, c, ek) => ({ id: 'gl_' + id, kd, b, x, c, glg: 1, ...ek });
  KARTLAR.golge = [
    g(
      'asevi',
      'nine,sipahi',
      'Eski çanağın izi',
      'Aşevinin önünde yaşlı bir kadın yüzüne uzun uzun bakıyor: “Bu kazanı {eski} kurdu. Bakışı tıpkı sen.” Ocak başında bir sipahi kulak kesildi.',
      [
        [
          '“Onun yolundan gelirim”',
          { o: 1, y: 1, s: 2 },
          'Kadın kepçeyi eline verdi, sormadan. Sipahi de bir şey yazdı, o da sormadan.',
        ],
        [
          '“O gitti, ben başka canım”',
          { h: 1, s: -1, G: -1 },
          '“Öyledir,” dedi kadın, çanağını yarım doldurdu. Öteki yarısı ona aitmiş.',
        ],
        [
          '“Kazan kaynasın da kimin kurduğu ne fark eder?”',
          ['dil', 7],
          { r: 2, h: 1 },
          'Kadın güldü: “O da aynen böyle derdi.” Yakalandın, ama karnın tok.',
          { k: 1 },
          '“Fark eder,” dedi kadın. Bütün sıra dönüp sana baktı.',
        ],
      ],
      { yp: 'asevi' },
    ),
    g(
      'cesme',
      'cocuk,cocuk2',
      'Adsız çeşme',
      'Çocuklar su içmeden önce çeşmeye bir ad söylüyor, herkes başka bir ad. “Yapan yazmamış,” diyorlar, “{eski} yapmış. Biz de her gün bir ad veriyoruz.” Sıra sende.',
      [
        [
          'Kendi adını söyle',
          { t: 1, h: 1, s: 1 },
          'Su bir an kesildi, sonra eskisinden gür aktı. Çocuklar bir daha başka ad denemedi.',
        ],
        ['“Adı su olsun”', { h: 1, s: -1, k: 1 }, 'Beğenmediler. “O zaten adı,” dedi en küçüğü. Doğruydu.'],
        [
          'Eğil, suya sor',
          ['cezbe', 7],
          { h: 2, n: 1 },
          'Suda bir an iki yüz vardı. Biri göz kırptı, sen değildin.',
          { h: 1, r: -1 },
          'Keşkülünü suya düşürdün. Su onu tanıdı, bir süre vermedi.',
        ],
      ],
      { yp: 'cesme' },
    ),
    g(
      'zaviye',
      'ihtiyar,genc',
      'Boş bırakılan post',
      'Zaviyede bir post var, üstüne kimse oturmuyor. “{Eski} buradan kalktı,” diyor ihtiyar, “kalkarken ‘gelirim’ dedi.” Hepsi sana bakıyor, sonra posta.',
      [
        [
          'Posta otur',
          { t: 2, y: 1, s: 2 },
          'Post sıcaktı. İhtiyar ağladı, genç dışarı koştu, haber senden önce köye vardı.',
        ],
        [
          'Postu kapıya ser, giren silsin ayağını',
          { h: 2, s: -1, y: -1 },
          'İçlerinden biri gücendi, gitti. Kalanlar ilk defa rahat oturdu.',
        ],
        [
          '“Kalkarken başka ne dedi?”',
          ['dil', 7],
          { h: 1, n: 1, A: 1 },
          '“‘Kapıyı açık bırakın’ dedi.” Baktınız, kapı kapalıydı. Kalkıp açtınız.',
          { k: 1 },
          'Herkes başka bir şey hatırladı. Akşama iki tarikat oldular.',
        ],
      ],
      { yp: 'zaviye' },
    ),
    g(
      'ocak',
      'demirci,koylu',
      'Örsteki çentik',
      'Demirci örsün kenarındaki çentiği gösteriyor: “Ocağı {eski} yaktı, ilk vuruşu da buraya vurdu. Eli titremiş derler.” Çekici sana uzatıyor. “Seninki de titrer mi?”',
      [
        [
          'Aynı çentiğe vur',
          { g: 1, D: 1, s: 1 },
          'Çekiç yerini kendi buldu. Demirci bir şey demedi, ocağa bir kürek kömür daha attı.',
        ],
        [
          'Çentiği eğele, düzle',
          { h: 1, s: -1, D: -1 },
          'Örs pürüzsüz oldu. “Şimdi kimsenin değil,” dedi demirci, sesi biraz küstü.',
        ],
        [
          'Çekici köylüye ver',
          ['cesaret', 7],
          { o: 1, G: 1, h: 1 },
          'Köylü vurdu, onun da eli titredi. Üçünüz de rahatladınız.',
          { r: -1 },
          'Çekiç köylünün ayağına düştü. Çorba parasını sen verdin.',
        ],
      ],
      { yp: 'ocak' },
    ),
    g(
      'sakli',
      'koylu,asker',
      'Samanın altındaki ad',
      'Ahırda saman altında bir döşek, duvarda kömürle bir çizik. “{Eski} burada saklandı,” diyor köylü alçak sesle, “sen de oymuşsun gibi yürüyorsun.” Dışarıda bir asker atını suluyor.',
      [
        [
          'Çiziğin yanına bir çizik at',
          { g: 1, y: 1, s: 2 },
          'İki çizik yan yana durunca ok gibi oldu. Asker ona bakıp yanlış tarafa gitti, ama baktı.',
        ],
        ['Çiziği samanla ört', { s: -2, G: -1 }, 'Köylü başını salladı. “Doğrusu bu,” dedi, sevmeden.'],
        [
          'Askeri içeri çağır, samanı göster',
          ['dil', 8],
          { s: -2, h: 1 },
          '“Döşek var, adam yok,” dedi asker. “Sen kimsin?” “Döşek,” dedin. Yazmadı.',
          { s: 1, k: 1 },
          'Asker samana hapşırdı. Bütün ahır ele geçti, tavuklar dahil.',
        ],
      ],
      { yp: 'sakli' },
    ),
    g(
      'ortak',
      'koylu,kadin',
      'Kimsenin olmayan tarla',
      'Köylüler tarlanın ortasında bir taş bırakmış, etrafını sürmüyorlar. “{Eski} burada durup ‘herkesin’ dedi,” diyor kadın. “Durduğu yeri de ekmeye kıyamadık.”',
      [
        ['Taşın üstüne çık, bir daha söyle', { o: 2, s: 2 }, '“Herkesin!” Yankı geç geldi, sesi seninki değildi.'],
        [
          'Taşı kaldır, orayı da ekin',
          { r: 2, k: 1, s: -1 },
          'Altından bir avuç tohum çıktı. Bırakan, kaldıracak olanı hesaba katmış.',
        ],
        [
          '“Taş kimin?” diye sor',
          ['dil', 7],
          { o: 1, h: 1, G: 1 },
          'Uzun düşündüler. “O da herkesin,” dedi bir çocuk, taşı alıp eve götürdü.',
          { G: -1 },
          'Kavga çıktı. Herkes taşı başkasına veriyordu.',
        ],
      ],
      { ort: 1 },
    ),
    g(
      'kilic',
      'cocuk,sipahi',
      'Çocukların oyunu',
      'Çocuklar değnekleri bellerine sokmuş: “Ben {eski} oldum!” “Hayır, ben!” Kimse sipahi olmak istemiyor. Gerçek sipahi kenarda oturmuş, o da izliyor.',
      [
        [
          'Bir değnek de sen al',
          { g: 2, y: 1, s: 2 },
          'Bölük bir anda büyüdü. Sipahi oyunun kurallarını sordu, cevapları aklında tuttu.',
        ],
        [
          'Sipahi sen ol',
          { h: 1, s: -1, k: 1 },
          'On çocuk seni yere serdi. Gerçek sipahi ilk defa güldü, sonra kendine kızdı.',
        ],
        [
          'Sipahiyi oyuna çağır',
          ['cesaret', 8],
          { s: -1, G: 1, h: 1 },
          'Değneği aldı, düşünüp kendi tarafını değiştirdi. Akşama kadar geri dönmedi.',
          { s: 1, k: 1 },
          'Kalktı, üstünü silkti. “Oyun bitti,” dedi. Çocuklar için bitmedi.',
        ],
      ],
      { yolu: 'g' },
    ),
    g(
      'tekke',
      'abdal,kadin',
      'Adına yakılan mum',
      'Yol kıyısında bir ağaca mumlar dikmişler. “{Eski} şurada oturmuştu,” diyor kadın. “Oturduğu yer şifalı.” Yanındaki abdal eğilip fısıldıyor: “Aslında çarığından taş çıkarıyordu.”',
      [
        ['Bir mum da sen dik', { t: 2, A: 1, s: 1 }, 'Kendi mumunu kendin yaktın. Alev bir an ne yapacağını bilemedi.'],
        [
          'Mumları topla, karanlık evlere dağıt',
          { h: 1, o: 1, G: -1 },
          'Ağaç söndü, yedi pencere yandı. Kadın arkandan uzun uzun söylendi.',
        ],
        [
          'Aynı yere otur, bekle',
          ['cezbe', 7],
          { h: 2, G: 1 },
          'Bir şey olmadı. Tam da bu yüzden kalabalık arttı.',
          { k: 2 },
          'Karınca yuvasıymış. Zıplayışını semah sandılar.',
        ],
      ],
      { yolu: 't' },
    ),
    g(
      'sofra',
      'nine,cocuk',
      'Eksik kaşık',
      'Bir evde sofraya fazladan bir kaşık konuyor. “{Eskinin} kaşığı,” diyor nine. “‘Önce çocuk,’ dedi, kendi yemedi, gitti. Biz de her akşam koyarız.” Çocuk kaşığı sana itiyor.',
      [
        [
          'Kaşığı al, ye',
          { r: 2, o: 1, s: 1 },
          'Nine ağzına baktı, aynı tarafla çiğniyormuşsun. Komşulara da haber saldı.',
        ],
        ['Kaşığı çocuğa ver', { h: 2, r: -1 }, '“Bak,” dedi nine, “o da böyle yapmıştı.” Kaçtıkça ona benziyordun.'],
        [
          '“Kapıyı açın, kaşık çok, yiyen az”',
          ['dil', 7],
          { o: 1, y: 1, h: 1 },
          'Üç komşu kendi kaşığıyla geldi. Fazla kaşık ilk defa eksik kaldı.',
          { r: -1, k: 1 },
          'On kişi geldi, dokuzu yalnız seni görmeye. Çorba yetmedi, sen yettin.',
        ],
      ],
      { yolu: 'o' },
    ),
    g(
      'menkibe',
      'koylu,ihtiyar',
      'Sana seni anlatan',
      'Bir ihtiyar yol arkadaşın oldu, durmadan anlatıyor: “{menkibe}” Sonra yüzüne bakıyor. “Sen bunu bir yerden biliyorsun.”',
      [
        [
          '“Bilirim, oradaydım”',
          { h: 1, y: 1, s: 2 },
          'İhtiyar durdu, elini öptü, sonra elini bırakmadı. Dört köy böyle yürüdünüz.',
        ],
        ['“İlk defa duyuyorum”', { h: 1, s: -1 }, 'Yalan değildi. Böyle anlatılınca sen de ilk defa duydun.'],
        [
          'Yanlış yerini düzelt',
          ['dil', 7],
          { h: 2, G: 1 },
          '“Olur mu öyle?” dedi, düşündü. “Olur,” dedi. Bundan sonra senin dediğin gibi anlatılacak.',
          { k: 1 },
          '“Sen nereden bileceksin?” diye kızdı. Hikâyenin sahibi oydu artık.',
        ],
      ],
      { menk: 1 },
    ),
    g(
      'benzer',
      'kadin,koylu',
      'Benzettim',
      'Kuyu başında bir kadın testisini elinden düşürdü. “{Eski} geçti bir zaman buradan,” diyor, “aynı yürüyüş, aynı boş kaş.” Köylü araya giriyor: “O kaşsız, bu da kaşsız. Hepsi benziyor.”',
      [
        [
          '“Benzemem, oyum”',
          { k: 1, h: 1, y: 1, s: 1 },
          'Kadın inandı, köylü inanmadı. İkisi de peşinden geldi, biri görmek için, biri yakalamak için.',
        ],
        [
          '“Kaş yoksa yüz de yok, herkese benzerim”',
          { h: 1, s: -1 },
          'Köylü “ben demedim mi” dedi. Kadın testinin parçalarını topladı, birini sakladı.',
        ],
        ['Yeni bir testi yap', { G: 1, r: -1, h: 1 }, 'Eğri oldu. “Onun yaptığı da eğriydi,” dedi kadın, memnun.'],
      ],
    ),
    // Yolu yarıda kalan ömürler: zindanda ya da açlıkta biten dervişin kırık izleri
    g(
      'zincir',
      'kadin,bekci',
      'Yarım çizik',
      'Kale duvarının dibinde bir kadın, elinde bir tas su. “{Eski} şu taşın ardında öldü,” diyor. “Her gün bir çizik atardı, son çiziğin yarısı yok.” Nöbetçi başka yana bakıyor, ama o da saymış.',
      [
        [
          'Çiziği tamamla',
          { g: 1, h: 1, s: 2 },
          'Taşa taş değdi, içeriden biri öksürdü. İçeride kimse yoktu. Kadın suyu duvarın dibine döktü, borcu varmış.',
        ],
        [
          'Duvara sırtını ver, otur, sus',
          { h: 2, k: 1 },
          'Taş bir ömür soğukmuş. Kalktığında sırtın ısınmamıştı, duvar ısınmıştı.',
        ],
        [
          'Tası nöbetçiye uzat',
          ['dil', 7],
          { s: -1, G: 1, h: 1 },
          '“Ona bir kere su vermedim,” dedi nöbetçi, içemedi. O gece kapıyı kilitlemeyi unuttu.',
          { s: 1 },
          '“Bana mı soruyorsun?” diye bağırdı. Kimse sormamıştı.',
        ],
      ],
      { son: 'zindan' },
    ),
    g(
      'canak',
      'nine,koylu',
      'Soğumuş çorba',
      'Bir eşikte ağzı örtülü bir çanak duruyor. “{Eski} bu kapıyı çaldı,” diyor nine. “Ben kalkana kadar gitmiş. Az ileride bulmuşlar, açlıktan.” O günden beri kapı kapanmıyor, kışın da.',
      [
        [
          'Çanağı aç, hepsini ye',
          { r: 2, o: 1, h: -1 },
          'Soğuktu, tuzluydu, bir ömür geç kalmıştı. Nine sen bitirene kadar nefes almadı.',
        ],
        [
          'Çanağı az ileriye götür, yere bırak',
          { h: 2, r: -1 },
          'Orada bir taş vardı, üstü aşınmış. Sabah çanak boştu. Karıncalar “biz değiliz” der gibi duruyordu.',
        ],
        [
          'Kapıyı ört, “geldim” de',
          ['cezbe', 7],
          { h: 1, G: 2 },
          'Nine ilk defa oturdu. Ev ısınmaya nereden başlayacağını bilemedi.',
          { k: 1 },
          'Kapı kapanmadı, menteşe unutmuş. Nine sana inanmadı, ama çorbayı yine ısıttı.',
        ],
      ],
      { son: 'aclik' },
    ),
    g(
      'carik',
      'ihtiyar,cocuk',
      'Bekleyen çarıklar',
      'Yol kıyısına bir çift çarık koymuşlar, bağları çözük. “{Eskinin},” diyor ihtiyar, “yolu yarıda bitti, çarıkları bitmedi.” Torunu soruyor: “Gelir mi?” İhtiyar sana bakmamaya çalışıyor.',
      [
        [
          'Çarıkları giy',
          { y: 1, h: 1, s: 1 },
          'Ayağına tam oldu. Olmasa daha iyiydi. Çocuk arkandan baktı, ihtiyar önüne.',
        ],
        [
          '“Gelmez” de, yanlarına otur',
          { h: 2, k: 1 },
          'Çocuk başını salladı, biraz büyüdü. Üçünüz çarıklara baktınız, çarıklar yola.',
        ],
        [
          'Çarıkları çevir, burnu eve baksın',
          { G: 1, n: 1, s: -1 },
          '“Böyle dönüyor gibi,” dedi çocuk. İhtiyar o akşam kapıyı aralık bıraktı.',
        ],
      ],
      { son: 'zindan,aclik' },
    ),
  ];
  Object.assign(M, {
    gl_asevi: 'Bir aşevinde ona geçen ömrünü anlatmışlar. Dinlemiş, çorbasını içmiş.',
    gl_cesme: 'Bir çeşmenin adını sormuşlar. Yapan kendisiymiş, geçen ömründe. Suya bırakmış cevabı.',
    gl_zaviye: 'Bir zaviyede boş bir post onu bekliyormuş. Kalktığı post, derler.',
    gl_ocak: 'Bir örste eski elinin çentiğini bulmuş. Yeni eli de aynı yerden titremiş.',
    gl_sakli: 'Bir ahırda kendi saklandığı yere rastlamış. Kendini bulamamış, iyi saklanmış.',
    gl_ortak: 'Bir tarlada eski sözünün üstüne bastığı taşı bulmuş. Taş sözü tutmuş.',
    gl_kilic: 'Çocuklar eski ömrünü oynuyormuş. Kendi rolünü ona vermemişler, kısaymış.',
    gl_tekke: 'Eski ömründe oturduğu yere mum yakmışlar. Neden oturduğunu bir abdal bilirmiş.',
    gl_sofra: 'Bir sofrada her akşam kaşığı konurmuş. Bir ömür geç gelmiş, çorba hâlâ sıcakmış.',
    gl_menkibe: 'Yolda bir ihtiyar ona kendi menkıbesini anlatmış. En çok bunu sevmiş.',
    gl_benzer: 'Bir kuyu başında onu eski haline benzetmişler. Testi o gün kırılmış.',
    gl_zincir: 'Kale duvarında eski ömrünün son çiziğini bulmuş. Yarım kalan yarısı elindeymiş.',
    gl_canak: 'Açlıktan öldüğü kapıya bir ömür sonra dönmüş. Çorba soğumuş, nine soğumamış.',
    gl_carik: 'Yol kıyısında kendi çarıklarını beklerken bulmuş. Bağları çözükmüş, vakitleri varmış.',
    ara: 'İki yoldaşı kavga ederken araya girmemiş, araya bir deyiş koymuş. İkisi de son dizede susmuş.',
    'iz:izci': 'Bir yalan söylemiş, yalan hafiyeden hızlı yürümüş. Hafiye hâlâ o yalanın peşindeymiş.',
    'iz:emin': 'Tahrir eminini olmayan bir köye yollamış. Emin üç gün aramış, sonunda deftere yazmış.',
  });
  const KIM = {
    meczup: ['bir meczup', 'bir meczubun'],
    gazi: ['eski bir gazi', 'eski bir gazinin'],
    hurufi: ['bir Hurufi', 'bir Hurufinin'],
    sair: ['bir ışık şairi', 'bir ışık şairinin'],
    nefirci: ['bir nefirci', 'bir nefircinin'],
    baci: ['bir Rum bacısı', 'bir Rum bacısının'],
    ayici: ['ayısıyla gezen biri', 'ayısıyla gezen birinin'],
  };
  // ——— DEYİŞLE ARA BULMAK ——— kavganın dördüncü seçeneği. Zar ve sonuçlar oyun.js araBul içinde
  for (const k of KARTLAR.catisma) {
    const c = ['Meclis kur, deyişini oku', { h: 1 }, ''];
    c.ara = 1;
    c.kos = S => S.diz?.length > 2 && S.r > 1 && S.kez?.ara?.[0] !== S.yil + '-' + S.d;
    c.ne = '1 Rızık ve üç dizen gider. Tutarsa kimse küsmez, Hâl +1. Tutmazsa yine birini seçersin';
    k.c.push(c);
  }
  window.IZLER = {
    kim: t => KIM[t] || ['kaşsız bir derviş', 'kaşsız bir dervişin'],
    // Sofra ve aşk dizesi yumuşatır, kavga ve taşlama kızdırır, uyak hepsini susturur
    araZor: L => 8 + L.reduce((t, i) => t + DEYIS.ton(i), 0) - (DEYIS.uyak(L) ? 2 : 0),
    ARA: {
      tuttu: [
        '{a} ilk dizede kaşını çattı, {b} ikincide başını eğdi. Son dizede ikisi aynı anda “hû” dedi, sonra kimin önce dediğini tartıştılar, gülerek.',
        'Ateş alçaldı, söz yükseldi. {a} ile {b} aynı çanağa uzandı, ikisi de elini çekti. Çanak bir süre ortada, sahipsiz, mutlu durdu.',
      ],
      kil: '{a} sustu, {b} sustu, dava uyudu. Uyumayan sendin: ikisinin sözü de göğsüne oturdu.',
      olmadi: 'Dize boğazında kaldı, meclis dağıldı. {a} ile {b} hâlâ sana bakıyor, biri haklı çıkacak.',
    },
    IZ: {
      izci: {
        ad: 'Hafiyeye yanlış iz',
        b: 'Yanlış iz',
        x: 'Hafiyenin feneri yolda sallanıyor. Buradakiler de seni seyrediyor, ağızları açık, söz bekliyor. Hangi yalanı bırakırsan o yürüyecek.',
        ileri:
          'Fener söylentinin peşine takıldı, ileri doğru küçüldü. Şimdi geri yürümek sana, ileri yürümek ona düşer.',
        geri: 'Fener geri döndü, geçtiğin köylere “geçti mi?” diye sormaya gitti. Geçmiştin, ama öbür yana.',
        adak: 'Çoban adağı koynuna koydu, hafiyeye üç yol birden tarif etti. Üçü de doğruydu, hiçbiri senin değildi.',
        kac: 'Yalanın bacağı kısaymış. Hafiye söyleyeni buldu, söyleyen seni gösterdi.',
      },
      emin: {
        ad: 'Emini yanlış köye yolla',
        b: 'Olmayan köy',
        x: 'Atlı emin yolda, defteri terkisinde. Buradakiler ona yol tarif edecek. Hangi köyün adını verirsen kalemi oraya batıracak.',
        ileri: 'Emin atının başını ileri kırdı. Tarif ettiğin köyü arıyor, defterde de yok, yeryüzünde de.',
        geri: 'Emin geri döndü. “Atladığın bir hane varmış,” demişler. Hane hane arıyor.',
        adak: 'Çoban emini yaylaya çıkardı, koyunları saydırdı. Koyunlar yerinde durmadı.',
        kac: 'Emin tarifi dinledi, deftere “yalan” diye bir hane açtı. Atının başı şimdi sana dönük.',
      },
    },
  };
}
