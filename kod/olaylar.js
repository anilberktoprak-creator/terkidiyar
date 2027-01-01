// Üçüncü deste: yere özel, sınıfa özel, esrar kartları; seni hatırlayan insanlar
// yer: yalnız o karelerde çıkar. tip: yalnız o karakterde. kim: muhatap, HATIR'da seni hatırlar
// Yeni etkiler: A Adak, K Kereste, T Taş, D Demir, C Cür’a, G o yerin gönlü
{
  const KUR = 'Bu sahne kurmacadır.';
  const kt = (id, b, x, c, ek = {}) => ({ id, b, x, n: KUR, c, ...ek });
  KARTLAR.yer = [
    kt(
      'y_bakir',
      'Bakırcılar',
      'Çarşının bakırcı arastasında yüz çekiç aynı anda iniyor. Ustabaşı seni durduruyor: “Derviş, bu gürültüde bir ses arıyorum, otuz yıldır bulamadım. Sen duyuyor musun?”',
      [
        [
          'Çekiçlerin arasında sema dön',
          ['cezbe', 8],
          { h: 3, D: 1, G: 1 },
          'Yüz çekiç bir ara tek çekiç oldu. Usta gözünü sildi, eline bir avuç çivi verdi.',
          { k: 1, h: 1 },
          'Örse çarptın. O da bir sesti.',
        ],
        [
          'Körüğe geç, akşama kadar çalış',
          { D: 2, r: 1, h: -1 },
          'Terledin, karnın doydu, cebin demir doldu. Sesi aramayı unuttun.',
        ],
        [
          '“O ses, çekiçler durunca gelir”',
          { h: 2, G: 1 },
          'Usta elini kaldırdı. Arasta sustu. Kimse ne duyduğunu söylemedi, herkes bir süre başlamadı.',
        ],
      ],
      { yer: [1] },
    ),
    kt(
      'y_yazma',
      'Yazma basan kadın',
      'Bir kadın ıhlamur kalıbını kök boyaya batırıp beze vuruyor: elma dalı, elma dalı, elma dalı. Tüccar başında: “Yüz top, cumaya.” Kadının parmakları kalıpla aynı renk.',
      [
        [
          'Kalıbı sen tut, o dinlensin',
          { r: 1, G: 1, o: 1 },
          'Senin dalların eğri çıktı. Kadın ilk kez güldü: “Bu ağaç yaşıyor.”',
        ],
        [
          'Tüccara sor: “Ellerin nerede boyandı?”',
          ['dil', 8],
          { o: 2, y: 1, k: 1 },
          'Tüccar tertemiz ellerine baktı, ceplerine soktu. Kadın cumayı pazartesiye aldırdı.',
          { s: 1, k: 1 },
          '“Benim elim deftere değer,” dedi. Haklıydı, dert de buydu.',
        ],
      ],
      { yer: [1] },
    ),
    kt(
      'y_kopru',
      'Köprünün ayağı',
      'Taş köprünün ayağı oyulmuş, usta suyun içinde. “Bunu yapan ustayı kimse bilmez,” diyor. “Yaptıran beyin adı taşta. Okusana.”',
      [
        [
          'Suya gir, taş taşı',
          { T: 2, t: 1, G: 1, r: -1 },
          'Akşam kendi ağırlığını ellerinden biliyordun. İki taş da sana kaldı.',
        ],
        [
          'Beyin adının altına “ve suya girenler” kazı',
          ['cesaret', 8],
          { o: 2, k: 1, s: 1, G: 1 },
          'Harfler eğri oldu. Usta her geçişinde o satıra dokunuyor artık.',
          { s: 2, T: 1 },
          'Yarım kaldı: “ve su”. Bu da yalan sayılmaz.',
        ],
        ['Köprünün altında bir gece uyu', { h: 2 }, 'Üstünden kervan geçti, altından ay geçti. İkisi de seni görmedi.'],
      ],
      { yer: [2] },
    ),
    kt(
      'y_ana',
      'Eski ana',
      'Gümenek’te çift süren köylünün sabanı mermere takılmış: başsız bir kadın heykeli. “Bizimkiler ‘taş ana’ der,” diyor. “Çocuğu olmayan gelir, eteğine bez bağlar. İmam kırın diyor.”',
      [
        [
          'Eteğine sen de bir bez bağla',
          { h: 2, k: 2, G: 1 },
          'Bin beş yüz yıldır istenen aynı şeydi. Rüzgâr bezi salladı.',
        ],
        [
          'Toprağı üstüne geri ört',
          { h: 1, s: -1, G: 2 },
          '“Uyusun,” dedin. Köylü o tarlayı eğri sürdü, sonraki yıllarda da.',
        ],
        [
          'İmama git: “Bu da bir ziyarettir”',
          ['dil', 9],
          { h: 2, o: 1, G: 2 },
          'İmam uzun baktı. “Gece yaparsanız ben görmem,” dedi.',
          { s: 2, k: 1 },
          'İmam görmek zorunda olduğunu söyledi, subaşına da söyledi.',
        ],
      ],
      {
        yer: [3],
        n: 'Gümenek, antik Komana’nın yeridir; burada ana tanrıça Ma’nın büyük tapınağı vardı. Köylü ve heykel kurmacadır.',
      },
    ),
    kt(
      'y_orman',
      'Ormanın payı',
      'Almus’ta koca çamlar. Bir oduncu ağacı kesmeden önce kulağını gövdeye dayıyor, bir şey soruyor, bekliyor. “Cevap verdi mi?” diyorsun. “Vermezse kesmem,” diyor.',
      [
        [
          'Sen de sor, bekle',
          ['cezbe', 7],
          { K: 3, h: 2 },
          '“Al,” dedi ağaç, ya da rüzgâr. Devrilirken kimsenin üstüne düşmedi.',
          { K: 1, h: 1 },
          'Cevap gelmedi. Yere düşmüş dallardan topladın, onlar zaten verilmişti.',
        ],
        ['Yalnız kurumuşları topla', { K: 2, G: 1 }, 'Oduncu başıyla onayladı. Orman seni saymadı bile, iyiye işaret.'],
        [
          'Oduncuyla ormanın sahibini konuş',
          { o: 2, K: 1 },
          '“Beyindir” dedi, güldü. “Bey bir gün gelip kulağını dayasın da görelim.”',
        ],
      ],
      { yer: [5] },
    ),
    kt(
      'y_tahta',
      'Kesilen yol',
      'Almus sırtında yüz ağaç birden devrilmiş, hepsi damgalı: sarayın donanmasına gidecek. Oduncular ücretini alamamış, kışa bakıyor.',
      [
        [
          'Damgalı kütükleri gece köye indirin',
          ['cesaret', 9],
          { K: 4, o: 1, s: 2, G: 2 },
          'Sabah köyde kırk ocak yandı. Donanma bir kürek eksik kaldı.',
          { s: 3, K: 1 },
          'Kütük yuvarlandı, nöbetçi uyandı. Bir tanesini yine de aldınız.',
        ],
        [
          'Damgayı kazı, yerine bir elif çiz',
          { h: 1, k: 1, s: 1, K: 1 },
          'Tersanede bir usta o elife bakıp uzun düşünecek.',
        ],
        ['Geç git, kış uzun', { s: -1, h: -1 }, 'Arkandan kimse bir şey demedi. Baltalar da sustu.'],
      ],
      { yer: [5] },
    ),
    kt(
      'y_cati',
      'Yeni çatı',
      'Baltalı dervişin açtığı yerde şimdi bir çatı var, yarım. Hubyar tepesinde, ağzında çivi. Seni görünce çiviyi çıkarıyor: “İki el eksiğiz.”',
      [
        [
          'Çatıya çık',
          { t: 2, G: 2, r: -1, h: 1 },
          'Akşam çatının altında ilk çorba kaynadı. Kapı takmadılar. “Lazım olursa,” dedi, “takarız.”',
        ],
        [
          'Elindeki malzemeden bırak',
          { K: -1, D: -1, t: 2, y: 1 },
          'Saymadı, teşekkür etmedi, yerine koydu. En iyi teşekkür buydu.',
        ],
        [
          '“Tapusu kimin?”',
          ['dil', 8],
          { o: 2, h: 1, G: 1 },
          '“Yatanın,” dedi. “Kalkınca bir sonrakinin.”',
          { h: 1 },
          'Çekiç sesi soruyu bastırdı.',
        ],
      ],
      { yer: [7], kim: 'hubyar' },
    ),
    kt(
      'y_sal',
      'Tomruk salı',
      'Tozanlı’da tomruklar suya bırakılmış, üstünde bir salcı ayakta. “Bin,” diyor. “Ama düşersen ben durmam, su durmaz.”',
      [
        [
          'Bin',
          ['cesaret', 7],
          { K: 2, h: 2, k: 1 },
          'Üç dönemeçte üç ömür geçti. Salcı inerken sırtına iki kalas yükledi.',
          { r: -1, h: 1 },
          'Düştün. Su seni taşıdı, sonra fikrini değiştirdi.',
        ],
        ['Kıyıdan yürü, düşenleri topla', { K: 2 }, 'Irmak acemi salcılardan cömerttir.'],
      ],
      { yer: [8] },
    ),
    kt(
      'y_kaplica',
      'Sıcak su',
      'İskefsir’in üstünde yerden buhar çıkıyor. Havuzda bey, uşak, uyuz bir köpek aynı suda. Bey rahatsız: “Şunu çıkarın.” Hangisini kastettiği belli değil.',
      [
        [
          'Köpeği kucağına al, beyin yanına otur',
          { h: 1, k: 3, s: 1, G: 1 },
          'Bey bir süre dayandı, sonra çıktı. Su bir parmak alçaldı, kimse eksikliğini duymadı.',
        ],
        [
          'Suya gir, yaralarını göster',
          ['cezbe', 8],
          { h: 3, y: 1, s: -1 },
          'Tavkın altındaki izleri gören uşak kendi sırtını açtı. Aynı yerde aynı iz.',
          { h: 1, k: 1 },
          'Bey yüzünü çevirdi, uşak da çevirmek zorunda kaldı.',
        ],
        [
          'Suyun gözünü temizle, herkes girsin',
          { T: 1, t: 1, G: 2 },
          'Çıkan taşları kıyıya dizdin. Akşam çocuklar geldi.',
        ],
      ],
      { yer: [9] },
    ),
    kt(
      'y_asma',
      'İp köprü',
      'Kelkit’in üstünde iki ip, seyrek tahta. Karşıdan bir gelin alayı geliyor, bu yandan sen. Köprü tek kişilik.',
      [
        [
          'İpin altına asıl, onlar üstünden geçsin',
          ['cesaret', 8],
          { h: 2, y: 1, G: 2, k: 1 },
          'Bütün düğün tependen geçti. Gelin eğilip avucuna bir nar bıraktı, nasıl tuttuğunu sen de bilmiyorsun.',
          { r: -2, h: 1 },
          'Heyben suya gitti. Düğün seni kıyıda sofraya oturttu.',
        ],
        [
          'Çekil, köprüyü sağlamlaştır, sonra geç',
          { D: -1, t: 2, G: 2 },
          'İki çivi, bir düğüm. Gelin alayı davulla geçti, köprü hiç bozmadı.',
        ],
        [
          'Ortada buluşun, düğünü köprüde yapın',
          { h: 2, k: 2, y: 1 },
          'Nikâh, iki kıyının tam ortasında kıyıldı. Hangi kadıya bağlı olduğu hâlâ belli değil.',
        ],
      ],
      { yer: [10] },
    ),
    kt(
      'y_burc',
      'Niksar burcu',
      'Kalenin burcunda nöbetçi bir yeniçeri acemisi, on yedi yaşında, Bosnalı. Türkçesi az. Ay doğunca memleketinden bir türkü mırıldanıyor. Seni görünce mızrağını doğrultuyor, eli titriyor.',
      [
        [
          'Türküsüne nefirle katıl',
          ['cezbe', 8],
          { h: 2, y: 1, s: -1 },
          'İkiniz de sözleri bilmiyordunuz artık. Mızrağı duvara dayadı.',
          { s: 2, h: 1 },
          'Boru sesi bütün kaleyi kaldırdı. Çocuk seni aşağı iten elini son anda yumuşattı.',
        ],
        [
          'Adını sor, asıl adını',
          { h: 1, o: 1, y: 1 },
          '“Stefan,” dedi, sonra ağzını kapattı. O gece kimse kimseyi yakalamadı.',
        ],
        [
          'Surun oyuğundan mahzene in',
          ['cesaret', 8],
          { D: 3, s: 1 },
          'Paslı zincirler, kırık halkalar. Hepsi bir zamanlar birine aitti. Şimdi çivi olacaklar.',
          { s: 3 },
          'Mahzende bir fare, bir de çavuş vardı.',
        ],
      ],
      { yer: [11] },
    ),
    kt(
      'y_medrese',
      'Kubbesi açık medrese',
      'Niksar’ın eski medresesinde kubbenin ortası açık, altında bir havuz. Hoca yıldızları suda gösteriyor. Öğrenciler suya bakıyor, hiçbiri yukarı bakmıyor.',
      [
        [
          'Taşı havuza at',
          { h: 2, k: 2 },
          'Yıldızlar dağıldı, sonra toplandı. “İşte ders budur,” dedi hoca. Bir öğrenci yukarı baktı.',
        ],
        [
          'Münazaraya otur: “Su mu gerçek, gök mü?”',
          ['dil', 8],
          { h: 3, A: 1, G: 1 },
          '“Bakan,” dedin. Hoca kalemini sana verdi, kendi yerine geçti.',
          { k: 1, h: 1 },
          'Aristo’dan üç cümle okudular, sen birinde uyuyakaldın.',
        ],
        ['Kitaplardan birini koynuna sok', { e: 'Mecmua', s: 2 }, 'Zaten kimse açmıyordu. Artık açılacak.'],
      ],
      {
        yer: [11],
        kim: 'molla',
        n: 'Niksar’daki Yağıbasan Medresesi, Anadolu’nun en eski medreselerinden sayılır ve avlusu kubbeliydi. Ders sahnesi kurmacadır.',
      },
    ),
    kt(
      'y_ruya',
      'Rüya nöbeti',
      'Gazi türbesinde geleneğe göre üç gece yatan, istediğini rüyada görür. İlk gece uyku yok, ikinci gece korku var. Şimdi üçüncü gece.',
      [
        [
          'Uyu',
          ['cezbe', 9],
          { h: 4, A: 1 },
          'Gazi geldi, kılıcı yoktu. “Kimseyi fethetmedim,” dedi, “hepsi beni bekliyordu.” Uyanınca avucunda bir adak vardı.',
          { h: 1, r: -1 },
          'Rüyanda kadıyı gördün. Üçüncü gecen ziyan oldu.',
        ],
        [
          'Uyuyanların başında bekle',
          { G: 2, y: 1, h: 1 },
          'Herkes senin gözünle uyudu. Sabah birbirlerine benzer rüyalar anlattılar.',
        ],
      ],
      { yer: [12] },
    ),
    kt(
      'y_sis',
      'Canik sisi',
      'Yayla sise gömülmüş. Üç adım ötede bir ses: “Sağa gelme, uçurum.” Kim olduğunu soruyorsun. “Uçurumdan dönen,” diyor ses.',
      [
        [
          'Sesin peşinden git',
          ['cezbe', 8],
          { h: 3, C: 1 },
          'Ses seni ateşe getirdi, ateşin başında kimse yoktu. Küçük bir cür’adan duruyordu, sıcaktı.',
          { r: -2, h: 1 },
          'Üç kere aynı kayanın önünden geçtin. Üçüncüsünde selam verdin.',
        ],
        ['Otur, sisin kalkmasını bekle', { h: 2, r: -1 }, 'Kalkmadı. Sen kalktın, bir yerin kalmıştı orada.'],
        [
          'Nefir üfle, yolunu yitiren sana gelsin',
          { y: 2, k: 1, s: 1 },
          'Önce bir keçi geldi, sonra iki çoban, sonra seni arayan bir dostun.',
        ],
      ],
      { yer: [13] },
    ),
    kt(
      'y_bag',
      'Bağ bozumu',
      'Sonisa’da üzüm vakti. Bir kazanda şıra, bir kazanda pekmez, kenarda kimsenin söz etmediği üçüncü bir küp. Bağın sahibi yaşlı bir Ermeni, Hagop. “Hepsi aynı üzüm,” diyor. “Bekleyen değişir.”',
      [
        [
          'Çiğneme teknesine gir, sabaha kadar çiğne',
          { r: 3, k: 1, G: 1 },
          'Ayakların mor, türkün dört dilden. Kimse kimsenin nakaratını düzeltmedi.',
        ],
        [
          '“Ben hangi küpüm?”',
          ['dil', 7],
          { h: 3, y: 1 },
          'Hagop kulağını göğsüne dayadı. “Üçüncü,” dedi. “Ses geliyor.”',
          { r: 1, h: 1 },
          '“Sen daha koruksun,” dedi, sana bir salkım verdi.',
        ],
        [
          'Bağın vergisini konuşun',
          { o: 2, G: 1 },
          '“Üzümü ben veriyorum, suyu Allah, güneşi Allah,” dedi. “Bey ne veriyor, onu arıyorum.”',
        ],
      ],
      { yer: [14] },
    ),
    kt(
      'y_ova',
      'Başak ordusu',
      'Kazova’da ekin insan boyu. Irgatlar sıra sıra, orak sesleri tek ses. Kâhya atın üstünde sayıyor. Ova sana bir şey söylüyor: burada tuzlu bir hayat var, sahibi çok yukarıda.',
      [
        [
          'Orağı al, sıraya gir',
          { r: 3, G: 1, o: 1 },
          'Gün batarken sıranın sonunu gördün. Sonu yoktu, sen de sıradaydın.',
        ],
        [
          'Bir türkü başlat, orakları yavaşlat',
          ['dil', 8],
          { o: 3, y: 1, k: 1 },
          'Türkü ağırdı, oraklar ona uydu. Kâhya bağırdı ama türküyü hızlandıramadı.',
          { r: 1, s: 1 },
          'Türkü yanlış perdeden çıktı, herkes hızlandı.',
        ],
        [
          'Kâhyanın atının gölgesine otur',
          { k: 2, s: 1, h: 1 },
          'At yürüdükçe sen de yürüdün. Gölgenin de sahibi var mı diye sordun. Düşünüyor.',
        ],
      ],
      { yer: [15], kim: 'kahya' },
    ),
    kt(
      'y_dehliz',
      'Kaya merdiveni',
      'Turhal kalesinin dibinde kayaya oyulmuş bir merdiven. Kimi “suya iner” diyor, kimi “cehenneme”, bekçi “inilmez” diyor.',
      [
        [
          'İn',
          ['cesaret', 8],
          { h: 2, T: 2, D: 1 },
          'İki yüz basamak, sonra su. Eskiler kuşatmada buradan içermiş. Suda bir yüz vardı, senden yaşlıydı.',
          { h: 1, r: -1 },
          'Çerağ yüzüncü basamakta söndü. Karanlık kalanını kendi anlattı.',
        ],
        [
          'Bekçiye “ben oradan çıktım” de',
          ['dil', 7],
          { k: 2, s: -1, G: 1 },
          'Bekçi kaşsız yüzüne baktı, inandı. Akşam kapıya bir tas süt koymuş.',
          { s: 2 },
          '“Çıktıysan in,” dedi, merdiveni gösterdi.',
        ],
        ['Merdivenin ağzına bir çerağ bırak', { h: 2, A: 1 }, 'Ertesi gün yanına beş çerağ daha konmuştu.'],
      ],
      {
        yer: [16],
        n: 'Turhal kalesinde kayaya oyulmuş, basamaklı tüneller vardır. Benzerlerine Tokat ve Amasya kalelerinde de rastlanır. Olay kurmacadır.',
      },
    ),
    kt(
      'y_el',
      'Duvardaki eller',
      'Mağaranın dibinde, isin altında el izleri: büyük, küçük, bir de altı parmaklı. Celâl’in adamlarından biri fısıldıyor: “Bunlar bizden önce de vardı. Biz de basıyoruz. Bil ki sonra da basılacak.”',
      [
        ['Elini ise bula, bas', { h: 2, is: 1, y: 1 }, 'Senin elin altı parmaklının yanına düştü. İyi komşu.'],
        [
          'Elleri say',
          ['cezbe', 8],
          { h: 4 },
          'Kırkta durdun. Başa döndün, yine kırk. Kendininkini saymamıştın.',
          { h: 1 },
          'Çerağ titredi, eller kıpırdadı, sayıyı kaybettin.',
        ],
        ['“Hangisi beyin eli?”', { o: 2, h: 1 }, '“Bey duvara dokunmaz,” dedi. “Duvarı yaptırır.”'],
      ],
      { yer: [17] },
    ),
    kt(
      'y_kovuk',
      'Barut ve ekmek',
      'Mağaranın bir köşesinde barut, bir köşesinde ekmek saklı. Nöbetçi soruyor: “Rutubet geldi, birini taşıyacağız. Hangisini?”',
      [
        ['“Barutu”', { g: 2, is: 2, s: 1 }, 'Barut kuru kaldı. Ekmek küflendi, küflüsü yenir.'],
        ['“Ekmeği”', { o: 2, y: 1, r: 1 }, 'Ekmek kuru kaldı. Nöbetçi barutun başında güldü: “Küflüsü patlamaz.”'],
        [
          'İkisini de sırtında, iki seferde',
          { r: -2, g: 1, o: 1, h: 1 },
          'Belin üç gün doğrulmadı. Mağarada iki kere adın geçti.',
        ],
      ],
      { yer: [17], l: [2, 3] },
    ),
    kt(
      'y_zindan',
      'Zile zindanı',
      'Zile kalesinin zindan penceresi sokak hizasında. İçeriden bir el uzanıyor, dilenmiyor: bir şey veriyor. Ekmek içinden yapılmış küçük bir at.',
      [
        [
          'Atı al, yerine diş kolyenden bir diş ver',
          { h: 3, k: 1 },
          'El dişi yokladı, kapandı. İçeriden bir ses: “Bununla kapı yontulur.”',
        ],
        [
          'Gece parmaklığı sök',
          ['cesaret', 10],
          { D: 3, g: 2, y: 2, s: 2 },
          'Parmaklık çürükmüş, zindanı ayakta tutan alışkanlıkmış. İki kişi çıktı, üçüncüsü “ben yatayım” dedi.',
          { s: 4, D: 1 },
          'Bir demir geldi elinde, bir de nöbetçi.',
        ],
        [
          'Pencerenin önünde otur, dışarıyı anlat',
          { h: 1, G: 2, s: 1 },
          'Kimin geçtiğini, havayı, karpuz fiyatını anlattın. Uzun süre kimse sesini çıkarmadı.',
        ],
      ],
      { yer: [18] },
    ),
    kt(
      'y_panayir',
      'Panayır',
      'Zile panayırı kurulmuş: cambaz, tuzcu, kırık kemik saran, at cambazı, bir de çadırında “dünyanın en çirkin adamı”. Çadırcı seni görünce eğiliyor: “Ortak olalım, yarı yarıya.”',
      [
        [
          'Çadıra gir, bir gün çirkin ol',
          { A: 3, k: 3, h: 1 },
          'Bakmaya gelenler bakılmaya da razı oldu. Akşam bir çocuk “sen güzelsin” deyip parasını geri istedi.',
        ],
        [
          'Çirkin adamı dışarı çıkar, halay başı yap',
          ['cezbe', 8],
          { y: 2, h: 2, k: 1 },
          'Halayda kimse çirkin değildi, ayaklara bakılıyordu.',
          { k: 2, s: 1 },
          'Çadırcı kollukçu çağırdı, adam çadırına geri girdi. “Sıcak burası,” dedi.',
        ],
        [
          'Tezgâhları dolaş, takas yap',
          { A: -1, K: 1, T: 1, D: 1 },
          'Bir dua, bir çivi. Bir hikâye, bir kalas. Burada her şeyin fiyatı var ama pazarlık serbest.',
        ],
      ],
      { yer: [19], n: 'Zile panayırı bölgenin en köklü panayırlarından biridir. Çadır sahnesi kurmacadır.' },
    ),
    kt(
      'y_deve',
      'Sahipsiz deve',
      'Deveci Dağı’nda çökmüş bir deve. Yükü tuz, sahibi yok. Boynundaki zil her nefeste bir kere çalıyor.',
      [
        [
          'Yükünü indir, bırak dağa',
          { h: 2, G: 1, k: 1 },
          'Uzun uzun baktı, kalktı, dağa doğru yürüdü. Zil sesi iki gün duyuldu.',
        ],
        [
          'Tuzu köylere dağıt',
          { o: 2, y: 1, r: 1 },
          'Her kapıya bir avuç. Tuz ekmek hakkı böyle kurulur, senedi olmaz.',
        ],
        [
          'Yanına çök, kervanbaşını bekle',
          { A: 2, h: 1 },
          'İki gün sonra soluk soluğa geldi. “Ben bırakıp kaçtım, sen bırakmadın,” dedi.',
        ],
      ],
      { yer: [20], kim: 'kervan' },
    ),
    kt(
      'y_kurt',
      'Kurt kışı',
      'Artova’da kurtlar köye inmiş. Köylü baltayla bekliyor. Karda bir dişi kurt oturuyor, kaçmıyor, saldırmıyor. Sana bakıyor.',
      [
        [
          'Dört ayak üstüne in, ona doğru git',
          ['cezbe', 9],
          { h: 4, G: 2, k: 2 },
          'Burun buruna geldiniz. O ne kokladıysa geri döndü, sürü peşinden gitti. Köylü baltayı kime karşı tuttuğunu unuttu.',
          { h: 1, r: -1 },
          'Hırladı. Haklıydı, sınırı aşan sendin.',
        ],
        [
          'Köyün kemiklerini toplayıp sınıra bırak',
          { r: -1, o: 1, G: 2 },
          '“Kurdun da hakkı var,” dedi bir ihtiyar. O kış iki taraf da doydu.',
        ],
        [
          'Baltalıların yanına geç',
          { g: 1, h: -1, G: 1 },
          'Kurt gitti. Giderken bir kere daha baktı. O bakış sende kaldı.',
        ],
      ],
      { yer: [21] },
    ),
    kt(
      'y_kar',
      'Çamlıbel’de tipi',
      'Geçit kapanmış. Handa kırk kişi: kervancı, gelin, kaçak, tahsildar. Odun bir gecelik. Hancı ortaya soruyor: “Kim ne yakacak?”',
      [
        [
          'Teberinin sapını at ateşe',
          { at: 'Teber', h: 3, y: 2, o: 1 },
          'Önce sen, sonra gelin sandığını, sonra tahsildar defterini attı. En iyi defter yandı.',
        ],
        [
          'Herkesi tek yorganın altına topla',
          ['dil', 8],
          { o: 3, y: 1, h: 1 },
          'Kırk kişi, tek nefes. Sabah tahsildar kimin ayağının kendisinin olduğunu bulamadı.',
          { r: -1, k: 1 },
          '“Dervişle yatılmaz,” dediler. Sabah hepsi aksırıyordu.',
        ],
        [
          'Dışarı çık, yolda kalan var mı bak',
          ['cesaret', 8],
          { y: 2, h: 2, g: 1 },
          'İki kişi buldun, biri senin gibiydi. Üçünüzü kar taşıdı.',
          { r: -2, h: 1 },
          'Kimseyi bulamadın, seni buldular.',
        ],
      ],
      { yer: [22] },
    ),
    kt(
      'y_harami',
      'Haramînin payı',
      'Çamlıbel’de yol kesilmiş. Reisleri maskesiz: “Zenginden alır, fakire dağıtırız. Yani dağıtacağız. Bu ara fakir biziz.”',
      [
        [
          '“O zaman beraber dağıtalım”',
          { g: 2, o: 2, s: 2, A: 1 },
          'İlk kervanda bir tüccar soydunuz, ilk köyde dağıttınız. Reis şaşkındı: “Gerçekten oluyormuş.”',
        ],
        [
          'Heybeni önüne boşalt',
          { r: -1, h: 2, y: 1 },
          'İçinden bir kaşık, bir taş çıktı. Reis utandı, heybene bir ekmek koydu.',
        ],
        [
          '“Zengin yukarıdan geçer, siz aşağıda bekliyorsunuz”',
          ['dil', 9],
          { g: 3, is: 2 },
          'O gece bütün çete yer değiştirdi. Sabah vergi kervanı da.',
          { s: 1, h: 1 },
          'Reis düşündü, düşündü, haracı yine senden aldı.',
        ],
      ],
      { yer: [22] },
    ),
  ];
  KARTLAR.pazar.push(
    kt(
      'kukla',
      'Kuklacı',
      'Perdede iki kukla: bey ve ırgat. Irgat beyi dövüyor, halk gülüyor. Muhafız gelince kuklacı eliyle beyi üste çıkarıyor. Perde arkasından sana göz kırpıyor: “Biraz tutar mısın?”',
      [
        [
          'Irgatı tut, vurdur',
          ['cesaret', 7],
          { k: 1, o: 2, y: 1, s: 1 },
          'Muhafız da güldü, sonra güldüğüne kızdı.',
          { s: 3 },
          'Muhafız perdeyi yırttı. Arkasında üç kişi çıktınız, bir kukla eksik.',
        ],
        ['İpleri kes', { h: 2, k: 2 }, 'İki kukla yan yana düştü. Kimse hangisinin bey olduğunu çıkaramadı.'],
      ],
    ),
    kt(
      'tartici',
      'Kör tartıcı',
      'Pazarda kör bir adam eliyle tartıyor, dirhem şaşmıyor. Bezirgân ona para teklif etmiş: “Şaş.” Adam sana soruyor: “Sen olsan şaşar mıydın?”',
      [
        [
          '“Şaş, ama onun aleyhine”',
          { o: 2, k: 1, s: 1 },
          'O gün bezirgânın malı hafif çekti. Kör adam ilk defa keyifle yanıldı.',
        ],
        [
          'Avucunu avucuna koy: “Beni tart”',
          ['cezbe', 8],
          { h: 3 },
          'Uzun tuttu. “Bir şey yok burada,” dedi. “Ama ağır.”',
          { h: 1 },
          '“Aç bu,” dedi. Doğruydu.',
        ],
        ['Yanında dur, şahit ol', { G: 1, A: 1 }, 'Kimse şahidin önünde hile teklif etmedi. Akşam payını böldü.'],
      ],
      { kim: 'bezirgan' },
    ),
    kt(
      'esir',
      'Esir pazarı',
      'Tellal ortada, zincirin ucunda beş insan. En küçüğü sana bakıyor, kaşın olmadığına şaşıyor; bir an nerede olduğunu unutuyor.',
      [
        [
          'Zincire kendini de bağla: “Altı oldu”',
          ['cesaret', 9],
          { y: 2, g: 2, o: 2, k: 1 },
          'Tellal saydı, bozuldu, bir daha saydı. Kalabalık homurdandı. Karışıklıkta çocuk kayboldu, bir daha bulunmadı.',
          { s: 3, h: 1 },
          'Seni çözdüler, onları çözmediler.',
        ],
        [
          'Adağının hepsini say',
          { A: -3, y: 1, h: 3 },
          'Çocuk “şimdi senin miyim?” dedi. “Kimsenin,” dedin. Bu kelimeyi ilk defa duydu.',
        ],
        [
          'Çocuğa bir yüz yap, güldür',
          { h: 1, k: 1 },
          'Güldü. Bir çocuğun gülüşü o meydanda bir tellaldan uzağa gider.',
        ],
      ],
    ),
  );
  KARTLAR.kasaba.push(
    kt(
      'hamam',
      'Hamamda',
      'Hamamda herkes çıplak: kadı, kasap, hırsız. Göbektaşında tellak soruyor: “Hanginiz kimdi?” Kimse kendiliğinden cevap vermiyor.',
      [
        [
          '“Bugün böyle kalalım”',
          { o: 2, h: 1, k: 1 },
          'Bir saat boyunca kasabada makam yoktu. Sonra biri peştamalına uzandı.',
        ],
        [
          'Kadı efendinin kavuğunu tellağın başına koy',
          ['cesaret', 8],
          { k: 3, s: 1, G: 1 },
          'Tellak üç dava gördü, üçü de adil bitti.',
          { s: 3, k: 1 },
          'Kavuk suya düştü. Kadı da peşinden.',
        ],
        ['Köşede yıkan, dinle', { s: -2 }, 'Buharda herkes konuşur. Teftişin hangi yoldan geleceğini öğrendin.'],
      ],
    ),
    kt(
      'cellat',
      'Cellatla çorba',
      'Aşçı dükkânında yalnız oturan bir adam, çevresindeki masalar boş. Cellat. “Kimse yanıma oturmaz,” diyor. “Hâlbuki elimi yıkıyorum.”',
      [
        [
          'Yanına otur, kaşığını paylaş',
          { h: 2, k: 2, y: 1 },
          '“İlk vurduğumun adını hatırlıyorum,” dedi. “Sonrakileri kâtip hatırlasın diye uğraşıyorum.”',
        ],
        [
          '“Kimin eli bu?” diye sor, elini tut',
          ['dil', 9],
          { h: 2, g: 1, o: 1, s: -1 },
          'Uzun baktı eline. Ertesi hafta kasaba cellat arıyordu.',
          { s: 1, h: 1 },
          '“Devletin,” dedi hiç duraksamadan. Alışmış.',
        ],
      ],
    ),
    kt(
      'munazara',
      'Mollayla münazara',
      'Genç molla yolunu kesiyor, yanında altı öğrenci: “Söyle bakalım derviş, namaz mı üstün, niyaz mı?” Altısı da kalemini hazırlamış.',
      [
        [
          '“Kılanı sevindiren üstün”',
          ['dil', 8],
          { h: 2, s: -1, G: 1 },
          'Molla ağzını açtı, kapadı. Öğrencilerden biri yazmadı, düşündü.',
          { s: 2, k: 1 },
          'Altı kalem birden yazdı.',
        ],
        [
          'Secdeye kapan, kalkma',
          { h: 2, k: 1, s: -1 },
          'Beklediler. İkindi oldu. Sonunda onlar da kıldı, çünkü başka çare kalmamıştı.',
        ],
        [
          'Mollanın arkasına geç, onu taklit et',
          { k: 3, h: 1, s: 1 },
          'O elini kaldırdı, sen kaldırdın. O kızdı, sen kızdın. Sonunda kendini görüp güldü.',
        ],
      ],
      { kim: 'molla' },
    ),
    kt(
      'subasi2',
      'Subaşının teklifi',
      'Subaşı seni kendi odasına almış, yalnızsınız. “Akıllı adama benziyorsun,” diyor. “Köyleri geziyorsun, duyuyorsun. Ayda bir gel, anlat. Rahat edersin.”',
      [
        [
          '“Anlatayım: köylü aç”',
          ['dil', 8],
          { o: 2, s: -1, h: 1 },
          '“Başka?” “Bu kadar. Ayda bir gelir yine söylerim.” Seni kapıya kadar geçirdi.',
          { s: 2 },
          '“Bunu biliyorum,” dedi. “Kim söylüyor, onu bilmiyorum.”',
        ],
        [
          'Yalan yanlış şeyler anlat',
          ['cezbe', 8],
          { s: -3, k: 1 },
          'Subaşı üç hafta dağda ejderha aradı. Arzını da yazdı.',
          { s: 3, h: 1 },
          'Hikâye güzeldi ama kâtip aynısını çocukken dinlemiş.',
        ],
        [
          'Masasındaki keseyi al, dilenciye ver',
          { A: 2, g: 1, s: 2, k: 1 },
          'Kapıdaki dilenci keseyi tanıdı: “Bu geçen ay bana söz verdiği.”',
        ],
      ],
      { kim: 'subasi' },
    ),
  );
  KARTLAR.koy.push(
    kt(
      'kurak',
      'Yağmur duası',
      'Üç aydır yağmur yok. İmam duaya çıkmış, olmamış. Köylü son çare sana bakıyor: “Sizin dualar ters gidermiş. Belki tersi tutar.”',
      [
        [
          'Nefirle göğe söv',
          ['cezbe', 9],
          { h: 3, k: 3, G: 2, r: 1 },
          'Bulut geldi, önce alındı, sonra ağladı. İmam “ben başlatmıştım” dedi.',
          { k: 2, s: 1 },
          'Gök de seni tanımazdan geldi.',
        ],
        [
          'Köyü topla, dereden ark açın',
          { o: 2, t: 1, T: -1, G: 2, r: 1 },
          'Dört günde su geldi. Kimse mucize demedi, herkesin beli ağrıyordu.',
        ],
        [
          'Köylüyle beraber susa, bekle',
          { h: 2, r: -1, G: 1 },
          'Yedinci gün yağdı. Kimin sabrına yağdığını kimse sormadı.',
        ],
      ],
    ),
    kt(
      'dogum',
      'Ters gelen',
      'Gece bir kapı açılıyor, bir kadın seni içeri çekiyor: “Ebe yetişmedi. Sen dünyayı terk etmişsin, bari birini getir.”',
      [
        ['Suyu kaynat, eli tut', { h: 3, G: 2, y: 1 }, 'Şafakta biri bağırdı. Bu dünyaya itiraz eden en taze sesti.'],
        [
          'Dışarıda bütün gece semah dön',
          ['cezbe', 7],
          { h: 2, G: 1, k: 1 },
          'Durduğun an ağlama sesi geldi. İkisinin bir ilgisi yok, köylü var diyor.',
          { h: 1, k: 1 },
          'Başın döndü, düştün. Çocuk yine de doğdu, gayet sağlam.',
        ],
      ],
    ),
    kt(
      'imamborc',
      'İmamın borcu',
      'Köyün imamı ahırda saklanıyor. “Bezirgâna borçlandım,” diyor. “Cuma günü faiz haramdır diye vaaz verdim. Pazartesi adamı geldi.”',
      [
        [
          'Hutbeyi sen oku',
          ['dil', 9],
          { o: 3, k: 2, G: 2, s: 1 },
          '“Ey cemaat, imamınız ahırda,” diye başladın. Borcu köy ödedi, bezirgân bir daha o cemaate borç vermedi.',
          { s: 3, k: 1 },
          'Minberden inerken bezirgânın adamı merdiveni tutuyordu.',
        ],
        ['Adaktan bir pay ver', { A: -2, G: 2, y: 1 }, '“Bunu geri veremem,” dedi. “Verme,” dedin. “Söyle yeter.”'],
        ['Ahırda yanına otur', { h: 1, G: 1 }, 'İkiniz samanın üstünde akşamı ettiniz. İnekler tarafsızdı.'],
      ],
      { kim: 'bezirgan' },
    ),
    kt(
      'kocakari2',
      'Kocakarının kepçesi',
      'Yine kazan, yine kepçe, yine o yaşlı kadın. Bu sefer kazanın yarısı boş. “Tahsildar benden önce karıştırmış,” diyor. “Kırk kişiyiz, on beş kepçe var. Say bakalım derviş.”',
      [
        [
          'Kendi payını say, çıkar',
          { h: 2, G: 1, r: -1 },
          '“Otuz dokuz,” dedi, sana baktı. Kepçenin dibini yine de senin çanağına sıyırdı.',
        ],
        [
          'Rızkını kazana dök',
          { r: -3, o: 3, G: 2 },
          'Kırk kişi doydu. On beş kepçenin kırk olduğunu kimse deftere yazmadı.',
        ],
        ['Tahsildarın ambarını sor', { g: 1, o: 1, is: 1 }, 'Kepçeyle bir yönü gösterdi. Oba o yöne baktı.'],
      ],
      { kim: 'kocakari' },
    ),
  );
  KARTLAR.yol.push(
    kt(
      'surgun',
      'Sürgünler',
      'Uzun bir insan dizisi, eşyaları sırtında, iki yanında atlılar. “Rumeli’ye,” diyor en öndeki. “Kızılbaş yazmışlar, iskân olunacakmışız. Bilen var mı, orada ne yetişir?”',
      [
        [
          'Bir konak yanlarında yürü',
          { h: 2, y: 1, s: 1, o: 1 },
          'Kimin çocuğunu taşıdığını bilmeden taşıdın. Akşam herkes çocuğunu geri aldı, sana bir tane fazla geldi.',
        ],
        [
          'Atlıları oyala, kaçabilen kaçsın',
          ['cesaret', 9],
          { g: 3, y: 2, o: 1, is: 1 },
          'Atların önünde ölü taklidi yaptın. Dirildiğinde dizi yarı yarıya kısalmıştı.',
          { s: 4 },
          'Atlı seni ölüden saymadı.',
        ],
        ['Köylerinden bir avuç toprak ver', { h: 2, o: 1 }, 'Hepsi avucunu açtı. Toprak yetti, hep yeter.'],
      ],
      {
        n: 'II. Bayezid ve Yavuz Selim dönemlerinde Kızılbaş toplulukların bir kısmı Rumeli’ye sürüldü. Kişiler kurmacadır.',
      },
    ),
    kt(
      'dilsiz',
      'Dilsiz çocuk',
      'Yol ağzında bir çocuk, konuşmuyor. Taşları dizmiş: büyükten küçüğe, sonra ortasını boş bırakmış. Seni boşluğa çekiyor.',
      [
        ['Boşluğa otur', { h: 3 }, 'Çocuk bir adım geri çekildi, baktı, başını salladı. Dizi tamammış.'],
        ['Bir taş al, yerine bir oyuncak bırak', { T: 1, h: 1 }, 'Uzun pazarlık ettiniz, tek kelime edilmedi.'],
        [
          'Taşların adını koy',
          ['dil', 8],
          { h: 2, o: 1 },
          'En büyüğe “bey” dedin, devirdi. En küçüğe “ben” dedin, cebine koydu.',
          { h: 1 },
          'Hiçbirini beğenmedi.',
        ],
      ],
    ),
    kt(
      'kervan2',
      'Kervanbaşının davası',
      'Kervanbaşı yolun ortasında iki tüccarın arasında kalmış. Bir balya ipek kayıp, ikisi de ötekini suçluyor. “Sen söyle derviş,” diyor, “senin kimseden alacağın yok.”',
      [
        [
          '“İpeği kim dokudu, ona sorun”',
          ['dil', 8],
          { o: 2, h: 1, A: 1 },
          'Tüccarlar ilk defa aynı anda sustu. Dokuyanın adını ikisi de bilmiyordu.',
          { k: 1 },
          'İkisi birden sana döndü. Bir konuda anlaştılar.',
        ],
        ['Balyayı ara', { A: 2, G: 0 }, 'Deve yemiş. Yarısını. Kalan yarının renkleri güzeldi.'],
        [
          'Balyanın yerine sen gir',
          { k: 2, h: 1, r: 1 },
          'İki konak deve sırtında ipek oldun. Pazarlıkta iyi fiyat verdiler.',
        ],
      ],
      { kim: 'kervan' },
    ),
  );
  KARTLAR.dag.push(
    kt(
      'kartal',
      'Kartal yuvası',
      'Uçurumda bir yuva, içinde parlayan bir şey. Çoban: “Subaşının mührü. Kartal elinden kaptı, üç aydır hiçbir ferman geçmiyor. En rahat üç ayımız.”',
      [
        [
          'Tırman, mührü al, uçuruma at',
          ['cesaret', 9],
          { g: 1, o: 2, s: -2, k: 1 },
          'Mühür düşerken bir kere parladı. Kartal seninle ilgilenmedi, işi bitmişti.',
          { r: -1, h: 1 },
          'Yarı yolda kartalla göz göze geldiniz. “Bende kalsın,” dedi bakışı.',
        ],
        ['Kartala selam dur', { h: 3 }, 'Kanadını yarım açtı. Bu dağda en çok kabul gören dilekçe buydu.'],
      ],
      { kim: 'coban' },
    ),
    kt(
      'coban2',
      'Çobanın mahkemesi',
      'Çoban iki koyunun arasında oturmuş: “Bunlar kavga etti. Ben de karar veremedim, köpeğe sordum, o da sana havladı.”',
      [
        [
          'Davayı gör',
          ['dil', 7],
          { h: 1, k: 1, r: 2 },
          'Karar: otlak ortak, boynuz yasak. Taraflar meledi, dava kapandı.',
          { k: 1, h: 1 },
          'Koyunlar divana çıktı, yani yürüyüp gitti.',
        ],
        [
          'Köpekle beraber havla',
          ['cezbe', 7],
          { h: 2, k: 1, p: 'köpek' },
          'Köpek davayı bıraktı, peşine takıldı.',
          { h: 1 },
          'Şiveni beğenmedi.',
        ],
        [
          'Çobanın kavalını al, çal',
          { h: 2, C: 1 },
          'Koyunlar sustu. Çoban heybesinden küçük bir kese çıkardı: “Dağda bu da biter, sesin gibi.”',
        ],
      ],
      { kim: 'coban' },
    ),
    kt(
      'ari',
      'Yaban arıları',
      'Kovukta yaban arısı, altından bal akıyor. Ayı izi taze. Bir de not gibi duran üç taş: başka bir abdal buradan geçmiş, yolu işaretlemiş.',
      [
        [
          'Ayı gibi hırla, elini sok',
          ['cezbe', 8],
          { r: 4, h: 1, k: 1 },
          'Arılar bir an seni ayı sandı, o bir an yetti.',
          { r: 1, h: 1 },
          'Sokuldun, ama parmağını yaladın.',
        ],
        [
          'İşaret taşlarını izle',
          { y: 1, T: 1, h: 1 },
          'Üç taş, sonra üç taş daha, sonra bir ateş. “Ben de seni bekliyordum,” dedi, seni ilk defa gören biri.',
        ],
        ['Ayıya bırak', { h: 2 }, 'Uzakta bir dal kırıldı. Teşekkür olarak kabul ettin.'],
      ],
    ),
  );
  KARTLAR.su.push(
    kt(
      'agabogul',
      'Boğulan ağa',
      'Irmakta biri çırpınıyor: köyün ağası. Kıyıda yirmi köylü, hepsinin elinde ip var. Kimse atmıyor.',
      [
        [
          'Atla, çıkar',
          { h: 3, G: -1, s: -2, r: -1 },
          'Çıkardın. Ağa öksürdü, köylüler ipleri topladı. Kimse seni alkışlamadı.',
        ],
        [
          'Köylülerin yüzüne bak, bekle',
          { o: 2, g: 1, h: -1 },
          'Uzun bir andı. Sonunda en yaşlısı ipi attı: “Bunu biz çekeceğiz ki borçlu kalsın.”',
        ],
        [
          '“Tarlaları bırak, ip gelsin”',
          ['dil', 8],
          { o: 3, G: 2, k: 1 },
          'Ağa ağzı su doluyken “peki” dedi. Yirmi şahit vardı, biri sendin.',
          { s: 2 },
          'Ağa kendi çıktı. Yüzmeyi biliyormuş.',
        ],
      ],
    ),
    kt(
      'balikci',
      'Balıkçının ağı',
      'Balıkçı ağını onarıyor. “Büyük balığı tutsun diye örülmüş,” diyor. “Küçükler geçer sanırsın. Bir bak: hepsi küçük.”',
      [
        [
          'Ağın deliğini büyüt',
          { h: 1, o: 2, G: 1 },
          '“Aç kalırım,” dedi. “Hep beraber kalırız,” dedin. O gün üç büyük balık geldi. Tesadüftür.',
        ],
        [
          'Suya girip balıkla konuş',
          ['cezbe', 8],
          { h: 3, r: 1 },
          'Ne dediğini anlamadın, tonu tanıdıktı.',
          { h: 1, k: 1 },
          'Balık bir şey dedi, su ağzına girdi.',
        ],
        ['Ağı onarmasına yardım et', { r: 2, G: 1 }, 'Düğümün adını öğrendin: “bırakmaz”.'],
      ],
      { kim: 'kayikci' },
    ),
    kt(
      'kayikci2',
      'Kayıkçının sırası',
      'Kayıkçı bu sefer kayığı kıyıya çekmiş, içinde uyuyor. Karşıda bekleyenler bağırıyor. Bir gözünü açıyor: “Bey kayığa vergi koymuş. Ben de kayık değil yatak yaptım.”',
      [
        [
          'Yanına yat',
          { h: 1, o: 1, k: 1 },
          'Karşı kıyı bağırdı, bağırdı, sonra yüzmeyi denedi. Vergi memuru en son yüzen oldu.',
        ],
        [
          'Kayığı geceleri işletmeyi öner',
          ['dil', 8],
          { o: 2, s: 1, y: 1, G: 1 },
          'Gündüz yatak, gece kayık. Defterde ırmak artık geçilmiyor, kıyıda herkes karşıda.',
          { r: -1 },
          '“Gece uyurum,” dedi, gerçekten uyudu.',
        ],
        ['Kendin kürek çek', { r: 1, G: 1, h: 1 }, 'Yirmi kere gidip geldin. Akşam iki kıyı da sana “bizim” dedi.'],
      ],
      { kim: 'kayikci' },
    ),
  );
  KARTLAR.ziyaret.push(
    kt(
      'caput',
      'Çaput ağacı',
      'Türbenin yanında bir ağaç, yaprağından çok bezi var. Her bez bir dilek. Rüzgâr çıkınca ağaç konuşuyor, hepsi birden.',
      [
        [
          'Bir dileği çöz, yerine getir',
          ['cezbe', 8],
          { h: 2, G: 2, A: 1 },
          'Bezde “oğlum dönsün” yazıyordu. Üç konak ötede birinin oğlunu buldun. Aynı oğul muydu, sormadın.',
          { h: 1, r: -1 },
          'Bez elinde kaldı, dilek de. Ağır şeymiş.',
        ],
        ['Kendi donundan bir parça bağla', { h: 1, k: 3 }, 'Bir şey dilemedin. Ağaç şaşırdı.'],
        [
          'Ağacın dibinde bekle, bağlayanlara ekmek ver',
          { r: -1, o: 1, G: 2, y: 1 },
          'Üç kişi dileğini bağlamadan döndü. Karnı doymuş.',
        ],
      ],
    ),
    kt(
      'turbedar',
      'Boş sanduka',
      'Türbedar seni kenara çekiyor: “Sanduka boş. Dedem de biliyordu, babam da. Kimse yatmıyor. Kırk yıldır buna dua ediyorlar ve,” yutkunuyor, “tutuyor.”',
      [
        [
          '“Boşluğa edilen dua en doğrusudur”',
          { h: 3, G: 1 },
          'Türbedar kırk yıllık yükünü eşiğe bıraktı. O gün sandukayı daha özenle süpürdü.',
        ],
        [
          'Bir gece sen yat içine',
          ['cezbe', 8],
          { h: 4, k: 1, s: 1 },
          'Sabah gelen kadın dileğini söyledi, sen “olur” dedin. Kaçmadı, teşekkür etti.',
          { h: 1, k: 2 },
          'Aksırdın. Köyde hâlâ anlatılıyor.',
        ],
        [
          'Adakları köye geri dağıtın',
          { o: 3, A: 2, s: 1 },
          'Her evden gelen, başka bir eve gitti. Türbedar ilk defa kapıyı kilitlemedi.',
        ],
      ],
    ),
  );
  KARTLAR.mulk.push(
    kt(
      'm_mera',
      'Çitlenmiş mera',
      'Bekçinin yeni işi: yaylanın yarısı. Koyunlar çitin bu yanında, ot öte yanında. Koyunlar mülkiyeti anlamaya çalışıyor, başaramıyor.',
      [
        ['Bacı öde, otlat', { bac: 1, G: 1 }, 'Koyunlar yedi, bekçi saydı.'],
        [
          'Koyunların yanına çök, çiti kemir',
          { k: 3, h: 1, s: 1 },
          'Koyunlar önce baktı, sonra katıldı. Çitin tadı kötüydü ama bitti sayılır.',
        ],
        [
          'Çobanları topla, çiti gece kaydırın',
          ['cesaret', 8],
          { m: 1, o: 2, G: 2 },
          'Her gece bir adım. On gün sonra bekçi çitin yanlış tarafındaydı.',
          { s: 3 },
          'Bekçi de gece kaydırıyormuş, çarpıştınız.',
        ],
      ],
      { kim: 'bekci' },
    ),
    kt(
      'm_golge',
      'Gölge parası',
      'Tek bir çınar, altında bir sandalye, sandalyede bekçi: “Gölge de satıldı.” Güneş tepede. Ağacın bundan haberi yok.',
      [
        ['Bacı öde, otur', { bac: 1, h: 1 }, 'Pahalı bir gölgeydi. Kıymetini bildin.'],
        [
          'Akşamı bekle: “Gölge şimdi kimin?”',
          ['dil', 8],
          { o: 2, k: 1, m: 1 },
          'Güneş indi, gölge köye kadar uzadı. Bekçi hesap yaptı, bütün köy ağanın gölgesindeydi, ya da ağanın gölgesi köylünündü. İstifa etti.',
          { bac: 1, k: 1 },
          '“Gece ücreti ayrı,” dedi.',
        ],
        [
          'Güneşte dön',
          ['cezbe', 7],
          { h: 3, k: 1 },
          'Kendi gölgeni kendin yaptın, dönüyordu. Ondan para istemediler.',
          { r: -1, h: 1 },
          'Güneş kazandı. Seni bedava gölgeye taşıdılar.',
        ],
      ],
      { kim: 'bekci' },
    ),
    kt(
      'm_kira',
      'Kendi evinde kiracı',
      'Bir ihtiyar kendi yaptığı evin önünde eşyalarıyla oturuyor. Kâhya kapıda: “Toprağı satıldı, ev de üstündeydi.”',
      [
        [
          'Eşyaları içeri geri taşı',
          ['cesaret', 8],
          { m: 1, G: 2, s: 1, o: 1 },
          'Sen bir sandık taşıdın, komşu bir yatak, öteki komşu kapıyı tuttu. Kâhya içeride kaldı, dışarı onu taşıdılar.',
          { s: 3, G: 1 },
          'Taşıdın, attılar. Taşıdın, attılar. Sandığın dibi çıktı.',
        ],
        ['İhtiyarın kirasını adaktan ver', { A: -2, G: 2, h: 1 }, '“Bu ay kurtuldum,” dedi. Kâhya da öyle dedi.'],
        ['Bacı öde, başını eğip geç', { bac: 1, h: -1 }, 'İhtiyar “yolun açık olsun” dedi. En çok bu ağır geldi.'],
      ],
      { kim: 'kahya' },
    ),
    kt(
      'm_tohum',
      'Tohum borcu',
      'Kâhya tohumluk dağıtıyor: bir verecek, üç alacak. Köylü sırada, avuçları açık. Kâhya gülümsüyor: “Allah rızası için yapıyorum.”',
      [
        [
          'Çuvalı del',
          ['cesaret', 8],
          { m: 1, o: 2, k: 1 },
          'Tohum yola döküldü, köylü peşinden yürüdü. O yıl yol boyunca ekin çıktı, tahsildar hangi tarlaya yazacağını bilemedi.',
          { s: 2, r: 1 },
          'Çuval sağlammış, tırnağın kırıldı.',
        ],
        [
          '“Allah da bire üç mü alıyor?”',
          ['dil', 9],
          { m: 1, o: 3, k: 1 },
          'Sıra bir an kıpırdamadı. Sonra herkes elini cebine soktu, kendi ayırdığı tohumu çıkardı.',
          { s: 2, k: 1 },
          '“Ona hesap sorulmaz,” dedi, “bana hiç sorulmaz.”',
        ],
        [
          'Sıraya gir, avucunu aç, bacı ver',
          { bac: 1, r: 1 },
          'Üçe bir yazıldın. Artık senin de bir borcun var, dünyaya hoş geldin.',
        ],
      ],
      { kim: 'kahya' },
    ),
    kt(
      'm_senet',
      'Uyuyan bekçi',
      'Bekçi sandalyesinde uyumuş, kucağında arazinin senedi. Horluyor. Rüyasında bile “ödeyeceksin” diyor.',
      [
        [
          'Senedi al, yerine boş kâğıt koy',
          ['cesaret', 7],
          { m: 1, o: 1, s: 1 },
          'Uyanınca kâğıda baktı, çevirdi, baktı. “Demek ki kimsenin,” dedi, evine gitti.',
          { s: 2 },
          'Tek gözüyle uyuyormuş.',
        ],
        [
          'Kulağına fısılda: “Sen de köylüydün”',
          ['cezbe', 8],
          { h: 2, o: 2, s: -1 },
          'Uyandığında ağlıyordu, nedenini bulamadı. O gün kimseden bac almadı.',
          { h: 1, bac: 1 },
          '“Biliyorum,” dedi uykusunda. “Bir daha olmam.”',
        ],
        ['Bacı eteğine bırak, geç', { bac: 1, s: -1 }, 'Uyandı, buldu, şaştı. Dürüst bir hırsız sandı seni.'],
      ],
      { kim: 'bekci' },
    ),
    kt(
      'm_dilsizkoy',
      'Susmuş köy',
      'Satılmış köyde kimse konuşmuyor. Çeşme başında kadınlar, kâhya geçince sırtını dönüyor. Bir çocuk sana parmağıyla “sus” yapıyor, sonra bir kapıyı gösteriyor.',
      [
        [
          'Kapıdan gir',
          { o: 3, y: 1, is: 1, s: 1 },
          'İçeride bütün köy vardı, fısıltıyla toprağı yeniden bölüşüyorlardı. Payın sorulmadı, verildi.',
        ],
        [
          'Meydanda sessizce sema dön',
          ['cezbe', 8],
          { h: 3, m: 1, G: 1 },
          'Bir kadın katıldı, sonra on, sonra hepsi. Kâhya bağırdı, bağıran tek kişi oydu.',
          { h: 1, k: 1 },
          'Döndün, baktılar. Belki yarın.',
        ],
        ['Sen de sus, bacı öde, geç', { bac: 1, h: 1 }, 'Bozmadın. Çocuk parmağını indirdi.'],
      ],
      { kim: 'kahya' },
    ),
  );
  KARTLAR.esrar = [
    kt(
      'e_hayran',
      'Hayran',
      'Cür’adan elden ele geçti. Ateşin sesi yavaşladı. Yanındaki abdal eline bakıyor, sen onun eline baktığına bakıyorsun. “Hayran oldun,” diyor pir. “Şimdi sor: neye?”',
      [
        ['“Kendime”', { h: 2, k: 1, C: 0 }, 'Güldüler, sen de güldün. En son sen sustun, çünkü en geç sen anladın.'],
        [
          '“Aradaki boşluğa”',
          ['cezbe', 8],
          { h: 4, da: -2 },
          'Pir başını salladı. O gece kimse kimsenin nerede bittiğini bilemedi.',
          { h: 1, r: -1 },
          'Boşluk derken acıktığını fark ettin.',
        ],
        [
          'Cür’adanı geri çevir, ateşe odun at',
          { h: 1, G: 1, y: 1 },
          '“Biri de ayık durmalı,” dedi pir. “O da bir hâl.”',
        ],
      ],
      {
        n: 'Kaynaklarda Rum abdallarının esrar kullandığı, cür’adan taşıdığı anlatılır. “Hayran” hem bu hâlin hem şaşkınlığın adıdır. Oyunda esrar, sırların çoğulu olarak da okunur. Sahnede elden ele dolaşan kabak, su kabağına kamış takılarak yapılan basit bir nargiledir. Ocakçılı, sıralı, sonunda tatlı dağıtılan meclis daha sonraki yüzyılların anlatılarından alındı; 1519 için böyle ayrıntılı bir tarif yok.',
      },
    ),
    kt(
      'e_harf',
      'Duman yazısı',
      'Duman yükselirken bir an harf oluyor. Yanındaki okudu, sen okuyamadın. “Ne yazıyordu?” diyorsun. “Senin sorduğun şey,” diyor.',
      [
        [
          'Bir daha üfle, oku',
          ['dil', 8],
          { h: 3, o: 1 },
          '“Bölüş” yazıyordu. Ya da sen öyle okudun, aynı şey.',
          { h: 1, k: 1 },
          'Öksürdün. Harfler dağıldı, meclis dağılmadı.',
        ],
        ['Gözünü kapat', { h: 2, s: -1 }, 'İçeride aynı yazı vardı, daha okunaklıydı.'],
      ],
    ),
    kt(
      'e_baskin',
      'Kapı çalındı',
      'Meclisin ortasında kapıya üç kere vuruluyor. Dışarıda bir fener, bir öksürük. Duman hâlâ havada. Herkes sana bakıyor.',
      [
        [
          '“Buyur, otur” diye aç',
          ['dil', 9],
          { y: 1, s: -2, h: 2 },
          'Gece bekçisiymiş, üşümüş. Sabaha kadar en çok o güldü.',
          { s: 4 },
          'Gece bekçisiymiş, yanında iki kişi daha varmış.',
        ],
        [
          'Çerağı söndür, nefesini tut',
          { s: -1, h: -1 },
          'Fener uzaklaştı. Meclis bir daha eskisi gibi olmadı o gece.',
        ],
        [
          'Bacadan çık, damda ulu',
          ['cezbe', 8],
          { k: 3, s: -1, h: 1 },
          'Bekçi “kurt” diye bağırıp koştu. Sen biraz daha kaldın, manzara güzeldi.',
          { s: 2, r: -1 },
          'Dam çürükmüş. Bekçinin önüne düştün.',
        ],
      ],
    ),
    kt(
      'e_uyku',
      'Üç gün',
      'Gözünü açtığında güneş yanlış yerde. “Üç gün oldu,” diyor bir ses. Post altında, heybe boş, cür’adan yanında. Ne gördüğünü hatırlamıyorsun, bir tek bir kokuyu.',
      [
        [
          'Kokunun peşine düş',
          { h: 2, r: -1, C: 1 },
          'Bir ıhlamura vardın. Altında kendi izlerin vardı, dönmüşsün, dönmüşsün.',
        ],
        [
          'Cür’adanı bir süre kaldır',
          { h: 1, t: 2, r: 1 },
          'Ellerin iş aradı, buldu. Pir bir şey demedi, sana kazma verdi. Kapı da bazen duvar olur.',
        ],
      ],
    ),
    kt(
      'e_pir',
      'Görünmeyen meclis',
      'Halkada on iki kişisiniz. Say, on üç. Bir daha say, on iki. Birisi sürekli senin saymadığın yerde duruyor, gülümsüyor.',
      [
        ['Saymayı bırak, yer aç', { h: 3, n: 1 }, 'Yanın ısındı. Kim olduğunu sormadın, o da söylemedi.'],
        [
          '“Hangimiz yokuz?”',
          ['cezbe', 9],
          { h: 5, da: -3 },
          'Herkes birbirine baktı. Kısa bir süre hiçbiriniz yoktunuz, çok iyiydi.',
          { h: 1, k: 1 },
          '“Yemek yok,” dedi biri. Doğru cevap buydu.',
        ],
      ],
    ),
    kt(
      'e_koylu',
      'Köylünün sorusu',
      'Meclise bir köylü girmiş, kapıda dikiliyor. “Siz burada sırlara dalıyorsunuz,” diyor. “İyi. Benim oğlanı askere yazdılar. O sırrın içinde o da var mı?”',
      [
        [
          '“Yoksa sır değildir” de, kalk, onunla git',
          { o: 3, G: 2, h: 1 },
          'Halkanın yarısı kalktı. Cür’adan ortada soğudu, kimse dönüp almadı.',
        ],
        [
          'Onu halkaya oturt',
          ['dil', 8],
          { h: 2, y: 1, o: 1 },
          'Oturdu, bir nefes aldı, ağladı. “Tamam,” dedi, “şimdi oğlanı alalım.”',
          { k: 1, h: -1 },
          '“Ben dumanla doymam,” dedi, çıktı. Kapı açık kaldı, içerisi soğudu.',
        ],
      ],
    ),
  ];
  // SINIF KARTLARI
  const sn = (tip, ...a) => ({ ...kt(...a), tip });
  KARTLAR.sinif = [
    sn(
      'meczup',
      's_mec1',
      'Delinin annesi',
      'Bir kadın seni görünce testisini düşürüyor: “Oğlum!” Değilsin. On yıl önce dağa çıkıp dönmemiş bir oğlu varmış. Senin gibi bakarmış.',
      [
        [
          '“Geldim ana” de, bir gece kal',
          { h: 2, G: 2, r: 2, s: -1 },
          'Seni yıkadı, doyurdu, sabah “sen o değilsin” dedi. “Ama o da birinin kapısındadır.”',
        ],
        [
          'Yanına otur, oğlu gibi susun',
          ['cezbe', 7],
          { h: 4 },
          'Akşama kadar sustunuz. Kadın kapıyı ilk defa açık bıraktı.',
          { h: 1, k: 1 },
          'Güldün. Yanlış yerde güldün.',
        ],
      ],
    ),
    sn(
      'meczup',
      's_mec2',
      'İki deli',
      'Meydanda başka bir deli var, senin yerinde oturuyor. İkiniz de aynı kuşa bağırıyorsunuz. Halk bahse girmiş.',
      [
        [
          'Kuş ol',
          ['cezbe', 8],
          { h: 3, k: 2, y: 1 },
          'Öteki deli sana yem attı. O andan sonra ikinizi ayıramadılar.',
          { k: 2, h: 1 },
          'Damdan indirdiler.',
        ],
        ['Yerini ona ver', { h: 2, G: 1 }, '“Delilikte de sıra varmış,” dedi biri. Yanlış anladı, doğru söyledi.'],
      ],
    ),
    sn(
      'gazi',
      's_gaz1',
      'Eski silah arkadaşı',
      'Bir atlı duruyor, sana bakıyor, attan iniyor. “Çaldıran’da yanımdaydın,” diyor. “Sana ne oldu?” Zırhı pırıl pırıl, eli titriyor.',
      [
        [
          '“Bana iyi oldu. Sana?”',
          ['dil', 8],
          { y: 1, h: 2, g: 1 },
          'Zırhını çıkarması uzun sürdü, tokalarını hep bir başkası açarmış.',
          { h: 1, s: 1 },
          '“Bana timar verdiler,” dedi, gözünü kaçırdı.',
        ],
        [
          'Kılıcını iste, kır',
          ['cesaret', 8],
          { D: 2, g: 2, s: 1 },
          'Dizinde kırdın. Rahatladı. “Hep kendim yapmak istemiştim.”',
          { s: 2 },
          'Vermedi. Ama kınına da koyamadı.',
        ],
        [
          'Ölenlerin adını sayın',
          { h: 3 },
          'Kırk ikinci adda ikiniz de aynı anda durdunuz. İki taraftan da saymıştınız.',
        ],
      ],
      { n: 'Çaldıran Savaşı 1514’te, Yavuz Selim ile Şah İsmail arasında oldu. Karşılaşma kurmacadır.' },
    ),
    sn(
      'gazi',
      's_gaz2',
      'Tahta kılıç dersi',
      'Köyün çocukları sıraya dizilmiş, ellerinde sopa. “Bize savaşı öğret gazi!” En küçüğünün sopası boyundan uzun.',
      [
        [
          'Düşmeyi öğret',
          { h: 2, k: 1, G: 1 },
          'Akşama kadar düştüler, güldüler, kalktılar. Savaşın bu kısmını kimse anlatmamıştı onlara.',
        ],
        ['Kapı tutmayı öğret', { g: 3, is: 1, s: 1 }, 'On çocuk, bir kapı. Tahsildar o hafta iki kere geri döndü.'],
        ['Sopaları topla, çit değil beşik yap', { K: 1, t: 1, G: 2 }, 'Birinin kardeşi doğacakmış.'],
      ],
    ),
    sn(
      'hurufi',
      's_hur1',
      'Yüzünü okutan bey',
      'Bir bey seni konağına çağırmış, ayna karşısında: “Yüzümde ne yazıyor, oku. İyi okursan kaftan, kötü okursan,” elini boynuna götürüyor.',
      [
        [
          'Gerçeği oku: “Korku”',
          ['dil', 9],
          { h: 3, o: 1, s: -1, A: 2 },
          'Bey uzun süre aynadan gözünü alamadı. “Bunu bana babam bile söylemedi,” dedi, kapıyı kendi açtı.',
          { s: 3, h: 1 },
          'Muhafızlar yazıyı beğenmedi.',
        ],
        ['“Boş. Daha yazılmamış”', { h: 2, s: 1 }, 'Bozuldu, sonra rahatladı. “Demek ki vakit var,” dedi.'],
        ['Kaftanı alacak kadar güzel yalan', { A: 3, h: -2 }, 'Kaftan sıcak tuttu. Harfler üç gün sana küs kaldı.'],
      ],
    ),
    sn(
      'hurufi',
      's_hur2',
      'Yakılan kitap',
      'Bir medrese avlusunda kitap yakılıyor. Dumanın içinde yirmi sekiz harf, otuz iki harf, hepsi göğe çıkıyor. Müderris: “Câvidânnâme, küfür kitabı.” Elinde son yaprak.',
      [
        [
          '“Yakınca dumanını hepiniz okudunuz”',
          ['dil', 8],
          { h: 3, k: 1, o: 1 },
          'Avludakiler ağzını kapattı. Geç kalmışlardı.',
          { s: 3 },
          'Müderris seni de okunacaklar arasına koydu, yani yakılacaklar.',
        ],
        [
          'Son yaprağı kap, ağzına at',
          { h: 2, k: 2, s: 2, e: 'Yarım yaprak' },
          'Yarısını yuttun, yarısı elinde kaldı. İçindeki yarı daha sıcak.',
        ],
        ['Ezberden oku, küller soğurken', { h: 4, s: 2 }, 'Kitap bitti, sen bitmedin.'],
      ],
      {
        n: 'Fazlullah Esterâbâdî’nin Câvidânnâme’si Hurufiliğin temel metnidir; Hurufiler pek çok kez takibata uğradı, kitapları yakıldı. Sahne kurmacadır.',
      },
    ),
    sn(
      'sair',
      's_sai1',
      'Atışma',
      'Kahvesiz bir handa bir saray şairi, altın yakalı. Seni görüyor: “Işık da şiir söylermiş. Buyur, ayak: ‘devlet’.”',
      [
        [
          '“Devlet” ile kafiye: “illet”',
          ['dil', 8],
          { k: 2, o: 2, y: 1, s: 1 },
          'Hanın yarısı masaya vurdu. Saray şairi yakasını gevşetti, kafiye tutmuştu.',
          { s: 2, k: 1 },
          '“Vezin bozuk,” dedi. Haklıydı, dünya da.',
        ],
        ['Şiir yerine sus, bir dize boyu', { h: 3 }, 'Tam on bir hece sustun. Saydı, eksik bulamadı.'],
        [
          'Onun şiirini öv, kâseye ortak ol',
          { A: 2, h: -1 },
          'Caizesini bölüştü. Gece ikiniz de aynı kötü şarabı içtiniz.',
        ],
      ],
    ),
    sn(
      'sair',
      's_sai2',
      'Kendi şiirini duymak',
      'Yolda bir oduncu şiirini söylüyor. Senin şiirin. Ama iki dizesi değişmiş, daha güzel olmuş. “Kim söylemiş bunu?” diyorsun. “Kimse,” diyor. “Bizim.”',
      [
        ['Adını söyleme', { h: 4, o: 1 }, 'Şiirin senden kurtulduğu gün buydu. Sen de ondan.'],
        [
          'Yeni bir dize ver, götürsün',
          ['dil', 7],
          { o: 2, y: 1, G: 1 },
          'Üç köy sonra o dize sana geri döndü, bir kelimesi yine değişmişti.',
          { h: 1 },
          '“Öteki daha iyiydi,” dedi, yürüdü.',
        ],
      ],
    ),
    sn(
      'nefirci',
      's_nef1',
      'Boynuzun sahibi',
      'Yaşlı bir teke yolunu kesiyor. Tek boynuzlu. Öteki boynuz senin nefirin. Uzun uzun bakıyor.',
      [
        [
          'Üfle, dinlesin',
          ['cezbe', 8],
          { h: 4, k: 1 },
          'Teke başını eğdi. Kendi sesini ilk defa dışarıdan duyuyordu.',
          { h: 1, r: -1 },
          'Toslama sesi de bir notadır.',
        ],
        ['Nefiri önüne koy', { h: 2, G: 1 }, 'Kokladı, burnuyla sana geri itti. Helal etti.'],
      ],
    ),
    sn(
      'nefirci',
      's_nef2',
      'Uyanan köy',
      'Şafak sökmeden köye vardın. Herkes uyuyor. Beyin adamları da, ambarın önünde. Nefir elinde, nefesin tam.',
      [
        [
          'Köylüyü uyandıracak kadar üfle',
          ['cesaret', 8],
          { is: 3, o: 2, g: 1, s: 1 },
          'Kırk kapı açıldı. Beyin adamları uyandığında ambar çoktan konuşuyordu.',
          { s: 3, k: 1 },
          'Önce beyin adamları uyandı. Uykuları hafifmiş, vicdanları ağır.',
        ],
        ['Kuşları uyandıracak kadar üfle', { h: 3, k: 1 }, 'Önce bir serçe. Güneş utandı, erken doğdu.'],
        [
          'Üfleme. Bir gece de uyusunlar',
          { h: 1, G: 2, s: -1 },
          'Sabah bir kadın kapıda seni gördü, elinde nefir, uyumuşsun. Üstünü örttü.',
        ],
      ],
    ),
    sn(
      'baci',
      's_bac1',
      'Erkek işi',
      'Handa bir tüccar gülüyor: “Kadından derviş mi olur?” Kaşsız yüzüne bakıyor, emin olamıyor. “Yoksa erkek misin?”',
      [
        [
          '“Dervişim. Sen hangisisin?”',
          ['dil', 8],
          { h: 2, k: 1, y: 2 },
          'Handaki üç kadın aynı anda güldü. Tüccarın çorbası soğudu.',
          { k: 2, s: 1 },
          'Güldüler. Gülenleri tek tek aklına yazdın.',
        ],
        [
          'Bileğini masaya koy',
          ['cesaret', 7],
          { g: 1, A: 2, k: 1 },
          'Tüccarın bileği masaya değince han sustu. Keseyi kendisi itti.',
          { r: -1, h: 1 },
          'Berabere bitti, o ikisi de bunu yenilgi saydı.',
        ],
        [
          'Hatun Ana’nın adını an',
          { h: 2, G: 1, o: 1 },
          'Hanın en yaşlısı ayağa kalktı, yerini verdi. Bilen biliyordu.',
        ],
      ],
      {
        n: 'Âşıkpaşazâde, Anadolu’daki dört zümreden birini “Bâciyân-ı Rûm” diye anar ve Hacı Bektaş’ın sırlarını Hatun Ana’ya emanet ettiğini yazar. Han sahnesi kurmacadır.',
      },
    ),
    sn(
      'baci',
      's_bac2',
      'Çeşme meclisi',
      'Çeşme başında kadınlar toplanmış. Birinin kocası askerde, birinin tarlası mezatta, birinin kızı on üçünde istenmiş. “Sen bacıymışsın,” diyorlar. “Bacı ne yapar?”',
      [
        [
          '“Dinler, sonra beraber kalkar”',
          { o: 3, G: 2, y: 1 },
          'O akşam üç kapıya otuz kadın gitti. Üç mesele de uzamadan bitti.',
        ],
        [
          'Kızı bölüğe al, başını kazı',
          ['cesaret', 8],
          { y: 2, h: 2, s: 2, k: 1 },
          'İsteyen ağa, kaşsız bir gelin görünce sözünü geri aldı. Kız geri almadı.',
          { s: 3 },
          'Babası arkanızdan koştu. Çok hızlıydı.',
        ],
        ['Testilerini taşı', { G: 2, h: 1 }, 'Yolda herkes ayrı ayrı anlattı. Testiler hafifledi.'],
      ],
    ),
    sn(
      'ayici',
      's_ayi1',
      'Ayının borcu',
      'Köylü ayına bakıyor, seninkine değil, ayına: “Geçen güz arılarımı yedi. Ben bunu tanırım.” Ayı da onu tanıyor, bakışını kaçırıyor.',
      [
        [
          'Ayıya özür diletin',
          ['cezbe', 7],
          { h: 2, k: 2, G: 2 },
          'Ayı eğildi, köylü eğildi. Bal meselesi kapandı, dostluk açıldı.',
          { r: -2 },
          'Ayı eğildi, köylünün cebindeki peyniri yedi.',
        ],
        ['Kovanlarına nöbet tutun', { r: 3, G: 1 }, 'O kış kovanlara kimse yanaşmadı. Bekçi, işin ehliydi.'],
      ],
    ),
    sn(
      'ayici',
      's_ayi2',
      'Padişahın ayıcıbaşısı',
      'Süslü bir adam, arkasında üç zincirli ayı. “Saray için alıyorum,” diyor. “Seninki dans ediyor mu?” Ayın elini tutuyor, bırakmıyor.',
      [
        [
          '“Etmiyor. Biz ona uyuyoruz”',
          ['dil', 8],
          { h: 3, o: 1 },
          'Adam zincirlerin öbür ucuna, kendi eline baktı.',
          { s: 2 },
          '“Sarayda öğrenir,” dedi, adını yazdı.',
        ],
        [
          'Gece üç ayıyı da çöz',
          ['cesaret', 9],
          { g: 2, h: 2, k: 1, s: 2, y: 1 },
          'Sabah sarayın üç ayısı ormanda, ayıcıbaşısı ağaçtaydı.',
          { s: 3, h: 1 },
          'İkisi kaçtı, biri zincirin başında kaldı. Alışmış.',
        ],
        [
          'Dans edin, dördünüz',
          { h: 2, k: 2, A: 1 },
          'Üç zincir şıngırdadı. En güzel oynayan senin yanındakiydi, onun zinciri yoktu.',
        ],
      ],
    ),
  ];
  const bs = (tip, x, c) => ({
    id: 'bast_' + tip,
    b: 'Bast: taştın',
    x,
    n: 'Tasavvufta kabz iç daralması, bast ise açılıp ferahlamadır. Oyunda huyuna ters davrandıkça kabz dolar.',
    c,
  });
  KARTLAR.bast.push(
    bs(
      'sair',
      'Günlerdir söylemediğin bir dize var. Boğazında kılçık gibi duruyor. Şimdi bir beyin düğünündesin, sana “bir şey oku” diyorlar.',
      [
        [
          'O dizeyi oku',
          { h: 3, k: 2, s: 3, o: 1, bast: 1 },
          'Düğün sustu. Damat bile dinledi. Bey sofradan kalktı, giderken kapıdaki adama işaret etti.',
        ],
        [
          'Kâğıda yaz, suya at',
          { h: 2, r: -1, s: -1, bast: 1 },
          'Dize aktı gitti. Aç karnına oturdun; aşağıda bir çamaşırcı kadın bulmuş, asmış.',
        ],
        [
          'Sabaha kadar yaz',
          { h: 2, r: -2, t: 1, e: 'Mecmua', bast: 1 },
          'Güneş doğduğunda bir mecmuan vardı, sesin de azığın da yoktu.',
        ],
      ],
    ),
    bs(
      'nefirci',
      'Nefirin kaç gündür sırtında asılı, sustun. Göğsünde koca bir nefes birikti. Bir adım daha atarsan kendiliğinden üfleyecek.',
      [
        [
          'Meydanda üfle',
          { h: 2, k: 2, s: 3, is: 3, bast: 1 },
          'Ses kaleye çarptı, geri geldi, bir daha gitti. Kasabada o gün kimse eski işine dönemedi, kollukçular da.',
        ],
        [
          'Dağın tepesinde üfle',
          { h: 3, r: -2, bast: 1 },
          'Aç karnına tırmandın; cevap üç dağdan ayrı ayrı geldi. Biri senin sesin değildi.',
        ],
        [
          'Bir çocuğa ver, o üflesin',
          { h: 1, G: 2, k: 2, bast: 1 },
          'Önce tıss, sonra vızz, sonra dünya. Anası kulağını çekti ama ikiniz de hafiflediniz.',
        ],
      ],
    ),
    bs(
      'baci',
      'Sustun, idare ettin, alttan aldın. Kazanın dibi tuttu. Şimdi kepçe elinde, karşında “sen karışma” diyen bir ağa.',
      [
        [
          'Kepçeyi masaya vur',
          { g: 2, o: 2, s: 3, k: 2, bast: 1 },
          'Ses bir kere çıktı, köyün bütün mutfaklarından yankılandı; ağanın kâhyası defter açtı.',
        ],
        [
          'Kazanı al, git, sofrasız kalsın',
          { o: 2, r: -1, s: 1, h: 1, bast: 1 },
          'Köyün yarısı kazanın peşinden geldi. Ağa o akşam yalnız yedi, ertesi gün kapıya adam yolladı.',
        ],
        [
          'Irmağa in, bağır',
          { h: 2, r: -1, k: 1, bast: 1 },
          'Balıklar dağıldı. Karşı kıyıdan bir kadın sesi cevap verdi, aynı perdeden.',
        ],
      ],
    ),
    bs(
      'ayici',
      'Ayın sana bakıyor. Kaç gündür insan gibi davranıyorsun, tanımıyor seni. Dişlerin kaşınıyor, sırtın kaşınıyor.',
      [
        [
          'Ağaca sürtün, böğür',
          { h: 3, k: 3, s: 2, bast: 1 },
          'Ayın “işte” der gibi soludu. Köylüler ikiniz için de kapıları kapattı.',
        ],
        [
          'Ormana gir, üç gün çıkma',
          { h: 2, r: -1, s: -2, bast: 1 },
          'Üç gün kök ve böğürtlenle geçindin, ama izini kaybettirdin.',
        ],
        [
          'Pazarın ortasında güreş tutun',
          { k: 2, A: 1, s: 1, h: 1, bast: 1 },
          'Yenildin. En çok sana güldüler, bekçi de not aldı.',
        ],
      ],
    ),
  );
  // Kadının ikinci ve üçüncü huzuru, aralarda subaşı ve emin
  Object.assign(OZEL, {
    kadi2: kt(
      'kadi2',
      'Kadı efendinin ikinci huzuru',
      'Bu sefer kadı efendinin önünde kalın bir dosya. Üstünde senin adın, altında üç ayrı yazım. “Hangisi sensin?” diye soruyor. “Üryan, Uryan, Ürüyen.”',
      [
        [
          '“Üçü de, dördüncüyü yazmamışlar”',
          ['dil', 9],
          { h: 3, s: -2, k: 1 },
          'Kâtip dördüncüyü aramaya koyuldu. Dava o bulunana kadar ertelendi.',
          { s: 3, h: 1 },
          'Dördüncüyü de yazdılar, altına bir de suç koydular.',
        ],
        [
          'Dosyanın üstüne otur',
          ['cesaret', 8],
          { k: 2, s: -3, g: 2, h: 1 },
          '“Delilin üstünde maznun oturuyor,” diye yazdı kâtip. Usulde bunun hükmü yoktu.',
          { s: 3, k: 1 },
          'Seni kaldırdılar, dosya yerinde kaldı.',
        ],
        [
          'Boyun eğ, bir hafta mescit süpür',
          { s: -4, h: -2, k: -1 },
          'Süpürdün. Toz her sabah geri geldi, o da uslanmıyordu.',
        ],
        [
          'Kadı efendinin derdini sor',
          ['cezbe', 8],
          { h: 2, y: 1, s: -3 },
          'Kapıyı kapattırdı. Bir saat konuştu. Çıkarken sana değil, yere baktı.',
          { s: 2 },
          '“Derdim sensin,” dedi.',
        ],
      ],
      { kim: 'kadi', n: '“Üryan” çıplak demektir; abdal mahlaslarında sık geçer. Sahne kurmacadır.' },
    ),
    kadi3: kt(
      'kadi3',
      'Kadı efendinin son huzuru',
      'Kadı yaşlanmış, ya da sen öyle görüyorsun. Dosyan masadan taşmış. “Bunu İstanbul’a yollarsam asarlar,” diyor. “Yollamazsam beni sorarlar. Sen söyle, ne yazayım?”',
      [
        [
          '“Yaz: Böyle biri yoktur”',
          ['cezbe', 9],
          { h: 4, s: -4 },
          'Uzun uzun yazdı, kuruttu, mühürledi. Resmen yoktun. Hafifledin.',
          { s: 3, h: 2 },
          '“İnanmazlar,” dedi. Haklıydı, bu kadar dosya kimin?',
        ],
        [
          '“Yaz: Köylü açtı, bu adam söyledi”',
          ['dil', 9],
          { o: 3, g: 1, s: -1 },
          'Kalem bir an durdu, sonra yazdı. Bu cümle İstanbul’a gitti. Cevap gelmedi, unutulmadı da.',
          { s: 3, o: 1 },
          'Yazdı, sonra çizdi. Çizginin altından okunuyor.',
        ],
        [
          'Dosyayı al, ateşe at',
          ['cesaret', 10],
          { g: 2, h: 2, k: 2, s: -3 },
          'Kadı kıpırdamadı. “Üşümüştüm,” dedi.',
          { s: 5 },
          'Ateşe senden önce muhafızlar yetişti.',
        ],
      ],
      { kim: 'kadi' },
    ),
  });
  // MUHATAPLAR: kim olduğun ve geçen sefer ne yaptığın akıllarında
  const kimler = {
    kadi: ['kadi'],
    bekci: ['m_cit', 'm_kopru'],
    kahya: ['m_ambar'],
    bezirgan: ['tefeci', 'kesim'],
    subasi: ['subasi', 'ulak'],
    emin: ['tahrir', 'teftis'],
    kocakari: ['imece'],
    coban: ['tekeli'],
    kayikci: ['gecit'],
    molla: ['cuma'],
    kervan: ['kervan'],
    hubyar: ['hubyar'],
  };
  const hep = [...Object.values(KARTLAR).flat(), ...Object.values(OZEL)];
  for (const q in kimler) for (const id of kimler[q]) hep.find(k => k.id === id).kim = q;
  window.HATIR = {
    kadi: {
      ad: 'Kadı',
      yuz: { deri: '#d59a6c', sakal: '#e8e2da', tac: '#fdf1f3' },
      dost: '“Geçen sefer beni düşündürdün,” diyor. “Hoşuma gitmedi, ama düşündüm.”',
      dusman: '“Geçen sefer burada olay çıktı,” diyor. Kapıya iki muhafız fazla koymuş.',
      deli: 'Kâtibe dönüyor: “Buna göre yaz, bu deli.” Sonra sana göz ucuyla bakıyor: “Değil mi?”',
      boyun: '“Tövbeliydin,” diyor. “Tövbe kış mevsimi gibi, her sene geliyor.”',
      galip: 'Geçen seferki cezanı parmaklarıyla sayıyor, memnun.',
    },
    bekci: {
      ad: 'Bac bekçisi',
      yuz: { deri: '#c98a5e', sac: '#2b1526', biyik: 1, bas: '#0e4b52' },
      dost: '“Gel, gel,” diyor alçak sesle. “Bugün görmedim seni.”',
      dusman:
        'Seni uzaktan tanıyor, atını iki kere bağlamış. “Bu sefer hayvan kaçmayacak,” diyor. Yanında bir mızraklı var.',
      deli: '“Yine mi sen!” diyor, bir adım geri çekiliyor. “Bugün kemirme, bugün dönme, bugün bir şey yapma.”',
      boyun: '“İşte düzgün müşteri,” diyor, elini şimdiden açmış.',
      galip: '“Geçenki numaran tutmamıştı,” diyor sırıtarak. “Yeni numara var mı?”',
    },
    kahya: {
      ad: 'Kâhya',
      yuz: { deri: '#e6b48c', sac: '#5a2f18', tac: '#7d4a88' },
      dost: 'Seni görünce defterini kapatıyor. “Bak, ben de emir kuluyum,” diyor, sormadan.',
      dusman: '“Ambarın kapısını değiştirdik,” diyor. “Senin şerefine. İki kilit.”',
      deli: '“Bunu içeri almayın,” diyor adamlarına. “Buğdaya bakışı tuhaf.”',
      boyun: 'Omzuna elini koyuyor: “Sen anlayışlı adamsın.” El ağır.',
      galip: '“Geçen sefer olmadı,” diyor. “Üzülme, bu sefer de olmaz.”',
    },
    bezirgan: {
      ad: 'Bezirgân',
      yuz: { deri: '#dda277', sakal: '#2b1526', tac: '#c22f25' },
      dost: '“Sen geçen gün bana bir şey demiştin,” diyor. “Uykum kaçtı, zararını sana yazacaktım, vazgeçtim.”',
      dusman:
        'Terazinin altını çoktan yoklamış, senetleri de koynuna sokmuş. “Buyur,” diyor, “yiyecek kâğıt yok bugün.”',
      deli: 'Seni müşterilere gösteriyor: “İşte anlattığım derviş.” Tellala çevirmiş.',
      boyun: '“Ortağım geldi,” diyor. En ağır küfür bu.',
      galip: '“Geçenki borcun duruyor,” diyor. Borcun yoktu. Artık var.',
    },
    subasi: {
      ad: 'Subaşı',
      yuz: window.TEMA
        ? { deri: '#c98a5e', sac: '#2b1526', biyik: 1, baslik: 'subasi' }
        : { deri: '#c98a5e', sac: '#2b1526', biyik: 1, bas: '#c22f25' },
      dost: 'Adamlarını iki adım geri gönderiyor. “Kısa keselim,” diyor, “ben de sıkıldım bu işten.”',
      dusman: '“Yanındaki yarayı sen açtın,” diyor, gururunu gösteriyor. On kişi gelmiş.',
      deli: 'Adamları seni görünce havlıyor, gülüyorlar. Subaşı gülmüyor.',
      boyun: '“Uslanmıştın hani?” Elinde ip var, şimdilik sallıyor.',
      galip: '“Kaldığımız yerden,” diyor.',
    },
    emin: {
      ad: 'Tahrir emini',
      yuz: { deri: '#e6b48c', sakal: '#6b6b6b', tac: '#fdf1f3' },
      dost: '“Geçen sefer sofranızdan bir kaşık cebimde kalmış,” diyor, kaşığı uzatıyor.',
      dusman: 'Defteri bu sefer zincirle beline bağlamış. “Çamura düşmez,” diyor.',
      deli: '“Meczup hanesi” diye yeni bir sütun açmış, sana gösteriyor.',
      boyun: '“Sizin sayfanız temiz,” diyor. Temiz derken boş değil, düzgün demek istiyor.',
      galip: 'Geçen seferki kayıtlarını yüksek sesle okuyor. Uzun sürüyor.',
    },
    kocakari: {
      ad: 'Kocakarı',
      yuz: { deri: '#c98a5e', sac: '#e8e2da', yazma: '#fdf1f3' },
      dost: '“Bu bizimki,” diyor, sormadan bir kepçe koyuyor.',
      dusman: '“Ateşli şey seni,” diyor, sakin sakin. “Otur, önce ye.”',
      deli: '“Geçen gün yaptığını torunlar üç gün oynadı,” diyor, gülmemeye çalışıyor.',
      boyun: 'Seni süzüyor. “Zayıflamışsın,” diyor. Etten kemikten söz etmiyor.',
      galip: '“Olmadı mı?” diyor. “Olmaz bazen. Kaşığı ıslat.”',
    },
    coban: {
      ad: 'Çoban',
      yuz: { deri: '#b5653f', kulah: '#fdf1f3' },
      dost: 'Köpeği seni tanıyor, o da köpeğine güveniyor.',
      dusman: '“Sen gidince üç koyun eksildi,” diyor. “Sen almadın, biliyorum. Onlar da dağa çıkmış.”',
      deli: 'Koyunlar seni görünce dağılıyor. “Aferin,” diyor çoban, “toplamam gerekiyordu.”',
      boyun: 'Selamını alıyor, gözünü almıyor.',
      galip: '“Geçenki işi köpek hâlâ anlatıyor,” diyor.',
    },
    kayikci: {
      ad: 'Kayıkçı',
      yuz: { deri: '#a9632f', sac: '#2b1526', biyik: 1 },
      dost: '“Karşıya mı, laf mı?” diyor. “İkisi de bedava sana.”',
      dusman: 'Kayığı ipe bağlamış, ipi beline. “Bir daha aldanmam,” diyor, gülüyor da.',
      deli: '“Post battı demiştin,” diyor, “ben üç gün aradım. Buldum da.”',
      boyun: 'Uzun uzun küreğe bakıyor. “Sen farklı sanmıştım.”',
      galip: '“Dua ıslanmasın bu sefer,” diyor.',
    },
    molla: {
      ad: 'Molla',
      yuz: { deri: '#dda277', sakal: '#5a2f18', tac: '#fdf1f3' },
      dost: 'Öğrencilerini göndermiş, yalnız gelmiş. “Geçenki sözü bir daha söyler misin?”',
      dusman: 'Koltuğunun altında üç kitap, üçü de sana karşı.',
      deli: '“Bu sefer beni taklit etmeyeceksin,” diyor. Tam o anda sen de aynı yüzü yapmışsın.',
      boyun: '“Hidayete ermişsin diye duydum,” diyor. Sesinde bir hayal kırıklığı var.',
      galip: '“Cevabını hazırladın mı?” diyor. Altı kalem hazır.',
    },
    kervan: {
      ad: 'Kervanbaşı',
      yuz: { deri: '#b5794f', sakal: '#2b1526', tac: '#f0bd3a' },
      dost: 'Develer durmadan o duruyor. “Yükün var mı? Yoksa ver, taşırım.”',
      dusman: 'Kervanın iki yanına okçu koymuş. “Sana değil,” diyor. Sana.',
      deli: '“Bu adam geçen sefer yük olmuştu,” diyor tüccarlara. Kimse inanmıyor.',
      boyun: 'Başıyla selam verip geçiyor.',
      galip: '“Uğursuz geldin sanmıştım, kâr ettim,” diyor. “Yine gel.”',
    },
    hubyar: {
      ad: 'Hubyar',
      yuz: { deri: '#c98a5e', sakal: '#8f5530', kulah: '#7a4526' },
      dost: 'Başıyla selam veriyor. İşini bırakmıyor, yer açıyor.',
      dusman: '“Ateşin sönmemiş,” diyor. “İyi. Odun getir.”',
      deli: 'Gülümsüyor, bıyık altından. Bıyığı var, o ayrı.',
      boyun: 'Uzun bakıyor. “Yol uzun,” diyor yalnız.',
      galip: '“Balta da ilk vuruşta kesmez,” diyor.',
    },
  };
  window.SINIF_SOZ = {
    kadi: {
      meczup: '“Kalem deliden kalkmıştır,” diye mırıldanıyor. “Ama hangi deliden?”',
      gazi: 'Elindeki yara izine bakıyor: “Padişahın gazası varken bu ne hâl?”',
      hurufi: 'Yüzünü kâğıtla örtüyor: “Bana bakma. Okuyormuşsun.”',
      sair: '“Bu şiir senin mi?” Okurken sesi, istemeden, vezne uyuyor.',
      nefirci: '“O boruyu dışarıda bırakaydın,” diyor. Kâtip kulağını kapatmış bile.',
      baci: '“Kocan nerede, onu yazalım,” diyor. “Yok,” diyorsun. Kâtip sütunu bulamıyor.',
      ayici: '“Hayvan dışarıda beklesin,” diyor. Kimse götürmeye gönüllü olmuyor.',
    },
    subasi: {
      meczup: '“Bununla uğraşılmaz,” diyor biri. “Asıl bununla uğraşılır,” diyor subaşı.',
      gazi: '“Seni bölüğe yazsam?” diyor. “Eli silah tutan adam boşta gezmez.”',
      hurufi: '“Yüzümde ne var?” diye soruyor, sesini alçaltarak.',
      sair: '“Hanlarda okunan o şey,” diyor, “devletle ilgili olan. Sen mi?”',
      nefirci: '“Boru yalnız mehterde çalınır,” diyor. Boruna uzun uzun bakıyor.',
      baci: 'Nasıl davranacağını bilemiyor, önce selam veriyor, sonra kızıyor.',
      ayici: 'Atı seninkini gördü, geri geri gidiyor. Subaşı da üstünde.',
    },
    bekci: {
      meczup: '“Deliden bac alınır mı?” diye bağırıyor arkaya. Arkadan cevap gelmiyor.',
      gazi: '“Gaziye yarı bac,” diyor. Hesaplıyor, yine tam istiyor.',
      hurufi: 'Alnına bakmandan rahatsız, külahını indiriyor.',
      sair: '“Şiirle ödeme olmaz,” diyor. “Geçen denediler.”',
      nefirci: '“Üflersen iki kat,” diyor peşin peşin.',
      baci: '“Kadından alınır mı ki?” diyor, deftere bakıyor. Alınırmış.',
      ayici: '“Ayı baş hesabı mı, yük hesabı mı?” Gerçekten bilmiyor.',
    },
    emin: {
      meczup: '“Akıl: yok,” yazıyor. “Mal: yok.” Bir an duruyor: “Mutlu.”',
      gazi: '“Dirliğin var mıydı?” diyor. “Vardı,” diyorsun. O sayfayı hızla çeviriyor.',
      hurufi: 'Sen onun yazısını okuyorsun, o seninkini. Kimse bitirmiyor.',
      sair: '“Meslek?” “Şair.” “Yani yok,” yazıyor.',
      nefirci: '“Çalgı vergisi” diye bir satır arıyor.',
      baci: '“Hane reisi?” “Ben.” Kalemi bir daha batırıyor.',
      ayici: '“Büyükbaş mı bu?” diyor. Ayın esniyor.',
    },
    kocakari: {
      meczup: '“Senin gibi bir oğlum vardı,” diyor. “En iyisiydi.”',
      gazi: '“Bırak o baltayı, kepçeyi tut,” diyor.',
      hurufi: '“Benim yüzümde ne yazar?” diyor. “Kırışık.” Kendi cevaplıyor, kendi gülüyor.',
      sair: '“Karnın doysun da öyle söyle,” diyor. “Aç şiir uzun olur.”',
      nefirci: '“Çocuk uyuyor,” diyor, borunu eteğiyle tıkıyor.',
      baci: 'Kepçeyi sana uzatıyor. Bir şey demiyor.',
      ayici: '“İkinize de iki tabak,” diyor. Ayın tabağı daha büyük.',
    },
    molla: {
      meczup: '“Bu ehliyetsizdir,” diyor öğrencilerine. En küçüğü seni daha ilginç buluyor.',
      gazi: '“Cihad-ı asgardan döndün,” diyor. “Ekberine hazır mısın?”',
      hurufi: 'Adını duyunca kitabını göğsüne bastırıyor.',
      sair: '“Şairlere azgınlar uyar,” diyor. Arkandakileri sayıyor, kalabalık.',
      nefirci: '“O alet sur borusuna benziyor,” diyor, tedirgin.',
      baci: 'Yere bakarak konuşuyor. Yerin söyleyecek çok şeyi var.',
      ayici: '“Bu mahluk mescide girmez,” diyor. Ayı zaten istemiyor.',
    },
  };
  // Yalnız o karakterin görebileceği dördüncü yol
  const ekle = (id, tip, c) => hep.find(k => k.id === id).c.push(Object.assign(c, { tip }));
  const H = (tip, ids, c) => ids.forEach(id => ekle(id, tip, [...c]));
  H(
    'gazi',
    ['kadi', 'subasi'],
    [
      'Eski ferman kılıfını göster: “Ben de sizdendim”',
      ['cesaret', 8],
      { s: -3, g: 1, h: 1 },
      'Kılıfın içi boştu. Mührün izi yetti, ayağa kalktılar.',
      { s: 2 },
      '“Kaçaksın yani,” dediler.',
    ],
  );
  H(
    'hurufi',
    ['kadi', 'subasi', 'm_cit'],
    [
      'Yüzünü oku: “Sende de yirmi sekiz harf var”',
      ['dil', 8],
      { h: 2, s: -2, k: 1 },
      'Bir tanesini gösterdin, kaşının tam ortasında. O gün boyunca aynaya baktı.',
      { s: 2, k: 1 },
      '“Bu suçun adı var,” dedi, buldu da.',
    ],
  );
  H(
    'sair',
    ['kadi', 'm_cit', 'tefeci'],
    [
      'Orada bir taşlama söyle',
      ['dil', 8],
      { k: 2, o: 2, y: 1 },
      'İki dize yetti. Akşam çeşme başında üç dize olmuştu.',
      { s: 2, k: 1 },
      'Kafiye havada kaldı, sen elde.',
    ],
  );
  H(
    'nefirci',
    ['kadi', 'subasi', 'm_ambar', 'm_cit'],
    [
      'Nefiri kulağının dibinde üfle',
      ['cezbe', 8],
      { k: 2, h: 1, is: 2, G: 1 },
      'Bir süre herkes yalnız kendi içini duydu. O sırada geçtin.',
      { s: 2, k: 1 },
      'Borudan önce onlar bağırdı.',
    ],
  );
  H(
    'baci',
    ['kadi', 'm_ambar', 'imece', 'kesim'],
    [
      'Köyün kadınlarını çağır',
      ['dil', 8],
      { o: 3, y: 1, G: 1, s: -1 },
      'Kapı doldu, avlu doldu, sokak doldu. Kimse bir şey yapmadı, sadece durdular. Yetti.',
      { s: 1, o: 1 },
      'Üç kişi geldi. Üçü de unutmadı.',
    ],
  );
  H(
    'ayici',
    ['kadi', 'subasi', 'm_cit', 'm_kopru', 'kervan'],
    [
      'Ayını öne al, tasmasız',
      ['cezbe', 7],
      { k: 1, s: -1, h: 1, G: 1 },
      'Ayın esnedi. Yol genişledi.',
      { s: 2, r: -1 },
      'Ayın ilgilenmedi, yere yattı. Tehdit uyuyordu.',
    ],
  );
  H(
    'meczup',
    ['kadi', 'subasi', 'm_cit', 'tefeci'],
    [
      'Onu hiç görmemiş gibi içinden geç',
      ['cezbe', 8],
      { h: 2, k: 2, s: -1 },
      'Omzuna çarptın, “rüzgâr” dedin. Bir an gerçekten orada olup olmadığını düşündü.',
      { s: 2 },
      'Oradaydı.',
    ],
  );
}
// Konakta halkın ağzından
const FISILTI = {
  koy: [
    '“Ambarı güz başında mühürlüyorlar,” diyor bir çocuk, saymayı yeni öğrenmiş.',
    'Bir ihtiyar sana tarlasını gösteriyor. Eskiden onunmuş, hâlâ onunmuş gibi sevmiş.',
    'Kadınlar sana birbirlerinin derdini anlatıyor, kendininkini en son.',
  ],
  pazar: [
    'Pazarcı terazinin hangi kefesinin yalan söylediğini fısıldıyor.',
    'Bir hamal yükünü indirip yanına çöküyor: “Beş dakika insan olayım.”',
    'Çerçi üç köyün haberini bir iğneye değişiyor.',
  ],
  kasaba: [
    'Sur dibinde bir dilenci: “Teftişin yolunu ben yazarım, herkes önümden geçer.”',
    'Çırağın biri usta görmeden sana bir düğüm öğretiyor.',
    'Kapı kapı dolaştın, dördüncü kapı açıldı.',
  ],
  yol: [
    'Yolda kalmış bir adamın tekerini tuttun. Adını sordu, söylemedin, sevindi.',
    'İki yolcu nereye gittiğini tartışıyor, ikisi de seni haklı buluyor.',
    'Han duvarındaki yazıları okudun. Biri senden söz ediyor olabilir.',
  ],
  dag: [
    'Oba beyi yok, herkes konuşuyor, en son çocuk karar veriyor.',
    'Bir çoban yıldızların adını kendi koymuş, tek tek tanıttı.',
    'Yaylada ses uzağa gider: karşı sırttan biri selam verdi.',
  ],
  su: [
    'Çamaşırcı kadınlar ırmağın dedikodusunu yapıyor.',
    'Çocuklar sana taş sektirmeyi öğretti, en iyisi üç sekti.',
    'Balıkçı bugünün suyunu dünküyle karşılaştırıyor, dünkü kazanıyor.',
  ],
  ziyaret: [
    'Bir kadın dileğini sana da söyledi, “iki kapıya vurayım” diye.',
    'Türbenin gölgesinde üç mezhep yan yana uyumuş.',
    'Süpürgeyi elinden aldın, süpürdün. Konuşma kendiliğinden geldi.',
  ],
};
// YAPILAR: bedel, kurulunca, her uğrayışta
const YAPI = {
  asevi: {
    en: 2,
    ad: 'Aşevi',
    bedel: { A: 3, K: 4 },
    kur: { o: 1, G: 1 },
    ugra: { r: 2 },
    ne: 'Her uğradığında Rızık +2',
    t: 'Kazan ilk gece taştı. Kimse silmedi, uğurdur dediler.',
  },
  cesme: {
    en: 2,
    ad: 'Çeşme',
    bedel: { T: 4, D: 2 },
    kur: { t: 1, G: 1 },
    ugra: { s: -1 },
    ne: 'Her uğradığında Şüphe −1',
    t: 'Su önce öksürdü, sonra konuştu. Üstüne ad yazmadınız.',
  },
  zaviye: {
    en: 1,
    ad: 'Zaviye',
    bedel: { A: 3, K: 5, T: 4 },
    kur: { t: 3, G: 1 },
    ugra: { h: 1 },
    ne: 'Tekke yolu +3, her uğradığında Hâl +1',
    t: 'Kapısı içeri değil dışarı açılıyor. Çıkana kolay olsun diye.',
  },
  ocak: {
    en: 1,
    ad: 'Demirci ocağı',
    bedel: { D: 4, T: 3 },
    kur: { g: 2, G: 1 },
    ugra: { is: 1, D: 1 },
    ne: 'Kılıç yolu +2, her uğradığında Demir +1, İsyan +1',
    t: 'İlk dövülen şey bir saban demiri oldu. İkincisi değildi.',
  },
  sakli: {
    en: 1,
    ad: 'Saklı ev',
    bedel: { A: 2, K: 4, D: 3 },
    kur: { y: 1, G: 1 },
    ugra: { tf: -2, y: 1 },
    ne: 'Her uğradığında Teftiş −2, Yoldaş +1',
    t: 'Dışarıdan ahır, içeriden sığınak. Kapıyı bilen üç kere vuruyor.',
  },
};
const TOPLA = {
  koy: ['Halkın nezrini al', { A: 1, G: 0 }],
  pazar: ['Dökülenleri topla', { K: 1, D: 1 }],
  kasaba: ['Hurda demir topla', { D: 1 }],
  yol: ['Kırık nal topla', { D: 1 }],
  dag: ['Odun ve taş topla', { K: 1, T: 1 }],
  su: ['Taş topla', { T: 2 }],
  ziyaret: ['Adakları al', { A: 2 }],
};
const TOPLA_YER = {
  5: ['Ormandan kereste al', { K: 3 }],
  3: ['Harabeden taş al', { T: 3 }],
  16: ['Kaya diplerinden taş al', { T: 2, D: 1 }],
  20: ['Dağdan taş indir', { T: 2, K: 1 }],
  17: ['Mağaradan hurda al', { D: 2 }],
  7: ['Gürgen kes', { K: 2, T: 1 }],
};
const MAL = {
  A: ['Adak', '<path d="M4 9h16l-2 11H6z"/><path d="M12 9q-7-1-5-5 4-1 5 5 1-6 5-5 2 4-5 5z"/>', '#f0bd3a'],
  K: ['Kereste', '<path d="M2 8h17v4H2zM5 14h17v4H5z"/><circle cx="20" cy="10" r="2.500"/>', '#c98a5e'],
  T: ['Taş', '<path d="M3 19l3-9 7-5 7 6 1 8z"/>', '#c9c2cf'],
  D: ['Demir', '<path d="M4 16h16l-3-5h2V7H6q0 4 4 4z"/>', '#9fb3c0'],
  C: ['Cür’a', '<path d="M9 3h6v4l4 8q0 6-7 6t-7-6l4-8z"/>', '#8fce9a'],
};

// BÜYÜK SOFRA: bir diyarda satılacak toprak kalmayınca
OZEL.sofra = {
  id: 'sofra',
  b: 'Boydan boya sofra',
  x: 'Son toprak da ortak oldu. Akşam bir köy ocağını yaktı, karşı tepe gördü, o da yaktı. Gece yarısı ateşler birbirine değdi. Sofra ilk evin eşiğinden başlayıp son evin eşiğinde bitti, arada kimin tarlası var, soran olmadı. Kâhya bir kenarda duruyor, elinde kaşığı. “Ben nereye oturacağım?” diyor.',
  n: 'Sahne kurmacadır. Ama fikir eskidir: Bizanslı tarihçi Dukas, 1416’da Börklüce Mustafa’nın köylülere yiyeceği, giyeceği, hayvanı, toprağı ortak saymayı öğrettiğini yazar.',
  c: [
    [
      '“Yanıma. Kaşığın var ya”',
      { y: 1 },
      'Oturdu. Tasını uzatırken eli titriyordu. Üçüncü lokmada ağladı, soğandan dedi.',
    ],
    [
      'Sofranın bir ucundan öbür ucuna su taşı',
      { h: 2 },
      'Sabaha kadar yürüdün. Öbür uca vardığında baştakiler yeniden acıkmıştı.',
    ],
    [
      'Ortasına çık, boruyu üfle',
      { k: 1, h: 1, n: 1 },
      'Ses sofranın iki ucuna aynı anda vardı. Komşu diyarda bir bey yatağından doğruldu.',
    ],
  ],
};

// 3.0.0 — EK MODÜL 1: 1519 Anadolu’sunun 5 çok katmanlı olay kartı + bağı 4+ olan yoldaşların 4. seçenekleri
{
  const ekleKart = (tur, k) => {
    if (typeof KARTLAR !== 'undefined' && KARTLAR[tur] && !KARTLAR[tur].some(x => x.id === k.id)) KARTLAR[tur].push(k);
  };
  ekleKart('pazar', {
    id: 'kirpik_akce',
    b: 'Kırpık akçe',
    x: 'Sarrafın tezgâhında iki kâse akçe: biri parlak, biri kenarı makasla kırpılmış, yarısı yok. Fırıncı köylünün kırpık akçesini geri itiyor: “Eski sultanın akçesi geçmez.” Köylünün kucağında uyuyan çocuk, arkasında sarrafın gümüş terazisi. Sarraf gülümsüyor: “Üç kırpığa bir yeni veririm.”',
    n: 'Osmanlı’da padişah değişince eski akçeler toplanıp yenilenir (tecdîd-i sikke), bu sırada ayarı düşük ya da kenarı kırpılmış züyûf akçeler çarşıda büyük darlık yaratırdı. Sarraf ve fırıncı kurmacadır.',
    kd: 'bezirgan,koylu',
    c: [
      [
        'Kırpık akçeyi sarrafın terazisine koy: “Kenarını kim yedi, tartalım”',
        ['dil', 8],
        { o: 2, k: 1, G: 1, s: 1 },
        'Terazi eğildi, sarrafın çekmecesinden bir avuç gümüş kırpığı döküldü. Fırıncı ekmeği akçesiz verdi, sarraf tezgâhı erken topladı.',
        { s: 2, k: 1 },
        '“Kalpazan yardakçısı!” diye bağırdı sarraf. Kırpık akçe elinde kaldı, köylü arkandan bakamadı.',
      ],
      [
        'Heybendeki adağı ver, çocuğun ekmeğini al, kırpığı keşkülüne at',
        { A: -1, r: -1, h: 2, G: 2, t: 1 },
        'Kırpık akçe keşkülün dibinde çınladı. Fırıncı utanıp iki ekmek verdi; birini yolda başka bir aç buldu.',
      ],
      [
        'Pazarın ortasına otur, akçesiz ekmek değişimi başlat',
        ['cezbe', 8],
        { o: 3, is: 1, h: 1 },
        'Bir kadın üç yumurta koydu, fırıncı bir somun verdi, nalbant bir mıh. Bir ikindi boyunca pazarda gümüşün adı geçmedi.',
        { k: 2, r: -1 },
        'Kimse ilk yumurtayı koymadı. Keşkülündeki son cevizi koydun, bir karga kapıp götürdü.',
      ],
    ],
  });
  ekleKart('yol', {
    id: 'yasak_ipek',
    b: 'Yasak ipek, iki mühür',
    x: 'Kervansarayın avlusu dar. Bir köşede Acem malı ham ipeği saman çuvallarına gizlemiş bir tüccar; yanındaki keçeli adam Erdebil’den gelme bir halife, koynunda köylerin nezir kesesi. Kapıda Osmanlı çavuşu atından iniyor: “İran malı yasaktır, samanları şişleyin!” Üçü de sana bakıyor; senin heyben boş.',
    n: 'Yavuz Sultan Selim, 1514 Çaldıran Savaşı sonrası İran ipeğinin Osmanlı ülkesine girişini yasaklamış, yasağı delen tüccarların mallarına el koydurmuştur. Aynı yıllarda Safevî halifeleri Anadolu’ya gizlice gelip bağlılarından nezir toplardı. Kervansaray sahnesi kurmacadır.',
    kd: 'tuccar,sipahi',
    c: [
      [
        'Halifenin kesesini keşkülündeki kuru ekmeğin altına sakla',
        ['cezbe', 9],
        { h: 2, y: 1, s: 1, A: 2 },
        'Çavuş keşkülüne baktı, küflü ekmeği görünce yüzünü buruşturdu. Gece halife keseden bir avuç bıraktı: “Bu Şah’ın değil, yolun payı.”',
        { s: 3, tf: 2 },
        'Kuru ekmeğin altından gümüş şıngırdadı. Çavuş “dervişin ekmeği de ses çıkarırmış” diye güldü, adını iki kere yazdı.',
      ],
      [
        '“İpek de vergi de iki tahtın kavgası,” de; samanları hayvanlara dağıt',
        ['cesaret', 8],
        { o: 2, g: 1, k: 2, s: -1 },
        'Develer samanı yedi, ipek çuvalları boş kaldı. Ne çavuş mal buldu ne halife adam buldu. Han ilk defa sessiz uyudu.',
        { k: 2, r: -1, s: 1 },
        'Tüccar da kızdı, çavuş da. İki düşman ilk defa seni dışarı atmakta anlaştı.',
      ],
      [
        'Çavuşu kapıda lafa tut, tüccarla halife ahırdan çıksın',
        ['dil', 8],
        { s: -2, h: 1, t: 1 },
        'Çaldıran’dan, kervan yolundan, kırık nallardan konuştun. Çavuş avluya döndüğünde yalnız saman tozu kalmıştı.',
        { s: 2, tf: 1 },
        'Çavuş lafın ortasında ahır kapısının gıcırtısını duydu. Senin yüzünü iyice belledi.',
      ],
    ],
  });
  ekleKart('kasaba', {
    id: 'taun_kapisi',
    b: 'Tâûn kapısı ve aktarın tiryakı',
    x: 'Kasabanın bir mahallesinde kapılara kara bez asılmış: tâûn. Eşraf bağ evlerine çekilmiş. Meydanda ipek kuşaklı bir aktar küçük şişeler satıyor: “Venedik tiryakı! İçene ölüm uğramaz.” Fiyatı bir öküz parası. Kara bezli evlerin birinden çocuk öksürüğü geliyor; kapıda su bırakan yok.',
    n: '16. yüzyıl başlarında Anadolu ve Rumeli’de veba (tâûn) salgınları sık görülürdü. Salgından kaçmanın caiz olup olmadığı ulema arasında tartışılır, varlıklılar bağ ve yaylalara çekilirdi. Aktar ve mahalle kurmacadır.',
    kd: 'bezirgan,koylu',
    c: [
      [
        'Kara bezli sokağa gir, su taşı, hastaların alnını sirkeyle sil',
        { r: -2, s: -1, da: -2, h: 3, G: 3, t: 2 },
        'Üç gün sokaktan çıkmadın. İki kişi iyileşti, bir ihtiyar elinde can verdi. Çıktığında mahalle seni selamlamadı, yalnız eşiklere sıcak ekmek bıraktı.',
      ],
      [
        'Aktarın şişesini açıp kokla: “İçinde pekmezle sarımsak var!”',
        ['dil', 8],
        { o: 2, k: 1, G: 2, A: 1 },
        'Aktar “sırrımı bozdun” diye kaçtı. Tezgâhtaki sirke ve otları kadınlar bölüştü; ücretsiz ilaç ilk defa işe yaradı.',
        { k: 2, s: 1 },
        'Korku akıldan hızlıdır; kalabalık “derviş bizi ilaçtan edecek” diye seni meydandan kovdu.',
      ],
      [
        '“Giren çıkmasın, dışarıdaki girmesin; önce zenginlerin bağı açılsın”',
        ['cesaret', 9],
        { o: 3, g: 1, is: 1, s: 2 },
        'Sağlam yoksullar şehrin dışında çadır kurdu, bağların kuyusundan su çekti. Salgın kırıldığında kasabanın yarısı o bağların yolunu unutmadı.',
        { s: 3, da: 1 },
        'Subaşının adamları bağ yolunu tutmuştu. Sözün taş duvara çarptı.',
      ],
    ],
  });
  ekleKart('koy', {
    id: 'ciftbozan_suhte',
    b: 'Çiftbozanın oğlu, aç suhte',
    x: 'Yol kıyısında iki genç aynı çalı dibinde ateş yakmış. Biri köylü, belinde kırık orak: “Tarlamız üç yıl ekilmedi, sipahi çiftbozan akçesi istiyor.” Öbürü yırtık cübbeli bir medrese talebesi, yani suhte: “İmaretten çorba kesildi, hoca köylere cerre çık dedi. İkimiz de Celâl’in izini arıyoruz.”',
    n: 'Osmanlı kanunnamelerinde toprağını terk eden köylüden çiftbozan resmi alınırdı. Geçim darlığı çeken medrese öğrencileri (suhte) cer adıyla köyleri dolaşıp erzak toplar, 16. yüzyılda sık sık ayaklanmalara karışırdı. İki genç kurmacadır.',
    kd: 'koylu,molla',
    c: [
      [
        '“Kılıç arıyorsanız dağa çıkın; ama önce kime vuracağınızı bilin”',
        ['cesaret', 8],
        { g: 2, y: 2, is: 2, s: 1 },
        'Suhte kitabını, köylü kırık orağını sardı. “Sen yürü, biz izinden geliriz” dediler. O akşam iki kişi eksildi defterden.',
        { s: 2, g: 1 },
        'Sözün ikisini de ateşledi; daha gece olmadan bir vergi ambarına dalıp yakalandılar. Adın sorguda geçti.',
      ],
      [
        'Suhteye köylünün harf bilmeyen elini, köylüye suhtenin iş bilmeyen elini göster',
        ['dil', 8],
        { o: 3, h: 2, G: 1 },
        'Suhte köylünün tarla kaydındaki hileyi okudu, köylü suhteye kerpiç kesmeyi gösterdi. Dağa çıkmadılar, köye döndüler.',
        { h: 1, r: -1 },
        'İkisi de başını salladı, ekmeğini yedi, sabah yine kendi bildikleri yola gitti.',
      ],
      [
        'İkisinin de saçını kaşını al, bölüğüne kat',
        { r: -2, s: 1, y: 2, h: 1, k: 1 },
        'Suhtenin cübbesi post oldu, köylünün orağı asa. “Artık ne çiftbozansınız ne suhte,” dedin. “İkiniz de ışıksınız.”',
      ],
    ],
  });
  ekleKart('ziyaret', {
    id: 'vakfiye_muhru',
    b: 'Vakfiye mührü',
    x: 'Eski bir abdal zaviyesinin eşiğinde yeni bir mütevelli ve iki medrese hocası. Ellerinde taze tuğralı vakfiye: “Burası bundan böyle medrese vakfıdır. Çomak, nefir, semah yasaktır; misafir üç günden fazla kalmayacak.” Zaviyenin ihtiyar dedesi kazanı sırtlamış çıkmak üzere. Köylüler avluda suskun.',
    n: '16. yüzyılda Osmanlı yönetimi heterodoks bulduğu birçok Kalenderî ve Abdal zaviyesini denetim altına almış, vakıflarını medreselere veya resmî tarikatlara devretmiştir (Ahmet Yaşar Ocak; Ömer Lütfi Barkan). Karşılaşma kurmacadır.',
    kd: 'molla,seyh',
    c: [
      [
        'Eski vakfiyenin şartını yüksek sesle oku: “Âyende ve revendeye yemek verile”',
        ['dil', 9],
        { t: 2, o: 2, G: 2, s: -1 },
        'Eski vakfiyede “gelenin mezhebi sorulmaya” yazıyordu. Müderris kendi okuduğu kâğıda yenildi; kazan eşikten geri döndü.',
        { s: 2, t: -1 },
        '“Eski vakfiye nesholundu” dedi mütevelli. Kapı ihtiyar dedenin ardından ağır ağır kapandı.',
      ],
      [
        'Mütevelliye kazanı göster: “Kitap karnı doyurursa ben de taleben olurum”',
        ['cezbe', 8],
        { h: 3, k: 2, t: 1 },
        'Genç müderrislerden biri cübbesinin kolunu sıvayıp kepçeyi tuttu. O akşam hem ders okundu hem çorba kaynadı.',
        { k: 2, da: 1 },
        '“Burası aşevi değil, ilim kapısıdır” dediler. Sen dışarıda kuru ekmek çiğnerken içeriden kalın sesler yükseldi.',
      ],
      [
        'İhtiyar dedenin kazanını sırtla, taşlığa yeni ocak kur',
        { r: -1, K: 1, h: 2, o: 2, y: 1, s: -1 },
        'Mütevelliye duvarlar kaldı, size ateş. Akşam köylüler taşlığa odun getirdi; yeni ocağın kapısı yoktu, kilidi de.',
      ],
    ],
  });

  // Bağı 4+ olan yoldaşların kritik kartlarda açtığı 4. seçenekler
  const dostSec = (id, dost, c) => {
    const k = Object.values(KARTLAR)
      .flat()
      .concat(Object.values(OZEL))
      .find(x => x && x.id === id);
    if (k && k.c && !k.c.some(q => q.dost === dost)) k.c.push(Object.assign(c, { dost }));
  };
  dostSec('m_ambar', 'durmus', [
    'Durmuş’a işaret et: “Arka kilidi göster”',
    { o: 2, r: 2, g: 1, s: 1 },
    'Durmuş tek omuzda paslı sürgüyü kırdı. “Eski sipahinin ambarı da böyleydi,” dedi, iki çuvalı köylünün eline verdi.',
  ]);
  dostSec('imece', 'gulbahar', [
    'Gülbahar’la kazanı ortaya kur: “Önce yiyelim, sonra kazalım”',
    { o: 3, r: 1, G: 2, h: 1 },
    'Gülbahar’ın kepçesi dönünce yandaki iki köyün kadını da geldi. Akşam olmadan kanal bitti.',
  ]);
  dostSec('munazara', 'mirza', [
    'Mirza’ya dön: “Hocanın şerhini kendi kitabından oku”',
    { t: 2, h: 2, s: -1, fz: 3 },
    'Mirza gözünü kapayıp üç sayfa ezberden okudu; son satırda hocanın unuttuğu dipnot çıktı. Meclis sustu.',
  ]);
  dostSec('tefeci', 'saban', [
    'Şaban’ı öne sal: “Hesabın aslını o bilir”',
    { o: 2, A: 2, s: -1 },
    'Şaban tefecinin defterindeki çift yazılı faizi tek parmakta gösterdi. Tefeci kızardı, senet yarıya indi.',
  ]);
  dostSec('ayi', 'ayici', [
    'Ayıcı’ya dön: “Zincirin dilini o bilir”',
    { h: 2, y: 1, G: 2, s: -1 },
    'Ayıcı ıslık çalıp diz çöktü; zincirdeki ayı başını onun omzuna koydu. Halk halkayı açtı, kelepçe çözüldü.',
  ]);
}
