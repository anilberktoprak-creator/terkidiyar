// KALENDERİ SÖZLÜĞÜ
// [anahtar, ad, bölüm, tek satır, açıklama, oyunda, kaynak, kartlarda aranacak kök]
const SOZ_BOLUM = {
  kim: ['Kim bunlar?', '#c22f25'],
  esya: ['Üstünde, elinde', '#8f5530'],
  hal: ['Hâl ve söz', '#7d4a88'],
  kisi: ['Pirler, kişiler', '#0e4b52'],
  diyar: ['Diyarlar, topluluklar', '#1f5a52'],
  devlet: ['Devlet ve toprak', '#5a2f18'],
};
const KAYNAK = {
  har: ['TDV, Edib Harâbî', 'https://islamansiklopedisi.org.tr/edib-harabi'],
  tahir: ['TDV, Baba Tâhir-i Uryân', 'https://islamansiklopedisi.org.tr/baba-tahir-i-uryan'],
  rom: ['Abdal ve Çingene kimliği üzerine', 'https://dergipark.org.tr/en/download/article-file/3392676'],
  tab: ['Sarıkaya, Seyfeli: Kırşehir Abdal/Teber dili', 'https://dergipark.org.tr/tr/download/article-file/156808'],
  taht: ['TDV, Tahtacılar', 'https://islamansiklopedisi.org.tr/tahtacilar'],
  drs: ['Tunceli Ü., Kureyşan ocağı', 'https://dergipark.org.tr/tr/download/article-file/616621'],
  mns: ['Baba Mansur ocağı', 'https://dergipark.org.tr/tr/download/article-file/5408284'],
  suc: ['TDV, Şeyh Şücâüddin Külliyesi', 'https://islamansiklopedisi.org.tr/seyh-sucauddin-kulliyesi'],
  bun: ['TDV, Bünyâmin Ayâşî', 'https://islamansiklopedisi.org.tr/bunyamin-ayasi'],
  ant: ['16. yüzyılda Antakya üzerine makale', 'https://dergipark.org.tr/en/download/article-file/183114'],
  hzz: ['Hatay’da Hızır inanışları üzerine makale', 'https://dergipark.org.tr/en/download/article-file/2581080'],
  erk: ['Antakya’da Ermeni köyleri üzerine makale', 'https://dergipark.org.tr/en/download/article-file/998331'],
  mvl: ['TDV, Mevleviyye', 'https://islamansiklopedisi.org.tr/mevleviyye'],
  mvk: ['TDV, Mevlânâ Külliyesi', 'https://islamansiklopedisi.org.tr/mevlana-kulliyesi'],
  dvc: ['TDV, Dîvâne Mehmed Çelebi', 'https://islamansiklopedisi.org.tr/divane-mehmed-celebi'],
  sms: ['TDV, Şems-i Tebrîzî', 'https://islamansiklopedisi.org.tr/sems-i-tebrizi'],
  kon: ['16. yüzyılda Konya üzerine makale', 'https://dergipark.org.tr/tr/download/article-file/398702'],
  sim: ['Genç Simeon', 'https://en.wikipedia.org/wiki/Simeon_the_Younger'],
  dulk: ['TDV, Dulkadıroğulları', 'https://islamansiklopedisi.org.tr/dulkadirogullari'],
  avs: ['Dulkadirli Türkmenleri üzerine makale', 'https://dergipark.org.tr/tr/download/article-file/258202'],
  brk: ['Barak Türkmenleri üzerine makale', 'https://dergipark.org.tr/tr/download/article-file/757275'],
  elb: ['Elbistan’daki zaviyeler üzerine makale', 'https://dergipark.org.tr/tr/download/article-file/2344863'],
  kls: ['TDV, Kalender Şah', 'https://islamansiklopedisi.org.tr/kalender-sah'],
  teke: ['TDV, Teke-ili', 'https://islamansiklopedisi.org.tr/teke-ili'],
  mah: ['Seyyid Gazi’nin yıllık merasimleri', 'https://www.academia.edu/33101281/'],
  hgz: ['Hüseyin Gazi Tekkesi, 2014', 'https://dergipark.org.tr/en/download/article-file/2580349'],
  guz: ['A. Güzel, Kaygusuz Abdâl Külliyatı, s. 117–128', ''],
  kal: ['TDV, Kalenderiyye', 'https://islamansiklopedisi.org.tr/kalenderiyye'],
  darb: ['TDV, Çârdarb', 'https://islamansiklopedisi.org.tr/cardarb'],
  hay: ['TDV, Haydariyye', 'https://islamansiklopedisi.org.tr/haydariyye--tarikat'],
  kut: ['TDV, Kutbüddin Haydar', 'https://islamansiklopedisi.org.tr/haydar-kutbuddin'],
  abd: ['TDV, Abdal', 'https://islamansiklopedisi.org.tr/abdal'],
  bac: ['TDV, Bâciyân-ı Rûm', 'https://islamansiklopedisi.org.tr/baciyan-i-rum'],
  barak: ['TDV, Barak Baba', 'https://islamansiklopedisi.org.tr/barak-baba'],
  hallac: ['TDV, Hallâc-ı Mansûr', 'https://islamansiklopedisi.org.tr/hallac-i-mansur'],
  nes: ['TDV, Nesîmî', 'https://islamansiklopedisi.org.tr/nesimi'],
  bed: ['TDV, Bedreddin Simâvî', 'https://islamansiklopedisi.org.tr/bedreddin-simavi'],
  otm: ['TDV, Otman Baba', 'https://islamansiklopedisi.org.tr/otman-baba'],
  kabz: ['TDV İslâm Ansiklopedisi', 'https://islamansiklopedisi.org.tr/'],
  fena: ['TDV, Fenâ', 'https://islamansiklopedisi.org.tr/fena'],
  nus: ['TDV, Nusayrîlik', 'https://islamansiklopedisi.org.tr/nusayrilik'],
  cel: ['TDV, Celâlî isyanları', 'https://islamansiklopedisi.org.tr/celali-isyanlari'],
  dev: ['TDV, Devran', 'https://islamansiklopedisi.org.tr/devran'],
  kes: ['Keşkül-i fukara üzerine makale', 'https://dergipark.org.tr/en/download/article-file/2581187'],
  kab: [
    'Osmanlı’dan Cumhuriyet’e İstanbul’da esrar tekkeleri',
    'https://dergipark.org.tr/tr/pub/atauniad/article/1501801',
  ],
  cur: ['Klasik şiirde abdallar üzerine makale', 'https://dergipark.org.tr/en/download/article-file/2506081'],
  ocak: [
    'A. Y. Ocak, Kalenderi dervişleri ve Osmanlı yönetimi',
    'https://isamveri.org/pdfdrg/D194335/2011/2011_OCAKAY3.pdf',
  ],
  sent: [
    'A. A. Şentürk, Bir Kalender dervişinin profili',
    'https://isamveri.org/pdfdrg/D03262/2015_8/2015_8_SENTURKAA.pdf',
  ],
  sir: ['A. Selçuk, Sıraç Türkmenlerinde inanışlar', 'https://dergipark.org.tr/tr/download/article-file/4903584'],
  hur: [
    'S. Şengül, Hurufilik ve Alevi-Bektaşi inancı',
    'https://abked.de/index.php/abked/article/download/453/347/1351',
  ],
  bark: ['Ö. L. Barkan, Kolonizatör Türk dervişleri', 'https://dergipark.org.tr/en/download/article-file/261397'],
  kiv: ['Kıvılcımlı’nın devlet teorisi üzerine', 'https://dergipark.org.tr/tr/download/article-file/3569475'],
  kay: ['Kaygusuz Abdal’ın bir şathiyesi üzerine', 'https://dergipark.org.tr/tr/download/article-file/1962957'],
  dgr: ['B. Bağcı, Kuruluş döneminde Kalenderi gruplar', 'https://dergipark.org.tr/en/download/article-file/1323204'],
};
const SOZLUK = [
  [
    'kalender',
    'Kalender',
    'kim',
    'Dünyayı kapıda bırakan',
    'Mala, makama, evliliğe ve başkalarının ne diyeceğine sırtını dönen gezgin derviş. Kelimenin nereden geldiği kesin bilinmiyor; Farsça, Yunanca ve Sanskritçe kökler önerilmiş. Kalenderilik tek bir tarikat değil, birbirine benzeyen birçok topluluğun ortak adıdır.',
    'Oynadığın kişi bir kalenderdir; yurdunu, adını ve malını geride bırakıp yola çıkar.',
    'kal',
    /kalender/i,
  ],
  [
    'abdal',
    'Abdal',
    'kim',
    'Birinin yerine geçen',
    'Arapçada “karşılık, yerine geçen” anlamındaki kelimelerin çoğulundan gelir. Tasavvufta dünyayı ayakta tutan gizli ermişler için kullanıldı, Anadolu’da zamanla gezgin derviş demek oldu. Osman Gazi devrinden itibaren anılan Rum abdalları, kalenderilerin Anadolu’daki en ünlü koludur.',
    'Yolda karşına çıkan bölüklerin çoğu abdaldır.',
    'abd',
    /abdal/i,
  ],
  [
    'isik',
    'Işık',
    'kim',
    'Devletin defterindeki ad',
    'Osmanlı belgelerinde kalenderi dervişlerine çoğu zaman “ışık”, topluluğa “ışık taifesi” denir. Yazan kâtip bunu övgü olarak kullanmaz; kelime sık sık şikâyet, sürgün ve teftiş yazılarında geçer.',
    'Yola çıktığın yer Işıklar zaviyesidir. Sonlarda devletin defteri de senden böyle söz eder.',
    'ocak',
    /ışık taifesi|ışıklar/i,
  ],
  [
    'torlak',
    'Torlak',
    'kim',
    'Genç ve dizginsiz derviş',
    'Osmanlı ülkesinde saçını sakalını kazıtan, çoğu genç gezgin dervişlere verilen adlardan biri. Kelime Türkçede “henüz terbiye edilmemiş tay” anlamına da gelir. Şeyh Bedreddin’in yoldaşlarından Torlak Kemal bu adı taşır.',
    'Giriş hikâyesinde halkın taktığı adlar arasında geçer.',
    'ocak',
    /torlak/i,
  ],
  [
    'cavlaki',
    'Cavlakî',
    'kim',
    'Kıl yelekli, tüysüz yüzlü',
    'Cemâleddin Sâvî’nin izinden giden kalenderiler. Adları giydikleri kaba yün yelekten, “cevlak”tan gelir. Bugün “cascavlak” derken kullandığımız kelime de onlara uzanır.',
    'Niksarlı Ebubekir’in türbesinde sorulan kaşsız şeyh bir Cavlakî’dir.',
    'kal',
    /cavlak/i,
  ],
  [
    'haydari',
    'Haydarî',
    'kim',
    'Bıyığını bırakan, demir takan',
    'Kutbüddin Haydar’a bağlanan topluluk. Kalenderilerden en kolay bıyıklarıyla ayrılırlardı: sakalı kazır, bıyığa dokunmazlardı. Boyunlarında, bileklerinde demir halkalar, yanlarında çan taşırlardı.',
    '“Çatalda bir bölük” kartında karşına çıkarlar.',
    'hay',
    /haydar[îi]/i,
  ],
  [
    'bektasi',
    'Bektaşî',
    'kim',
    'Kalabalığı içine alan yol',
    'Hacı Bektaş Velî’ye bağlanan tarikat. Devlet kalenderileri sıkıştırdıkça bu toplulukların çoğu Bektaşiliğin çatısı altına girdi; pek çok âdetleri orada yaşamaya devam etti.',
    'Son eşikte her zaman açık olan kapı budur. Yaşatır, ama biraz da değiştirir.',
    'kal',
    /bekta[şs]/i,
  ],
  [
    'melamet',
    'Melâmet',
    'kim',
    'Kınanmayı göze almak',
    'İyiliğini saklayıp kusurunu göstermek, halkın gözünde küçülmeyi göze almak. Amaç, beğenilme arzusunu yani benliği kırmaktır. Kalenderiler bu anlayışı uç noktasına taşıdı: kınanmaktan kaçmadılar, üstüne yürüdüler.',
    'Kınanma ölçüsü bu yüzden düşmanın değildir, yüksekken Hâl kazandırır.',
    'kal',
    /melam|melâm|kınan/i,
  ],
  [
    'baci',
    'Bâciyân-ı Rûm',
    'kim',
    'Anadolu’nun bacıları',
    'Âşıkpaşazâde, 15. yüzyılda Anadolu’da dört topluluk sayar: gaziler, ahiler, abdallar ve bacılar. Hacı Bektaş’ın sırlarını Hatun Ana adlı bir kadına emanet ettiğini yazar. Bu topluluğu başka kaynaklar pek anmadığı için niteliği tartışmalıdır.',
    'Rum bacısı karakteriyle onların yolundan yürüyebilirsin.',
    'bac',
    /hatun ana|bacı/i,
  ],
  [
    'kizilbas',
    'Kızılbaş',
    'kim',
    'Kızıl başlıklılar',
    'Safevî yoluna bağlı, on iki dilimli kızıl başlık giyen Türkmenler. Osmanlı–Safevî çekişmesinde Anadolu’daki Kızılbaşlar isyan, takip ve sürgün yaşadı. Devlet zamanla bu adı bir suçlama gibi kullandı.',
    'Sürgünler kartında ve âşığın aslan hikâyesinde karşına çıkarlar.',
    'cel',
    /kızılbaş/i,
  ],
  [
    'sirac',
    'Sıraç',
    'kim',
    'Tokat’ın ışık taşıyanları',
    'Tokat ve çevresinde yaşayan, Hubyar ocağıyla ilişkili Alevi Türkmen topluluklarına verilen ad. Kelime Arapçada kandil, ışık demektir. Kalenderilerle doğrudan bağları bu oyunun hayalidir, kanıtlanmış bir iddia değildir.',
    '“Sır ve ışık” sonu bu hayalin üstüne kuruldu.',
    'sir',
    /sıraç/i,
  ],
  [
    'hurufi',
    'Hurufî',
    'kim',
    'Yüzde harf okuyan',
    'Fazlullah Esterâbâdî’nin 14. yüzyılda kurduğu öğretiye bağlı olanlar. Varlığın sırrını harflerde, harflerin en güzel yazıldığı yeri de insan yüzünde ararlar: kaşlar, kirpikler ve saç yüzün hatlarıdır.',
    'Hurufi karakteri ve Harf Mirza bu yoldandır.',
    'hur',
    /huruf/i,
  ],
  [
    'nusayri',
    'Nusayrî',
    'kim',
    'Mâna, isim, kapı',
    'Daha çok Antakya ve Suriye çevresinde yaşayan, Hz. Ali’ye ilahi bir anlam yükleyen topluluk. İnançlarında üç ad öne çıkar: mâna olarak Ali, isim ya da perde olarak Muhammed, kapı olarak Selman. Öğreti ehil olmayana açılmaz.',
    '“Ayn, Mim, Sin” kartındaki ihtiyar bu üç harften söz eder. Antakya diyarının topluluğudur, el alırsan her devirde Şüphe azalır.',
    'nus',
    /nusayr/i,
  ],
  [
    'darb',
    'Çehar darb',
    'esya',
    'Dört vuruş',
    'Saçı, sakalı, bıyığı ve kaşı kazıtmak. Farsça “dört” ile Arapça “vuruş” kelimelerinden gelir. Kıl, sevgiliyle seven arasındaki perdeye, güneşi örten buluta benzetilir. İlk uygulayanın Cemâleddin Sâvî ve arkadaşları olduğuna inanılır.',
    'Oyun bu dört vuruşla başlar.',
    'darb',
    /dört vuruş|çehar darb|darb/i,
  ],
  [
    'tavk',
    'Tavk',
    'esya',
    'Boyundaki demir',
    'Demirden halka. Haydarîler boyunlarına, bileklerine, ayaklarına takardı; boyundakine tavk-ı Haydarî denirdi. Dünya bağlarından vazgeçişin, bir yola boyun vermenin işareti sayılır.',
    'Dervişin boynunda durur. “Demir halka” kartında döven ustayla tanışırsın.',
    'hay',
    /tavk|demir halka/i,
  ],
  [
    'post',
    'Post',
    'esya',
    'Yatak, hırka, makam',
    'Gezgin dervişin sırtındaki hayvan derisi. Geceleri yatak, soğukta giysidir. Tekkelerde ise şeyhin oturduğu yerdir, “posta oturmak” başa geçmek demektir. Aynı deri, iki ayrı hayat.',
    'Tekke yolunun ikinci rütbesi boş bir postla gelir. Köpeği de oturtabilirsin.',
    'sent',
    /\bpost/i,
  ],
  [
    'keskul',
    'Keşkül',
    'esya',
    'Kibri kıran çanak',
    'Dervişin sadaka topladığı kap; çoğu zaman zincirle asılır. Dilenmek karın doyurmak için değil, kibri kırmak için istenirdi. Toplanan akşam ortaya dökülür, eşit bölünürdü.',
    'Dilen düğmesi keşkülünü uzatır. İlk devrin sonunda herkes keşkülünü boşaltır.',
    'kes',
    /keşkül/i,
  ],
  [
    'nefir',
    'Nefir',
    'esya',
    'Boynuzdan boru',
    'Hayvan boynuzundan yapılan üflemeli çalgı. Abdallar yolda, dilenirken ve meclislerde üflerdi. Sesi uzağa gider; geldiklerini haber verir, bazen de uyarırdı.',
    'Konakta üfleyebilirsin: Kınanma, Şüphe ve İsyan artar.',
    'sent',
    /nefir/i,
  ],
  [
    'teber',
    'Teber',
    'esya',
    'Dervişin baltası',
    'Uzun saplı küçük balta. Yolda korunmaya, odun kesmeye yarar; dervişin elinde benliği kesmenin de işaretidir. Bektaşilikte sembol olarak yaşadı.',
    'Bulursan Cesaret kazandırır.',
    'kes',
    /teber/i,
  ],
  [
    'cerag',
    'Çerağ',
    'esya',
    'Uyandırılan ışık',
    'Kandil, mum, ocak ışığı. Tekkelerde yakılmaz, “uyandırılır”; söndürülmez, “dinlendirilir”. Bir ocaktan ötekine taşınması, sözün ve emanetin taşınması sayılır.',
    'Her seçimin yanında bir çerağ yanar, düğmelerin üstünde fare imlecin de çerağ olur. Hubyar’ın ateşinden de yakabilirsin.',
    'sir',
    /çerağ/i,
  ],
  [
    'curadan',
    'Cür’adan',
    'esya',
    'Esrar kabı',
    'Abdalların belinde taşıdığı küçük kap; içinde esrar bulunurdu. Klasik şiirde abdalı tarif ederken nefir, keşkül ve teberle birlikte anılır.',
    'Konakta dolaştırınca bir meclis kurulur.',
    'cur',
    /cür.?a/i,
  ],
  [
    'kabak',
    'Kabak',
    'esya',
    'Su kabağından nargile',
    'İçi oyulup kurutulmuş su kabağına bir kamış geçirilir, içine su konur. Osmanlı anlatılarında ocakçı kabağı uyandırır, kabak halkada sırayla dolaşır, sonunda “cilâ” diye herkese tatlı dağıtılır. Bu ayrıntılar 1519’dan sonraki yüzyıllardan gelir; o yıl için böyle bir tarif yok.',
    'Cür’adanını dolaştırınca mecliste elden ele geçer.',
    'kab',
    /kaba[kğ]/i,
  ],
  [
    'esrar',
    'Esrar, hayran',
    'hal',
    'Sırlar ve şaşkınlık',
    '“Esrar” Arapçada “sır”ın çoğuludur; maddeye de bu ad verilmiş. “Hayran” ise hem şaşıp kalmak hem bu maddenin etkisinde olmaktır. Abdal şiiri iki anlamı bile bile birbirine karıştırır. Kaynaklar kullanıldığını yazar, çoğu da bunu kınar.',
    '“Esrar meclisi” ve cür’adan kartlarında kelimenin iki yüzü de vardır.',
    'cur',
    /esrar|hayran/i,
  ],
  [
    'halmakam',
    'Hâl ve makam',
    'hal',
    'Gelen ile kazanılan',
    'Sûfîler ikisini ayırır. Hâl, kulun çabası olmadan kalbe gelir ve gider: sevinç, korku, coşku gibi. Makam ise emekle varılan, yerleşilen duraktır. Kuşeyrî haller için bağış, makamlar için kazanç der.',
    'Oyunda da Hâlin yürüdükçe solar. Makamın yükseldikçe Hâlin düşeceği taban yükselir, ama adın da duyulur, zarlar zorlaşır.',
    'dev',
    /\bmakam/i,
  ],
  [
    'fena',
    'Fenâ fillah',
    'hal',
    'Hak’ta yok olmak',
    'Kulun kendi varlığını görmez olması. Damla denize düşünce damlalığı biter, ama su bitmez. Sûfîler bunu ölmeden önce ölmek diye de anlatır.',
    'Yıl sonuna 8 Hâl’le varırsan Fena kapısı açılır.',
    'fena',
    /\bfen[âa]/i,
  ],
  [
    'beka',
    'Bekâ billah',
    'hal',
    'Geri dönüş',
    'Yok oluştan sonra Hak ile var kalmak. Fenâda kalan yolun yarısındadır; bekâya eren insanların arasına döner, işine bakar.',
    'Bekâ sonunda bir köyde su taşırsın.',
    'fena',
    /bek[âa]/i,
  ],
  [
    'mevcut',
    'Vahdet-i mevcut',
    'hal',
    'Var olan ne varsa O',
    'Varlıkların toplamını Hakk’ın kendisi bilmek. Vahdet-i vücut ise gerçek varlığın yalnız Hak’ta olduğunu, eşyanın onun görünüşü olduğunu söyler. İkisi sık karıştırılır; ilki yüzyıllar boyunca küfür sayılıp kovuşturuldu.',
    'Oyunun sözü bu cümlenin üstünde döner: taş da, köpek de, sen de.',
    'ocak',
    /mevcut|var olan ne/i,
  ],
  [
    'hulul',
    'Hulûl',
    'hal',
    'İçine yerleşmek',
    'Tanrı’nın bir insanda ya da varlıkta yerleştiği düşüncesi. Ana akım kelâm bunu reddeder. Kalenderiler, Hurufiler ve benzer topluluklar mahkemelerde sık sık bu inançla suçlandı.',
    'Hulul kartında dağ yolunda köz gözlü bir kadın önünde bu soruyla karşılaşırsın.',
    'ocak',
    /hul[ûu]l/i,
  ],
  [
    'kabz',
    'Kabz ve bast',
    'hal',
    'Daralmak ve açılmak',
    'Kalbin sıkılıp kapanması ve genişleyip ferahlaması. Tasavvufta birbirini kovalayan iki hâldir; biri korkuya, öteki ümide yakındır.',
    'Huyuna ters davrandıkça Kabz dolar. Dolunca bast gelir, taşarsın.',
    'kabz',
    /\bkabz|\bbast\b/i,
  ],
  [
    'semah',
    'Semah, devran',
    'hal',
    'Dönmek',
    'Müzikle, nefesle, halka olup dönmek. Tarikatlarda ayakta dönülerek yapılan zikre devran denir; ağır başlar, giderek hızlanır. Kalenderilerin raksı ise çanlı, borulu ve kural tanımazdı.',
    'Semah dön dersen Hâlin artar. Her dönüşte durabilir ya da bir daha dönebilirsin; düşersen kazandığın gider, Kınanma ve Şüphe gelir. Müzik çalarda “Halka zikri” bu gidişi taklit eder.',
    'dev',
    /sema|devran/i,
  ],
  [
    'selman',
    'Selmana çıkmak',
    'hal',
    'Dilenmenin adı',
    'Dervişlerin dilenmeye verdiği ad. Selmân-ı Fârisî’nin köle olduğu, her şeyini yitirip yola düştüğü günlere gönderme yapar.',
    '“Selmana çıkmak” kartında bu geleneği denersin.',
    'kes',
    /selmana/i,
  ],
  [
    'sathiye',
    'Şathiye',
    'hal',
    'Ters söz',
    'İlk duyuşta saçma ya da küfür gibi gelen, içinde başka bir anlam taşıyan söz. Hallâc’ın “Ene’l-Hak”ı en ünlüsüdür. Kaygusuz Abdal bunu güldüren, şaşırtan bir şiire çevirdi.',
    'Deliye yatmanın sözle yapılanıdır.',
    'kay',
    /şathiye|ene.?l.?hak/i,
  ],
  [
    'yuf',
    'Yuf borusu',
    'hal',
    'Yuf olsun demek',
    'Abdalların boruyla “yuf” çekmesi; dünyaya, zalime, kibre söylenen bir geçiş sözü. Alay ile beddua arasında bir yerdedir.',
    'Pazarda beylere yuf çekebilirsin. Kılıç yolunun sonu da bu adı taşır.',
    'sent',
    /\byuf/i,
  ],
  [
    'riza',
    'Rıza şehri',
    'hal',
    'Paranın bilinmediği yer',
    'Alevi anlatılarında, kimsenin kimseye zulmetmediği, her şeyin rızayla alınıp verildiği şehir. Yolcu ekmeğe para uzatır, fırıncı parayı tanımaz.',
    'Ortaklık yolunun sonunda kurabilirsin.',
    'sir',
    /rıza şehri/i,
  ],
  [
    'heyhat',
    'Heyhat Sahrası',
    'hal',
    'Düşün içindeki çöl',
    'Kaygusuz Abdal’ın Kitâb-ı Maglata’sında dervişin düşünde kendini bulduğu uçsuz çöl. Orada aksakallı kılığında şeytanla güreşir, peygamberlerin meclisine uğrar, on iki kapılı bir şehre girer. Sonunda o çölün de şehrin de kendi varlığı olduğunu anlar.',
    '9. makamda uyku kapısı açılır. Konakta “Uykuya yat” dersin, her devirde bir kez.',
    'guz',
    /heyhat|sahra/i,
  ],
  [
    'devriye',
    'Devriye',
    'hal',
    'Dondan dona dolaşmak',
    'Varlığın Hak’tan çıkıp taşta, bitkide, hayvanda, insanda dolaşarak yine Hakk’a döndüğünü anlatan düşünce ve bunu söyleyen şiirler. Kaygusuz “gâh” diye başlayan satırlarında kendini bir testi, bir balık, bir ceylan, satılan bir kul olarak anlatır.',
    'Yol bitince “Başka bir donda doğ” dersin.',
    'guz',
    /devriye|\bdonda\b|\bdonunu/i,
  ],
  [
    'azazil',
    'Azâzil',
    'kisi',
    'Şeytanın eski adı',
    'İslam geleneğinde İblis’in, huzurdan kovulmadan önce taşıdığı ad diye anlatılır. Kaygusuz’un düşünde yüzü nurlu, tespihli bir ihtiyar olarak çıkar: kötülük kendini en çok saygın görünenin içinde saklar.',
    'Heyhat Sahrası’nda karşına çıkarsa torbasını kapabilirsin.',
    'guz',
    /azâzil|azazil/i,
  ],
  [
    'behlul',
    'Behlûl-i Dânâ',
    'kisi',
    'Bağdat’ın bilge delisi',
    'Harun Reşid zamanında yaşadığı anlatılan, deli görünüp doğruyu söyleyen kişi. Halk hikâyelerinde halifeye bile takılır. Deliye yatarak konuşmanın atası sayılır.',
    'Düşte köprünün başında bekler, yakandan içeri girer.',
    'guz',
    /behl[ûu]l/i,
  ],
  [
    'savi',
    'Cemâleddin Sâvî',
    'kisi',
    'Kaşını kazıyan pir',
    'İran’da Sâve’de doğdu, Şam’da ve Dimyat’ta yaşadı, 1232 dolaylarında öldü. Dağınık bir eğilim olan kalenderilik onunla kurallı bir yola döndü. Menkıbeye göre Şam’da bir mezarın yanında çıplak bir ermişe rastlar, dokununca tüyleri dökülür.',
    'Mavi ışıkta karşına çıkabilir. Giriş hikâyesinde mezarda oturan odur.',
    'kal',
    /s[âa]v[îi]|cem[âa]leddin/i,
  ],
  [
    'haydar',
    'Kutbüddin Haydar',
    'kisi',
    'Ateşe giren, suya giren',
    'Horasan’da Zâve’de yaşamış Türk asıllı derviş, 13. yüzyıl başlarında öldü. Kışın buzlu suya, yazın ateşe girdiği anlatılır. Haydarîler adını ondan alır.',
    'Tavkı döven demirci onun yolundandır.',
    'kut',
    /kutbüddin/i,
  ],
  [
    'barak',
    'Barak Baba',
    'kisi',
    'Boynuzlu külahlı hemşeri',
    'Tokatlı olduğu yazılan, Sarı Saltuk’un müridi derviş. Boynuzlu külahı, aşık kemikleri ve çanlarıyla dans ederek dolaşır, ayı ve maymun taklidi yapardı. 1307’de Gîlân’da öldürüldü. “Barak” köpek demektir; bu adı ona şeyhinin verdiği anlatılır.',
    '“Hemşeri” kartında seninle konuşur.',
    'barak',
    /barak baba|boynuzlu külah/i,
  ],
  [
    'kaygusuz',
    'Kaygusuz Abdal',
    'kisi',
    'Şakayla derin söyleyen',
    '14. yüzyıl sonu ile 15. yüzyıl başında yaşamış, Abdal Musa’nın müridi şair. Beylik ailesinden geldiği anlatılır. Türkçeyi, yemekleri ve kahkahayı tasavvufun içine soktu.',
    'Mavi ışıkta çıkan pirlerden biridir.',
    'kay',
    /kaygusuz/i,
  ],
  [
    'bektas',
    'Hacı Bektaş Velî',
    'kisi',
    'Güvercin donunda gelen',
    '13. yüzyılda Horasan’dan Anadolu’ya gelip Sulucakarahöyük’e yerleşti. Baba İlyas çevresindendi, isyana katılmadı. Bektaşilik ondan çok sonra kurumlaştı.',
    'Kucağında bir geyik ile bir aslan, kavgasız biçimde görünür; menkıbede Anadolu’ya güvercin donunda geldiği anlatılır.',
    'abd',
    /hacı bekta/i,
  ],
  [
    'babailyas',
    'Baba İlyas',
    'kisi',
    'Boz atlı',
    'Amasya dolaylarında yaşayan Türkmen şeyhi. Halifesi Baba İshak’la anılan Babaî isyanı 1240’ta Selçuklu devletini sarstı, Malya ovasında kanlı biçimde bastırıldı. Rum abdallarının kökü bu çevreye dayandırılır.',
    '“Boz atlı” kartında konuşur.',
    'dgr',
    /baba ilyas|babaî/i,
  ],
  [
    'otman',
    'Otman Baba',
    'kisi',
    'Padişaha “sen kimsin” diyen',
    '15. yüzyılda Rumeli’de dolaşan, Fatih’le konuştuğu anlatılan güçlü abdal piri. 1478’de öldü. 1492’de II. Bayezid’e düzenlenen suikast ona bağlı bir dervişe yüklenince Rumeli’deki birçok derviş Anadolu’ya sürüldü.',
    'Yıldırımı kamçı gibi tutarak görünür.',
    'otm',
    /otman/i,
  ],
  [
    'nesimi',
    'Seyyid Nesîmî',
    'kisi',
    'Derisi yüzülen şair',
    'Hurufi şair. “Hak bendedir” dediği için 15. yüzyıl başlarında Halep’te öldürüldü, derisinin yüzüldüğü anlatılır. Alevi-Bektaşi geleneğinin yedi ulu ozanından sayılır.',
    'Derisini omzunda taşıyarak görünür.',
    'nes',
    /nes[îi]m[îi]/i,
  ],
  [
    'bedreddin',
    'Şeyh Bedreddin',
    'kisi',
    'İsyan eden kazasker',
    'Osmanlı’nın en yüksek yargı makamına çıkmış bir âlim. Yoldaşları Börklüce Mustafa ve Torlak Kemal’in isyanlarının ardından 1420’de, bazı araştırmacılara göre 1416’da Serez’de asıldı. Mal ortaklığı fikri kendi eserlerinde açıkça geçmez, daha çok Börklüce’ye bağlanır.',
    'Cübbesi yırtık olarak görünür.',
    'bed',
    /bedreddin/i,
  ],
  [
    'hallac',
    'Hallâc-ı Mansûr',
    'kisi',
    '“Ben Hakk’ım”',
    'Pamuk atıcısı lakabıyla anılan sûfî. “Ene’l-Hak” sözüyle tanındı, 922’de Bağdat’ta idam edildi. Alevi-Bektaşi yolunda “dâr-ı Mansur” onun darağacının adıdır.',
    'Havada pamuk uçuşurken gelir.',
    'hallac',
    /hall[âa]c/i,
  ],
  [
    'hubyar',
    'Hubyar Sultan',
    'kisi',
    'Baltalı derviş',
    '16. yüzyılda Tokat Almus’ta Tekeli dağı eteğinde yer açıp zaviye kuran pir. Bugün Sıraçların bağlandığı ocaklardan biri onun adını taşır.',
    'Gürgençukuru’nda karşılaşırsın. O zaman daha çatısı bile yoktu.',
    'sir',
    /hubyar/i,
  ],
  [
    'celal',
    'Şeyh Celâl',
    'kisi',
    'Mağaradaki mehdi',
    '1519’da Tokat dolaylarında mehdi olduğunu duyurup ayaklanan Bozoklu derviş. Bazı kaynaklarda Celâl, bazılarında Celâl oğlu Şah Velî diye geçer. İsyan kısa sürede bastırıldı, sonraki isyanlara da bu adla “Celâlî” dendi.',
    'Oyunun geçtiği yıl budur. Mağaraya girip yüzüne bakabilirsin.',
    'cel',
    /cel[âa]l(?!eddin)/i,
  ],
  [
    'seyidgazi',
    'Seyyid Gazi Tekkesi',
    'diyar',
    'Kalenderilerin merkezi',
    'Eskişehir’in Seyitgazi ilçesindeki tekke, Battal Gazi’ye bağlanan mezarın çevresinde kuruldu. 15. ve 16. yüzyılda Rum abdallarının ve kalenderilerin Anadolu’daki en önemli merkeziydi. 1556-58 arasında Kanunî’nin emriyle abdallardan temizletildi, bir kısmı Kütahya kalesinde hapsedildi. 1572’den sonra bazı tavizlerle geri dönmeye başladılar.',
    'Seyitgazi diyarının zaviyesidir. Kütahya kalesindeki boş hücre bu geleceği haber verir.',
    'abd',
    /seyyid gazi|seyitgazi/i,
  ],
  [
    'mahya',
    'Mahya',
    'diyar',
    'Abdalların güz buluşması',
    'Abdalların her yıl Seyyid Gazi’de toplanıp yaptığı şenlik. Osmanlı kayıtlarında güzün yapılan bu törenlerden söz edilir; Avrupalı bir gezgin adını “mahya” diye aktarır. Tef, kudüm, boynuz çalınır, semah dönülürdü. Bugünkü ramazan mahyasıyla karıştırma.',
    'Seyitgazi’de Mahya meydanı durağında kurulur.',
    'mah',
    /mahya/i,
  ],
  [
    'suca',
    'Şücâeddin Velî',
    'diyar',
    'Seyitgazi’nin dağ dervişi',
    '15. yüzyılda yaşamış, Sultan Şücâ diye de anılan Kalenderî şeyhi. Aslanbey köyündeki külliyesi 16. yüzyılın ilk çeyreğine tarihlenir. Vâhidî, abdalların yanında “Baba Şücâ çomağı” taşıdığını yazar.',
    'Seyitgazi’de hem durak hem de ışıkta görünen pirdir.',
    'suc',
    /şücâ/i,
  ],
  [
    'teberler',
    'Teberler, Kırşehir Abdalları',
    'diyar',
    'Davulun ve gizli dilin sahibi',
    'Kırşehir ve çevresinde yaşayan, müzikle ve düğün çalgıcılığıyla tanınan topluluk. Kendilerine Teber derler, kendi aralarında Teberce denen gizli bir meslek dili konuşurlar. Teber aynı zamanda derviş baltasının adıdır. Kökenleri üzerine görüşler değişir, Türkmen oldukları da peripatetik topluluklarla ilişkileri de tartışılır.',
    'Kırşehir diyarının topluluğudur. El alırsan nefir üflemek Şüphe getirmez.',
    'tab',
    /teberler|teberce|teber oba/i,
  ],
  [
    'ahi',
    'Ahilik',
    'diyar',
    'Kapısı, sofrası açık esnaf',
    '13. yüzyıldan beri Anadolu’da esnafı ve şehirli gençleri bir araya getiren kardeşlik düzeni. Kırşehir’de Ahi Evran dericilerin pîri sayılır. Ankara ahileri 13. ve 14. yüzyılda şehirde söz sahibiydi. 16. yüzyıla gelindiğinde ahilik esnaf loncalarının düzenine karışmıştı.',
    'Kırşehir ve Ankara’nın topluluğudur. El alırsan malzeme 1 ucuzlar.',
    'kal',
    /\bahi(ler|lik|\b)/i,
  ],
  [
    'babai',
    'Babaîler ve Malya ovası',
    'diyar',
    '1240’ın ayaklanması',
    'Baba İlyas ve Baba İshak’ın çevresinde toplanan Türkmenler 1240’ta Selçuklu devletine başkaldırdı. Ayaklanma Kırşehir yakınındaki Malya ovasında kanla bastırıldı. Hacı Bektaş’ın da bu çevreden geldiği kabul edilir.',
    'Kırşehir’de Malya ovası durağında toprağın altından çıkar.',
    'kal',
    /babaî|malya/i,
  ],
  [
    'kadincik',
    'Kadıncık Ana',
    'diyar',
    'Yolu sürdüren kadın',
    'Hacı Bektaş’ı Karahöyük’te evinde ağırladığı, ondan sonra yolunu sürdürdüğü anlatılan kadın. Kaynaklarda Fatma Bacı, Kutlu Melek adları da geçer; aynı kişi olup olmadıkları tartışılır.',
    'Kırşehir’de evine uğrarsın, ışıkta da görünebilir.',
    'bac',
    /kadıncık/i,
  ],
  [
    'kalenderc',
    'Kalender Çelebi',
    'diyar',
    'Dergâhtan çıkan isyan',
    'Hacı Bektaş soyundan geldiği söylenen Kalender, 1527’de Osmanlı’ya karşı en büyük ayaklanmalardan birinin başına geçti. Elbistan yakınındaki Başsaz yaylasında yenildi ve öldürüldü.',
    'Kırşehir’in ana işinde arkada duran genç çelebi odur.',
    'kls',
    /kalender çelebi|adı kalender/i,
  ],
  [
    'melami2',
    'Bayramî Melâmîleri',
    'diyar',
    'Hiçbir şey belli etmeyenler',
    'Hacı Bayram’dan sonra taç ve hırkayı bırakan, zikrini göstermeyen kol. Pirlerinden Bünyâmin Ayâşî’nin Kütahya kalesinde hapsedildiği anlatılır; ölüm tarihi tartışmalıdır. Kalender kınanmayı arar, bu Melâmî ise fark edilmemeyi.',
    'Ankara diyarında Ayaş durağında karşına çıkar.',
    'bun',
    /bünyâmin|melâmîler/i,
  ],
  [
    'hgazi',
    'Hüseyin Gazi Tekkesi',
    'diyar',
    'Ankara’nın kalenderi tepesi',
    'Ankara’nın doğusundaki tepede, Battal Gazi’nin babası sayılan Hüseyin Gazi’ye bağlanan tekke. 15. yüzyılda Ankara’daki Kalenderî zaviyeleri arasında anılır, 17. yüzyılda da başında Kalenderî kökenli bir şeyh vardı.',
    'Ankara diyarının zaviyesidir.',
    'hgz',
    /hüseyin gazi/i,
  ],
  [
    'tahtaci',
    'Tahtacılar',
    'diyar',
    'Ağaçtan destur isteyenler',
    'Batı ve Güney Anadolu’da ağaç kesip tahta biçerek geçinen Alevi Türkmen topluluğu. 16. yüzyıl tahrir defterlerinde “cemaat-i Tahtacıyan” diye geçerler. Yanınyatır ve Hacı Emirli adlı iki ocağa bağlıdırlar. Çoğunlukla Ağaçerilerin devamı sayılırlar, karşı çıkan araştırmacılar da vardır.',
    'Elmalı diyarının topluluğudur. El alırsan topladığın Kereste artar.',
    'taht',
    /tahtacı/i,
  ],
  [
    'asi',
    'Asi ırmağı',
    'diyar',
    'Ters akan su',
    'Lübnan’dan doğup kuzeye akan, Amik ovasında batıya dönüp Antakya’dan geçerek denize dökülen ırmak. Eskiçağdaki adı Orontes’tir. Köprüsünden geçen mallardan alınan damga, 16. yüzyıl defterlerinde ayrı bir gelirdir.',
    'Antakya’da su duraklarında Şüphe’yi azaltır.',
    'ant',
    /asi’|asi ırmağı/i,
  ],
  [
    'habib',
    'Habib-i Neccar',
    'diyar',
    'Şehrin öbür ucundan koşan marangoz',
    'Yâsîn sûresinde elçilere inanmayan şehre uzak ucundan koşup gelen ve öldürülen kişinin, gelenekte Antakyalı marangoz Habib olduğu söylenir. Şehrin yaslandığı dağ onun adını taşır.',
    'Antakya diyarının zaviyesi onundur, ışıkta da görünür.',
    'hzz',
    /habib-i neccar/i,
  ],
  [
    'musadagi',
    'Musa Dağı Ermenileri',
    'diyar',
    'Denize bakan altı köy',
    'Samandağ’ın kuzeyindeki dağda yaşayan Ermeni köylüleri. Köyler 17. yüzyılın sonundan beri belgelidir, daha eskisi kesin değildir. İpekböcekçiliği ve tarakçılıkla geçinirlerdi, sabaha kadar dövülen harisa toplu sofralarıdır.',
    'Antakya diyarının topluluğudur. El alırsan her devirde Demir ve Adak gelir.',
    'erk',
    /musa dağı|ermeni kızı|ermeni nine/i,
  ],
  [
    'simeon',
    'Genç Simeon',
    'diyar',
    'Direğin üstünde yaşayan',
    '521’de Antakya’da doğan, çocukken bir direğin üstüne çıkıp ömrünü direklerde geçiren keşiş. 596 dolayında öldü. Son direğinin çevresindeki manastırın yıkıntısı Samandağ yakınındadır.',
    'Antakya’da direğinin dibi bir duraktır.',
    'sim',
    /simeon/i,
  ],
  [
    'mevlana',
    'Mevlânâ Celâleddin',
    'diyar',
    'Kürsüden inip dönen',
    '1207’de doğup 1273’te Konya’da ölen şair ve âlim. Mesnevî’yi yazdı. Şems-i Tebrîzî ile karşılaşınca dersi bırakıp semâa yöneldi. Türbesi 1274’te yapıldı; üstündeki dilimli kubbeye Kubbe-i Hadrâ denir.',
    'Konya’da türbesi bir duraktır, kendisi ışıkta görünür.',
    'mvk',
    /mevlânâ/i,
  ],
  [
    'mevlevi',
    'Mevlevîler',
    'diyar',
    'Matbahta pişen, neyle dönen',
    'Mevlânâ’nın yolundan gidenlerin tarikatı. Uzun keçe külahlarına sikke, geniş etekli giysilerine tennure denir. Yola girmek isteyen matbahta bin bir gün hizmet ederdi. 1519’da başlarında Mevlânâ soyundan bir çelebi vardı.',
    'Konya diyarının topluluğudur. El alırsan her devirde Rızık ve Hâl gelir.',
    'mvl',
    /mevlev[iî]|sikke(?!n)|matbah/i,
  ],
  [
    'sems',
    'Şems-i Tebrîzî',
    'diyar',
    'Kaybolan dost',
    '1244’te Konya’ya gelip Mevlânâ’nın hayatını değiştiren gezgin derviş. 1247’de ortadan kayboldu. Öldürüldüğü de söylenir, çekip gittiği de; ne olduğu bilinmez.',
    'Konya diyarının ana işi ondan haber götürmektir.',
    'sms',
    /şems/i,
  ],
  [
    'divane',
    'Dîvâne Mehmed Çelebi',
    'diyar',
    'Hem Mevlevî, hem Kalender',
    'Karahisar’ın Mevlevî şeyhi. Saçını, sakalını, kaşını, bıyığını kazıtır, Kalenderî kılığında kırk abdalla gezerdi. Konya’daki türbeyi ziyaret ettiği anlatılır. 1544’ten sonra öldü.',
    'Konya yolunda karşına çıkabilir.',
    'dvc',
    /dîvâne mehmed|karahisar’dan gelen/i,
  ],
  [
    'obruk',
    'Obruk',
    'diyar',
    'Yerin çökmüş gözü',
    'Yer altındaki kireçtaşını su oyunca üstünün çökmesiyle oluşan yuvarlak, derin çukur. Konya ovasında çoktur, kiminin dibinde göl durur.',
    'Konya diyarında göl ve han iki ayrı duraktır.',
    'kon',
    /obru[kğ]/i,
  ],
  [
    'avsarlar',
    'Avşarlar',
    'diyar',
    'Ağıdı diriye de yakanlar',
    'Oğuz boylarından biri. 16. yüzyılda Dulkadirli Türkmenleri içinde anılırlar; defterlerdeki Avşar cemaatleri Adana’da kışlar, Niğde ve Elbistan yaylalarına çıkar. Kadınların doğaçlama yaktığı ağıtlarla tanınırlar.',
    'Maraş diyarının topluluğudur. El alırsan Dil artar.',
    'avs',
    /avşar/i,
  ],
  [
    'baraklar',
    'Baraklar',
    'diyar',
    'Yurt arayan obalar',
    'Horasan’dan geldiklerini anlatan Türkmen topluluğu. Bir anlatıya göre 16. yüzyıl başında Yozgat ve Sivas çevresindeydiler. 1691’de Rakka’ya iskân edildiler, bugünkü Antep, Nizip ve Karkamış köylerine sonra yerleştiler. Uzun havaları göçü anlatır.',
    'Maraş diyarının topluluğudur, oyunda yolda ve yurt ararken görünürler. El alırsan her devirde Rızık gelir.',
    'brk',
    /barak(lar| oba| ova| kadın| ozan)/i,
  ],
  [
    'alibey',
    'Şehsuvaroğlu Ali Bey',
    'diyar',
    'Dulkadir ülkesinin son beyi',
    '1515’te Yavuz Sultan Selim tarafından Dulkadir ülkesinin başına getirildi, 1519’da Celâlîlerin bastırılmasına katıldı. 1522’de vezir Ferhad Paşa’nın çağrısıyla gittiği Artukova’da çocuklarıyla birlikte öldürüldü, ülkesi eyalet yapıldı.',
    'Maraş’ta güz gelince atlı toplar, Şüphe’yi artırır.',
    'dulk',
    /ali bey/i,
  ],
  [
    'ummetbaba',
    'Ümmet Baba',
    'diyar',
    'Elbistan’daki tekke',
    'Hacı Bektaş’ın halifelerinden sayılır, türbesi Elbistan’dadır. Himmet Baba da denir. Dulkadir beyi Alâüddevle yanına cami, zaviye ve medrese yaptırdı.',
    'Maraş diyarının zaviyesi onundur.',
    'elb',
    /ümmet baba/i,
  ],
  [
    'dedegarkin',
    'Dede Garkın',
    'diyar',
    'Baba İlyas’ın şeyhi',
    '13. yüzyılda yaşamış Türkmen babası. Göksun yakınında zaviyesi vardı; I. Alâeddin Keykubad’ın ona on yedi köy vakfettiği yazılır. Zaviye 1526 defterinde de geçer.',
    'Maraş’ta hem durak hem de ışıkta görünen pirdir.',
    'elb',
    /garkın/i,
  ],
  [
    'abdalmusa',
    'Abdal Musa',
    'diyar',
    'Kaygusuz’un piri',
    '14. yüzyılda yaşamış, tekkesi Elmalı’nın Tekke köyünde bulunan ünlü derviş. Kaygusuz Abdal onun yanında yetişti. Geyikli Baba’ya pamuk içinde kor gönderdiği, karşılığında geyik sütü aldığı anlatılır.',
    'Elmalı diyarının zaviyesi onundur, ışıkta da görünür.',
    'guz',
    /abdal musa/i,
  ],
  [
    'sahkulu',
    'Şahkulu ayaklanması',
    'diyar',
    '1511, Teke yöresi',
    'Şahkulu Baba Tekeli’nin başını çektiği ayaklanma 1511’de Antalya çevresinde başladı, topraksız köylüleri, Türkmenleri, dirliği elinden alınmış sipahileri topladı. Önderi aynı yıl öldü. Teke’deki kızılbaş gruplardan Modon ve Koron’a sürülenler oldu.',
    'Elmalı’da Yalınlı köyünün boş evleri ondan kalmıştır.',
    'teke',
    /şahkulu|karabıyık/i,
  ],
  [
    'ocak',
    'Ocak, talip, pir',
    'diyar',
    'El ele, el Hakk’a',
    'Alevilikte kutsal sayılan bir soya ve onun yürüttüğü yola ocak denir. Talip pirine, pir de kendi mürşidine bağlıdır; halka böyle kapanır. Dersim’de Kureyşan, Baba Mansur, Ağuiçen, Derviş Cemal, Sarı Saltuk başlıca ocaklardandır. Yazılı kaynaklar geç başladığı için erken tarihleri kesin değildir.',
    'Dersim’in topluluğudur. El alırsan Teftiş geç dolar.',
    'drs',
    /ocakları|ağuiçen|mürşid/i,
  ],
  [
    'kureys',
    'Kureyş ile Baba Mansur',
    'diyar',
    'Ayı, yılan ve yürüyen duvar',
    'Dersim’in en bilinen menkıbesi. Kureyş ayıya biner, yılanı kamçı yapar. Baba Mansur da ördüğü duvara binip onu karşılar. Cansızı yürüttüğü için Kureyş onun elini öper. Duvarın Mazgirt’in Muhundu köyünde olduğuna inanılır.',
    'Dersim’de Yürüyen duvar ve Bağin kalesi duraklarında yaşarsın.',
    'mns',
    /kureyş|baba mansur/i,
  ],
  [
    'duzgun',
    'Düzgün Baba ve Munzur',
    'diyar',
    'Dağ ve su',
    'Düzgün Baba, Nazımiye’deki kutsal dağın ve orada kaybolan ermişin adıdır. Munzur ise sütü döküldüğü yerden kaynaklar çıkan çobandır. Dersim’de dağ, su, ağaç ve yaban keçisi kutsal sayılır; doğan güneşe karşı dua edilir.',
    'Dersim’de iki ayrı durakta karşına çıkarlar.',
    'drs',
    /düzgün baba|munzur/i,
  ],
  [
    'tahir',
    'Baba Tâhir-i Uryân',
    'diyar',
    'Çıplak, dörtlüklerin şairi',
    '11. yüzyılda Hemedan ve Luristan çevresinde yaşadı. Kalender bir hayat sürdü, dûbeytî denen kısa şiirleri dilden dile dolaştı. “Uryân” çıplak demektir. Ehl-i Hak geleneğinde ulu bir kişi sayılır.',
    'Dersim’de donmuş bir havuzun ortasında görünür.',
    'tahir',
    /tâhir/i,
  ],
  [
    'pirsultan',
    'Pir Sultan Abdal',
    'diyar',
    'Asılan şair',
    'Sivas’ın Banaz köyünde yaşadığı, Hızır Paşa’nın emriyle Sivas’ta asıldığı anlatılan Alevi ozanı. Yaşadığı yüzyıl kesin değildir; çoğunlukla 16. yüzyıl denir. Yedi ulu ozandan sayılır.',
    'Sivas’ta zamanı aşarak gelir, Banaz’da ise henüz çocuktur.',
    'kabz',
    /pir sultan|banaz/i,
  ],
  [
    'roman',
    'Romanlar',
    'diyar',
    'Körüğün ve ayının ustası',
    'Osmanlı belgelerinde “Kıptî” ya da “Çingene” diye yazılan, demircilik, kalaycılık, ayıcılık ve müzikle geçinen topluluklar. Kimi göçer, kimi yerleşikti. Kırşehir Abdallarıyla sık sık karıştırılırlar, ama iki topluluk kendini ayrı görür.',
    'Tokat ve Ankara’da rastlarsın. El alırsan dilenince Rızık artar.',
    'rom',
    /\broman|çingene/i,
  ],
  [
    'harabi',
    'Edip Harâbî ve Vahdetnâme',
    'kisi',
    'Yok iken var eden biz',
    '19. yüzyılın sonunda İstanbul’da yaşamış Bektaşî şairi, bahriyede kâtipti. TDV 1853-1916 tarihlerini verir, 1917 diyenler de var. En ünlü şiiri Vahdetnâme’de konuşan “biz”dir: yaradılışı, cenneti cehennemi, peygamberleri bu “biz” anlatır. Kimi yerde bilerek alay eder, çünkü ayrılığı ciddiye almaz.',
    'Uyku kapısı açılınca düşte üç durakta görünür. Üçünü de görmek Tayy-i zaman dalının şartıdır.',
    'har',
    /harâbî|vahdetnâme/i,
  ],
  [
    'tayy',
    'Tayy-i mekân, tayy-i zaman',
    'hal',
    'Yolun ve vaktin katlanması',
    'Ermişlerin bir anda uzak bir yere varmasına tayy-i mekân, kısa bir vakte uzun bir zamanı sığdırmasına tayy-i zaman denir. Menkıbelerde sık geçer. Tayy, dürmek, katlamak demektir.',
    'Yol ağacının tacındaki iki daldır.',
    'kabz',
    /tayy-i/i,
  ],
  [
    'feyz',
    'Feyz, himmet, makam',
    'hal',
    'Yolda biriken',
    'Feyz, taşıp gelen bereket demektir; tasavvufta gönle akan manevi verimi anlatır. Himmet, pirin ya da kişinin bütün gücüyle yönelmesi, el uzatmasıdır. Makam ise yolda emekle varılan duraktır.',
    'Olaylar Feyz verir, dolunca makamın yükselir, Himmetle ağaçtan dal açarsın.',
    'kabz',
    /himmet|feyz/i,
  ],
  [
    'hizir',
    'Hızır',
    'kisi',
    'Kapıya dilenci gibi gelen',
    'Halk inancında ölümsüzlük suyunu içmiş, darda kalanın imdadına yetişen ermiş. Alevi geleneğinde kışın adına oruç tutulur, cem yapılır. Hıdrellez onun İlyas’la buluştuğu bahar günüdür. Kaygusuz, esrar şiirinde kırmızı donlu atlı için “Hızır donudur donu” der.',
    'Kırmızılı atlı kartında, kış ve bahar olaylarında izine rastlarsın. Antakya’nın ana işi onun kıyısında biter.',
    'kabz',
    /hızır|hıdrellez/i,
  ],
  [
    'tahrir',
    'Tahrir defteri',
    'devlet',
    'Sayılmak',
    'Osmanlı’nın köy köy tuttuğu kayıt: vergi verecek haneler, toprak, ürün. Bugün o günün Anadolu’sunu büyük ölçüde bu defterlerden biliyoruz. Yazılmak, vergilenmek demekti.',
    'Teftiş dolunca emin defteriyle gelir. Her sonda da bir satır yazar.',
    'bark',
    /tahrir|defter/i,
  ],
  [
    'dirlik',
    'Dirlik, timar',
    'devlet',
    'Hizmete karşılık gelir',
    'Bir toprağın vergi gelirinin, hizmet karşılığı sipahiye bırakılması. Toprak satılmaz, geliri verilirdi. Kıvılcımlı burada göçebe eşitliğinin bir izini görür; dirliği elinden alınan sipahiler ise isyanların insan kaynağı oldu.',
    'Dirliksiz Durmuş bunlardan biridir.',
    'kiv',
    /dirlik|timar/i,
  ],
  [
    'iltizam',
    'İltizam, mukataa',
    'devlet',
    'Gelirin mezata çıkması',
    'Devletin bir gelir kaynağını açık artırmayla peşin paraya, bir kişiye bırakması. Alan, verdiğini fazlasıyla çıkarmaya bakardı. Köylü için efendinin adı değişir, yükü artardı.',
    'Her devirde iki yer mezatta satılır, kırmızı bayrak dikilir.',
    'kiv',
    /mezat|kesim|iltizam|mukataa/i,
  ],
  [
    'bac',
    'Bac',
    'devlet',
    'Geçiş parası',
    'Yoldan, köprüden, pazardan geçen maldan alınan vergi. Akçesi olmayan için yol, bacın olduğu yerde biterdi.',
    'Beyin yerine düşersen istenir. Kılıç’ta ikinci rütbeye çıkarsan istenmez.',
    'bark',
    /\bbac\b|\bbacı öde/i,
  ],
  [
    'zaviye',
    'Zaviye',
    'devlet',
    'Yolda bir kapı',
    'Yolcunun parasız doyduğu, dervişlerin kaldığı küçük tekke. Barkan, bu dervişlerin ıssız yerleri tarlaya, bağa, değirmene çevirip köylere çekirdek olduğunu kayıtlardan gösterir. Hizmete karşılık vergiden muaf tutulurlardı.',
    'Yeterli malzemeyle sen de kurabilirsin.',
    'bark',
    /zaviye/i,
  ],
  [
    'kadi',
    'Kadı, subaşı',
    'devlet',
    'Mühür ve sopa',
    'Kadı şehirde hem yargıç hem yöneticiydi, subaşı düzeni zorla sağlardı. Kalenderilere “ehl-i sünnet üzere olmamak” gibi suçlamalar yöneltilir, uslanan bırakılır, uslanmayan sürülür ya da hapsedilirdi.',
    'Yirmi üçüncü kare kadınındır. Havlamak ilk seferde işe yarar.',
    'ocak',
    /\bkadı(?!n)|subaşı/i,
  ],
  [
    'caldiran',
    'Çaldıran',
    'devlet',
    'İki hükümdar, bir ova',
    '1514’te Yavuz Selim ile Şah İsmail’in savaşı. Osmanlı kazandı. Anadolu’da Safevî yanlısı sayılanlara baskı bu dönemde arttı; 1511’deki Şahkulu isyanının yarası da tazeydi.',
    'Hikâye bundan beş yıl sonra başlar. Gazi karakteri oradan dönmüştür.',
    'cel',
    /çaldıran/i,
  ],
  [
    'kivilcimli',
    'Osmanlı Tarihinin Maddesi',
    'devlet',
    'Oyunun öfkesi nereden geliyor?',
    'Hikmet Kıvılcımlı’nın kitabı. Ona göre sınıfsız göçebe toplulukların eşitlikçi geleneği çürümüş medeniyetleri yıkan bir güçtür; Osmanlı da böyle başlamış, sonra tefeci-bezirgân sermaye toprağı ve devleti ele geçirmiştir. Bu bir yorumdur, tarihçiler arasında tartışmalıdır.',
    'Kesim, tefeci ve kazan kartları bu gözle yazıldı.',
    'kiv',
    /kıvılcımlı|ilkel sosyalizm|bezirgân/i,
  ],
];
{
  const $ = i => document.getElementById(i),
    CIZ = {
      darb: '<path d="M20 78L74 24l12 12-54 54z" fill="#dfe6ea" stroke="#2b1526" stroke-width="3"/><path d="M12 92l20-20 12 12-20 20z" fill="#8f5530" stroke="#2b1526" stroke-width="3"/><path d="M64 84q14-10 28-2M70 98q12-8 24-2" stroke="#2b1526" stroke-width="4" fill="none" stroke-linecap="round"/>',
      tavk: '<ellipse cx="55" cy="56" rx="40" ry="34" fill="none" stroke="#6f7d88" stroke-width="15"/><ellipse cx="55" cy="53" rx="40" ry="34" fill="none" stroke="#dfe6ea" stroke-width="4"/><path d="M49 82h12v16H49z" fill="#6f7d88" stroke="#2b1526" stroke-width="3"/>',
      post: '<path d="M55 8q14 8 22 4 6 14 20 16-8 14-2 26 0 18-14 26 2 14-8 20-10-10-18-8-8-2-18 8-10-6-8-20Q15 72 15 54q6-12-2-26 14-2 20-16 8 4 22-4z" fill="#8f5530" stroke="#2b1526" stroke-width="3"/><g fill="#5a2f18"><circle cx="40" cy="42" r="6"/><circle cx="70" cy="36" r="5"/><circle cx="58" cy="62" r="7"/><circle cx="34" cy="66" r="4"/><circle cx="78" cy="60" r="4"/></g>',
      keskul:
        '<path d="M8 50q47 20 94 0-4 44-47 44T8 50z" fill="#5a2f18" stroke="#2b1526" stroke-width="3"/><path d="M8 50q47 20 94 0" stroke="#f0bd3a" stroke-width="6" fill="none"/><path d="M12 48Q30 4 55 8t43 40" stroke="#8b98a3" stroke-width="4" fill="none" stroke-dasharray="8 5"/>',
      nefir:
        '<path d="M8 74q52 4 72-46l24 18Q82 100 12 90z" fill="#fdf1f3" stroke="#2b1526" stroke-width="4"/><path d="M78 26q18 6 28 22" stroke="#c22f25" stroke-width="9" fill="none"/><path d="M44 74l4 14M62 62l10 12" stroke="#c9a7a0" stroke-width="4"/>',
      teber:
        '<path d="M30 104L74 14" stroke="#6b3b2a" stroke-width="8" stroke-linecap="round"/><path d="M58 32Q28 36 20 62q30 6 48-8zM66 16q24 0 32 20-16 14-32 8z" fill="#dfe6ea" stroke="#2b1526" stroke-width="3.500"/>',
      cerag:
        '<path d="M12 66h86q-6 34-43 34T12 66z" fill="#8f5530" stroke="#2b1526" stroke-width="3"/><path d="M55 64q-30-10-20-38 4 10 11 10 2-20 16-32-2 18 9 28 14 26-16 32z" fill="#e8502a"/><path d="M55 62q-13-6-6-22 6 3 8-8 13 20-2 30z" fill="#ffd76a"/>',
      curadan:
        '<path d="M42 12h26v18l14 34q0 34-27 34T28 64l14-34z" fill="#5da06b" stroke="#2b1526" stroke-width="4"/><path d="M38 8h34v10H38z" fill="#f0bd3a" stroke="#2b1526" stroke-width="3"/><path d="M34 62h42" stroke="#fdf1f3" stroke-width="4"/>',
      kabak:
        '<path d="M34 100Q10 92 14 70 18 52 32 48 40 42 33 32 30 20 36 14h14q6 6 3 18-7 10 1 16 16 6 18 22 4 22-20 30z" fill="#d9983a" stroke="#2b1526" stroke-width="4"/><ellipse cx="43" cy="14" rx="8" ry="3" fill="#2b1526"/><path d="M58 64L92 26" stroke="#2b1526" stroke-width="11" stroke-linecap="round"/><path d="M58 64L92 26" stroke="#e0bf78" stroke-width="6" stroke-linecap="round"/><path d="M32 49q11 5 22 0" stroke="#c22f25" stroke-width="5" fill="none"/>',
      tahrir:
        '<path d="M8 20q24-8 47 4 23-12 47-4v72q-24-8-47 4-23-12-47-4z" fill="#fff" stroke="#2b1526" stroke-width="3.500"/><path d="M55 24v72" stroke="#c9a7a0" stroke-width="4"/><path d="M18 38h28M18 50h24M18 62h28M64 38h28M64 50h22M64 62h28" stroke="#2b1526" stroke-width="3"/><path d="M66 82l24-10" stroke="#c22f25" stroke-width="6"/>',
      bac: '<path d="M18 100V20M92 100V20" stroke="#6b3b2a" stroke-width="9"/><path d="M12 42h86M12 64h86" stroke="#c22f25" stroke-width="9"/><circle cx="55" cy="86" r="14" fill="#f0bd3a" stroke="#2b1526" stroke-width="3"/>',
      iltizam:
        '<path d="M26 104V12" stroke="#2b1526" stroke-width="7"/><path d="M28 14h66l-16 20 16 20H28z" fill="#c22f25" stroke="#2b1526" stroke-width="3.500"/><circle cx="62" cy="84" r="13" fill="#f0bd3a" stroke="#2b1526" stroke-width="3"/><circle cx="84" cy="92" r="11" fill="#f0bd3a" stroke="#2b1526" stroke-width="3"/>',
      kabz: '<circle cx="55" cy="55" r="42" fill="none" stroke="#c79bdb" stroke-width="6" stroke-dasharray="14 10"/><circle cx="55" cy="55" r="13" fill="#7d4a88"/><path d="M55 4v18M55 88v18M4 55h18M88 55h18" stroke="#7d4a88" stroke-width="6" stroke-linecap="round"/>',
      fena: '<circle cx="55" cy="66" r="34" fill="none" stroke="#2b93a0" stroke-width="5" opacity=".5"/><circle cx="55" cy="66" r="20" fill="none" stroke="#2b93a0" stroke-width="6"/><path d="M55 6q18 26 0 36-18-10 0-36z" fill="#2b93a0"/>',
      beka: '<path d="M14 92q41-70 82 0" fill="none" stroke="#5da06b" stroke-width="8"/><circle cx="55" cy="34" r="20" fill="#f0bd3a"/><path d="M55 58v34M44 72l11-12 11 12" stroke="#2b1526" stroke-width="5" fill="none"/>',
      riza: '<path d="M10 92q0-46 45-46t45 46z" fill="#c98a5e" stroke="#2b1526" stroke-width="4"/><path d="M30 62l10 18M52 54l6 20M74 60l2 20" stroke="#8f5530" stroke-width="5"/><path d="M40 34q-8-10 0-20M58 32q-8-10 0-20M76 34q-8-10 0-20" stroke="#2b93a0" stroke-width="4" fill="none"/>',
      mevcut:
        '<circle cx="55" cy="55" r="46" fill="none" stroke="#7d4a88" stroke-width="5"/>' +
        Array.from(
          { length: 4 },
          (_, i) =>
            `<rect x="27" y="27" width="56" height="56" fill="none" stroke="#f0bd3a" stroke-width="4" transform="rotate(${i * 22.5} 55 55)"/>`,
        ).join('') +
        '<circle cx="55" cy="55" r="9" fill="#c22f25"/>',
      semah:
        '<path d="M55 40L18 96q37 16 74 0z" fill="#fdf1f3" stroke="#2b1526" stroke-width="3.500"/><circle cx="55" cy="24" r="13" fill="#d59a6c" stroke="#2b1526" stroke-width="3"/><path d="M50 46L18 28M60 46l34 14" stroke="#d59a6c" stroke-width="9" stroke-linecap="round"/><path d="M10 84q45 30 90 0" stroke="#7d4a88" stroke-width="4" fill="none"/>',
    };
  const KBAS = {
      hurufi: 'hurufi',
      baci: 'baci',
      kalender: 'meczup',
      abdal: 'ayici',
      isik: 'sair',
      torlak: 'nefirci',
      caldiran: 'gazi',
    },
    BOLCIZ = {
      kim: '<path d="M55 10q24 0 24 30 0 24-24 34-24-10-24-34 0-30 24-30z" fill="#dda277" stroke="#2b1526" stroke-width="3.500"/><circle cx="46" cy="40" r="3.500"/><circle cx="64" cy="40" r="3.500"/><path d="M14 104q4-34 41-34t41 34z" fill="#c22f25" stroke="#2b1526" stroke-width="3.500"/>',
      kisi: '<circle cx="55" cy="55" r="48" fill="#7fe3ff" opacity=".35"/><path d="M55 8q20 0 20 24t-20 30-20-30T55 8z" fill="#f3e2cf" stroke="#0e4b52" stroke-width="3.500"/><path d="M37 36q18 10 36 0 0 34-18 44-18-10-18-44z" fill="#fff" stroke="#0e4b52" stroke-width="3"/><path d="M14 106q4-34 41-34t41 34z" fill="#0e4b52"/>',
      hal: '<path d="M55 6l11 26 26-11-11 26 26 11-26 11 11 26-26-11-11 26-11-26-26 11 11-26-26-11 26-11-11-26 26 11z" fill="#c79bdb" stroke="#7d4a88" stroke-width="4"/>',
      devlet:
        '<path d="M14 100V44l41-30 41 30v56z" fill="#ecd3a8" stroke="#2b1526" stroke-width="4"/><path d="M42 100V68h26v32z" fill="#2b1526"/><path d="M55 14V0" stroke="#c22f25" stroke-width="5"/>',
      esya: '',
    };
  const PIRE = {
    savi: 'p_savi',
    barak: 'p_barak',
    kaygusuz: 'p_kaygusuz',
    bektas: 'p_bektas',
    babailyas: 'p_ilyas',
    otman: 'p_otman',
    nesimi: 'p_nesimi',
    bedreddin: 'p_bedreddin',
    hallac: 'p_hallac',
  };
  const resim = (k, b) =>
    PIRE[k] && PIR.find(p => p.id === PIRE[k])
      ? `<svg class="pirres" viewBox="30 -60 240 240" aria-hidden="true">${pirCizim(PIR.find(p => p.id === PIRE[k]).pir[1])}</svg>`
      : KBAS[k]
        ? `<span class="ksb">${kilikBas(KBAS[k])}</span>`
        : k === 'zaviye'
          ? yapiCiz('zaviye')
          : k === 'kadi' || k === 'hubyar'
            ? yuzResim(k)
            : `<svg viewBox="0 0 110 110" aria-hidden="true">${CIZ[k] || BOLCIZ[b] || BOLCIZ.hal}</svg>`;
  const yuzResim = k => window.YUZCIZ?.(k) || '';
  let pirCizim = () => '';
  window.SOZ_PIR = f => (pirCizim = f);
  let okunan = [];
  try {
    okunan = JSON.parse(localStorage.getItem('terkidiyar_sozluk') || '[]');
  } catch (e) {}
  let simdi = null,
    sorgu = '',
    donus = null;
  const kok = $('sozluk'),
    SOZL = Object.fromEntries(SOZLUK.map(s => [s[0], s])),
    sade = t =>
      t
        .toLocaleLowerCase('tr')
        .replace(/[âàá]/g, 'a')
        .replace(/[îı]/g, 'i')
        .replace(/[ûü]/g, 'u')
        .replace(/[’'ʼ]/g, '')
        .replace(/ş/g, 's')
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ö/g, 'o');
  function dizin() {
    const q = sade(sorgu),
      L = SOZLUK.filter(s => !q || sade(s[1] + ' ' + s[3] + ' ' + s[4]).includes(q));
    $('s-dizin').innerHTML =
      Object.entries(SOZ_BOLUM)
        .map(([b, [ad, r]]) => {
          const M = L.filter(s => s[2] === b);
          return M.length
            ? `<h3 style="--r:${r}">${ad}</h3><div>${M.map(s => `<button data-k="${s[0]}" class="${s[0] === simdi ? 'simdi' : ''}${okunan.includes(s[0]) ? ' okundu' : ''}">${s[1]}</button>`).join('')}</div>`
            : '';
        })
        .join('') || '<p>Bu sözlükte yok. Başka bir kelime dene.</p>';
    $('s-sayi').textContent = `${okunan.length} / ${SOZLUK.length} okundu`;
  }
  function madde(k, yon = 1) {
    const s = SOZL[k];
    if (!s) return;
    simdi = k;
    if (!okunan.includes(k)) {
      okunan.push(k);
      try {
        localStorage.setItem('terkidiyar_sozluk', JSON.stringify(okunan));
      } catch (e) {}
      window.BASARIM?.sozluk(okunan.length);
    }
    const [ad, kisa, ac, oy, ky] = [s[1], s[3], s[4], s[5], KAYNAK[s[6]]],
      yan = SOZLUK.filter(q => q[0] !== k && q[7].test(ac + ' ' + oy)).slice(0, 4),
      e = $('s-madde');
    e.innerHTML = `<div class="s-bas"><div class="s-resim" style="--r:${SOZ_BOLUM[s[2]][1]}">${resim(k, s[2])}</div><div><span class="s-bol" style="color:${SOZ_BOLUM[s[2]][1]}">${SOZ_BOLUM[s[2]][0]}</span><h2>${ad}</h2><p class="s-kisa">${kisa}</p></div></div><p>${ac}</p><p class="s-oyun"><b>Oyunda</b> ${oy}</p>${yan.length ? `<p class="s-yan">Bunlara da bak: ${yan.map(q => `<button data-k="${q[0]}">${q[1]}</button>`).join(' ')}</p>` : ''}<p class="s-kaynak">Daha fazlası: ${ky[1] ? `<a href="${ky[1]}" target="_blank" rel="noopener">${ky[0]}</a>` : ky[0]}</p>`;
    e.scrollTop = 0;
    if (!AZ) {
      e.classList.remove('cev', 'cevg');
      void e.offsetWidth;
      e.classList.add(yon < 0 ? 'cevg' : 'cev');
    }
    dizin();
    if (kok.offsetWidth < 760) kok.classList.add('oku');
    window.SES?.efekt('kart');
  }
  const kay = n => {
    const i = SOZLUK.findIndex(s => s[0] === simdi);
    madde(SOZLUK[(i + n + SOZLUK.length) % SOZLUK.length][0], n);
  };
  function ac(k) {
    donus = document.activeElement;
    kok.hidden = false;
    kok.classList.remove('oku');
    sorgu = '';
    $('s-ara').value = '';
    madde(k || simdi || 'kalender');
    if (!k) kok.classList.remove('oku');
    $('s-kapat').focus({ preventScroll: true });
  }
  function kapat() {
    kok.hidden = true;
    donus?.focus?.({ preventScroll: true });
  }
  kok.addEventListener('click', ev => {
    if (ev.target === kok) return kapat();
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.k) madde(b.dataset.k);
    else if (b.id === 's-kapat') kapat();
    else if (b.id === 's-on') kay(-1);
    else if (b.id === 's-son') kay(1);
    else if (b.id === 's-liste') kok.classList.remove('oku');
  });
  $('s-ara').addEventListener('input', ev => {
    sorgu = ev.target.value;
    dizin();
  });
  addEventListener(
    'keydown',
    ev => {
      if (kok.hidden) return;
      if (ev.key === 'Tab') {
        const L = [
          ...kok.querySelectorAll('button:not([disabled]):not([hidden]),input:not([disabled]),a[href]'),
        ].filter(e => e.offsetParent !== null);
        if (!L.length) return;
        const ilk = L[0],
          son = L[L.length - 1];
        if (
          ev.shiftKey
            ? document.activeElement === ilk || !kok.contains(document.activeElement)
            : document.activeElement === son || !kok.contains(document.activeElement)
        ) {
          ev.preventDefault();
          (ev.shiftKey ? son : ilk).focus({ preventScroll: true });
        }
        return;
      }
      if (ev.key === 'Escape') {
        ev.stopImmediatePropagation();
        kapat();
      } else if (ev.target.id !== 's-ara') {
        if (ev.key === 'ArrowRight') kay(1);
        if (ev.key === 'ArrowLeft') kay(-1);
      }
    },
    true,
  );
  // Kayıt dosyasından gelen okunmuş sözler buradakilere eklenir
  function birles(L) {
    if (!Array.isArray(L)) return;
    const y = [...new Set(L)].filter(k => typeof k === 'string' && Object.hasOwn(SOZL, k) && !okunan.includes(k));
    if (!y.length) return;
    okunan.push(...y);
    try {
      localStorage.setItem('terkidiyar_sozluk', JSON.stringify(okunan));
    } catch (e) {}
    window.BASARIM?.sozluk(okunan.length);
  }
  window.SOZLUK_ = {
    ac,
    birles,
    okunan: () => okunan,
    acikMi: () => !kok.hidden,
    bul: t => SOZLUK.filter(s => s[7].test(t)).slice(0, 4),
  };
}
