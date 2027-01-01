// YENİ DÜŞLER (1.1): eskilerin hepsi durur, bunlar üstüne eklenir. Düzeni ruya.js'tekiyle aynıdır.
// yr: düşün geçtiği sahne. bol: yalnız o diyarda görülür. Resimleri aşağıda, DUS_IK
{
  const N = 'Bu düş oyunun kendi sözüdür.';
  const d = (id, kapi, yr, b, x, c, ek = {}) =>
    KARTLAR.ruya.push({ id, kapi, yr, b, x, c, n: N, dus: 1, kd: '-', ...ek });

  d(
    'd_merdiven',
    'Yere yatırılmış bir merdiven',
    'ruya',
    'Yatan merdiven',
    'Kumun üstünde upuzun bir merdiven, yere yatırılmış. Bir kalabalık üstünde tırmanıyor: elleri basamakta, terliyorlar, birbirlerinin sırtına basıyorlar. En öndeki sana sesleniyor: “Kaçıncı kattayım?”',
    [
      [
        'Merdivenin yanında yürü',
        { h: 2, n: 1 },
        'Üç adımda öndekini geçtin. Yan gözle baktı, bakınca kendi ayağının yere değdiğini gördü.',
      ],
      [
        'Merdiveni kaldır, dik',
        ['cesaret', 8],
        { g: 1, y: 1, k: 1, h: 1 },
        'Dikilince boş kaldı. Hiçbir yere dayanmıyormuş. İnsanlar yerde oturup birbirinin sırtını ovdu.',
        { h: 1, k: 1 },
        'Ağırdı, üstünde çok kişi vardı. “Beni yukarı mı alıyorsun?” diye sevindiler.',
      ],
      [
        '“En üsttesin,” de',
        { k: 1, h: 1, s: -1 },
        'Oturdu, etrafına baktı. “Buradan her şey ne kadar yakın,” dedi. Hayatında ilk kez dinleniyordu.',
      ],
    ],
  );
  d(
    'd_gozcu',
    'Kapısı olmayan bir bekçi',
    'r_sehir',
    'Kapısız bekçi',
    'Çölün ortasında bir bekçi, elinde bir halka anahtar. Kapı yok, duvar yok. “Kapıyı ben doğmadan çalmışlar,” diyor, “ama nöbet nöbettir.” Anahtarların birinde senin adın kazılı.',
    [
      [
        'Anahtarı al, havada çevir',
        ['cezbe', 8],
        { h: 2, n: 1 },
        'Bir şey tık etti. Göğsünde bir yer açıldı, içeriden rüzgâr geldi. Bekçi ayağa kalktı: “Demek içerisi oradaymış.”',
        { h: 1 },
        'Boşta döndü. “Alışırsın,” dedi bekçi, “ben kırk yıldır her sabah çeviririm.”',
      ],
      [
        '“Nöbeti ben tutayım, sen uyu”',
        { o: 2, h: 1 },
        'Kumun üstüne kıvrıldı, hemen uyudu. Sen de beklemedin. Sabaha kadar hiçbir şey çalınmadı.',
      ],
      [
        'Anahtarları çocuklara oyuncak ver',
        { k: 1, y: 1, h: 1 },
        'Şıngırdatıp koştular. Bekçi arkalarından baktı, eli belinde, belinde bir şey yok. Omuzları iki karış yükseldi.',
      ],
    ],
  );
  d(
    'd_golgeler',
    'Sahipsiz gölgeler',
    'ruya',
    'Gölge pazarı',
    'Bir pazar kurulmuş, tezgâhlarda gölge satılıyor. Bir beyin gölgesi topuza sarılmış, bir çocuğunki mendil kadar. Tezgâhtar yere bakıyor: “Seninkini getirmişsin, iyi. Çoğu evde unutuyor.”',
    [
      [
        'Kendi gölgeni sat',
        { A: 2, h: 1, s: -1 },
        'Güneşe çıktın, arkanda kimse yoktu. Takip eden biri üç gün boş yere baktı.',
      ],
      [
        'Beyin gölgesini aç, silkele',
        ['cesaret', 8],
        { g: 2, h: 1, is: 1 },
        'İçinden on köylünün gölgesi döküldü. Beyinki kalmadı, meğer hiç yokmuş.',
        { k: 1, g: 1 },
        'Ağırdı, ucu elinden kaçtı. Yere düşünce yer karardı. Topladın, katladın, geri koydun.',
      ],
      [
        'Çocuğun gölgesini al, sahibini ara',
        { h: 2, G: 1 },
        'Bir ağacın altında ağlıyordu. Ayağına taktın. Önce gölge güldü.',
      ],
    ],
  );
  d(
    'd_terzi',
    'Makas sesi',
    'r_sehir',
    'Göğü biçen terzi',
    'Bir terzi göğü sermiş önüne, bulutların kenarından kesiyor. “Fermana göre herkese bir gömlek,” diyor, “ama kumaş hep beylere çıkıyor.” Ağzında iğneler var, konuştukça parlıyor.',
    [
      [
        'Makası tersine tut: önce yamalıkları biç',
        ['dil', 8],
        { o: 2, h: 1, y: 1 },
        '“Yamadan başlayan olmamıştı,” dedi. Herkese bir parça mavi düştü. Beylerinki de bir parçaydı.',
        { h: 1 },
        '“Ölçü bana ait değil,” dedi. İğnenin birini yakana taktı, ne olur ne olmaz.',
      ],
      [
        'Gömleğini çıkar, tezgâha koy',
        { h: 3, r: -1 },
        'Terzi baktı, iğneleri ağzından çıkardı. “Bunu kim dikti?” dedi. “Üstümde büyüdü,” dedin.',
      ],
      [
        'Bir kenarından tut, birlikte katlayın',
        { h: 1, n: 1 },
        'Gök katlandıkça küçüldü, sonunda bir mendil oldu. Terzi alnını sildi, geri açtı.',
      ],
    ],
  );
  d(
    'd_kervan',
    'Yüksüz bir deve katarı',
    'ruya',
    'Yolu taşıyan develer',
    'Kırk deve, sırtlarında yük yok. Kervanbaşı en arkada. “Yolu taşıyoruz,” diyor. “Biz geçince arkada yol kalmaz, dürer yükleriz. Öndekiler şikâyetçi değil.” Arkana bakıyorsun, geldiğin yol yok.',
    [
      [
        'Bir devenin yükünü çöz, yolu ser',
        { K: 1, T: 1, y: 1, h: 1 },
        'Açıldı, açıldı, bir köyün kapısına kadar vardı. Kapıda biri bekliyordu, yolu yokmuş diye gidememiş.',
      ],
      [
        'Yolsuz yere yürü',
        ['cesaret', 8],
        { h: 2, n: 1, g: 1 },
        'Ayağını bastığın yer yol oldu. Kervanbaşı arkandan dürmeye yetişemedi.',
        { h: 1, n: 1 },
        'Kuma battın. Bir deve çöktü, sana baktı, kalk der gibi bekledi.',
      ],
      [
        '“Bana da bir parça kes”',
        { n: 2 },
        'Bir kulaç yol verdi, katlayıp koynuna koydun. Uyanınca yoktu, ama ayağın hafifti.',
      ],
    ],
  );
  d(
    'd_ekmek',
    'Uzaktan taze ekmek kokusu',
    'r_ates',
    'Dağ kadar ekmek',
    'Çölün ortasında dağ gibi bir ekmek, dumanı üstünde. Etrafında bir halka insan, hepsinin elinde bıçak, kimse ilk dilimi kesmiyor. “Önce kimin olduğuna karar verilecek,” diyorlar. “Yedi yıldır kadıyı bekliyoruz.” Hâlâ sıcak.',
    [
      [
        'Bıçaksız kopar, ağzına at',
        ['cesaret', 7],
        { r: 2, o: 1, h: 1 },
        'Halkadan bir ah sesi geldi. Sonra yedi yıllık açlık yürüdü. Kadı vardığında kırıntı vardı, onu da kuşlara verdiler.',
        { r: 1, k: 1 },
        'Elin yandı, ağzın yandı. “Usulsüz yedi!” dediler, bir yandan yutkunarak.',
      ],
      [
        'Un kimindi, odun kimindi, sor',
        { o: 2, is: 1 },
        'Bir el kalktı, bir el daha. Bıçaklı olanlardan hiçbirininki kalkmadı.',
      ],
      ['Dibine kıvrıl, ısın', { h: 2, da: -1 }, 'Sırtın ekmeğe dayalı uyudun. Düşün içinde bir düş, o da kokuyordu.'],
    ],
  );
  d(
    'd_mektup',
    'Kumda yarı gömülü bir kâğıt',
    'ruya',
    'Adressiz mektup',
    'Kumdan bir mektup çıkarıyorsun. Mührü kırık. İçinde tek satır: “Geldiğini duydum, kapıyı açık bıraktım.” Altında imza yok, üstünde ad yok. Yazı hem senin yazın hem değil.',
    [
      [
        'Altına “Yoldayım” yaz, bırak',
        { h: 2, y: 1 },
        'Kum yavaşça aldı. Biri yarın bulacak, kendine yazılmış sanacak. Haklı olacak.',
      ],
      [
        'Yüksek sesle oku',
        ['dil', 8],
        { h: 1, t: 1, y: 2 },
        'Sesin gittikçe kalabalıklaştı. Her yandan birileri kapısını açık bırakmak için eve koştu.',
        { h: 1 },
        'Son kelimede sesin kısıldı. Kâğıt senin yerine fısıldadı.',
      ],
      [
        'Koynuna koy',
        { n: 2, da: -1 },
        'Uyanınca bir kapı gıcırtısı duydun. Hangi kapı olduğunu bilmiyordun, bilmek de istemedin.',
      ],
    ],
  );
  d(
    'd_saat',
    'Damlayan bir su saati',
    'r_kopru',
    'Damlayı tutan adam',
    'Koca bir su saati. Altında bir adam avucunu açmış, düşen damlayı tutuyor, yere düşürmüyor. “Bu düşerse yarın olur,” diyor. “Yarın vergi günü.” Bütün köy arkasında, nefesini tutmuş.',
    [
      [
        'Sen de avucunu aç',
        { o: 2, G: 1, h: 1 },
        'Kolun uyuştu, bir başkası girdi altına, sonra bir başkası. Yarın o yıl epey geç geldi.',
      ],
      [
        'Damlayı iç',
        ['cezbe', 8],
        { h: 3, tf: -1 },
        'Yarın içinde kaldı. Karnında bir güneş doğdu, kimse görmedi, tahsildar da.',
        { h: 1, k: 1 },
        'Boğazına kaçtı, öksürdün. Yarın geldi ama hıçkırarak.',
      ],
      [
        '“Bırak düşsün, biz de yarın olalım”',
        { g: 1, y: 1, is: 1 },
        'Damla düştü. Köylüler ertesi gün hep birlikte kapıda duruyordu. Tahsildar saydı, vazgeçti.',
      ],
    ],
  );
  d(
    'd_kuslar',
    'Sayım yapan kuşlar',
    'r_agac',
    'Eksik kuş',
    'Bir ağaçta otuz dal, her dalda bir kuş. Sayıyorlar, hep yirmi dokuz çıkıyor. Kavga büyüyor. Sayan her seferinde kendini unutuyor. Dönüp sana bakıyorlar: “Sen dışarıdan sayarsın.”',
    [
      [
        'Say, kendini de ekle',
        { h: 1, y: 2 },
        '“Otuz bir,” dedin. Sustular. Sonra biri yanındaki dalı gagasıyla temizledi.',
      ],
      [
        'Kuş diliyle say',
        ['cezbe', 8],
        { h: 2, n: 1, t: 1 },
        'Kuş dilinde bir ile hep aynı kelimeymiş. Sayım bitti, uçtular, gölgeleri tekti.',
        { h: 1, k: 1 },
        'Bir yerde yanlış öttün. Çok ayıp bir şey söylemişsin, yavruların kulağını kapattılar.',
      ],
      [
        '“Eksik olan gelmeyecek, onsuz da uçun”',
        { g: 1, h: 1 },
        'Havalandılar. Ağacın dibinde bir kuş kaldı, utangaç. “Ben saymayı severdim,” dedi.',
      ],
    ],
  );
  d(
    'd_duvar',
    'Kendi kendine örülen bir duvar',
    'r_kulhan',
    'Taşların sohbeti',
    'Bir duvar kendi kendine örülüyor. Taşlar sırayla yerine çıkıyor, alttakiler homurdanıyor. En alttaki taş sana dönüyor: “Ben buraya bir geceliğine gelmiştim.”',
    [
      [
        'Alttaki taşı çek',
        ['cesaret', 8],
        { g: 2, T: 2, h: 1 },
        'Duvar oturdu, sonra yattı, sonra düz bir yol oldu. Taş gerindi: “Üç yüz yıl süren bir gece.”',
        { T: 1, k: 1 },
        'Elin ezildi, taş yerinden oynamadı ama sana teşekkür etti. Kimse denememişti.',
      ],
      [
        'En üste sen otur',
        { h: 1, k: 1, n: 1 },
        'Manzara güzeldi. Aşağıdan ses geldi: “O da ağır.” İndin, özür diledin.',
      ],
      [
        'Taşlara yer değiştirt',
        { o: 2, t: 1 },
        'Her gece bir sıra iniyor, bir sıra çıkıyor. Duvar hâlâ ayakta, artık kimse homurdanmıyor.',
      ],
    ],
  );
  d(
    'd_dugun',
    'Yüzü örtülü bir düğün alayı',
    'ruya',
    'Kendi düğünün',
    'Davul sesi, meşaleler. Bir düğün alayı seni görünce duruyor, önünde eğiliyor. Herkesin yüzünde örtü. “Nihayet geldin,” diyorlar. “Gelin de sensin, damat da. Bir tek şahit eksik.”',
    [
      [
        'Örtüleri tek tek kaldır',
        ['cezbe', 8],
        { h: 3, k: 1 },
        'Altlarından yaşların çıktı: yedi, on yedi, kırk, daha gelmemiş olanlar. Hepsi halaya durdu, en ihtiyarı başı çekti.',
        { h: 1, n: 1 },
        'İlkinin altında bir örtü daha vardı. Onun da altında. Güldün, bıraktın.',
      ],
      [
        'Davulcuyu şahit yaz',
        { h: 1, y: 1, o: 1 },
        '“Bana hep çal derler,” dedi davulcu, “ilk kez ad sordular.” Sabaha kadar para almadan çaldı.',
      ],
      [
        'Alaydan bir tabak pilav al, sıvış',
        { r: 2, k: 1 },
        'Arkandan pirinç attılar. Uyanınca saçından üç tane çıktı, kuş yedi.',
      ],
    ],
  );
  d(
    'd_agizsiz',
    'Sessizce konuşan bir kalabalık',
    'r_sehir',
    'Dillerini rehin verenler',
    'Bir meydan dolusu insan, ağızları oynuyor, ses yok. Tahtın önünde bir küp, içi kıpır kıpır. Bir kâtip açıklıyor: “Dillerini borca rehin verdiler. Faizi de susmak.”',
    [
      [
        'Küpü devir',
        ['cesaret', 9],
        { g: 2, is: 2, h: 1 },
        'Bütün sözler birden çıktı. Meydan önce gürültü oldu, sonra tek bir “yeter” oldu. Kâtip kalemini yuttu.',
        { g: 1, s: 1 },
        'Küp ağırdı, yalnız ağzı çatladı. İçinden bir türkü sızdı, yarısı. Yarısı yetti.',
      ],
      [
        'Onların yerine sen konuş',
        ['dil', 8],
        { o: 2, h: 1, k: 1 },
        'Dudaklarına baktın, söyledin. Hepsinin sesi sende birikti, boğazın kalın, sözün uzun oldu.',
        { h: 1, k: 1 },
        'Yanlış okudun. “Ekmek” diyeni “ekmem” diye bağırdın. Başlarını salladılar: o da doğruydu.',
      ],
      [
        'Parmaklarınla konuşmayı öğret',
        { y: 1, t: 1, o: 1 },
        'Elleri rehin değildi. Meydan bir anda kuş dolu bir ağaca döndü. Kâtip hiçbir şey duymadı, rahatladı.',
      ],
    ],
  );
  d(
    'd_kandil',
    'Sönmekten korkan bir kandil',
    'r_kulhan',
    'Titreyen kandil',
    'Karanlıkta küçücük bir kandil titriyor. “Sakın bana bakma,” diyor, “bakınca sönüyorum.” Etrafı zifiri. Karanlığın içinden bir nefes sesi geliyor, büyük, yavaş, hiç de kötü niyetli değil.',
    [
      [
        'Arkanı dön, ona yaslan',
        { h: 2, da: -2 },
        'Sırtın ısındı. Sen bakmayınca kandil büyüdü, karşı duvarda gölgen kadar oldu.',
      ],
      [
        'Karanlığa seslen',
        ['cezbe', 8],
        { h: 2, n: 1, y: 1 },
        '“Korkutmak istemedim,” dedi karanlık. “Işığın geldiği yeri tutuyorum, düşmesin.” İkisi ilk kez tanıştı.',
        { h: 1 },
        'Cevap vermedi, ama nefesini tuttu. Kandil bir an dimdik yandı.',
      ],
      [
        'Üfle',
        { h: 1, k: 1, s: -1 },
        'Söndü. Karanlık hiç de karanlık değilmiş: herkes oradaymış, birbirine bakıyormuş.',
      ],
    ],
  );
  d(
    'd_ip',
    'Göğe çıkan bir ip',
    'r_agac',
    'İpin öbür ucu',
    'Gökten bir ip sarkıyor, ucu elinde. Çekiyorsun, yukarıdan da biri çekiyor. Bir sen, bir o. Yanında kuyruk olmuş insanlar bekliyor: “Yukarıdaki kim?” diye soruyorlar. “Kuvvetli mi?”',
    [
      [
        'İpi bırakma, tırman',
        ['cesaret', 8],
        { h: 2, n: 1, g: 1 },
        'Tırmandın, vardın. Yukarıda bir kuyruk insan, önlerinde elinde ip tutan biri. Yüzü sana benziyordu, terlemişti.',
        { h: 1 },
        'Yarı yolda kolun kesildi. Yukarıdaki seni yavaşça indirdi, sonra ipi salladı: bir daha.',
      ],
      [
        'İpe bir çıkın bağla, yukarı yolla',
        { r: -1, h: 2, y: 1 },
        'Çıkın gitti. Az sonra başka bir çıkın indi. İçinde yarım soğan, yarım ekmek, bir de “kolay gelsin”.',
      ],
      [
        'Kuyruktakilere de tutturt',
        { o: 2, is: 1 },
        'Hep birden asıldınız. Gök bir karış indi, yıldızlara eli değdi çocukların.',
      ],
    ],
  );

  // MARAŞ, ANTAKYA, KONYA: her birine ikişer düş daha
  d(
    'd_cadirlar',
    'Yürüyen kara çadırlar',
    'oba',
    'Çadırların göçü',
    'Boş çadırlar yola düşmüş, direklerini ayak etmiş yürüyor. Önde en eskisi, kıl kara. “İnsanlar bir yere yerleşmiş,” diyor, “biz yaylayı bırakmadık.” Eteğinin altından bir çocuk sesi geliyor.',
    [
      [
        'Eteğini kaldır, çocuğa bak',
        ['cezbe', 8],
        { h: 2, n: 1, y: 1 },
        'İçeride kimse yoktu, yalnız ocak yanıyordu ve bir beşik sallanıyordu. Çadır utandı: “Sesini sakladım, belki geri isterler.”',
        { h: 1 },
        'Rüzgâr kapattı. “Uyuyor,” dedi çadır. Hangi yılda uyuduğunu söylemedi.',
      ],
      [
        'İplerini tut, birlikte yürü',
        { h: 1, o: 2 },
        'Bir pınarın başında durdular, diz çöktüler. Hiç kimse kazık çakmadı, hiçbiri uçmadı.',
      ],
      [
        '“Kim yerleştirdi onları?”',
        { g: 1, is: 2 },
        'Kara çadır durdu, bütün çadırlar durdu. Rüzgâr aralarında dolaştı, adı alçak sesle söylendi.',
      ],
    ],
    { bol: 'maras' },
  );
  d(
    'd_tasaskerler',
    'Kabartmadan inen asker',
    'harabe',
    'Terhis',
    'Devrik bir taştan bir asker iniyor, yarısı hâlâ kabartma. Kalkanını sana uzatıyor. “Hangi savaştayız?” diyor. “Bin yıldır bir emir bekliyorum, kimin emri olduğunu unuttum.”',
    [
      [
        '“Terhis oldun, evine git”',
        ['dil', 8],
        { h: 2, g: 1, o: 1 },
        'Miğferini çıkardı, içinden kum döküldü. Bir köy adı söyledi, yön sordu. Köy hâlâ oradaydı.',
        { h: 1 },
        '“Yazılı mı?” dedi. Avucuna bir çizgi çektin. Okuyamadı, ama öptü.',
      ],
      [
        'Kalkanı ters çevir, içine su koy',
        { h: 1, y: 1, k: 1 },
        'Köpek içti, sonra o içti, sonra sen. Kalkan ilk kez bir şeyi korumuyor, taşıyordu.',
      ],
      [
        'Taştaki yerine sen yat',
        { h: 2, s: -2 },
        'Bir gece kabartma oldun. Arayanlar önünden geçti, biri burnuna dokundu: “Ne güzel oymuşlar.”',
      ],
    ],
    { bol: 'maras' },
  );
  d(
    'd_dutdal',
    'Fısıldayan bir dut ağacı',
    'r_agac',
    'İpek böceğinin sorusu',
    'Bir dut yaprağının üstünde parmak kadar bir böcek. Etrafına bir ev örüyor, son deliği kapatmadan sana bakıyor: “Çıkınca kanadım olacak diyorlar. Ama ipeği isteyen, çıkmamı istemiyor. Kapatayım mı?”',
    [
      [
        '“Kapat, ben beklerim”',
        { h: 2, G: 1 },
        'Başında oturdun. Bir tüccar geldi, seni görünce gitti. Sabah ince bir çıtırtı oldu, ak bir kanat yüzüne değdi.',
      ],
      [
        'Deliği açık bırak, ipten bir uç al',
        ['dil', 8],
        { h: 1, o: 1, A: 2 },
        'Uç uzadı, uzadı, bir köyün bütün yakalarını dikti. Böcek içeriden saydı, eksilmedi.',
        { h: 1, A: 1 },
        'İp koptu. “Sabırsızsın,” dedi böcek, “sen de ördür kendini biraz.”',
      ],
      [
        '“Kanadı sonra düşün, yaprağı ye”',
        { r: 2, y: 1 },
        'Oturdunuz, yediniz. Ağaç ikinize de yetti. Kanat meselesi baharın sonuna kaldı.',
      ],
    ],
    { bol: 'antakya' },
  );
  d(
    'd_kiyikapi',
    'Deniz üstünde yürüyen bir ışık',
    'deniz',
    'İki denizin kapısı',
    'Deniz ikiye ayrılmış, bir yarısı tatlı bir yarısı tuzlu, arada bir kapı. Yeşil giyimli biri eşikte oturmuş, bir ayağı birinde bir ayağı ötekinde. “Geçen çok olur,” diyor, “eşikte oturan az.”',
    [
      ['Yanına otur', { h: 3 }, 'Bir şey konuşmadınız. Kalkarken yer yeşermişti, oturduğun yer. Onunki zaten çayırdı.'],
      [
        'İki sudan birer avuç al, karıştır',
        ['cezbe', 8],
        { h: 2, n: 1, y: 1 },
        'Avucunda bir balık belirdi, küçücük, telaşsız. İki suda da yüzdü. “Arıyordum bunu,” dedi yeşil giyimli.',
        { h: 1 },
        'Tuzlu kazandı. “Ağlamış birinin elinden içilir o,” dedi, eğilip içti.',
      ],
      [
        '“Kapıyı kim koydu?”',
        { t: 2, n: 1 },
        '“Sen sorunca belirdi,” dedi. Bir daha baktın, kapı yoktu, eşik duruyordu.',
      ],
    ],
    { bol: 'antakya', kd: 'seyh' },
  );
  d(
    'd_neyistan',
    'Rüzgârsız sallanan kamışlar',
    'su',
    'Kamışlığa dönüş',
    'Bir kamışlık. Kamışların arasında kesilmiş neyler dolaşıyor, her biri kendi kökünü arıyor. Biri sana çarpıyor, özür diliyor: “Yarası benimkine benziyordu, sandım ki sensin.”',
    [
      [
        'Üfle, sesi kökünü bulsun',
        ['cezbe', 8],
        { h: 3, n: 1 },
        'Kamışlardan biri titredi, cevap verdi. İkisi sarıldı, ses kesildi. Hayatında duyduğun en güzel sessizlikti.',
        { h: 1 },
        'Nefesin çatladı. Bütün kamışlık öksürdü, sonra hep birden güldü.',
      ],
      [
        'Suya otur, dönenleri karşıla',
        { h: 1, y: 2 },
        'Gelen geldi. Kimi yanıktı, kimi kırık. Sazlık hiçbirine nerede kaldığını sormadı.',
      ],
      [
        '“Dönme, yolda daha güzel ötüyorsun”',
        { h: 1, k: 1, t: 1 },
        'Durdu, düşündü, iki perdeyi birden açtı. “Haklısın,” dedi, “ama arada bir uğrarım.”',
      ],
    ],
    { bol: 'konya' },
  );
  d(
    'd_ates_bostan',
    'Kaynayan bir kazanın türküsü',
    'matbah',
    'Kazandaki nohut',
    'Koca bir kazan kaynıyor, içinden bir nohut zıplayıp kenara tutunuyor: “Beni niye kaynatıyorsun?” Aşçı kepçeyle dokunuyor: “Daha pişmedin.” Nohut sana dönüyor: “Sen söyle, piştim mi?”',
    [
      [
        'Yanına, kazana gir',
        ['cesaret', 8],
        { h: 3, n: 1 },
        'Önce yandın, sonra sıcakladın, sonra ısındın. Nohutla yan yana döndünüz. Aşçı kepçeyi bıraktı.',
        { h: 1, r: 1 },
        'Ayağını soktun, çektin. “Ben de öyle başlamıştım,” dedi nohut.',
      ],
      [
        'Ağzına at, tat',
        { r: 2, h: 1 },
        '“Oldum mu?” diye sordu boğazından. “Oldun,” dedin. Gece boyu içinde biri şükretti.',
      ],
      [
        'Aşçıya “ya sen, piştin mi?” de',
        { k: 1, h: 2 },
        'Kepçe elinde kaldı. Uzun uzun kazana baktı. Sonra önlüğünü çıkardı, bir parmağını suya soktu.',
      ],
    ],
    {
      bol: 'konya',
      n: 'Mevlânâ’nın Mesnevî’sindeki nohut ile aşçı kadın hikâyesinden esinlendi. Konuşmalar oyunundur.',
    },
  );

  // KAPI RESİMLERİ: öncekilerin çizgisinde, 64 x 64
  const K = 'stroke="#ffc46a" stroke-width="2"';
  Object.assign(DUS_IK, {
    d_merdiven: `<path d="M4 46L56 30M8 56L60 40M12 44l4 10M22 41l4 10M32 38l4 10M42 35l4 10M52 32l4 10" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/><g fill="#e3b48c" ${K}><circle cx="20" cy="30" r="5"/><circle cx="38" cy="24" r="5"/></g>`,
    d_gozcu: `<circle cx="32" cy="22" r="13" fill="none" stroke="#e0a92e" stroke-width="4"/><path d="M22 32l-8 24M32 35v25M42 32l8 24" stroke="#ffd76a" stroke-width="4" stroke-linecap="round"/><path d="M14 56l6 2M32 60h7M50 56l5-3" stroke="#ffd76a" stroke-width="4"/>`,
    d_golgeler: `<path d="M6 22h52v8H6z" fill="#c9463a" ${K}/><path d="M10 30v28M54 30v28" stroke="#8f5530" stroke-width="4"/><path d="M20 58q-2-20 6-22 8 2 6 22zM36 58q-1-14 5-16 6 2 5 16z" fill="#2b1526" ${K}/>`,
    d_terzi: `<path d="M4 14q28-10 56 0v22q-28-8-56 0z" fill="#1f4e8c" ${K}/><g fill="#ffe3a0"><circle cx="16" cy="20" r="2"/><circle cx="48" cy="22" r="2"/></g><path d="M24 60l14-32M40 60L26 28" stroke="#efe4d2" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="58" r="5" fill="none" stroke="#e0a92e" stroke-width="3"/><circle cx="42" cy="58" r="5" fill="none" stroke="#e0a92e" stroke-width="3"/>`,
    d_kervan: `<path d="M8 50V38q0-6 6-6 4-12 10 0 5-11 10 0h6l6-14 8 2-2 6-4 1-4 14q-2 5-6 5v10h-5V46H18v10h-6z" fill="#c98a4a" ${K}/><path d="M2 60q30-6 60 0" stroke="#ffe3a0" stroke-width="3" fill="none" stroke-dasharray="6 5"/>`,
    d_ekmek: `<path d="M4 54Q6 20 32 20t28 34z" fill="#d99a4e" ${K}/><path d="M18 32l6 10M30 27l5 11M42 31l4 9" stroke="#8f5530" stroke-width="3.500" stroke-linecap="round"/><path d="M22 14q-4-5 0-10M34 13q-4-5 0-10M45 15q-4-5 0-10" stroke="#ffe3a0" stroke-width="2.500" fill="none"/>`,
    d_mektup: `<path d="M10 16h40l6 26-40 4z" fill="#f6ecd2" ${K}/><path d="M10 16l24 16 16-16" fill="none" stroke="#8f5530" stroke-width="2.500"/><circle cx="34" cy="32" r="5" fill="#c9463a"/><path d="M2 52q30-12 60 0v10H2z" fill="#c98a4a"/>`,
    d_saat: `<path d="M18 4h28v14L36 30v4H28v-4L18 18z" fill="#7fc0c9" ${K}/><path d="M32 38q-5 7 0 9 5-2 0-9z" fill="#cfe9ea"/><path d="M12 56q20-10 40 0-8 6-20 6t-20-6z" fill="#e3b48c" ${K}/>`,
    d_kuslar: `<path d="M32 62V24M32 44L12 32M32 38l20-10" stroke="#8f5530" stroke-width="4"/><g fill="#e0a92e" ${K}><path d="M4 30q6-10 14-4l5-2-4 6q-6 8-15 0z"/><path d="M44 25q6-10 14-4l5-2-4 6q-6 8-15 0z"/><path d="M24 20q6-10 14-4l5-2-4 6q-6 8-15 0z"/></g>`,
    d_duvar: `<g fill="#b9a48a" ${K}><path d="M4 48h18v12H4zM24 48h16v12H24zM42 48h18v12H42zM12 34h18v12H12zM32 34h18v12H32z"/><path d="M24 14l16-4 3 12-16 4z" fill="#efe4d2"/></g>`,
    d_dugun: `<circle cx="24" cy="40" r="16" fill="#c9463a" ${K}/><path d="M14 30l20 20M34 30L14 50" stroke="#ffe3a0" stroke-width="2"/><path d="M36 26l10 8" stroke="#c98a4a" stroke-width="4"/><path d="M52 60V26" stroke="#8f5530" stroke-width="4"/><path d="M52 26q-9-6 0-20 9 14 0 20z" fill="#f0702a" ${K}/>`,
    d_agizsiz: `<path d="M18 22q-12 18 2 38h24q14-20 2-38z" fill="#8f5530" ${K}/><ellipse cx="32" cy="20" rx="15" ry="5" fill="#4a160c" ${K}/><path d="M24 16q-6-6 0-12M32 14q6-6 0-12M42 16q-5-5 1-11" stroke="#ffd76a" stroke-width="3" fill="none"/>`,
    d_kandil: `<path d="M8 40q24 10 44 0l8-8q-2 24-28 24T8 40z" fill="#c98a4a" ${K}/><path d="M56 32q-7-8 0-20 7 12 0 20z" fill="#ffd76a"/><path d="M20 60h24" stroke="#ffc46a" stroke-width="4"/>`,
    d_ip: `<path d="M32 4q6 14 0 28t0 28" stroke="#ffe3a0" stroke-width="4" fill="none" stroke-dasharray="6 3"/><path d="M4 12q8-10 18-2 10-6 14 4H4z" fill="#a98bcb" ${K}/><path d="M22 44l16-4M24 52l16-4" stroke="#e3b48c" stroke-width="6" stroke-linecap="round"/>`,
    d_cadirlar: `<path d="M4 44L24 12l22 32z" fill="#2b1526" ${K}/><path d="M34 44l14-22 14 22z" fill="#4a2a20" ${K}/><path d="M12 44l-3 14M36 44l4 14M56 44l3 14" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/><path d="M22 44V30h6v14z" fill="#f0702a"/>`,
    d_tasaskerler: `<path d="M8 60V10h34v50z" fill="#b9a48a" ${K}/><path d="M18 60V34q0-6 8-6t8 6v26z" fill="#8a7763" ${K}/><path d="M18 24q0-10 8-10t8 10z" fill="#8a7763" ${K}/><circle cx="48" cy="42" r="12" fill="#c9463a" ${K}/><circle cx="48" cy="42" r="4" fill="#ffd76a"/>`,
    d_dutdal: `<path d="M8 40Q12 8 56 10 54 50 20 50z" fill="#4e8f4a" ${K}/><path d="M8 58Q24 30 50 16" stroke="#2f5a34" stroke-width="3" fill="none"/><path d="M22 34q4-6 8 0t8 0 8 0" stroke="#fdf6e8" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    d_kiyikapi: `<path d="M2 44q8-6 15 0t15 0 15 0 15 0v18H2z" fill="#2b93a0" ${K}/><path d="M32 44q8-6 15 0t15 0v18H32z" fill="#7fc0c9"/><path d="M22 48V20q10-14 20 0v28" fill="#ffe3a0" stroke="#4e8f4a" stroke-width="5"/>`,
    d_neyistan: `<path d="M12 62Q14 30 10 8M24 62q0-34 4-54M52 62Q50 30 54 12" stroke="#7fae5a" stroke-width="4" fill="none"/><path d="M10 8l-5 12M28 8l6 12M54 12l-6 11" stroke="#a9cf7a" stroke-width="4"/><path d="M34 58l10-44" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/><g fill="#4a160c"><circle cx="37" cy="45" r="1.800"/><circle cx="39" cy="37" r="1.800"/><circle cx="41" cy="29" r="1.800"/></g>`,
    d_ates_bostan: `<path d="M8 28h48q0 28-24 28T8 28z" fill="#4a4a55" ${K}/><path d="M4 28h56" stroke="#ffc46a" stroke-width="4"/><circle cx="32" cy="14" r="7" fill="#e8c98a" ${K}/><path d="M22 62q-4-6 2-10M34 63q-5-6 1-9M44 62q-4-6 2-10" stroke="#f0702a" stroke-width="4" fill="none"/>`,
    // eski diyar düşlerinin resmi yoktu
    d_sivas: `<path d="M2 40q16-12 30-4t30-4v30H2z" fill="#efe4d2" ${K}/><path d="M24 50q-4-14 8-22 12 8 8 22z" fill="#ffd76a" opacity=".85"/>`,
    d_kirsehir: `<path d="M8 40Q14 14 30 30 40 6 58 12 50 24 44 38q-8 14-24 12L6 58z" fill="#efe4d2" ${K}/><circle cx="50" cy="16" r="1.800"/>`,
    d_ankara: `<path d="M4 32Q32 12 60 32 32 52 4 32z" fill="#c98a4a" ${K}/><path d="M18 32h28" stroke="#fdf6e8" stroke-width="7" stroke-linecap="round"/><path d="M46 32q10 6 12 22" stroke="#ffe3a0" stroke-width="2" fill="none"/>`,
    d_seyitgazi: `<path d="M22 62V10h36v52z" fill="#8f5530" ${K}/><path d="M40 10v52" stroke="#4a160c" stroke-width="2"/><circle cx="46" cy="36" r="2.500" fill="#ffd76a"/><circle cx="14" cy="30" r="9" fill="#e3b48c" ${K}/><path d="M4 62q0-22 10-22t10 22z" fill="#a98bcb" ${K}/>`,
    d_dersim: `<path d="M4 60L24 12l14 26 8-12 16 34z" fill="#a98bcb" ${K}/><path d="M24 12q-2 16 4 24t0 24" stroke="#fdf6e8" stroke-width="6" fill="none"/>`,
    d_elmali: `<path d="M18 44V26q0-14 14-14t14 14v18l6 6H12z" fill="#e0a92e" ${K}/><circle cx="32" cy="54" r="5" fill="#c98a4a"/><path d="M2 60q8-5 15 0t15 0 15 0 15 0" stroke="#7fc0c9" stroke-width="3" fill="none"/>`,
    d_maras: `<path d="M10 60V38q-6-6-4-16l8 6h10l8-6q2 10-4 16l14 4q10 2 10 18z" fill="#d9b98a" ${K}/><path d="M50 44q10-6 8-16" stroke="#d9b98a" stroke-width="5" fill="none"/><circle cx="16" cy="34" r="1.800"/><circle cx="24" cy="34" r="1.800"/>`,
    d_antakya: `<path d="M2 48q8-6 15 0t15 0 15 0 15 0v14H2z" fill="#2b93a0" ${K}/><path d="M60 14H26q-8 0-8 6M60 26H34q-8 0-8 6M60 38H44" stroke="#efe4d2" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    d_konya: `<path d="M12 60V34h40v26z" fill="#b9a48a" ${K}/><ellipse cx="32" cy="34" rx="20" ry="7" fill="#2b93a0" ${K}/><path d="M12 34V12h40v22" fill="none" stroke="#8f5530" stroke-width="4"/><path d="M32 12v14" stroke="#ffe3a0" stroke-width="2"/>`,
    d_murekkep: `<path d="M14 58V22h36v36z" fill="#8a7763" ${K}/><path d="M22 36h20v6H22z" fill="#1e1b24"/><path d="M32 42q-6 8 0 16 6-8 0-16z" fill="#1a1826" ${K}/><circle cx="32" cy="28" r="5" fill="#1a1826" stroke="#ffc46a" stroke-width="2"/>`,
    d_kulterazi: `<path d="M32 10v46M14 22h36M20 56h24" stroke="#e0a92e" stroke-width="3.5" stroke-linecap="round"/><path d="M14 22l-6 18h12zM50 22l-6 18h12z" fill="#8f5530" ${K}/><circle cx="14" cy="37" r="4" fill="#b8b0aa"/><ellipse cx="50" cy="36" rx="4" ry="2.5" fill="#f3cf6a"/>`,
    d_yarimiz: `<path d="M2 54q30-10 60 0v8H2z" fill="#c98a4a"/><ellipse cx="22" cy="36" rx="6" ry="11" fill="#4a2a20" ${K}/><ellipse cx="42" cy="26" rx="6" ry="11" fill="#2b1526" ${K}/><path d="M18 46l8 6M38 36l8 6" stroke="#ffc46a" stroke-width="2"/>`,
  });

  // 3.0.0 — EK MODÜL 1: Oyuncunun gerçek kararlarına (zindan, Hesap Günü, yara/küsen yoldaş) ayna tutan 3 simgesel düş
  d(
    'd_murekkep',
    'Siyah su akan bir çeşme',
    'r_kopru',
    'Çıkmayan mürekkep',
    'Çölün ortasında taş bir çeşme, oluğundan su yerine koyu mürekkep akıyor. Başında kâtip değil, başparmağı simsiyah senin sağ elin duruyor. Yıkadıkça ellerin değil, çeşmenin taşı kararıyor. Kuyruktakiler susamış, senin çekilmeni bekliyor.',
    [
      [
        'Kararmış parmağını suya değil, kuma sür',
        { h: 2, da: -2 },
        'Kum mürekkebi içti, üstünde bir yol çizgisi kaldı. Utanç silinmedi ama yürünür oldu.',
      ],
      [
        'Siyah sudan avuçlayıp iç',
        ['cesaret', 8],
        { h: 3, n: 1, s: -1 },
        'Acıydı, boğazını yaktı. Ağzını açınca kelimeler değil, suskunluğun çıktı; kuyruktakiler suyu duru buldu.',
        { h: 1, k: 1 },
        'Dişlerin karardı. Uyanınca herkes güldüğünde korktu, neye korktuklarını bilmeden.',
      ],
      [
        'Çeşmenin oluğunu kır, suyu toprağa sal',
        { g: 1, is: 1, h: 1 },
        'Mürekkep toprağa dağılınca kara buğday bitti. Kuyruktakiler ilk kez kâğıtsız doydu.',
      ],
    ],
    { ayna: S => !!(S.znd || S.mek?.n === 'yol' || (S.men || []).some(m => m === 'zn_cikis:3')) },
  );
  d(
    'd_kulterazi',
    'Dumanı tüten bir terazi',
    'r_ates',
    'İki kefeli kül',
    'Issız harmanda dev bir terazi. Bir kefesinde bir avuç sıcak kül, öbür kefesinde tek bir buğday tanesi. Kül kefesi aşağıda duruyor. Terazinin kolunda bir serçe oturmuş, sana bakıyor: “Hangisini koysan öbürü kalkıyor. Eksiği sen tamamla.”',
    [
      [
        'Külü üfle, buğday yere insin',
        ['cezbe', 8],
        { h: 3, o: 1, n: 1 },
        'Kül gözüne kaçtı, yaşardı. Yaş düşünce tek buğday çatladı, başak verdi. Terazi boşa düştü.',
        { h: 1, r: -1 },
        'Kül kıvılcımlandı, avucunu yaktı. Yine de buğdayı düşürmedin.',
      ],
      [
        'Buğdayı serçeye ver, külün yanında kal',
        { h: 2, G: 1, t: 1 },
        'Serçe doyup uçtu. Kül soğuyana kadar yanında oturdun; soğuyunca ağırlığı kalmadı.',
      ],
      [
        'Terazinin direğini çekip devir',
        { g: 2, k: 1 },
        'Külle buğday birbirine karıştı. Ayırmak artık ne kadı efendinin işiydi ne senin.',
      ],
    ],
    { ayna: S => !!(S.hgun || (S.men || []).some(m => /^(yanik|geyik:2|isyan_y)/.test(m))) },
  );
  d(
    'd_yarimiz',
    'Kumda tek başına duran bir kazan ve boş bir kın',
    'r_yol',
    'Yarım kalan adım',
    'Kumda yan yana iki ayak izi gidiyor. Tam tepenin sırtında soldaki iz birden duruyor; yanında bir yük bırakılmış — bazen boş bir kın, bazen isli bir kazan, bazen yarım bir defter. Sağdaki iz tek başına devam etmiş ama her adımda biraz daha derine batmış.',
    [
      [
        'Bırakılan yükü omuzla, iki izi tek iz et',
        ['cesaret', 8],
        { h: 3, y: 1, da: -2 },
        'Ağırdı ama omuzun alıştı. Rüzgâr durdu; ileride biri ateş yakmış, iki tas çorba koymuştu.',
        { r: -1, h: 1 },
        'Üç adımda dizin büküldü. Yükü indiremedin, sürükledin; iz derinleşti ama silinmedi.',
      ],
      [
        'Yükün başına bir taş dik, kendi izine dön',
        { h: 2, n: 1, s: -1 },
        'Taş küçük, rüzgâr büyüktü. Yine de geri dönen olursa yerini bulacaktı.',
      ],
      [
        'Yükü kumun üstünde aç, ne varsa rüzgâra savur',
        { h: 2, k: 1, o: 1 },
        'Kuru ekmek kırıntıları, yarım harfler, paslı bir çivi. Rüzgâr hepsini başka başka köylere götürdü.',
      ],
    ],
    { ayna: S => !!((S.yara && S.yara.length > 0) || (S.men || []).some(m => /^(git|helal):/.test(m))) },
  );
}
