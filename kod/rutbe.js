// YOL RÜTBELERİ: her yolun dört basamağı, her basamağın bir gücü ve bir yükü
// Kart alanları: esik [yol, basamak], yol [yol, en az basamak]. Etkiler: rut (basamağı alır), ret (geri çevirir), bos (bey yeri boşalır), ort (ortak yer kazanılır)
const RUTBE = {
  g: {
    ad: 'Kılıç',
    esik: [5, 14, 28, 46],
    kapi: 'Dağa çıkmak',
    b: [
      ['Başı dik', 'Cesaret +1', 'Halk senden biraz çekinir, dilenince en çok 1 Rızık çıkar'],
      ['Dağın adı', 'Bey yerinde kimse senden bac isteyemez', 'Teftiş 12 yerine 10’da dolar'],
      [
        'Serdar',
        'Bey yerinde baskın yapabilirsin. Yakalanırsan bölüğün seni bir kez kaçırır',
        'Şüphen 2’nin altına inmez',
      ],
      ['Huruç', 'Cesaret bir daha +1, İsyan 6’da dolar, büyük son açılır', 'Her devirde Şüphe +1'],
    ],
  },
  t: {
    ad: 'Tekke',
    esik: [5, 14, 28, 44],
    kapi: 'Zaviye açmak',
    b: [
      ['Eşik bekçisi', 'Her devirde 2 Adak gelir', 'İtibar kazanırsın: her devirde Kınanma −2'],
      [
        'Post sahibi',
        'Kurduğun her yapı uğrayınca ayrıca 1 Rızık verir',
        'Yerleşen ağırlaşır, en çok 2 Nefes taşırsın',
      ],
      [
        'Şeyh',
        'Devlet sana ilişmeye çekinir, birden büyük Şüphe artışları 1 azalır',
        'Post ağırdır, huyuna ters işler Kabz’ı 3 doldurur',
      ],
      ['Âsitane', 'Teftiş artık ortak yerlere dokunamaz, büyük son açılır', 'Kılıç yolun kapanır, artık ilerlemez'],
    ],
  },
  o: {
    ad: 'Ortaklık',
    esik: [10, 26, 58, 100],
    kapi: 'Rıza Şehri’ni kurmak',
    b: [
      ['Lokma ortağı', 'Ortaklaştırmak 1 Rızık ucuzlar', 'Biriktiremezsin, heybende her malzemeden en çok 6 durur'],
      [
        'Kazan başı',
        'Ortak yerler her devirde değil, her uğrayışta doyurur',
        'Bezirgân, kâhya ve bekçi sana diş biler, onlara karşı zarın 1 zorlaşır',
      ],
      [
        'Köyler birliği',
        'Her devirde bir bey yeri kendiliğinden ortak olur',
        'Teftiş dolunca bir değil iki ortak yer götürür',
      ],
      [
        'Rıza ehli',
        '3 ortak yerin varken açlıktan ölmezsin, büyük son açılır',
        'Her devirde 5’ten fazla Rızkın sofraya gider, yerine 1 Yoldaş gelir',
      ],
    ],
  },
};
const MADEN = ['#a9b3ba', '#d98a4a', '#e4ebef', '#ffcf3f', '#ff6a4d'],
  ROMA = ['', 'I', 'II', 'III', 'IV'];
{
  const N = 'Rütbeler ve bu sahneler oyunun kurgusudur.';
  const E = (y, b, ad, x, c, n = N) => ({
    id: `esik_${y}${b}`,
    esik: [y, b],
    b: ad,
    x,
    n,
    c: [
      ...c.map(q => {
        q = [...q];
        q[1] = { rut: y, ...q[1] };
        return q;
      }),
      c.ret,
    ],
  });
  const sec = (ret, ...c) => Object.assign(c, { ret });
  KARTLAR.esik = [
    E(
      'g',
      1,
      'Adın duyuldu',
      'Handa biri bir hikâye anlatıyor: bir derviş, bir bey, bir de devrilen masa. Masa sendin sanki, ya da sen devirmiştin. Anlatan seni tanımıyor. Kapıdaki iki genç tanıyor.',
      sec(
        ['Güzel hikâyeymiş de, çık', { h: 2, ret: 'g' }, 'Hikâyeyi orada bıraktın. O sensiz de yürüyecek.'],
        [
          'Hikâyeyi düzelt: “Masa değil, kapıydı”',
          { k: 1, G: 1 },
          'Han güldü, gençler gülmedi. Sabah ikisi de yolun başındaydı.',
        ],
        [
          'Gençlere bir işaret ver, dışarı çık',
          { y: 1, s: 1 },
          'Üç adım arkandan geldiler. Sırtın ilk defa boş değil.',
        ],
      ),
    ),
    E(
      'g',
      2,
      'Dağdan gelen selam',
      'Üç dağdan üç ayrı duman yükseliyor, üçü de aynı anda. Bir çoban soluk soluğa geliyor: “Seni soruyorlar. Adını dağa vermişler, dönemeç gibi, pınar gibi.”',
      sec(
        [
          '“Dağın adı zaten vardı” de, geri çevir',
          { h: 2, s: -1, ret: 'g' },
          'Çoban haberi götürdü. Dumanlar teker teker söndü, kimse kızmadı.',
        ],
        ['Dumana dumanla cevap ver', { is: 2, y: 1 }, 'Dördüncü duman senindi. Ovada kapılar iki kere kilitlendi.'],
        [
          'Dağa çık, bir gece ateşlerinde otur',
          { h: 1, D: 2 },
          'Kimin reis olduğunu soran olmadı. Sabah kalkınca herkes sana baktı, cevap buymuş.',
        ],
      ),
    ),
    E(
      'g',
      3,
      'Serdar mısın?',
      'Yüz kişi, iki yüz, saymayı bıraktın. Birisi önüne bir kılıç koyuyor: Çaldıran’dan kalma, kimin olduğu belli değil. “Birinin tutması lazım,” diyor. “Tutan olmazsa herkes tutar.”',
      sec(
        [
          'Kılıcı yere sapla: “Herkes tutsun”',
          { h: 3, o: 1, ret: 'g' },
          'Kılıç orada paslandı. Yanından her geçen bir kere dokundu.',
        ],
        [
          'Kılıcı al',
          { e: 'Kırık kılıç', s: 2 },
          'Ağırdı. Kalabalık bir an nefesini tuttu, sonra senin nefesinle verdi.',
        ],
        [
          'Kılıcı ortadan kır, yarısını ver',
          { e: 'Kırık kılıç', y: 2 },
          'Yarısı sende, yarısı yüz elde. İkisi de kesiyordu.',
        ],
      ),
    ),
    E(
      'g',
      4,
      'Huruç',
      'Kazova’ya bakan sırtta duruyorsun. Aşağıda bir ordu yok, bir nehir var, insandan. Borucular sana bakıyor. Bir kere üflersen bu bir daha söz olmaz, tarih olur.',
      sec(
        [
          'Boruyu indir, dağılın de',
          { h: 4, s: -3, ret: 'g' },
          'Nehir yataklarına döndü. Kimisi ağladı, kimisi derin bir nefes aldı. Ekin ekildi o yıl.',
        ],
        ['Üfle', { is: 4, k: 2, s: 1 }, 'Ses önce Tokat kalesine, sonra deftere, sonra bugüne ulaştı.'],
        [
          'Önce kadınları ve çocukları dağa çıkar, sonra üfle',
          { y: 2, r: -2, h: 2 },
          'Bir gün geç üfledin. O bir gün yüzünden kaç kişi yaşadı, kimse saymadı, sayılmaz.',
        ],
      ),
    ),
    E(
      't',
      1,
      'Kapıda bekleyen',
      'Sabah uyandığında ayakucunda bir adam oturuyor. “Bir şey istemem,” diyor. “Siz uyurken beklemek istedim.” Yanına bir çanak yoğurt koymuş.',
      sec(
        [
          'Yoğurdu beraber ye, yoluna gönder',
          { h: 2, r: 1, ret: 't' },
          'Giderken üç kere arkasına baktı. Sen de bir kere baktın.',
        ],
        [
          'Bir gece de sen onun başında bekle',
          { h: 1, y: 1 },
          'Kimin mürit, kimin mürşit olduğu sabaha kadar karıştı, öyle de kaldı.',
        ],
        ['Eline bir süpürge ver', { T: 2, K: 1 }, 'İkinci gün taş dizdi, üçüncü gün çardak çattı. Eşik böyle kurulur.'],
      ),
    ),
    E(
      't',
      2,
      'Boş post',
      'Geniş bir ak post seriyorlar ortaya, kimse oturmuyor. Herkes sana bakıyor. Hepsinin gözünde aynı soru var, senin gözünde başka bir soru.',
      sec(
        [
          'Posta köpeği oturt',
          { h: 2, k: 2, ret: 't' },
          'Köpek üç kere döndü, yattı. Bölük bir an sustu, sonra eğilip selam verdi. Ders tamamdı.',
        ],
        ['Otur', { A: 2, G: 1 }, 'Yumuşaktı, tehlikesi de oradaydı.'],
        [
          'Postun kenarına otur, ortası boş kalsın',
          { h: 2, o: 1 },
          '“Orası kimin?” dediler. “Gelecek olanın,” dedin. Hâlâ bekleniyor.',
        ],
      ),
    ),
    E(
      't',
      3,
      'Şeyh efendi',
      'Vakıf kâtibi gelmiş, elinde süslü bir berat: “Şeyh” yazıyor, adının önünde. Vergiden muafsın, duadan sorumlusun. Kâtip eğiliyor. Sana ilk defa eğilen bir kâtip.',
      sec(
        [
          'Beratı çocuklara ver, uçurtma yapsınlar',
          { h: 3, k: 2, s: 1, ret: 't' },
          'Padişahın tuğrası Tokat’ın üstünde bir ikindi boyunca uçtu. En iyi hizmeti buydu.',
        ],
        [
          'Al, öp, başına koy, sandığa kilitle',
          { s: -3, A: 2 },
          'Sandık ağırlaştı. Anahtarı kime vereceğini uzun düşündün.',
        ],
        [
          'Adının önünden “şeyh”i sil, “köylüler” yaz, al',
          { s: -1, o: 2 },
          'Kâtip okudu, anlamadı, mühürledi. Devletin en güzel hatası.',
        ],
      ),
    ),
    E(
      't',
      4,
      'Âsitane',
      'Kırk kapı, bir kazan, üç yüz kandil. Yola çıktığın ıssız taşlık burası. Artık yolcular uzaktan görüyor. İçerde bir sessizlik var, senin adını taşıyor.',
      sec(
        [
          'Anahtarları dağıt, gece çık git',
          { h: 4, n: 1, ret: 't' },
          'Sabah aradılar. Kırk kapının kırkı da açıktı. Yaptığın en iyi iş buydu belki.',
        ],
        [
          'Kal, kapıları sök',
          { G: 2, o: 1, A: 3 },
          'Kapısız bir dergâh. Rüzgâr da girdi, hırsız da, padişahın adamı da. Hepsine çorba verildi.',
        ],
        ['Kal, içeride bir oda hiç açılmasın', { h: 3, s: -2 }, 'O odada ne olduğunu soranlara “hiç” dedin. Doğruydu.'],
      ),
    ),
    E(
      'o',
      1,
      'Lokmanın payı',
      'Bir çocuk ekmeğini bölüyor, yarısını sana, yarısını yanındakine veriyor, kendine bakıyor: boş. Hiç şaşırmıyor. “Şimdi siz bölün,” diyor.',
      sec(
        ['Kendi yarını geri ver', { h: 2, G: 1, ret: 'o' }, 'Çocuk aldı, yine böldü. Bu iş böyle bitmez.'],
        ['Böl', { h: 1, y: 1 }, 'Üç kere bölündü, üçüncüde kimse açlığını bulamadı.'],
        ['Kuralı herkese anlat', { o: 1, k: 1 }, '“Bölen en son bakar.” Üç köyde bunu kanun sandılar, haklıydılar.'],
      ),
    ),
    E(
      'o',
      2,
      'Kepçe sende',
      'Kocakarı kepçeyi uzatıyor. “Kolum yoruldu,” diyor. Yorulmamış. Kazan yüz kişilik, kaynıyor. Yüz kişi senin eline bakıyor, bu bakış kılıçtan ağır.',
      sec(
        [
          '“Kepçe dönsün, her gün bir başkası”',
          { h: 2, o: 1, ret: 'o' },
          'Yüz günlük bir sıra yapıldı. En iyi çorbayı on altıncı gün bir sağır pişirdi.',
        ],
        ['Al, önce çocuklara', { G: 2, y: 1 }, 'Sıranın sonunda sana kalmadı. Kocakarı gülümsedi: “Tamam, bu olur.”'],
        ['Al, sapına bir çentik at: “ortak”', { o: 1, h: 1, s: 1 }, 'O çentik bezirgânın kulağına kadar gitti.'],
      ),
    ),
    E(
      'o',
      3,
      'Yedi köyün sözü',
      'Yedi köyden yedi kişi, bir çınarın altında. Toprak ortak, su ortak, gece bekçisi ortak. Söz verilecek, ama kâğıt yok, mühür yok. “Senin elini koyalım ortaya,” diyorlar.',
      sec(
        [
          '“Benim elim yok, sizinkiler var”',
          { h: 3, G: 2, ret: 'o' },
          'On dört el üst üste geldi. Seninki gerekmedi, sevindin.',
        ],
        ['Elini koy', { ort: 2, s: 1 }, 'On beş el. Akşama iki tarla çiti kendiliğinden yıkılmıştı.'],
        ['Elini koy, sonra çınara bir bez bağla', { h: 2, A: 2, G: 1 }, 'Şahidi ağaç olan sözü kadı bozamaz.'],
      ),
    ),
    E(
      'o',
      4,
      'Rıza',
      'Sabah kalktın, kimse kimseye bir şey sormadan işine gitti. Kapılar açık. Birinin çocuğu başkasının sofrasında. Tahsildar köyün ortasında duruyor, elinde defter, kime soracağını bilemiyor.',
      sec(
        [
          'Bir köy de sana kalsın, sen yine yola çık',
          { h: 4, n: 1, ret: 'o' },
          '“Dönecek misin?” dediler. “Siz döndükçe,” dedin.',
        ],
        [
          'Tahsildara bir kaşık ver',
          { y: 2, s: -2, h: 1 },
          'Yedi. Defteri dizinde unuttu. Akşam arkasına tohum hesabı yazıldı.',
        ],
        [
          'Köyün adını değiştirin: “Bizim”',
          { ort: 1, o: 2, s: 1 },
          'Haritada yeri var, adı yok. Yolcular “şu taraf” diye gösteriyor.',
        ],
      ),
    ),
  ];
  const Y = (y, b, id, ad, x, c, n = N) => ({ id, yol: [y, b], b: ad, x, n, c });
  KARTLAR.rutbe = [
    Y(
      'g',
      1,
      'rg_cocuk',
      'Tahta kılıçlar',
      'Köy meydanında çocuklar seni oynuyor. Birinin kaşına is sürmüşler, hayır, kaşını silmişler. “Ben derviş olacağım!” diye kavga ediyorlar. Kimse subaşı olmak istemiyor.',
      [
        [
          'Subaşı sen ol, yenil',
          { h: 2, G: 2, k: 1 },
          'On iki çocuk üstüne atladı. Toz içinde kaldın, hiç bu kadar güzel yenilmemiştin.',
        ],
        [
          'Onlara pusu kurmayı öğret',
          { g: 2, is: 1, s: 1 },
          'Akşam tahsildarın atı iki kere çukura düştü. Çocuklar uyuyordu, çok masum uyuyorlardı.',
        ],
        [
          '“Bu oyunun sonu iyi bitmiyor” de',
          ['dil', 8],
          { o: 2, h: 1 },
          'Yeni bir oyun kurdular: herkes subaşının ambarını taşıyordu.',
          { h: 1 },
          '“Ama eğlenceli,” dediler. Diyecek bir şey bulamadın.',
        ],
      ],
    ),
    Y(
      'g',
      1,
      'rg_ana',
      'Askerin anası',
      'Bir kadın kapısını yüzüne kapatıyor. Sonra aralıyor: “Oğlum senin türkünü söyleye söyleye gitti. Dönmedi. Sen neden sağsın?”',
      [
        [
          'Kapının önünde otur',
          { h: 3, g: -1 },
          'İki gün. Üçüncü gün bir tas su verdi. Bir şey affedilmedi, su verildi.',
        ],
        [
          'Oğlunu ara',
          ['cesaret', 9],
          { y: 1, h: 2, G: 2 },
          'Bir hanın ahırında, kolu sarılı. Utandığı için dönememiş. Kadın ikinize de vurdu, sonra sarıldı.',
          { r: -2, h: 1 },
          'Bir gömlek buldun. Götürüp götürmemeyi bütün gece düşündün, götürdün.',
        ],
        ['“Sorunun cevabı yok” de, git', { g: 1, h: -1 }, 'Yürürken türkü ağzına geldi, söylemedin.'],
      ],
    ),
    Y(
      'g',
      2,
      'rg_dilekce',
      'Dağa dilekçe',
      'Köylüler kadıya değil sana dilekçe getirmiş. Yazıyı muhtarın oğlu yazmış: “Yüce dağ makamına.” İçinde bir inek davası var.',
      [
        [
          'Davayı gör: inek süt verene ait',
          { o: 2, G: 1, k: 1 },
          'İki taraf da ineğe baktı. İnek kimsenin değildi, süt herkesindi.',
        ],
        [
          'Zengin olanın öküzünü de kat, bölüştür',
          { g: 1, r: 2, s: 2 },
          'Adalet hızlıydı. Hızı seni de biraz korkuttu.',
        ],
        ['“Dağ makam değildir” de, geri yolla', { h: 3, g: -1 }, 'Dilekçeyi ters çevirip arkasına bir geyik çizdin.'],
      ],
    ),
    Y(
      'g',
      2,
      'rg_basi',
      'Başına ödül',
      'Han duvarında bir kâğıt: senin tarifin, altında iki yüz akçe. Resim kötü, kaşlarını çizmişler. Hancı kâğıda, sana, yine kâğıda bakıyor.',
      [
        [
          'Kâğıdın altına bir sıfır ekle',
          ['dil', 8],
          { k: 2, g: 1, h: 1 },
          'İki bin akçe. Hancı güldü: “Bu kadar eden adamı kimse ihbar etmez, dost olur.”',
          { s: 3 },
          'Hancı okuma biliyormuş, sayı da.',
        ],
        [
          'Kaşlarını sil, daha çok benzesin',
          ['cezbe', 8],
          { h: 2, k: 1, s: -1 },
          'Resim artık herkese benziyordu. O hafta on bir kişi yakalandı, on biri de bırakıldı.',
          { s: 2 },
          'Sildin, tam sen oldun.',
        ],
        [
          'Ödülü sen iste: “Getirdim, işte burada”',
          ['cesaret', 10],
          { A: 4, k: 2, s: -2 },
          'Çavuş şaşkınlıktan yarısını peşin verdi. Kalanını almaya dönmedin.',
          { s: 4 },
          'Çavuş espriyi anladı, gülmedi.',
        ],
      ],
    ),
    Y(
      'g',
      3,
      'rg_hain',
      'Çadırdaki hançer',
      'Gece çadırında biri var. Elinde hançer, eli titriyor. Senin adamlarından. “Köyümü yaktılar,” diyor. “Senin adını verdiler diye. Kimi öldüreceğimi bilemedim.”',
      [
        [
          'Hançeri al, yanına yat, uyu',
          ['cezbe', 9],
          { h: 4, y: 1 },
          'Sabah ikiniz de sağdınız. Hançerle ekmek kesti.',
          { y: -1, h: 2 },
          'Sen uyurken gitti. Hançeri bıraktı, köyünü alıp götürdü.',
        ],
        [
          '“Köyünü beraber kuralım”',
          { K: -2, o: 3, G: 2, y: 1 },
          'Bir hafta kimse kılıç taşımadı. Taşımakta zorlananlar oldu, ellerini nereye koyacaklarını bilemediler.',
        ],
        [
          'Onu gönder, nöbeti artır',
          { g: 2, h: -2, y: -1 },
          'O geceden sonra çadırda hep bir ışık yandı. Uykun hafifledi, adın ağırlaştı.',
        ],
      ],
    ),
    Y(
      't',
      1,
      'rt_kavga',
      'İki süpürge',
      'İki derviş eşiği kimin süpüreceği için kavga ediyor. İkisi de süpürmek istiyor. Eşik üç gündür kirli.',
      [
        ['Süpürgeyi yak', { h: 2, k: 1 }, 'Baktılar, birbirlerine baktılar, elleriyle süpürdüler.'],
        [
          'Birine süpürgeyi, birine tozu ver',
          ['dil', 7],
          { t: 2, h: 1, G: 1 },
          'Toz kimdeyse iş ondaymış. Uzun süre bunu düşündüler, eşik temizlendi.',
          { h: 1 },
          'İkisi de süpürgeyi istedi.',
        ],
        ['Kendin süpür', { t: 2, y: 1 }, 'Utandılar. Utanç iyi bir hizmetkârdır, kısa sürer.'],
      ],
    ),
    Y(
      't',
      1,
      'rt_adakci',
      'Fazla adak',
      'Bir zengin üç koç, iki çuval un getirmiş: “Oğlum olsun.” Yanında dördüncü karısı, yere bakıyor.',
      [
        [
          'Koçları fakire, unu kadına ver',
          { o: 2, G: 2, A: 1 },
          '“Un ne olacak?” dedi adam. “Bir gün lazım olur,” dedin kadına. Kadın anladı.',
        ],
        ['Al, dua et, sorma', { A: 3, t: 1, h: -2 }, 'Koçlar lezzetliydi. Boğazında bir şey kaldı, kemik değildi.'],
        [
          '“Oğlun olmaz, belki sen olursun”',
          ['dil', 9],
          { h: 3, y: 1, k: 1 },
          'Adam kızdı, gitti, bir ay sonra yalnız geldi. Kapıda beklemeyi öğreniyor.',
          { k: 1, s: 1 },
          'Koçları geri aldı. Biri ip koparıp sana döndü.',
        ],
      ],
    ),
    Y(
      't',
      2,
      'rt_kopya',
      'Sahte keramet',
      'Dervişlerin senin adına keramet uyduruyor: suda yürümüşsün, kurdu konuşturmuşsun, aynı anda iki yerdeymişsin. Pazarda satılıyor, tanesi bir akçe.',
      [
        [
          'Pazara git, birini de sen satın al',
          { h: 1, k: 1, A: -1, o: 1 },
          '“Bu olmamış,” dedin satıcıya. “Oldu,” dedi, “dedem gördü.”',
        ],
        [
          'En sıkıcı gerçeği anlat: ayağın kokuyor',
          ['dil', 8],
          { h: 3, k: 2, y: 1 },
          'Kalabalık önce dağıldı, sonra yarısı geri geldi. Onlar kaldı.',
          { k: 1 },
          '“Tevazuya bak!” dediler. Fiyat iki akçe oldu.',
        ],
        [
          'Bırak satılsın, aşevine yarar',
          { A: 3, t: 2, h: -2 },
          'Kazan doldu. İçinde ne kaynadığını en iyi sen biliyorsun.',
        ],
      ],
    ),
    Y(
      't',
      2,
      'rt_vakif',
      'Vakfın toprağı',
      'Bir bey, zaviyene üç köyün gelirini bağışlamak istiyor. Üç köyün haberi yok. “Hayır işi,” diyor. “Vergisini sen toplarsın, duasını bana edersin.”',
      [
        [
          'Kabul et',
          { A: 4, t: 3, o: -3 },
          'Üç köyden üç çuval geldi. Çuvalların ağzını bağlayan düğümü tanıdın: “bırakmaz”.',
        ],
        [
          'Al, köylere geri ver',
          ['dil', 9],
          { o: 3, ort: 1, s: 1 },
          'Kâğıt üstünde senin, toprak üstünde onların. Bey iki yıl sonra fark etti.',
          { s: 2, o: 1 },
          'Bey fark etti. Hayrı geri aldı, hıncı kaldı.',
        ],
        ['“Hayır” de, iki manada da', { h: 2, t: 1 }, 'Bey ikisini de anladı, birini duymazdan geldi.'],
      ],
      'Zaviyelere köy gelirlerinin vakfedilmesi yaygındı; bir derviş için hem muafiyet hem devlete bağlanma demekti. Sahne kurmacadır.',
    ),
    Y(
      't',
      3,
      'rt_ayna',
      'Kendini ziyaret',
      'Kapında uzun bir kuyruk. Sıkıldın, kılık değiştirip sıraya girdin. Önündeki soruyor: “Sen ilk defa mı geliyorsun?” “Evet,” diyorsun. “Beklentini düşük tut,” diyor.',
      [
        [
          'Sıranı bekle, boş postun önünde eğil',
          { h: 4 },
          'Boş posta bir şey söyledin. Post cevap vermedi, doğru şeyh buydu.',
        ],
        [
          'Kuyruğu sofraya çevir',
          { o: 2, r: -1, y: 1, G: 1 },
          'İki sıra halinde oturuldu. Kimse kimin için geldiğini hatırlamadı.',
        ],
        [
          'Öndekine sor: “Neden geliyorsun o zaman?”',
          ['cezbe', 8],
          { h: 2, t: 2 },
          '“Beklerken konuşuyoruz,” dedi. Dergâhın sırrını sana bir yabancı söyledi.',
          { h: 1, k: 1 },
          '“Herkes geliyor,” dedi. En çok bundan korktun.',
        ],
      ],
    ),
    Y(
      'o',
      1,
      'ro_kasik',
      'Kayıp kaşık',
      'Ortak sofrada bir kaşık eksik. Kırk kişi, otuz dokuz kaşık. Herkes birbirine bakıyor. Bu bakış, kaşıktan daha büyük bir şeyi götürebilir.',
      [
        [
          'Kaşıkları ortaya topla, elle yiyelim',
          { o: 2, h: 1 },
          'Kırk el, bir kazan. Kaşık üç gün sonra kazanın dibinden çıktı.',
        ],
        ['Bir kaşık daha yont', { K: -1, o: 1, G: 2 }, 'Yonttuğun biraz eğriydi. Herkes onunla yemek istedi.'],
        [
          'Alanı bul',
          ['dil', 8],
          { y: 1, o: 1, h: 1 },
          'Bir çocuktu, kaşığı anasına götürmüş. Akşam anası da sofradaydı.',
          { y: -1, G: -1 },
          'Yanlış kişiye baktın. Kaşık bulunmadı, o kişi de.',
        ],
      ],
    ),
    Y(
      'o',
      1,
      'ro_tembel',
      'Çalışmayan',
      'Ortak tarlada herkes çapada, biri ağacın altında yatıyor. Üçüncü gün. “Ortaksa benim de hakkım,” diyor. Sıcak, çapalar ağır, gözler sende.',
      [
        [
          'Yanına yat',
          ['cezbe', 7],
          { h: 2, o: 1, k: 1 },
          'Bir saat gökyüzüne baktınız. “Kolum sakat,” dedi sonunda. “Söylemeye utandım.”',
          { k: 2, o: -1 },
          'İki kişi yattınız. Akşama beş oldunuz.',
        ],
        ['Ona su taşımayı ver', { o: 2, G: 1, y: 1 }, 'Herkesin işi vardı, onunki en çok bekleneniydi.'],
        [
          'Herkes kadar yesin, konu kapansın',
          { o: 1, h: 2, r: -1 },
          'Homurdandılar. Dördüncü gün kendisi kalktı, kimse alkışlamadı, iyi ki.',
        ],
      ],
    ),
    Y(
      'o',
      2,
      'ro_teklif',
      'Bezirgânın ortaklığı',
      'Bezirgân bu kez gülümsemiyor, ciddi: “Ben de ortak olayım. Tohum benden, ambar benden. Kâr yarı yarıya.” Kelimeyi senden öğrenmiş.',
      [
        [
          '“Kâr ne demek?” diye sor, uzun uzun',
          ['dil', 9],
          { o: 4, h: 1, k: 1 },
          'Üç saat anlattı. Anlattıkça kendi de inanmadı. Tohumu bırakıp gitti.',
          { o: -2, r: 2 },
          'Anladın sandın, imza attın. Ertesi sene anladın.',
        ],
        [
          'Tohumu al, onu da çapaya koy',
          { r: 2, o: 2, s: 1 },
          'İlk gün elleri su topladı. İkinci gün gelmedi, tohum kaldı.',
        ],
        ['Ambarı ortaklaştır, onu ortaklaştırma', { ort: 1, g: 1, s: 2 }, '“Bu hırsızlık,” dedi. “Hangisi?” dediler.'],
      ],
    ),
    Y(
      'o',
      2,
      'ro_kacak',
      'Kapıdaki ağa',
      'Bir gece kapı çalınıyor. Komşu köyün ağası, çıplak ayak, elinde çocuğu. Kendi beyi daha büyük bir beye satılmış, konağından atılmış. “Beni alır mısınız?”',
      [
        [
          'Sofraya oturt, en sona',
          { o: 3, h: 2 },
          'Bekledi. Ömründe ilk defa bekledi. Çorbayı içerken ağladı, tuzu tam geldi.',
        ],
        [
          'Köye sor',
          ['dil', 8],
          { o: 2, G: 2, y: 1 },
          'Uzun sustular. En çok kira verdiği kadın kalktı, yer açtı.',
          { G: -1, h: 1 },
          '“Çocuk kalsın,” dediler. Ağa çocuğu bıraktı, gitti. Çocuk hiç sormadı.',
        ],
        ['Kapıyı kapat', { g: 2, h: -2 }, 'Ayak sesi uzun sürdü. Karda çıplak ayak sesi az çıkar, sen duydun.'],
      ],
    ),
    Y(
      'o',
      3,
      'ro_buyuk',
      'Büyüyen sofra',
      'Yedi köyün toplantısı üç gündür sürüyor. Herkes konuşuyor, kimse bitirmiyor. Bir genç kalkıyor: “Biri karar versin artık!” Kelime havada kalıyor. Bütün gözler sende.',
      [
        ['Kalk, dışarı çık', { h: 3, o: 2 }, 'Sen çıkınca karar çıktı. Dördüncü gündü, güzel karardı.'],
        ['Kararı sen ver', { o: -4, g: 2, t: 1 }, 'Hızlı oldu, doğru da oldu. O günden sonra hep sana sordular.'],
        [
          'En çok susana sor',
          ['cezbe', 8],
          { o: 3, y: 1 },
          'Yaşlı bir kadın “susadık” dedi. Su içtiler, yarım saatte bitti.',
          { h: 1, o: 1 },
          'Gerçekten diyecek bir şeyi yokmuş. O da bir oydur.',
        ],
      ],
    ),
  ];
  KARTLAR.kavsak = [
    {
      id: 'kv_gt',
      cift: ['g', 't'],
      b: 'Kılıç duvarda',
      x: 'Zaviyenin duvarında kılıcın asılı. Bir mürit altında namaz kılıyor, bir savaşçı altında uyuyor. İkisi de birbirinden rahatsız. “Burası kışla mı, dergâh mı?” diyorlar.',
      n: N,
      c: [
        ['Kılıcı erit, kapı halkası yap', { t: 3, g: -3, D: 2, h: 2 }, 'Kapıyı çalan herkes artık o sesi duyuyor.'],
        ['Dergâhı karargâh yap', { g: 3, t: -3, is: 2 }, 'Kandiller mazgallara taşındı. Aynı ışık, başka gölge.'],
        [
          'İkisi de kalsın, gerilim de',
          { s: 2, da: 3, h: 1, D: 1 },
          'Her gece biri seccadesini çekti, biri kınını. Uykun ikisinin arasında.',
        ],
      ],
    },
    {
      id: 'kv_go',
      cift: ['g', 'o'],
      b: 'Kimin ambarı?',
      x: 'Savaşçıların bir ambar ele geçirdi, kapısında nöbet tutuyorlar. Köylüler dışarıda. “Biz aldık,” diyor biri. “Biz ektik,” diyor öteki. İkisi de seninle yürüdü.',
      n: N,
      c: [
        [
          'Nöbetçileri çek, kapıyı aç',
          { o: 3, g: -3, G: 3 },
          'Kılıç taşıyanlar ilk defa un taşıdı. Bazıları geri dönmedi, çiftçi oldu.',
        ],
        [
          'Ambarı ordu için tut',
          { g: 3, o: -3, r: 3 },
          'Ordu doydu. Köylü o gece yine kapıları kilitledi, bu sefer senden.',
        ],
        [
          'Yarısını böl, yarısını sakla',
          { s: 2, da: 3, r: 1, G: 1 },
          'İki taraf da yarısına üzüldü. Belki en dürüst paylaşma budur, belki en korkak olanı.',
        ],
      ],
    },
    {
      id: 'kv_to',
      cift: ['t', 'o'],
      b: 'Post mu, sofra mı?',
      x: 'Zaviyede iki sıra oluşmuş: biri elini öpmek için, biri çorba için. İkisi de uzun. Bir çocuk ikisinin arasında durmuş: “Hangisine gireyim?”',
      n: N,
      c: [
        [
          'Posttan kalk, çorba dağıt',
          { o: 3, t: -3, h: 2 },
          'El öpmek isteyenler ellerinde çanakla kaldı. Zamanla çanağın işe yaradığını gördüler.',
        ],
        [
          '“Önce edep, sonra çorba”',
          { t: 3, o: -3, A: 2 },
          'Çorba sırası sessizleşti. Biri daha az yedi, biri daha çok eğildi.',
        ],
        [
          'Çocuğu kucağına al, iki sıranın başına geç',
          { r: -2, da: 2, h: 2, G: 1 },
          'Bir elinle dağıttın, bir elini öptürdün. Akşama iki elin de yoruldu.',
        ],
      ],
    },
  ];
  // Eski kartlarda rütbeyle açılan yollar
  const hep = [...Object.values(KARTLAR).flat(), ...Object.values(OZEL), ...PIR];
  const R = (yol, ids, c) => ids.forEach(id => hep.find(k => k.id === id).c.push(Object.assign([...c], { yol })));
  R(
    ['g', 2],
    ['kadi', 'kadi2', 'subasi', 'subasi2'],
    [
      '“Dışarıda bekleyenler var” de, pencereyi göster',
      ['cesaret', 8],
      { g: 1, s: -2, k: 1 },
      'Pencerenin önünde kimse yoktu. Kimse bakmaya cesaret edemedi.',
      { s: 3, g: 1 },
      'Baktılar. Gerçekten kimse yoktu.',
    ],
  );
  R(
    ['g', 3],
    ['teftis', 'tahrir'],
    [
      'Defteri iste. Sadece iste',
      ['cesaret', 10],
      { g: 2, is: 2, s: 1, D: 1 },
      'Emin defteri uzattı, eli kendiliğinden gitti. “Bende bir suret var,” dedi yutkunarak.',
      { s: 3, is: 1 },
      'Atlılar halka oldu. Defter eminin koynunda ısındı.',
    ],
  );
  R(
    ['g', 1],
    ['eskiya', 'y_harami'],
    [
      'Onlara düzen ver: nöbet, pay, söz',
      { g: 2, o: 1, s: 1 },
      'Dağınık bir çeteydi, akşam bir bölük oldu. Aradaki fark, kimsenin aç uyumamasıydı.',
    ],
  );
  R(
    ['t', 2],
    ['kadi', 'kadi3', 'munazara'],
    [
      '“Zaviyemde bir misafir odası var, buyur”',
      ['dil', 8],
      { t: 1, s: -3, A: 1 },
      'Söz bir davetti, içinde bir hatırlatma vardı: bu adamın artık bir adresi var.',
      { s: 1, h: -1 },
      '“Oraya da geleceğiz,” dedi. Davetli sayıldılar.',
    ],
  );
  R(
    ['t', 1],
    ['yalniz', 'turbedar', 'niksari'],
    [
      'Buraya bir çerağ vakfet',
      { A: -1, t: 2, h: 1 },
      'Adı yazılmadı. Her akşam biri yakıyor, kim olduğu her akşam değişiyor.',
    ],
  );
  R(
    ['t', 3],
    ['teftis', 'subasi2'],
    [
      'Beratını göster',
      { s: -4, h: -1, k: -1 },
      'Eğildiler. Kapıdan çıkarken sen de biraz eğilmiştin, alışkanlık bulaşıcı.',
    ],
  );
  R(
    ['o', 1],
    ['koy_sofra', 'kurak', 'm_kira'],
    [
      'Komşu köyün ortaklarını çağır',
      { o: 2, G: 2, r: -1 },
      'Kırk kişi geldi, kırkının elinde bir şey vardı. Kimse kimin getirdiğini saymadı.',
    ],
  );
  R(
    ['o', 2],
    ['tefeci', 'kesim', 'm_ambar', 'm_tohum'],
    [
      '“Biz artık senden almıyoruz” de',
      ['dil', 9],
      { ort: 1, o: 1, s: 1 },
      'Sessizlik oldu. Terazinin iki kefesi de boş, ilk defa dengedeydi.',
      { s: 3 },
      '“Kışın görüşürüz,” dedi. Kış uzun.',
    ],
  );
  R(
    ['o', 3],
    ['teftis', 'isyan'],
    [
      'Yedi köyün tamamını çağır',
      { o: 2, is: 1, s: -2, y: 1 },
      'Yollar doldu. Kimse bağırmadı. Bu kadar insan susunca devlet duyar.',
    ],
  );
}
// Adın senden önce gelmişse
const NAM = {
  kadi: {
    g: 'Ayağa kalkıyor, sonra kalktığına kızıyor. “Dağdan mı geldin, oradan mı döneceksin?”',
    t: '“Şeyh efendi,” diyor kâtip, kadı ona ters bakıyor. Sana bir minder getiriyorlar.',
    o: '“Yedi köy sana danışıyormuş,” diyor. “Bana danışan bir sen kaldın, o da mecburen.”',
  },
  subasi: {
    g: 'Eli kabzada, ama çekmiyor. “Seninle dışarıda karşılaşmak istemezdim,” diyor. İçerideyiz.',
    t: '“Ellerinizden öperim,” diyor, öpmüyor. Arada bir yerde kalıyor.',
    o: '“Köylüler artık bana selam vermiyor,” diyor. “Senden mi?”',
  },
  bekci: {
    g: 'Seni görünce çitin kapısını kendisi açıyor, sonra kendi görevini hatırlayıp yarım kapatıyor.',
    t: '“Bir dua etseniz,” diyor, “şu çit rüyama giriyor.”',
    o: 'Köylüler işini bırakmış, sana bakıyor. Bekçi de onlara bakıyor, sayıyor, bir daha sayıyor.',
  },
  emin: {
    g: 'Atından inmiyor. İnerse boyu senden kısa kalacak.',
    t: 'Seni “muaf” sütununa yazmış bile. “Böylesi ikimiz için de kolay,” diyor.',
    o: '“Burada kimin malı kimin?” diyor. “Herkesin.” Kalem o kelimeyi yazamıyor.',
  },
  kahya: {
    g: 'Anahtarları arkasına saklıyor. Şıngırdıyor.',
    t: '“Efendi hazretleri,” diyor, ambarın kapısını sırtıyla örterek.',
    o: '“Buradaki işler yolunda,” diyor sen bir şey demeden. Arkasında üç köylü başını sallıyor: değil.',
  },
  bezirgan: {
    g: '“Koruma parası mı?” diyor, kesesine uzanıyor. Alışmış.',
    t: '“Dergâha bir halı düşündüm,” diyor. Halının altından bir senet görünüyor.',
    o: '“Ortak!” diyor kollarını açarak. Kelime ağzında başka bir şeye dönüyor.',
  },
  kocakari: {
    g: '“Kılıcını dışarı bırak,” diyor. “Kazana değerse çorba acır.”',
    t: '“Şeyh olmuşsun,” diyor. “Bulaşığı yine de sen yıkarsın.”',
    o: 'Kepçeyi sana uzatıyor, sonra vazgeçiyor: “Sen otur, bugün biz.”',
  },
};
Object.assign(SONLAR, {
  huruc: [
    'Huruç',
    'Boru üç gün susmadı. Tokat kalesinin kapısı içeriden açıldı, çünkü içeridekiler de açtı. Bir güz boyunca Yeşilırmak’ın iki yakasında ne bac ödendi ne öşür. Ordu geldi, büyük geldi. Yenildiniz diye yazıldı. Ama o güz doğan çocuklara “Kalender” adı kondu, defter üç kuşak bu adı temizleyemedi.',
  ],
  asitane: [
    'Âsitane',
    'Kırk kapılı dergâh ayakta kaldı. Padişahlar değişti, beratlar değişti, eşikteki süpürge değişmedi. Yüzyıllar sonra bir ilahiyat talebesi tozlu bir defterde adını bulacak, yanında kenar notu: “Şeyhi posta köpek oturturmuş.” Gülecek. Dergâh aslında o gülüştü.',
  ],
  bizim: [
    'Ortak el',
    'Yedi köy on dört oldu, on dört köy bir ova. Kimse ilan etmedi, bir sabah fark edildi: ağa yoktu. Gitmemiş, kovulmamış, gerekmemişti. Devlet burayı “harap” diye yazdı, çünkü vergi çıkmıyordu. Harap yerde düğün üç gün sürdü, sana haber verdiler, sen zaten halaydaydın.',
  ],
});
// Teftiş ve İsyan her gelişinde yeni bir bölümle gelir
{
  const N = 'Bu sahne kurmacadır.';
  KARTLAR.saat.push(
    {
      id: 'teftis2',
      kim: 'emin',
      b: 'İkinci teftiş',
      x: 'Bu sefer davul yok. Emin gece gelmiş, sessizce, fenerleri örtülü. “Gündüz herkes hazırlanıyor,” diyor. “Gece ne varsa o.” Kâtip karanlıkta yazamıyor, senden ışık istiyor.',
      n: N,
      c: [
        [
          'Işığı tut, ama yanlış yere',
          ['dil', 8],
          { s: -2, h: 1, o: 1 },
          'Sabah defterde bir ahır, on iki yıldız, bir de “uyuyan kedi” yazılıydı.',
          { s: 3 },
          '“Biraz sola,” dedi kâtip. Sola da baktı.',
        ],
        [
          'Çerağı üfle',
          { h: 1, k: 1, s: 1, G: 1 },
          'Karanlıkta herkes birbirine çarptı, özür diledi. Devletle halk ilk defa eşit yükseklikteydi.',
        ],
        [
          'Köyü ayağa kaldır, geceyi gündüz yap',
          ['cesaret', 9],
          { g: 2, is: 2, y: 1 },
          'Kırk çerağ aynı anda yandı. Emin gözünü kapattı, açtığında atı yoktu.',
          { s: 3, g: 1 },
          'Köy uykuda direndi. Uyku da direnir ama ayakta değil.',
        ],
      ],
    },
    {
      id: 'teftis3',
      kim: 'emin',
      b: 'Son yoklama',
      x: 'Emin’in yüzü çökmüş. Defterin son sayfası. “Bir eksik çıkıyor,” diyor. “Üç yıldır sayıyorum, hep bir eksik. Sensin, biliyorum. Bari söyle, nereye yazayım?”',
      n: N,
      c: [
        [
          '“Boş satıra. O da benim”',
          ['cezbe', 8],
          { h: 3, s: -3 },
          'Boş satırı uzun uzun baktı, altını çizdi. Hesap ilk defa tuttu.',
          { s: 2, h: 1 },
          '“Boş satır olmaz,” dedi, doldurdu.',
        ],
        [
          'Yanına otur, defteri beraber kapatın',
          { y: 1, h: 1, s: -1 },
          '“Emekliye ayrılınca ne yapacaksın?” dedin. “Sayılmayacağım,” dedi.',
        ],
        [
          '“Eksik olan sensin” de, elini uzat',
          ['dil', 9],
          { y: 2, o: 3, g: 1, s: -2 },
          'Kavuğunu defterin üstüne koydu. İkisini de orada bıraktı.',
          { s: 3 },
          'Elini tuttu, bileğinden.',
        ],
      ],
    },
    {
      id: 'isyan2',
      b: 'Ateşin ikinci gecesi',
      x: 'Borular yine çalıyor, bu sefer daha yorgun. Ovada üç ateş var: birinde ekmek pişiyor, birinde bir konak yanıyor, birinde bir ölü bekleniyor. Üçünden de seni çağırıyorlar.',
      n: N,
      c: [
        [
          'Ekmek ateşine git',
          { o: 2, r: 3, G: 1 },
          'Hamuru yoğuranların arasında dün kılıç tutan bir el vardı. Una bulanınca ayırt edilmiyordu.',
        ],
        [
          'Konağa git',
          { g: 3, D: 2, s: 2 },
          'Yanan evden bir çocuk ayakkabısı çıkardın. Kimin olduğu sorulmadı. Cebinde duruyor.',
        ],
        ['Ölünün başına git', { h: 4, y: 1 }, 'Hangi taraftan olduğunu bilen yoktu. Yıkadınız, öğrenmediniz.'],
      ],
    },
    {
      id: 'isyan3',
      b: 'Sessiz isyan',
      x: 'Bu sefer boru yok. Bir sabah kimse tarlaya gitmedi, kimse vergi vermedi, kimse bağırmadı. Beyler sokağa çıkıyor, selam alan yok. Dükkânlar açık, terazi boş. Herkes evinde, kapı aralık.',
      n: N,
      c: [
        [
          'Sen de kapının önünde otur',
          { o: 3, h: 2, s: -1 },
          'Üçüncü gün bey kendi suyunu kendi taşıdı. Kova ağırmış.',
        ],
        [
          'Kapı kapı dolaş, moral ver',
          ['dil', 8],
          { o: 2, y: 2, yak: 1 },
          'Kırk kapı, kırk aynı söz: “Bir gün daha.” Bir hafta sürdü, beyler toprağı bırakıp şehre indi.',
          { s: 2, o: 1 },
          'Birinci kapıda fark ettin: moral vermeye gelen sen, moral alan sendin.',
        ],
        [
          'Bir taş at, sessizliği boz',
          { g: 3, is: 1, s: 2 },
          'Cam kırıldı. O andan sonra eski usul isyandı, herkes nasıl yapıldığını biliyordu.',
        ],
      ],
    },
  );
}
