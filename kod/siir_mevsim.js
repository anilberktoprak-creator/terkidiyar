// ŞİİRLER VE MEVSİMLER
{
  const KY = 'Tırnak içindeki dizeler Kaygusuz Abdal’ındır (15. yy). Konuşmalar oyunun kendi sözüdür.',
    HR =
      'Tırnak içindeki dizeler Edip Harâbî’nin Vahdetnâme’sindendir (İstanbul, 1853 ile 1917 arası). Buraya tayy-i zamanla gelir, konuşmalar oyunundur.',
    N = 'Kişiler ve olay kurmacadır.';
  const k = (id, b, x, c, n = KY, ek = {}) => ({ id, b, x, c, n, ...ek });
  // Esrarı gördüm bugün
  KARTLAR.esrar.push(
    k(
      'e_atli',
      'Kırmızılı atlı',
      'Duman kapıya doğru uzadı, kapı açıldı, içeri bir atlı girdi. Atı ses çıkarmıyor. Sırtında kırmızı bir don, başında yeşil bir kubbe. Pir ayağa kalktı, eğildi: “Esrarı gördüm bugün, binmiş gider bir ata.” Atlı herkesi geçti, senin önünde durdu.',
      [
        [
          'Dizginini tut, “Hızır mısın?” de',
          ['cezbe', 8],
          { h: 4, n: 1 },
          '“Hızır donudur donu,” dedi pir arkadan. Atlı eğildi, kulağına bir şey söyledi. Sabaha kelimeyi unutmuştun, sıcaklığı duruyordu.',
          { h: 2, k: 1 },
          'Elin dumanı tuttu. At kişnedi, bir daha hiç kişnememiş gibi.',
        ],
        [
          'Atın terkisine atla',
          { h: 3, r: -2, s: 1 },
          'Bütün diyarı bir gecede dolaştınız. Sabah aynı yerdeydin ama ayakkabın yoktu, çamuru üç ayrı renkti.',
        ],
        [
          'Kırmızı donundan bir iplik çek',
          ['cesaret', 8],
          { h: 2, A: 2, k: 1 },
          'İplik uzadı, uzadı. Atlı güldü, yarı çıplak gitti. Meclis bir ay o ipi boynunda taşıdı.',
          { h: 1 },
          'İplik değil, közmüş. Parmağında küçük, kırmızı bir atlı kaldı.',
        ],
      ],
    ),
    k(
      'e_sofu',
      'Gizlice göreyim diyen',
      'Meclisin kapısı aralandı, bir sofu başını uzattı. Yüksek sesle: “Haramdır!” Sonra alçak sesle: “Bir göreyim.” Pir gözünü açmadan mırıldandı: “Sûfî yemez haram der, gizlice de görem der.”',
      [
        [
          '“Gör, ama yüksek sesle gör”',
          ['dil', 7],
          { h: 1, k: 1, o: 1, y: 1 },
          'Kızardı, güldü, oturdu. Ertesi cuma vaazı üç kelime sürdü, en iyisiydi.',
          { k: 2, s: 1 },
          'Yüksek sesle gördü. Bütün mahalle öğrendi, sen anlatmışsın.',
        ],
        [
          'Kapıyı aç, dışarıdakiler onu görsün',
          { g: 1, k: 1, s: 1 },
          'Dışarıda dokuz sofu daha sıradaydı. Her biri ötekini yakalamaya gelmiş.',
        ],
        [
          '“Bu âşıklar otudur, yemez verme her tata” de, kapat',
          { h: 2, t: 1 },
          'Kapının ardında uzun süre nefes sesi duyuldu. Gitmedi, girmedi. O da bir makam.',
        ],
      ],
    ),
  );
  // Cihan sevdaları muhtasar oldu
  KARTLAR.yol.push(
    k(
      'w_kosk',
      'Viran köşk',
      'Yol kenarında çatısı çökmüş bir köşk. Havuzunda kurbağa, tahtında ısırgan. Duvarda biri kömürle yazmış: “Kanı şol köşkler saraylar yapanlar.” Bir bekçi hâlâ bekliyor. “Kimi?” diyorsun. “Maaşı kesmediler,” diyor.',
      [
        [
          'Tahta otur, ferman ver',
          ['dil', 8],
          { k: 2, h: 2, g: 1 },
          '“Kurbağalar havuzda kalsın,” dedin. Bekçi yazdı. Bu memlekette uyulan tek ferman budur.',
          { k: 1 },
          'Isırgan seninle aynı fikirde değildi.',
        ],
        [
          'Altına kendi dizeni yaz',
          { h: 2, t: 1 },
          '“Viran oldu,” yazdın, “ev oldu.” Ertesi yıl içinde iki aile oturuyordu.',
        ],
        [
          'Taşlarını köye taşı',
          { T: 3, o: 2, G: 1 },
          'Saray üç evin, bir çeşmenin, bir fırının içinde yaşıyor şimdi. Bekçi fırını bekliyor, sıcakmış.',
        ],
      ],
    ),
  );
  KARTLAR.kasaba.push(
    k(
      'w_zahid',
      'Taylasanın ağırlığı',
      'Kuşluk vakti bir zahid, taylasanı omzundan yere kadar. Arkasından bir çocuk ucunu tutuyor, çamura değmesin diye. Dilenci el uzatınca zahid çocuğa dönüyor: “Ucunu kaldır.” Bölüğünden biri dizeyi söylüyor: “O zahid kim cihana verdi gönlün.”',
      [
        [
          'Çocuğun yerine taylasanı sen tut',
          ['cezbe', 7],
          { h: 2, k: 1, o: 1 },
          'Yürüdünüz, sen durdun. Kumaş uzadı, zahid hafifledi. Dönüp baktığında omzu boştu, yüzü yirmi yıl gençti.',
          { k: 2 },
          '“Eteğimi çekiyor!” diye bağırdı. Çocuk sana göz kırptı.',
        ],
        [
          'Dizeyi tamamla: “Özü har, taylasanı efsar oldu”',
          ['cesaret', 8],
          { g: 2, k: 2, h: 1 },
          'Çarşı bir an sustu, sonra eşekler anırdı. Kimse eşeklere kızamadı.',
          { s: 2, k: 1 },
          '“Bana eşek dedi!” diye kadıya gitti. Kadı şiiri sordu, vezni beğendi, yine de yazdı.',
        ],
        [
          'Dilenciye taylasandan bir kese biç',
          { o: 2, A: 1 },
          'Bir karıştan üç kese çıktı. Zahid fark etmedi, dilenci etti: içi ipekmiş.',
        ],
      ],
    ),
  );
  OZEL.w_mal = k(
    'w_mal',
    'Ağır heybe',
    'Heyben yürürken seni geriye çekiyor. Gece bir gıcırtı: heybenin içinde küçük bir saray kurulmuş, pencereleri ışıklı. Kapısında sen varsın, kaşın gözün yerinde, sırtında kürk. “Cihanı terk eden gerçek er oldu,” diyor o. “Beni ne zaman terk edeceksin?”',
    [
      [
        'Heybeyi ilk köyün ortasına boşalt',
        { A: -4, K: -3, T: -3, D: -3, o: 4, h: 3 },
        'Dağılan her parça hafif bir ses çıkardı, kapanan bir pencere gibi. En son kürklü olan gitti, üşüyerek.',
      ],
      ['“Biraz daha kal, zaviye yapacağım”', { t: 1, h: -1 }, '“Ben de öyle demiştim,” dedi. Işıkları söndürmedi.'],
      [
        'Küçük saraya misafir ol',
        ['cezbe', 9],
        { h: 4, n: 1 },
        'İçerisi boştu. Bütün odalar kapıydı. Çıktığında heyben doluydu ama senin değildi, taşıyordun yalnız.',
        { h: 1, s: 1 },
        'Kapı arkandan kapandı. Sabah birisi heybeni açtı, seni çıkardı.',
      ],
    ],
  );
  // Beni gör ki ne sırram
  const d = (id, kapi, b, x, c, n, ek = {}) => ({ id, kapi, b, x, c, n, dus: 1, ...ek });
  KARTLAR.ruya.push(
    d(
      'd_dukkan',
      'Kepengi yarı açık bir dükkân',
      'Dükkâna gelen meta',
      'Çölde bir dükkân. Rafta bir geyik postu, bir harf, bir avuç su, bir kral, bir karınca. Hepsinin üstünde aynı etiket: senin adın. Tezgâhtar arkası dönük: “Vücûdum dükkâna benzer, metâ’um dükkâna geldüm.” Dönünce yüzü aynaymış.',
      [
        [
          'Kendini satın al',
          ['dil', 8],
          { h: 2, n: 1 },
          '“Kaça?” dedin. “Neyin varsa,” dedi. Verdin. Paranın üstünü bütün dünya olarak verdi, cebin almadı.',
          { k: 1, h: 1 },
          'Pazarlık ettin. Kendini pahalı buldun, bu da bir bilgi.',
        ],
        ['Karıncayı seç', { h: 2, o: 1 }, 'Eve kadar o seni taşıdı. Yolda üç kere mola verdi, üçünde de seni saymış.'],
        [
          'Kepengi sonuna kadar aç',
          { y: 1, k: 1, h: 1 },
          'Güneş vurunca raflar boşaldı. “Tolu her mekâna geldüm,” dedi ayna. Çöl artık ıssız değildi.',
        ],
      ],
      KY,
    ),
  );
  // VAHDETNÂME: üç durak, yalnız Hâli yüksek olana, sırayla
  KARTLAR.vahdet = [
    d(
      'd_har1',
      'Lacivert ceketli, kasketli bir adam',
      'Daha cihan yok iken',
      'Kumun ortasında tahta bir masa, masada bir mürekkep hokkası. Lacivert ceketli bir adam yazıyor, düğmelerinde çapalar. “Ben Harâbî,” diyor. “Senden üç buçuk asır sonrayım, ama bu masada saat yok.” Kâğıdı çeviriyor: “Daha Allah ile cihan yok iken, biz ânı var edip ilan eyledik.” Boş sandalyeyi gösteriyor: “Misafir gelecek.”',
      [
        [
          'Sandalyeyi düzelt, misafiri bekle',
          { h: 3, n: 1 },
          'Kimse gelmedi. Sandalye doldu. Harâbî yazdı: “Hanemize aldık, mihman eyledik.” Kalemi sana uzattı, elin zaten yazıyordu.',
        ],
        [
          '“Biz dediğin kim?”',
          ['cezbe', 8],
          { h: 4 },
          '“Şu soruyu soran,” dedi, “duyan, bir de aradaki sessizlik.” Üçünü saydın, bir çıktı.',
          { h: 2 },
          '“Sen sorunca ikiye bölündü,” dedi. “Zararı yok, birleşir.”',
        ],
        [
          '“Bunu söyleyeni asarlar”',
          { h: 2, g: 1, k: 1 },
          '“Bizim zamanda sürerler,” dedi, “ilerledik.” İkiniz de güldünüz. Gülüş kâğıtta bir leke oldu, en doğru mısra o.',
        ],
      ],
      HR,
    ),
    d(
      'd_har2',
      'Kıldan ince bir köprü',
      'Laf ateşi',
      'Aşağıda alevler. Yaklaşınca anlıyorsun: alevler sözcüklerden yapılmış, “yanarsın”, “yanacaksın”, “yanmalısın”. Üstünde kıldan bir köprü. Harâbî kasketini çıkarmış, kılı parmağıyla tartıyor. “Bunca kalabalık bundan mı geçecek?” diyor. “Mimarı kimse, hiç kalabalık görmemiş.”',
      [
        [
          'Alevden bir kelime al, ağzına at',
          ['cezbe', 8],
          { h: 3, k: 1 },
          'Acı değildi, tatsızdı. Yutunca bir şey söylemek istemedin. Aşağısı bir kelime karardı.',
          { h: 1, k: 2 },
          'Dilin yandı. Laf ateşinin de lafı ateş.',
        ],
        [
          'Kılı çöz, kemençeye tel yap',
          ['dil', 8],
          { h: 3, t: 1, y: 1 },
          'Bir ses çıktı. Karşıya sesle geçtiler, ağır olanlar bile. En son köprünün bekçisi geçti.',
          { h: 2 },
          'Kıl koptu. Kimse düşmedi. Düşülecek bir yer yokmuş, bunu böyle öğrendiler.',
        ],
        [
          'Ateşin başında çorba pişir',
          { o: 2, r: 2, h: 1 },
          'Kaynadı, çünkü çok konuşuluyordu. “İşte işe yaradı,” dedi Harâbî, kaşığını çıkardı.',
        ],
      ],
      HR,
    ),
    d(
      'd_har3',
      'Bir gemi, bir deve, bir gömlek, bir balık',
      'Kafile',
      'Kıyısı olmayan bir kıyıda bir kafile. Bir ihtiyar gemi çakıyor, bir deve kayadan yarı çıkmış, bir gömlek kendi başına yürüyor kokusuyla, bir balık ağzını açmış, içinde ışık yanıyor. Hepsi dönüp bakıyor. Hepsinin yüzü seninki. Harâbî son satırı yazmadan duruyor: “Bunu sen söyle.”',
      [
        [
          '“Biz”',
          { h: 5, n: 2 },
          'Tek kelime yetti. Kafile sana doğru yürüdü, kimse çarpmadı, yer çoktu. Uyandığında kâğıt avucundaydı, yazısı seninkiydi, tarihi daha gelmemişti.',
        ],
        [
          '“Her nereye baksan”',
          ['cezbe', 9],
          { h: 4, e: 'Harâbî’nin kâğıdı' },
          '“Hakk-ı mutlaktır,” diye bitirdi taş, balık, gömlek, sen. Kâğıdı katladı, koynuna koydu: “Ben daha doğmadım, sen sakla.”',
          { h: 3, e: 'Harâbî’nin kâğıdı' },
          'Sesin titredi, gemi tamamladı. Kâğıdı yine de verdi: “Titreyen yeri en iyisi.”',
        ],
        [
          'Hiçbir şey söyleme, gemiye bir çivi çak',
          { h: 3, o: 2, D: 1 },
          'İhtiyar ustaya bir çivi verdin. “Kaç kişiyiz?” dedi. “Bir,” dedin. “O zaman büyük yapalım,” dedi.',
        ],
      ],
      HR,
    ),
  ];
  Object.assign(DUS_IK, {
    d_dukkan:
      '<path d="M8 60V24h48v36z" fill="#8f5530" stroke="#ffc46a" stroke-width="2"/><path d="M4 26l6-14h44l6 14z" fill="#c9463a" stroke="#ffc46a" stroke-width="2"/><ellipse cx="32" cy="42" rx="10" ry="13" fill="#cfe9ea" stroke="#ffe3a0" stroke-width="2.500"/>',
    d_har1:
      '<path d="M10 58h44M16 58V44h32v14" stroke="#c98a4a" stroke-width="4" fill="none"/><path d="M20 44q-2-22 12-24 14 2 12 24z" fill="#1f3f73" stroke="#ffc46a" stroke-width="2"/><circle cx="32" cy="15" r="8" fill="#e3b48c" stroke="#ffc46a" stroke-width="2"/><path d="M22 12q10-12 20 0l4 2H22z" fill="#1f3f73" stroke="#ffc46a" stroke-width="1.500"/><path d="M29 28h6M29 34h6" stroke="#ffd76a" stroke-width="2.500"/>',
    d_har2:
      '<path d="M4 26q28-14 56 0" stroke="#ffe3a0" stroke-width="1.500" fill="none"/><path d="M12 60q-8-14 4-24 2 8 6 8 0-12 8-16 0 10 6 12 2-6 6-8 12 12 6 28z" fill="#e8502a" stroke="#ffc46a" stroke-width="2"/><path d="M26 60q-4-8 4-14 6 6 2 14z" fill="#ffe08a"/>',
    d_har3:
      '<path d="M6 42h52q-4 16-14 16H20Q10 58 6 42z" fill="#8f5530" stroke="#ffc46a" stroke-width="2"/><path d="M32 42V8M34 10q18 8 14 26-8-4-14-2zM30 12Q14 20 16 36q8-4 14-2z" fill="#efe4d2" stroke="#ffc46a" stroke-width="2"/>',
  });
  GAH.push(
    'Yalunuz insânı sanma, tolu her mekâna geldüm.',
    'Bu insân tonudur nişân, bu nişânı görür gören.',
    'Cânum ben uş seyrân idüp sûret-i insâna geldüm.',
  );
  SONLAR.beka[1] +=
    ' Son nefesinde bir çocuk eğilip dinledi. “Tolu her mekâna geldüm,” demişsin. Çocuk etrafına baktı, sahiden doluydu.';
  ESYALAR['Harâbî’nin kâğıdı'] = [
    'koyun',
    'Cezbe +1, Dil +1. Düşte Hâl 1 fazla',
    'Tarihi henüz gelmemiş bir kâğıt. Mürekkebi hâlâ yaş.',
    '<path d="M9 6h26l5 6v30H9z" fill="#f6ecd2" stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round"/><path d="M35 6v7h5" fill="none" stroke="#2a1a18" stroke-width="2"/><path d="M15 17h18M15 23h18M15 29h12" stroke="#1f3f73" stroke-width="2.200"/><path d="M30 38l12-20 4 3-12 19-5 2z" fill="#1f3f73" stroke="#2a1a18" stroke-width="1.800"/>',
    { cezbe: 1, dil: 1 },
  ];

  // MEVSİM OLAYLARI. l: hangi devirde
  const m = (id, l, b, x, c, n = N) => ({ id, l: [l], b, x, c, n, mev: 1 });
  KARTLAR.mevsim = [
    m(
      'mk_tipi',
      1,
      'Tipinin içindeki kapı',
      'Kar yan yan yağıyor. Göz gözü görmüyor, ama bir kapı görünüyor: duvarı yok, evi yok, yalnız kapı. Altından ışık sızıyor.',
      [
        [
          'Çal, bekle',
          ['cezbe', 8],
          { h: 3, r: 1 },
          '“Geç, üşütme,” dedi bir ses. Girdin, öbür taraftan çıktın. Tipi dinmişti, cebinde sıcak bir ekmek vardı.',
          { h: 1, r: -1 },
          'Kimse açmadı. Ama sırtını dayadın, kapı rüzgârı kesti.',
        ],
        [
          'Kapıyı sök, sırtına al',
          { K: 2, k: 1 },
          'Bir köye vardın, evi olup kapısı olmayan bir kadın buldun. Tam oturdu.',
        ],
      ],
    ),
    m(
      'mk_ocak',
      1,
      'Bir çıra, yedi ev',
      'Köyde odun bitmiş. Yedi ev, bir ocağın başına toplanmış. Herkes masal anlatıyor, sıra sana geldi. Dışarıda kurt da dinliyor.',
      [
        [
          'Bitmeyen bir masal anlat',
          ['dil', 8],
          { o: 2, h: 1, G: 2 },
          'Bahara kadar sürdü. “Sonunda ne oldu?” diye soran çocuk o arada büyüdü.',
          { h: 1, k: 1 },
          'Uyudular. Kurt sonunu bekledi, sabaha kadar.',
        ],
        [
          'Heybendeki keresteyi ocağa at',
          { K: -1, o: 2, h: 1, G: 1 },
          'Alev yükselince yedi evin gölgesi birbirine karıştı. Kimin gölgesi kimin, ayırmadılar.',
        ],
        ['Kurda yer aç', { h: 2, k: 1 }, 'Girdi, dolandı, ayağının dibine yattı. O gece en iyi o dinledi.'],
      ],
    ),
    m(
      'mk_hizir',
      1,
      'Kapıdaki un',
      'Kışın dibi. Köylü kapısının eşiğine un elemiş, düzlemiş. “Hızır bu gece geçerse iz bırakır,” diyor. “Atının izi çıkan eve bereket gelir.” Bir evin eşiğinde un yok, çünkü unu yok.',
      [
        ['Kendi rızkını o eşiğe ele', { r: -2, o: 2, h: 3 }, 'Sabah o eşikte bir nal izi vardı. Yalnız o eşikte.'],
        [
          'Gece bütün eşiklere iz bas',
          ['cesaret', 7],
          { h: 1, G: 2, k: 1 },
          'Köy sevinçten ağladı. Sen parmak uçlarındaki unu yaladın, tatlıydı. Bir eşikte senin basmadığın bir iz daha vardı.',
          { k: 2, h: 1 },
          'Yakalandın. “Hızır kel miydi?” dedi bir nine. “Belki,” dedi öbürü, unu düzeltti.',
        ],
      ],
      'Hızır orucu ve cemi günlerinde un ya da kavut serilip iz beklenmesi Alevi geleneğinde yaşayan bir âdettir. Kişiler kurmacadır.',
    ),
    m(
      'mk_kurt',
      1,
      'Buzun altındaki ses',
      'Göl donmuş. Çocuklar kayıyor. Buzun altından bir vuruş geliyor: tık, tık. Herkes duyuyor, kimse söylemiyor.',
      [
        [
          'Sen de üstten vur',
          ['cezbe', 8],
          { h: 3, n: 1 },
          'Tık, tık. Cevap geldi, bu kez üç. Bahara kadar konuştunuz. Bahar gelince balıklar seni tanıdı.',
          { r: -1, h: 1 },
          'Buz çatladı, ıslandın. Alttaki bir an sustu, sonra gülüyor gibiydi.',
        ],
        [
          'Balıkçılara delik açtır',
          { r: 2, o: 1 },
          'Köy balık yedi. Son balığı geri bıraktılar, biri “selam söyle” dedi.',
        ],
      ],
    ),
    m(
      'mb_hidrellez',
      2,
      'Gül ağacının altı',
      'Hıdrellez sabahı. Kadınlar gül ağacının dibine dileklerini çiziyor: ev, beşik, inek. Bir kız çocuğu yalnızca bir çizgi çekmiş. “Bu ne?” “Yol,” diyor.',
      [
        [
          'Çizgiyi uzat',
          { h: 2, n: 2 },
          'Köyün çıkışına kadar çizdin. Yıllar sonra o yoldan bir kız geçecek, sırtında heybe, kaşı yok.',
        ],
        [
          'Beyin ambarını çiz, üstünü çiz',
          ['cesaret', 8],
          { g: 2, o: 1, is: 1 },
          'Kadınlar gülmemek için yazmalarını ısırdı. O gece ambarın kilidi paslanmış, kendiliğinden.',
          { s: 2, g: 1 },
          'Kâhyanın karısı da oradaymış. O da çizmiş, aynı şeyi.',
        ],
        ['Ateşin üstünden atla', { h: 1, k: 1, da: -2 }, 'Etek tutuştu, eteğin yoktu. Alkışladılar.'],
      ],
      'Hıdrellez’de gül ağacının dibine dilek çizmek ve ateşten atlamak Anadolu’da yaygın bir bahar âdetidir. Kişiler kurmacadır.',
    ),
    m(
      'mb_sel',
      2,
      'Suyun getirdikleri',
      'Karlar bir gecede erimiş, ırmak kapıyı çalıyor. Suyun üstünde bir beşik, bir kaz, bir de beyin sınır taşı yüzüyor. Taş nasıl yüzüyor, bunu sormaya kimsenin vakti yok.',
      [
        [
          'Beşiğe atıl',
          ['cesaret', 8],
          { h: 2, y: 1, G: 2 },
          'Beşikte bir kedi vardı, üç yavrusuyla. Köy yine de seni omzunda taşıdı.',
          { r: -2, G: 1 },
          'Su seni aldı, bir dirsekte bıraktı. Beşik senden önce varmıştı.',
        ],
        [
          'Sınır taşını yakala, dibe bırak',
          { o: 3, s: 1 },
          'Su çekilince tarlanın nerede bittiğini kimse bulamadı. Bitmiyormuş.',
        ],
        ['Kazı kurtar', { k: 1, h: 1, A: 1 }, 'Kaz sana baktı. Bir yerden tanışıyordunuz.'],
      ],
    ),
    m(
      'mb_goc',
      2,
      'Yayla göçü',
      'Develer süslü, çanlar takılmış, oba yaylaya çıkıyor. En önde bir nine, en arkada bir bac memuru, koyun sayıyor. Sürü o saydıkça değişiyor.',
      [
        [
          'Koyunların arasına gir, mele',
          ['cezbe', 7],
          { k: 2, o: 1, h: 1 },
          'Memur seni de saydı. Defterde o yıl “bir re’s, tüysüz” yazar.',
          { k: 1, s: 1 },
          '“Bu fazla,” dedi memur. Oba “hayır, tam,” dedi.',
        ],
        [
          'Göçle yürü, yükün ucundan tut',
          { r: 2, y: 1, G: 1 },
          'Yayla görününce herkes sustu. Bu sessizlik için vergi yoktu.',
        ],
        [
          'Memura yolu göster, öteki yolu',
          { s: 1, o: 2, tf: -1 },
          'Üç gün sonra bir taşın üstünde buldular, defteri kapalı, yüzü ilk kez güneşte.',
        ],
      ],
    ),
    m(
      'mb_leylek',
      2,
      'Leyleğin mahkemesi',
      'Minarede leylekler toplanmış, bir tanesini ortaya almışlar, gagalarını takırdatıyorlar. Köylü: “Mahkeme,” diyor. “Biri yolda ötekini bırakmış.” Kadı da aşağıdan bakıyor, not alıyor.',
      [
        [
          'Sanık leyleğe avukat ol',
          ['dil', 8],
          { h: 2, k: 2, y: 1 },
          'Kollarını çırptın, takırdadın. Heyet uzun düşündü, ortadakine bir çöp uzattılar. Yuvaya konacak yer var demek.',
          { k: 2 },
          'Takırdaman yabancı şiveliydi. Yine de dinlediler, nezaketen.',
        ],
        [
          'Kadıya dön: “Bak, rüşvetsiz”',
          { g: 1, o: 1, s: 1 },
          'Kadı kalemi bıraktı. Leyleklerin arasında cebi olan yoktu.',
        ],
      ],
    ),
    m(
      'mg_osur',
      3,
      'Harmandaki kürek',
      'Harman yeri altın. Öşürcü küreğini saplıyor: “Onda bir.” Kürek öyle büyük ki onda bir üçte bir ediyor. Köylü küreğe bakıyor, küreği yapan marangoz da köylüden.',
      [
        [
          'Marangoza göz kırp: “Sapı uzasın, ağzı daralsın”',
          ['dil', 8],
          { o: 3, r: 1 },
          'Ertesi yıl kürek kaşığa dönmüştü. Öşürcü kolunun yorulduğunu sandı.',
          { o: 1, s: 1 },
          'Marangoz anlamadı, daha büyüğünü yaptı. Ama ağırdı, öşürcü kaldıramadı.',
        ],
        [
          'Buğdayın içine yat, seni de ölçsün',
          { k: 2, h: 2, o: 1 },
          '“Bu ne?” “Mahsul,” dedin. Onda birini almak istedi, neresini alacağını bilemedi.',
        ],
        [
          'Gece harmanı rüzgâra say',
          { g: 1, o: 2, s: 2 },
          'Sabah yarısı yoktu. Rüzgâr almış. Rüzgârın sırtı ağrıyordu, yedi kişiydi.',
        ],
      ],
      'Öşür, üründen alınan vergiydi; adı onda bir demektir ama oranı yöreye göre değişir, çoğu yerde daha yüksekti. Kişiler kurmacadır.',
    ),
    m(
      'mg_yaprak',
      3,
      'Düşen yaprakların imzası',
      'Çınar yaprak döküyor. Kâtip altında oturmuş, her düşen yaprağı deftere yazıyor. “Emir var,” diyor, “mülk azalırsa bildireceğiz.” On bin sekiz yüz doksan ikinci yaprak kucağına düştü, ağlamaklı.',
      [
        [
          'Ağacı salla',
          { k: 1, h: 2, tf: -1 },
          'Yirmi bin yaprak birden. Kalem durdu, omuzları indi. “Bitti,” dedi, “hepsi düştü.” Güldü, yaprakların içine yattı.',
        ],
        [
          'Yanına otur, yaprak yerine say: “Hû, hû, hû”',
          ['cezbe', 7],
          { h: 3, t: 1 },
          'Üç bininci Hû’da kâtip defteri ters tutuyordu. Tam o sırada okunur oldu.',
          { h: 1 },
          'Sayıyı şaşırdınız, baştan başladı. Senden nefret etmedi, bu da bir şey.',
        ],
      ],
    ),
    m(
      'mg_cebelu',
      3,
      'Güz seferi',
      'Davul. Sipahi köyden adam topluyor: her beş bin akçeye bir zırhlı. Zırh bir tane, giyecek oğlan üç tane. Üçü de ayaklarına bakıyor. Anaları sana.',
      [
        [
          'Zırhı sen giy, dans et',
          ['cezbe', 8],
          { k: 3, g: 1, o: 2 },
          'Sefer davulu oyun havası oldu. Sipahi bile ayağını tuttu, tutamadı. O gün kimse yazılmadı.',
          { s: 2, o: 1 },
          'Zırh dardı, sıkıştın. Üç demirci uğraştı, akşam oldu, sefer yürüdü, oğlanlar kaldı.',
        ],
        [
          'Oğlanları dağa yolla',
          ['cesaret', 8],
          { g: 3, is: 1, s: 1 },
          'Sipahi saydı: sıfır. Zırhı boş göndermek zorunda kaldı, atın üstünde tek başına gitti, iyi de savaşmış diyorlar.',
          { s: 3, g: 1 },
          'Biri geri döndü, anasını bırakamadı. Onu aldılar.',
        ],
        ['Zırhı eritip kazan döktür', { o: 2, D: 1, s: 1 }, 'O kazan kırk yıl kaynadı. Hiçbir sefer o kadar sürmedi.'],
      ],
      'Timarlı sipahi gelirine göre yanında zırhlı asker (cebelü) götürmek zorundaydı. Köyden böyle toplanması oyunun kurmacasıdır.',
    ),
    m(
      'mg_bag',
      3,
      'Son üzüm',
      'Bağ bozulmuş, asmada tek bir salkım kalmış. “Onu kuşlara bırakırız,” diyor bağcı. Beyin adamı merdiven getirmiş: “Kuşların tapusu var mı?”',
      [
        [
          'Salkımın altında kuş gibi öt',
          ['cezbe', 7],
          { k: 2, h: 2, G: 1 },
          'Bir serçe geldi, sonra bin. Merdiven bembeyaz oldu. Beyin adamı da.',
          { k: 1, h: 1 },
          'Kuşlar gelmedi, komşular geldi. Onlar da ötüyordu.',
        ],
        [
          'Merdiveni al, komşu bağa ver',
          { o: 2, K: 1 },
          'Tapu yukarıda kaldı, adam aşağıda. Üzüm ballandı, güz uzadı.',
        ],
      ],
    ),
  ];
}

// HAFİYE: bıraktığın iz birkaç durak sonra adam olup karşına çıkar. {iz} tutmayan olayın adı, {yer} olduğu durak
{
  const N =
    'Hafiye, kâğıdı ve sözleri oyunun kurgusudur. Gezgin dervişlerin on altıncı yüzyılda gözetlendiği, teftiş edildiği ise mühimme kayıtlarından bilinir.';
  KARTLAR.hafiye = [
    {
      id: 'hf_iz',
      b: 'Üç gündür arkandaki',
      x: 'Adam saklanmayı bırakmış, yanında yürüyor. Elinde bir kâğıt: “{iz}. {yer}.” Altı boş. “Benim işim izlemek,” diyor, “ama ayağım su topladı.”',
      n: N,
      c: [
        [
          'Ayağını yıka, sofraya oturt',
          { r: -1, s: -2, h: 1 },
          'Su kirlendi, adam temizlendi. Kâğıda “ayak yıkar” yazdı, daha ne yazacağını bilemedi.',
        ],
        [
          '“Boş yeri ben söyleyeyim, sen yaz”',
          ['dil', 8],
          { s: -3, k: 1 },
          'Dört sayfa yazdırdın. Dördünde de kendisi vardı. Kâğıdı katladı, adresini unuttu.',
          { s: 2 },
          'Yazdı, hem de güzel yazdı. Kadı ilk defa bir raporu sonuna kadar okudu.',
        ],
        [
          'Koş',
          ['cesaret', 7],
          { s: -1, g: 1 },
          'Koştun, dağ da seninle koştu. Arkanda biri “bari yavaş” diye bağırıyordu.',
          { s: 2, k: 1 },
          'Ayağı su toplayan oymuş, ama nefesi kesilen sen oldun.',
        ],
      ],
    },
    {
      id: 'hf_kilik',
      b: 'Senin kılığında biri',
      x: 'Yola yeni bir derviş katılmış: post var, tavk var, saç yok. Kaşının yeri hâlâ kanıyor. “{yer} tarafından geliyorum,” diyor, “oradaki iş için.” Hangi iş, demiyor: “{iz}.” Dört vuruşu bugün olmuş, görev icabı.',
      n: N,
      c: [
        ['Kaşına merhem sür, geri yolla', { r: -1, s: -2, G: 1 }, '“Acıyacağını söylemediler,” dedi. Söylemezler.'],
        [
          'Meclise oturt, ortaya al, sahiden döndür',
          ['cezbe', 9],
          { y: 2, s: -2, h: 2 },
          'Gece yarısı kâğıdını ateşe kendi attı. Sabah halkada bir kişi fazlaydı, devlette bir kişi eksik.',
          { s: 2, k: 1 },
          'Döndü, kustu, hepsini yazdı.',
        ],
        [
          'Hiçbir şey sorma, yanında yürüsün',
          { h: 2, s: 1 },
          'İki gün sustunuz. Üçüncü gün o konuştu, sen dinledin. Kimin kimi izlediği karıştı.',
        ],
      ],
    },
    {
      id: 'hf_kagit',
      b: 'Uyuyan kâğıt',
      x: 'Adam ocağın başında uyuyakalmış, kâğıdı göğsünde açık. “{iz}, {yer}.” Altında yedi satır daha var, hepsi sen. Birinde güzel güldüğün yazıyor.',
      n: N,
      c: [
        [
          'Satırları oku',
          ['dil', 7],
          { h: 2, s: -1 },
          'Seni bu kadar dikkatle kimse seyretmemişti. Kendini ilk defa dışarıdan gördün, tanımadın.',
          { s: 2 },
          'Sesli okumuşsun. Gözünü açtı, bir satır daha ekledi.',
        ],
        [
          'Kâğıdı ye',
          ['cesaret', 8],
          { s: -3, k: 1 },
          'Mürekkep acıydı, sen tatlıydın. Adam uyandı, ağzına baktı, bir şey diyemedi.',
          { s: 1, k: 2 },
          'Yarısı boğazında kaldı. Öteki yarısı onun elinde.',
        ],
        [
          'Altına adını yaz, bırak',
          { h: 2, k: 1, s: 1 },
          'Sekizinci satır senin. “Hepsi doğru,” yazdın, “bir tek ben yokum.”',
        ],
      ],
    },
    {
      id: 'hf_yevmiye',
      b: 'Dört akçe yevmiye',
      x: '“Günlüğüm dört akçe,” diyor hafiye. Kâğıdında “{iz}, {yer}” yazılı. “Seni yakalarsam iş bitiyor, evde beş boğaz var. Yakalamazsam işten atıyorlar.” Hesabı yere çizmiş, içinden çıkamıyor.',
      n: N,
      c: [
        [
          '“Öyleyse yavaş yürü”',
          { s: -1, o: 1 },
          'Kırk günlük iş çıkardı kendine. İkiniz de geç kaldınız, ikiniz de doydunuz.',
        ],
        [
          '“Seni kim izliyor?”',
          ['dil', 8],
          { o: 3, s: -2, m: 1 },
          'Durdu, arkasına baktı. Sahiden biri vardı, onun da günlüğü üç akçeymiş. Üçünüz oturdunuz.',
          { s: 2 },
          '“Kimse,” dedi, sesi titredi, sonra bunu da yazdı.',
        ],
        [
          'Onu alıp kâhyanın kapısına git, yevmiyesini iste',
          ['cesaret', 9],
          { g: 2, o: 2, is: 1 },
          'Kâhya parayı pencereden attı. Hafiye topladı, saydı, kâğıdı kâhyaya bıraktı.',
          { s: 3 },
          'Kâhya ikinizi de yazdırdı. Şimdi onun arkasında da biri var.',
        ],
      ],
    },
  ];
}
