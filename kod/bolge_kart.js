// BÖLGE KARTLARI. o(): özel durak kartı, bir kez. y(): o durağa ait. p(): pir. Notlardaki bilgiler kaynaklı, konuşmalar kurmacadır
{
  const N = 'Kişiler ve olay kurmacadır.',
    R = (bol, f) => {
      const o = (id, b, x, n, c) => {
          OZEL[id] = { id, b, x, n, c, bol };
        },
        y = (yer, id, b, x, n, c) => KARTLAR.yer.push({ id, yer: [].concat(yer), b, x, n: n || N, c, bol }),
        p = (id, pir, b, x, n, c) => PIR.push({ id, pir, b, x, n, c, bol }),
        g = (id, ad, yer, yuz, b, al, adim, s, c, ek = {}) =>
          GOREV_YAZ(id, ad, yer, yuz, b, al, adim, s, c, { ...ek, bol });
      f(o, y, p, g);
    };
  const yasli = { deri: '#c98a5e', sakal: '#f1ece2', kulah: '#7a4526' },
    kadin = { deri: '#dba67a', yazma: '#fdf6e8' },
    kadin2 = { deri: '#c98a5e', yazma: '#e0a92e' },
    usta = { deri: '#c98a5e', sakal: '#2b1526', bas: '#1f7a45' },
    davulcu = { deri: '#b5794f', biyik: 1, sac: '#1b1517', bas: '#1f4e8c' },
    coban = { deri: '#b5794f', sakal: '#4a3a34', bas: '#8f5530' },
    genc = { deri: '#dba67a', sac: '#2b1526' },
    pir = { deri: '#c98a5e', sakal: '#e8e2da', tac: '#1f5a52' },
    demirci = { deri: '#a9714a', biyik: 1, sac: '#1b1517', bas: '#d0442b' };

  // SİVAS
  R('sivas', (o, y, p, g) => {
    o(
      'sivas_var',
      'Çamlıbel’in öte yüzü',
      'Geçidi aştın. Rüzgâr değişti: burada rüzgârın da vergisi var gibi, eğilerek esiyor. Aşağıda Sivas, taş kapılar, ince minareler. Bir çoban kuru ekmeğini ikiye bölüyor: “Bu şehirde kapılar çok güzeldir,” diyor. “İçeri giren az.”',
      'Selçuklu devrinden kalan Gök Medrese, Çifte Minareli Medrese ve Buruciye 1271 tarihlidir.',
      [
        ['Ekmeğin yarısını al', { r: 2, h: 1 }, 'Kuruydu, uzun sürdü. Uzun süren ekmek, iki kişilik yol demek.'],
        [
          '“Kapıdan değil, duvardan girerim”',
          { k: 1, g: 1, n: 1 },
          'Güldü. “Yıldız Dağı’na çık,” dedi, “oradakiler de öyle der.”',
        ],
      ],
    );
    o(
      'sv_han',
      'Han’ın duvarındaki el',
      'Alacahan’da kervan yok. Duvarda kırmızı topraktan el izleri, yan yana, küçük büyük. Hancı: “Sürgünler bastı,” diyor. “Giderken. Dönen olursa elini üstüne koysun, biz de bilelim.”',
      'El izleri ve hancı kurmacadır. Yavuz devrinde kızılbaş sayılan toplulukların defterlere yazıldığı, sürüldüğü bilinir.',
      [
        [
          'Kendi elini boş yere bas',
          { h: 2, o: 1 },
          'Toprak soğuktu. Akşama doğru yanında bir el daha vardı, kimseyi görmedin.',
        ],
        [
          'Bir izin üstüne koy',
          ['cezbe', 8],
          { h: 3, tp: 'turkmen' },
          'Uydu. Parmak parmağa. Hancı ayağa kalktı, adını sormadı, sofrayı kurdu.',
          { h: 1 },
          'Uymadı. Hiçbir el bir başkasına uymuyor. Bunu öğrenmek için bu kadar yol geldin.',
        ],
        [
          'Duvarı badanala, gelen görmesin',
          { s: -2, k: 1 },
          'Hancı fırçayı tuttu: “Kireç dökülür,” dedi. “El kalır.” Yine de boyadınız, teftiş görmedi.',
        ],
      ],
    );
    o(
      'sv_kapi',
      'Taşın içindeki gölge',
      'Divriği’de bir kapı. Taşı oymamışlar, taş kendiliğinden böyle açmış gibi. İkindi güneşinde kapının üstünde bir gölge beliriyor. Kimi “namaz kılan adam,” diyor, kimi “ustanın kendisi.”',
      'Divriği Ulu Camii ve Darüşşifası 1228-29’da Mengücekli Ahmed Şah ile Melike Turan Melek için yapıldı; kitabede Ahlatlı Hürremşah adı geçer. Kapıya düşen gölgenin insana benzetilmesi yeni bir yorumdur.',
      [
        [
          'Gölgeyle aynı durakta dur',
          ['cezbe', 9],
          { h: 4 },
          'Taş seni içine aldı, bir ikindi boyunca kapı oldun. İnsanlar içinden geçti.',
          { h: 1, k: 1 },
          'Güneş kaydı, gölge yürüdü gitti. Sen kapının önünde el bağlamış kaldın. Biri sadaka bıraktı.',
        ],
        [
          '“Bunu yapanın adı nerede?”',
          { o: 2, t: 1 },
          'Aradınız, bir köşede buldunuz: Ahlatlı Hürremşah. Sultanın adı daha büyük, ama kapıyı kimse sultanla anmıyor.',
        ],
        [
          'Darüşşifaya gir, delilerle otur',
          { h: 2, y: 1, k: 1 },
          'Su sesiyle uyuyorlardı. Biri uyanıp sana yer açtı: “Geç kaldın,” dedi.',
        ],
      ],
    );
    o(
      'sv_banaz',
      'Daha asılmamış olan',
      'Banaz’da bir çocuk değirmen taşına oturmuş, olmayan bir sazı çalıyor. “Büyüyünce asılacakmışım,” diyor, hava durumundan söz eder gibi. “Öyle bir türkü duydum, benim ağzımdandı.”',
      'Pir Sultan Abdal’ın Banaz’da yaşadığı ve Sivas’ta Hızır Paşa’ya astırıldığı anlatılır. Yaşadığı yüzyıl kesin değildir. Çocuk, zamanın karıştığı bir oyun hayalidir.',
      [
        ['“O türküyü söyleme öyleyse”', { h: 2 }, 'Baktı. “Söylemezsem kim olurum?” dedi. Sustun. Değirmen döndü.'],
        [
          'Yanına otur, dem tut',
          ['dil', 8],
          { h: 2, tp: 'turkmen', g: 1 },
          'İki sesle söylediniz. Köpekler havlamadı. Yıldız Dağı’nda biri ateş yaktı.',
          { h: 1, k: 1 },
          'Sözü şaşırdın. “Bu kıtayı daha yazmadım,” dedi, “nereden biliyorsun?”',
        ],
        [
          'Çocuğu sırtına al, dağa kaçır',
          { g: 2, s: 1, tp: 'turkmen' },
          'Obada büyüttüler. Yine de saz buldu. Bazı ağızlar kaçırılmaz.',
        ],
      ],
    );
    y(
      [14, 13, 11],
      'sv_oba',
      'Yıldız Türkmenleri',
      'Kara çadırlar, kızıl taçlar yastık altında. Obanın dedesi seni süzüyor. “Kaşını kazıtmışsın,” diyor. “Biz bıyığı bırakırız, sen kaşı bırakırsın. Lokma aynı lokma mı?”',
      'Sivas, Tokat ve Amasya çevresi 16. yüzyılda kızılbaş Türkmenlerin yoğun olduğu yerlerdi.',
      [
        [
          '“Lokmaya sor”',
          ['dil', 8],
          { tp: 'turkmen', y: 1, h: 1 },
          'Güldü, lokmayı ikiye böldü. Büyük parçayı sana verdi, küçük parçaya kendi baktı, uzun uzun.',
          { r: 1, k: 1 },
          '“Lokma konuşmaz,” dedi. Ama yedirdi.',
        ],
        [
          'Çadırları gizlemelerine yardım et',
          { tp: 'turkmen', s: 1, K: 1 },
          'Kızıl taçlar un çuvallarına girdi. O kış oranın ekmeği hafif pembeydi.',
        ],
        [
          '“Bıyık da perdedir”',
          { k: 2, h: 1 },
          'Bir sessizlik. Sonra dede kendi bıyığının ucunu makasla kesti: “Bu kadarı senin olsun.”',
        ],
      ],
    );
    y(
      [14, 10, 21],
      'sv_kis',
      'Dağın hesabı',
      'Kar bele kadar. Obadan bir sürü kayıp, bir de çocuk. Dağ ikisini birden vermezmiş, öyle diyorlar. Biri seçilecek.',
      '',
      [
        [
          'Çocuğun izine düş',
          ['cesaret', 8],
          { tp: 'turkmen', h: 2 },
          'Çocuğu sürünün ortasında buldun. Koyunlar halka olmuş, ortası sıcak. Dağ yanılmış.',
          { r: -2, tp: 'turkmen' },
          'Sen düştün. Çocuk seni buldu. Koyunları da o buldu.',
        ],
        [
          'Nefir üfle, hepsi sese gelsin',
          { is: 1, h: 1, G: 1 },
          'Önce koyunlar geldi. Sonra çocuk. Sonra hiç tanımadığınız üç kişi, onlar da kayıpmış.',
        ],
      ],
    );
    y(
      [6, 12],
      'sv_pasa',
      'Paşanın divanı',
      'Paşa taş bir salonda, ayakları mangalda. “Şikâyet dinliyorum,” diyor. Kapıda kırk köylü bekliyor. İçeri tek tek alınıyorlar, çıkanların hepsi şikâyetini geri almış.',
      '',
      [
        [
          'Kırkını birden içeri sok',
          ['cesaret', 9],
          { o: 3, g: 1, s: 1 },
          'Salon doldu, mangal devrildi. Paşa ilk kez kırk kişiyi bir arada duydu. Defteri kâtip değil, uğultu yazdı.',
          { s: 3, o: 1 },
          'Kapı dardı. On ikisi girdi. On ikisi de yetti, iki köyün bacı düştü.',
        ],
        [
          'Sıraya gir, sıra gelince sus',
          { h: 2, k: 1 },
          'Paşa bekledi. Sen bekledin. Mangal söndü. “Çıkarın bunu,” dedi, sesi üşümüştü.',
        ],
        ['Paşanın ayağını mangaldan al', { k: 2, h: 1, s: 1 }, '“Yanıyor,” dedin. Yanıyormuş, farkında değilmiş.'],
      ],
    );
    y(
      [8],
      'sv_balik',
      'Dişsiz balıklar',
      'Ilık suda küçük balıklar yaralarını yokluyor. Isırmıyorlar, sayıyorlar gibi. Karşında bir cüzzamlı: “Beni de bunlar ayırmıyor,” diyor.',
      'Kangal’daki Balıklı Kaplıca’nın balıkları bugün de deri hastalarına iyi gelsin diye ziyaret edilir.',
      [
        [
          'Suya onunla birlikte gir',
          { h: 2, r: 1, k: 1 },
          'Balıklar ikinizin arasında mekik dokudu. Hangi yara kimin, karıştı.',
        ],
        [
          'Balıklara derdini söyle',
          ['cezbe', 7],
          { h: 2, da: -2 },
          'Ağızlarını açıp kapadılar. Verdikleri cevabı su biliyor.',
          { h: 1 },
          'Biri ayağının altını gıdıkladı. Cevap buydu belki.',
        ],
      ],
    );
    y(
      [15, 20, 9],
      'sv_defter',
      'Yazılı köy',
      'Bir köyde her evin kapısına tebeşirle bir işaret konmuş. Kadınlar sabah işaretleri silmiyor, bütün kapılara, ahırlara, ağaçlara, köpeğe de aynısını çiziyor.',
      'Yavuz devrinde kızılbaş sayılanların yazıldığı defterlerden söz edilir. Bu köy kurmacadır.',
      [
        [
          'Tebeşiri al, dağı da işaretle',
          { g: 1, o: 1, k: 1, tp: 'turkmen' },
          'Bir haftada Sivas’ın yarısı işaretlenmişti. Gelen atlılar neyi arayacaklarını unuttu.',
        ],
        ['İşareti alnına çiz', { h: 2, s: 1 }, '“Bu ne demek?” diye sordular yolda. “Buradayım demek,” dedin.'],
        [
          'İşareti koyan adamı bul',
          ['dil', 9],
          { o: 2, s: -1 },
          'Köyün kendi muhtarıymış. Ağladı, tebeşiri yedi.',
          { s: 2 },
          'O da seni arıyormuş. Alnına bir işaret daha koydu.',
        ],
      ],
    );
    y(
      [2, 19],
      'sv_kopru',
      'Eğri köprü',
      'Köprü ortasından kırık gibi dönüyor. “Usta mı şaşırdı?” diyorsun. Bekçi: “Su şaşırdı,” diyor. “Usta ona uydu. Doğru yapılanı su üç kere yıktı.”',
      'Sivas yakınında Kızılırmak üstündeki Eğri Köprü, ortasından açı yapan planıyla bilinir.',
      [
        [
          'Köprünün dirseğinde bir gece kal',
          { h: 2, t: 1 },
          'İki yandan iki ayrı su sesi geldi. Sabaha ikisi bir kelime oldu.',
        ],
        [
          'Bacı ırmağa say',
          { o: 1, k: 1, r: 1 },
          '“Köprüyü su yaptırmış,” dedin, akçeyi suya gösterdin, cebine koydun. Bekçi hesabı ırmakla yapmaya gitti.',
        ],
      ],
    );
    y(
      [18],
      'sv_medrese',
      'Mavi minare',
      'Medresede hoca ders veriyor. Çini mavisi yüzünüze vurmuş, herkes biraz boğulmuş gibi. “Kalem üçten kalkmıştır,” diyor hoca, “çocuktan, uyuyandan, deliden.” Sana bakıyorlar.',
      '',
      [
        [
          '“Ben üçüyüm de”',
          ['dil', 8],
          { h: 2, k: 1, t: 1 },
          'Hoca uzun düşündü. “O hâlde sana yazacak bir şey yok,” dedi. Öğrenciler ilk kez kıskandı birini.',
          { k: 2 },
          '“Dördüncüsün,” dedi hoca: “sakalsız.”',
        ],
        [
          'Derse gir, en arkaya otur, uyu',
          { r: 1, h: 1, s: -1 },
          'En iyi öğrenci sendin. Soru sormadın, cevap vermedin, horlaman bile ölçülüydü.',
        ],
      ],
    );
    p(
      'p_pirsultan',
      ['Pir Sultan Abdal', { deri: '#d59a6c', sakal: '#2b1526', tac: '#c22f25' }],
      'Boynunda ip olan',
      'Işığın içinden bir adam iniyor. Boynunda ip, elinde saz, ipi kemer gibi beline dolamış. “Ben senden sonrayım,” diyor, “ama asıldığımdan beri vakit bende durmuyor. Sana atılan taşlar değer mi?”',
      'Pir Sultan Abdal’ın kesin yaşadığı tarih bilinmez; 16. ya da 17. yüzyıl denir. Asılırken herkesin attığı taşın değil, dostunun attığı gülün canını yaktığı anlatılır. Buraya tayy-i zamanla gelir.',
      [
        ['“Taş değmez”', { h: 3, g: 1 }, '“Doğru,” dedi. “Gülden kork.” Gitti, ip burada kaldı. Kuşak yaptın.'],
        [
          '“Gülü atan dosttu”',
          ['cezbe', 8],
          { h: 4, y: 1 },
          'Sazın bir teli kendiliğinden koptu. “Onu hâlâ seviyorum,” dedi. “Asıl darağacı o.”',
          { h: 2 },
          'Cevap vermedi. Telini bağladı, bağlarken eli titredi.',
        ],
        [
          '“İpini ver, ben de deneyeyim”',
          { h: 2, s: 1, g: 2 },
          '“Sıranı bekle,” dedi. Güldü. Gülüşü Sivas’tan duyuldu.',
        ],
      ],
    );
    g(
      'sv_ana',
      'Üç taşın sözü',
      0,
      yasli,
      'Şeyh Çoban’ın eşiğinde üç oyuk var, taşları kayıp. “Biri kapıda kaldı, biri dağda, biri handa,” diyor yaşlı türbedar. “Taş getirme. Taşın yanında dur, ne duyarsan onu getir. Sonra yol sana açılır.”',
      ['“Kulağımı getiririm”', '“Birini getir yeter,” dedi. “Öbürüyle yolu dinle.”'],
      [
        ['Divriği’deki Taş kapıda dur', { yer: 7 }],
        ['Yıldız Dağı’na çık', { yer: 14 }],
        ['Alacahan’da el izlerine bak', { yer: 5 }],
        ['Şeyh Çoban zaviyesine dön', { yer: 0 }],
      ],
      'Türbedar oyuklara eğiliyor. “Söyle,” diyor. Kapıdan bir gölge, dağdan bir ateş, handan bir el getirdin. Hepsi avucunda, hiçbirinin ağırlığı yok.',
      [
        [
          '“Üçü de aynı şeyi söyledi: gel”',
          { e: 'Kızıl taç', h: 2 },
          'Oyuklar boş kaldı, ama artık boş durmuyorlardı. Sandıktan kızıl bir taç çıkardı: “Bunu ya giy ya göm.”',
        ],
        ['“Üçü de sustu”', { h: 4, n: 1 }, '“Demek duydun,” dedi türbedar. Yolların ipini çözdü.'],
        [
          'Oyuklara buğday koy, kuşlar gelsin',
          { o: 3, tp: 'turkmen' },
          'O günden sonra eşikte üç ayrı kuş sesi var. Çobanlar yolu onunla buluyor.',
        ],
      ],
      { ana: 1, odul: 'Kırşehir ve Dersim yolu' },
    );
    g(
      'sv_kopek',
      'Kurda verilen söz',
      4,
      coban,
      'Kangal’da bir çobanın köpeği üç gecedir sürüye değil, dağa bakıyor. “Bir kurtla konuşmuş,” diyor çoban utanarak. “Git Kösedağ’a, o kurdu bul, ne söz vermişler öğren.”',
      [
        '“Kurdun dilini bilirim biraz”',
        'Köpek seni kokladı, tasmasının altından bir ses çıkardı. Selam gibiydi, iletmen için.',
      ],
      [['Kösedağ’da kurdu bul', { yer: 10 }]],
      'Kurt bir kayanın üstünde, yaşlı, bir gözü ak. Seni yemiyor. Seni dinlemeye oturmuş.',
      [
        [
          'Köpeğin sesini aynen çıkar',
          ['cezbe', 8],
          { e: 'Kangal tasması', h: 2, p: 'köpek' },
          'Kurt başını eğdi, yola yattı. Köpek o gece dağa çıktı, sabah yanında sana doğru yürüyordu. Tasmasını ağzında getirdi.',
          { h: 1, e: 'Kangal tasması' },
          'Yanlış bir şey söyledin, kurt güldü. Kurtların güldüğünü o gün öğrendin. Çoban tasmayı yine de verdi.',
        ],
        [
          'Sürüden bir pay iste kurt için',
          { o: 2, G: 1, e: 'Kangal tasması' },
          'Çoban düşündü: “Beye veriyorum,” dedi, “kurda niye vermeyeyim? Kurt hiç değilse bir kere alıyor.”',
        ],
      ],
      { odul: 'Kangal tasması' },
    );
    g(
      'sv_kece',
      'Nişanlının kepeneği',
      22,
      kadin,
      'Keçeci kız, dövdüğü keçenin içine saçından bir tutam koymuş. “Nişanlım Koyulhisar kalesinde bekçi,” diyor. “Bunu giyerse ateş etmez. Etse de vurmaz.” Sesi keçe gibi, kalın.',
      ['Keçeyi sırtla', '“Giydirirken adımı söyleme,” dedi. “Anlasın.”'],
      [['Keçeyi Koyulhisar’a götür', { yer: 12 }]],
      'Nişanlı surda, elinde yay, aşağıda dağdan inen Türkmenler. Komutan “at” diyecek. Keçeyi sırtına koyuyorsun.',
      [
        [
          'Hiçbir şey söyleme',
          { h: 2, tp: 'turkmen', A: 1 },
          'Keçeyi kokladı. “At!” dediler. Attı, ok bulutlara gitti, belki hâlâ gidiyor.',
        ],
        [
          '“Aşağıdakiler de üşüyor”',
          ['dil', 8],
          { o: 2, tp: 'turkmen', is: 1 },
          'Yayı bırakıp merdiveni indirdi. O gece kalede keçe altında kırk kişi uyudu.',
          { s: 2, tp: 'turkmen' },
          'Komutan duydu. Merdiven yerine sen indin, hızlıca.',
        ],
      ],
      { odul: 'Türkmenlerin dostluğu' },
    );
  });

  // KIRŞEHİR ve HACIBEKTAŞ
  R('kirsehir', (o, y, p, g) => {
    o(
      'kirsehir_var',
      'Karahöyük',
      'Bozkırın ortasında bir duman, dumanın altında bir kazan, kazanın altında sönmeyen bir ateş. Dergâhın kapısında iki sıra derviş: birinin tacı var, birinin yok. İkisi de sana yer açıyor, ama iki ayrı yerden.',
      'Hacı Bektaş zaviyesi Sulucakarahöyük’tedir. Balım Sultan (ö. 1516’ya doğru) tarikata düzen verdi. Kalenderlerin bir kısmı zamanla bu çatının altına girdi.',
      [
        [
          'İki sıranın arasına otur',
          { h: 2, k: 1 },
          'Bir an sustular. Sonra iki sıra birbirine yaklaştı, sen ortada kaldın, sıcaktı.',
        ],
        ['Kazanın başına geç, karıştır', { o: 1, r: 2, t: 1 }, '“Kazanı karıştıran nereli sorulmaz,” dedi aşçı baba.'],
      ],
    );
    o(
      'kr_kadincik',
      'Eteğinde ekmek',
      'Alçak bir ev. Kadıncık Ana’nın olduğunu söylüyorlar. İçeride bir tekne hamur, kendi kendine kabarmış. Dışarıda kadınlar bekliyor: “Erkek girince iniyor,” diyorlar. “Bir de sen dene.”',
      'Vilâyetnâme’de Hacı Bektaş’ı evinde ağırlayan Kadıncık Ana, elindekini dağıtmasıyla anlatılır. Bacıyân-ı Rûm geleneğiyle birlikte anılır.',
      [
        [
          'Kapıda dur, içeri kadınlar girsin',
          { o: 2, h: 1, y: 1 },
          'Hamur taştı, eşikten sana kadar geldi. Demek dışarıdayken de pişilirmiş.',
        ],
        [
          'Ellerini yıka, hamurdan izin iste',
          ['cezbe', 8],
          { h: 3, r: 2 },
          'Hamur parmağının izini tuttu. O gün çıkan ekmeklerin hepsinde aynı iz vardı.',
          { r: 1, k: 1 },
          'İndi. Kadınlar güldü: “Kaşı da yok, yine olmadı.”',
        ],
      ],
    );
    o(
      'kr_delik',
      'Delikli Taş',
      'Kayada dar bir delik. “Günahı olan sıkışır,” diyor türbedar. Önündeki şişman bezirgân rahatça geçti. Arkasındaki sıska çocuk sıkıştı, ağlıyor.',
      'Hacıbektaş’ta Çilehane yakınındaki Delikli Taş’tan geçmek bugün de sürdürülen bir ziyaret âdetidir.',
      [
        [
          'Çocuğun yanına, öbür taraftan gir',
          ['cesaret', 7],
          { h: 3, y: 1 },
          'İkiniz de sıkıştınız. Gülünce göğsünüz indi, taş ikinizi birden doğurdu.',
          { h: 1, k: 1 },
          'Üç kişi çektiler sizi. Taşın bir parçası sende kaldı, günah sayılır mı bilinmez.',
        ],
        [
          '“Bezirgân bir daha geçsin, bu sefer kesesiyle”',
          { o: 2, A: 1 },
          'Kese sıkıştı. Bezirgân geçti, kese geçmedi. Kimse zorlamadı.',
        ],
        ['Deliğe bak, geçme', { h: 2 }, 'Öbür tarafta bir göz sana bakıyordu. Seninkiydi.'],
      ],
    );
    o(
      'kr_malya',
      'Kemikli ova',
      'Malya düz, çok düz. Çiftçi sapanı kaldırıyor, ucunda bir çene kemiği. “Her bahar çıkar,” diyor. “Babaîler. Kadını çocuğu burada kırmışlar. Buğday buradan iyi olur, yiyemeyiz.”',
      '1240’ta Baba İlyas ve Baba İshak çevresindeki Türkmen ayaklanması Malya ovasında bastırıldı; Selçuklu ordusunun ön safında ücretli Frenk askerleri vardı.',
      [
        [
          'Kemikleri topla, adsız göm',
          { h: 2, o: 2 },
          'Akşama kadar gömdün. Sabah çiftçi ilk kez o tarladan bir avuç buğdayı ağzına attı, ağladı, çiğnedi.',
        ],
        [
          '“Bitmediler, toprağın altından yürüyorlar”',
          ['dil', 8],
          { g: 3, is: 2 },
          'Söz senden önce köylere vardı. O bahar herkes sapanı yavaş sürdü, sanki birini uyandırmaktan korkar gibi, sanki uyandırmak ister gibi.',
          { g: 1, s: 1 },
          'Çiftçi korktu, sapanı bırakıp gitti. Öküz kaldı, o korkmadı.',
        ],
        [
          'Ovanın ortasında semah dön',
          { h: 3, k: 1 },
          'Tek başına başladın. Tozun içinde ayak sesleri çoğaldı. Bakmadın.',
        ],
      ],
    );
    y(
      [17, 19, 20],
      'kr_teber',
      'Teberce',
      'Teber obasında iki ihtiyar senin yanında konuşuyor, anlamıyorsun. Gülüyorlar. “Senin elindeki baltanın adı,” diyor biri, “bizim adımız. Sen onu taşırsın, biz onu yaşarız.”',
      'Kırşehir Abdalları kendilerine Teber der ve “Teberce” ya da “Teber dili” denen gizli bir meslek dili konuşur. Teber, dervişin baltasının da adıdır.',
      [
        [
          'Baltayı yere koy, yanına otur',
          { tp: 'abdal', h: 1 },
          '“Hah,” dediler, “şimdi ikimiz de yerdeyiz.” Bir kelime öğrettiler. Söylemen yasak, bilmen serbest.',
        ],
        [
          'Uydurma bir dille cevap ver',
          ['dil', 8],
          { tp: 'abdal', h: 2, k: 1 },
          'Bir an sustular. Sonra senin uydurduğun kelimelerden birini aldılar. Hâlâ kullanıyorlarmış, “ay ışığı” demekmiş.',
          { k: 1, tp: 'abdal' },
          'Yanlışlıkla ağır bir küfür etmişsin. Çok güldüler, sana ekmek verdiler.',
        ],
      ],
    );
    y(
      [17, 8, 23],
      'kr_davul',
      'Düğünün öksüzü',
      'Düğünde davulcu çalıyor, sofra kuruluyor, davulcuya yer yok. “Onlar sonra yer,” diyor ağa. Davulcu duymamış gibi vuruyor, biraz daha sert.',
      'Abdallar düğünün vazgeçilmeziydi, ama çoğu yerde sofraya eşit oturtulmazdı. Olay kurmacadır.',
      [
        [
          'Tokmağı al, sen çal, o yesin',
          { tp: 'abdal', o: 1, k: 1 },
          'Berbat çaldın. Herkes sofradan kalktı. Boşalan sofraya Abdallar oturdu.',
        ],
        [
          'Sofrayı davulun üstüne kur',
          ['dil', 8],
          { tp: 'abdal', o: 2, G: 1 },
          '“Davul nerede, sofra orada,” dedin. Köy davulun çevresinde halka oldu. Ağa ayakta kaldı, sonra o da oturdu.',
          { s: 1, tp: 'abdal' },
          'Ağa davulu tekmeledi. Ses kasabaya kadar gitti, yirmi yıl anlatıldı.',
        ],
        [
          'Davulcuyla birlikte sus',
          { h: 2, tp: 'abdal' },
          'Ses kesilince düğün düğün olmaktan çıktı. Gelin kalktı, kendi tabağını davulcuya götürdü.',
        ],
      ],
    );
    y(
      [12, 13],
      'kr_ahi',
      'Yamak',
      'Dericiler çarşısında keskin bir koku. Usta bir çocuğun beline yün kuşak bağlıyor: “Eline, beline, diline,” diyor. Çocuk soruyor: “Karnıma?” Çarşı susuyor.',
      'Ahi Evran Kırşehir’de dericilerin pîri sayılır. Ahiliğe girişte şed (kuşak) kuşatılırdı. “Eline, beline, diline” öğüdü hem ahilikte hem Bektaşilikte yaşar.',
      [
        [
          '“Karnını ortaya bağla”',
          { tp: 'ahi', o: 2 },
          'Usta kuşağın bir ucunu çocuğa, bir ucunu tezgâha bağladı. “Çözülürse ikimiz düşeriz,” dedi.',
        ],
        [
          'Kokuya girip derileri çiğne',
          { tp: 'ahi', h: 1, r: 1, k: 1 },
          'Üç gün yanına kimse oturmadı. Dördüncü gün oturanlar gerçek dostundu.',
        ],
        [
          '“Usta kimin için çalışıyor?”',
          ['dil', 9],
          { o: 3, tp: 'ahi', is: 1 },
          'Usta defteri açtı: vergi, narh, vakıf, bey. En altta kendi adı, karşısında sıfır. Çarşı o deftere baktı.',
          { s: 1, tp: 'ahi' },
          '“Sus, muhtesip geçiyor,” dedi. Gözüyle cevap verdi.',
        ],
      ],
    );
    y(
      [14],
      'kr_kuyu',
      'Yıldız kuyusu',
      'Medresenin ortasında bir kuyu. “Gündüz yıldız görünür,” diyorlar, “suya bakınca.” Müderris eğilmiş, bir şeyler sayıyor. Yıldız mı, akçe mi, belli değil.',
      'Kırşehir’deki Cacabey Medresesi 1272 tarihlidir. Gözlemevi olarak da kullanıldığı söylenir, kesin değildir.',
      [
        [
          'Kuyuya bak',
          ['cezbe', 8],
          { h: 3 },
          'Kaşsız bir yüz gördün, alnında bir yıldız. Kıpırdamadın, o da. Sonra o kıpırdadı.',
          { h: 1, k: 1 },
          'Kova gördün. Kovada müderrisin takkesi vardı.',
        ],
        [
          'Müderrisi kuyudan çek, gökyüzünü göster',
          { t: 1, h: 1 },
          'Uzun zamandır yukarı bakmamış. Boynu tutuldu, memnun kaldı.',
        ],
      ],
    );
    y(
      [15],
      'kr_asik',
      'Türkçenin kapısı',
      'Âşık Paşa’nın mermer kapısı yana çekilmiş, ortada değil. Bir köylü mezara Türkçe sesleniyor, sonra utanıp Arapça bir şey mırıldanıyor.',
      'Âşık Paşa (ö. 1332) Garibnâme’yi Türkçe yazdı ve kimsenin bu dile bakmadığından yakındı. Türbesinin kapısı alışılmışın dışında, yandadır.',
      [
        [
          '“Türkçe de duyar”',
          { t: 1, h: 1, o: 1 },
          'Köylü yeniden başladı. Bu sefer uzun sürdü: öküz, kayınvalide, dizinin ağrısı. Mermer ısındı.',
        ],
        [
          'Mezara şathiye oku',
          ['dil', 8],
          { h: 2, k: 1, n: 1 },
          'İçeriden bir öksürük geldi, gülmeye benzer. Türbedar yemin etti: rüzgâr.',
          { k: 2 },
          'Türbedar süpürgeyle geldi. Kaçarken de kafiyeliydin.',
        ],
      ],
    );
    y(
      [6, 5],
      'kr_comlek',
      'Çömlekçinin parmağı',
      'Avanos’ta çömlekçi tekerleği ayağıyla çeviriyor, eli suda. “Her çömlekte bir hata bırakırım,” diyor, “nefes alsın diye.” Bir tanesi kusursuz çıkmış, raftan ona bakıyor, tedirgin.',
      '',
      [
        ['Kusursuz çömleği kulağına tut', { h: 2 }, 'Hiç ses yoktu. Bu kadar hiç olunca korktun, geri koydun.'],
        [
          'Kusursuzu kır, parçalarını paylaş',
          { o: 1, k: 1, T: 1 },
          'Çömlekçi derin bir nefes aldı. “Yirmi yıldır bekliyordum,” dedi.',
        ],
        [
          'Kendi yüzünü yap',
          ['cezbe', 7],
          { h: 2, A: 1 },
          'Kaş koymadın. Çömlekçi baktı: “Bitmiş mi?” “Hayır,” dedin. Rafa öyle koydu.',
          { k: 1 },
          'Tekerlek hızlıydı. Yüzün tabak oldu. İçinden çorba içtiler.',
        ],
      ],
    );
    p(
      'p_evran',
      ['Ahi Evran', { deri: '#c98a5e', sakal: '#4a3a34', cubbe: '#1f7a45' }],
      'Yılanla oturan',
      'Işık deri kokuyor. Bir adam, kucağında uyuyan koca bir yılan, elinde bir ayakkabı köselesi. “Herkes yılanı sorar,” diyor. “Kimse ayakkabıyı sormaz. Sen neyi sordun?”',
      'Ahi Evran (13. yy) Anadolu ahiliğinin kurucusu, dericilerin pîri kabul edilir. Adı ejderha, büyük yılan anlamındaki “evran”la birlikte anlatılır.',
      [
        ['“Kimin ayağına?”', { o: 3, h: 1 }, '“Hah,” dedi. “Yalın ayağa.” Yılan bir gözünü açıp seni gördü, onayladı.'],
        ['“Yılanı”', { h: 2, k: 1 }, '“O da çırak,” dedi. “Derisini her yıl kendi yüzüyor. Bizden iyi.”'],
        [
          'Ayağını uzat',
          ['cezbe', 7],
          { h: 3, n: 1 },
          'Ölçü aldı. “Sana ayakkabı olmaz,” dedi, “yol zaten ayağına göre.”',
          { h: 1, r: 1 },
          'Ayağın kirliydi. Yıkadı. Pirin eli serindi.',
        ],
      ],
    );
    p(
      'p_kadincik',
      ['Kadıncık Ana', { deri: '#e3b48c', cubbe: '#b5352a', tac: '#fdf6e8' }],
      'Eteği yıldızlı',
      'Bir kadın ışığın içinde etek silkeliyor. Un dökülüyor, un yere değmeden kuş oluyor. “Tarihi erkekler yazdı,” diyor, “hamuru sormadılar. Sen sor.”',
      'Kadıncık Ana (Fatma Bacı, Kutlu Melek adlarıyla da anılır) Hacı Bektaş’ın yolunu sürdüren kişi olarak anlatılır; Âşıkpaşazâde Bacıyân-ı Rûm’dan söz eder.',
      [
        [
          '“Hamur ne diyor?”',
          { h: 2, o: 2 },
          '“Beklesinler, diyor.” Kuşlardan biri omzuna kondu, omzunda ekmek kırıntısı kaldı.',
        ],
        [
          'Eteğin bir ucundan tut',
          ['cezbe', 7],
          { h: 4 },
          'İkiniz silkelediniz. Gökyüzü o gece daha kalabalıktı.',
          { h: 2 },
          'Uç elinde kaldı. Sofra bezi yaptın, küçüldükçe daha çok kişi oturdu.',
        ],
      ],
    );
    g(
      'kr_ana',
      'İki tacın arası',
      0,
      pir,
      'Aşçı baba kepçeyi uzatıyor. “İçeride iki söz var,” diyor. “Çelebiler ‘kan’ der, babalar ‘yol’ der. Bir gün kavga büyür. Git, bizden öncekilere sor: kadına, kayaya, ovaya. Ne derlerse kazana at.”',
      ['Kepçeyi al', '“Boş getirme,” dedi. “Dolu da getirme.”'],
      [
        ['Kadıncık Ana’nın evine uğra', { yer: 2 }],
        ['Delikli Taş’tan geç', { yer: 4 }],
        ['Malya ovasında dur', { yer: 10 }],
        ['Dergâhın kazanına dön', { yer: 0 }],
      ],
      'Kazan kaynıyor. İki sıra derviş bekliyor. Kepçede bir parmak hamur, bir taş tozu, bir avuç kemikli toprak.',
      [
        [
          'Üçünü de kazana at',
          { e: 'Yol lokması', h: 2, o: 1 },
          'Kimse tadını tarif edemedi. İki sıra da aynı kaptan yedi. Aşçı baba sana bezde bir lokma sardı: “Kapılarda göster.”',
        ],
        [
          '“Kan da yol da bu ovada yatıyor”',
          { g: 2, h: 2, is: 1 },
          'En arkada genç bir çelebi ayağa kalktı, adı Kalender’miş. Sana uzun uzun baktı. Bir gün bu bakış ordu olacak.',
        ],
        [
          'Kepçeyi iki tarafa birden uzat',
          { y: 2, t: 2 },
          'İki el aynı anda tuttu. Kepçe eğildi, çorba döküldü, herkes güldü.',
        ],
      ],
      {
        ana: 1,
        odul: 'Ankara yolu',
        n: 'Bektaşilikte Çelebiler ve Babagân kolları ayrımı bilinir. Hacı Bektaş soyundan sayılan Kalender Çelebi 1527’de büyük bir isyanın başına geçti ve Elbistan yakınında öldürüldü. Sahne kurmacadır.',
      },
    );
    g(
      'kr_zurna',
      'Kırılan zurna',
      17,
      davulcu,
      'Teber obasında bir zurna, ortasından kırık. “Dedemden,” diyor zurnacı. “Muhtesip dizinde kırdı. Âşık Paşa’nın türbesinde üç gece yatarsa sesi gelir derler, ama bizi türbeye sokmuyorlar.”',
      ['“Ben yatarım onun yerine”', 'Zurnayı beşik gibi kucağına koydu. “Geceleri ağlar,” dedi, “korkma.”'],
      [
        ['Zurnayı Âşık Paşa türbesine götür', { yer: 15 }],
        ['Obaya geri getir', { yer: [17, 20] }],
      ],
      'Zurna kucağında, kırığı kapanmamış. Ama üfleyince iki ses birden çıkıyor: biri zurnanın, biri kırığın.',
      [
        [
          'Tamir etme, böyle çal',
          { e: 'Teber davulu', h: 2, tp: 'abdal' },
          'Zurnacı dinledi, davulunu sana uzattı: “Bu ses için bir davul lazım, yanında dursun.”',
        ],
        [
          'Halkı çağır, türbeye hep beraber gidin',
          ['cesaret', 8],
          { o: 2, tp: 'abdal', e: 'Teber davulu', k: 1 },
          'Kapıcı bir kişiyi çevirebilirdi. Yetmiş kişiyi saydı, çekildi.',
          { s: 2, tp: 'abdal', e: 'Teber davulu' },
          'Kapı kapandı. Kapının önünde çaldınız. Âşık Paşa’nın kapısı zaten yandaydı, sesi oradan aldı.',
        ],
      ],
      { odul: 'Teber davulu' },
    );
    g(
      'kr_sed',
      'Ustasız şed',
      13,
      usta,
      'Dericiler loncasında bir kalfa var, elinden iyisi yok, ama ustası ölünce kimse kuşağını bağlamıyor. “Kadınmış,” diyorlar alçak sesle. Kalfa duyuyor, deriyi biraz daha sert geriyor.',
      [
        '“Kuşağı kim bağlar?”',
        '“Şahit lazım,” dedi yaşlı ahi. “Kadıncık Ana’nın evinden biri gelse, kimse ağzını açamaz.”',
      ],
      [
        ['Kadıncık Ana evinden bir bacı çağır', { yer: 2 }],
        ['Ahi Evran zaviyesine dön', { yer: 12 }],
      ],
      'Zaviyede sessizlik. Bacı önde, kalfa arkada. Kuşak ortada, kimse eline almıyor.',
      [
        [
          'Bir ucunu sen tut',
          { tp: 'ahi', e: 'Ahi şeddi', o: 1 },
          'Öbür ucunu bacı tuttu, üçüncü düğümü kalfa kendi attı. Eski kuşağını sana bıraktı.',
        ],
        [
          '“Deriye sorun, eli kadın eli miymiş”',
          ['dil', 8],
          { tp: 'ahi', e: 'Ahi şeddi', k: 1 },
          'Deriyi elden ele gezdirdiler. En yaşlı usta gözü kapalı okşadı: “Ustam yapmış,” dedi.',
          { tp: 'ahi', e: 'Ahi şeddi', h: 1 },
          'Tartışma üç gün sürdü. Kalfa o üç günde kırk deri bitirdi. Üçüncü gün sustular.',
        ],
      ],
      {
        odul: 'Ahi şeddi',
        n: 'Bacıyân-ı Rûm’un ahilikle ilişkisi tartışmalıdır; 15. yüzyıl Ankara kayıtlarında kadınlara “ahi” denmesine rastlanır. Olay kurmacadır.',
      },
    );
  });

  // ANKARA
  R('ankara', (o, y, p, g) => {
    o(
      'ankara_var',
      'Tezgâh sesi',
      'Şehri görmeden duydun: tak, tak, tak. Yüzlerce tezgâh aynı anda. Hisar yukarıda, ses aşağıda. Bir keçi yanından geçiyor, ipekten daha parlak. “Bizim buralarda keçiler giyinik, insanlar çıplaktır,” diyor çoban.',
      '16. yüzyıl Ankara’sı tiftikten dokunan sof kumaşıyla ünlüydü; şehirde altı yüzden çok sof tezgâhından söz edilir.',
      [
        [
          'Yürüyüşünü tezgâhlara uydur',
          { h: 2, o: 1 },
          'Tak, tak. Hisar kapısına vardığında şehir senin adımlarınla dokunuyordu.',
        ],
        ['Keçiye selam ver', { k: 1, h: 1, r: 1 }, 'Selamı aldı. Çoban da, biraz geç.'],
      ],
    );
    o(
      'an_cubuk',
      'Kafesin yeri',
      'Çubuk ovasında bir çoban taş yığınını gösteriyor. “Burada bir padişahı kafese koymuşlar,” diyor. “Başka biri başka bir şey anlatır, ama kafes her anlatışta var.” Yığının içi boş, demir pası kokuyor.',
      '1402 Ankara Savaşı’nda Yıldırım Bayezid Timur’a esir düştü. Demir kafes hikâyesi yaygındır, gerçekliği tartışmalıdır.',
      [
        [
          'İçine gir, padişah gibi otur',
          { k: 2, h: 2 },
          'Çoban eğildi. Koyunlar eğilmedi. İçeriden bakınca dışarısı kafesti.',
        ],
        [
          '“Kafesi yapan demirci neredeymiş?”',
          { o: 2, D: 2 },
          'Çoban ilk kez düşündü. Bir ay sonra hikâyeye bir demirci girdi, padişah çıktı.',
        ],
      ],
    );
    o(
      'an_ayas',
      'Hapisteki sessizlik',
      'Ayaş’ta bir kapı, kapıda sıradan bir adam. Ne tacı var ne hırkası. “Şeyhim Kütahya’da kalede,” diyor. “Suçu, suçsuz görünmek. Taç giyse bırakacaklardı.” Bünyâmin’in dervişiymiş.',
      'Bayramî Melâmîlerinden Bünyâmin Ayâşî’nin Kütahya kalesinde hapsedildiği Melâmî kaynaklarında anlatılır. Ölüm tarihi tartışmalıdır, 1520 verenler vardır. Bu Melâmîler özel kıyafet giymez, zikirlerini belli etmezdi.',
      [
        [
          '“Ben de tam tersini giydim, aynı yerdeyim”',
          ['dil', 8],
          { h: 3, s: -2 },
          'Güldü. “Sen çıplaklığını giymişsin,” dedi. İkiniz de haklıydınız, ikiniz de üşüyordunuz.',
          { h: 1 },
          '“Belli,” dedi. Bunu nasıl söylediğini anlamadın. Melâmîlerin işi zaten o.',
        ],
        [
          'Çerağını söndür, onunla sessiz otur',
          { h: 3, t: 1 },
          'Hiçbir şey olmadı. Bir saat boyunca hiçbir şey olmadı. Kalktığında başka biriydin.',
        ],
        ['Kaleye mektup taşımayı öner', { g: 1, s: 1, y: 1 }, '“Okudu bile,” dedi. Elinde kâğıt yoktu.'],
      ],
    );
    o(
      'an_ahi',
      'Arslanlı kapı',
      'Direkleri ağaçtan bir cami, duvarında taştan bir arslan. Ahi Şerafeddin’in yeri. Yaşlı ahi arslanın yelesini okşuyor. “Eskiden şehri biz idare ederdik,” diyor. “Şimdi sofun enini idare ediyoruz.”',
      'Ahi Şerafeddin (Arslanhane) Camii 1289-90 tarihlidir. Ankara ahileri 13-14. yüzyılda şehirde söz sahibiydi; 16. yüzyılda ahilik esnaf teşkilatına dönüşmekteydi.',
      [
        [
          '“Enden başla, boyu gelir”',
          ['dil', 8],
          { tp: 'ahi', o: 3 },
          'O akşam sofun eni bir parmak genişledi. Vergi enine göre alınmıyordu. Şehir bir kış bunu yedi.',
          { tp: 'ahi', h: 1 },
          '“Genç konuşması,” dedi. Sonra yeleyi okşamayı bıraktı, düşündü.',
        ],
        [
          'Arslanın ağzına ekmek koy',
          { h: 2, k: 1, tp: 'ahi' },
          'Sabah ekmek yoktu. Çocuklar yemiş. Arslan memnun görünüyordu.',
        ],
        [
          'Direklerden birine yaslan, uyu',
          { h: 2, r: 1 },
          'Ağaç hâlâ ormanda sanıyordu kendini. Rüzgâr sesiyle uyudun.',
        ],
      ],
    );
    y(
      [21, 20, 23],
      'an_sof',
      'İplik borcu',
      'Bentderesi’nde kadınlar sofu yıkıyor, su mora dönmüş. Biri: “İpliği bezirgân verir, kumaşı o alır, fiyatı o söyler,” diyor. “Bana yalnız parmaklarım kalıyor. Onlar da mor.”',
      'Ankara’da kadınlar evlerinde ücret karşılığı tiftik eğirirdi. Konuşma kurmacadır.',
      [
        [
          'Eğirmeyi öğren, bütün gün eğir',
          { o: 2, G: 1, tp: 'ahi' },
          'İpliğin kalındı, düğümlüydü. “Bunu bezirgâna satalım,” dediler, “hak ettiği bu.”',
        ],
        [
          'Kumaşı üç gün satmayın',
          ['dil', 9],
          { o: 3, tp: 'ahi', is: 1 },
          'Üç gün tezgâh sustu. Şehir ilk kez keçileri duydu. Dördüncü gün bezirgân iki akçe fazla verdi, sesi kısıktı.',
          { r: -1, o: 1, tp: 'ahi' },
          'İki gün dayandılar. “İki de öğrenilir,” dedi en yaşlısı.',
        ],
        ['Ellerini mora batır', { h: 1, k: 1 }, 'Bir ay mor elle dolaştın. Görenler selamı elden aldı.'],
      ],
    );
    y(
      [14, 16],
      'an_lonca',
      'Narh',
      'Bedestende muhtesip ekmeği tartıyor, eksik geliyor, fırıncıyı kulağından çiviyorlar. Çivileyen de fırıncının kardeşi, o da görevli. Kalabalık bakıyor. Un pahalı, kimse unu tartmıyor.',
      'Narh, malların resmî fiyatıdır; muhtesip denetlerdi. Kulağından kapıya çivileme cezası seyyahlarca ve kanunnamelerde anılır.',
      [
        [
          'Kendi kulağını da kapıya daya',
          ['cesaret', 8],
          { g: 1, k: 2, o: 1 },
          '“Benimki de eksik,” dedin. Kalabalıktan üç kişi daha geldi. Muhtesipte o kadar çivi yoktu.',
          { s: 2, k: 1 },
          'Çiviledi. Az. Küpe deliğin oradaydı zaten.',
        ],
        [
          'Un ambarını tarttır',
          { o: 2, s: 1, tp: 'ahi' },
          'Ambarcı bezirgânın kantarı da eksikmiş. Çivi bulunamadı birden.',
        ],
      ],
    );
    y(
      [14, 9, 10],
      'an_roman',
      'Kalaycı ateşi',
      'At pazarının dışında Roman çadırları, körük nefes alıyor. Bakır kap ateşte kararıyor, sonra bir sihirle ayna gibi parlıyor. “Senin gibi,” diyor kalaycı kadın. “Önce kazınır, sonra parlar.”',
      'Osmanlı belgelerinde “Kıptî” diye anılan Roman toplulukları demircilik, kalaycılık, ayıcılık ve müzikle geçinirdi. Kişiler kurmacadır.',
      [
        ['Körüğü bas', { tp: 'roman', o: 1, A: 1 }, 'Kolun ertesi gün yoktu. Kapların hepsinde yüzün vardı.'],
        [
          '“Beni de kalayla”',
          ['cezbe', 7],
          { tp: 'roman', h: 2, k: 1 },
          'Alnına bir parmak kalay sürdü. Üç gün boyunca konuştuğun herkes sana bakarken kendini gördü.',
          { tp: 'roman', k: 2 },
          'Kaşın olsaydı yanacaktı. Yoktu, alnın yandı biraz.',
        ],
        [
          'Pazar bekçisi gelince çadırı sırtla',
          { tp: 'roman', s: 1, g: 2, y: 1 },
          '“Çadır yok,” dedin. Vardı, sırtındaydı. Bekçi yasayı düşündü, yasada sırttaki çadır yoktu.',
        ],
      ],
    );
    y(
      [18],
      'an_bayram',
      'Tapınağın komşusu',
      'Hacı Bayram’ın kapısı eski bir tapınağın duvarına yaslanmış. Bir taşta Latince sıra sıra yazı, öbüründe bir çocuğun kazıdığı kaz resmi. Türbedar: “Hepsi komşu,” diyor. “Kavga ettiklerini duymadık.”',
      'Hacı Bayram Camii, Augustus Tapınağı’na bitişiktir. Tapınağın duvarında İmparator Augustus’un yaptıklarını anlatan yazıt vardır.',
      [
        [
          'İmparatorun yazısını dilsiz birine oku',
          { h: 2, k: 1 },
          'Uzun uzun dinledi. “Ben yaptım, ben yaptım, ben yaptım,” dedin. Özeti buydu, anladı.',
        ],
        [
          'Kazın yanına bir ördek çiz',
          ['cezbe', 7],
          { h: 2, n: 1 },
          'Sabah ördeğin arkasında yavrular vardı. Senin elin değildi, taşın eliydi.',
          { h: 1 },
          'Ördeğe benzemedi. Türbedar “imparator” sandı.',
        ],
      ],
    );
    y(
      [15, 2],
      'an_hisar',
      'Ters duvar',
      'Hisar duvarında eski heykeller baş aşağı duruyor. “Acele yapılmış,” diyor bekçi. “Ya da ters bilerek kondu, çok ağır bakıyorlarmış.”',
      'Ankara Hisarı’nın surlarında Roma devrinden devşirme taşlar ve ters duran kabartmalar görülür.',
      [
        [
          'Amuda kalk, göz göze gel',
          ['cesaret', 7],
          { h: 2, k: 2 },
          'Ters dönünce düzgündü. Yüz yıllardır ilk kez biri selam verdi ona.',
          { k: 1, r: -1 },
          'Düştün. Heykel ilk kez gülümsedi, sana göre ağladı.',
        ],
        ['Bekçiye “hangimiz ters?” diye sor', { h: 1, s: -1 }, 'O gece bekçi nöbeti surun dış yüzünde tuttu.'],
      ],
    );
    y(
      [8, 5],
      'an_karasar',
      'Kapalı pencereler',
      'Karaşar’da cem günü. Pencerelere keçe asılmış, gözcü damda. İçeriden bir ağızdan bir ses. Seni kapıda durduruyorlar: “Kimin talibisin?”',
      '',
      [
        [
          '“Kapının”',
          ['cezbe', 8],
          { h: 3, y: 1 },
          'Gözcü düşündü, kapıyı araladı: “Kapı içeri buyursun.”',
          { h: 1, k: 1 },
          '“Kapı dışarıda kalır,” dediler. Doğruydu. Dışarıda dinledin, keçe sıcaktı.',
        ],
        [
          'Damdaki gözcünün yerine geç, o girsin',
          { o: 1, y: 1, G: 1 },
          'Yıllardır ilk kez içeriden duydu. Sen yıldızlarla nöbet tuttun, gelen olmadı.',
        ],
      ],
    );
    p(
      'p_bayram',
      ['Hacı Bayram-ı Velî', { deri: '#e3b48c', sakal: '#f1ece2', cubbe: '#6b4630', tac: '#fdf6e8' }],
      'Burçak yolan',
      'Işık bir tarlada. Yaşlı bir adam eğilmiş burçak yoluyor, arkasında hiç bitmeyen bir sıra. “Vergi memuru müritlerimi saydı,” diyor. “Hepsi müridim olunca vergi kalmadı. Kaç gerçek müridim var dersin?”',
      'Hacı Bayram-ı Velî (ö. 1430) müritlerine burçak ektirir, çalışarak geçinmelerini isterdi. Vergi bağışıklığı yüzünden mürit sayısı sorulunca onları çadırda sınadığı, yalnız bir buçuk kişi çıktığı anlatılır.',
      [
        [
          '“Bir buçuk”',
          { h: 3, t: 1 },
          '“Buçuğu kadındı, tam saydırmadılar,” dedi. Doğruldu, beli çıtırdadı, sonsuzluk çıtırdadı.',
        ],
        [
          'Yanında burçak yol',
          { o: 3, h: 1 },
          'Güneş üç kere battı. Her batışta “bir sıra daha” dedi. Ellerin başka bir dil öğrendi.',
        ],
        [
          '“Vergiyi tarlaya gömelim”',
          ['dil', 7],
          { g: 2, h: 2 },
          '“Ekersen çıkar,” dedi. Güldünüz. Gerçekten çıkıyordu, her güz.',
          { h: 1 },
          '“Sen de saydın,” dedi üzgün. Saymamıştın, sayacaktın.',
        ],
      ],
    );
    g(
      'an_ana',
      'Üç mühür, bir boşluk',
      0,
      yasli,
      'Hüseyin Gazi’nin tepesinde rüzgâr yazı okuyor. Şeyh: “Aşağıdaki şehirde herkes mühür basar,” diyor. “Lonca, kadı, bezirgân. Bana mühürsüz üç söz getir: bir ovadan, bir ahiden, bir hapisten.”',
      ['“Yazmadan getiririm”', '“Yazarsan mühürlerler,” dedi. Rüzgâr sayfayı çevirdi.'],
      [
        ['Çubuk ovasında kafesin yerine bak', { yer: 4 }],
        ['Arslanlı kapıda ahiyi dinle', { yer: 17 }],
        ['Ayaş’ta Melâmî’yle otur', { yer: 11 }],
        ['Hüseyin Gazi tekkesine dön', { yer: 0 }],
      ],
      'Tepede rüzgâr durdu. Şeyh bekliyor. Üç söz ağzında, biri demir tadında, biri ekmek, biri hiç.',
      [
        [
          'Üçünü rüzgâra söyle',
          { h: 3, n: 1 },
          'Rüzgâr aldı, bozkıra götürdü. Seyitgazi’de biri başını kaldırmış, sonra öğrendin.',
        ],
        [
          '“Hiçbiri senin değil, benim de değil”',
          { e: 'Sof hırka', s: -2, h: 1 },
          '“İşte mühürsüz söz,” dedi. Sırtındaki sofu çıkarıp sana verdi: “Seni bezirgân sansınlar, yol uzun.”',
        ],
        [
          'Şehre in, çarşıda bağır',
          ['cesaret', 9],
          { o: 3, g: 2, k: 1, tp: 'ahi' },
          'Tezgâhlar bir an durdu, sonra yeni bir vuruşla başladı. Kimse öğretmedi, hepsi aynı vuruştu.',
          { o: 1, s: 2 },
          'Muhtesip sesin enini ölçtü, fazla buldu. Yine de duyan duydu.',
        ],
      ],
      { ana: 1, odul: 'Seyitgazi yolu' },
    );
    g(
      'an_keci',
      'Çıplak keçi',
      23,
      coban,
      'Çoban ağlamaklı: “En iyi keçimi erken kırktılar, bezirgân acele etti. Don var, ölecek. Karaşar’da bir ebe var, hayvan için de dokur. İpliği ben getirdim, yolu sen götür.”',
      ['İpliği al', 'Keçi sana baktı. İkiniz de çıplaktınız, bunu fark etti.'],
      [
        ['İpliği Karaşar’a götür', { yer: 8 }],
        ['Yeleği ağıla getir', { yer: 23 }],
      ],
      'Yelek hazır, keçinin kendi tüyünden. Keçi titriyor. Bezirgân ağılın kapısında: “Bu kumaş benim,” diyor.',
      [
        [
          'Yeleği keçiye giydir, “gel al” de',
          { o: 2, G: 1, A: 2 },
          'Bezirgân keçiye uzandı. Keçi ona uzandı. Keçinin boynuzu vardı.',
        ],
        [
          '“Borcu keçi ödesin, her bahar”',
          ['dil', 8],
          { o: 1, A: 3, tp: 'ahi' },
          'Senet keçinin adına yazıldı. Bezirgân her bahar ondan izin istiyor.',
          { A: 1, h: 1 },
          'Bezirgân anlamadı, ama şahit çoktu. Gitti.',
        ],
      ],
      { odul: 'Adak, ortaklık' },
    );
    g(
      'an_korukcu',
      'Sönen körük',
      14,
      demirci,
      'Roman demirci: “Körüğümüzü bekçi aldı,” diyor. “Şehir içinde ateş yasakmış. Ama kadı atını bize nallatıyor.” Gülüyor, gözü gülmüyor. “Kadıya de ki at yalın ayak kaldı.”',
      ['“Kadıya söylerim, ata da”', '“Önce ata söyle,” dedi. “O daha adil.”'],
      [
        ['Ankara kadısına git', { yer: 19 }],
        ['Haberi At pazarına götür', { yer: 14 }],
      ],
      'Kadının atı nalsız kalınca kadı yürüyerek gelmiş, çamur içinde. Körük yerinde. Demirci sana bakıyor: “Ne dedin ona?”',
      [
        [
          '“Hiç. At söyledi”',
          { tp: 'roman', h: 2, D: 2 },
          'Obanın yarısı buna inandı. Öbür yarısı zaten atı tanıyordu.',
        ],
        [
          '“Yürümeyi öğrettim”',
          { tp: 'roman', g: 1, e: 'Usta çekici' },
          'Çekici eline verdi: “Sen de bizden sayıl, ama kimseye söyleme. İkimiz için de iyi olmaz.”',
        ],
      ],
      { odul: 'Romanların dostluğu', n: 'Kişiler ve olay kurmacadır.' },
    );
  });

  // SEYİTGAZİ
  R('seyitgazi', (o, y, p, g) => {
    o(
      'seyitgazi_var',
      'Bütün kaşsızlar',
      'Tepede kurşun kubbeler. Yokuşta bir adam iniyor, kaşı yok. Arkasından bir tane daha. Sonra yirmi. Hepsi sana bakmadan selam veriyor. Yolda ilk kez kimse dönüp bakmadı. Bu, tuhaf bir yalnızlık.',
      'Seyyid Gazi Tekkesi, Rum abdallarının ve kalenderilerin Anadolu’daki en önemli merkeziydi. Âşık Çelebi ve Latîfî gibi yazarlar da öyle anar.',
      [
        ['Kalabalığa karış, kaybol', { h: 3 }, 'Bir ayna arandın, bulamadın. Gerek yoktu, her yer aynaydı.'],
        ['Kaşını kömürle çiz', { k: 2, h: 1, n: 1 }, 'Bütün tekke sana baktı. Melamet işte burada da işe yaradı.'],
      ],
    );
    o(
      'sg_suca',
      'Sultan Varlığı',
      'Aslanbey’de kesme taştan türbe, yeni yapılmış, hâlâ harç kokuyor. Türbedar bir çomak uzatıyor: “Baba Şücâ’nın çomağı. Bununla kendi kafana vur, başkasınınkine vurma kolaylığı geçer.”',
      'Şücâeddin Velî 15. yüzyılda yaşamış bir Kalenderî şeyhidir. Külliyesi 16. yüzyılın ilk çeyreğine tarihlenir. Vâhidî, abdalların yanlarında “Baba Şücâ çomağı” taşıdığını yazar.',
      [
        [
          'Vur',
          ['cesaret', 8],
          { h: 3, g: 1, tp: 'isik' },
          'Yıldızlar gördün, on iki tane, düzenli. Türbedar saydı, onayladı.',
          { h: 1, r: -1, tp: 'isik' },
          'Fazla vurdun. İki gün herkese “sen kimsin” dedin. En doğru soruydu.',
        ],
        [
          'Çomağı ikiye böl, birini ona ver',
          { tp: 'isik', h: 2 },
          '“Bölününce iki çomak olur,” dedi. “Benlik de öyle, dikkat et.”',
        ],
      ],
    );
    o(
      'sg_uryan',
      'Kapısız oda',
      'Yazıdere’de tek göz bir yapı. Üryan Baba’nınmış. İçinde hiçbir şey yok, bunu özenle korumuşlar. Bekçi her sabah boşluğu süpürüyor.',
      'Seyitgazi’nin Yazıdere köyündeki Üryan Baba Türbesi ve Zaviyesi 15-16. yüzyıldan kalmadır; adı “çıplak” demektir.',
      [
        [
          'Üstündekilerden birini bırakmadan çık',
          { h: 2, k: 1 },
          '“Bir şey unutmadın mı?” dedi bekçi. “Hayır,” dedin. İkiniz de unuttuğunuzu biliyordunuz.',
        ],
        [
          'Nen varsa bırak, içeride otur',
          { A: -3, K: -3, T: -3, D: -3, h: 5 },
          'Boşluk ilk kez dolu hissetti. Çıktığında heyben yoktu, ağırlığını hatırlayamadın.',
        ],
        [
          'Süpürgeyi al',
          { t: 2, h: 1, tp: 'isik' },
          'Boşluk ince tozlu bir şey. Akşama kadar süpürdün, dışarısı temizlendi.',
        ],
      ],
    );
    o(
      'sg_midas',
      'Kulağı uzun kral',
      'Kayaya bir ev yüzü oyulmuş. Kapısı kaya, ardı kaya. Üstünde kimsenin okuyamadığı harfler. Çoban: “Kulağı eşek gibi bir kralmış,” diyor. “Berberi bu sırrı kuyuya söylemiş, kamışlar yaymış. O yüzden biz de sır saklamıyoruz, yorulmayalım diye.”',
      'Yazılıkaya’daki Midas Anıtı MÖ 8-6. yüzyıl arasına verilen bir Frig kaya cephesidir, üstünde Frigce yazı vardır. Eşek kulağı hikâyesi Yunan kaynaklıdır.',
      [
        [
          'Kapıyı çal',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Bir ses geldi, taşın kalınlığından. Dili yoktu ama sıcaktı: “Ana.”',
          { h: 1 },
          'Elin acıdı. Çoban: “Beni de içeri almadı,” dedi.',
        ],
        [
          'Harfleri yüzünde ara',
          { h: 2, t: 1, k: 1 },
          'Gözün bir harf, burnun bir harf. Çoban okudu: “Okunmuyor,” dedi. Hurufiler buna iltifat der.',
        ],
        ['Sırrını kayaya söyle', { da: -2, s: 1, h: 1 }, 'Bir hafta sonra Kütahya’da duydun, kendi sesinle.'],
      ],
    );
    o(
      'sg_kutahya',
      'Boş hücre',
      'Kütahya kalesinde muhafız sana bir hücre gösteriyor: temiz, süpürülmüş, boş. “Bu kimin?” diyorsun. “Sizin,” diyor. “Hepinizin. Daha emir gelmedi, hazır etmemizi istediler.” Tarih duvara yazılmış, silinmiş.',
      'Kanunî’nin İran seferinden dönüşünden sonra, 1556-58 arasında Seyyid Gazi abdallardan temizletildi, bir kısmı Kütahya kalesinde hapsedildi. 1572’den sonra bazı tavizlerle geri dönmeye başladılar. Oyunun geçtiği yıllarda bu henüz olmamıştır.',
      [
        [
          'İçeri gir, duvara bir kapı çiz',
          ['cezbe', 8],
          { h: 3, tp: 'isik' },
          'Kırk yıl sonra o hücreye konanlar çizgiyi bulacak, birinin parmağı kulpu tutacak.',
          { h: 1, s: 2 },
          'Muhafız kapıyı kapattı, şaka olsun diye. Şaka akşama kadar sürdü.',
        ],
        [
          'Muhafıza kendi adını sor',
          ['dil', 8],
          { o: 1, s: -2, tp: 'isik' },
          'Uzun zamandır soran olmamış. Söylerken sesi çatladı. Kilidi yağlamayı bıraktı o günden sonra.',
          { s: 1 },
          '“Muhafız,” dedi. Sahiden unutmuş.',
        ],
        [
          'Koş, dergâha haber ver',
          { g: 2, is: 1, tp: 'isik' },
          'Pir güldü: “Kırk yıl var,” dedi. “Kırk yılda çok ekmek pişer.” Ama o gece kapıya iki nöbetçi koydu.',
        ],
      ],
    );
    y(
      [23, 0],
      'sg_mahya',
      'Mahya',
      'Güz. Tepede ateşler, kazanlar, kudüm, nefir. Üç günde üç bin abdal. Kollarında yanık yaraları, dövme zülfikarlar. Baş dede soruyor: “Bu yıl ne getirdin?” Herkes başından geçeni anlatmak zorunda.',
      'Abdalların her yıl Seyyid Gazi’de toplanıp şenlik yaptığını, tef ve kudüm çaldıklarını Avrupalı seyyahlar da yazar; toplantıya “mahya” denir. Gezenlerin orada gördüklerini anlattığı aktarılır.',
      [
        [
          'Yolda gördüğün her şeyi anlat',
          ['dil', 8],
          { tp: 'isik', h: 2, y: 1 },
          'Üç gün sürdü. Yalan söylemedin, kimse inanmadı, herkes ağladı.',
          { tp: 'isik', h: 1 },
          'Uyuyakaldılar. Biri uykusunda devamını anlattı, daha güzeldi.',
        ],
        [
          '“Hiç”',
          { h: 3, k: 1 },
          'Üç bin kişi sustu. Baş dede ayağa kalktı, yerini gösterdi. Oturmadın, bu da doğruydu.',
        ],
        [
          'Kazanların başına geç',
          { o: 2, r: 3, tp: 'isik' },
          'Üç bin çanak. Son çanak boş kaldı, seninki. Üç bin kişi birer kaşık koydu.',
        ],
      ],
    );
    y(
      [2, 7, 21],
      'sg_yetim',
      'Seyyid’in yetimleri',
      'Üç genç derviş yol ortasında halka kurmuş, köylüden peynir istiyor. “Biz Seyyid Ocağı’nın yetimiyiz,” diyorlar. Köylü: “Benim de yedi yetimim var,” diyor, “onların ocağı yok.”',
      'Vâhidî, 1522’de tamamladığı eserinde Rum abdallarını “Seyyid Ocağının yetimi” olarak konuşturur.',
      [
        [
          'Gençleri tarlaya sok',
          { o: 3, tp: 'isik' },
          'Akşama kadar çapaladılar. Peynir kendiliğinden geldi, yedi yetimle birlikte.',
        ],
        [
          '“Yetim yetimden istemez”',
          ['dil', 7],
          { h: 2, tp: 'isik', G: 1 },
          'Gençlerden biri keşkülünü köylünün çocuğuna verdi. İçinde yarım peynir vardı, zaten kendilerininmiş.',
          { k: 1 },
          '“Sen de istiyorsun,” dediler. Haklıydılar.',
        ],
      ],
    );
    y(
      [20, 19],
      'sg_hashas',
      'Beyaz tarla',
      'Haşhaş çiçek açmış, tarla uyuyor gibi. Toplayan kadınlar başlarını bağlamış, sallanarak yürüyor. “Sipahi sütünü alır, bize ağrısı kalır,” diyor biri.',
      'Afyonkarahisar çevresi eskiden beri haşhaş yetiştirilen bir bölgedir. Konuşma kurmacadır.',
      [
        [
          'Kozaları çizme, tohumundan çörek yapın',
          { o: 2, r: 2, G: 1 },
          'Sipahi boş kozaları saydı, dolu sandı. O kış köyün çöreği vardı.',
        ],
        [
          'Tarlanın ortasına uzan',
          ['cezbe', 8],
          { h: 3 },
          'Gökyüzü üstüne örtüldü. Kendi nefesini başka birinin sandın, ona iyi davrandın.',
          { h: 1, r: -2 },
          'İki gün uyudun. Üstünde bir kadın yazması vardı, bir de karınca yuvası.',
        ],
      ],
    );
    y(
      [16],
      'sg_yunus',
      'Eğri odunsuz ocak',
      'Sarıköy’de bir mezar, taşı devrik. Yanında bir demet odun, hepsi dümdüz. “Kırk yıl eğri odun getirmemiş,” diyor köylü. “Biz de getiremez olduk. Eğriler dağda kaldı, yazık.”',
      'Yunus Emre’nin Tapduk’un dergâhına kırk yıl eğri odun taşımadığı anlatılır. Birçok yerde mezarı olduğu söylenir; Sarıköy (bugün Mihalıççık) bunların en tanınmışlarındandır.',
      [
        [
          'Dağdan eğri bir odun getir, ocağa koy',
          { h: 3, k: 1 },
          'En uzun o yandı. Mezar taşı biraz doğruldu, sen gidince köylü fark etti.',
        ],
        [
          'Düz odunu dizine koyup dinle',
          ['dil', 7],
          { h: 2, t: 1 },
          'İçinde bir ağaç hâlâ “niye?” diyordu. Kırk yılın sorusuydu.',
          { h: 1 },
          'Kıymık battı. Bu da bir harf.',
        ],
      ],
    );
    y(
      [9, 22, 18],
      'sg_ulak',
      'Şikâyet arzı',
      'Yolda bir ulak, çantasında kadının arzı. Okuyor, sıkılmış: “Işıklar namaz kılmaz, oruç tutmaz, tekkede saz çalar, gelene geçene ekmek verirler.” Durup soruyor: “Son cümle niye suç?”',
      'Seyyid Gazi ışıkları hakkında 16. yüzyıl boyunca kadıların şikâyet yazıları gönderdiği bilinir. Bu ulak kurmacadır.',
      [
        [
          '“Bedava veriyorlar da ondan”',
          ['dil', 8],
          { o: 2, tf: -2 },
          'Ulak son cümleyi kesip ağzına attı. “Ekmek kısmı benden,” dedi.',
          { tf: 1, o: 1 },
          'Düşündü, haklı buldu, daha hızlı sürdü.',
        ],
        [
          'Arzın altına adını ekle',
          { k: 1, s: 1, g: 2, h: 2 },
          '“Bunu da yazın,” dedin. İstanbul’da bir kâtip adını temize çekti, eli titredi.',
        ],
      ],
    );
    p(
      'p_battal',
      ['Seyyid Battal Gazi', { deri: '#d59a6c', biyik: 1, tac: '#1f7a45', cubbe: '#8e1d16' }],
      'Atının üstünde uyuyan',
      'Işık at teri kokuyor. Koca bir adam, atının boynuna yatmış. “Üç yüz destanda beni öldürdüler,” diyor, “hiçbirinde uyutmadılar. Biraz sus da uyuyayım.”',
      'Battal Gazi, 8. yüzyılda Bizans’a karşı savaşmış bir Emevî komutanının destanlaşmış adıdır. Mezarının Seyitgazi’de olduğuna inanılır; tekke onun adına kuruldu.',
      [
        ['Sus, atını tut', { h: 3 }, 'Uzun uyudu. Uyanınca “destana girdin,” dedi. “Susan kişi diye.”'],
        ['“Kılıcını ver, sen uyu”', { g: 3, h: 1 }, 'Kılıcı kaldıramadın. “Ben de,” dedi, uykusunda gülerek.'],
        [
          'Yanına uzan',
          ['cezbe', 7],
          { h: 3, n: 1 },
          'At ikinizi de taşıdı. Nereye gittiğini at biliyordu, söylemedi.',
          { h: 1, k: 1 },
          'At huylandı. Yerden de aynı gök görünüyor.',
        ],
      ],
    );
    p(
      'p_suca',
      ['Şücâeddin Velî', { deri: '#dda277', post: 1 }],
      'Yazın kürklü',
      'Temmuz ışığında sırtında kalın kürk, ayağı çıplak bir adam. “Kışın çıkarırım bunu,” diyor. “Bedenime kim olduğunu her mevsim sorarım, cevabı değişiyor. Sen bugün ne giydin?”',
      'Şücâeddin Velî’nin velâyetnâmesi onu dağlarda, mağaralarda yaşayan, alışılmışın dışında bir derviş olarak anlatır. Kürk sahnesi oyunun hayalidir.',
      [
        [
          '“Seni”',
          ['cezbe', 8],
          { h: 4, k: 1 },
          'Kürk senin sırtındaydı, o üşüdü, güldü.',
          { h: 2 },
          '“Bol gelmiş,” dedi. Haklıydı.',
        ],
        ['“Yolu”', { h: 2, n: 1 }, '“Yamalı yerinden belli,” dedi, dizindeki yarayı öptü.'],
      ],
    );
    g(
      'sg_ana',
      'Mahyanın üç ateşi',
      0,
      pir,
      'Baş dede üç sönük meşale veriyor. “Mahya üç ateşle açılır,” diyor. “Biri babanın çomağından, biri kaybolan kralın kapısından, biri daha yakılmamış hücreden. Ateş getirme, ateşin yerini getir.”',
      ['Meşaleleri al', '“Islanırsa üzülme,” dedi. “Islak meşale daha çok hatırlar.”'],
      [
        ['Şücâeddin Veli’nin çomağına uğra', { yer: 3 }],
        ['Yazılıkaya’nın kapısını çal', { yer: 6 }],
        ['Kütahya kalesinde boş hücreye bak', { yer: 10 }],
        ['Seyyid Gazi dergâhına dön', { yer: 0 }],
      ],
      'Tepe kalabalık. Üç meşale hâlâ sönük. Baş dede eğiliyor, birine üflüyor. Üçü birden yanıyor, üç ayrı renkte.',
      [
        [
          'İlk ateşi en genç dervişe ver',
          { y: 2, h: 2, tp: 'isik' },
          'Eli yandı, bırakmadı. “Kırk yıl sonra,” dedi, “hücrede bununla ısınacağım.” Nereden bildiğini sormadın.',
        ],
        [
          'Üçünü birleştir',
          { e: 'Kudüm', h: 3 },
          'Renkler karıştı, beyaz oldu. Biri kudümünü önüne koydu: “Bu beyazı ancak bu taşır.”',
        ],
        [
          'Meşaleyi köylere götür',
          { o: 3, is: 1, G: 1 },
          'O gece Porsuk’tan Sakarya’ya kadar her ocak aynı ateşten yandı. Devlet yangın sandı.',
        ],
      ],
      { ana: 1, odul: 'Elmalı yolu' },
    );
    g(
      'sg_kudum',
      'Sağır kudümcü',
      2,
      yasli,
      'Aslanbey’de yaşlı kudümcü artık duymuyor. “Vuruyorum, yer sallanıyor, ama ses kimde kalıyor bilmiyorum,” diyor. “Eskişehir’in sıcak suyunda bir taş var, sesi tutarmış. Getir, avucuma koy.”',
      ['“Getiririm” diye toprağa vur', 'Ayağıyla duydu, başını salladı.'],
      [
        ['Eskişehir ılıcasından taşı al', { yer: 13 }],
        ['Taşı Aslanbey’e getir', { yer: 2 }],
      ],
      'Taş hâlâ ılık. Yaşlı adam avucuna alıyor, öbür eliyle kudüme vuruyor. Taş titriyor. Yüzü değişiyor.',
      [
        [
          'Sen vur, o dinlesin',
          { h: 3, tp: 'isik' },
          'Avucuyla duydu, sonra dizinden, sonra dişlerinden. “Demek böyleymişim,” dedi.',
        ],
        [
          'Taşı kudümün içine koy',
          { e: 'Kudüm', tp: 'isik' },
          'O günden sonra çalan da duydu, çalmayan da. Kudümünü sana verdi: “Bana taş yeter.”',
        ],
      ],
      { odul: 'Kudüm' },
    );
    g(
      'sg_cini',
      'Mavi bir kap',
      11,
      usta,
      'Kütahyalı çinici bir tabak yapmış, ortasında kaşsız bir yüz. “Bu yüzü rüyamda gördüm,” diyor. “Sahibini arıyorum. Üryan Baba’ya bırak, sahibi oraya gelir.” Sana bakıyor, tabağa bakıyor, bir şey demiyor.',
      ['Tabağı al, bir şey söyleme', 'Bezle sararken yüz sana göz kırptı, sır öyle akmış.'],
      [['Tabağı Üryan Baba’ya bırak', { yer: 4 }]],
      'Boş odanın ortasına tabağı koyuyorsun. Boşluk rahatsız oluyor. Bekçi süpürgesiyle geliyor.',
      [
        [
          'Tabağı bırak, çık',
          { h: 3, k: 1 },
          'Bir ay sonra odada tabak yoktu, duvarda bir mavilik vardı. Bekçi onu da süpürüyor.',
        ],
        [
          'İçine su koy, kuşlara bırak',
          { o: 1, h: 2, G: 1 },
          'Yüz suyun altında kaldı, her içen kuş ona bir kaş çizdi, uçtu.',
        ],
        [
          'Tabağı kır, parçasını sakla',
          ['cezbe', 8],
          { e: 'Teslim taşı', h: 2 },
          'Parça avucunda yuvarlandı, on iki köşeli oldu. Çini mi taş mı, bilen yok.',
          { h: 1 },
          'Eline battı. Mavi kanadı sandın, ışıktı.',
        ],
      ],
      {
        odul: 'Hâl ya da Teslim taşı',
        n: 'Kütahya çiniciliği 16. yüzyılda İznik’in yanında ikinci merkezdi. Kişiler kurmacadır.',
      },
    );
  });

  // DERSİM
  R('dersim', (o, y, p, g) => {
    o(
      'dersim_var',
      '“Xêr ama”',
      'Son geçitte kar yüzüne dokunuyor, tanımaya çalışır gibi. Kayanın ardından bir kadın çıkıyor, sırtında odun. “Xêr ama,” diyor. Sonra Türkçesini: “Hayırla geldin.” Eğilip bir taşı öpüyor. “Kaçan mısın, gelen mi?”',
      'Dersim’de Kırmancki (Zazaca) ve Kurmancî konuşulur. “Xêr ama” hoş geldin demektir. Çaldıran çevresindeki yıllarda Şah İsmail’e yakın görülen bazı aşiretlerin bu dağlara çekildiği aktarılır.',
      [
        ['“İkisi aynı yol”', { h: 2, tp: 'ocak' }, 'Odunun yarısını sırtına verdi. “O zaman taşı,” dedi.'],
        [
          'Sen de taşı öp',
          { h: 2, G: 1 },
          'Soğuktu, sonra değildi. “Şimdi seni gördü,” dedi kadın. Kimin gördüğünü söylemedi.',
        ],
      ],
    );
    o(
      'dr_duvar',
      'Yürüyen duvar',
      'Muhundu’da yarım bir duvar, bir yere giderken durmuş gibi. “Baba Mansur bunun üstüne binmiş,” diyor yaşlı pir. “Kureyş ayıya binip yılanla kamçılayarak gelince, o da duvarı yürütmüş. Canlıyı herkes yürütür.”',
      'Baba Mansur’un duvar yürüttüğüne inanılan ziyaret Mazgirt’in Muhundu (Darıkent) köyündedir. Kureyş’in ayıya binip yılanı kamçı yaptığı anlatı Dersim ocaklarının ortak menkıbesidir. Benzeri Hacı Bektaş için de söylenir.',
      [
        [
          'Duvara bin, bekle',
          ['cezbe', 9],
          { h: 4, tp: 'ocak' },
          'Bir karış. Yemin edebilirdin. Pir otlara baktı: yatmışlardı.',
          { h: 1, tp: 'ocak' },
          'Yürümedi. “Sen yürümedin,” dedi pir. Duvarı savundu, haklıydı.',
        ],
        [
          'Yıkık yerine bir taş ekle',
          { o: 2, T: -1, tp: 'ocak' },
          '“Bir gün yine yürürse,” dedi pir, “senin taşın da gelir.”',
        ],
        [
          '“Kureyş utandı mı?”',
          { h: 2, t: 1 },
          '“Elini öptü,” dedi. “Biri güçlüydü, biri haklı. İkisi de bizim pirimiz.”',
        ],
      ],
    );
    o(
      'dr_firin',
      'Bağin’in fırını',
      'Yıkık kale, içinde kararmış bir fırın. “Sultan Kureyş’i bunun içine koymuş,” diyorlar, “yanacak mı diye. Kapağı açmışlar, sakalı buz tutmuş.” Fırının ağzı hâlâ ılık. Ya da soğuk, elini çektiğin için bilmiyorsun.',
      'Kureyşan ocağı geleneğinde Kureyş’in Bağin’de fırına konup zarar görmeden çıktığı anlatılır.',
      [
        [
          'Fırına gir',
          ['cesaret', 9],
          { h: 4, g: 1 },
          'Karanlık, dar, sonra kar. İçeride kar yağıyordu. Çıkınca kaşlarında kırağı aradılar, kaşın yoktu.',
          { h: 1, r: -1, k: 1 },
          'Dizin sıkıştı. Üç çocuk çekti. “Pir değilmiş,” dediler, ekmek verdiler.',
        ],
        ['Fırını yak, ekmek pişir', { o: 2, r: 3, G: 1 }, 'Yıllardır ilk kez ne için yapıldığını hatırladı.'],
      ],
    );
    o(
      'dr_duzgun',
      'Düzgün Baba',
      'Dağın tepesinde rüzgâr bir isim söylüyor. Şafak söküyor, herkes yüzünü güneşe dönmüş, avuçlar açık. Yanındaki ihtiyar fısıldıyor: “O burada kayboldu. Babasından utandı da geri geri yürüdü dağa.”',
      'Düzgün Baba (Duzgin Bawo) Nazımiye’deki dağın adıdır ve Dersim’in en önemli ziyaretlerindendir. Anlatıda keramet gösterirken babası Kureyş’i görünce mahcup olup dağa çekilir. Bölgede doğan güneşe karşı dua edilir.',
      [
        [
          'Geri geri yürü',
          ['cezbe', 8],
          { h: 4, n: 1 },
          'Yüzün güneşe, sırtın dağa. Dağ seni sırtından tanıdı.',
          { h: 2 },
          'Bir taşa takıldın. İhtiyar tuttu: “O da burada takılmıştı.”',
        ],
        [
          'Avucunu aç, sus',
          { h: 3, tp: 'ocak' },
          'Güneş avucuna doldu, taşırdın, yanındakine verdin, o da yanındakine.',
        ],
        [
          '“Utanacak ne vardı?”',
          { h: 1, k: 1, t: 1 },
          '“Görülmek,” dedi ihtiyar. Bir kalenderin de bundan utandığını düşündün, ilk kez.',
        ],
      ],
    );
    y(
      [8, 18, 4],
      'dr_cem',
      'Kar altında cem',
      'Dışarıda kar kapıyı kapatmış, içeride yirmi kişi, bir çıra. Pir Kırmancki söylüyor, sen anlamıyorsun. Yanındaki kız çeviriyor: “Hızır bu ay kapıya gelirmiş, dilenci gibi. Geçen sene biri tanımadı.” Hepsi sana bakıyor.',
      'Dersim’de kışın ortasında Hızır orucu tutulur ve cem yapılır; Kureyşan başta olmak üzere bazı ocaklarda ibadet Kırmancki yürütülür. Sahne kurmacadır.',
      [
        ['“Ben değilim”', { h: 2, tp: 'ocak' }, '“O da öyle demişti,” dedi kız. Sana en yumuşak yeri verdiler.'],
        [
          'Keşkülünü uzat',
          ['cezbe', 7],
          { r: 3, h: 2, tp: 'ocak' },
          'Doldurdular. Sabah keşkül boştu, evin un küpü dolu. Kimse sormadı, sen de.',
          { r: 1, k: 1, tp: 'ocak' },
          'Doldurdular, döktün. “Hızır’ın eli titremezdi,” dedi biri. Yaşlı kadın: “Yaşlandı belki,” dedi.',
        ],
        ['Kapıyı aç, dışarı bak', { h: 3 }, 'Karda tek bir ayak izi vardı, eve doğru. Dönüş izi yoktu.'],
      ],
    );
    y(
      [10, 23, 16],
      'dr_asiret',
      'İki aşiretin suyu',
      'İki aşiret bir pınarın iki yanında, elleri kamada. Biri Kırmancki bağırıyor, biri Kurmancî. Pınar ikisine de aynı sesi çıkarıyor. Pir henüz yolda, kar tutmuş.',
      'Dersim’de Kırmancki ve Kurmancî konuşan Alevi aşiretler yan yana yaşar. Aşiretler arası anlaşmazlıkta ocak pirleri arabulucu olurdu. Olay kurmacadır.',
      [
        [
          'Pınarın içine otur',
          ['cesaret', 8],
          { tp: 'ocak', h: 1, o: 2 },
          'Su ikiye bölünüp senin çevrenden dolandı, sonra birleşti. İki taraf da bunu gördü, kimse ilk gülen olmak istemedi, bir çocuk güldü.',
          { r: -2, tp: 'ocak' },
          'Dondun. İki aşiret seni birlikte ısıttı. Barış budur, dedi pir gelince.',
        ],
        [
          'İki tarafa da yanlış çevir',
          ['dil', 8],
          { tp: 'ocak', k: 1, o: 2 },
          '“Kızını istiyor,” dedin birine. Öbürüne de aynısını. Altı ay sonra düğün oldu.',
          { s: 1, k: 1 },
          'İkisi de senin dilini anlıyormuş. Kamalar bu kez sana döndü, sonra güldüler.',
        ],
        ['Pınarı herkesin ilan et', { o: 2, G: 1 }, '“Zaten öyleydi,” dedi iki ihtiyar birden. Unuttukları buydu.'],
      ],
    );
    y(
      [14, 13],
      'dr_vank',
      'Vank’ın çanı',
      'Kayaya yaslanmış bir Ermeni manastırı. Keşiş çanı keçeyle sarıyor. “Bey sesten hoşlanmıyor,” diyor. “Ama Hızır’ın günüyle Surp Sarkis’in orucu aynı haftaya geliyor. O hafta çözerim, kim çaldı bilinmez.”',
      'Dersim’de Alevi köyleriyle Ermeni köyleri iç içeydi; Halvori’deki Surp Garabed manastırı bunların en tanınmışıdır. Hızır ile Surp Sarkis günlerinin yakınlığı halk arasında bilinir. Keşiş kurmacadır.',
      [
        [
          'Çanı sen de tut, beraber sustur',
          { h: 2, G: 1 },
          'Avucunun içinde titredi. Çalmak isteyen şeyi tutmak, çalmaktan zormuş.',
        ],
        [
          'Çanı çal, “ben yaptım” de',
          ['cesaret', 8],
          { g: 2, o: 1, k: 1 },
          'Vadide üç köyün köpeği, iki köyün piri, bir keşiş ayağa kalktı. Bey kime kızacağını bilemedi.',
          { s: 3, g: 1 },
          'Bey bildi. Koştun. Çan arkandan bir süre daha çaldı.',
        ],
        ['Bir gece misafir kal', { r: 2, h: 1, t: 1 }, 'Ekmek mayasızdı, dua yabancı, uyku aynı uykuydu.'],
      ],
    );
    y(
      [21, 2, 5],
      'dr_bey',
      'Sancak beyi',
      'Pertek’te bey sofrada. Babasını Çaldıran’dan sonra Yavuz idam ettirmiş, sancağı ona geri vermiş. Eti kesiyor: “Dağdakiler vergi vermiyor,” diyor. “Benim de vermediğim günler oldu,” diyemiyor.',
      'Çemişgezek beyi Hacı Rüstem Bey, Çaldıran’dan sonra Yavuz tarafından öldürtüldü; oğlu Pir Hüseyin Bey daha sonra beyliği geri aldı. Sofra sahnesi kurmacadır.',
      [
        [
          '“Diyemediğini duydum”',
          ['dil', 9],
          { tf: -3, h: 1, o: 1 },
          'Bıçak durdu. O yıl dağın vergisi “kar kapattı” diye yazıldı. Yazın.',
          { s: 2, h: 1 },
          '“Ne dedim ki?” dedi. Sesi babasının sesiydi, korktu.',
        ],
        [
          'Etini köpeğine ver',
          { k: 2, g: 1, h: 1 },
          'Köpek bile bir an beye baktı izin için. Sonra yedi. Bu, dağda uzun anlatıldı.',
        ],
      ],
    );
    y(
      [19, 15],
      'dr_goze',
      'Kırk göze',
      'Kayanın altından süt gibi su çıkıyor, kırk yerden. Bir çoban sütünü burada dökmüş diye anlatıyorlar: ağasının hakkını değil, kendi alnının akını. “Munzur o,” diyor kadın, “süt hâlâ akıyor.”',
      'Munzur anlatısında çoban, hacdaki ağasına sıcak helva götürür; sırrı bilinince kaçar, elindeki süt döküldüğü yerlerden su çıkar.',
      [
        [
          'Yüzünü göm, iç',
          { h: 2, r: 2 },
          'Dişlerin sızladı, aklın durdu. Çobanın adını söyledin, su kendi adını duyunca hızlandı.',
        ],
        ['“Ağa ne oldu?”', { o: 2, h: 1 }, '“Kim?” dedi kadın. Kimse ağanın adını bilmiyormuş. En iyi cevap buydu.'],
        [
          'Kırkıncı gözeyi ara',
          ['cezbe', 8],
          { h: 4 },
          'Otuz dokuz saydın. Kırkıncısı gözündeymiş, silmedin.',
          { h: 1, r: -1 },
          'Ayağın kaydı. Kırkıncı göz sen oldun bir süre, ıslaktın.',
        ],
      ],
    );
    y(
      [9, 12, 17],
      'dr_yaban',
      'Dağ keçisinin yolu',
      'Uçurumda bir keçi, senin bakmaya korktuğun yerde yatıyor. Avcı yayı germiş, sonra indirmiş. “Bunlar onun sürüsü,” diyor, dağı göstererek. “Vuranın evi söner.”',
      'Dersim’de dağ keçileri kutsal sayılır, Hızır’ın ya da Düzgün Baba’nın sürüsü denir ve avlanmaları hoş görülmez.',
      [
        [
          'Keçi gibi tırman',
          ['cezbe', 8],
          { h: 3, k: 1 },
          'Dört ayakla daha az düşünülüyor. Keçi yer açtı, manzara ikinize yetti.',
          { r: -1, h: 1 },
          'Yarıda kaldın. Keçi yanından indi, bakmadan. Nezaketti.',
        ],
        ['Avcının yayını dala as', { h: 1, o: 1, G: 1 }, 'Yanına çaput bağladı. Bahara üç yay daha asılıydı.'],
      ],
    );
    y(
      [11, 20],
      'dr_gecit',
      'Kaçanlar',
      'Geçitte bir aile, yük yok, yalnız bir beşik. Beşik boş. “Çocuk arkada, ninesinin sırtında,” diyorlar. “Beşiği önden götürüyoruz ki yer tutsun.”',
      '',
      [
        ['Beşiği sırtla', { o: 2, y: 1, r: -1 }, 'Boş beşik ağırdı. Zirvede çocuk geldi, içine koydular, hafifledi.'],
        [
          'Arkaya dön, nineyi al',
          ['cesaret', 8],
          { h: 2, o: 2, tp: 'ocak' },
          'Nine seni sırtladı neredeyse. İnatlaştınız, ikiniz de yetiştiniz.',
          { r: -2, tp: 'ocak' },
          'Tipi kapandı. Nine yolu ağzıyla buldu, sen eteğinden tuttun.',
        ],
      ],
    );
    p(
      'p_tahir',
      ['Baba Tâhir-i Uryân', { deri: '#d59a6c', sakal: '#4a3a34', yaprak: 1 }],
      'Buzda oturan',
      'Donmuş bir havuzun ortasında çıplak bir adam. Çevresinde buz erimiş, kendisi dalgın. “Hemedan’da medreseye girdim,” diyor. “Gülüp ‘buza gir, âlim olursun’ dediler. Girdim. Akşam Kürt yattım, sabah Arap uyandım. Sen hangi dilden üşüyorsun?”',
      'Baba Tâhir-i Uryân 11. yüzyılda Hemedan ve Luristan çevresinde yaşadı; dûbeytî denen dörtlükleri ünlüdür, Ehl-i Hak geleneğinde büyük saygı görür. “Kürt yattım, Arap uyandım” sözü ona bağlanan havuz menkıbesinden gelir. Hayatı hakkında kesin bilgi azdır.',
      [
        [
          'Suya gir',
          ['cesaret', 8],
          { h: 5, k: 1 },
          'Buz senden yana kırıldı. İçerisi yaz idi. Çıktığında bütün kuşların şivesini ayırt edebiliyordun.',
          { h: 2, r: -1 },
          'Bağırdın. “Güzel,” dedi, “bu dili herkes bilir.”',
        ],
        [
          '“Dilsizlikten”',
          { h: 3, t: 1 },
          '“O zaman ikimiz akrabayız,” dedi. Bir dörtlük mırıldandı, buzun üstünde çatlak olarak kaldı.',
        ],
        ['Postunu omzuna ört', { h: 2, o: 1, y: 1 }, 'Postu yaktı, elini ısıttı, külünü sana sürdü. Üç gün üşümedin.'],
      ],
    );
    p(
      'p_kureys',
      ['Kureyş', { deri: '#c98a5e', sakal: '#f1ece2', cubbe: '#5a3420' }],
      'Ayının üstünde',
      'Işık bir ayının üstünde geliyor. Yaşlı adam inmiyor. “Herkes ayıyı övdü,” diyor. “Bir tek duvar beni utandırdı. Sen neye binip geldin?”',
      'Kureyşan, Dersim’in en eski ve yaygın ocaklarından sayılır.',
      [
        [
          '“Açlığa”',
          { h: 3, r: 1 },
          '“O hiç yorulmaz,” dedi. Ayı cebinden bir armut çıkardı, belki de Kureyş çıkardı.',
        ],
        [
          '“Yaya geldim”',
          { h: 2, g: 1, n: 1 },
          'İndi. Bir süre yan yana yürüdünüz, üçünüz. Ayı en yavaşınızdı, sohbeti seviyordu.',
        ],
        [
          'Ayıya selam ver',
          ['cezbe', 7],
          { h: 3, k: 1 },
          'Ayı selamı aldı. Kureyş kıskandı: “Bana hiç vermez.”',
          { h: 1 },
          'Ayı esnedi. Bir ayının esnemesinde çok yer var, içini gördün.',
        ],
      ],
    );
    g(
      'dr_ana',
      'El ele, el Hakk’a',
      0,
      pir,
      'Ağuiçen ocağında pir bir tas uzatıyor, içi zehir gibi acı. “Dedem bunu içti, bal oldu,” diyor. “Sen içme. Bizde herkesin bir piri var, pirin de piri var. Halkayı dolan: duvara, fırına, dağa git. Sonra tası sana sorarım.”',
      ['Tası geri ver, yola çık', '“Vermedin,” dedi. Elin boştu ama tadı ağzındaydı.'],
      [
        ['Muhundu’da yürüyen duvara git', { yer: 6 }],
        ['Bağin’in fırınına bak', { yer: 7 }],
        ['Düzgün Baba’da şafağı bekle', { yer: 9 }],
        ['Ağuiçen ocağına dön', { yer: 0 }],
      ],
      'Tas aynı tas. Pir sana uzatıyor. “Şimdi kimin eli kimin elinde?” diyor.',
      [
        [
          'İç',
          ['cezbe', 9],
          { h: 5, e: 'Munzur suyu', tp: 'ocak' },
          'Acıydı, acıydı, sonra değildi. Dedesinin de böyle olduğunu anladın: bal olan zehir değilmiş, dilmiş. Matarana Munzur doldurdular.',
          { h: 2, r: -2, e: 'Munzur suyu', tp: 'ocak' },
          'Üç gün yattın. Başında kırk el nöbet tuttu. Halka böyle kapandı.',
        ],
        [
          'Tası yanındakine uzat',
          { o: 3, h: 2, e: 'Munzur suyu', tp: 'ocak' },
          'O da yanındakine. Dolandı, pire geldi, içinde kar suyu vardı. “Oldu,” dedi.',
        ],
        [
          '“Kimsenin eli boş değil”',
          { h: 3, y: 2, tp: 'ocak' },
          'Pir kalktı, ellerinizi birleştirdi. Dışarıda biri, belki Hızır, kapıyı çalmaktan vazgeçti, zaten içerideydi.',
        ],
      ],
      {
        ana: 1,
        odul: 'Munzur suyu, ocakların sözü',
        n: 'Dersim’de ocaklar rehber, pir, mürşid sırasıyla birbirine bağlıdır; buna “el ele, el Hakk’a” denir. Ağuiçen ocağının adı, zehri (ağuyu) içip zarar görmeyen ataya bağlanır. Sahne kurmacadır.',
      },
    );
    g(
      'dr_gelin',
      'Karda kalan çeyiz',
      10,
      kadin2,
      '“Kızım karşı vadiye gelin gitti,” diyor kadın. “Kar kapandı, sandığı kaldı. İçinde bir şey yok aslında: bir tarak, bir avuç ev toprağı. Ovacık’a götür, toprağı eşiğe serpsin.”',
      ['Sandığı sırtla', '“Hafif,” dedin. “Bekle,” dedi, “tepede ağırlaşır.”'],
      [['Sandığı Ovacık’a götür', { yer: 18 }]],
      'Gelin sandığı açıyor. Tarağı görmüyor bile. Toprağı kokluyor, yüzü bir an çocuk yüzü oluyor. Kaynana kapıda bakıyor.',
      [
        [
          'Toprağı sen serp, türküyü o söylesin',
          { h: 2, tp: 'ocak', A: 2 },
          'Kırmancki bir türküydü. Kaynana ikinci dizede katıldı. O da başka bir vadiden gelinmiş.',
        ],
        [
          'Kaynananın eski toprağını sor',
          ['dil', 8],
          { o: 2, tp: 'ocak', h: 1 },
          'Otuz yıldır saklıyormuş. İki toprak aynı eşiğe serpildi, eşik biraz yükseldi.',
          { tp: 'ocak', h: 1 },
          '“Kalmadı,” dedi. Sonra gece, sessizce, bir kese getirdi.',
        ],
      ],
      { odul: 'Ocakların dostluğu' },
    );
    g(
      'dr_yilan',
      'Kamçının gömleği',
      8,
      yasli,
      'Kureyşan köyünde bir sandık, içinde kurumuş bir yılan gömleği. “Dedemizin kamçısı,” diyorlar. “Yılda bir kez Düzgün Baba’nın rüzgârına tutulur, yumuşar. Bu yıl dizlerimiz tutmuyor.”',
      ['“Benim dizim dağın”', 'Sardılar, sana verdiler. Beze sarılıyken bir kere kıvrıldı, kimse şaşırmadı.'],
      [
        ['Gömleği Düzgün Baba’da rüzgâra tut', { yer: 9 }],
        ['Kureyşan köyüne getir', { yer: 8 }],
      ],
      'Rüzgâr gömleği doldurdu, bir an içinde biri vardı. Şimdi köydesin, kumaş gibi yumuşak.',
      [
        [
          'Geri ver, eğil',
          { e: 'Yılan kamçı', h: 1, tp: 'ocak' },
          'Yaşlı kadın ikiye böldü, yarısını sana sardı: “Yılan bölününce iki yol olur.”',
        ],
        [
          'Beline dola, ayı gibi yürü',
          ['cezbe', 8],
          { e: 'Yılan kamçı', h: 3, k: 1 },
          'Köy sustu, sonra bir çocuk önüne geçip duvar oldu. Menkıbe böyle yaşıyormuş, oyunla.',
          { e: 'Yılan kamçı', k: 2 },
          'Düştün. Duvar olan çocuk seni kaldırdı: “Dedemiz de düşmüştür,” dedi, “anlatmıyorlar.”',
        ],
      ],
      { odul: 'Yılan kamçı' },
    );
  });

  // ELMALI
  R('elmali', (o, y, p, g) => {
    o(
      'elmali_var',
      'Sedir kokusu',
      'Yol çam oldu, sonra sedir. Gövdeler dört kişinin kolunu açtığı kadar. Aşağıda uzakta deniz, göz ucunda bir mavi yalan. Bir balta sesi geliyor, her vuruştan önce bir duraklama. “Destur diyor,” diyor yanından geçen çocuk.',
      'Elmalı çevresindeki Toros sedir ormanları bugün de Anadolu’nun en yaşlılarındandır. Tahtacıların ağaç kesmeden önce destur istediği anlatılır.',
      [
        ['Bir sedire sarıl', { h: 2, G: 1 }, 'Kolun yetmedi. Ağaç eksik kalan yeri tamamladı.'],
        [
          'Baltanın duraklarını say',
          { h: 1, o: 1, tp: 'tahtaci' },
          'Kırk vuruş, kırk izin. Ağaç kırk birincide kendi devrildi.',
        ],
      ],
    );
    o(
      'el_yanar',
      'Yanartaş',
      'Kayanın içinden ateş çıkıyor. Odun yok, duman yok. Gemiciler bununla yol bulurmuş. Ateşin başında bir kadın çamaşır kurutuyor. “Dedem canavar derdi,” diyor. “Ben ocak diyorum.”',
      'Olympos yakınındaki Yanartaş’ta (Khimaira) yer altından sızan gaz binlerce yıldır yanar. Yunan söylencesinde ağzından ateş saçan canavarın yeridir.',
      [
        [
          'Çerağını bundan uyandır',
          ['cezbe', 8],
          { e: 'Çerağ', h: 2 },
          'Bu ateşin piri yoktu, silsilesi yoktu. Yerin altından doğru gelmişti, sana.',
          { h: 1, k: 1 },
          'Söndü. “Üflemeyeceksin,” dedi kadın, “dinleyeceksin.”',
        ],
        [
          'Üstünde yalın ayak dur',
          ['cesaret', 9],
          { h: 4, k: 1 },
          'Bir an yandın, bir an aydınlandın, ikisini ayıramadın.',
          { r: -2, h: 1 },
          'Yalnız yandın. Kadın ıslak bir gömlek verdi, senin değildi, tam oldu.',
        ],
        ['Çorba koy üstüne', { r: 3, o: 1 }, 'Canavar çorbayı yakmadan pişirdi. Bin yıldır kimse istememiş.'],
      ],
    );
    o(
      'el_kaya',
      'Kayaya oyulmuş evler',
      'Uçurumun yüzünde kapılar, pencereler, ahşap kirişler; hepsi taş. İçleri boş. “Ölüler için,” diyor çoban. “Dirilerin evi ahşaptı, hepsi yandı. Ölülerinki duruyor. Sen hangisine para verirdin?”',
      'Likya kaya mezarları MÖ 5-4. yüzyıllarda ahşap ev biçiminde kayaya oyulmuştur.',
      [
        [
          'İçine gir, ev sahibi gibi otur',
          { h: 2, k: 1 },
          'Çoban kapıyı çaldı. “Buyur,” dedin. Üçünüz oturdunuz, üçüncüyü görmediniz.',
        ],
        ['“Yanan eve”', { o: 2, h: 2 }, '“Ben de,” dedi çoban. Yeni çadırını gösterdi, ipleri yeniydi.'],
      ],
    );
    o(
      'el_yalinli',
      'Karabıyıkoğlu’nun mağarası',
      'Yalınlı’da yarısı boş bir köy. Bir mağara, duvarında is. “Şahkulu burada ibadet ederdi,” diyor yaşlı kadın. “Sonra on bin kişi yürüdü. Dönen az. Kalanı gemiye bindirdiler, Mora’ya. Kapımı açık bırakıyorum, sekiz yıldır.”',
      '1511’de Teke yöresinde başlayan Şahkulu ayaklanması Kütahya ve Sivas yönüne yayıldı, önderi öldü. Yalınlı köyü onunla birlikte anılır. Teke’den Mora’daki Modon ve Koron’a sürgünler yapıldı.',
      [
        [
          'Açık kapının eşiğinde uyu',
          { h: 2, G: 1, y: 1 },
          'Gece biri üstünden atlayıp girdi. Sabah içeride bir tabak fazlaydı. Kadın saymadı.',
        ],
        [
          'Mağaranın isine adları yaz',
          ['cesaret', 8],
          { g: 3, is: 2, s: 1 },
          'Kadın söyledi, sen yazdın. Güneş batınca is parladı, duvar kalabalıktı.',
          { g: 1, s: 2 },
          'Üçüncü adda atlılar geldi. Üç ad yeter, dedi kadın, üçü ötekileri çağırır.',
        ],
        ['“Niye yenildiniz?”', { o: 2, h: 1 }, '“Kırmızı giydik,” dedi, “herkes gördü. Aç olduğumuzu kimse görmedi.”'],
      ],
    );
    y(
      [8, 7, 21],
      'el_tahtaci',
      'Destur',
      'Tahtacı obası, talaş kokusu, çadırların içinde beşikler sedirden. Usta baltayı kaldırıyor, durup ağaca bir şey söylüyor. “Ne dedin?” “Özür diledim,” diyor. “Bey özür dilemiyor, ben onun yerine de diliyorum.”',
      'Tahtacılar Alevi inançlı, ağaç işleriyle geçinen Türkmenlerdir. 16. yüzyıl tahrir defterlerinde “cemaat-i Tahtacıyan” diye geçerler. Kökenleri çoğunlukla Ağaçerilere bağlanır, tartışan da vardır.',
      [
        [
          'Ağacın öbür yanından sen de özür dile',
          { tp: 'tahtaci', h: 2 },
          'İki özrün arasında ağaç rahatladı, kendi yönünü seçip düştü. Kimsenin çadırına değil.',
        ],
        [
          'Hızarın bir ucundan tut',
          ['cesaret', 7],
          { tp: 'tahtaci', K: 3, o: 1 },
          'Çek, bırak, çek, bırak. Üçüncü gün hızar ikinizi kullanıyordu.',
          { tp: 'tahtaci', K: 1, r: -1 },
          'Tahta eğri çıktı. Usta beğendi: “Bundan beşik olur, düz tahta çocuğu uyutmaz.”',
        ],
        [
          '“Kesmesen?”',
          { h: 1, k: 1, tp: 'tahtaci' },
          'Uzun baktı. “Sen yemesen?” dedi. Oturup birlikte düşündünüz, sonra yediniz.',
        ],
      ],
    );
    y(
      [8, 1, 16],
      'el_kadin',
      'Kefenli çeyiz',
      'Tahtacı kadını çeyiz sandığını açıyor. En altta süslü bir gömlek, pullu, kırmızı. “Bu ölümüm için,” diyor. “Hakk’a çıplak gidilir derler, biz süslü gideriz. Sen neyle gideceksin?”',
      'Tahtacılarda ölünün en güzel giysileriyle uğurlanması yakın zamana kadar gözlenmiş bir gelenektir. 16. yüzyılda da böyle olduğu kesin bilinmez.',
      [
        [
          '“Böyle, geldiğim gibi”',
          { h: 2, tp: 'tahtaci' },
          '“Üşürsün,” dedi. Postuna kırmızı bir pul dikti. “Oradan tanırım seni.”',
        ],
        [
          'Gömleği bugün giymesini iste',
          ['dil', 8],
          { tp: 'tahtaci', h: 3, o: 1 },
          'Giydi. Oba durdu, sonra düğün oldu, kimsenin düğünü değildi.',
          { tp: 'tahtaci', k: 1 },
          '“Daha değil,” dedi. Ama akşam bir ara aynaya tuttu.',
        ],
      ],
    );
    y(
      [12, 11],
      'el_gemi',
      'İskelede bir liste',
      'Finike’de bir gemi, tahta yüklüyorlar. Arkada başka bir yük: insanlar, bilekleri bağlı değil, gözleri bağlı. Kâtip: “Sürgün değil, iskân,” diyor. Kelimeyi düzeltince vicdanı da düzeliyor.',
      '',
      [
        [
          'Listeyi denize düşür',
          ['cesaret', 8],
          { o: 3, g: 1, s: 1 },
          'Mürekkep yayıldı, balıklar okudu. Kimin gideceği bilinmeyince kimse gitmedi, o gün.',
          { s: 3, o: 1 },
          'Kâtip ikinci nüshayı çıkardı. Ama iki ad eksikti, nüshayı aceleyle yazmış.',
        ],
        [
          'Geminin tahtasına el izi bas',
          { h: 1, g: 1, tp: 'tahtaci' },
          'Marangozlar her tahtanın altına bir iz bastı. O gemi nereye gitse geri döndü, kimse nedenini bulamadı.',
        ],
        [
          'Bağlı gözlere denizi anlat',
          { h: 2, o: 1, G: 1 },
          '“Mavi mi?” dedi biri. “Hayır,” dedin, “ekşi.” Güldüler. Kâtip not aldı: gülüyorlar.',
        ],
      ],
    );
    y(
      [4, 5, 17],
      'el_duden',
      'Yutan su',
      'Göl bir delikten yere giriyor, köpüre köpüre. “Nereye çıkar?” “Abdal Musa çomağını attı, denizde buldular,” diyor balıkçı. “Ben de kaynanamın tasını attım, bekliyorum.”',
      'Elmalı ovasındaki göller düdenlerle yer altına boşalır. Çomak hikâyesi benzer yerlerde anlatılan türdendir, burada kurmacadır.',
      [
        [
          'Adını söyle deliğe',
          ['cezbe', 8],
          { h: 3, s: -1 },
          'Bir ay sonra Finike’de bir balık seni adınla çağırdı. Cevap vermedin, iyi ettin.',
          { h: 1 },
          'Su adını beğenmedi, geri tükürdü. Islak bir ad kaldı.',
        ],
        ['Tahrir emininin kalemini at', { tf: -2, k: 1 }, 'Emin üç gün dağın altını aradı. Teftiş kalemsiz kaldı.'],
      ],
    );
    y(
      [2, 19],
      'el_elma',
      'Elmanın yarısı',
      'Pazarda bir elma dağı. Satıcı her elmayı ikiye bölüyor: “Yarısı beyin,” diyor. “Ben yarım elma satarım.” Kurtlu bir elma ayırmış, o bütün. “Ona dokunmadılar.”',
      '',
      [
        ['Kurtlu elmayı al, ye', { k: 1, h: 2, r: 1 }, 'Kurt yer açtı. Komşuydunuz bir süre.'],
        [
          '“Hepsine birer kurt koyalım”',
          ['dil', 8],
          { o: 3, A: 1 },
          'Söylentisi yetti. O yıl beyin payı çürüdü, halkınki kaldı.',
          { o: 1, k: 1 },
          'Bey kurtlu elmayı da sevdi. Zenginlerin midesi geniş.',
        ],
      ],
    );
    y(
      [13, 15, 14],
      'el_batik',
      'Suyun altındaki basamak',
      'Suyun içinde merdivenler, aşağı iniyor. Kapısı yosunlu bir ev. Balıkçı: “Zelzele oldu, şehir ‘yeter’ dedi, oturdu,” diyor. “Bazen bacası tüter.”',
      'Kekova kıyısında, depremlerle suya gömülmüş Likya yerleşimi kalıntıları görülür.',
      [
        [
          'Üç basamak in',
          ['cesaret', 7],
          { h: 3 },
          'Dördüncüsü seni bekliyordu, sıcaktı. İnmedin. Bilmek yetti.',
          { h: 1, r: -1 },
          'Yosun kaydı. Şehir seni almadı, “sonra” dedi.',
        ],
        [
          'Suya bir ekmek bırak',
          { h: 1, G: 1, o: 1 },
          'Baca o akşam tüttü. Ya da sisti, balıkçı ikisine de selam verdi.',
        ],
      ],
    );
    p(
      'p_abdalmusa',
      ['Abdal Musa', { deri: '#c98a5e', sakal: '#8a8178', post: 1, tac: '#fdf6e8' }],
      'Pamukta kor taşıyan',
      'Işığın içinde bir adam, avucunda pamuk, pamuğun içinde kızıl bir köz. Pamuk yanmıyor. “Bunu Geyikli Baba’ya gönderdim,” diyor, “o bana geyik sütü gönderdi. Hangimiz kazandık?”',
      'Abdal Musa’nın pamuk içinde kor gönderdiği, Geyikli Baba’nın buna geyik sütüyle cevap verdiği anlatılır: canlıyı evcilleştirmek ateşi tutmaktan zordur. Tekkesi Elmalı’nın Tekke köyündedir.',
      [
        [
          '“Geyik”',
          { h: 3, p: 'geyik' },
          'Güldü, köz söndü. Işık dağılınca ağaçların arasında bir geyik duruyordu, seni bekliyordu.',
        ],
        [
          'Közü eline al',
          ['cesaret', 8],
          { h: 4, g: 1 },
          'Pamuk sendin. Bir an.',
          { h: 1, r: -1 },
          'Pamuk değilmişsin. Üfledi, yanık bir harf bıraktı.',
        ],
        ['“Süt kime içildi?”', { o: 2, h: 2 }, '“Sonunda biri doğru şeyi sordu,” dedi. “Çocuklara.”'],
      ],
    );
    g(
      'el_ana',
      'Kaynamayan kaz',
      0,
      yasli,
      'Abdal Musa tekkesinde kazan kırk gündür kaynıyor, kaz çiğ. Aşçı başını kaldırıyor: “Kaygusuz’dan beri böyle,” diyor. “Altına doğru ateş lazım. Biri taştan yanan, biri külden kalan, biri taşta donan. Üçünü gör de gel.”',
      ['Kepçeyi tut, söz ver', 'Kaz kazandan başını çıkardı, sana baktı, yine daldı.'],
      [
        ['Yanartaş’ın ateşini gör', { yer: 10 }],
        ['Yalınlı’da Şahkulu’nun külünü gör', { yer: 20 }],
        ['Kaya mezarlarında donmuş evi gör', { yer: 14 }],
        ['Abdal Musa tekkesine dön', { yer: 0 }],
      ],
      'Kazan, kırk kişi, bir kaz. Üç ateşin yeri avucunda. Aşçı odunları çekti, altı boş. “Hadi,” diyor.',
      [
        [
          'Hiçbir şey yakma, kazı dinle',
          { e: 'Kaz tüyü', h: 3 },
          '“Pişmek istemiyorum,” dedi kaz, açıkça. Kazandan çıktı, silkindi, bir tüy bıraktı, yürüyüp gitti. Kırk kişi ayağa kalktı.',
        ],
        [
          'Külü serp',
          { g: 3, h: 1, is: 1 },
          'Su bir anda kaynadı, kırmızıydı. Kaz yoktu, kırk kişiye kırk lokma vardı. Tadı 1511 gibiydi.',
        ],
        [
          'Kaza sofrada yer ver',
          { o: 3, h: 2, y: 1 },
          'Oturdu, çorbasını içti. Kaygusuz’un şiiri o gün bitti: kaz kaynamadı, kaynaştı.',
        ],
      ],
      {
        ana: 1,
        odul: 'Toroslar’ın sözü',
        n: 'Kırk gün kaynayıp pişmeyen kaz, Kaygusuz Abdal’ın ünlü şathiyesine göndermedir. Kaygusuz, Abdal Musa’nın dervişidir. Sahne kurmacadır.',
      },
    );
    g(
      'el_besik',
      'Eğri beşik',
      8,
      kadin,
      'Tahtacı kadın doğurmak üzere, beşik yarım. “Kocamı bıçkıya götürdüler, beyin gemisi için,” diyor. “Gömbe’de bir usta var, eğri tahtadan anlar. Şu iki tahtayı birleştirsin.”',
      ['Tahtaları sırtla', '“Çabuk ol,” dedi. “Ama acele etme, ağaç anlar.”'],
      [
        ['Tahtaları Gömbe yaylasına götür', { yer: 16 }],
        ['Beşiği obaya getir', { yer: [8, 21] }],
      ],
      'Beşik hazır, bir yanı ağır, kendi kendine sallanıyor. Çadırdan ince bir ses geliyor. Yetiştin mi, geç mi kaldın, belli değil.',
      [
        [
          'Beşiği kapıya bırak, içeri girme',
          { tp: 'tahtaci', h: 2, e: 'Tahtacı baltası' },
          'Sabah kocasının baltasını kapına koymuşlar. “O dönene kadar sende dursun,” dediler.',
        ],
        [
          'Bebeğe ormanı anlat',
          { tp: 'tahtaci', h: 3, G: 1 },
          'Her ağacın adını saydın. Yarısını uydurdun. Büyüyünce o adlarla çağıracak.',
        ],
      ],
      { odul: 'Tahtacı baltası' },
    );
    g(
      'el_kapi',
      'Açık kapı',
      20,
      kadin2,
      'Yalınlı’daki yaşlı kadın bir çift çocuk çarığı veriyor. “Oğlum gemiye binerken biri düştü ayağından,” diyor. “Finike’ye git, öbür teki orada mı bak. Gemiciler atmaz böyle şeyi.”',
      ['Çarığı koynuna koy', '“Sekiz yıl,” dedi. “Ayağı büyümüştür.” Güldü, kapıya baktı.'],
      [
        ['Finike iskelesinde çarığın tekini ara', { yer: 12 }],
        ['Yalınlı’ya dön', { yer: 20 }],
      ],
      'Yaşlı bir gemici buldu: direğe çiviliymiş, uğur diye. Yanında bir şey daha verdi, düğümlü bir ip: Mora’dan, bir oğlandan.',
      [
        [
          'İpi ver, bir şey söyleme',
          { h: 3, o: 1, A: 2 },
          'Düğümleri parmağıyla okudu. Sekiz düğüm, sekiz yıl. Dokuzuncusu gevşekti. O gece kapıyı ilk kez kapattı, içeride biri varmış gibi.',
        ],
        [
          '“Büyümüş, geliyor”',
          ['dil', 8],
          { y: 1, h: 2, G: 1 },
          'Yalandı. Üç ay sonra bir delikanlı geldi, onun değildi, kimsesizdi. Kadın “geldi” dedi, yetti.',
          { h: 1, k: 1 },
          '“Yalanın güzel,” dedi. “Çorba iç.” İçtin, boğazından zor geçti.',
        ],
      ],
      { odul: 'Adak ya da Yoldaş' },
    );
  });

  // MARAŞ: kuzeyde Avşar yaylası, güneyde Barak ovası
  R('maras', (o, y, p, g) => {
    o(
      'maras_var',
      'İki rüzgârın arası',
      'Nurhak’tan indin. Sağdan yayla rüzgârı geliyor, kar kokuyor. Soldan ova rüzgârı, toz kokuyor. İki kadın aynı çeşmeden su dolduruyor, birbirine bakmıyor. Biri “bunlar yeni geldi,” diyor. Öbürü “bunlar hep buradaymış,” diyor. Testiler aynı ustanın.',
      'Avşarlar 16. yüzyılda Dulkadirli Türkmenleri içinde anılır. Barakların Antep ovasına yerleşmesi daha geçtir; oyunda onları yolda, yurt ararken görürsün.',
      [
        [
          'Testilerin yerini değiştir',
          { k: 1, h: 2, o: 1 },
          'İkisi de ötekinin testisini eve götürdü. Suyun tadı değişmedi. Akşam geri getirmeye geldiklerinde konuşmak zorunda kaldılar.',
        ],
        [
          'İç, ikisine de selam ver',
          { r: 2, h: 1 },
          'Selamını ikisi de aldı. Çeşme ortada kaldı, o da almış gibi aktı.',
        ],
      ],
    );
    o(
      'mr_uyur',
      'Yedi kişi, bir köpek',
      'Mağaranın içi serin. Bekçi parmağını dudağına koyuyor: “Uyuyorlar.” “Kaç kişi?” “Yedi,” diyor, “sekizincisi köpekleri.” Yer gösteriyor, yanlarında bir yatak boş. “Zalimin yılı bitmeden kalkmazlar. Ara sıra biri başını kaldırır, ‘bitti mi’ der, bakarız, bitmemiş olur, yatar.”',
      'Afşin yakınındaki Ashab-ı Kehf’te 13. yüzyılda Selçuklu eliyle mescit ve han yapıldı, Dulkadir ve Osmanlı devrinde eklemeler oldu. Yedi Uyurlar’a adanmış başka yerler de vardır. Bekçi kurmacadır.',
      [
        [
          'Boş yatağa uzan',
          ['cezbe', 8],
          { h: 4, n: 1 },
          'Bir nefes uyudun. Kalktığında sakalın bir karış uzundu, kaşın yoktu yine. “Bitti mi?” dedin. Bekçi güldü.',
          { h: 2, r: -1 },
          'Köpek yerini vermedi. Dipte, onun yanında kıvrıldın, sıcaktı.',
        ],
        [
          '“Kalkarlarsa zulüm biter mi, biterse mi kalkarlar?”',
          ['dil', 8],
          { h: 2, o: 2 },
          'Bekçi oturdu. Otuz yıldır bunu ona kimse sormamış. Akşama doğru yedisini de dürttü, yavaşça.',
          { h: 1, k: 1 },
          '“Sen de yat,” dedi. “Yorulmuşsun.”',
        ],
        [
          'Köpeğe ekmek ver, çık',
          { r: -1, h: 1, G: 2 },
          'Ekmeği gözü kapalı yedi. Yedi kişinin nöbetini tutan oydu, kimse adını yazmamıştı.',
        ],
      ],
    );
    o(
      'mr_duluk',
      'Boğayı öldüren',
      'Yerin altında bir oda. Kayaya bir adam oymuşlar, boğanın sırtına binmiş, boynuna bıçak sokuyor. Yüzü kazınmış, bıçağı duruyor. Çoban çıkını açmış, altında yemek yiyor. “Önce buna tapmışlar,” diyor. “Sonra yüzünü bozup başkasına tapmışlar. Boğaya bir şey diyen yok.”',
      'Antep’in kuzeyindeki Dülük, eski Doliche’dir. Yerin altındaki iki Mithras tapınağında tanrının boğayı öldürdüğü kabartmalar bulundu, sonradan bozulmuşlardı. Çoban ve sözü kurmacadır.',
      [
        [
          'Boğanın yarasını avucunla kapat',
          ['cezbe', 8],
          { h: 4, k: 1 },
          'Taş ılıktı. Elini çektiğinde avucun ıslaktı. Çoban lokmasını yarıda bıraktı, kalkıp o da elini koydu.',
          { h: 2 },
          'Taş soğuktu. Ama bin yıldır ilk defa biri yanlış yere değil, yaraya bakmıştı.',
        ],
        [
          'Kazınmış yüze bir yüz çiz',
          { n: 1, h: 1, k: 1 },
          'Kömürle çizdin, kaşsız oldu. Çoban sana baktı, ona baktı. “Akrabasın,” dedi.',
        ],
        ['Çobanın yanına otur', { r: 2, o: 1 }, 'Soğan kırdı. Tanrının altında soğan, üstünde bıçak. Sofra ortadaydı.'],
      ],
    );
    o(
      'mr_tas',
      'Sırtını dönen askerler',
      'Fırat’ın kıyısında yere devrilmiş taşlar. Üstlerinde askerler yürüyor, hepsi yan dönmüş, sakalları kıvır kıvır. En sonda bir kadın var, elinde bir demet başak. Oba çocukları askerlerin üstünden atlayıp oynuyor. Kadına gelince duruyorlar, dolanıp geçiyorlar.',
      'Karkamış, Fırat kıyısında Geç Hitit devrinin büyük kentidir; asker ve tören alayı kabartmalarıyla bilinir. Kazılar 19. yüzyılın sonunda başladı, 1519’da taşların ne olduğu bilinmiyordu. Çocuklar kurmacadır.',
      [
        [
          'Alayın sonuna sen de dizil',
          ['cesaret', 8],
          { g: 2, h: 2 },
          'Yan döndün, yürüdün. Çocuklar arkana takıldı. Üç bin yıldır yürüyen ordu ilk defa kalabalıklaştı.',
          { h: 1, k: 1 },
          'Taşa takıldın, düştün. En öndeki asker de aynı yerde takılmış, taşında belliydi.',
        ],
        [
          'Kadının önüne bir avuç buğday bırak',
          { r: -1, h: 2, tp: 'barak' },
          'Bir Barak kadını uzaktan görmüş. “Biz de bırakırız,” dedi, “kim olduğunu bilmeden.” Akşam seni çadırına çağırdı.',
        ],
        [
          'Çocuklara “bunlar nereye gidiyor?” diye sor',
          { o: 2, G: 1 },
          '“Eve,” dedi biri. “Savaşa,” dedi öbürü. Küçüğü baktı: “Hiçbir yere. Taş bunlar.” Akşama kadar üçü de haklıydı.',
        ],
      ],
    );
    y(
      [6, 7, 5],
      'mr_agit',
      'Ağıtçı',
      'Avşar obasında bir çadır, içi kadın dolu. Ortada yaşlı bir kadın ağıt yakıyor, ölü yok. “Kimin için?” diyorsun. “Oğlanlar için,” diyor. “Ali Bey atlı istedi, on iki tane verdik. Daha ölmediler. Ama sesim güzelken söyleyeyim dedim, duysunlar.”',
      'Avşarlarda ağıt çoğunlukla kadınların yaktığı, doğaçlama söylenen köklü bir gelenektir; asker uğurlarken de yakılır. Kişiler kurmacadır.',
      [
        [
          'Bir dize de sen kat',
          ['dil', 8],
          { tp: 'avsar', h: 2, o: 1 },
          'Ağıt birden türküye döndü. On iki anne ayağa kalktı, çadırın direği de.',
          { tp: 'avsar', h: 1 },
          'Sesin çatladı. “Güzel,” dedi kadın. “Ağıdın düzgünü yalandır.”',
        ],
        [
          '“Vermeseydiniz?”',
          { g: 2, tp: 'avsar', s: 1 },
          'Çadır sustu. Kadın uzun uzun baktı, sonra ilk dizeyi değiştirdi. Güzün atlı istemeye gelen boş döndü.',
        ],
        ['Çadırın kapısında otur, dinle', { h: 3 }, 'On iki adı da öğrendin. Yolda karşına çıkarlarsa tanıyacaksın.'],
      ],
    );
    y(
      [4, 9, 7],
      'mr_sinir',
      'Yaylanın taşı',
      'Uzunyayla’nın ortasında bir sınır taşı. Bir yanında Avşar koyunu, bir yanında bey koyunu otluyor. Çoban taşı her gece bir adım öteye itiyormuş, dedesinden kalma iş. “Bey fark etmiyor mu?” “Ediyor,” diyor çoban. “Onun adamı da gündüz geri itiyor. Taş yoruldu.”',
      '',
      [
        [
          'Taşı kucakla, dereye bırak',
          ['cesaret', 8],
          { tp: 'avsar', g: 1, o: 2 },
          'Koyunlar sabah karışmıştı. Çoban da beyin adamı da saymaya başladı, öğlen olunca bıraktılar.',
          { tp: 'avsar', h: 1, r: -1 },
          'Taş ağırdı, dört adım gitti. “Bir yıllık iş,” dedi çoban, sevindi.',
        ],
        [
          'Taşın yanına bir taş daha koy',
          { k: 1, h: 2, T: 1 },
          'Şimdi iki sınır vardı, arası kimsenin değildi. Koyunlar en çok orada otladı.',
        ],
      ],
    );
    y(
      [20, 16, 19],
      'mr_kopek',
      'Barak',
      'Barak obasında önce köpek karşılıyor. Tüyü gözünü örtmüş, nereden baktığı belli değil. Oba başı: “Adımız ondan,” diyor. “Kuşların en yaşlısı son yumurtasının üstüne oturmuş, içinden bu çıkmış. Koşar yetişir, tutar bırakmaz. Bir kusuru var: yurdu yok, bekleyecek kapı arıyor.”',
      'Kâşgarlı Mahmud “barak” sözünü çok tüylü köpek diye açıklar. Oba ve sözleri kurmacadır; Barakların adı için başka açıklamalar da vardır.',
      [
        [
          'Köpeğin önüne otur, gözünü bul',
          ['cezbe', 7],
          { tp: 'barak', h: 3 },
          'Tüyü araladın. İçeride yorgun, kehribar bir göz vardı, seni bekliyormuş. Oba başı çadırın kapısını kaldırdı.',
          { tp: 'barak', h: 1 },
          'Hapşırdı. Oba başı bunu hayra yordu, çorba koydu.',
        ],
        [
          '“Kapıyı ben olurum”',
          { tp: 'barak', k: 1, o: 1 },
          'İki direğin arasında durdun. Köpek geldi, ayağının dibine yattı. O gece ilk defa havlamadı.',
        ],
        [
          'Heybendekini böl, köpeğe de ver',
          { r: -1, tp: 'barak', G: 2 },
          'Kemiği aldı, gömdü. Oba başı baktı: “Gömdüyse kalacağız demektir.”',
        ],
      ],
    );
    y(
      [16, 20, 22],
      'mr_uzun',
      'Uzun hava',
      'Ovada bir ses, başı var, sonu gelmiyor. Bir Barak ozanı elini kulağına koymuş, gözü kapalı. Tahsildar karşısında bekliyor: “Bitirsin de vergiyi alayım.” Oba halkı kıpırdamıyor. “Bitmez,” diye fısıldıyor biri. “Horasan’dan beri söylüyor. Nefes aldığı yerde konaklıyoruz.”',
      'Barak uzun havaları bugün Antep yöresinin tanınmış ezgileridir; içlerinde göç ve iskân anlatılır. 1519’da nasıl söylendikleri bilinmez, sahne kurmacadır.',
      [
        [
          'Nefesi bitince sen devral',
          ['dil', 8],
          { tp: 'barak', h: 2, s: -1 },
          'Hava kopmadı. Gece yarısı tahsildar uyudu, oba toplandı, yürüdü. Sen en arkada, hâlâ söylüyordun.',
          { tp: 'barak', k: 1 },
          'Sesin yetmedi, ama tahsildar da öksürdü. İkisi üst üste binince hava yine kopmadı.',
        ],
        [
          'Tahsildara da söylet',
          { o: 2, h: 1, k: 1 },
          'Utandı, sonra bir köy adı söyledi, kendi köyüymüş. O gün vergi almadı, bir dize bıraktı.',
        ],
      ],
    );
    y(
      [1, 2],
      'mr_ali',
      'Alaca bey',
      'Elbistan pazarında bir tellal: “Şehsuvaroğlu Ali Bey’in fermanıdır! Celâl’in ardına düşen kendi ardına baksın!” Yanında bir helvacı, tellal her susunca bir dilim uzatıyor. “Dedesi İstanbul’a kafa tuttu,” diyor sana alçak sesle. “Bu, İstanbul’a baş kesiyor. Bakalım ona ne keserler.”',
      'Şehsuvaroğlu Ali Bey 1515’te Dulkadir ülkesinin başına getirildi, 1519’da Celâlîlerin bastırılmasına katıldı. 1522’de Osmanlı veziri Ferhad Paşa’nın çağrısıyla gittiği Artukova’da çocuklarıyla birlikte öldürüldü. Helvacı kurmacadır.',
      [
        [
          'Fermanı tersinden oku',
          ['dil', 8],
          { k: 1, h: 1, o: 2, is: 1 },
          '“Ardına baksın Celâl’in, düşen kendi!” Pazar bir an durdu, sonra herkes arkasına baktı. Tellal da.',
          { s: 2, k: 1 },
          'Tellal düzünü daha yüksek okudu. Bu sefer gözü sendeydi.',
        ],
        [
          'Tellala bir dilim helva da sen uzat',
          { h: 1, r: 1, tf: -1 },
          'Ağzı doluyken ferman okunmuyor. Helvacı göz kırptı. O gün üç kere dilim uzattınız.',
        ],
        [
          '“Artukova’dan geçerse ata binmesin”',
          { n: 1, h: 2, s: 1 },
          'Nereden çıktı ağzından, bilmedin. Helvacının bıçağı havada kaldı. Tellal bunu da yazdı, altına tarih koymadı.',
        ],
      ],
    );
    y(
      [10, 11],
      'mr_ors',
      'Örsün dinlendiği gün',
      'Demirciler çarşısında çekiç sesi yok. Ustalar örslerin üstüne birer çul örtmüş. “Bugün demir dinlenir,” diyorlar. Kapıda bir sipahi, atı nalsız: “Kılıç lazım, sefer var!” Usta çulu düzeltiyor. “Demir de duydu,” diyor. “Ondan yoruldu.”',
      '',
      [
        [
          'Çulun altına kulağını daya',
          ['cezbe', 7],
          { h: 2, D: 2 },
          'İçinden bir saban sesi geldi. Ustaya söyledin. Ertesi gün iki kılıçlık demirden dört saban çıktı.',
          { h: 1, D: 1 },
          'Horluyordu. Ustanınki çıktı, çulun altındaymış.',
        ],
        [
          'Sipahinin atını sula',
          { o: 1, G: 1, A: 1 },
          'At içti, sipahi indi. Nalsız atla sefere gidilmeyeceğini at zaten biliyormuş.',
        ],
      ],
    );
    y(
      [22, 21, 19],
      'mr_firat',
      'İki kıyı, bir kelek',
      'Fırat iskelesinde şişirilmiş tulumların üstünde bir kelek. Kelekçi yalnız bir kıyıya yolcu alıyor. “Öbür yandan niye almıyorsun?” “Vergisi başka,” diyor. “Bu suyun yarısı eski sultanın defterinde, yarısı yenininkinde. Balıklar ikisine de ödüyor.”',
      'Fırat’ın bu yöresi 1516’ya kadar Memlûk topraklarının kuzey ucuydu. Tulumlu kelek bölgenin eski taşıtıdır. Kelekçi kurmacadır.',
      [
        [
          'Irmağın ortasında dur, çayını orada iç',
          { k: 1, h: 2, s: -1 },
          'Çay değildi, ılık suydu. Tam ortada, hiçbir deftere yazılmadan bir ikindi geçti.',
        ],
        [
          'Keleği iki kıyıya da iple bağla',
          ['cesaret', 8],
          { o: 3, K: -1 },
          'Artık kendi kendine gidip geliyordu. Kelekçi işsiz kaldı, ilk defa karşı kıyıdaki kız kardeşine misafir gitti.',
          { o: 1, r: -1 },
          'İp koptu, siz aşağıda karaya vurdunuz. Orası da bir iskeleymiş, haberi yokmuş.',
        ],
      ],
    );
    y(
      [8, 14, 15],
      'mr_garkin',
      'On yedi köyün anahtarı',
      'Dede Garkın’ın eşiğinde bir çocuk, elinde paslı bir halka, halkada on yedi anahtar. “Sultan vermiş dedeme,” diyor. “On yedi köy. Bir gün hepsi kapısını sökmüş, anahtar kalmış.” Halkayı sallıyor, güzel ses çıkıyor. “Şimdi bununla uyuyorum.”',
      'Dede Garkın 13. yüzyılda yaşamış bir Türkmen babasıdır. I. Alâeddin Keykubad’ın ona on yedi köy vakfettiği yazılır; Göksun yakınındaki zaviyesi 1526 defterinde hizmetindeki hanelerle geçer. Çocuk kurmacadır.',
      [
        [
          'Halkayla bir semah tut',
          ['cezbe', 8],
          { h: 3, y: 1 },
          'On yedi köy döndü. Bir yerlerde on yedi kapı esnedi.',
          { h: 1 },
          'Anahtarlar birbirine karıştı. Çocuk sıraya koydu, ezbere biliyordu.',
        ],
        [
          'Bir anahtar iste, Barak obasına götür',
          { tp: 'barak', o: 2 },
          'Kapıları yoktu. Anahtarı çadırın direğine astılar. “Kapıdan başlanmaz,” dediler, “önce anahtar olur.”',
        ],
      ],
    );
    p(
      'p_garkin',
      ['Dede Garkın', { deri: '#c98a5e', sakal: '#f1ece2', post: 1, tac: '#8a5a34' }],
      'Dört yüz çırağın ustası',
      'Işık bir ceylan postunun üstünde oturuyor. Yaşlı bir Türkmen, dizinde bir yün yumağı. “Dört yüz halife yolladım,” diyor, “her birine bir uç verdim. Yumak hâlâ bende. Sen hangi ucu tutuyorsun?”',
      'Elvan Çelebi’nin anlattığına göre Dede Garkın, Baba İlyas’ın da bağlı olduğu şeyhtir, dört yüz halifesi vardır. Yumak ve sözler kurmacadır.',
      [
        [
          'Çek',
          ['cezbe', 8],
          { h: 4, g: 1 },
          'Anadolu’da dört yüz kapıda bir ip gerildi. Bazıları kapıyı açtı, bazıları kılıcını aldı.',
          { h: 2 },
          'İp gelmedi. “Demek ki öbür ucu da biri tutuyor,” dedi. Sevindi.',
        ],
        ['Ucu yanındakinin eline ver', { o: 2, h: 2 }, '“Halife böyle olunur,” dedi. Yumak bir tur küçüldü.'],
        [
          '“Yün kimin?”',
          { h: 2, k: 1, o: 1 },
          'Güldü, postun altından bir kuzu çıktı. Yarısı kırkılmış, öbür yarısı pazarlık istiyordu.',
        ],
      ],
    );
    g(
      'mr_ana',
      'Yarım kilim',
      0,
      yasli,
      'Ümmet Baba tekkesinde pirin önünde bir kilim, tam ortasından kesik. “İki oba bir düğünde dokumaya başladı,” diyor. “Bir su başı yüzünden kavga çıktı, kestiler. Yarısı yaylada, yarısı ovada. Ortasını dokuyacak iplik lazım. Birinden kırmızısını, birinden mavisini iste. Rengi tutmazsa uyuyanlara sor.”',
      ['Kesik ucu koynuna koy', '“İplik istersin,” dedi, “sana kavgayı anlatırlar. Dinle, ipliği sonunda verirler.”'],
      [
        ['Yedi Uyurlar’da kavgadan eskisini sor', { yer: 3 }],
        ['Avşar obasından kırmızı iplik iste', { yer: 6 }],
        ['Barak obasından mavi iplik iste', { yer: 20 }],
        ['Ümmet Baba tekkesine dön', { yer: 0 }],
      ],
      'Tezgâh kuruldu. İki yanında iki kadın, çeşmedekiler. Hâlâ bakışmıyorlar. İki yumak ortada, pir mekiği sana uzatıyor.',
      [
        [
          'Mekiği kadınların arasına bırak',
          { e: 'Yarım kilim', o: 3, tp: 'avsar', y: 1 },
          'Önce hiçbiri almadı. Sonra ikisi birden uzandı. Sabaha bir karış dokunmuştu, morumsu, ne kırmızı ne mavi. Kesik yeri sana verdiler, omzuna.',
        ],
        [
          'İlk ilmeği yanlış at',
          ['dil', 8],
          { e: 'Yarım kilim', h: 4, k: 1, tp: 'barak' },
          'İkisi birden “öyle olmaz!” diye bağırdı. Aynı anda, aynı sözle. Durdular. Biri güldü, su başı o gülüşte paylaşıldı.',
          { e: 'Yarım kilim', h: 2, tp: 'barak' },
          'Söktüler, yeniden attılar, sana bir daha mekik vermediler. Ama söken eller yan yanaydı.',
        ],
        [
          'Dokumayın, su başına serin',
          { e: 'Yarım kilim', g: 1, h: 3, is: 1 },
          'İki yarım yan yana serildi, arada dört parmak toprak. Beyin adamı suya vergi yazmaya geldi, iki obayı da o dört parmağın üstünde ayakta buldu.',
        ],
      ],
      {
        ana: 1,
        odul: 'Yarım kilim, iki obanın sözü',
        n: 'Ümmet Baba (Himmet Baba), Elbistan’da Hacı Bektaş’ın halifelerinden sayılır; zaviyesini Dulkadir beyi Alâüddevle yaptırmıştır. Avşarlarla Baraklar arasındaki bu kavga ve kilim kurmacadır.',
      },
    );
    g(
      'mr_yurt',
      'Bir karış yurt',
      20,
      kadin2,
      'Barak kadını avucunda bir tutam toprak tutuyor. “Horasan’dan,” diyor. “Dedem bir yere serpecekti, her durduğumuz yerden kaldırdılar. Fırat’a götür, suyu tadına baksın. Kabul ederse Nizip’te bir asma dibine göm. Bizi kaldırırlar, toprağı kaldıramazlar.”',
      ['Toprağı mendiline bağla', '“Dökülürse?” dedin. “Döküldüğü yer yurttur,” dedi.'],
      [
        ['Toprağı Fırat’a göster', { yer: 22 }],
        ['Nizip’te bir asma dibine göm', { yer: 19 }],
        ['Barak obasına haber ver', { yer: 20 }],
      ],
      'Kadın seni uzaktan gördü, mendiline baktı, boş. Obanın hepsi çadırların önünde. Bir bağcı da gelmiş, asmasının dibinde yabancı toprak bulmuş, kime kızacağını arıyor.',
      [
        [
          'Bağcıya “komşun geldi” de',
          ['dil', 8],
          { tp: 'barak', o: 3, e: 'Toprak mendili' },
          'Bağcı uzun düşündü. “Üzümü ortak o zaman,” dedi. Kadın mendili sana geri verdi, ucunda bir tutam kalmış: “Bu da senin yurdun.”',
          { tp: 'barak', o: 1, e: 'Toprak mendili' },
          '“Komşu haber verir,” dedi bağcı, küstü. Ama toprağı çıkarmadı. Mendilin ucunda kalan tutam da sende kaldı.',
        ],
        [
          'Sus, bir salkım uzat',
          { tp: 'barak', h: 2, r: 2, e: 'Toprak mendili' },
          'Kadın bir tane aldı, uzun uzun çiğnedi. “Toprak tuttu,” dedi. Boş mendili koynuna soktu, tam boş değildi.',
        ],
      ],
      { odul: 'Toprak mendili' },
    );
    g(
      'mr_oniki',
      'On iki atlı',
      6,
      kadin,
      '“Oğlum Maraş kalesinde,” diyor Avşar kadını. “On iki kişiydiler, hepsinin atı bizim. Celâl’in peşine süreceklermiş. Şu ağıdı götür, surun dibinde söyle. Atlar sesimi tanır.”',
      ['Ağıdı ezberle', 'Üç kere söyledi, üçü de başkaydı. “Hangisi?” dedin. “Üçü de,” dedi.'],
      [
        ['Ağıdı Maraş kalesinin dibinde söyle', { yer: 11 }],
        ['Avşar obasına dön', { yer: 6 }],
      ],
      'O gece on iki at kişnemiş, kapıyı tekmelemiş, sırtlarında uyuyan biniciyle yaylaya yürümüş. Şimdi oba atları suluyor, oğlanlar utanıyor. Kaleden bir toz bulutu kalkıyor.',
      [
        [
          'Atları yaylanın sisine sürün',
          { tp: 'avsar', g: 2, s: 1, y: 1 },
          'Toz geldi, sis buldu. Sisin içinde on iki at, on iki ayrı yerden kişnedi. Gelenler saymaya kalktı, yirmide bıraktı.',
        ],
        [
          'Atlıları geri yolla, atları alıkoy',
          ['dil', 9],
          { tp: 'avsar', o: 2, s: -2, h: 1 },
          '“Oğlanlar beyin olsun,” dedin, “atlar bizim.” Yayan asker sefere gitmez. Bir haftada on ikisi de kapıdaydı, ayakları su toplamış.',
          { tp: 'avsar', s: 2 },
          'Onbaşı atları da saydı. Yine de iki oğlan “dizim tutmuyor” deyip kaldı, tutuyordu.',
        ],
      ],
      { odul: 'Avşarların dostluğu' },
    );
  });

  // SONLAR
  SONLAR.yedi = [
    'Yedi diyar',
    'Tokat’tan çıktın, yedi kapıdan geçtin. Her birinde bir parça bıraktın: birinde kaşını, birinde adını, birinde korkunu. Geriye taşıyacak bir şey kalmayınca yol da kalmadı. Anadolu’nun üstünde bir gece, yedi ateş aynı anda yandı. Kim yaktı bilinmez. Ama yedisinin dumanı havada birleşti, kısa bir süre, kaşsız bir yüze benzedi. Güldü.',
  ];
  DEFTER.yedi = '“Mezbûr abdalın ne semtte olduğu sual olundukda her semtin ahalisi ‘bizdedir’ dediler.”';
  ESYALAR['Yol lokması'] = [
    'koyun',
    'Her devirde 1 Rızık ve 1 Nefes',
    'Beze sarılı, bölündükçe eksilmiyor. Kapılarda gösterilir, sofralarda bölünür.',
    `<path d="M8 18q16-10 32 0l-3 22q-13 6-26 0z" fill="#f3e6c8" stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round"/><path d="M8 18L4 8l12 5M40 18l4-10-12 5" fill="#c9463a" stroke="#2a1a18" stroke-width="2.200"/><circle cx="24" cy="26" r="8" fill="#c98a4a" stroke="#2a1a18" stroke-width="2"/><path d="M19 24l10 5M20 29l7-7" stroke="#8a5a34" stroke-width="2"/>`,
    null,
    { r: 1, n: 1 },
  ];
}
