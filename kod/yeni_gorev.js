// YENİ GÖREVLER (1.1): Maraş, Antakya ve Konya'nın her birine ikişer yan iş. Düzeni gorev.js'tekiyle aynıdır
{
  const g = (bol, id, ad, yer, yuz, b, al, adim, s, c, ek = {}) =>
      GOREV_YAZ(id, ad, yer, yuz, b, al, adim, s, c, { ...ek, bol }),
    yuz = (kim, deri = '#d9a47c', ek = {}) => ({ deri, baslik: kim, kim, ...ek }),
    neyzen = { deri: '#c98a5e', sakal: '#e8e2da', baslik: 'mevlevi', kim: 'neyzen' };

  g(
    'maras',
    'mr_can',
    'Kösemenin çanı',
    5,
    yuz('avsar', '#c98a5e', { sakal: '#4a3a34' }),
    'Zamantı kıyısında bir Avşar çobanı, sürünün önünde yürüyor, sürü yürümüyor. “Kösemenin çanını vergiye saydılar,” diyor. “Bir çan, bir baş, dediler. Koyunlar yirmi yıldır o sesin ardından gidiyordu. Şimdi hepsi birbirine bakıyor, kim bilecek diye.” Kösemen, koca boynuzlu bir teke, utanmış gibi yere bakıyor.',
    ['Boş kayışı koluna tak', 'Kayışta yirmi yılın teri vardı. Koyunların bir kısmı koluna baktı, umutlandı.'],
    [
      ['Demirciler çarşısına 2 Demir ver, çan döktür', { yer: 10, iste: { D: 2 } }],
      ['Yeni çana ses ver: Ahır Dağı ya da Ceyhan gözesi', { yer: [14, 2] }],
      ['Çobanı bul: Pazarcık düzü ya da Zamantı suyu', { yer: [16, 5] }],
    ],
    'Çanı salladın, ilk seste kalındı, sonra inceldi, duruldu. Çoban kayışa geçiriyor. Tam o sırada beyin sayıcısı tepeden iniyor, elinde defter, belinde eski çan: her adımda çınlıyor. Yirmi yıllık alışkanlık bu, sürü dönüp onun ardına diziliyor.',
    [
      [
        'Bırak dizilsinler, sayıcı önde yürüsün',
        ['dil', 8],
        { tp: 'avsar', o: 2, h: 2, s: -1 },
        'Adam hızlandı, sürü hızlandı. Durdu, durdular. Akşama kadar üç yüz koyunla dolaştı. Sonunda çanı çıkarıp yere koydu, usulca, uyuyan çocuk bırakır gibi.',
        { tp: 'avsar', o: 1, s: 1 },
        'Beyin konağına kadar gittiler. Avluda üç yüz koyun. Çoban arkadan yetişti: “Say bakalım,” dedi, “hangisi beyin.” Bir gecede sayılmadı.',
      ],
      [
        'Yeni çanı kendi boynuna tak, yürü',
        { tp: 'avsar', y: 1, k: 2, h: 1 },
        'Sürünün yarısı senin ardına düştü, yarısı sayıcının. Ortada karşılaştınız. Koyunlar yer değiştirdi, siz değiştirmediniz.',
      ],
      [
        'İki çanı birbirine bağla, dereye as',
        { tp: 'avsar', g: 1, G: 2 },
        'Su çaldı onları, gece gündüz. Sürü artık kimsenin ardına düşmüyor, suya geliyor. Kösemen ilk defa en arkadan yürüdü, manzarayı seyretti.',
      ],
    ],
    {
      odul: 'Avşarların dostluğu',
      n: 'Sürünün önünde giden, boynu çanlı koça ya da tekeye kösemen denir. Çana vergi, çoban ve sayıcı kurmacadır.',
    },
  );
  g(
    'maras',
    'mr_dize',
    'Yarım kalan türkü',
    16,
    yuz('barak', '#b5794f', { sakal: '#8a6a4a' }),
    'Pazarcık düzünde bir Barak ozanı, sazı dizinde, ağzı açık kalmış. “Babam bu türküyü söylerken öldü,” diyor. “Son dizeye gelmişti, nefes aldı, vermedi. Ben oradan başlıyorum, her seferinde aynı yerde duruyorum.” Çevredekiler de aynı yerde duruyor, saygıdan. “Sonunu bilen biri vardır.”',
    ['Türküyü ezberle, sonunda sus', 'Susması söylemesinden zordu. Bütün gün o boşluğu taşıdın, omzun ağrıdı.'],
    [
      ['Türküyü duyan var mı sor: Antep ya da Maraş kalesi', { yer: [17, 11] }],
      ['Yankıya söyle: Dülük mağarası ya da Karkamış taşları', { yer: [18, 21] }],
      ['Ozanı bul: Barak obası ya da Pazarcık düzü', { yer: [20, 16] }],
    ],
    'Kalede yaşlı bir nöbetçi babasını tanımıştı: “Her gece başka türlü bitirirdi,” dedi. Yankı da yalnız senin söylediğini geri verdi, sonuna bir nefes ekleyerek. Şimdi ozan sana bakıyor. Oba toplanmış. Uzakta bir at sesi: iskân memuru geliyor, “türkünüz bitince kalkın,” demişti.',
    [
      [
        'Nefes alınan yerde sen nefes ver',
        ['cezbe', 8],
        { tp: 'barak', h: 4, n: 1 },
        'Söz çıkmadı, yalnız nefes. Ozan dinledi, gözünü sildi: “Tamam,” dedi, “buydu.” Memur bitti mi diye sordu. “Yok,” dediler, “yeni başladı.”',
        { tp: 'barak', h: 2 },
        'Nefesin kısa geldi. Ozan seninkinin üstüne kendi nefesini koydu, obadakiler onun üstüne. Rüzgâr çıktı sandılar.',
      ],
      [
        '“Bitmesin. Bittiği gün kalkacaksınız”',
        { tp: 'barak', o: 3, is: 1 },
        'Ozan sazı yanındaki çocuğa verdi, o da yanındakine. Memur kırk gün bekledi, sonra o da bir dize söyledi. Türkü hâlâ sürüyor.',
      ],
      [
        'Nöbetçinin hatırladığı üç sonu da söyle',
        ['dil', 8],
        { tp: 'barak', y: 1, h: 2 },
        'Birincide ağladılar, ikincide güldüler, üçüncüde kavga çıktı. “Üçü de babam,” dedi ozan, sevinçle, kavgaya karıştı.',
        { tp: 'barak', k: 1, h: 1 },
        'Sıralarını karıştırdın. Baştan sona, sondan başa. Ozan güldü: “Bu da benimki olsun.”',
      ],
    ],
    {
      odul: 'Barakların dostluğu',
      n: 'Barak havalarında göç, iskân ve ayrılık anlatılır; bilinen örnekler daha sonraki yüzyıllardandır. Ozan, babası ve memur kurmacadır.',
    },
  );
  g(
    'antakya',
    'at_dolap2',
    'Susan dolap',
    19,
    yuz('nus', '#c98a5e', { sakal: '#2b1526' }),
    'Demirköprü’de koca bir su dolabı duruyor, dönmüyor. Altında bir Nusayri bahçıvan oturmuş, kulağı tahtada. “İnlemesi kesildi,” diyor. “Yüz yıldır inlerdi, biz ona göre uyur, ona göre uyanırdık. Üç gündür köyde kimse uyumadı. Bahçe kuruyor, ona yanmıyorum, sessizliğe yanıyorum.”',
    ['Sen de kulağını daya', 'İçinden çok uzak bir gıcırtı geldi. Dolap uyumuyordu, sıra bekliyordu.'],
    [
      ['Dolabın kırık kanatlarına 3 Kereste getir', { yer: 19, iste: { K: 3 } }],
      ['Defne pınarından bir tas su al', { yer: 3 }],
      ['Demirköprü’ye, dolaba dön', { yer: 19 }],
    ],
    'Kanatlar takıldı, pınarın suyu mile döküldü. Dolap bir gerindi. Tam o ara beyin su emini geldi, yanında bir mühür: “Dönerse yazarım,” diyor. “Her dönüşü bir akçe.” Bahçıvan dolaba bakıyor, dolap ırmağa.',
    [
      [
        '“Dönen dolap değil ki, ırmak”',
        ['dil', 8],
        { tp: 'nus', s: -2, o: 1 },
        'Emin ırmağa baktı, deftere baktı. Asi’yi yazmaya kalktı, ırmak ters akıyordu, yazı da ters çıktı. Mührü suya düştü, dolap onu yukarı taşıyıp geri döktü, bütün gün.',
        { tp: 'nus', s: 1, h: 1 },
        '“O zaman ırmak ödesin,” dedi. Bir ibrik su aldı, vergi diye götürdü. Yolda içti.',
      ],
      [
        'Kanada tutun, dolapla beraber dön',
        ['cesaret', 8],
        { tp: 'nus', h: 4 },
        'Çıktın, gökteydin. İndin, sudaydın. Üçüncü dönüşte dolap inledi, sen inledin, köyde herkes aynı anda uyudu. Emin de.',
        { tp: 'nus', h: 2, r: -1 },
        'Tepede tuttun, dipte bıraktın. Seni sudan çıkardılar, dolap dönmeye devam etti. “Bir yolcu istiyormuş,” dedi bahçıvan.',
      ],
      [
        'Dolabı gece döndürün, gündüz dursun',
        { tp: 'nus', o: 2, tf: -1 },
        'Emin gündüz baktı, duruyor. Gece uyuyordu, ninni gibi geldi. Bahçeler ay ışığında sulandı, iyi saklanmış bir sır oldu bu, herkes bildi.',
      ],
    ],
    {
      odul: 'Nusayrilerin dostluğu',
      n: 'Asi ırmağının su dolapları dönerken çıkardıkları iniltiyle bilinir. Irmak kuzeye aktığı için adı “asi”ye yorulur. Bahçıvan ve su emini kurmacadır.',
    },
  );
  g(
    'antakya',
    'at_can',
    'Çanın dili',
    12,
    { deri: '#e0ae82', sakal: '#6a4a34', kulah: '#4a3a4a' },
    'Kebusiye’de zeytinin dalında bir çan asılı, rüzgârda sallanıyor, ses yok. “Dili yok,” diyor köyün Ermeni zangocu. “Çalmak yasak. Dedem dilini söküp saklamış, bulmasınlar diye. İyi saklamış, biz de bulamıyoruz.” Tahtaya bir tokmak vuruyor, köy toplanıyor. “Bununla idare ediyoruz. Ama çan üşüyor.”',
    ['Çanın içine bak', 'Karanlıktı, yuvarlaktı, bir kuş yuva yapmıştı. “O oturuyor şimdilik,” dedi zangoç.'],
    [
      ['Mağara kilisesindeki keşişe sor', { yer: 21 }],
      ['Titus’un tünelinde duvarı yokla', { yer: 9 }],
      ['Kebusiye’ye, zangoca dön', { yer: 12 }],
    ],
    'Keşiş “su sesinin bittiği yer” demişti. Tünelin orta yerinde, bir taşın ardında buldun: demirden bir dil, keçeye sarılı. Şimdi zangocun avucunda. Kuş çanın ağzından başını uzatmış. Yolun başında kaleden iki yasakçı, terlemiş, kulakları kabarık.',
    [
      [
        'Dili tak, bir kere vur',
        ['cesaret', 9],
        { tp: 'erm', h: 3, g: 2, s: 1 },
        'Bir ses çıktı, dağdan döndü, denizden döndü. Yasakçılar külahlarını çıkarmış buldular kendilerini. “Biz bir şey duymadık,” dedi biri. “Bir daha vurur musun?” dedi öteki.',
        { tp: 'erm', g: 1, s: 2 },
        'Çan boğuk çıktı, kuş yuvası içindeydi. Yasakçılar duydu, yazdı: “Bir öksürük.” Yazarken elleri titredi.',
      ],
      [
        'Dili kuşun yuvasının altına koy, kalsın',
        { tp: 'erm', G: 3, h: 1 },
        'Kuş üstüne oturdu, demir ısındı. Yasakçılar çana baktı: içinde kuş var, dedi, geçti. Baharda dört yavru çıktı, dördü de ince ince öttü.',
      ],
      [
        'Dilden bir tokmak yap, tahtaya vurun',
        { tp: 'erm', o: 2, y: 1 },
        'Tahta, demiri görünce derinden konuştu. Yasak çanaydı, tahtaya değildi. Yasakçılar kitabı açtı, kapattı, zeytin yediler.',
      ],
    ],
    {
      odul: 'Ermenilerin dostluğu',
      n: 'Osmanlı ülkesinin çoğu yerinde çan çalmak yasaktı; kiliseler cemaati tahta ya da demir levhaya vurarak çağırırdı. Köylerin 1519’da burada olması ve çanın hikâyesi kurmacadır.',
    },
  );
  g(
    'konya',
    'kn_perde',
    'Perdenin ardında dönen',
    22,
    { deri: '#dba67a', yazma: '#fdf6e8' },
    'Alâeddin tepesinde yaşlı bir kadın oturuyor, ayak parmakları kıpır kıpır. “Kırk yıl türbenin perdesi ardında dinledim,” diyor. “Beri yanda onlar döndü, öte yanda ben. Kimse görmedi. Bir gece perde rüzgârda açıldı, dede beni gördü. Sustu. Ertesi hafta perdeyi biraz daha geniş astırdı.” Göğe bakıyor. “Bir kere de bunun altında döneyim.”',
    ['“Etekliğini kim diksin?”', '“Kumaşı sen bul,” dedi. “Dikişi ben kırk yıldır aklımda dikiyorum, bitmek üzere.”'],
    [
      ['Zerkûb çarşısında 2 Adak ver, ak bez al', { yer: 1, iste: { A: 2 } }],
      ['Meram bağlarındaki neyzeni çağır', { yer: 16 }],
      ['Alâeddin tepesine çık', { yer: 22 }],
    ],
    'Gün batıyor. Bez biçilmiş, dikilmiş, rüzgârı bekliyor. Neyzen bir taşa oturmuş. Aşağıdan üç sofu koşarak çıkıyor: “Perdesiz olmaz!” Kadın eteğini düzeltiyor. “Perde aşağıda kaldı,” diyor, “getirin isterseniz.”',
    [
      [
        'Ney başlasın, sen de karşısında dön',
        ['cezbe', 8],
        { tp: 'mev', h: 4, n: 1 },
        'Döndü. Ak etek açıldı, tepe döndü, ova döndü. Sofular tutunacak yer aradı, birbirine tutundu, onlar da döndü. Kadın durduğunda gece olmuştu.',
        { tp: 'mev', h: 2 },
        'Sen düştün, o düşmedi. “Kırk yıl prova yaptım,” dedi, elini uzattı.',
      ],
      [
        'Sofulara “gözünüzü yumun, perde olur”',
        ['dil', 8],
        { tp: 'mev', k: 1, o: 2, h: 1 },
        'Yumdular. Eteğin sesini duydular yalnız. Biri ağladı. “Kırk yıldır duyduğum rüzgâr buymuş,” dedi.',
        { tp: 'mev', k: 2, h: 1 },
        'Üçü de parmaklarının arasından baktı. Üçü de öbürünü ayıpladı.',
      ],
      [
        'Şehrin kadınlarını tepeye çağır',
        { tp: 'mev', y: 2, is: 1 },
        'Önce üç kişi geldi, sonra bir mahalle. Tepe ak çiçek açtı sandılar aşağıdan. Kadı da sandı, mevsimini sordu.',
      ],
    ],
    {
      odul: 'Mevlevîlerin dostluğu',
      n: 'Eflâkî, Mevlânâ’nın Konya’da kadınların toplantılarına da katıldığını, orada semâ edildiğini anlatır. Bu sahnedeki kadın ve sofular kurmacadır.',
    },
  );
  g(
    'konya',
    'kn_tarti',
    'Beyin parmağı',
    4,
    { deri: '#b5794f', biyik: 1, sac: '#1b1517', bas: '#1f4e8c' },
    'Buğday pazarında koca bir terazi. Hamal iki gözü de boşaltmış, seni çağırıyor: “Bak.” Boş terazi yavaşça bir yana yatıyor, beyin gözünün yanına. “On yıl önce kapan emini parmağını koymuştu,” diyor. “Emin öldü, parmağı kaldı.” Kimse terazinin üstünü göremiyor, herkes yatık yere göre eğilmiş yürüyor.',
    ['Boş göze üfle', 'Bir an doğruldu, sonra yine yattı. “Nefesin temiz,” dedi hamal, “ama terazi alışkın.”'],
    [
      ['Tuz yolunda tuzcunun taşını iste', { yer: 6 }],
      ['O taşı Mevlânâ türbesinin eşiğinde bir gece beklet', { yer: 3 }],
      ['Buğday pazarına dön, taşı tart', { yer: 4 }],
    ],
    'Taş eşikte bir gece yattı, sabah hem ağırlaşmış hem hafiflemişti. Pazar etrafında toplandı. Yeni kapan emini de geldi, elleri arkasında, parmaklarını saklıyor. Köylüler çuvallarını dizmiş, on yılın eksiği de sıraya girmiş.',
    [
      [
        'Taşı boş göze koy, geri çekil',
        ['cezbe', 8],
        { o: 3, h: 2 },
        'Terazi doğruldu, bir ses çıkardı, bel kütürdemesi gibi. Bütün pazar da doğruldu. Birbirlerinin yüzünü gördüler, tanışmayan çıktı.',
        { o: 1, h: 1 },
        'Yarıya kadar geldi. “Yarısı da bizde,” dedi hamal, belini tuttu, doğrulttu.',
      ],
      [
        'Emini teraziye oturt',
        ['cesaret', 8],
        { g: 2, o: 1, is: 1 },
        'Oturdu, öbür gözde bir avuç buğday vardı. Buğday ağır bastı. Emin havada kaldı, ayaklarını salladı, hoşuna gitti, indirmediler.',
        { g: 1, s: 1 },
        'Oturmadı, ama teraziye bakıp bakıp zayıfladı. O yıl kendi ekmeğini hep iki kere tarttı.',
      ],
      [
        'Teraziyi yan yatır, sofra yapın',
        { r: 2, y: 1, o: 1 },
        'İki göz iki büyük tabak oldu. Herkes getirdiğini koydu, kimse ne kadar diye sormadı. Hamal ilk defa oturarak yedi.',
      ],
    ],
    {
      odul: 'Pazarın hayır duası',
      n: 'Şehre gelen buğday, kapan denen pazarda büyük terazilerle tartılır, vergisi orada alınırdı. Parmak hikâyesi kurmacadır.',
    },
  );
}
