// HATIRA: yolun hatırladıkları. Dört iş bir arada:
//  1. Zindan bölümü: ilk yakalanış oyunu bitirmez, bedelli bir kaçış başlar (Marifet kapısında yalnız ilk dört yıl, Hakikat kapısında yine son)
//  2. Geri dönen kararlar: bir devir ya da bir diyar sonra, seçtiğin şeyin sonucu karşına çıkar
//  3. Niyet: her devrin başında tutulan bir söz
//  4. Çatışan yoldaşlar: ikisi zıt şey ister, birini seçersin
// Kartlar burada, kuralların oyuna bağlandığı yerler oyun.js içinde (HATIRA. ile başlayanlar).
// Ek etkiler: zk duvarın öbür yanıyla tanıştırır, eg eğeyi verir, nyt niyet tutturur. c.kos: seçim yalnız koşulu varsa görünür
{
  let u = null; // oyun.js bağlar: {uygula, etkiYaz, S}
  // Oyunun durumu oyun.js içinde kapalı, buradan her zaman güncel olanı görünür
  const S = new Proxy({}, { get: (_, a) => u?.S[a], set: (_, a, v) => ((u.S[a] = v), true) });
  const N = 'Bu sahne kurmacadır.',
    kos = (f, c) => ((c.kos = f), c);
  // ——— 1. ZİNDAN ———
  const zk = (id, b, x, c, kd = '-') => ({
    id,
    b,
    x,
    c,
    kd,
    n: 'Uygunsuz görülen dervişlerin tutuklanıp sorguya çekildiği, kimisinin sürüldüğü arşiv belgelerinde geçer. Bu kale ve bu kaçış kurmacadır.',
    ozl: 1,
    zn: 1,
    yr: 'zindan',
  });
  KARTLAR.zindan = [
    zk(
      'zn_oda',
      'Taş oda',
      'Kapı arkandan kapandı. Avuç içi kadar bir pencere var, içinde tek bir yıldız. Az sonra duvarın öbür yanından biri vuruyor: iki uzun, bir kısa. Nefir gibi.',
      [
        [
          'Sen de vur: iki uzun, bir kısa',
          { h: 1, zk: 1 },
          'Bir süre ses çıkmadı. Sonra vuruşlar başka bir havaya geçti. Sabaha kadar konuştunuz, tek kelime etmeden.',
        ],
        [
          'Postunu ser, burayı çilehane say',
          { h: 2 },
          'Kapı kilitliydi. Çilehanenin kapısı da kilitli olur, yalnız anahtar içeride durur.',
        ],
        [
          'Gardiyanı güldür',
          ['cezbe', 7],
          { r: 2, k: 1 },
          'Yıldıza horoz gibi öttün. Gardiyan güldü, güldüğüne utandı, utancını bir tas çorbayla örttü.',
          { k: 1 },
          'Gülmedi. Ama öteki gardiyana anlattı, o güldü.',
        ],
      ],
    ),
    zk(
      'zn_kuyu',
      'Aşağıdaki kat',
      'Seni merdivenden indirdiler, indirdiler, merdiven bitti, bir de iple sarkıttılar. Karanlıkta bir ses: “Hoş geldin. Yer dar ama kira yok.” Ses duvarın arkasından geliyor.',
      [
        [
          '“Kaç yıldır buradasın?”',
          { h: 1, zk: 1 },
          '“Saymayı bıraktım,” dedi. “Sayınca uzuyor.” Bir taşı yerinden oynattı, aradan iki parmağını uzattı. Tuttun.',
        ],
        [
          'Karanlığa bir dize söyle',
          ['dil', 7],
          { h: 2, n: 1 },
          'Kuyu dizeyi üç kere geri verdi. Üçüncüsü seninkinden iyiydi.',
          { h: 1 },
          'Dizenin sonu gelmedi. Karanlık bekledi, sen bekledin.',
        ],
        [
          'Duvarı el yordamıyla gez',
          { eg: 1 },
          'Bir köşede eski bir mahpusun sakladığı bir şey buldun. Paslı bir eğe. Yanına çizikler atmış, saymadın.',
        ],
      ],
    ),
    zk(
      'zn_sorgu',
      'Kâtibin sorusu',
      'Seni yukarı çıkardılar. Kâtip kalemi hokkaya batırdı: “Bölüğünde kimler var? Adlarını söyle, işin kolaylaşsın.” Arkasında bir muhafız esniyor. Masada bir tabak üzüm duruyor.',
      [
        [
          'Kırk ad say, hepsi ağaç adı olsun',
          ['dil', 7],
          { h: 2, k: 1 },
          'Ardıç, Meşe, Alıç, Ahlat. Kâtip dördüncü sayfada durdu. “Bunların hepsi derviş mi?” “Hepsi ayakta ibadet eder,” dedin.',
          { k: 1 },
          'Beşincide aynı ağacı iki kere saydın. Kâtip çizdi, baştan aldı.',
        ],
        [
          'Sus',
          { h: 1 },
          'Kâtip bekledi. Muhafız bekledi. Bir üzüm yedin. Kâğıda bir şey yazıldı, ama senin söylediğin bir şey değildi.',
        ],
        [
          'Bir ad ver, kurtul',
          { s: -2, h: -2, y: -1 },
          'Ad ağzından çıktı, odada kaldı. Kâtip teşekkür etti. Teşekkür ağır geldi.',
        ],
      ],
      'molla',
    ),
    zk(
      'zn_ekmek',
      'Ağır ekmek',
      'Üçüncü gün ekmek geldi. Her zamankinden ağır. Getiren kadın yüzüne bakmadan “Dışarıda soranın çok,” dedi. “Dişine dikkat et.”',
      [
        [
          'Ekmeği böl, içine bak',
          { eg: 1, r: 1 },
          'İçinden bir eğe çıktı, bir de kâğıda sarılı tuz. Hangisini kimin koyduğunu dışarıdaki sofradan bilirsin.',
        ],
        [
          'Bütün ekmeği duvardaki delikten yolla',
          { h: 2, zk: 1 },
          'Öbür yandan bir sessizlik geldi, sonra bir çatırtı. “Bunun içinde demir var,” dedi ses, ağzı dolu. “Demiri geri veriyorum, ekmeği vermiyorum.”',
        ],
        [
          'Kırıntılarını pencereye koy',
          { h: 1, n: 1 },
          'Bir serçe geldi. Kapıdan geçemeyen her şey pencereden geçiyordu.',
        ],
      ],
      'kadin',
    ),
    zk(
      'zn_gece',
      'Kapının iki yanı',
      'Gece. Gardiyan anahtarla oynuyor, uyumuyor. “Sizin gibisini çok gördüm,” diyor. “Hepsi çıkınca aynı yere gider. Neresi orası?”',
      [
        [
          '“Sen de gel, gör”',
          ['dil', 8],
          { h: 2, y: 1 },
          'Anahtara baktı. “Karım bekler,” dedi. “Ama yolu bir anlat.” Anlattın. Sabah kemerini takmayı unuttu.',
          { h: 1 },
          '“Ben zaten kapıdayım,” dedi. “Hep kapıda.”',
        ],
        [
          'Ona kaşının hikâyesini anlat',
          { h: 1, k: 1 },
          'Dört vuruşu dinledi. Sabah ayna istedi, gelen nöbetçi şaşırdı.',
        ],
        [
          'Uyumuş gibi yap, anahtarı dinle',
          { eg: 1 },
          'Hangi anahtarın hangi kapıyı açtığını sesinden öğrendin. En ağır olan en küçük kapınınmış.',
        ],
      ],
      'asker',
    ),
    zk(
      'zn_cikis',
      'Çıkış',
      'Kaçıncı gece olduğunu unuttun. Pencerede yıldız değişmiş. Dışarıdan bir at kişnedi, avluda nöbet değişiyor. Bu gece bir şey olacaksa olacak.',
      [
        kos(
          S => S.zn?.kom,
          [
            'Duvarı iki yandan aynı anda itin',
            { s: -5, h: 1, g: 1 },
            'İki uzun, bir kısa. Üçüncü vuruşta taş yerinden oynadı. Karanlıkta birbirinizi görmediniz. “Yolun açık olsun,” dedi, öbür yöne koştu.',
          ],
        ),
        kos(
          S => S.zn?.eg,
          [
            'Eğeyle parmaklığı kes',
            { s: -5, r: -1, D: 1 },
            'Dört gece sürdü. Sesi nefesinle örttün. Parmaklığın birini yanında götürdün, bir demirci onu saban yaptı.',
          ],
        ),
        [
          'Nöbet değişirken yürü, çık',
          ['cesaret', 8],
          { s: -4, g: 2, k: 1 },
          'Kimse koşmayanı durdurmaz. Kapıdaki selam bile verdi.',
          { s: -4, h: -2, r: -2 },
          'Son kapıda ayağın takıldı. Yine çıktın, ama heyben orada kaldı, biraz da derin.',
        ],
        [
          'Tövbe kâğıdına parmağını bas',
          { s: -6, h: -2, k: -2 },
          'Kâğıtta uslandığın yazıyordu. Mürekkep üç gün çıkmadı parmağından.',
        ],
        [
          'Bir yoldaşın senin yerine kalsın',
          { s: -6, h: -1, feda: 1 },
          '“Ben burada da uyurum,” dedi. Kapı kapanınca ses gelmedi. Dönüp bakamadın.',
        ],
      ],
      'asker',
    ),
  ];
  const ZN1 = ['zn_oda', 'zn_kuyu'],
    ZN2 = ['zn_sorgu', 'zn_ekmek', 'zn_gece'];

  // ——— 2. GERİ DÖNEN KARARLAR ——— kay: [ilk kart, hangi seçimler]. Zarlı seçim yalnız tuttuysa sayılır
  const h = (id, kay, b, x, c, kd) => ({ id: 'ht_' + id, kay, b, x, c, kd, n: N });
  KARTLAR.hatira = [
    h(
      'kasik',
      ['yanik', [0, 1, 2]],
      'Bakır kaşık',
      'Yol üstünde bir aşevi. Kapısında bir kız, boynunda ip, ipin ucunda bakır bir kaşık. “Bunu külden ben çıkardım,” diyor. “Sen de oradaydın. Kaşın yoktu, şimdi de yok.” İçeride sofra kurulu, bir yer boş.',
      [
        [
          'Boş yere otur',
          { r: 3, h: 1 },
          'Kimse nereden geldiğini sormadı. Kaşık elden ele dolaştı, en son sana geldi.',
        ],
        ['Bulaşığa gir, sofrayı büyüt', { o: 2, G: 1, y: 1 }, 'On iki tas yıkadın. Kız saydı: “Yarın on üç.”'],
        [
          'Yanan köyün adını sor',
          ['dil', 7],
          { h: 2, o: 1, n: 1 },
          'Söyledi. İlk defa biri o adı geçmiş zamansız söylüyordu.',
          { h: 1 },
          '“Kurunca söylerim,” dedi. Kuruyorlarmış.',
        ],
      ],
      'kiz',
    ),
    h(
      'ulak',
      ['ulak', [0]],
      'Ayağa kalkan ulak',
      'Derbentte yolu tutmuşlar, geçenin yüzüne tek tek bakıyorlar. Başlarındaki sana uzun uzun bakıyor. Kolunda eski bir yara izi var. O yarayı sen sarmıştın. “Burada kimse yok,” diyor adamlarına.',
      [
        [
          'Yok gibi geç',
          { s: -3, h: 1 },
          'Yirmi atlının ortasından yürüdün. Hepsi dağa bakıyordu. Dağ hiç bu kadar seyredilmemişti.',
        ],
        [
          'Çantasında ne var, sor',
          ['dil', 8],
          { tf: -4, s: -1 },
          'Emin’in yolunu söyledi, sonra deftere yanlış köyün adını yazdı.',
          { s: 1 },
          '“Bir iyiliğe bir iyilik,” dedi. “İkincisi asılır.”',
        ],
        [
          'Yarasına bak',
          { h: 2, G: 1 },
          'Kapanmış. “Hava dönünce sızlıyor,” dedi. “O zaman seni düşünüyorum. Biraz da sövüyorum.”',
        ],
      ],
      'asker',
    ),
    h(
      'at',
      ['ulak', [2]],
      'Atın sahibi',
      'Yaya bir adam, ayakları bezle sarılı. “Bir atım vardı,” diyor. “Mektup geç kaldı, beni kapının önüne koydular. Atı alan bir dervişmiş. Kaşsız diyorlar.” Sana bakıyor. Kaşına bakıyor.',
      [
        [
          '“Bendim” de',
          { h: 2, k: 1, r: -1 },
          'Vurmadı. Yanına oturdu, azığının yarısını istedi. Hesap kapanmadı ama ikiniz de doydunuz.',
        ],
        [
          'Bölüğe çağır',
          ['dil', 8],
          { y: 1, h: 1, o: 1 },
          '“Yayan mı?” dedi. “Yayan.” Güldü. Yolları senden iyi biliyordu.',
          { s: 2 },
          'Dinledi, kalktı, eski kapısını çalmaya gitti. Bu sefer götürecek bir haberi vardı.',
        ],
        ['Sus, yoluna git', { h: -1, s: -1 }, 'Arkandan seslenmedi. Kendi adımların kulağına nal sesi gibi geldi.'],
      ],
      'atsiz',
    ),
    h(
      'bebek',
      ['dogum', [0, 1]],
      'Adını vermişler',
      'Çeşme başında bir kadın, kucağında bir çocuk. Çocuk seni görünce basıyor çığlığı. “Tanıdı,” diyor kadın. “O gece kapıda sen vardın. Adını koyduk: {ben}.” Çocuk adının sahibine pek ısınmamış.',
      [
        ['Kucağına al', { h: 2, k: 1, G: 1 }, 'Saçsız, kaşsız yüzünü yokladı. Kendine benzetti, sustu.'],
        [
          'Kulağına bir söz söyle',
          ['dil', 7],
          { h: 2, n: 1, G: 1 },
          'Anası ne dediğini sordu. “Büyüyünce o söyler,” dedin.',
          { h: 1, G: 1 },
          'Sözü unuttun, burnundan öptün. O da bir sözdür.',
        ],
        [
          'Anasına azık bırak',
          { r: -1, G: 2, y: 1 },
          'İki köy ötede senden “bizim oğlanın adaşı” diye söz ediyorlar artık.',
        ],
      ],
      'kadin',
    ),
    h(
      'cocuk',
      ['esir', [0, 1]],
      'Kimsenin olan çocuk',
      'Bir handa atlara su taşıyan bir çocuk. Bileğinde zincir izi. “Kiminsin sen?” diyor hancı. “Kimsenin!” diye bağırıyor çocuk, keyifle. Sonra seni görüyor.',
      [
        [
          'Beraber su taşı',
          { h: 2, r: 1 },
          'Yirmi kova. Her kovada bir soru sordu. En zoru şuydu: “Kimsenin olunca akşam nereye gidilir?”',
        ],
        [
          '“Gel, bizimle yürü”',
          { y: 1, h: 1, G: 1 },
          'Geldi. Akşam ateşin başında yerini kendi seçti. İlk defa kendi seçiyordu.',
        ],
        [
          'Hancıya onu deftere yazmamasını söyle',
          ['cesaret', 8],
          { o: 2, s: -1, h: 1 },
          'Hancı kalemi bıraktı. “Zaten saymayı bilmem,” dedi.',
          { s: 2, o: 1 },
          'Yazdı. Çocuk o gece defteri atlara yedirdi.',
        ],
      ],
      'cocuk',
    ),
    h(
      'tohum',
      ['tefeci', [0, 1, 5]],
      'Dönen tohum',
      'Bir köylü önünü kesiyor, sırtında çuval. “Bezirgânın elinden kurtulan benim,” diyor. “Bu yıl ilk defa kendi tohumumu ektim. Şunu sana ayırdım. Faizi yok.”',
      [
        [
          'Çuvalı al, yolda dağıta dağıta git',
          { r: 2, o: 2 },
          'Üç konak sonra çuval boştu. Arkanda ince, yeşil bir iz kaldı.',
        ],
        ['“Bende durursa çürür. Ek”', { o: 2, G: 2, h: 1 }, 'Çuvalı yine sırtladı. Bu sefer hafif taşıyordu.'],
        [
          'Öteki borçluları sor',
          ['dil', 8],
          { o: 2, y: 2 },
          '“Şurada, burada, orada,” dedi. Akşam hepsi bir aradaydı, terazi yoktu.',
          { o: 1 },
          '“Sorma,” dedi. “Kış uzun geçti.”',
        ],
      ],
      'koylu',
    ),
    h(
      'irgat',
      ['tefeci', [2]],
      'Keşküldeki pay',
      'Bir ırgat, eskiden kendisinin olan tarlada gündelikle çalışıyor. “O gün sen de oradaydın,” diyor. “Keşkülünü uzattın, bezirgân doldurdu. Benim buğdayımdı.” Kızgın değil. Keşke kızgın olsa.',
      [
        ['Heybendekini önüne koy', { r: -2, h: 2, o: 1 }, 'Baktı, yarısını geri itti. “O kadar da değildi,” dedi.'],
        [
          'Orağı al, yanında biç',
          { o: 2, h: 1, k: 1 },
          'Akşama kadar konuşmadınız. Akşam sana bir tas ayran uzattı, konuşma oydu.',
        ],
        [
          '“Aç kalacaktım” de',
          { r: 1, h: -1 },
          '“Ben de,” dedi. Ekmeğini böldü, büyük parçayı sana verdi. Yemesi zor oldu.',
        ],
      ],
      'koylu',
    ),
    h(
      'bolukbasi',
      ['eskiya', [0, 3]],
      'Kul istemeyen bölük',
      'Dağ yolunda otuz atlı. Öndeki, dirliği alınmış o sipahi. “Dediğini yaptım,” diyor. “Kimseye kul olmadık. Şimdi bunlar bana ‘buyur beyim’ diyor. Ben ne yapacağım?”',
      [
        [
          '“İn attan, sıraya gir”',
          ['dil', 8],
          { g: 2, o: 2 },
          'İndi. Otuz kişi ne yapacağını bilemedi, sonra hepsi indi. Atlar rahatladı.',
          { g: 1, k: 1 },
          '“Yayan bey daha beter,” dedi biri arkadan. Güldüler.',
        ],
        [
          'Nöbeti de payı da kurayla dağıt',
          { o: 2, g: 1, h: 1 },
          'O gece bulaşık öndekine düştü. Uzun zamandır ilk defa iyi uyudu.',
        ],
        [
          '“Bir baş gerek. Sen ol”',
          { g: 3, s: 2, D: 1 },
          'Omuzları dikleşti. Giderken “buyur beyim” sesleri biraz daha yüksekti.',
        ],
      ],
      'sipahi',
    ),
    h(
      'tuccar',
      ['kervan', [0]],
      'Fazlası alınan',
      'Küçük bir tezgâh, üstünde tuz ve iğne. Arkasındaki adam bir zamanlar kırk devenin başındaydı. “Fazlasını aldın,” diyor. “Eksiği de peşinden gitti. Üç ay sövdüm. Sonra fark ettim, geceleri uyuyorum.”',
      [
        ['Bir gün tezgâhında dur', { r: 2, h: 1 }, 'On iğne sattın, yedisini bedavaya. Akşam hesabı yaptı, güldü.'],
        ['Helalleş', { h: 2, s: -1 }, '“Helal,” dedi. “Tuz hariç.” Bir avuç tuzu eline koydu, öyle ödeştiniz.'],
        [
          '“Bunun da fazlası var mı?”',
          ['dil', 7],
          { A: 2, k: 1, h: 1 },
          'Bir an durdu, sonra kahkahayı bastı. İki paket iğneyi fakirlere ayırdı.',
          { k: 1 },
          '“Bir daha sorarsan söverim,” dedi. Sövdü de.',
        ],
      ],
      'tuccar',
    ),
    h(
      'kazan',
      ['imece', [0]],
      'Yürüyen kazan',
      'Hiç görmediğin bir obada bir kazan kaynıyor. Kepçeyi tutan genç sayıyor: önce çocuk, sonra hasta, sonra çalışan. “Bunu kimden öğrendiniz?” diyorsun. “Eskiden beri böyle,” diyor. “Kaşsız bir ermişten kalma, yüz yıllık.”',
      [
        [
          '“Yüz yıldan da eski”',
          { h: 2, o: 1, G: 1 },
          'Genç başını salladı. Aranızda bir yalan yoktu, yalnız sayılar biraz karışıktı.',
        ],
        ['Sıraya gir', { r: 3, h: 1 }, 'Çalışandan sonra, beyden önce. Tam yerini bulmuştun.'],
        [
          '“Peki bey ne zaman yiyor?”',
          { g: 1, o: 1, k: 1 },
          '“Bey?” dedi genç. Kazanın çevresine bakındı. “Ha,” dedi, “o gelmedi bir daha.”',
        ],
      ],
      'genc,koylu',
    ),
    h(
      'kavuk',
      ['w_uyuyan', [0]],
      'İçeride uyuyan',
      'Bir pınar başında kaşsız bir adam yüzüne bakıyor. “Kadılığa gidiyordum,” diyor. “Bir sabah suda bir ışık gördüm, peşinden gittim. Meğer usturanın parıltısıymış.” Kavuğu hâlâ yanında. İçinde kuş yuvası var.',
      [
        ['Suya beraber bak', { h: 3 }, 'İki kaşsız yüz. Hangisi uyanık, su da bilemedi.'],
        ['Bölüğe çağır', { y: 1, h: 1, k: 1 }, 'Kalktı, kavuğu iki eliyle taşıdı. Kuşlar da geldi.'],
        [
          'Kavuğu bir günlüğüne iste',
          ['dil', 7],
          { s: -3, k: 1 },
          'Muhafızlar seni kadı sandı, eğildiler. İçinden bir cıvıltı geldi, daha da eğildiler.',
          { k: 1, G: 1 },
          '“Yumurta var,” dedi. Konu kapandı.',
        ],
      ],
      'abdal',
    ),
    h(
      'yenikadi',
      ['w_uyuyan', [1]],
      'Temiz insanlar',
      'Kasabaya yeni bir kadı gelmiş, sakalı göğsünde. Seni görünce ayağa kalkıyor: “Yolda bir zaviyede uyumuştum. Kavuğumu başıma bile onlar koydu. Ne temiz insanlardı!” Usturayı hiç öğrenmemiş.',
      [
        ['Yer gösterince otur', { s: -3, t: 1 }, 'Bir saat oturdun. Dışarıdaki muhafız kapıyı sana açtı, sana kapadı.'],
        [
          'Bekleyen köylünün davasını önce aldır',
          ['dil', 8],
          { o: 2, G: 1, s: -1 },
          '“Zaviye dostunun ricası,” dedi, defteri açtı. Köylü evine tarlasıyla döndü.',
          { G: 1, h: 1 },
          '“Sıra sıradır,” dedi. Haklıydı da.',
        ],
        [
          'Usturayı anlat',
          { h: 2, k: 2 },
          'Sakalını tuttu, tuttu, bırakmadı. O geceden sonra zaviyelerde sırtüstü uyuyormuş.',
        ],
      ],
      'molla',
    ),
    h(
      'ayi',
      ['ayi', [2]],
      'Sırtında kalan göz',
      'Aynı meydan değil, aynı ayı. Aynı sac, aynı zincir. Yalnız biraz daha zayıf. Seni görünce duruyor. O günkü gibi.',
      [
        [
          'Bu sefer zinciri çöz',
          ['cesaret', 8],
          { p: 'ayı', h: 2, k: 1 },
          'Halkayı açtın. Ayı bir süre yine de gitmedi. Sonra gittiğini fark etti.',
          { s: 1, h: 2 },
          'Sopa indi, zincir tuttu. Ama bu sefer geçip gitmedin, ayı bunu gördü.',
        ],
        [
          'Neyin varsa ver, zinciri al',
          { p: 'ayı', r: -2, h: 2 },
          'Oynatıcı saydı, az buldu, yine de verdi. O da yorulmuştu.',
        ],
        ['Yine başını çevir', { h: -2 }, 'Bu sefer iki göz kaldı sırtında.'],
      ],
      'koylu,ayı',
    ),
    h(
      'filiz',
      ['surgun', [0, 1, 2]],
      'Gidenlerden haber',
      'Bir göçer koynundan bir bez çıkarıyor. “Rumeli’den,” diyor. “‘Kaşsız birine ver’ dediler. Üç kişiye verdim, üçü de almadı, demek sensin.” Bezin içinde bir avuç toprak, toprağın içinde bir filiz.',
      [
        [
          'Filizi buraya dik',
          { G: 2, h: 2, t: 1 },
          'Hangi ağaç olduğunu kimse bilemedi. Tuttu, gerisi önemli değildi.',
        ],
        [
          'Bezi geri yolla, içine buranın toprağını koy',
          { o: 2, h: 1, A: 1 },
          'Göçer bezi katladı. “Ben zaten iki yer arasında gidip geliyorum,” dedi. “Elim boş gitmesin.”',
        ],
        [
          'Ne olduklarını sor',
          ['dil', 7],
          { h: 2, y: 1 },
          'Uzun anlattı. Üç çocuk doğmuş, bir değirmen dönüyormuş. Anlatırken yanında yürüdü, sonra kaldı.',
          { h: 1 },
          '“Alışıyorlar,” dedi. Alışmak iki türlü söylenir, o ikisinin arasını söyledi.',
        ],
      ],
      'koylu',
    ),
    h(
      'ilksoz',
      ['dilsiz', [0, 1, 2]],
      'İlk söz',
      'Yol ağzında bir çocuk taş diziyor, ortası yine boş. Seni görünce ayağa kalkıyor, ağzını açıyor. Çevredekiler susmuş, bekliyor. Bu çocuk daha hiç konuşmamış.',
      [
        ['Boşluğa otur', { h: 3 }, '“Geç kaldın,” dedi. İlk sözüydü. Anası ağladı, sen özür diledin.'],
        [
          'Sen de sus, bekle',
          { h: 2, n: 1 },
          'Akşama kadar sustunuz. İkiniz de çok şey söyledi. Kalabalık dağılınca kulağına bir kelime fısıldadı, sende kaldı.',
        ],
        [
          'Onun yerine sen konuş',
          ['dil', 8],
          { G: 2, o: 1, k: 1 },
          'Dizideki taşların derdini anlattın. Çocuk iki yerde başını salladı, bir yerde düzeltti. Sesle.',
          { k: 1, h: 1 },
          'Çocuk elini ağzına koydu. Senin ağzına.',
        ],
      ],
      'cocuk',
    ),
    h(
      'borek',
      ['w_sahte', [0, 1]],
      'Cübbenin içi',
      'Pazarda bir börekçi. Üstünde kısaltılmış eski bir cübbe. Seni görünce kızarıyor, sonra gülüyor: “Böreği yenimden sen çıkarmıştın. Baktım, elim yatkınmış.” Önünde kuyruk var.',
      [
        ['Bir börek ye', { r: 3 }, 'Yağı elinden aktı. Bu sefer kimse saklamıyordu.'],
        ['“Hâlâ ah çekiyor musun?”', { h: 2, k: 1 }, '“Fırının karşısında,” dedi. “Artık sahiden.”'],
        [
          'Eski adakları sor',
          { A: 2, o: 1 },
          'Tezgâhın altından bir torba çıkardı. “Kimin olduğunu bilmediklerim,” dedi. “Sen dağıt.”',
        ],
      ],
      'usta,koylu',
    ),
    h(
      'tarla',
      ['muhtar', [0, 1]],
      'Taşı bitmeyen tarla',
      'Bir ihtiyar sana sıcak bir ekmek uzatıyor. Isırıyorsun, dişine küçük bir taş geliyor. “Kusura bakma,” diyor. “O taşlığın unu bu. Taşı bitmez demiştik.” İlk karığı sen açmıştın.',
      [
        [
          'Taşı koynuna koy, ekmeği bitir',
          { r: 2, h: 1, T: 1 },
          'Taş ısındı. Bir tarlanın bütün derdi koynunda, bir nohut kadar.',
        ],
        [
          'Şimdi kim ekiyor, sor',
          { o: 2, t: 1 },
          '“Sırası gelen,” dedi. Sıranın kimde olduğunu bilen yoktu, tarla da boş kalmıyordu.',
        ],
        [
          'Bir gün daha taş ayıkla',
          { t: 2, G: 2, r: -1 },
          'Eğildin, kalktın. Akşam yığının üstüne bir çocuk çıkmış, uzağa bakıyordu.',
        ],
      ],
      'ihtiyar',
    ),
    h(
      'bostan',
      ['cellat', [1]],
      'Elini açan adam',
      'Bir bostanda iri bir adam, soğan diplerini parmağıyla açıyor. “‘Kimin eli bu?’ demiştin,” diyor. “Üç gün baktım. Sonra kasabadan çıktım. Şimdi diplerini açıyorum, başlarını kaldırıyorlar. Alışamadım.”',
      [
        [
          'Yanına çök, bir sıra da sen aç',
          { h: 2, G: 1, r: 1 },
          'Yan yana dört el. Hangisinin ne yaptığını toprak ayırmadı.',
        ],
        ['Elini bir daha tut', { h: 3 }, 'Bu sefer hemen söyledi: “Benim.”'],
        [
          'Kasabanın onu aradığını söyle',
          { o: 1, s: -1, h: 1 },
          '“Bulamazlar,” dedi. “Benim yüzüme kimse bakmamıştı.”',
        ],
      ],
      'cellat',
    ),
    // mülk kavgasından ve sık uğranan yerlerden dönenler
    h(
      'cit',
      ['m_cit', [1]],
      'Çitin külü',
      'Eski çitin yerinde bir bekçi oturuyor, önünde küçük bir ateş. “Beni buraya çiti beklemeye koydular,” diyor. “Çit yok. Maaş var. Vicdanım da var, onu da akşamları bekliyorum.”',
      [
        ['Ateşine bir odun at', { h: 1, y: 1 }, '“Bu da mı çitten?” dedi. “Hepsi çitten,” dedin. Isındınız.'],
        [
          '“Yolu bekle, geçene selam ver”',
          { o: 2, G: 1 },
          'Ertesi gün selam verdi. Köylüler korkup üç gün başka yoldan geçti, sonra alıştı.',
        ],
        [
          'Maaşını sor',
          ['dil', 7],
          { A: 2, k: 1 },
          '“Yarısı senin,” dedi, “işi sen yaptın.” Haklı buldun, aldın.',
          { k: 1 },
          '“Az,” dedi. İkiniz de olmayan çite baktınız.',
        ],
      ],
      'asker',
    ),
    h(
      'ambar',
      ['m_ambar', [1, 2]],
      'Boş ambar',
      'Mührü kırılan o ambarın kapısı ardına kadar açık. İçeride buğday yok, çocuklar var, bir de tahtaya kömürle çizilmiş harfler. “Tane koyacak yer kalmadı,” diyor ihtiyar öğretmen, “biz de bunları koyduk.”',
      [
        [
          'En arkaya otur',
          { h: 2, n: 1 },
          '“Kaç yaşındasın?” dedi yanındaki. Söyledin. “Geç kalmışsın,” dedi, tebeşirini böldü.',
        ],
        [
          'Tahtaya bir harf de sen yaz',
          ['dil', 7],
          { o: 2, h: 1 },
          'Çocuklar okudu: “Aç.” İki anlama da geliyordu, ikisi de doğruydu.',
          { k: 1, h: 1 },
          'Harfin bacağı ters çıktı. Çocuklar düzeltti, sevindiler.',
        ],
        [
          'Azığını sıraya bırak',
          { r: -1, G: 2, o: 1 },
          'Önce en küçük aldı, sonra hasta olan. Kimse öğretmemişti, ambardan kalmış.',
        ],
      ],
      'cocuk,ihtiyar',
    ),
    h(
      'pinar',
      ['m_kopru', [1, 2]],
      'Kilidin sahibi',
      'Pınar başında bir adam, avucuyla su içiyor. Boynunda, ipin ucunda kocaman bir kilit. “Su kaçtı,” diyor. “Kilit kaldı. Satmaya çıktım, kimsenin kapısı yok bu tarafta.”',
      [
        ['Kilidi al, demirini kullan', { D: 2, h: 1 }, 'Boynu hafifledi. Üç kere eğilip suya baktı, dengesini aradı.'],
        [
          '“Anahtarı nerede?”',
          { h: 2, k: 1 },
          'Aradı, buldu, çevirdi. Kilit açıldı. Boynundan düşünce anladı ne taşıdığını.',
        ],
        ['Avucuna su dök', { G: 1, h: 1, y: 1 }, '“Kaça?” dedi alışkanlıkla. Sonra yüzünü yıkadı, uzun uzun.'],
      ],
      'tuccar',
    ),
    h(
      'golge',
      ['m_golge', [1]],
      'İstifa eden bekçi',
      'Bir ağaç dikiyor. Fidan dizine gelmiyor, gölgesi bir kaşık kadar. “Gölge beklerdim, bıraktım,” diyor. “Şimdi gölgeyi kendim yapacağım. Kırk yıl sürermiş.” Sandalyesini de getirmiş.',
      [
        ['Fidana su taşı', { h: 2, t: 1 }, 'Beş testi. Gölge bir parmak uzadı, ya da güneş kaydı.'],
        [
          'Kaşık kadar gölgeye başını koy',
          { h: 1, k: 2 },
          'Yalnız burnun serinledi. “Müşteri memnun,” dedi, para istemedi.',
        ],
        [
          '“Kırk yıl sonra kime?”',
          ['dil', 7],
          { o: 2, h: 1 },
          '“Kim yorulursa,” dedi. Sandalyeyi yola çevirdi.',
          { h: 1 },
          '“Bana,” dedi. Sonra yaşını hesapladı, güldü.',
        ],
      ],
      'asker',
    ),
    h(
      'kira',
      ['m_kira', [0, 1, 3]],
      'İhtiyarın kapısı',
      'Kendi evinden atılmak istenen o ihtiyar kapıda. Kapıyı menteşesinden söküp yere yatırmış, üstünü silmiş. “Kapıyı beklemekten yoruldum,” diyor. “Sofra oldu. Geç, otur. Kira yok.”',
      [
        ['Kapıya otur, ye', { r: 3 }, 'Tokmağı tabakların arasında duruyordu. Biri tuz istedi, sen tokmağı çaldın.'],
        ['Komşuları çağır', { o: 2, G: 1 }, 'Kapı yetmedi. İki komşu da kendi kapısını söküp getirdi.'],
        [
          '“Gece üşümüyor musun?”',
          { h: 2, y: 1 },
          '“İlk gece üşüdüm,” dedi. “İkinci gece biri geldi, sonra öteki. Şimdi terliyoruz.”',
        ],
      ],
      'ihtiyar',
    ),
    h(
      'kiraz',
      ['m_kira', [2]],
      '“Yolun açık olsun”',
      'Yol kenarında eşyalarıyla bir ihtiyar: bir sandık, bir yatak, bir kapı. Evi yok, kapısını almış. Seni tanıyor. “Yolun açık olsun demiştim,” diyor. “Benimki de açıldı.”',
      [
        [
          'Sandığı sırtına al, beraber yürü',
          { r: -1, h: 2, y: 1 },
          'Üç konak taşıdın. Kapıyı kendisi taşıdı, kimseye vermedi.',
        ],
        [
          'Kapıyı bir duvara beraber takın',
          ['cesaret', 8],
          { o: 2, h: 1 },
          'Yıkık bir duvardı, artık bir evdi. Kapıyı çaldın, “buyur,” dedi.',
          { h: 1, G: 1 },
          'Duvar kapıdan önce yoruldu. Kapıyı yatırıp üstünde uyudunuz.',
        ],
        ['Başını eğip yine geç', { h: -2 }, 'Bu sefer hiçbir şey demedi. Daha ağırdı.'],
      ],
      'ihtiyar',
    ),
    h(
      'yolekini',
      ['m_tohum', [0, 1]],
      'Yolun ekini',
      'Yolun iki yanında ekin, tam yolun kıvrıldığı gibi kıvrılıyor. Tahsildar ortasında durmuş, defteri açık. “Tarla mı bu, yol mu?” diyor. “Yola vergi var, tarlaya vergi var. İkisi birden olana yok.”',
      [
        [
          '“O zaman yaz: yok”',
          ['dil', 7],
          { o: 2, s: -1 },
          'Yazdı. Köylü o yıl “yok”tan altı çuval buğday kaldırdı.',
          { k: 1, o: 1 },
          '“Yok diye bir hane açamam,” dedi. Sayfayı boş bıraktı, o da oldu.',
        ],
        [
          'Bir başak kopar, ağzında ezerek geç',
          { r: 2, h: 1 },
          'Süt gibiydi. Tahsildar da bir tane kopardı, kimse görmedi sandı.',
        ],
        ['Biçmeye yardım et', { r: 2, o: 1 }, 'Hayatında ilk defa yolu biçtin. Arkandan yol açıldı.'],
      ],
      'tahsildar,koylu',
    ),
    h(
      'senet',
      ['m_senet', [0, 1]],
      'Uyanan bekçi',
      'O uyuyan bekçi şimdi uyumuyor. Bir ağacın altında on kişiyi uyutuyor: ağır ağır konuşuyor, gözleri kapanıyor herkesin. “Rüyada senet geçmiyor,” diyor sana fısıldayarak. “Orada herkesin tarlası var.”',
      [
        ['Sen de uzan', { h: 3 }, 'Rüyanda bir tarlan vardı. Kapısı yoktu, sen içindeydin.'],
        [
          'Uyuyanların yanına azık bırak',
          { r: -1, G: 2, h: 1 },
          'Uyananlar buldu. “Rüyadan kalma,” dediler, bölüştüler.',
        ],
        [
          '“Uyanınca ne olacak?”',
          ['dil', 8],
          { g: 1, o: 2 },
          'Birinin gözü açıldı. “Uyanınca,” dedi, “aynı tarlayı isteyeceğiz.”',
          { h: 1 },
          '“Şşt,” dediler on ağızdan.',
        ],
      ],
      'asker,koylu',
    ),
    h(
      'susan',
      ['m_dilsizkoy', [0, 1]],
      'Konuşan köy',
      'Susmuş köyden bir çocuk yolunu kesiyor. O zaman parmağıyla “sus” yapan çocuk. Şimdi hiç susmuyor: tarlayı nasıl bölüştüklerini, kimin ağladığını, kâhyanın nereye gittiğini tek nefeste anlatıyor.',
      [
        ['Sonuna kadar dinle', { h: 2, o: 1 }, 'Akşam oldu. “Baştan anlatayım mı?” dedi. Anlattı.'],
        [
          'Parmağınla “sus” yap',
          { k: 1, h: 1, G: 1 },
          'Bir an durdu, sonra o kadar güldü ki bütün köy çıkıp ne oldu diye sordu.',
        ],
        ['Duyduğunu öteki köylere götür', { o: 3, s: 1 }, 'Hikâye senden hızlı yürüdü. Üçüncü köyde sana anlattılar.'],
      ],
      'cocuk',
    ),
    h(
      'kuyu',
      ['kn_sems', [0, 1, 2]],
      'Kuyudan gelen cevap',
      'Uzak bir yolda bir kadın önünü kesiyor. Tanıyorsun: Konya’da kuyunun başında ekmek ufalayan. “Sen gittikten sonra,” diyor, “kuyu bir sabah cevap verdi.” Duruyor, soluklanıyor. “Bana değil. Sana. Ben de getirdim.” Avucu kapalı. İçinden kuş sesi geliyor.',
      [
        [
          'Avucunu aç, dinle',
          ['cezbe', 8],
          { h: 3, n: 1 },
          'Bir serçe çıktı, omzuna kondu, kulağına tek bir ses söyledi. Ne dediğini anladın, anlatmaya kalkınca ötüyordun.',
          { h: 2 },
          'Serçe uçtu, cevap onunla gitti. “Olsun,” dedi kadın, “ben yolda dinledim. Güzeldi.”',
        ],
        [
          '“Sende kalsın. Yolu sen yürüdün”',
          { o: 2, h: 1, G: 1 },
          'Kadın uzun uzun baktı. Sonra avucunu kendi kulağına koydu, gülümsedi. Dönüşte kuyuya uğramamış.',
        ],
        [
          'Heybendeki ekmeği bölüş, ufalayın',
          { r: -1, h: 2, y: 1 },
          'Bütün kuşlar indi. Kadın bir daha arkasına bakmadı, seninle yürüdü.',
        ],
      ],
      'kadin',
    ),
    h(
      'oniki',
      ['mr_agit', [0, 1, 2]],
      'On üçüncü dize',
      'Yolun üstünde on iki atlı, hepsi nalsız, hepsi geri dönüyor. En öndeki Avşar delikanlısı seni görünce atından iniyor. “Anam bizim için ağıt yakmıştı,” diyor, “sen de o çadırdaydın. Ordugâhta duyduk. İnsan kendi ağıdını duyunca kılıcı kaldıramıyor.” Arkasındaki on bir atlı başını sallıyor. “Şimdi eve gidiyoruz. Ama ağıt bitti mi, onu bilmiyoruz.”',
      [
        [
          'Son dizeyi sen söyle',
          ['dil', 8],
          { h: 3, o: 2 },
          '“Geldiler,” dedin, o kadar. On iki at birden kişnedi. Dize uyaksız kaldı, kimse aldırmadı.',
          { h: 1, G: 1 },
          'Uyak ararken atlar yürüdü. Arkadan bağırdın, rüzgâr aldı götürdü. Belki obaya sizden önce varır.',
        ],
        [
          'Bir ata bin, obaya kadar götürsünler',
          { r: 2, y: 1, h: 1 },
          'On iki atlıya bir de sen eklendin. Uzaktan sayan nine on üçe gelince durdu, baştan saydı.',
        ],
        [
          'Nalsız atları göster: “İz bırakmaz bunlar”',
          { s: -2, g: 1 },
          'Güldüler. O gün bugün, arayan on iki atlıyı değil on iki yeli arıyor.',
        ],
      ],
      'avsar,genc',
    ),
    h(
      'elizi',
      ['sv_han', [0, 1]],
      'Elini arayan',
      'Avucu kırmızı topraklı bir kadın önünde duruyor, elini tutup kendi eline ölçüyor. “Han duvarında elimin yanında bir el vardı,” diyor. “Giderken yoktu. Yalnız dönmedim o gün, kimmiş diye merak ettim.”',
      [
        [
          'Elini elinde bırak, beraber yürü',
          { h: 2, y: 1 },
          'Bir konak boyunca konuşmadınız. El de bir selamdır, uzun süreni daha iyi.',
        ],
        ['Sürgünü sor', { o: 2, h: 1 }, '“Oraya da el bastık,” dedi. “Şimdi iki duvarda birden varız.”'],
        [
          '“Benimki daha küçüktü”',
          ['cezbe', 7],
          { k: 1, h: 2 },
          'Ölçtü. Sahiden küçüktü. “Terk ede ede,” dedi, güldünüz.',
          { k: 1 },
          'Ölçtü. Değildi.',
        ],
      ],
      'kadin',
    ),
    h(
      'delik',
      ['kr_delik', [0]],
      'Taştan doğan',
      'Yolda bir delikanlı boynuna sarılıyor. “Kardeşim!” diyor yanındakilere. “Aynı taştan doğduk.” Kayaya sıkışan sıska çocuk büyümüş, hâlâ sıska. Yanındakiler sana bakıp akrabalık arıyor.',
      [
        ['“Büyüğü benim”', { k: 1, h: 2 }, '“Hayır,” dedi, “önce ben çıktım.” Haklıydı, sen itmiştin.'],
        ['Sofrasına otur', { r: 3 }, 'Az yedi. “Bir daha sıkışırım diye,” dedi. Alışkanlık.'],
        ['Bölüğe al', { y: 1, h: 1 }, 'O günden sonra dar yerlerden önce o geçti, sonra sana elini uzattı.'],
      ],
      'genc',
    ),
    h(
      'malya',
      ['kr_malya', [0, 1]],
      'Malya’nın ekmeği',
      'Bir çiftçi seni yolundan çeviriyor, koltuğunda sıcak bir ekmek. “O ovadan,” diyor. “Bu yıl biçtik. Kimse ilk lokmayı almıyor. Sen başlasan?” Arkasında bütün köy, hiçbiri ekmeğe bakmıyor.',
      [
        ['Böl, ilk lokmayı ye', { r: 2, h: 2 }, 'Ekmek ekmekti. Köy nefesini bıraktı, eller uzandı.'],
        [
          'İlk lokmayı ovaya bırak',
          { h: 2, o: 1, t: 1 },
          'Bir karınca geldi, sonra yüzlercesi. “Kabul ettiler,” dedi çiftçi.',
        ],
        [
          'Yemekten önce adlarını say',
          ['dil', 8],
          { g: 1, o: 2, h: 1 },
          'Bilmiyordun. Köylüler tamamladı. Meğer hepsi biliyormuş, kimse söylemiyormuş.',
          { h: 2 },
          'İki adda kaldın. İhtiyar bir kadın geri kalanını içinden saydı, dudağından okudunuz.',
        ],
      ],
      'koylu,kadin',
    ),
    h(
      'kosk',
      ['w_kosk', [1, 2]],
      'Köşkün bekçisi',
      'Viran köşkü bekleyen adam bir fırının önünde, un içinde. “Maaşı kestiler,” diyor. “Ben de rahat ettim. Kırk yıl neyi beklediğimi buldum: hamurun kabarmasını.”',
      [
        [
          'Bir ekmek al',
          { r: 3 },
          'Üstünde kurbağa biçiminde bir leke vardı. “Hepsinde çıkıyor,” dedi. “Havuzdan olacak.”',
        ],
        [
          'Yanında bir gece hamur bekle',
          { h: 2, r: 1 },
          'Kabaran bir şeyi beklemek, çöken bir şeyi beklemekten başkaymış.',
        ],
        ['“Köşkten bir şey kaldı mı?”', { T: 2, h: 1 }, '“Eşiği,” dedi. “Onu kimse taşıyamadı.” Sen taşıdın.'],
      ],
      'usta',
    ),
    h(
      'oglan',
      ['e_koylu', [0, 1]],
      'Askerden dönen',
      'Meclisi basan köylü yanında bir delikanlıyla geliyor. Oğlan zayıf, başı tıraşlı, ayakları yara. “İşte,” diyor babası, “o gün konuştuğunuz sır. Yürüyerek geldi.”',
      [
        ['Ayaklarını yıka', { h: 3 }, 'Su karardı, sonra duruldu. Oğlan uyudu, sen suyu dökmeye kıyamadın.'],
        ['Ne gördüğünü sor', { g: 1, o: 2 }, '“Karşıda da babamın aynısı vardı,” dedi. Kimse başka bir şey sormadı.'],
        [
          'Kaçaksa sakla',
          ['cesaret', 8],
          { g: 2, y: 1, s: 1 },
          'Üç gün aradılar. Başı tıraşlıydı, yüzü tıraşlandı, bölükte bir eksik bir fazla kim bilecek.',
          { s: 2, y: 1 },
          'Az daha buluyorlardı. Babası “benim oğlum yok” dedi, sesi titremedi.',
        ],
      ],
      'koylu,genc',
    ),
    h(
      'bekci',
      ['e_baskin', [0]],
      'Üşüyen bekçi',
      'Gece kapına üç kere vuruluyor. Aynı fener, aynı öksürük. Bu sefer elinde bir testi var. “Devriyedeyim,” diyor gece bekçisi. “Sizi arıyorum. Resmen. Bulamadım diye yazacağım, önce bir ısınayım.”',
      [
        ['Ateşin başında yer aç', { s: -2, h: 1 }, '“Hiçbir iz yok,” diye yazdı, mürekkebi sizin ateşinizde çözüp.'],
        [
          'Devriyenin yolunu sor',
          ['dil', 7],
          { tf: -3, s: -1 },
          'Çubukla küllere çizdi. Sonra külü karıştırdı: “Bunu görmediniz.”',
          { s: -1 },
          '“Onu bilsem üşümezdim,” dedi.',
        ],
        [
          'Feneri sen taşı, bir tur at',
          { k: 1, G: 1, h: 1 },
          'Köpekler havlamadı, herkes rahat uyudu. İşi kolay sandın, sabaha karşı anladın.',
        ],
      ],
      'asker',
    ),
    h(
      'kurklu',
      ['w_mal', [0, 1, 2]],
      'Kürklü adam',
      'Yolun ortasında kaşı gözü yerinde, sırtında kürk, senin yüzünle biri oturuyor. Kürk eprimiş. “Heybende yer yok dedin, çıktım,” diyor. “Dünyayı dolaştım. Kimse almadı. Ne yapacağız?”',
      [
        [
          'Kürkünü ateşe at, yanına al',
          { h: 3, y: 1 },
          'İki kişi oturdunuz, bir kişi kalktı. Hangisi, bölük anlamadı.',
        ],
        [
          'Kürkü bir üşüyene ver',
          { G: 2, o: 1, h: 1 },
          'Çıkarınca küçücük kaldı, bir çocuk kadar. Elinden tuttun, yok oldu.',
        ],
        [
          '“Biraz daha dolaş”',
          ['cezbe', 8],
          { h: 2, k: 1 },
          '“Peki,” dedi, ilk defa söz dinledi. Uzaklaşırken ikiniz de aynı anda dönüp baktınız.',
          { A: 1, h: -1 },
          'Cebinden bir akçe çıkardı, avucuna koydu. Avucun kapandı.',
        ],
      ],
      '-',
    ),
    h(
      'komsu',
      ['zn_cikis', [0, 1, 2, 3, 4]],
      'İki uzun, bir kısa',
      'Gece kapına vuruluyor: iki uzun, bir kısa. Açıyorsun. Yüzünü hiç görmediğin biri. Sesini duyunca tanıyorsun. “Duvarın öbür yanı,” diyor. “Bu yandan daha kısaymışsın.”',
      [
        ['İçeri al, sofraya oturt', { h: 2, y: 1 }, 'Yemekte ikiniz de sırtınızı duvara verdiniz. Alışkanlık.'],
        [
          'Arkasındaki atlıları savuştur',
          ['cesaret', 8],
          { g: 2, o: 1, y: 1 },
          '“Burada yalnız duvar var,” dedin. Doğruydu, arkasında da o vardı.',
          { s: 2, y: 1 },
          'İnanmadılar ama gittiler. Dönmek üzere.',
        ],
        ['“Adın neydi?”', { h: 2, n: 1 }, 'Söyledi. Beklediğin ad değildi. O da seninkine şaşırdı.'],
      ],
      'sipahi',
    ),
    // Dış diyar ve 1519 yeni olaylarından dönen hatıralar
    h(
      'an_ahi',
      ['an_ahi', [0, 1]],
      'Bir parmak geniş bez',
      'Kervansaray kapısında bir bezirgân top bezini açıp ölçüyor, homurdanıyor. “Ankara’dan beri bütün soflar bir parmak enli geliyor,” diyor. Yanındaki çırağın cebinden bir parça ekmek düşüyor, arslan şekli verilmiş.',
      [
        [
          '“Arslanın ölçüsüdür”',
          { o: 2, h: 1 },
          'Çırak gülümsedi, bezirgân arşını kırdı. Enli bez o kış iki köyü örttü.',
        ],
        [
          'Ekmekten bir lokma iste',
          { r: 2, G: 1 },
          'Çırak yarısını verdi: “Arslanhane’den beri elden ele dolaşır bu.”',
        ],
      ],
      'tuccar',
    ),
    h(
      'sg_ulak',
      ['sg_ulak', [0, 1]],
      'Eksik kalan arz',
      'Menzil hanında bir kâtip kâğıdın yırtık ucuna bakıp kaşını çatıyor. “Seyyid Gazi’den gelen arzın son satırı kopmuş,” diyor. “Yerine bir derviş adı yazılmış, mühürsüz.”',
      [
        ['“Son satır ekmekti, yediler”', { o: 2, tf: -2 }, 'Kâtip gülmekten hokkayı devirdi. O arz deftere geçmedi.'],
        [
          '“Adı doğru yazılmış mı?”',
          { k: 1, g: 1, h: 1 },
          'Harfleri okudu, sana baktı. İkiniz de sustunuz, o kadar yetti.',
        ],
      ],
      'katip',
    ),
    h(
      'dr_duvar',
      ['dr_duvar', [0, 1]],
      'Koyduğun taşın haberi',
      'Dağ yolunda Dersim’den dönen bir yolcu seni kolundan tutuyor. “Muhundu’daki duvara koyduğun taş yok,” diyor. “Geçen hafta fırtınada duvar yine bir karış yürümüş, yalnız senin taşın ileri gitmiş.”',
      [
        [
          '“Taş benden aceleciymiş”',
          { h: 2, n: 1 },
          'Yolcu cebinden küçük bir çakıl çıkardı: “Bunu da ben aldım, sende dursun.”',
        ],
        ['“Duvar nereye gidiyor?”', { o: 2, y: 1 }, '“Nereye gerekse oraya,” dedi. İkiniz aynı yana yürüyordunuz.'],
      ],
      'nine',
    ),
    h(
      'el_yanar',
      ['el_yanar', [0, 1, 2]],
      'Sönmeyen çıra',
      'Konak ateşinin başında bir gemici cebinden kararmış bir taş çıkarıyor. “Yanartaş’tan bir abdalın çorba pişirdiği ocaktan aldım,” diyor. “Kuru değil ama ne zaman üflesem kıvılcım verir.”',
      [
        [
          'Bir nefes de sen üfle',
          { h: 2, r: 1 },
          'Ateş büyüdü, konaktakilerin yüzü aydınlandı. Kimse soğuktan şikâyet etmedi.',
        ],
        [
          '“O ateşin silsilesi yoktur”',
          { k: 1, t: 1, h: 1 },
          'Gemici başını salladı: “Denizde de silsile soran olmaz.”',
        ],
      ],
      'kayikci',
    ),
    h(
      'at_corba',
      ['at_corba', [0, 1, 2]],
      'Aynı tadın kokusu',
      'Bilinmedik bir köyün girişinde burnuna sabaha kadar dövülmüş buğday kokusu geliyor. Kazan başında bir kadın kepçeyi sana uzatıyor: “Musa Dağı’ndan bir yolcu öğretti. Kimin avucu hangisi bilinmesin diye.”',
      [
        ['İlk kepçeyi yolculara dağıt', { o: 2, r: 2 }, 'Kazan dibini görmeden köyün iki ucu aynı sofrada buluştu.'],
        ['Tokmağı üç kere yere vur', { h: 2, G: 1 }, 'Bir uzun, bir es. Kadın şaşırdı: “Demek o yolcu sendin.”'],
      ],
      'nine',
    ),
    h(
      'taun_kapisi',
      ['taun_kapisi', [0, 1, 2]],
      'Tebeşirle çizilen iz',
      'Başka bir kasabanın kapısında bekçiler geçene bakıyor ama kimseyi çevirmiyor. Duvara tebeşirle bir tas çizilmiş. “Geçen ay vebalı mahalleye giren bir abdal çizdi,” diyor biri. “O günden beri kimse kapı kapatmıyor, su taşıyor.”',
      [
        ['Tasın yanına bir kaşık çiz', { o: 2, h: 2 }, 'Bekçi tebeşiri cebine sakladı. “Bu da bizden kalsın,” dedi.'],
        ['“Kimse ölmedi mi?”', { h: 1, y: 1, G: 1 }, '“Ölen oldu,” dedi. “Ama yalnız ölen olmadı.”'],
      ],
      'koylu',
    ),
  ];

  // ——— 4. ÇATIŞAN YOLDAŞLAR ——— cat: iki taraf. İlk seçim birinciden, ikinci seçim ikinciden yana, üçüncüsü barıştırmak
  const c = (a, b, ad, x, A, B, U) => ({
    id: `ct_${a}_${b}`,
    cat: [a, b],
    b: ad,
    x,
    c: [A, B, U],
    ozl: 1,
    n: 'Yoldaşlar kurmaca kişilerdir.',
  });
  KARTLAR.catisma = [
    c(
      'durmus',
      'gulbahar',
      'Kılıç mı, kepçe mi?',
      'Bir demir parçası buldunuz. “Bıçak olur,” diyor Durmuş. “Kepçe olur,” diyor Gülbahar. İkisi de bir ucundan tutmuş, ikisi de sana bakıyor. Demir kimseye bakmıyor.',
      [
        'Bıçak olsun',
        { D: 1, g: 2 },
        'Durmuş o gece bileğiyi elinden bırakmadı. Gülbahar çorbayı eliyle dağıttı, gözünün içine baka baka.',
      ],
      ['Kepçe olsun', { r: 2, o: 1 }, 'İlk kepçe Durmuş’a gitti. İçti. “Tuzsuz,” dedi, bir daha konuşmadı.'],
      [
        '“Bir ucu kessin, bir ucu dağıtsın”',
        ['dil', 8],
        { g: 1, o: 1, h: 1 },
        'Dünyanın en tuhaf kepçesi oldu. Ekmeği onunla kestiniz, çorbayı onunla içtiniz.',
        { h: -1 },
        'Demirci ikisini de beceremedi. Elinizde eğri bir demir, iki küs yoldaş kaldı.',
      ],
    ),
    c(
      'durmus',
      'mirza',
      'Nöbette okumak',
      'Mirza nöbette yıldızları okurken heybelerden biri gitmiş. “Seferde bunun cezası var,” diyor Durmuş. “Gökte ne yazdığını bilsen sen de bakardın,” diyor Mirza.',
      [
        'Durmuş haklı, nöbet nöbettir',
        { g: 1, s: -1, D: 1 },
        'Mirza üç gece uyumadı. Göğe de bakmadı. En çok bu battı sana.',
      ],
      [
        'Mirza haklı, bir heybe bir gökten ucuz',
        { h: 2, n: 1 },
        'Durmuş dişini sıktı. O geceden sonra iki nöbet tuttu, birini Mirza’nın yerine.',
      ],
      [
        'İkisini aynı nöbete yaz',
        ['dil', 7],
        { h: 1, g: 1, n: 1 },
        'Biri yola baktı, biri göğe. Sabah Durmuş üç yıldızın adını biliyordu, saklamaya çalıştı.',
        { h: -1 },
        'Sabaha kadar tartıştılar. Bütün dağ nerede olduğunuzu öğrendi.',
      ],
    ),
    c(
      'durmus',
      'saban',
      'İlk kaçan',
      'Dün geceki baskında Şaban ilk kaçan olmuş. “Bunun adı var,” diyor Durmuş. “Var,” diyor Şaban, “sağ kalmak.” Bölük ikisinin arasında açılmış, sana bir yol bırakmış.',
      [
        'Durmuş’tan yana ol: “Kaçan geri döner, özür diler”',
        { g: 2, k: 1 },
        'Şaban özür diledi. Özür dilerken gözü yine kapıdaydı.',
      ],
      [
        'Şaban’dan yana ol: “Ölü derviş yol yürümez”',
        { s: -2, r: 1 },
        'Durmuş kınına baktı. Boş kınına. “Doğru,” dedi, ama sana demedi.',
      ],
      [
        '“Kaçarken ne gördün?” diye sor',
        ['dil', 8],
        { s: -2, g: 1, h: 1 },
        'Meğer kaçarken bütün patikaları ezberlemiş. Durmuş ilk defa onu dinledi, ağzı açık.',
        { h: -1 },
        '“Sırtımı görmüşsündür,” dedi Şaban. Kimse gülmedi.',
      ],
    ),
    c(
      'durmus',
      'ayici',
      'Çözülen tuzak',
      'Durmuş yola bir tuzak kurmuş, atlılar için. Sabah tuzak bozulmuş. Ayıcı saklamıyor: “İçine tilki düşmüştü. Çözdüm.” Durmuş ipin ucunu eline dolamış.',
      ['Tuzağı yeniden kur', { g: 2, s: -1 }, 'Ayıcı bir şey demedi. Bütün gün eski zincirin izine, avucuna baktı.'],
      [
        'Bırak, kurulmasın',
        { h: 2, G: 1 },
        'Tilki iki gece uzaktan izledi sizi. Durmuş onu gördü, taş atmadı, ama bunu da sana söyledi.',
      ],
      [
        'Tuzağın yerine Ayıcı’yı oturt',
        ['cezbe', 8],
        { h: 1, g: 1, k: 1 },
        'Atlılar geldi, çalılıktan bir homurtu yükseldi, atlar geri döndü. İpe gerek kalmadı.',
        { h: -1, s: 1 },
        'Atlılar onu odun yığını sandı, üstüne oturdu. İkisi de sana kızdı.',
      ],
    ),
    c(
      'gulbahar',
      'mirza',
      'Una yazılan harf',
      'Mirza son un çuvalını yere serip üstüne parmağıyla bir yüz çizmiş. “Dokunmayın,” diyor, “tamamlanmak üzere.” Gülbahar elinde elekle bekliyor: “Çocuklar da tamamlanmak üzere.”',
      [
        'Yüzü bozun, hamur yoğurun',
        { r: 2, o: 1 },
        'Ekmek piştiğinde Mirza kabuğunda bir kaş aradı. Bulamadı, yine de yedi.',
      ],
      [
        'Bir gece yüz öyle kalsın',
        { h: 2, k: 1 },
        'Bütün gece ayın altında durdu. Çocuklar aç uyudu, Gülbahar uyumadı.',
      ],
      [
        'Hamuru harf harf yoğurun',
        ['dil', 7],
        { h: 1, o: 1, r: 1 },
        'Yirmi sekiz küçük ekmek çıktı. Çocuklar adlarını yedi.',
        { h: -1 },
        'Rüzgâr çıktı. Ne yüz kaldı ne ekmek.',
      ],
    ),
    c(
      'gulbahar',
      'saban',
      'Eksik peynir',
      'Gülbahar kazanın başında sayıyor: bir tekerlek peynir eksik. Şaban’ın ağzı dolu, konuşamıyor. Yutunca “Sınıyordum,” diyor, “bozulmuş mu diye.”',
      [
        'Gülbahar’dan yana ol, payından düşülsün',
        { o: 2, G: 1 },
        'Şaban iki gün az yedi. Kimse ölmedi, ama o öldüğünü söyledi.',
      ],
      [
        'Şaban’dan yana ol: “Bir peynir için adam küsmez”',
        { r: 1, y: 1 },
        'Gülbahar kepçeyi eline verdi: “Al, sen dağıt.” Şaban dağıttı. Sana az düştü.',
      ],
      [
        'Kileri Şaban’a emanet et',
        ['dil', 8],
        { o: 1, r: 2 },
        'Hırsızı bekçi yaptın. Bir lokma eksilmedi. Geceleri sayıyordu, gözü yaşlı.',
        { r: -1, h: -1 },
        'Sabah kiler de Şaban da hafiflemişti. Biri dolmuş, biri boşalmış.',
      ],
    ),
    c(
      'gulbahar',
      'ayici',
      'Sofraya gelen',
      'Ayıcı koynunda bir kurt yavrusuyla geldi, sofranın ortasına bıraktı. “Anası yok,” dedi. Yavru Gülbahar’ın eteğini kokluyor. “Geçen kış bizim ağıla girenin torunudur bu,” diyor Gülbahar.',
      [
        'Sofrada kurdun yeri yok',
        { o: 1, r: 1 },
        'Ayıcı yavruyu alıp ormana yürüdü. Döndüğünde kucağı boştu, kolları hâlâ bir şey tutar gibiydi.',
      ],
      [
        'Bir kaşık da ona',
        { h: 2, k: 1 },
        'Yavru doydu, Gülbahar’ın yerine kıvrılıp uyudu. Gülbahar ayakta kaldı, sana baktı.',
      ],
      [
        'Yavruyu Gülbahar’ın kucağına ver',
        ['cezbe', 8],
        { h: 2, G: 1 },
        'Elini kaldırdı, vuracak sandınız. Kulağının arkasını kaşıdı. “Zayıf bu,” dedi. Söz bitmişti.',
        { h: -1 },
        'Yavru ısırdı. Gülbahar bağırdı. Ayıcı ikisini de okşamaya kalktı.',
      ],
    ),
    c(
      'mirza',
      'saban',
      'Satılan harf',
      'Şaban, Mirza’nın attığı kâğıtları toplayıp köyde muska diye satmış. Heybesi peynir dolu. “Onlar yarım cümleydi!” diyor Mirza. “Yarım hastalığa birebir,” diyor Şaban.',
      [
        'Mirza’dan yana ol, peynir geri gitsin',
        { h: 2, G: 1 },
        'Kapı kapı geri verdiniz. Üç kadın muskayı vermedi, işe yaramış.',
      ],
      ['Şaban’dan yana ol, peynir kalsın', { r: 3 }, 'Mirza o akşam yemedi. Kâğıtlarını artık yutuyor.'],
      [
        'Mirza cümleleri tamamlasın, bedava dağıtın',
        ['dil', 8],
        { o: 2, G: 1, h: 1 },
        'Kâğıtlarda “iyi ol”, “korkma”, “hakkını sor” yazıyordu. Üçüncüsü en çok istenen oldu.',
        { h: -1, k: 1 },
        'Mirza bir kâğıda üç gün uğraştı. Hastalar iyileşti bile.',
      ],
    ),
    c(
      'mirza',
      'ayici',
      'Gürültü davası',
      'Mirza üç gecedir yüksek sesle kitap yazıyor. Ayıcı üç gecedir uyumuyor. Bu gece kalktı, Mirza’nın ağzını avucuyla kapattı, öylece bekliyor. Mirza’nın gözleri sana dönük, hâlâ konuşuyor.',
      [
        'Ayıcı’dan yana ol: gece gecedir',
        { h: 1, n: 1 },
        'Karanlık yerine oturdu. Mirza yatarken dudakları kıpırdıyordu, taşlara anlatıyordu.',
      ],
      [
        'Mirza’dan yana ol: söz uyumaz',
        { h: 1, t: 1, k: 1 },
        'Kitap üç sayfa ilerledi. Ayıcı postunu alıp yamaca taşındı, sırtı dönük.',
      ],
      [
        'Ayıcı’ya horlayarak cevap verdir',
        ['cezbe', 7],
        { h: 2, k: 1 },
        'Mirza bir cümle söyledi, Ayıcı bir homurdandı. Sabaha doğru ikisi de aynı makama oturdu.',
        { h: -1 },
        'Ayıcı sahiden uyudu, Mirza sahiden alındı.',
      ],
    ),
    c(
      'saban',
      'ayici',
      'Bal kimin?',
      'Ayıcı bir kovuk bulmuş, dokunmadan başında oturuyor. Şaban elinde çanakla gelmiş. “Bu kadar bal, bir kişiye yeter de artar,” diyor. “Bir ayıya yeter,” diyor Ayıcı. “Gelecek.”',
      [
        'Balı alın, bölüşün',
        { r: 3, G: 0 },
        'Tatlıydı. Gece dışarıda bir şey dolandı, boş kovuğu kokladı, uzun uzun durdu.',
      ],
      [
        'Bal ayıya kalsın',
        { h: 2, k: 1 },
        'Şaban çanağı yaladı, boş çanağı. Gece dışarıda bir homurtu duydunuz, tok bir homurtu.',
      ],
      [
        'Yarısını alıp nöbeti Şaban’a tuttur',
        ['dil', 7],
        { r: 1, h: 1, o: 1 },
        'Sabah Şaban kovuğun önünde, ayı kovuğun arkasında uyuyordu. İkisi de horluyordu, bal duruyordu.',
        { h: -1, r: -1 },
        'Şaban nöbeti ağzı dolu tuttu. Ayı geldi, sana baktı.',
      ],
    ),
  ];
  // üç tarafı seçim sırasından bul: mirza-ayici kartında ilk seçim ikinciden yana
  KARTLAR.catisma.find(k => k.id === 'ct_mirza_ayici').ters = 1;

  // ——— 3. NİYET ——— ad: söz, ne: kural, od: karşılık, n: kaç kez, uy: ne zaman teklif edilir
  const NIYET = {
    dilen: { ad: 'Keşkül uzatmayacağım', ne: 'Bu devir dilenme', od: { h: 2, n: 1, r: 1 } },
    el: {
      ad: 'Kimseye el kaldırmayacağım',
      ne: 'Kılıç yolunu artıran bir seçim yapma',
      od: { s: -2, t: 2 },
      uy: S => S.g <= S.t + 6,
    },
    bas: { ad: 'Kimseye baş eğmeyeceğim', ne: 'Bac ödeme, uslanma, onurunu ekmeğe değişme', od: { g: 2, h: 1, k: 1 } },
    halk: { ad: 'Üç kapıda halka karışacağım', ne: 'Konaklarda üç kez halka karış', od: { o: 2, y: 1 }, n: 3 },
    sema: { ad: 'Üç kere semah döneceğim', ne: 'Konaklarda üç kez semah dön', od: { h: 2, fz: 6 }, n: 3 },
    geri: { ad: 'Geri dönmeyeceğim', ne: 'Haritada geriye yürüme', od: { n: 1, r: 1 } },
    nefes: {
      ad: 'Nefesimi saklayacağım',
      ne: 'Yolunu seçmek için Nefes harcama',
      od: { h: 2, t: 1 },
      uy: S => S.nf > 0,
    },
    sir: { ad: 'Adımı duyurmayacağım', ne: 'Şüphen 7’ye varmasın', od: { s: -1, fz: 6 }, uy: S => S.s <= 4 },
    cati: { ad: 'Bir çatı bırakacağım', ne: 'Bu devir bir şey kur', od: { o: 1, fz: 6 }, n: 1 },
    gonul: {
      ad: 'Yoldaşımı incitmeyeceğim',
      ne: 'Hiçbir yoldaşın küsmesin',
      od: { y: 1, h: 1 },
      uy: S => S.dost.length > 0,
    },
  };
  const teklif = () => {
    const L = Object.keys(NIYET).filter(i => !NIYET[i].uy || NIYET[i].uy(S));
    for (let i = L.length; i-- > 1;) {
      const j = Math.floor(Math.random() * (i + 1));
      [L[i], L[j]] = [L[j], L[i]];
    }
    return L.slice(0, 3);
  };
  KARTLAR.niyet = [
    {
      id: 'niyet',
      ozl: 1,
      kd: '-',
      b: 'Niyet',
      n: 'Derviş çileye, hizmete ya da yola niyetle girer. Buradaki niyetler ve karşılıkları oyunun kurgusudur.',
      x: 'Yeni bir devrin eşiğindesin. Muharrem Dede’nin sözü aklına geliyor: “Yola söz verilmez can, yolda söz tutulur.” Bu devir için bir niyet tutabilirsin.',
      get c() {
        return [
          ...(S.nyo || [])
            .filter(i => NIYET[i])
            .map(i => [
              `“${NIYET[i].ad}”`,
              { nyt: i },
              'Sözünü kimse duymadı. En zoru da buydu, bozarsan bilen yalnız sensin.',
            ]),
          ['Niyetsiz yürü', { nyt: '' }, 'Yol sana baktı, sen yola. Söz verilmedi.'],
        ];
      },
    },
  ];

  // ——— KURALLAR ———
  const gun = t => S.gun.unshift(t),
    ekle = (L, t, kotu) => {
      if (L) L.push([t, kotu ? 1 : 0]);
      else S.not = ((S.not || '') + ' ' + t + '.').trim();
    },
    yaz = (k, ...a) => window.MENAKIB?.yaz(k, ...a),
    simdi = () => S.yil + '-' + S.d + '-' + S.bol,
    rasgele = a => a[Math.floor(Math.random() * a.length)];
  const bozuldu = L => {
    const q = NIYET[S.ny.id];
    S.ny = null;
    const c = u.uygula({ h: -1 });
    ekle(L, `Niyetin bozuldu: “${q.ad}”${c.length ? ', ' + c[0][0] : ''}`, 1);
    gun('Niyet bozuldu: ' + q.ad);
  };
  const tutuldu = L => {
    const id = S.ny.id,
      q = NIYET[id];
    S.ny = null;
    S.nyb = (S.nyb || 0) + 1;
    const c = u.uygula(q.od).map(x => x[0]);
    ekle(L, `Niyetini tuttun: “${q.ad}”${c.length ? ', ' + c.join(', ') : ''}`);
    gun('Niyet tutuldu: ' + q.ad);
    yaz('ny:' + id);
  };
  window.HATIRA = {
    NIYET,
    bagla: o => {
      u = o;
    },
    // Yakalanınca: son yerine bölüm. 1 dönerse oyun sürüyor
    // Marifet’te kaçışın kapandığı yıl: 1519-1522 açık. Ölçüm: incelemeler/denge/BENIOKU.md
    KACISSIZ: 1523,
    kacisVar: () => !S.znd && S.zrl !== 2 && (S.zrl === 0 || S.yil < HATIRA.KACISSIZ),
    yakala() {
      if (!HATIRA.kacisVar()) return 0;
      S.znd = 1;
      S.zn = { b: 0, don: S.f === 'kart' ? S.kart : '' };
      S.f = 'kart';
      S.kart = rasgele(ZN1);
      S.gk[S.kart] = 1;
      S.ruya = null;
      S.izci = null;
      S.sem = null;
      S.r = Math.max(2, S.r);
      let g = 0;
      for (const a of ['A', 'K', 'T', 'D']) {
        const y = Math.ceil(S.mz[a] / 2);
        S.mz[a] -= y;
        g += y;
      }
      S.not = `Yakalandın. Seni kaleye götürdüler${g ? ', heybendeki malzemenin yarısını aldılar' : ''}. Bu bir kere olur, ikincisinde kapı açılmaz.`;
      gun('Yakalandın, kaleye götürüldün');
      return 1;
    },
    // Zindandaki kart bitince sıradaki. 1 dönerse kart kuruldu
    zindan() {
      const z = S.zn;
      if (!z) return 0;
      if (z.ac) return FASIL.aclik();
      z.b++;
      S.r = Math.max(1, S.r);
      if (z.b < 3) {
        S.kart = z.b === 1 ? rasgele(ZN2) : 'zn_cikis';
        S.gk[S.kart] = 1;
        S.f = 'kart';
        S.not = '';
        return 1;
      }
      S.zn = null;
      S.s = Math.min(7, S.s);
      S.r = Math.max(2, S.r);
      S.f = 'zar';
      S.yapt = [];
      S.not = 'Kale arkanda kaldı. Yol bıraktığın yerde duruyor.';
      if (z.don) {
        S.f = 'kart';
        S.kart = z.don;
      }
      return 1;
    },
    // Seçim yapıldı: hatırlanacaksa yaz, niyeti bozduysa bozulur. m: yoldaşların tepkisi
    secildi(k, i, e, ok, L) {
      const m = S.sonuc.m || [];
      // Tokat yolundaki ihtiyar, Antakya’da ona ne dediğini hatırlar
      if (k.id === 'nusayri') S.nus = i;
      if (k.id === 'niksari') S.nik = i;
      if (k.id === 'zn_cikis' && S.zn?.kom) HATIRA.koy('ht_komsu', i);
      for (const h of KARTLAR.hatira)
        if (h.kay[0] === k.id && k.id !== 'zn_cikis' && h.kay[1].includes(i) && ok !== false) HATIRA.koy(h.id, i);
      if (!S.ny || (k.ozl && !k.cat && !k.sr)) return;
      const b = HATIRA.bozar(k.c[i], e) || (S.ny.id === 'gonul' && m.some(q => q[1] < 0));
      if (b) bozuldu(L);
    },
    koy(id, i) {
      if ((S.hatg || []).includes(id) || (S.hat || []).some(q => q.h === id)) return;
      const k = KARTLAR.hatira.find(h => h.id === id);
      S.hat = [
        ...(S.hat || []),
        {
          h: id,
          i,
          a: S.adim,
          b: S.bol,
          y: S.yil,
          d: S.yil + '-' + S.d,
          ne: id === 'ht_komsu' ? '' : window.OYUN.bilgi(k.kay[0]).c[i][0],
        },
      ];
    },
    // Bu seçim tutulan niyeti bozar mı
    bozar(c, e) {
      const n = S.ny?.id;
      if (!n || !c) return 0;
      e = e || (Array.isArray(c[1]) ? c[2] : c[1]);
      if (n === 'el') return e.g > 0;
      if (n === 'bas') return e.sr === 'yol' || !!e.bac || (e.s < 0 && (e.h < 0 || e.k < 0)) || (e.r > 0 && e.h < 0);
      return 0;
    },
    boz(id, L) {
      if (S.ny?.id === id) bozuldu(L);
    },
    say(id, L) {
      if (S.ny?.id !== id) return;
      S.ny.n = (S.ny.n || 0) + 1;
      if (S.ny.n >= NIYET[id].n) tutuldu(L);
    },
    // Devir döndü: sayılı niyet yarım kaldıysa bozulur, gerisi tutulmuş olur
    devirSonu(L) {
      if (S.ny) (NIYET[S.ny.id].n ? bozuldu : tutuldu)(L);
    },
    niyetVakti() {
      if (S.yd || S.nyk === simdi() || (S.d === 1 && S.yil === 1519 && !S.don)) return 0;
      S.nyk = simdi();
      S.ny = null;
      S.nyo = teklif();
      return 1;
    },
    niyetTut(id) {
      S.ny = id ? { id, n: 0 } : null;
      return id ? [[`Niyetin: ${NIYET[id].ad}`, 0]] : [];
    },
    niyetYaz(id) {
      const q = NIYET[id];
      return q ? `${q.ne}. Tutarsan ${u.etkiYaz(q.od)}. Bozarsan Hâl −1` : 'Karşılığı da yok, yükü de';
    },
    niyetSatir() {
      const q = NIYET[S.ny?.id];
      return q ? `<p class="niyet"><b>Niyetin</b> ${q.ad}${q.n > 1 ? ` <i>${S.ny.n || 0}/${q.n}</i>` : ''}</p>` : '';
    },
    // Yolda sıra kimin? Geri dönen bir karar ya da iki yoldaşın kavgası
    sec() {
      const a = S.adim;
      if (a - (S.hata ?? -9) < 4) return 0;
      const L = (S.hat || []).filter(q => a - q.a >= 7 && q.d !== S.yil + '-' + S.d),
        uzak = L.filter(q => q.b !== S.bol);
      if (L.length && Math.random() < (uzak.length ? 0.6 : 0.4)) {
        const q = (uzak.length ? uzak : L)[0];
        S.hat = S.hat.filter(x => x !== q);
        S.hatg = [...(S.hatg || []), q.h];
        S.hatn = q;
        S.hata = a;
        S.kart = q.h;
        return 1;
      }
      const var_ = i => S.dost.some(d => d.id === i),
        C = S.dost.length > 1 ? KARTLAR.catisma.filter(k => k.cat.every(var_) && !S.gk[k.id]) : [];
      if (C.length && a - (S.cata ?? -9) >= 10 && Math.random() < 0.2) {
        S.cata = S.hata = a;
        S.kart = rasgele(C).id;
        return 1;
      }
      return 0;
    },
    // Kavgada kim memnun, kim küskün
    taraf(k, i, ok) {
      const [a, b] = k.ters ? [k.cat[1], k.cat[0]] : k.cat;
      if (i > 2)
        return [
          [a, 1],
          [b, 1],
        ];
      return i === 0
        ? [
            [a, 2],
            [b, -2],
          ]
        : i === 1
          ? [
              [a, -2],
              [b, 2],
            ]
          : ok === false
            ? [
                [a, -1],
                [b, -1],
              ]
            : [
                [a, 1],
                [b, 1],
              ];
    },
    tarafYaz(k, i) {
      if (i > 2) return '';
      const ad = q => DOST_[q].kisa,
        [[a], [b]] = HATIRA.taraf(k, 0);
      return i === 0
        ? `${ad(a)} bağlanır, ${ad(b)} küser. `
        : i === 1
          ? `${ad(b)} bağlanır, ${ad(a)} küser. `
          : 'Tutarsa ikisi de memnun, tutmazsa ikisi de küser. ';
    },
    // Kartın üstündeki etiket: bu olay nereden geliyor
    etiket(k) {
      if (k.zn) return `Zindan, ${(S.zn?.b || 0) + 1}/3`;
      if (k.cat) return 'İki yoldaş, iki istek';
      if (k.id === 'niyet') return `${S.d}. devir`;
      if (!k.kay) return '';
      const q = S.hatn;
      if (q?.h !== k.id) return 'Bir zamanlar';
      return `${BOLGE[q.b]?.ad || ''}, ${q.y}. ${q.ne ? 'O gün: ' + q.ne.replace(/[“”]/g, '') : 'Kaledeki o geceler'}`;
    },
    hepsi: () => KARTLAR.hatira || [],
  };
}
