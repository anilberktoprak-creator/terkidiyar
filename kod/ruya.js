// HEYHAT SAHRASI: Kaygusuz Abdal'ın Budalanâme ve Kitâb-ı Maglata'sındaki düşlerden esinlenen rüya katmanı
// kapi: uzaktan görünen. dus: rüya kartı. Etkiler uyanınca da kalır.
{
  const MG = 'Kaygusuz Abdal’ın Kitâb-ı Maglata’sındaki düşlerden esinlendi. Konuşmalar oyunun kendi sözüdür.',
    BN = 'Kaygusuz Abdal’ın Budalanâme’sinden esinlendi. Konuşmalar oyunun kendi sözüdür.',
    VL = 'Velayetnâmelerde anlatılan bir olaydan esinlendi. Konuşmalar oyunun kendi sözüdür.';
  const d = (id, kapi, b, x, c, n = MG, ek = {}) => ({ id, kapi, b, x, c, n, dus: 1, ...ek });
  KARTLAR.ruya = [
    d(
      'd_seyh',
      'Asasına dayanmış bir aksakallı',
      'Aksakallı şeyh',
      'Çölün ortasında yüzü nurlu, sakalı göbeğinde bir ihtiyar. Boynunda tespih. “Bu sahranın adı Heyhat,” diyor. “Ben çok eskiyim evlat. Bir zaman meleklere yakındım, adım Azâzil’di.” Omzunda ağzı büzülmüş bir torba var.',
      [
        [
          'Beline sarıl, güreş',
          ['cesaret', 8],
          { torba: 1, h: 1, g: 1 },
          'Üç kere yere vurdun, üçünde de güldü. Dördüncüde torba elinde kaldı. “Onu açma,” diye yalvardı.',
          { h: -1, n: 1 },
          'Yenildin. Seni yerden o kaldırdı, üstünü silkeledi. En kötüsü buydu.',
        ],
        [
          '“Torbada ne var?” diye sor',
          ['dil', 8],
          { n: 1, s: -1 },
          '“Şimdiye kadar söylenmiş bütün haklı sözler,” dedi. “Ben yalnız sırasını değiştiririm.”',
          { k: 1 },
          '“Senin adın var,” dedi. Bakmadan duramadın. Boştu.',
        ],
        ['Arkanı dön, yürü', { h: 1 }, '“Arkanda kimse kalmadı,” diye seslendi. Haklıydı, dönmedin.'],
      ],
    ),
    d(
      'd_torba',
      'Yerde kıpırdayan bir torba',
      'Fitne torbası',
      'Torbanın ağzını açıyorsun. İçinden terazi dirhemleri, mühürler, yarım kalmış yeminler, bir de senin eski aynan dökülüyor. Aksakallı ayaklarına kapanmış: “Geri ver. İşimi nasıl göreceğim?”',
      [
        [
          'Hepsini kuma göm',
          { at: 'Fitne torbası', ac: 1, h: 1 },
          'Uyandığında iki köyde birden senetlerin mürekkebi uçmuş. Kimse nedenini bilemedi.',
        ],
        [
          'Bir şartla geri ver: “Bana uğrama”',
          { at: 'Fitne torbası', s: -3, k: 1 },
          'Söz verdi. Onun sözü tutulur mu bilmiyorsun ama subaşının adamları seni üç gün başkasına benzetti.',
        ],
        ['Aynayı al, gerisini ver', { at: 'Fitne torbası', h: 2, n: 1 }, 'Aynada kaşsız bir yüz. Bu sefer senin.'],
      ],
    ),
    d(
      'd_agac',
      'Kumda tek başına ulu bir ağaç',
      'Beş budaklı ağaç',
      'Ulu bir ağaç, beş budağı var. Güneş ikisine vuruyor, üçü gölgede. Dibinde bir meclis kurulmuş, yüzleri ışıktan seçilmiyor. Biri soruyor: “Devenin yavrusuna köçek derler. Peki köçek deve değil midir?”',
      [
        [
          '“Devedir, yalnız daha büyümemiş”',
          ['dil', 8],
          { t: 2, n: 1 },
          'Gülüştüler. “Öyleyse kul da öyle,” dedi biri. Ağacın üçüncü budağına da güneş değdi.',
          { t: 1 },
          'Kelimeyi evirdin çevirdin, elinde kaldı. Yine de yer açtılar.',
        ],
        ['Gölgedeki budağın altına otur', { h: 1, t: 1 }, 'Gölge serindi. Güneşin değmediği yerde de yaprak vardı.'],
        [
          '“Soruyu deveye soralım”',
          { k: 1, y: 1, h: 1 },
          'Deve çöktü, sana baktı, geviş getirdi. Meclis cevabı doğru saydı.',
        ],
      ],
    ),
    d(
      'd_pazar',
      'İki pazarın çan sesi',
      'Akıl pazarı, aşk pazarı',
      'Yol ikiye ayrılıyor. Sağda akıl pazarı: herkes tartıyor, kimse eksik almıyor. Solda aşk pazarı: herkes veriyor, kimsenin elinde bir şey kalmıyor. İki pazarın da kapısı açık.',
      [
        [
          'Akıl pazarına gir',
          { t: 1, n: 1, s: -1 },
          'Bir dirhem söz aldın, tam bir dirhem geldi. Dışarı çıkınca elin doluydu, için aynı.',
        ],
        [
          'Aşk pazarına gir',
          { h: 2, A: -1 },
          'Ne getirdiysen verdin. Bir de adını istediler. “O zaten bende değil,” dedin, kabul ettiler.',
        ],
        [
          'Ortada dur, iki tezgâhı birbirine it',
          ['cezbe', 8],
          { h: 1, o: 2 },
          'Terazi devrildi, ekmek ortaya düştü. İki pazarın ahalisi ilk kez aynı yerden yedi.',
          { k: 2 },
          'İkisinden de kovuldun. Çan ikisinde de aynı çanmış.',
        ],
      ],
    ),
    d(
      'd_sayvan',
      'Gökten sarkan bir çadır',
      'Sayvanın sahibi',
      'Yıldızları delik delik bir sayvan. Altında bir er duruyor, yüzüne bakınca göz kamaşıyor. “Bu çadırın sahibi nerede?” diyorsun. “Çadırın içinde,” diyor. “Görmüyorum.” “Yukarı bakma öyleyse, etrafına bak.”',
      [
        [
          'Etrafına bak',
          { h: 1, y: 1 },
          'Karınca, taş, kum, sen. Hepsi aynı oyunu oynuyordu, biri saklanmış öteki arıyordu.',
        ],
        [
          'Eteğine sarıl: “Ben töre bilmem”',
          ['cezbe', 9],
          { h: 2, n: 1 },
          '“Töre bilen çok geldi,” dedi. “Geç otur.” Bir müddet kapısında su taşıdın, hangi kapı olduğunu sormadın.',
          { h: 1 },
          'Etek elinde kaldı: rüzgârmış.',
        ],
        ['Sayvanın ipini çöz', { g: 1, k: 1, is: 1 }, 'Gök biraz aşağı indi. Artık uzanınca değiyordu.'],
      ],
    ),
    d(
      'd_geyik',
      'Kaçan bir geyik, uzakta boru sesi',
      'Süleyman’ın avı',
      'Kurda kuşa hükmeden sultan bir geyiğin peşinde. Geyik dosdoğru sana koşuyor, gölgene giriyor ve orada kayboluyor. Atlılar etrafını çeviriyor. Sultan soruyor: “Avım nerede?” Göğsünde iki kalp atıyor.',
      [
        [
          '“Bende,” de',
          ['cezbe', 8],
          { p: 'geyik', h: 1 },
          'Sultan atından indi. “O zaman av bitmiştir,” dedi. Kirpiğinin altından bakan başkasıydı.',
          { h: 1, k: 1 },
          '“Bende” dedin ama sesin geyik gibi çıktı. Güldüler, sonra ürktüler.',
        ],
        ['“Avcı da sensin, ara bul”', { k: 1, h: 1, n: 1 }, 'Sultan uzun uzun kendi ellerine baktı.'],
        ['Koşmaya başla', { h: 2 }, 'Atlılar üç gün sürdü. Üçüncü gün artık senin kaçtığını düşünen yoktu, sen de.'],
      ],
    ),
    d(
      'd_nemrud',
      'Göğe yükselen odun yığını',
      'Nemrud’un mancınığı',
      'Bir kalabalık odun taşıyor. Ortada mancınık, mancınıkta bir adam bağlı. Tahtta Nemrud, kulağında o aksakallı. “Tanrı benim,” diyor Nemrud, “yakın şunu.” Odun taşıyanların sırtı kan içinde.',
      [
        [
          '“Ben bunun doğduğunu bilirim!”',
          ['dil', 8],
          { g: 2, k: 1, is: 1 },
          '“Horasan’da falancanın oğludur, dizleri de yaralıydı,” dedin. Kalabalıktan biri güldü. Gülmek odundan hızlı tutuşur.',
          { k: 2, h: 1 },
          'Kimse duymadı. Ama bir oduncu yükünü yere koydu, bir daha almadı.',
        ],
        [
          'Mancınığın ipini kes',
          ['cesaret', 9],
          { g: 2, y: 1, h: 1 },
          'İp kopunca taş geri düştü, tahtın önüne. Taht tahtadanmış.',
          { h: 1 },
          'İp kalındı, dişin kırıldı. Adam bağlı olduğu yerden sana gülümsedi.',
        ],
        ['Odun taşıyanlara su dağıt', { o: 2 }, '“Ne için taşıyoruz?” diye sordu biri suyu içince. Bu soru yetti.'],
      ],
    ),
    d(
      'd_behlul',
      'Köprülü bir şehir',
      'Behlûl’ün yakası',
      'Dicle’nin üstünde köprüler. Köprünün başında bir deli, değneğine binmiş, at sanıyor. Seni görünce atından iniyor. “Rüyanı bana anlat,” diyor, “benimki bozuldu.”',
      [
        [
          'Anlat, hepsini',
          ['dil', 7],
          { h: 1, n: 1, y: 1 },
          'Dinledi, sarıldı, sonra yakandan içeri girip kayboldu. O günden beri içinde gülen biri var.',
          { k: 1, n: 1 },
          'Yarısında uyudu. Düş içinde düş görüyordu, uyandırmadın.',
        ],
        ['Değneğe sen bin', { k: 2, h: 1 }, 'Bağdat’ın akıllıları kenara çekildi. Değnek hiç huysuzlanmadı.'],
        [
          '“Kuş dili bilir misin?”',
          { t: 1, n: 1 },
          'Ötmeye başladı. Üç kuş geldi, ikisi cevap verdi. Üçüncüsü sana baktı.',
        ],
      ],
    ),
    d(
      'd_sehir',
      'On iki kapılı bir şehir',
      'İki direkli şehir',
      'Üç katlı, on iki kapılı, iki direk üstüne kurulmuş bir şehir. Çarşısı kalabalık, arkları dolu. İçeride iki sultan durmadan savaşıyor. Şehrin duvarı ayna gibi: hangi taşa baksan yüzün.',
      [
        [
          'İki direğe bak, sonra ayaklarına',
          ['cezbe', 8],
          { h: 2, n: 1 },
          'İki direk iki bacağındı. Şehir sendin. Sultanların ikisi de durup ayağa kalktı.',
          { h: 1 },
          'Şehrin sokaklarında kendi adını sordun. Herkes başka bir ad söyledi.',
        ],
        [
          'Savaşan sultanların arasına sofra kur',
          { o: 1, t: 1, h: 1 },
          'İkisi de açmış. Yarın yine savaşacaklar, ama yan yana.',
        ],
        ['Bir kapıdan girip on birinden çık', { n: 2 }, 'Her kapıda başka yaştaydın. Sonuncusunda henüz doğmamıştın.'],
      ],
    ),
    d(
      'd_hesap',
      'Uğuldayan bir meydan',
      'Hesap günü',
      'Bütün yaratılmışlar bir meydanda. Kimsenin ayıbı yüzüne vurulmuyor, herkes muradını alıyor, defterler kapanıyor. Yalnız bir köşede kavuklu biri tek başına bekliyor. “Hepsi bağışlandı,” diyorlar, “bir şu rüşvet yiyen kadı efendinin işi müşkül kaldı.”',
      [
        [
          'Kadı efendinin yanına otur',
          { h: 1, iz: 'kadi' },
          '“Kaç para almıştın?” dedin. Saymaya başladı. Sayarken ağladı. Uyanınca Tokat kadısı da aynı düşü görmüş olacak.',
        ],
        [
          '“Müşkül kalsın”',
          { g: 1, s: -2 },
          'Meydan bir an sustu, sonra kahkaha koptu. Uyandığında subaşının eli mühre gitmedi.',
        ],
        [
          'Defterlerin kapanışını seyret',
          { h: 2, tf: -2 },
          'Son defter kapanırken çıkan ses, bir kuşun kanadı gibiydi.',
        ],
      ],
    ),
    d(
      'd_balik',
      'Yürüyen bir öküz, sırtında deniz',
      'Balığı öküze yüklemişler',
      'Yeri göğü taşıyan öküzle balığın işi bitmiş. Balığı öküze yüklemişler, geliyorlar. “Buralarda sohbet yeri gördün mü?” diye soruyor öküz. “Çok taşıdık, biraz oturalım.”',
      [
        [
          'Onları meclise götür',
          { y: 1, o: 1, h: 1 },
          'Yük inince dünya düşmedi. Bir tek beylerin sarayları biraz sallandı.',
        ],
        [
          'Yükün altına gir',
          ['cezbe', 8],
          { h: 2, r: 1 },
          'Bir an her şey senin sırtındaydı. Hafifti, çünkü herkes biraz taşıyordu.',
          { h: 1, k: 1 },
          'Ezildin. Öküz “alışırsın” dedi.',
        ],
        ['“Taşımasanız ne olur?”', { g: 1, is: 2 }, 'Öküz balığa baktı. Bunu ilk kez düşünüyorlardı.'],
      ],
    ),
  ];
  KARTLAR.ruya2 = [
    d(
      'd_col',
      'Hiçbir şey',
      'Sonu olmayan yol',
      'Çölün ortasında bir yol, yolun sonu yok. Çağırıyorsun, cevap gelmiyor. Bir daha çağırıyorsun. Başını tacından içeri çekiyorsun: ne sahra kalıyor ne yol. Kum, gök ve çağıran ses aynı yerden geliyor. İçinden.',
      [
        [
          '“Âlem-i kül vücûd-ı cân ben oldum”',
          { h: 2, k: 1 },
          'Söyleyen de duyan da sendin. Kimse kalmayınca kimse yalnız değildi.',
        ],
        ['Yine çağır', { y: 1, h: 1 }, 'Bu sefer biri cevap verdi. Sesi seninkine benziyordu ama daha gençti.'],
        ['Yolun üstüne uzan', { n: 2, da: -3 }, 'Yol altından geçti gitti. Bir yere varması gereken sen değilmişsin.'],
      ],
      BN + ' Tırnak içindeki dize Kaygusuz Abdal’ındır.',
    ),
    d(
      'd_uyan',
      '',
      'Külhan köşesi',
      'Bir külhanın bucağında uyanıyorsun. Yer yerinde, gök yerinde. Avucunda bir tutam kum var. “Sayıkladın,” diyor külhancı, “ama güzel sayıkladın.”',
      [
        [
          'Kâğıt kalem iste, düşü yaz',
          { t: 1, n: 1 },
          '“Ben bir düş gördüm, sayıkladım,” diye başladın. Külhancı okuma bilmiyordu, en çok o beğendi.',
        ],
        ['Külhandakilere anlat', { o: 1, y: 1, k: 1 }, 'Tabirini herkes başka yaptı. Hepsi doğru çıktı.'],
        ['Kumu üfle, sus', { h: 1, s: -1 }, 'Kum havada bir an bir şehre benzedi, sonra küle karıştı.'],
      ],
      MG,
    ),
  ];
  const w = (id, b, x, c, n, ek = {}) => ({ id, b, x, c, n, ...ek });
  KARTLAR.koy.push(
    w(
      'w_sahte',
      'Bol cübbeli',
      'Köy meydanında bir şeyh. Cübbesine iki kişi daha sığar. Hasta gibi yavaş konuşuyor, dudağını büzüyor, arada bir ah çekiyor. Müritleri fısıldıyor: “Kırk gündür oruçlu.” Önündeki sini adak dolu, yeninin içi yağlı.',
      [
        [
          'Yenindeki böreği halka göster',
          ['cesaret', 8],
          { o: 2, A: 1, G: 2, k: 1 },
          'Börek meydana düştü. Önce sessizlik, sonra bir çocuk güldü. Adaklar sahiplerine döndü, biri sende kaldı.',
          { k: 2, G: -1, s: 1 },
          'Halk seni taşladı. Şeyh senin için dua etti, yavaş yavaş.',
        ],
        [
          'Onun gibi konuşmaya başla',
          ['dil', 8],
          { k: 2, h: 1, y: 1 },
          'Sen de inledin, büzüldün, ah çektin. Hangisi şeyh karıştı. İkinizin de elini öpen oldu, o utandı.',
          { k: 2 },
          '“Şeyhle eğleniyor!” dediler. Eğleniyordun.',
        ],
        ['Sininin ucuna otur, payına düşeni ye', { r: 2, h: -1 }, 'Sana göz kırptı. Meslekten sandı.'],
      ],
      'Kaygusuz Abdal’ın Budalanâme’sinde sahte mürşitlere yönelttiği eleştiriden esinlendi. Köy ve kişiler kurmacadır.',
    ),
    w(
      'w_vaiz',
      'Vaizle atışma',
      'Köy odasının önünde koca sarıklı bir vaiz, seni görünce sesini yükseltiyor: “İşte iblisin yolcuları!” Bölüğünden biri bendire vuruyor: düm. Vaiz bir daha bağırıyor. Düm.',
      [
        [
          'Her cümlesine bir düm koy',
          ['cezbe', 8],
          { k: 2, h: 2, G: 1 },
          'Vaaz bir süre sonra makama oturdu. Vaiz fark ettiğinde halk el çırpıyordu.',
          { k: 2, s: 1 },
          'Bendirin derisi patladı. Son söz ona kaldı, ilk kez hoşuna gitmedi.',
        ],
        [
          '“Hakk’ın yarattığı kul sana ne eyledi?”',
          ['dil', 9],
          { o: 1, t: 1, G: 1 },
          'Vaiz ağzını açtı. Cevap yerine yaşlı bir kadın “doğru söyler” dedi.',
          { s: 2 },
          'Cevabı uzundu, subaşına kadar gitti.',
        ],
        [
          'Sarığın altında kalmış yüzüne gülümse, geç',
          { h: 1, k: 1 },
          '“Neye gülüyor bu?” dedi. Akşama kadar yüzünü yokladı.',
        ],
      ],
      'Abdal–vaiz atışması şiirlerde sık işlenen bir sahnedir. Bu karşılaşma kurmacadır.',
    ),
    w(
      'w_is',
      'İş sevmez ışık',
      'Hasat vakti. Tarladakiler doğrulup sana bakıyor. “İşten kaçıp ışık olmuş,” diyor biri. Beyin adamı gülüyor: “Bak bu herif de senin sırtından yiyor.” Köylü ikinize de bakıyor.',
      [
        [
          'Orağı al, akşama kadar biç',
          { o: 2, r: 1, h: -1 },
          'Ellerin su topladı. Akşam sofrada yerini kimse sormadı.',
        ],
        [
          '“Benim yediğim bir lokma. Onunki kaç ambar?”',
          ['dil', 8],
          { o: 2, g: 1, k: 1 },
          'Köylü parmaklarıyla saymaya başladı. Ambarda parmağı bitti.',
          { k: 2, s: 1 },
          '“Lafı da tok karnına konuşur,” dediler.',
        ],
        [
          'Ağacın altına uzan: “İş sevmez ışığım ben”',
          { k: 2, h: 1 },
          'Kızdılar. Sonra teker teker gelip gölgene oturdular. Su molası ilk kez o kadar uzun sürdü.',
        ],
      ],
      '“Işık” adı Osmanlı belgelerinde bu dervişler için kullanılır. Sahne kurmacadır.',
    ),
  );
  KARTLAR.yol.push(
    w(
      'w_uyuyan',
      'Uyuyan yolcu',
      'Yol üstündeki zaviyede bir yolcu uyuyor: kadılığa gidiyormuş, sakalı göğsünde, kavuğu başucunda. Dervişlerden biri usturayı bilemiş, sana bakıyor. “Sabah sudan yüzüne bakınca ne der?”',
      [
        [
          'Dört vuruş. Uyandırmadan',
          { k: 2, h: 1, y: 1 },
          'Sabah pınara eğildi, bağırdı: “Beni değil, bir ışığı uyandırmışsınız! Ben hâlâ içeride uyuyorum!” Aramaya gitti.',
        ],
        [
          'Kavuğu başına koy, sakala dokunma',
          { s: -2, t: 1 },
          'Yolda her yerde “zaviyede temiz insanlar var” diye anlattı. Senin hakkında söylenen en kötü şeydi.',
        ],
        ['Usturayı yastığının altına bırak', { h: 2 }, 'Sabah bulmuş. Gitti, üç gün sonra kaşsız döndü.'],
      ],
      'Nasreddin Hoca’nın tekkede uyurken tıraş edildiği fıkradan esinlendi; Pertev Naili Boratav nakleder.',
    ),
  );
  KARTLAR.kasaba.push(
    w(
      'w_borek',
      'Sarayın böreği',
      'Bir hanım sultanın adamı, elinde örtülü tepsiyle seni arıyor. “Sultanım duanı ister, bu böreği yolladı.” Börek dumanı tütüyor. Bölüğün üç gündür aç.',
      [
        [
          '“Kendi eliyle mi yaptı?” Geri yolla',
          ['cesaret', 8],
          { h: 2, k: 1, o: 1, A: 2 },
          'Adam gitti, akşama döndü. Hamuru kalın, kenarı yanıktı. “Kendi yaptı,” dedi adam. “Ağlayarak.” Bu sefer yedin.',
          { k: 1, s: 1 },
          '“Beğenmemiş!” diye yayıldı. Kimse neyi beğenmediğini anlatmadı.',
        ],
        ['Al, bölüğe böl', { r: 3, h: -1 }, 'Herkes doydu. Kimse o gece semaha kalkmadı.'],
        ['Tepsiyi meydandaki çocuklara ver', { o: 1, G: 2, k: 1 }, 'Adam gözünü kapattı: “Ben görmedim, sen yedin.”'],
      ],
      'Şücâeddin Velî Velâyetnâmesi’nde Abdal Mehmed’in, hizmetçilerin yaptığı böreği padişahın anasına geri yollaması anlatılır. Buradaki konuşmalar oyunundur.',
    ),
  );
  KARTLAR.pazar.push(
    w(
      'w_comlek',
      'Çömlekçinin çarkı',
      'Çömlekçi çarkı döndürüyor. Aynı balçık önce testi oluyor, beğenmiyor, bozuyor; kâse oluyor, bozuyor; bir an sanki bir yüz. “Bu toprağı eski mezarlıktan alıyorum,” diyor usta. “İyi tutar.”',
      [
        [
          'Elini balçığa sok',
          ['cezbe', 8],
          { h: 2, n: 1 },
          'Parmakların toprağa karıştı. “Seni bir yerden tanıyorum,” dedi usta. Toprağa söylüyordu.',
          { h: 1 },
          'Kâse eğri çıktı. “En çok bunu isterler,” dedi usta, “kendilerine benzer.”',
        ],
        [
          '“Bu kâse geçen sefer kimdi?”',
          { h: 1, k: 1, t: 1 },
          'Usta elini çarktan çekti. “Bey de olur, dilenci de,” dedi. “Fırında ikisi de aynı ses çıkarır.”',
        ],
        [
          'Çarkı çevirmesine yardım et',
          { o: 1, A: 1 },
          'İkindiye kadar döndürdün. Payına bir çanak düştü, içine biri hemen bir şey koydu.',
        ],
      ],
      'Budalanâme’deki devriye bölümünden, Kaygusuz’un kendini çömlekçi balçığına benzettiği yerden esinlendi.',
    ),
  );
  KARTLAR.dag.push(
    w(
      'w_dis',
      'Diş kolyesi',
      'Yaşlı bir derviş boynundan ipi çıkarıyor. Dişler: kurt, ayı, bir ikisi insan. “Bunlar beni ısırmak isteyenlerin,” diyor, sonra gülüyor. Ağzında üç diş kalmış. “Çoğu benim.”',
      [
        [
          'Kendi dişini ekle',
          ['cesaret', 9],
          { h: 2, k: 1, e: 'Diş kolyesi' },
          'Taşla vurdun. Kan, sonra garip bir hafiflik. İpi ikiniz birden bağladınız.',
          { h: 1, r: -1 },
          'Diş çıkmadı, sallandı. “O da vaktini bilir,” dedi.',
        ],
        ['“Isıranı boynunda niye taşırsın?”', { h: 1, n: 1 }, '“Unutursam ben ısırırım,” dedi.'],
        [
          'Kolyeyi salla, sesini dinle',
          { h: 1, is: 1, k: 1 },
          'Çıngırak gibi değildi. Uzaktan yürüyen kalabalık gibiydi.',
        ],
      ],
      'Diş kolyesi oyuna yapımcısının isteğiyle girdi; okunan makalelerde doğrulanmadı. Bir abdal anlatısı olarak okuyun.',
    ),
  );
  OZEL.kadi_tovbe = w(
    'kadi_tovbe',
    'Kadı efendinin tacı',
    'Kadı seni kapıda karşılıyor, ayakta. Muhafız yok, kâtip yok. Kavuğunu çıkarıp masaya koyuyor, yanına mührü, yanına bir kese. “Dün gece bir düş gördüm,” diyor. “Bir meydanda yalnız kalmıştım.” Sana usturayı uzatıyor.',
    [
      [
        'Dört vuruşu sen yap',
        { t: 3, h: 2, s: -5, y: 2 },
        'Sakal, bıyık, saç, kaş. Aynaya bakınca güldü: “Bu adama ben olsam ceza keserdim.” Defterdeki adını silen de o oldu.',
      ],
      [
        '“Tıraş kolay. Önce keseyi sahiplerine dağıt”',
        { o: 4, s: -3, G: 2, is: 2 },
        'Üç köyü tek tek dolaştı, kapı kapı. Son kapıda kimse onu tanımadı, buna sevindi.',
      ],
      [
        '“Kal burada. Bize içeride biri lazım”',
        { s: -4, tf: -6, g: 1 },
        'Kavuğu yeniden taktı. O günden sonra senin dosyan hep bir alttaki dosyaydı.',
      ],
    ],
    VL + ' Hacı Bektaş Velâyetnâmesi’nde bir kadı, malını ve kadılığını bırakıp derviş olur.',
    { kim: 'kadi' },
  );
  // Başka donda doğmak: Kaygusuz'un "gâh" diye başlayan satırlarından
  window.GAH = [
    'Gâh beni kûze düzdi, gâh kâse düzdi.',
    'Gâh kul olup satıldum, dellâl olup satdum.',
    'Gâh deryâda mâhî, gâh daglarda âhû eyledi.',
    'Gâh avcı oldum avladum, gâh beni av eyleyüp avlatdı.',
    'Nice bin suretlerden göründüm.',
  ];
  window.DON_SOZ = {
    meczup: 'bir deli eyledi',
    gazi: 'eline kılıç verdi',
    hurufi: 'harf eyledi okuttu',
    sair: 'dile getirdi',
    nefirci: 'boynuz edip üfledi',
    baci: 'bir ana eyledi',
    ayici: 'dağda ayıya yoldaş etti',
  };
  SONLAR.fena[1] =
    'Gece bir çöl gördün. Ortasında bir yol, yolun sonu yok. Çağırdın, cevap gelmedi. Bir daha çağırdın, ses kendi içinden geldi: “Âlem-i kül vücûd-ı cân ben oldum.” Sabah teftişe gelenler boş bir post, sönmemiş bir çerağ ve duvarda kum tanelerinden bir iz buldu. Seni sonra Niksar’da, Şam’da, hiçbir yerde gördüler.';
}
window.DUS_IK = {
  d_seyh:
    '<path d="M20 60q-2-34 12-36 14 2 12 36z" fill="#efe4d2" stroke="#ffc46a" stroke-width="2"/><circle cx="32" cy="16" r="9" fill="#e3b48c" stroke="#ffc46a" stroke-width="2"/><path d="M24 18q8 26 16 0 0-3-8-3t-8 3z" fill="#fff"/><path d="M50 8v52" stroke="#c98a4a" stroke-width="3.500"/>',
  d_torba:
    '<path d="M20 26q12 6 24 0 16 18 6 32H14Q4 44 20 26z" fill="#8f5530" stroke="#ffc46a" stroke-width="2"/><path d="M18 24q14 8 28 0M22 22l-4-10M32 24V10M42 22l5-10" stroke="#ffc46a" stroke-width="3" fill="none"/>',
  d_agac:
    '<path d="M32 60V30M32 40L16 26M32 40l16-14" stroke="#c98a4a" stroke-width="5"/><g stroke="#4a160c" stroke-width="1.500"><circle cx="14" cy="22" r="9" fill="#ffd76a"/><circle cx="24" cy="11" r="9" fill="#ffd76a"/><circle cx="36" cy="8" r="8" fill="#7a3a4a"/><circle cx="46" cy="16" r="9" fill="#7a3a4a"/><circle cx="52" cy="27" r="8" fill="#7a3a4a"/></g>',
  d_pazar:
    '<path d="M32 58V10M12 16h40M12 16L5 36h14zM52 16l-7 20h14z" fill="#e0a92e" stroke="#ffc46a" stroke-width="3" stroke-linejoin="round"/><path d="M18 58h28" stroke="#ffc46a" stroke-width="5"/>',
  d_sayvan:
    '<path d="M4 34Q32-14 60 34q-7 6-14 0-7 6-14 0-7 6-14 0-7 6-14 0z" fill="#1f4e8c" stroke="#ffc46a" stroke-width="2"/><path d="M8 36v24M56 36v24" stroke="#ffc46a" stroke-width="3"/><g fill="#ffe3a0"><circle cx="22" cy="22" r="2"/><circle cx="34" cy="16" r="2.500"/><circle cx="44" cy="26" r="2"/></g>',
  d_geyik:
    '<path d="M18 58l3-22-3-14 8-6 14 2 4 8-9 4-3 28z" fill="#ffb35a" stroke="#4a160c" stroke-width="2"/><path d="M26 16Q12 10 14 0M18 8L8 6M32 16q2-12 14-14M38 6l10 4" fill="none" stroke="#ffd76a" stroke-width="3"/>',
  d_nemrud:
    '<path d="M8 60l48-8M8 52l48 8M14 46h36" stroke="#8f5530" stroke-width="6"/><path d="M32 46q-18-8-10-26 4 8 8 6-2-14 8-22-1 12 6 18 6 18-12 24z" fill="#f0702a" stroke="#ffe3a0" stroke-width="1.500"/>',
  d_behlul:
    '<path d="M2 48Q32 8 62 48v8H50q-6-14-12 0H26q-6-14-12 0H2z" fill="#a98bcb" stroke="#ffc46a" stroke-width="2"/><circle cx="32" cy="14" r="6" fill="#e3b48c" stroke="#ffc46a" stroke-width="2"/><path d="M24 26L46 6" stroke="#c98a4a" stroke-width="3"/>',
  d_sehir:
    '<path d="M22 60V44M42 60V44" stroke="#efe4d2" stroke-width="7"/><path d="M8 44V32h48v12zM14 32V21h36v11zM22 21V11h20v10z" fill="#2f8f9a" stroke="#ffc46a" stroke-width="2"/><path d="M22 11q10-12 20 0z" fill="#e0a92e"/><path d="M14 44v-6M24 44v-6M34 44v-6M44 44v-6M22 32v-5M32 32v-5M42 32v-5" stroke="#ffe3a0" stroke-width="3.500"/>',
  d_hesap:
    '<path d="M4 16q14-6 28 3 14-9 28-3v36q-14-6-28 3-14-9-28-3z" fill="#f1e2c2" stroke="#ffc46a" stroke-width="2"/><path d="M32 19v34M10 26h15M10 34h15M39 26h15" stroke="#4a160c" stroke-width="2.500"/><path d="M36 48l22-16" stroke="#d0442b" stroke-width="5"/>',
  d_balik:
    '<path d="M8 58V40q-4-12 10-12h26l10-6 4 10-6 6v20h-6V46H16v12z" fill="#8f5530" stroke="#ffc46a" stroke-width="2"/><path d="M12 18Q26 4 44 18 26 30 12 18zM14 18L4 10v16z" fill="#7fc0c9" stroke="#ffc46a" stroke-width="2"/><circle cx="38" cy="16" r="1.800"/>',
  d_col:
    '<path d="M2 44q30-10 60 0" stroke="#ffc46a" stroke-width="3" fill="none"/><path d="M26 62l5-20h2l5 20z" fill="#ffc46a" opacity=".7"/><circle cx="32" cy="22" r="10" fill="none" stroke="#ffe3a0" stroke-width="2.500" stroke-dasharray="4 4"/>',
};
