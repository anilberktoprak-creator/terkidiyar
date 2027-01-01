// HER DERVİŞE ÖZEL: ikişer hikâye (üçer bölüm), yeni olaylar, kendi düşleri ve önceki dervişin izi
// Bölüm: [başlık, yazı, seçimler, kim gelir, önceki seçimin yankısı]. Seçimler kartlar.js ile aynı dilde
const OZEL_HIK = {
  meczup: [
    {
      ad: 'Dağın adı',
      b: [
        [
          'Taşın altındaki ses',
          'Dağ yolunda bir taşın altından ses geliyor. Eğiliyorsun. Taş adını soruyor. Yanındaki çoban hiçbir şey duymuyor, ama köpeği duyuyor.',
          [
            [
              '“Adım yok, sen koy”',
              ['cezbe', 8],
              { h: 2, n: 1 },
              'Taş uzun düşündü. Sonra bir ad söyledi, üç heceliydi. Kimseye söylemedin, kendine bile.',
              { h: 1, k: 1 },
              'Taş sustu. Çoban da sustu, ama başka türlü.',
            ],
            ['Taşı kaldır, altına bak', { T: 2, h: 1 }, 'Altında küçük bir taş vardı. Onun da altından ses geliyordu.'],
            [
              'Taşı sırtına al, götür',
              { k: 1, G: 1, h: 1 },
              'Köyde “deliye bak, yük taşıyor” dediler. Sırtlarındaki un çuvallarının altından.',
            ],
          ],
          'coban',
        ],
        [
          'Dağ geri çağırıyor',
          'Aynı ses bu sefer uykunda, sonra uyanıkken. Köyün ihtiyarı da başını kaldırıyor. “Benim dedem de dağa gitti,” diyor. “O ses kimi çağırırsa onu alır. Ama geri de verir, soran olursa.”',
          [
            [
              'İhtiyarı da al, beraber gidin',
              { y: 1, r: -1, h: 2 },
              'Yarı yolda durdu, dizini ovdu. “Ben buradan dinlerim,” dedi. Yüzü yirmi yaşındaydı.',
            ],
            [
              'Dağa bağır: “Ne istiyorsun?”',
              ['cezbe', 8],
              { h: 3, k: 1 },
              'Dağ aynı soruyu sana sordu. Yankı değildi, sesinde merak vardı.',
              { h: 1, s: 1 },
              'Kaledekiler de duydu. Defterlerine “dağda gürültü” yazdılar.',
            ],
            [
              'Kulaklarını balmumuyla tıka',
              { s: -1, h: -1, r: 1 },
              'Üç gün akıllı bir adam gibi yaşadın. Çok yorucuydu.',
            ],
          ],
          'ihtiyar',
          [
            'Taşın verdiği adı hâlâ içinde taşıyorsun.',
            'Küçük taş cebinde, durmadan söyleniyor.',
            'Taş sırtında. Her adımda biraz daha hafifliyor.',
          ],
        ],
        [
          'Dağın adı',
          'Zirvedesin. Aşağıda köyler, defterler, kapılar. Rüzgâr dindi. Dağ ilk kez açıkça konuşuyor: “Bana da ad koydular, sormadılar. Haritada yazan ben değilim. Sen bana ne dersin?”',
          [
            [
              'Kendi adını ona ver',
              { h: 3, n: 1 },
              'Aşağı indiğinde kimse seni çağıramadı. Dağ ise ne zaman bir çoban seslense başını çeviriyordu.',
            ],
            [
              'Hiç ad koyma, yanında otur',
              { h: 2, s: -2 },
              'Akşam oldu. İkiniz de adsızdınız ve ikinize de bir şey olmadı.',
            ],
            [
              'Köylüyü çağır, adını onlar koysun',
              ['dil', 7],
              { o: 2, G: 2, y: 1 },
              'Üç gün tartıştılar. Sonunda “bizim dağ” dediler. O yıl kimse orayı satın alamadı.',
              { G: 1, h: 1 },
              'Herkes başka bir ad söyledi. Dağ hepsini kabul etti.',
            ],
          ],
          '-',
          [
            'İhtiyar aşağıdan el sallıyor, belki de selam veriyor.',
            'Sorduğun soru hâlâ tepeler arasında geziyor.',
            'Kulağındaki balmumu eridi, kendiliğinden.',
          ],
        ],
      ],
    },
    {
      ad: 'Akıllılar evi',
      b: [
        [
          'Şifahanenin adamı',
          'Temiz giysili bir adam, elinde bir defterle seni izliyor. “Edirne’de sizin gibiler için bir ev var,” diyor. “Su sesi, saz sesi, gül suyu. İyi olursunuz.” Arkasında iki adam daha var, onların defteri yok.',
          [
            [
              '“Su sesi burada da var”',
              ['dil', 8],
              { h: 2, s: -1 },
              'Irmağı gösterdin. Adam dinledi, dinledi. Defterini suyun kıyısında unuttu.',
              { s: 2 },
              '“Bak, sesler duyuyor,” diye yazdı.',
            ],
            [
              'Ona bir ağaç kabuğu ver, “ilaç” de',
              { k: 1, h: 1, G: 1 },
              'Kokladı, cebine koydu. Gece başı ağrımış, çiğnemiş. Geçmiş.',
            ],
            [
              'Kaç',
              { r: -1, s: -1, h: 1 },
              'İki adam yoruldu, sen yorulmadın. Kaçtığın şeyin ne olduğunu onlar biliyordu, sen değil.',
            ],
          ],
          'molla,koylu',
        ],
        [
          'Kaçan hasta',
          'Çalının içinde beyaz gömlekli biri. Şifahaneden kaçmış. “Orada herkes iyileşti,” diyor. “İyileşen susuyor. Ben susamadım.” Yola bakıyor, titriyor.',
          [
            [
              'Gömleğini değiş, onu sakla',
              { y: 1, s: 1, h: 1 },
              'Şimdi hastaya sen benziyorsun. Pek bir şey değişmedi.',
            ],
            [
              'Beraber bağırın, içinde ne varsa',
              ['cezbe', 8],
              { h: 3, k: 1 },
              'Önce o bağırdı, sonra sen, sonra tarladaki kadınlar. Herkesin varmış.',
              { k: 2, h: 1 },
              'Köyün köpekleri katıldı, insanlar katılmadı.',
            ],
            [
              'Ona saz bul, su kıyısına oturt',
              { r: -1, G: 1, t: 1, h: 1 },
              '“Aynı ilaç,” dedi, “ama burada kapı yok.” Uyudu.',
            ],
          ],
          'genc',
          [
            'Adamın unuttuğu defter sende. Sayfaları boş.',
            'Ağaç kabuğunun ünü şifahaneye kadar gitmiş.',
            'Peşindeki iki adam hâlâ yolda, soruyorlar.',
          ],
        ],
        [
          'Kim iyi oldu?',
          'Temiz giysili adam yeniden karşında. Bu sefer yalnız. Gömleği kırışık, gözü uykusuz. “Evi kapattım,” diyor. “Hepsini saldım. Şimdi ben sesler duyuyorum. Ne yapacağım?”',
          [
            [
              '“Ne diyorlar?” diye sor, dinle',
              { h: 2, y: 1, s: -1 },
              'Sabaha kadar anlattı. Çoğu haklıydı. Biri şarkı söylüyordu.',
            ],
            [
              'Defterine kendi adını yazdır',
              ['dil', 8],
              { h: 3, G: 1 },
              'Yazdı, altına “iyi” ekledi, sonra sildi. “Gerek yok,” dedi.',
              { h: 1, k: 1 },
              'Kalemi eline aldı, adını hatırlayamadı. Güldünüz.',
            ],
            [
              'Meydana götür, yanına otur',
              { o: 1, k: 1, G: 2 },
              'Halk iki deli gördü. Bir hafta sonra yanınıza oturanlar beş olmuştu.',
            ],
          ],
          'molla',
          [
            'Beyaz gömlek üstünde, kirlendi, sana yakıştı.',
            'Tarladaki kadınlar o günden beri akşamları bağırıyor.',
            'Saz sesi duyuluyor uzaktan. Kaçan hasta hâlâ çalıyor.',
          ],
        ],
      ],
    },
  ],
  gazi: [
    {
      ad: 'Karşı taraftaki kardeş',
      b: [
        [
          'Aynı madalyon',
          'Pazarda bir satıcının tezgâhında bakır bir madalyon. Tanıyorsun: anan iki tane yaptırmıştı. Biri senin boynundaydı. Öbürünü kardeşin takıp Şah’a gitmişti. Çaldıran’da karşı saftaydı.',
          [
            [
              '“Bunu kimden aldın?”',
              ['cesaret', 7],
              { g: 1, h: 1, y: 1 },
              'Satıcı yutkundu: “Bir köylüden. Yaralı bir adam saklıyorlarmış.” Yolu eliyle gösterdi.',
              { s: 1, h: 1 },
              '“Ölüden,” dedi. Yalan söylediğini elinden anladın, titriyordu.',
            ],
            [
              'Elindekini ver, madalyonu al',
              { A: -1, h: 2 },
              'İki madalyon yan yana gelince ses çıkardı. Beş yıldır ilk defa.',
            ],
            [
              'Bırak orada kalsın',
              { h: -1, t: 1, s: -1 },
              'Yürüdün. Akşama kadar boynunda olmayan bir şeyin ağırlığını taşıdın.',
            ],
          ],
          'tuccar',
        ],
        [
          'Saklanan yaralı',
          'Köylüler kapıyı açmak istemiyor. İçeride bir adam öksürüyor. “Sipahi misin?” diyor yaşlı kadın, eline bakarak. “Buradakini götürürsen önce beni götür.”',
          [
            [
              'Silahını eşiğe bırak',
              { h: 2, G: 2, g: -1 },
              'Kadın silahı aldı, un çuvalının arkasına koydu. Bir daha sormadın, o da söylemedi.',
            ],
            [
              '“Kardeşim o benim”',
              ['dil', 8],
              { y: 1, h: 2 },
              'Kadın yüzüne bir daha baktı. “Kulakları aynı,” dedi, kapıyı açtı.',
              { h: 1, s: 1 },
              '“Herkes öyle diyor,” dedi. Kapı kapandı ama kilit sesi gelmedi.',
            ],
            [
              'Kapının önünde nöbet tut',
              { g: 1, s: -1, h: 1 },
              'Gece devriye geçti. Seni görünce kapıyı sormadılar. İçerideki öksürük durdu, dinliyordu.',
            ],
          ],
          'nine',
          [
            'Satıcının gösterdiği yol buraya çıktı.',
            'İki madalyon göğsünde, birbirine vuruyor.',
            'Dönüp geldin. Dönmeseydin uyuyamayacaktın.',
          ],
        ],
        [
          'İki saf',
          'Kardeşin döşekte doğruluyor. Zayıflamış. Uzun uzun bakıyor. “Topların başındaydın,” diyor. “Dumandan seni gördüm. Sen beni gördün mü?”',
          [
            [
              'Doğruyu söyle: “Gördüm. Ateş dediler, dedim”',
              ['cesaret', 8],
              { h: 4, y: 1 },
              'Uzun sustu. Sonra yana kaydı, döşekte sana yer açtı.',
              { h: 2, g: 1 },
              'Yüzünü duvara döndü. Sabah uyandığında üstünde onun yorganı vardı.',
            ],
            [
              'İki madalyonu birbirine dövdür',
              { D: 1, h: 2, g: 1 },
              'Demirci tek parça yaptı. Üstünde ne şah vardı ne sultan, yalnız ananızın eğri yazısı.',
            ],
            [
              '“Gel, üçüncü safa geçelim”',
              { o: 2, y: 1, s: 1 },
              '“Kimler var orada?” dedi. Pencereden köylüleri gösterdin.',
            ],
          ],
          'sipahi',
          [
            'Silahın hâlâ un çuvalının arkasında. Aramadın.',
            'Kulakların aynı. Kadın haklıymış.',
            'Bütün gece kapıda dinlediğin öksürük şimdi karşında.',
          ],
        ],
      ],
    },
    {
      ad: 'Topun ustası',
      b: [
        [
          'Paslı namlu',
          'Yol kenarında çamura gömülmüş bir top. Üstünde çocuklar oturuyor, at niyetine. Namlusundaki çiziği tanıyorsun. Çaldıran’da senin bölüğünün yanındaydı. Bu dağa nasıl gelmiş, kimse bilmiyor.',
          [
            [
              'Çocuklarla sen de bin',
              { h: 2, k: 1, G: 1 },
              'En arkaya oturdun. “Deh!” dediler. İlk defa kimse ölmedi.',
            ],
            [
              'Namlunun içine bağır',
              ['cesaret', 7],
              { h: 2, g: 1 },
              'Sesin çıktı, vadiden döndü. Kırk ad saydın, kırkı da döndü.',
              { h: 1, k: 1 },
              'İçinden bir kuş çıktı, suratına. Yuva yapmış.',
            ],
            [
              'Çamura iyice göm',
              { r: -1, h: 1, s: -1, t: 1 },
              'Akşama kadar kazdın. Çocuklar yardım etti, neyi gömdüğünüzü sormadılar.',
            ],
          ],
          'cocuk,cocuk2',
        ],
        [
          'Döken adam',
          'Bir köy demircisi topu sormaya gelmiş. Elleri yanık içinde. “Onu ben döktüm,” diyor. “Padişah kese verdi. O keseyle ev yaptım. Evde uyuyamıyorum.”',
          [
            [
              '“Ben de ateşledim. Otur”',
              { h: 2, y: 1 },
              'Oturdu. İki adam bir ateşe baktınız, ateş ikinizi de tanımadı.',
            ],
            [
              'Kesenin kalanını sor',
              ['dil', 8],
              { o: 2, G: 1, A: 1 },
              'Yarısı duruyormuş. O gece üç dul kadının kapısına bırakıldı. Kimse görmedi, herkes bildi.',
              { h: 1, s: 1 },
              '“Bitti,” dedi. Bitmemişti, ama yüzü bitmişti.',
            ],
            [
              'Yumruğunu sık, karşısına dikil',
              { g: 2, h: -1, k: 1 },
              'Gözünü kapadı, bekledi. Beklediğini görünce vuramadın.',
            ],
          ],
          'demirci',
          [
            'Çocuklar hâlâ topun üstünde, seni çağırıyorlar.',
            'Saydığın adlar kulağında. Kırkı da.',
            'Gömdüğün yerde toprak kabarmış.',
          ],
        ],
        [
          'Eritilen ses',
          'Usta ocağı yakmış. Top ortada, körük hazır. “Bunu ben yaptım, ben bozacağım,” diyor. “Ama ne yapalım, sen söyle. Bir top kadar demir var elimizde.”',
          [
            [
              'Saban demiri',
              { o: 3, G: 1, r: 1 },
              'On iki saban çıktı. Baharda on iki tarla sürüldü. Toprak demiri tanımadı, iyi ki.',
            ],
            [
              'Tek bir çan',
              ['cezbe', 8],
              { h: 3, k: 1, is: 1 },
              'Sesi topunkine hiç benzemiyordu. Duyan herkes başını kaldırdı, eğmedi.',
              { h: 2 },
              'Çatlak çıktı. Çatlak bir ses de sestir, uzaktan öksürük gibi.',
            ],
            [
              'Kapı kolları, bütün köye',
              { G: 2, y: 1, h: 1 },
              'Kırk kapıya kırk kol. Her sabah bir savaşı tutup açıyorlar, bilmeden.',
            ],
          ],
          'demirci,koylu',
          [
            'Demirci bu gece ilk defa uyuduğunu söylüyor.',
            'Üç dul kadın da gelmiş, körüğün başındalar.',
            'Usta sana bakıyor. Vurmadığın yumruk hâlâ sıkılı, farkında değildin.',
          ],
        ],
      ],
    },
  ],
  hurufi: [
    {
      ad: 'Kayıp harf',
      b: [
        [
          'Eksik satır',
          'Eski bir mezar taşında yazı var, ama bir harf yok. Kırılmamış, silinmemiş. Hiç kazınmamış. Köylü “hep öyleydi” diyor. Harfin yeri taşta sıcak.',
          [
            [
              'Parmağınla eksik harfi çiz',
              ['cezbe', 8],
              { h: 2, n: 1 },
              'Parmağın yandı. Avucunda bir çizgi kaldı, yirmi sekiz harfin hiçbirine benzemiyor.',
              { h: 1 },
              'Çizdin, yağmur aldı. Yağmur okuma biliyormuş.',
            ],
            [
              'Taşı kazan ustayı sor',
              ['dil', 7],
              { t: 1, h: 1, G: 1 },
              '“Dedem,” dedi bir kadın. “O harfi bilmiyorum demiş. Uydurmamış. Dürüst adamdı.”',
              { k: 1, h: 1 },
              'Üç ayrı usta adı aldın. Üçü de ölü, üçü de suçsuz.',
            ],
            [
              'Yazıyı eksik haliyle oku',
              { h: 2, k: 1 },
              'Eksik okuyunca “ölüm” değil “ölüme” yazıyordu. Bir harfle kapı oldu.',
            ],
          ],
          'koylu',
        ],
        [
          'Harfi satan adam',
          'Pazarın kuytusunda bir sahaf. “Otuz üçüncü harf bende,” diye fısıldıyor. “Fazlullah’ın kendi elinden. Üç akçe.” Avucunu açmıyor.',
          [
            ['Al', { A: -1, h: 1, n: 1 }, 'Avucunu açtı. Boştu. “İşte,” dedi. Bir hafta sonra anladın, haklıydı.'],
            [
              '“Aç avucunu, yüzüne de bakayım”',
              ['dil', 8],
              { h: 2, A: 1, s: -1 },
              'Yüzünde okudun: aç, yorgun, üç çocuk. Bunu yüksek sesle okuyunca ağladı, sana bir kitap verdi.',
              { k: 1, s: 1 },
              '“Hurufi bu!” diye bağırdı. Müşteri toplamak için, ama başkaları da toplandı.',
            ],
            [
              'Kendi avucundakini göster',
              { h: 2, k: 1 },
              'Uzun baktı. Tezgâhını topladı. “Ben sahtesini satıyordum,” dedi.',
            ],
          ],
          'bezirgan',
          [
            'Avucundaki çizgi bugün kaşınıyor.',
            'Dürüst ustanın torunu sana bir selam yollamış.',
            '“Ölüme” kelimesi dilinde, nereye gitsen ucu açık.',
          ],
        ],
        [
          'Söylenmeyen',
          'Gece. Avucundaki, taştaki, kitaptaki boşluk hep aynı şekilde. Birden görüyorsun: bir ağız bu. Açılmış, daha ses çıkmamış. Kayıp harf bir harf değil, söylemeden önceki nefes.',
          [
            [
              'O nefesi tut, sabaha kadar',
              ['cezbe', 9],
              { h: 4, n: 2 },
              'Tuttun. Dünya senin söylemeni bekledi. Söylemedin. Sabah kuşlar söyledi.',
              { h: 2, n: 1 },
              'Dayanamadın, güldün. Belki de okunuşu buydu.',
            ],
            [
              'Mezar taşına geri dön, boşluğu öp',
              { h: 2, G: 1, t: 2 },
              'Taş artık soğuktu. Tamamlanmıştı, bir şey eklenmeden.',
            ],
            [
              'Köyün çocuklarına öğret: “Önce nefes al”',
              { o: 2, G: 2, y: 1 },
              'Otuz çocuk aynı anda nefes aldı. Hoca da aldı, fark etmeden.',
            ],
          ],
          'cocuk',
          [
            'Sahafın boş avucu gözünün önünde.',
            'Sahafın verdiği kitabın son sayfası yırtık değil, boş bırakılmış.',
            'Sahte harfleri satan adam artık yalnız kâğıt satıyormuş, boş kâğıt.',
          ],
        ],
      ],
    },
    {
      ad: 'Kendini yazan kitap',
      b: [
        [
          'Islak mürekkep',
          'Bir handa yastığının altında bir kitap buluyorsun. İlk sayfada bugün yazıyor: “Hurufi handa uyandı, kitabı buldu.” Mürekkep hâlâ ıslak.',
          [
            [
              'Sonraki sayfayı çevir',
              ['cesaret', 7],
              { h: 2, s: -2 },
              '“Kapıda iki adam var, arka pencere açık” yazıyordu. Arka pencereden çıktın.',
              { s: 1, h: 1 },
              'Sayfa boştu. Bakarken bir nokta belirdi, büyüdü. Kapı çalındı.',
            ],
            [
              'Kalemi al, sen yaz',
              { n: 1, h: 1, k: 1 },
              '“Hancı çorba getirdi” yazdın. Hancı çorba getirdi. “Hesaba yazdım,” dedi. O da yazıyormuş.',
            ],
            [
              'Kitabı kapat, yastığın altına koy',
              { h: 1, s: -1 },
              'Bir şeyin seni okuduğunu bilmek garip. Üstünü örttün, sırtın açık kalmasın diye.',
            ],
          ],
          '-',
        ],
        [
          'Kâtibin eli',
          'Kitabın yazısını tanıyorsun: tahrir kâtibinin eli bu. Aynı kıvrık vav. Kâtip karşında, parmakları mürekkepli. “Gündüz onların defterini yazıyorum,” diyor. “Gece elim durmuyor.”',
          [
            [
              '“Gündüzkini de böyle yaz”',
              ['dil', 9],
              { o: 2, tf: -3, h: 1 },
              'Ertesi gün defterde bir köyün vergisi yerine türküsü yazıyordu. Üç ay kimse fark etmedi.',
              { s: 2, h: 1 },
              'Korktu. Korkan adamın yazısı küçülür, ama okunur.',
            ],
            [
              'Birlikte bir gece yazın',
              { h: 2, y: 1, t: 1 },
              'Bir satır o, bir satır sen. Sabah hangisi kimin, ikiniz de çıkaramadınız.',
            ],
            ['Elini yıka', { G: 1, h: 1, s: -1 }, 'Su karardı, aktı, aşağıda balıklar okudu. Kâtip o gece uyudu.'],
          ],
          'molla',
          [
            'Kitap seni bir kere kurtardı. Borcun var.',
            'Yazdığın çorbanın hesabını hâlâ ödemedin.',
            'Kitap yastığın altından kendi gelmiş, heybende.',
          ],
        ],
        [
          'Son sayfa',
          'Kitapta bir yaprak kalmış. Kâtip “sonunu yazamıyorum” diyor. “Sen yaşayacaksın, ben yazacağım. Ya da tersi.” Mürekkep bir damla.',
          [
            [
              '“Bitmedi” yaz',
              { h: 2, n: 1, y: 1 },
              'Damla yetti. Ertesi gün kitapta yeni yapraklar vardı, kimse eklememişti.',
            ],
            [
              'Damlayı alnına sür',
              ['cezbe', 8],
              { h: 4, k: 1 },
              'Artık kitap sendin. Yolda çocuklar alnına bakıp gülüyor, büyükler okumaya çalışıyordu.',
              { h: 2, k: 1 },
              'Terleyince aktı, burnuna indi. Son sayfa biraz komikti.',
            ],
            [
              'Yaprağı kopar, defterhanenin kapısına as',
              { o: 2, s: 1, is: 1 },
              'Boş bir yaprak. Altına herkes kendi derdini yazdı. Kapı görünmez oldu.',
            ],
          ],
          'molla',
          [
            'Defterdeki türkü şimdi iki köyde söyleniyor.',
            'O gece yazdıklarınızdan bir satır eksik. İkiniz de almadınız.',
            'Kâtibin elleri temiz. Biraz da titriyor.',
          ],
        ],
      ],
    },
  ],
  sair: [
    {
      ad: 'Çalınan şiir',
      b: [
        [
          'Altın yazılı şiir',
          'Bir beyin konağında misafirler bir gazele hayran. Altın suyuyla yazılmış, duvara asılmış. Altındaki ad bir saray şairinin. Dizeler senin. Handa söylediğin gece dinleyenlerden biri kalem tutuyormuş.',
          [
            [
              'Devamını yüksek sesle oku',
              ['dil', 8],
              { k: 1, h: 2, o: 1 },
              'Duvarda beş beyit vardı. Sen altıncıyı okudun. Misafirler önce sana, sonra duvara baktı.',
              { s: 2, h: 1 },
              '“Ezberlemiş,” dediler. Senin şiirini senden iyi okuyan biri çıktı.',
            ],
            [
              'Altındaki adı kopyala, kendi adını sil',
              { h: 3, k: 1 },
              'Artık hiç kimsenin şiiriydi. Hafif bir baş dönmesi, sonra açlık.',
            ],
            [
              'Sofraya otur, şiirinin parasını ye',
              { r: 3, h: -1 },
              'Üç tabak. Her kafiye bir lokma etti, redif tatlıydı.',
            ],
          ],
          'bey',
        ],
        [
          'Hırsızın odası',
          'Saray şairini buluyorsun: soğuk bir oda, bir mum, yüzlerce karalanmış kâğıt. “On yıldır tek dize yazamadım,” diyor. “Seninkini duyunca ağladım. Sonra çaldım. Padişah kese verdi.” Kese masada, açılmamış.',
          [
            [
              '“Bir dize daha vereyim, bu sefer sen bitir”',
              ['dil', 8],
              { h: 2, y: 1, t: 1 },
              'Şafakta bitirdi. Kötüydü, ama onundu. Sevincinden mumu yemeye kalktı.',
              { h: 1, k: 1 },
              'Bitiremedi. Kâğıdı sana uzattı, boş yeri gösterdi: “En iyi yeri burası.”',
            ],
            [
              'Keseyi al, handaki açlara götür',
              { A: 2, o: 2, s: 1 },
              'Şiirin ilk defa karın doyurdu. Hanın sahibi “bir daha çalsınlar” dedi.',
            ],
            [
              'Karalanmış kâğıtları oku',
              { h: 2, t: 1 },
              'Yüz kâğıdın birinde iki kelime vardı, yan yana, çok güzel. Gösterdin. Görmemişti.',
            ],
          ],
          'sair',
          [
            'Altıncı beyit konakta dilden dile dolaşmış.',
            'Altındaki ad silinince beyin adamları telaşa düşmüş.',
            'Yediğin üç tabak hâlâ midende bir kafiye arıyor.',
          ],
        ],
        [
          'Padişahın kulağı',
          'Bir ulak: “Padişah o şiirin sahibini istiyor. Yenisini duymak istiyormuş.” Saray şairi yanında, yüzü bembeyaz. “Sen git,” diyor. “Ya da ben gideyim. Biri yalan söylemek zorunda.”',
          [
            [
              'İkinizin adına bir şiir yolla: “Biz”',
              ['dil', 9],
              { h: 3, o: 2, k: 1 },
              'Şiirde “ben” hiç geçmiyordu. Sarayda kime kızacaklarını bilemediler.',
              { h: 2, s: 2 },
              '“Biz kim?” diye sormuşlar. Aranıyorsunuz, ikiniz de, çoğul olarak.',
            ],
            [
              'Onu yolla, sen yola çık',
              { h: 2, s: -3 },
              'Sarayda senin sesinle konuşan bir adam var. Sen burada kendi sesinle susuyorsun.',
            ],
            [
              'Ulağa öğret, o okusun',
              { y: 1, G: 1, k: 1 },
              'Ulak yolda her handa okudu. Saraya vardığında unutmuştu, ama yol ezberlemişti.',
            ],
          ],
          'asker,sair',
          [
            'O sevinçle yazılmış kötü şiir göğsünde katlı duruyor.',
            'Boşalan kesenin hesabını soran yok, daha.',
            'O iki kelime şimdi duvarında asılı. Altın değil, kömürle.',
          ],
        ],
      ],
    },
    {
      ad: 'Dilsiz kız',
      b: [
        [
          'Bakışla sorulan',
          'Bir çeşme başında bir kız sana bakıyor. Konuşmuyor. Anası “doğduğundan beri” diyor. Kız parmağıyla ağzını, sonra senin ağzını, sonra gökyüzünü gösteriyor. Bir şey soruyor, belli.',
          [
            [
              'Kelimesiz cevap ver',
              ['cezbe', 7],
              { h: 3, G: 1 },
              'Ellerinle bir kuş yaptın. O bir dal yaptı. Kuş kondu. Hayatının en iyi dizesiydi.',
              { h: 1, k: 1 },
              'Kuş yerine tavuk çıktı. Kız kahkaha attı, sessizce, omuzlarıyla.',
            ],
            [
              'Ona bir şiir oku, dudaklarına baksın',
              { h: 2, r: 1 },
              'Bir heceyi yanlış söyledin. Başını salladı: hayır. Düzelttin. Evet.',
            ],
            [
              'Anasına “konuşmasa da duyuyor” de',
              { G: 2, h: 1 },
              'Kadın uzun baktı kızına. O akşam ona ilk defa bir şey sordu.',
            ],
          ],
          'kiz,kadin',
        ],
        [
          'Taşa çizilen',
          'Kız kapılara, taşlara, un çuvallarına şekiller çiziyor. Köyün hocası kızgın: “Harf değil bunlar, büyü.” Sen okuyorsun: “Su soğuk. Anam yorgun. Beyin atı aç.”',
          [
            [
              'Hocaya yüksek sesle okuyup çevir',
              ['dil', 8],
              { o: 2, G: 1, h: 1 },
              'Hoca “bey” kısmında öksürdü. Köylü gülmedi. Atın aç olduğunu herkes biliyordu, beyin neden bilmediğini konuşmadılar.',
              { k: 2, s: 1 },
              '“İki büyücü,” dedi hoca. Biri çok küçüktü.',
            ],
            [
              'Kıza Mecmuan’dan bir sayfa kopar',
              { h: 2, t: 1, G: 1 },
              'Sayfayı doldurdu, geri verdi. Artık senin kitabında senden iyi bir şair var.',
            ],
            [
              'Sen de onun harfleriyle yaz',
              { h: 2, k: 1 },
              'Köyün duvarları ikinizin mektubu oldu. Cevap bazen yağmurdan sonra geliyordu.',
            ],
          ],
          'kiz,molla',
          [
            'Ellerinle yaptığın kuş hâlâ elinde, bırakamadın.',
            'O bir yanlış heceyi hiç unutmadın.',
            'Anası seni görünce kapıyı açıyor, sofra kurulu.',
          ],
        ],
        [
          'İlk söz',
          'Kız seni köyün çıkışında bekliyor. Elinde bir kamış, ucu kesik, kalem olmuş. Senin avucunu açıyor, bir şekil çiziyor. Sonra ağzını açıyor. Bir ses çıkacak gibi.',
          [
            ['Bekle. Çıkmasa da bekle', { h: 3, n: 1 }, 'Çıkmadı. Avucundaki şekle baktın: “Yol.” Zaten söylemişti.'],
            [
              'Avucundakini yüksek sesle söyle',
              ['dil', 7],
              { h: 2, y: 1, G: 1 },
              '“Yol!” dedin. Kız başını salladı, el çırptı. Bir sesin olmuştu, ikinizin.',
              { h: 2, k: 1 },
              'Yanlış okudun. Kız gülmekten yere oturdu. Doğrusunu çizdi: “Yavaş.”',
            ],
            [
              'Kalemi köyün çocuklarına dağıt',
              { o: 2, G: 2 },
              'O köyde şimdi iki yazı var. Biri defterlere yazılıyor, öbürü doğruları.',
            ],
          ],
          'kiz',
          [
            'Hocanın kapısında kızın bir çizgisi var. Silmemiş.',
            'Mecmuandaki o sayfa hep kendiliğinden açılıyor.',
            'Duvarlardaki mektup yarım. Son satırı o yazacak.',
          ],
        ],
      ],
    },
  ],
  nefirci: [
    {
      ad: 'Dördüncü dağ',
      b: [
        [
          'Fazladan bir yankı',
          'Nefirini üflüyorsun. Üç dağdan üç cevap. Sonra bir tane daha. Haritada dördüncü dağ yok. Çoban sayıyor parmaklarıyla: “Ben hep dört duyarım,” diyor. “Söylemeye utanırdım.”',
          [
            [
              'Bir daha üfle, yönünü bul',
              ['cezbe', 8],
              { h: 2, is: 1 },
              'Ses kuzeyden geldi. Orada yalnız gökyüzü vardı, biraz da duman.',
              { k: 1, h: 1 },
              'Bu sefer beş duydun. Beşincisi çobanın karnıydı.',
            ],
            [
              'Sus, o kendiliğinden çalsın',
              { h: 2, n: 1 },
              'Gece yarısı çaldı. Sen üflemeden. Boynuzun sırtında ürperdi.',
            ],
            [
              'Çobana üflemeyi öğret',
              { G: 1, y: 1, k: 1 },
              'İlk sesi eşeğini kaçırdı. İkincisi karşı köyü. Üçüncüde gözleri doldu.',
            ],
          ],
          'coban',
        ],
        [
          'Cevap veren köy',
          'Sesi izledin. Bir vadide saklı bir köy: yolu yok, defterde adı yok. Meydanda bir kadın, elinde seninkine benzer bir boynuz. “Yirmi yıldır cevap veriyoruz,” diyor. “İlk defa biri merak etti.”',
          [
            [
              'Yerlerini kimseye söylemeyeceğine söz ver',
              { h: 1, s: -1, y: 1 },
              'Kadın sözünü boynuzun içine söyletti. “Orada durur,” dedi, “üfledikçe hatırlarsın.”',
            ],
            [
              'Birlikte üfleyin',
              ['cesaret', 8],
              { h: 2, is: 2, g: 1 },
              'İki boynuz bir ses. Vadinin dışındaki köyler o gece kapılarını kilitlemedi.',
              { s: 2, h: 1 },
              'Çok yüksek oldu. Uzakta bir devriye atını çevirdi. Köy bir saatte toplandı, alışkındılar.',
            ],
            [
              '“Neden saklandınız?” diye sor',
              { t: 1, h: 1, G: 1 },
              '“Bizi saydılar,” dedi. “Yüz kişiydik, doksan yazdılar. On kişi kimdi, hâlâ arıyoruz.”',
            ],
          ],
          'kadin,koylu',
          [
            'Kuzeydeki duman bir ocakmış, şimdi görüyorsun.',
            'Gece çalan ses buymuş. Seni çağırıyormuş.',
            'Çoban da peşinden gelmiş, elinde senin eski ağızlığın.',
          ],
        ],
        [
          'Boynuzun içindeki',
          'Saklı köyden bir çocuk koşarak geliyor. “Atlılar vadiyi buldu,” diyor. “Nefeslerimiz yetmiyor. Sen üfle ki bizi başka yerde sansınlar.” Üç yol var, üçü de rüzgârlı.',
          [
            [
              'Karşı sırtta üfle, atlıları üstüne çek',
              ['cesaret', 8],
              { g: 2, h: 2, s: 1 },
              'Atlılar bütün gece senin peşinden koştu. Sen değil, ses koşuyordu. Köy sabaha başka bir vadideydi.',
              { s: 3, h: 2 },
              'Sana yetiştiler. Köye yetişemediler.',
            ],
            [
              'Dört dağda birden üflensin, haber sal',
              { is: 2, o: 2, k: 1 },
              'Her sırtta bir çoban, bir kadın, bir çocuk. Atlılar kendi etraflarında döndü, sonra evlerine.',
            ],
            [
              'Hiç üfleme. Sessizlik de bir yöndür',
              { h: 2, s: -2, t: 1 },
              'Vadi öyle sustu ki atlılar orada bir vadi olduğundan şüphe etti.',
            ],
          ],
          'cocuk',
          [
            'Boynuzun içindeki söz ağzına değiyor.',
            'Birlikte üflediğiniz o ses hâlâ kapıları açık tutuyor.',
            'Sayılmayan on kişiyi düşünüyorsun. Biri bu çocuk olabilir.',
          ],
        ],
      ],
    },
    {
      ad: 'Nefesi satın alan',
      b: [
        [
          'Mehterbaşının teklifi',
          'Kırmızı cübbeli bir mehterbaşı seni dinlemiş. “Bu ciğer dağda ziyan oluyor,” diyor. “Gel, orduda çal. Maaş, kürk, sıcak yemek. Yalnız ne zaman çalacağına ben karar veririm.”',
          [
            [
              '“Peki susacağıma kim karar verir?”',
              ['dil', 8],
              { h: 2, k: 1, o: 1 },
              'Cevap vermedi. Arkasındaki davulcu gülmemek için tokmağını ısırdı.',
              { s: 2 },
              '“Susturmak kolay,” dedi. Şaka mıydı, anlamadın.',
            ],
            ['Bir lokma ye, sonra düşün', { r: 3, h: -1 }, 'Yemek gerçekten sıcaktı. Nefesin ağırlaştı, uykun geldi.'],
            [
              'Cevabı boynuzla ver: yuf',
              { k: 2, g: 1, h: 1 },
              'Çarşı sustu. Mehterbaşı kırmızıydı zaten, daha da oldu.',
            ],
          ],
          'yeniceri',
        ],
        [
          'Davulcunun kaçışı',
          'Gece biri çadırına giriyor: mehterin davulcusu. Sırtında kocaman davul. “Otuz yıl hep ‘ileri’ çaldım,” diyor. “Bir kere ‘dur’ çalmak istiyorum. Nasıl çalınır?”',
          [
            [
              'Birlikte arayın',
              ['cezbe', 8],
              { h: 3, y: 1 },
              'Sabaha karşı buldunuz: iki vuruş, uzun bir boşluk. Boşluk ritmin kendisiydi.',
              { h: 1, s: 1 },
              'Bulamadınız. Bütün köy uyandı, onlar da bulamadı.',
            ],
            [
              'Davulu sakla, onu kaçır',
              { s: 1, y: 1, G: 1 },
              'Davulu ters çevirip içine buğday koydunuz. En iyi ambar oydu.',
            ],
            [
              '“Vurma. O kadar”',
              { h: 2, t: 1 },
              'Tokmağı elinden bıraktı. Yere düşerken çıkardığı ses, otuz yılın en güzeliydi.',
            ],
          ],
          'yeniceri',
          [
            'Mehterbaşına sorduğun soru bütün bölükte dolaşıyormuş.',
            'Yediğin sıcak yemeğin hesabı bu mu, diye düşündün.',
            'Çektiğin yuf ordugâhta fısıltıyla tekrarlanıyormuş.',
          ],
        ],
        [
          'Ferman günü',
          'Meydanda mehter dizilmiş. Ferman okunacak, sonra marş, sonra asker toplanacak. Köyün delikanlıları bir kenarda, anaları öbür kenarda. Mehterbaşı seni görüyor. Davulcunun yeri boş.',
          [
            [
              'Boş yere geç, “dur” çal',
              ['cesaret', 9],
              { is: 2, o: 2, h: 2, s: 1 },
              'İki nefes, uzun bir boşluk. O boşlukta anneler çocuklarını kolundan tutup eve götürdü.',
              { s: 3, o: 1 },
              'İlk nefeste tuttular. İkincisini delikanlılardan biri üfledi.',
            ],
            [
              'Fermandan önce ezan gibi uzun bir hû üfle',
              ['cezbe', 8],
              { h: 3, k: 1, G: 1 },
              'Okuyan adam satırını kaybetti. Bulduğunda meydanda kimse kalmamıştı.',
              { h: 1, k: 2 },
              'Nefesin yarıda kesildi. Hıçkırık gibi çıktı. Ağlayan oldu.',
            ],
            ['Analara karış, elini uzat', { G: 3, o: 1, h: 1 }, 'Bir zincir oldunuz. Zincirin iki ucu da insandı.'],
          ],
          'yeniceri,kadin',
          [
            'Davulcu kalabalığın içinde. Parmakları dizinde “dur” çalıyor.',
            'Buğday dolu davul hâlâ ahırda, ses vermeden.',
            'Davulcu tokmağını hâlâ almamış yerden.',
          ],
        ],
      ],
    },
  ],
  baci: [
    {
      ad: 'Emanet kazan',
      b: [
        [
          'Dibindeki yazı',
          'Kazanını ovarken dibinde bir yazı çıkıyor. Elif elif kazınmış: “Doldurma, dolar.” Yanında yedi kadın adı. Yedincisi silik, senin adına benziyor.',
          [
            [
              'Adları köyün en yaşlısına sor',
              { h: 1, G: 2 },
              '“Bunlar kazanı taşıyanlar,” dedi. “Hepsi ‘ben aç kalırsam olur’ demiş. Sen deme.”',
            ],
            [
              'Kazanı bir gece boş kaynat',
              ['cezbe', 8],
              { h: 2, r: 2 },
              'Sabah dibinde bir kepçe çorba vardı. Kim koydu, sormadın, tuz attın.',
              { h: 1, r: -1 },
              'Boş kaynadı. Dibi karardı, yazı daha okunaklı oldu.',
            ],
            ['Silik adı yeniden kazı', { h: 2, k: 1 }, 'Kendi adını yazdın. Sonra yanına boş bir yer bıraktın.'],
          ],
          'nine',
        ],
        [
          'Altıncı kadın',
          'Yolda bir kadın kazana bakıyor, kazanı tanıyor. “Ben altıncıyım,” diyor. “O kazanı bir ağaya sattım. Kıştı, iki çocuk vardı. Sonra her gece dolu kazan rüyası gördüm.”',
          [
            [
              '“İyi etmişsin. Otur, ye”',
              { h: 2, y: 1, r: -1 },
              'Üç tas içti. Üçüncüde omuzları indi. Yirmi yıldır kalkıkmış.',
            ],
            [
              'Kazanı bu gece ona ver',
              { h: 2, G: 1, o: 1 },
              'Sabah kazan kapındaydı, içinde sıcak ekmek. Kendisi yoktu.',
            ],
            [
              '“Çocuklar nerede şimdi?”',
              ['dil', 7],
              { y: 1, h: 1, s: -1 },
              '“Biri burada,” dedi. Arkadaki iri kıyım adam başını eğdi. “Öbürü kaleyi bekliyor. İçeriden.”',
              { h: 1, k: 1 },
              'Cevap vermedi. Kazanın kulpunu tuttu, bırakmadı.',
            ],
          ],
          'kadin',
          [
            'İhtiyarın sözü aklında: “Sen deme.”',
            'Boş kaynattığın gecenin isi hâlâ ellerinde.',
            'Kazanın dibinde artık senin adın da var.',
          ],
        ],
        [
          'Sekizinci ad',
          'Bir ağa kazanı istiyor. “Satın alırım,” diyor, “gümüş dökerim.” Arkada bir kız çocuğu kazana su taşıyor, kimse söylememiş. Kovası boyu kadar.',
          [
            [
              'Gümüşü al, köye dağıt, kazanı verme',
              ['cesaret', 8],
              { A: 3, o: 2, s: 1 },
              'Ağa “ama anlaştık,” dedi. “Kazanla anlaşmadın,” dedin. Köy güldü, ağa saydı.',
              { s: 2, r: -1 },
              'Gümüşü geri aldı, kazana da tekme attı. Ayağı kırıldı, kazan kırılmadı.',
            ],
            [
              'Kızın adını dibe kazı',
              { h: 3, G: 1 },
              '“Taşıyabilir miyim?” dedi. “Taşımazsın,” dedin, “beraber tutarsın.”',
            ],
            [
              'Kazanı ağanın kapısında kaynat',
              { o: 2, y: 1, k: 1 },
              'Bütün köy ağanın avlusunda yedi. Ağa pencereden baktı, sonra kaşığını alıp indi.',
            ],
          ],
          'bey,cocuk',
          [
            'Altıncı kadın da orada, bir köşede, omuzları inik.',
            'Sıcak ekmeğin kokusu hâlâ kazanda.',
            'İri kıyım oğlan kazanın yanında duruyor, ağaya bakıyor.',
          ],
        ],
      ],
    },
    {
      ad: 'Kaçan gelin',
      b: [
        [
          'Kırmızı duvak',
          'Gece kapın vuruluyor. Kırmızı duvaklı bir kız, ayakları çıplak. “Beni bir at karşılığı verdiler,” diyor. “At da topalmış.” Uzakta meşaleler.',
          [
            [
              'Duvağı kendin tak, ters yöne koş',
              ['cesaret', 8],
              { h: 2, g: 1, k: 1 },
              'Üç meşale peşinden geldi. Yetiştiklerinde duvağı açtılar, kaşsız bir yüz gördüler. Kaçma sırası onlardaydı.',
              { s: 2, h: 1 },
              'Duvak dala takıldı. Kırmızı bir bayrak gibi kaldı orada. Kızı görmediler ama seni gördüler.',
            ],
            [
              'Kızı kazanın içine sakla',
              { s: -1, h: 1, G: 1 },
              '“Ne pişiyor?” dediler. “Nohut,” dedin. Nohut hapşırdı.',
            ],
            [
              'Kapıyı aç, meşalelilere çorba ver',
              ['dil', 8],
              { o: 2, G: 1, y: 1 },
              'Biri kızın ağabeyiydi. Üçüncü kaşıkta “zaten istemiyordum” dedi.',
              { r: -2, s: 1 },
              'Çorbayı içtiler, evi de aradılar. Kız arka pencereden senden hızlı çıkmıştı.',
            ],
          ],
          'gelin',
        ],
        [
          'Topal at',
          'Kız seninle yürüyor artık. Yolda bir at görüyor, duruyor. O at. Bir direğe bağlı, yanında bir adam: “Bu atı kız vereceklerdi, vermediler. Kaça alırsın?”',
          [
            [
              'Atı çöz: “Bu da kaçmak istiyor”',
              ['cesaret', 7],
              { g: 1, h: 2, s: 1 },
              'At topallayarak koştu. Kız da koştu. Hangisi daha hızlıydı, adam sayamadı.',
              { r: -1, k: 1 },
              'At kaçmadı. Kıza baktı, kız ona. İkisi de ağladı, sen de.',
            ],
            [
              'Bir adağa değiş',
              { A: -1, y: 1, h: 2 },
              'Bir at bir adağa gitti. Kız “ben de o kadar mıymışım?” dedi, sonra güldü, acı acı.',
            ],
            ['Adama kızı göster: “Sahibi bu”', { k: 1, G: 1, h: 1 }, 'Adam kıza bakamadı. Yuları yere bıraktı, gitti.'],
          ],
          'tuccar',
          [
            'Kırmızı duvak şimdi senin kuşağın.',
            'Kız hâlâ nohut kokuyor, gülüyorsunuz.',
            'Ağabeyi arkadan bir çift çarık yollamış.',
          ],
        ],
        [
          'Yeni bir kapı',
          'Köyler arası bir yerde kız duruyor. “Burada bir ev olsa,” diyor. “Gece kapısı vurulunca açılan.” Boş bir ahır var, çatısı yarım. Kız seninkine benzeyen bir kepçe tutuyor.',
          [
            [
              'Ahırı beraber onarın',
              { K: -1, t: 1, o: 2, h: 1 },
              'Kapısına kırmızı duvağı astınız. Gören bilsin, bilmeyen sormasın diye.',
            ],
            [
              '“Ev kurma, yol kur” de',
              ['dil', 8],
              { h: 2, y: 2 },
              'Her köyde bir kapı, her kapıda bir kadın. Kız hepsinin adını ezberledi. Kaçan kız artık yolu biliyordu.',
              { h: 1, G: 1 },
              '“Yolda çocuk üşür,” dedi. Haklıydı. Ahırı da onardınız.',
            ],
            [
              'Kepçeyi ona bırak',
              { h: 3, r: -1 },
              '“Ben dolduramam,” dedi. “Doldurma,” dedin. Kazanın dibinde yazıyordu.',
            ],
          ],
          'kiz',
          [
            'Topal at ahırın önünde otluyor. Kendi gelmiş.',
            'Adakla alınan at kapıda, kız ona ad koymuş: Bedava.',
            'Yere bırakılan yular kızın belinde.',
          ],
        ],
      ],
    },
  ],
  ayici: [
    {
      ad: 'Ayının anası',
      b: [
        [
          'Büyük ayak izi',
          'Çamurda bir iz. Ayınınkinden iki kat büyük. Ayın kokluyor, inliyor, izin içine oturuyor. Oduncu uzaktan bağırıyor: “Üç gündür dolanıyor o. Yavrusunu arıyormuş. Beş yıldır!”',
          [
            [
              'İzi izleyin',
              ['cezbe', 8],
              { h: 2, r: 1 },
              'İz bir böğürtlenliğe çıktı. Kimse yoktu, ama böğürtlenlerin yarısı yenmemiş, size bırakılmıştı.',
              { r: -1, h: 1 },
              'İz dereye girdi, çıkmadı. Siz girdiniz, ıslak çıktınız.',
            ],
            [
              'Ayının boynundaki zili bir dala as',
              { h: 2, G: 1 },
              'Rüzgâr çaldı bütün gece. Sabah dal eğilmişti, zil sıcaktı.',
            ],
            ['Ayını al, uzaklaş', { s: -1, h: -1, r: 1 }, 'Yürüdü, ama her yüz adımda bir arkasına baktı. Sen de.'],
          ],
          'oduncu',
        ],
        [
          'Beş yıl önce',
          'Bir avcı seni görünce yolunu değiştiriyor. Ayın hırlıyor, onu tanımış. “Ben yalnız yavruyu aldım,” diyor adam. “Anasına dokunmadım. Kürk pazarında yavru daha çok ederdi. Sonra seni gördüm, ayıcıydın, sana sattım.”',
          [
            [
              '“Ben de aldım. İkimiz de aldık”',
              { h: 3, k: 1 },
              'İki adam bir ayının önünde durdunuz. Ayı ikinizi de kokladı. Yargılamadı, bu daha ağırdı.',
            ],
            [
              'Avcıya tuzaklarını toplat',
              ['cesaret', 8],
              { D: 2, g: 1, h: 1 },
              'On dört tuzak. Son tuzağı kendi eliyle kırdı. Demiri sana verdi, elini de.',
              { s: 1, k: 1 },
              '“Sen de zincirle gezdiriyordun,” dedi. Yalan değildi.',
            ],
            [
              'Ananın en son nerede görüldüğünü sor',
              { h: 1, y: 1, r: -1 },
              '“Ben gösteririm,” dedi. Yol boyunca önünüzde, başı eğik yürüdü.',
            ],
          ],
          'oduncu',
          [
            'Ağzında hâlâ böğürtlen tadı var.',
            'Zil bugün boynunda yok. Dağda çalıyor.',
            'Dönüp geldiniz. Ayın önden yürüyor.',
          ],
        ],
        [
          'Mağaranın ağzı',
          'Mağaranın önünde koca bir gölge. Ak düşmüş tüyleri. Ayın olduğu yerde kaldı, sana bakıyor. İlk defa ne yapacağını sana soruyor.',
          [
            [
              'Arkanı dön, gözünü kapat',
              { h: 3, n: 1 },
              'Uzun bir sessizlik. Sonra iki soluk yan yana. Sonra bir üçüncüsü, ensende: ayın dönmüştü. Yalnız değildi.',
            ],
            [
              '“Git” de',
              ['cezbe', 8],
              { h: 4 },
              'Gitti. Üç gün sonra gece ateşinin başında bir ağırlık hissettin. Sırtını sırtına dayamıştı. Uğrar olmuştu.',
              { h: 2, k: 1 },
              'Gitmedi. Bacağına sarıldı. Ana ayı size baktı, sonra yer açtı.',
            ],
            [
              'Balını eşiğe koy, geri çekil',
              { r: -1, h: 2, G: 1, o: 1 },
              'Üçü yedi. Üçüncüsü sendin. Çanağı en son yalayan da.',
            ],
          ],
          'ayı',
          [
            'Avcı ağaçların arkasında, şapkası elinde.',
            'Kırılan tuzakların demiri heybende, sessiz.',
            'Avcı yolu gösterdi, gerisini gelemedi.',
          ],
        ],
      ],
    },
    {
      ad: 'Panayır',
      b: [
        [
          'Boş meydan',
          'Bir panayır kurulmuş: ip cambazı, kuklacı, ateş yutan. Ortada boş bir daire. Panayırcı sana koşuyor: “Ayıcımız kaçtı! Üç gün oynat, kışı rahat geçirirsin.” Yerde eski bir burun halkası.',
          [
            ['Halkayı al, suya at', { h: 2, k: 1, D: -1 }, '“Pahalıydı o,” dedi panayırcı. “Bilirim,” dedin.'],
            [
              '“Ben oynarım, o seyreder”',
              ['cezbe', 8],
              { A: 2, k: 2, h: 1 },
              'Sen döndün, ayın oturup baktı. Bir ara esnedi. Halk en çok ona güldü, sana alkışladı.',
              { k: 2, h: 1 },
              'Ayın dayanamadı, kalkıp seni düzeltti. Daha çok güldüler.',
            ],
            [
              'Cambazın ipini tut',
              { y: 1, G: 1, r: 1 },
              'İpin öbür ucunda ayın vardı. Cambaz ömründe bu kadar sağlam ipte yürümemiş.',
            ],
          ],
          'usta,cocuk',
        ],
        [
          'Kuklacının sorusu',
          'Gece arabaların arkasında kuklacı sana iki kukla gösteriyor: bir ayı, bir ayıcı. İpleri aynı ele bağlı. “Hangisi hangisini oynatıyor, seyirci hep bunu soruyor,” diyor. “Sen bilirsin.”',
          [
            [
              'İpleri çöz',
              { h: 2, k: 1 },
              'İki kukla yere yığıldı. Uzun baktınız. Sonra ayın burnuyla ikisini yan yana getirdi.',
            ],
            [
              '“İp ikisini de tutan elde” de',
              ['dil', 8],
              { o: 2, h: 1, s: 1 },
              'Kuklacı ertesi gün üçüncü bir kukla yaptı: bir el. Oyun bitince halk uzun süre kalkmadı.',
              { h: 1, k: 1 },
              '“Yani ben mi?” dedi kuklacı. Bütün gece kendi eline baktı.',
            ],
            ['Ayıcı kuklasını al, ateşe ver', { h: 2, G: 1 }, 'Yandı, güzel yandı. Ayı kuklası şimdi heybende, ipsiz.'],
          ],
          'usta',
          [
            'Suya attığın halka hâlâ dipte parlıyor.',
            'Dansın panayırda dillere düşmüş, taklidini yapıyorlar.',
            'Cambaz sana selam veriyor, ipin üstünden.',
          ],
        ],
        [
          'Kapanış gecesi',
          'Son gece. Bey gelmiş, en öne oturmuş. “Ayı ölene kadar dans etsin,” diyor gülerek. “Parası neyse.” Panayırcı sana bakıyor, kuklacı sana, cambaz sana. Ayın da.',
          [
            [
              'Bütün panayır beraber dursun',
              ['dil', 8],
              { o: 3, y: 1, s: 1 },
              'Ateş yutan ateşini söndürdü. Cambaz indi. Kuklalar oturdu. Bey bir süre sessizliği seyretti. En uzun oyun buydu.',
              { s: 2, o: 1 },
              'Üçü durdu, ikisi oynadı. Bey ikisine bakarak güldü, ama az.',
            ],
            [
              'Beyi sahneye çağır',
              ['cesaret', 8],
              { k: 2, g: 2, h: 1 },
              '“Ölene kadar değil,” dedin, “yorulana kadar.” Bir dakikada yoruldu.',
              { s: 3, k: 1 },
              'Adamları çıktı onun yerine. Onlar da oynamayı bilmiyordu.',
            ],
            [
              'Karanlıkta hepiniz gidin',
              { s: -2, h: 2, r: 1 },
              'Bey ışıklar yanınca boş bir daire gördü. Uzun süre alkışladı, gösteri sandı.',
            ],
          ],
          'bey,cocuk',
          [
            'Çözülmüş iki kukla kuklacının omzunda oturuyor.',
            'Üçüncü kukla, o el, beye benziyor biraz.',
            'Ayı kuklası heybende, burnu dışarıda, seyrediyor.',
          ],
        ],
      ],
    },
  ],
};

{
  const KURM = 'Bu hikâye ve içindeki kişiler kurmacadır.',
    DUSN = 'Bu düş oyunun kendi hayalidir. Kaynağı yoktur.';
  const HK = (KARTLAR.ozhik = []);
  for (const tip in OZEL_HIK)
    OZEL_HIK[tip].forEach((h, n) =>
      h.b.forEach(([b, x, c, kd, on], i) =>
        HK.push({ id: `hk_${tip}${n + 1}${i + 1}`, tip, b, x, c, n: KURM, kd, on, hik: [tip, n, i] }),
      ),
    );
  // YENİ TEK OLAYLAR: eskilerin yanına eklenir, aynı torbadan çekilir
  const t = (tip, id, b, x, c, kd, n = 'Bu sahne kurmacadır.') => KARTLAR.sinif.push({ id, tip, b, x, c, kd, n });
  t(
    'meczup',
    's_mec3',
    'Kuş pazarı',
    'Bir kuşçu kafesleri dizmiş. Her kuşun fiyatı var. Senin yanına da bir kafes koyuyor, şaka olsun diye. Kapısı açık.',
    [
      ['Kafese gir', { k: 2, h: 2 }, 'Oturdun. Fiyatını sordular. Kuşçu düşündü, söyleyemedi.'],
      [
        'Kuşların dilinden “açın” de',
        ['cezbe', 8],
        { h: 3, G: 1, s: 1 },
        'Gagalar aynı anda kapılara vurdu. On iki kafes, on iki tık. Gök bir an kalabalıktı.',
        { k: 2 },
        'Kuşlar güldü. Kuşların güldüğünü bir tek sen duydun.',
      ],
      [
        'Kafesi kuşçunun başına geçir',
        ['cesaret', 7],
        { k: 1, g: 1, h: 1 },
        'İçeriden dışarı baktı. “Dar,” dedi. “Hepsi dar.”',
        { s: 2 },
        'Muhtesip de geldi. Artık o kafesten bakıyordu sana.',
      ],
    ],
    'bezirgan',
  );
  t(
    'meczup',
    's_mec4',
    'Aynı gölge',
    'İkindi vakti. Gölgen senden önce yürüyor. Köşede durup bekliyor. Bir çocuk “gölgen küsmüş” diyor.',
    [
      ['Gölgene yetişmek için koş', { r: -1, h: 2, k: 1 }, 'Köyü üç kere döndünüz. Üçüncüde yan yana düştünüz.'],
      [
        'Gölgenin gölgesine otur',
        ['cezbe', 7],
        { h: 3 },
        'Serindi. Orada kimse seni göremezdi, sen de.',
        { h: 1, k: 1 },
        'Güneş battı, ikiniz de kayboldunuz.',
      ],
      ['Çocuğun gölgesiyle değiş', { G: 2, y: 1 }, 'O gün küçük bir gölgen vardı. Zıplaya zıplaya yürüdü.'],
    ],
    'cocuk',
  );
  t(
    'gazi',
    's_gaz3',
    'Köprünün başı',
    'Dar bir köprü. Öbür ucunda genç bir asker, mızrağı ters tutuyor. “Dur!” diyor, sesi çatlıyor. “Kimse geçemez.” Gözü ellerinde, senin ellerinde.',
    [
      [
        'Mızrağı düz tutmayı göster',
        { h: 2, s: -1 },
        'Düzelttin. “Bir de şöyle bırakılır,” dedin, yere koydun. Yerden almadı.',
      ],
      [
        '“Geçemez mi? Bak”',
        ['cesaret', 8],
        { g: 2, h: 1 },
        'Yürüdün. Mızrağın ucu göğsüne değdi, durdu, geri çekildi. Köprü iki kişilik oldu.',
        { s: 2 },
        'Korkudan bağırdı. Bağırınca kalabalıklaştılar.',
      ],
      [
        'Köprünün ortasına oturun, bekleyin',
        { r: -1, y: 1, h: 1 },
        'Akşama kadar kimse gelmedi. “Neyi koruyorum?” dedi. Suya baktınız.',
      ],
    ],
    'asker',
  );
  t(
    'gazi',
    's_gaz4',
    'Takma bacak',
    'Han köşesinde tek bacaklı bir ihtiyar tahta oyuyor. “Çaldıran,” diyor bacağını gösterip. “Hangi taraftan olduğumu soran oluyor. Bacağı sormuyorlar.”',
    [
      ['Tahtayı sen oy', { K: -1, h: 2, G: 1 }, 'İlk adımını sana doğru attı. İkincisini masaya.'],
      ['“Hangi taraf?” deme, adını sor', { h: 2, y: 1 }, '“Kimse sormadıydı,” dedi. Üç adı varmış, üçünü de söyledi.'],
      [
        'Onu omzuna al, meydana çık',
        ['cesaret', 8],
        { o: 2, k: 1, g: 1 },
        '“Savaş bu!” diye bağırdın. Meydan bir an sustu. Ferman tahtasının dibinde kimse kalmadı.',
        { k: 2, s: 1 },
        '“İki dilenci bir boy etmiş,” dediler. Boyun onlardan uzundu.',
      ],
    ],
    'ihtiyar',
  );
  t(
    'hurufi',
    's_hur3',
    'Bebeğin alnı',
    'Bir baba bebeğini uzatıyor: “Alnında ne yazıyor, oku.” Kalabalık toplanıyor. Bebek sana bakıyor. O da seni okuyor.',
    [
      ['“Daha yazmadı. Kalem onda”', { h: 2, G: 2 }, 'Baba sevindi mi, üzüldü mü, belli değildi. Anası sevindi.'],
      [
        'Bebeğin sana ne okuduğunu söyle',
        ['cezbe', 7],
        { h: 3, k: 1 },
        '“Yorulmuşsun, diyor.” Kalabalık güldü. Bebek gülmedi, ciddiydi.',
        { k: 1 },
        'Bebek ağladı. Bunu herkes okudu.',
      ],
      ['Güzel bir kader uydur', { r: 2, A: 1, h: -2 }, 'Bir tas bal verdiler. Harfler bal gibi yapıştı diline.'],
    ],
    'koylu,kadin',
  );
  t(
    'hurufi',
    's_hur4',
    'Yanlış yazılmış ferman',
    'Meydanda bir ferman asılı. Kâtip bir noktayı unutmuş. O noktasız haliyle “köylünün malı alınsın” değil, “köylünün malı kalsın” okunuyor. Bir tek sen fark ettin.',
    [
      [
        'Yüksek sesle, yazıldığı gibi oku',
        ['dil', 8],
        { o: 2, G: 1, s: 1, h: 1 },
        'Tahsildar bir okudu, bir daha okudu. Ferman fermandı. Döndü gitti.',
        { s: 3, o: 1 },
        'Kâtip nokta getirdi, damlattı. Ama köy bir gece rahat uyumuştu.',
      ],
      ['Sus, noktayı kimse görmesin', { s: -1, h: 1, G: 1 }, 'Bir ay kimse fark etmedi. O ay, köyün en uzun ayı oldu.'],
      [
        'Öteki fermanların noktalarını da sil',
        ['cesaret', 8],
        { g: 1, h: 2, is: 1 },
        'Sabah bütün kaza yanlış okudu. Hepsi daha doğruydu.',
        { s: 3 },
        'Parmağın mürekkepli yakalandın.',
      ],
    ],
    'tahsildar,koylu',
    'Eski yazıda bir nokta kelimeyi bütünüyle değiştirebilir. Ferman ve olay kurmacadır.',
  );
  t(
    'sair',
    's_sai3',
    'Ağıt siparişi',
    'Zengin bir ailenin adamı: “Ağamız öldü. Güzel bir ağıt istiyoruz. Ağladığımız belli olsun.” Kapıda köylüler bekliyor, hiçbiri ağlamıyor. Bir ikisinin yüzü gülüyor.',
    [
      [
        'Köylülerin söyleyemediğini yaz',
        ['dil', 9],
        { o: 2, k: 1, h: 1 },
        'Ağıt okundu. Aile ağladı, köylü gülmemek için ağladı. Herkes ıslaktı.',
        { s: 2, k: 1 },
        'Üçüncü dizede fark ettiler. Dördüncüsü yolda yazıldı, koşarken.',
      ],
      [
        'Atına ağıt yaz',
        { h: 2, k: 1, G: 1 },
        '“Kırk yıl taşıdı da bir kere inmedi üstünden.” Köyde en çok bu söylendi.',
      ],
      [
        'İstediklerini yaz, parasını al',
        { A: 3, h: -2 },
        'On iki kere “cömert” yazdın. Vezin itiraz etmedi, sen ettin.',
      ],
    ],
    'odulcu,koylu',
  );
  t(
    'sair',
    's_sai4',
    'Kafiyesiz çocuk',
    'Bir çocuk senin peşinde, her sözüne kafiye söylüyor. “Yol” diyorsun, “bol” diyor. “Aç” diyorsun, “kaç” diyor. Üç köydür susmadı.',
    [
      [
        '“Turunç” de',
        ['dil', 7],
        { h: 2, y: 1, k: 1 },
        'Çocuk durdu. Düşündü. Hâlâ düşünüyor. Hava karardı, peşinden ayrılmadı.',
        { k: 1, h: 1 },
        '“Korunç!” dedi. Öyle bir kelime yoktu, artık var.',
      ],
      [
        'Sırayı ona ver, sen kafiye bul',
        { h: 2, G: 1 },
        '“Ana” dedi. Uzun sustun. “Bana,” dedin sonunda. Elini tuttu.',
      ],
      [
        'Birlikte bir köy dolusu söz uydurun',
        { G: 2, o: 1 },
        'O köyde şimdi “gökün” diye bir kelime var. Göğün altında, yakında bir yer demek.',
      ],
    ],
    'cocuk',
  );
  t(
    'nefirci',
    's_nef3',
    'Tıkanan boynuz',
    'Nefirin ses vermiyor. İçine bakıyorsun: bir arı. Yuva yapmaya karar vermiş. Köylüler bugün düğünde çalmanı bekliyor.',
    [
      [
        'Arıyla konuş, izin iste',
        ['cezbe', 7],
        { h: 2, r: 2 },
        'Çıktı, omzuna kondu. Düğünde ilk nefeste bal kokusu geldi, gelin güldü.',
        { k: 1, h: 1 },
        'Cevabı dudağına verdi. O gün nefirci sensin, nefir dudağın.',
      ],
      [
        'Boynuzu arıya bırak, elinle çal',
        { h: 2, k: 1, G: 1 },
        'İki avucunu birleştirdin. Baykuş sesi çıktı. Düğün gece yarısına kadar baykuş gibi oynadı.',
      ],
      ['Davulcuya “bugün senin günün” de', { y: 1, G: 1 }, 'Hep arkada duran adam öne geçti. Boyu uzamış gibiydi.'],
    ],
    'komsu',
  );
  t(
    'nefirci',
    's_nef4',
    'Sağır adam',
    'Nefir üflerken herkes kulağını kapatıyor, biri yaklaşıyor. Elini boynuza koyuyor. “Otuz yıldır duymuyorum,” diyor. “Titremesini duyuyorum.”',
    [
      [
        'En kalın sesi üfle',
        { h: 3 },
        'Avucundan omzuna, omzundan gözüne yürüdü ses. “Anamın ninnisi,” dedi. “Böyle titrerdi.”',
      ],
      [
        'Boynuzu göğsüne daya, öyle üfle',
        ['cezbe', 8],
        { h: 3, y: 1 },
        'Kalbi ile nefesin bir an aynı vuruşa geldi. İkinizden biri ağladı.',
        { h: 1, k: 1 },
        'Gıdıklandı, kahkaha attı. Sesini kendi duymadı, köy duydu.',
      ],
      [
        'Ona üflemeyi öğret',
        { y: 1, G: 2 },
        'Kimsenin çalmadığı bir perde buldu. Duymadığı için yanlış olduğunu bilmiyordu, değildi.',
      ],
    ],
    'ihtiyar',
  );
  t(
    'baci',
    's_bac3',
    'Terazinin öbür ucu',
    'Pazarda iki kadın bir tartının başında. Biri dokuduğu bezi satıyor, öbürü almaya çalışıyor. İkisi de yoksul, ikisi de haklı. Tüccar kenarda bekliyor: anlaşamazlarsa yarı fiyata alacak.',
    [
      [
        'Tüccarı teraziye çıkar',
        ['cesaret', 8],
        { k: 1, o: 2, g: 1 },
        'İbre oynamadı bile. “Demek bunca yıl boşa ağırlık yapmışsın,” dedin.',
        { s: 2 },
        'Terazi kırıldı. Tüccarın terazisiydi.',
      ],
      [
        'Bezi ikiye böl, pazarı birleştir',
        { o: 1, G: 2, h: 1 },
        'İki kadın ortak bir tezgâh açtı. Tüccar ertesi pazar üç adım geride durdu.',
      ],
      ['Bezi sen al, kapıya as', { A: -1, h: 2, y: 1 }, 'Rüzgârda bayrak gibi durdu. Hangi ülkenin, soran oldu.'],
    ],
    'kadin,tuccar',
  );
  t(
    'baci',
    's_bac4',
    'Ebe yok',
    'Gece yarısı bir adam at sırtında: “Karım doğuruyor, ebe yok!” Bölüğün sana bakıyor. Hayatında bir kere gördün, o da kendi doğumundu.',
    [
      [
        'Kolları sıva',
        ['cesaret', 8],
        { h: 2, G: 2, r: 2 },
        'Şafakta bir ses daha oldu dünyada. Adını sordular. “O kendi söyler,” dedin.',
        { h: 1, G: 1 },
        'Çocuk senden akıllıydı, kendi geldi. Sen adamı ayılttın.',
      ],
      [
        'Köyün bütün kadınlarını uyandır',
        { y: 1, o: 2 },
        'On iki kadın, on iki akıl. Çocuk kalabalığa doğdu, hiç şaşırmadı.',
      ],
      [
        'Kadının elini tut, bırakma',
        { h: 3 },
        'Elin üç gün morardı. Kadın “senin elini hatırlıyorum,” dedi, “yüzünü değil.”',
      ],
    ],
    'koylu',
  );
  t(
    'ayici',
    's_ayi3',
    'Kış uykusu',
    'Ayın bir çukura girmiş, çıkmıyor. Uykusu gelmiş. Yol uzun, bölük bekliyor. Bir gözünü açıp sana bakıyor: gelmiyor musun?',
    [
      [
        'Sen de gir',
        ['cezbe', 7],
        { h: 3, r: 1, s: -1 },
        'Üç gün mü, üç hafta mı? Çıktığında kar erimişti, kimse seni aramıyordu.',
        { r: -1, h: 1 },
        'Horladı. Sen uyuyamadın. Yıldızları saydın, ayın kürkünde.',
      ],
      [
        'Çukurun ağzını dallarla ört, başında bekle',
        { h: 2, G: 1, r: -1 },
        'Karda iki göz izi vardı seninkinden başka. Kurtlar baktı, gördü, gitti.',
      ],
      ['Kulağına yolu anlat', { y: 1, h: 1 }, 'Uyurken yürüdü. Gözleri kapalı, burnu açık. Köylüler evliya sandı.'],
    ],
    '-',
  );
  t(
    'ayici',
    's_ayi4',
    'Aynadaki ayı',
    'Bir hamamın önünde büyük bir bakır tepsi parlıyor. Ayın kendini görüyor. Önce hırlıyor, sonra elini kaldırıyor. Tepsideki de kaldırıyor. Hamamcı “kırmasın!” diye koşuyor.',
    [
      [
        'Sen de yanına geç, bakın',
        { h: 2, k: 1 },
        'Tepside iki ayı vardı. Ya da iki derviş. Hamamcı saymaktan vazgeçti.',
      ],
      [
        'Tepsiyi çevir, hamamcıya tut',
        ['dil', 7],
        { h: 1, G: 1, A: 1 },
        '“Üçüncü ayı,” dedin. Uzun baktı, sakalını düzeltti, güldü. Ihlamur ikram etti.',
        { k: 2 },
        'Alındı. Peşinizden bir tas su attı, sıcaktı.',
      ],
      [
        'Ayını hamama sok',
        ['cesaret', 8],
        { k: 2, h: 2, r: 1 },
        'Göbek taşında uzandı. Eşraf buharın içinde “ne kıllı adam” dedi, yer verdi.',
        { k: 2, s: 1 },
        'Buhar dağıldı. Eşraf peştamalsız koştu.',
      ],
    ],
    'usta',
  );
  // KENDİ DÜŞLERİ: hikâyenin ardından o gece gelir, uyku kapısı açılınca Heyhat Sahrası’nda da görünür
  const d = (tip, no, yr, kapi, b, x, c) =>
    KARTLAR.ozruya.push({ id: `r_${tip}${no}`, tip, dus: 1, oz: 1, yr, kapi, b, x, c, n: DUSN, kd: '-' });
  KARTLAR.ozruya = [];
  d(
    'meczup',
    1,
    'dag',
    'Yürüyen bir dağ',
    'Dağ sana geliyor',
    'Bu sefer sen duruyorsun, dağ yürüyor. Ağır, nazik, ormanını düşürmemeye çalışarak. Önünde diz çöküyor. Sırtında bütün evler, uyuyorlar.',
    [
      ['Sırtına çık', { h: 3 }, 'Yukarıdan baktın: bir deli, ovada tek başına, bir dağa el sallıyordu.'],
      [
        'Kulağına “yavaş” de',
        { h: 1, G: 1, n: 1 },
        'Yavaşladı. Uyuyanlardan bir çocuk rüyasında gülümsedi, sen gördün.',
      ],
      [
        'Yerini ona ver, sen dağ ol',
        ['cezbe', 8],
        { h: 3, s: -2 },
        'Bin yıl durdun. Uyandığında çoban “iki nefes geçti” dedi.',
        { h: 1, k: 1 },
        'Dağ olamadın, tepe oldun. O da bir şeydir.',
      ],
    ],
  );
  d(
    'meczup',
    2,
    'kasaba',
    'Herkesin havladığı bir kasaba',
    'Akıllı tek kişi',
    'Kasabada herkes havlıyor, dönüyor, kuşlarla kavga ediyor. Bir tek sen sakinsin. Seni bir masaya oturtmuşlar, karşında kadı: “Bu adam konuşuyor,” diyor dehşetle, “hem de anlaşılıyor!”',
    [
      ['Havla', { k: 1, h: 2 }, 'Kadı rahatladı. “Tedavi oldu,” diye yazdı, sonra kâğıdı yedi.'],
      [
        'Kendini savun, akıllıca',
        ['dil', 9],
        { h: 3, n: 1 },
        'Her sözün mantıklıydı. Salon ağladı. Biri “zavallı,” dedi, “ne kadar yalnız.”',
        { k: 2 },
        'Cümlenin ortasında bir kuş geçti. Bağırdın. Beraat ettin.',
      ],
      [
        'Kapıyı aç, dışarı bak',
        { h: 1, s: -1, n: 1 },
        'Dışarıda aynı kasaba vardı, herkes susuyordu. Hangisinden geldiğini unuttun.',
      ],
    ],
  );
  d(
    'meczup',
    3,
    'orman',
    'Adını söyleyen kurtlar',
    'Kurtların meclisi',
    'Kırk kurt halka olmuş. Ortada bir post boş duruyor, senin boyunda. En yaşlısı konuşuyor: “Sen küçükken ayrıldın bizden. İnsanlar iyi baktı mı?”',
    [
      ['“Baktılar, ama anlamadılar”', { h: 2, y: 1 }, 'Kırk kurt başını salladı. Biri gelip yarana dilini değdirdi.'],
      [
        'Posta gir, bir gece koş',
        ['cezbe', 8],
        { h: 4 },
        'Rüzgârın harfleri vardı, hepsini okudun. Uyanınca tabanların çamurluydu.',
        { h: 2, k: 1 },
        'Post küçük geldi. Kuyruğun dışarıda kaldı. Kurtlar kibarca başka yere baktı.',
      ],
      ['Postu geri ver', { h: 1, n: 2 }, '“O zaman o tarafta bizim gözümüz ol,” dediler. Gözlerin geceye alıştı.'],
    ],
  );
  d(
    'gazi',
    1,
    'ova',
    'Sessiz bir savaş alanı',
    'Sayım günü',
    'Çaldıran ovası. Bütün ölüler ayakta, sıra olmuş. Bir kâtip ad ad çağırıyor. Her çağrılan “burada” diyor. Sıra sana geliyor. Kâtip duruyor: “Sen neden terliyorsun?”',
    [
      ['“Burada” de', { h: 2, g: 1 }, 'Hepsi sana döndü. Kızmadılar. Biri mataranı doldurdu.'],
      [
        'Defteri kâtipten al, sen çağır',
        ['cesaret', 8],
        { h: 4 },
        'Sabaha kadar okudun. Son adı söyleyince ova boşaldı, ot bitti.',
        { h: 2, r: -1 },
        'Sesin yetmedi. Kalanları onlar kendi okudu, sana yardım olsun diye.',
      ],
      [
        'İki tarafı aynı sıraya geçir',
        { o: 1, h: 2 },
        'Yer değiştirirken birbirlerine “affola” dediler. Hepsinin boyu aynıydı.',
      ],
    ],
  );
  d(
    'gazi',
    2,
    'kale',
    'Açılmayan bir kapı',
    'Kapıyı tutan sensin',
    'Bir kale kapısını sırtınla tutuyorsun. Arkadan vuruyorlar. Yıllardır. Kolların taş kesmiş. Birden bir ses: “Gazi, kapı içeri değil, dışarı açılıyor.”',
    [
      ['Çekil', { h: 3 }, 'Kapı açıldı. Arkasında kimse yoktu, yalnız senin eski gölgen, yumrukları sıkılı.'],
      [
        '“Kim o?” diye sor',
        { h: 1, n: 2 },
        '“Ben,” dedi arkadaki. Senin sesindi. On yıldır ikiniz aynı şeyi soruyormuşsunuz.',
      ],
      [
        'Kapıyı söküp sofra yap',
        ['cesaret', 8],
        { o: 2, h: 2 },
        'Menteşeleri ayak oldu. Vuranlar içeri girince şaşırdı, sonra oturdu.',
        { h: 1, g: 1 },
        'Kapı ağırdı. Yarısı sofra oldu, yarısı hâlâ kapı.',
      ],
    ],
  );
  d(
    'gazi',
    3,
    'r_ates',
    'Ağlayan bir kılıç',
    'Kılıcın kendi düşü',
    'Bu düş senin değil, kılıcının. Demirken dağdaymış. Karanlık, serin, sessiz. Sonra kazma sesi. “Bana ne olacağımı sormadılar,” diyor. “Sana sordular mı?”',
    [
      ['“Hayır” de, yanına uzan', { h: 3 }, 'İki demir gibi yattınız. Dağ üstünüze kapandı, yorgan gibi.'],
      ['Onu dağa geri göm', { h: 2, T: 1, s: -1 }, 'Uyandığında elin topraklıydı. Tuttuğun yer artık acımıyordu.'],
      [
        '“Şimdi soruyorum”',
        ['dil', 7],
        { h: 3, D: 1 },
        '“Kaşık,” dedi hiç düşünmeden. “Hep kaşık olmak istedim.”',
        { h: 1 },
        'Uzun sustu. Kimse ona sormadığı için cevabı yoktu daha.',
      ],
    ],
  );
  d(
    'hurufi',
    1,
    'ruya',
    'Harflerden yağmur',
    'Harf yağmuru',
    'Gökten harf yağıyor. Lâmlar süzülüyor, mimler zıplıyor, bir elif dimdik saplanıyor kuma. İnsanlar ağızlarını açmış, hangisi düşerse o kelimeyi konuşuyorlar.',
    [
      ['Ağzını aç', { h: 2, n: 1 }, 'Bir “hû” düştü. Yuttun. Uyandığında hâlâ içinde yankılanıyordu.'],
      [
        'Yere düşenleri topla, cümle yap',
        ['dil', 8],
        { h: 3, t: 1 },
        '“Kimse kimseden fazla değildir” çıktı. Bir harf arttı, cebine koydun.',
        { h: 1, k: 1 },
        '“Eşek bal yedi” çıktı. Üstünde çok düşündün.',
      ],
      [
        'Kapıları çal, dilsizleri çağır',
        { o: 2, h: 1 },
        'Hepsi dışarı çıktı. O gün en çok onlar konuştu, sen dinledin.',
      ],
    ],
  );
  d(
    'hurufi',
    2,
    'sedir',
    'Boş bir ayna',
    'Yüzünün taslağı',
    'Bir usta tezgâhta yüzler yazıyor. Önünde senin yüzün, daha taslak. Kaşın üstü çizilmiş. “Burada takıldım,” diyor. “Bir harf fazla mı, eksik mi?”',
    [
      ['“Fazla. Çiz”', { h: 2, k: 1 }, 'Çizdi. Kaşın yoktu zaten, ama şimdi neden olmadığını biliyordun.'],
      [
        'Kalemi al, kendin bitir',
        ['cezbe', 8],
        { h: 3, n: 1 },
        'Elin titredi, çizgi gülümsedi. Usta “ben bunu düşünmemiştim” dedi.',
        { h: 1 },
        'Mürekkep damladı. O gün bugündür çenende bir ben var.',
      ],
      [
        'Kâğıdın arkasını çevir',
        { h: 2, s: -2 },
        'Arkada kimsenin yüzü yoktu. Devlet de oraya bakmayı akıl edememişti.',
      ],
    ],
  );
  d(
    'hurufi',
    3,
    'r_sehir',
    'Kitaplardan kurulmuş bir şehir',
    'Okunan şehir',
    'Evler kitap, sokaklar satır. Yürüdükçe okunuyorsun, okundukça ilerliyorsun. Yangın çıkıyor: bir kitap yanıyor, içindekiler pencereden bağırıyor.',
    [
      [
        'İçeri gir, ezberle, çık',
        ['cesaret', 8],
        { h: 3, y: 1 },
        'Ev yandı, sen o ev oldun. İçindekiler şimdi sende oturuyor, bazen gürültü yapıyorlar.',
        { h: 2, r: -1 },
        'Yarısını ezberledin. Öbür yarısı dumanla göğe çıktı, orada okunuyor.',
      ],
      ['Dumanı oku', { h: 2, n: 1 }, 'Duman kitaptan güzel yazıyordu. Rüzgâr çeviriyordu sayfayı.'],
      ['Yangını çıkaranın cümlesini bul', { h: 1, o: 1, s: 1 }, 'Kısa bir cümleydi: “Korkuyorum.” Altını çizdin.'],
    ],
  );
  d(
    'sair',
    1,
    'su',
    'Bitmemiş bir köprü',
    'Dize dize köprü',
    'Bir uçurumun üstünde şiirden bir köprü. Her dizeye basınca bir sonrakini söylemen gerekiyor. Ortadasın. Kelime gelmiyor. Aşağıda nehir çok ciddi akıyor.',
    [
      ['Çocukluğundan bir söz söyle', { h: 3 }, '“Anne su.” Ayağının altında taş oldu. En sağlam dizen buymuş.'],
      [
        'Sus ve adım at',
        ['cezbe', 8],
        { h: 3, n: 1 },
        'Boşluk seni tuttu. Köprünün en güzel yeri söylenmemiş yeriydi.',
        { h: 1, r: -1 },
        'Düştün, ıslandın. Nehir kafiyeliydi: “şır, şır.”',
      ],
      [
        'Karşıdakine seslen, o söylesin',
        { y: 1, h: 1 },
        'Karşıda bir oduncu vardı. Senin şiirini senden iyi tamamladı.',
      ],
    ],
  );
  d(
    'sair',
    2,
    'pazar',
    'Kelime satılan bir pazar',
    'Kelime pazarı',
    'Tezgâhlarda kelimeler. “Ekmek” pahalı, “şeref” ucuz, “devlet” bedava ama taşınmıyor. En arkada tozlu bir kutu: “Kimsenin söylemediği.” Satıcı “onu almazlar” diyor.',
    [
      ['Kutuyu al', { A: -1, h: 3, n: 1 }, 'Açtın, içinden kendi sesin çıktı, küçükken.'],
      [
        '“Devlet”i sırtlan, uçuruma götür',
        ['cesaret', 8],
        { o: 2, k: 1, h: 1 },
        'İttin. Yere düşünce “det” diye bir ses çıktı. Gerisi zaten boşmuş.',
        { r: -1, h: 1 },
        'Yarı yolda bıraktın. Biri aldı, sırtladı, hâlâ taşıyor.',
      ],
      [
        '“Ekmek”i ucuzlat',
        { o: 1, r: 1, h: 1 },
        'Kelimeyi herkese dağıttın. Uyandığında bütün han ekmek diye sayıklıyordu.',
      ],
    ],
  );
  d(
    'sair',
    3,
    'ziyaret',
    'Üstünde ad olmayan bir mezar',
    'Unutulmuş şairler',
    'Bir bahçe dolusu şair. Hiçbirinin adını bilmiyorsun, hepsinin bir dizesini biliyorsun. Türkü diye, ninni diye, küfür diye. “Hoş geldin,” diyorlar. “Sen de unutuldun mu?”',
    [
      ['“İnşallah” de', { h: 3 }, 'Güldüler, yer açtılar. O bahçede en çok gülünen söz buymuş.'],
      [
        'Hepsinin dizesinden bir şiir yap',
        ['dil', 8],
        { h: 2, t: 1, n: 1 },
        'Sabaha kadar okudunuz. Kimse “bu benimdi” demedi.',
        { h: 2 },
        'Dizeler birbirine küstü. Eski bir meseleymiş, kalktın.',
      ],
      ['Adlarını sor, yaz', { h: 1, G: 1, y: 1 }, 'Yazdın. Uyandığında kâğıt boştu ama ağırdı.'],
    ],
  );
  d(
    'nefirci',
    1,
    'gecit',
    'Rüzgârsız bir geçit',
    'Dünyanın ciğeri',
    'Rüzgâr durmuş. Kuşlar yürüyor, bayraklar sarkmış, değirmenler susmuş. Bir dağın göğsü inip kalkmıyor. Sana bakıyorlar. Boynuzun var, nefesin var.',
    [
      [
        'Bütün nefesini ver',
        { h: 3, r: -1 },
        'Dağ öksürdü, sonra soludu. Değirmenler döndü. Sen bir yaprak kadar hafif kaldın, uçtun biraz.',
      ],
      [
        'Herkes birer nefes versin',
        ['dil', 7],
        { o: 2, h: 2 },
        'Bir çocuk hohladı, bir nine üfledi, bir kâtip iç çekti. Rüzgâr dediğin buymuş.',
        { h: 1, k: 1 },
        '“Önce sen,” dedi herkes herkese. Sonunda bir bebek esnedi, dünya kurtuldu.',
      ],
      [
        'Nefesini tut, sen de sus',
        { h: 2, n: 1 },
        'Sessizlikte bir şey duydun: çok altta, çok yavaş, bir kalp. Dağınki.',
      ],
    ],
  );
  d(
    'nefirci',
    2,
    'magara',
    'İçinde ışık yanan bir boynuz',
    'Boynuzun içi',
    'Küçülmüşsün, kendi nefirinin içindesin. Duvarlar kıvrıla kıvrıla karanlığa iniyor. Üflediğin bütün sesler burada yaşıyormuş. Kapılarını açıp bakıyorlar.',
    [
      [
        'En eski sesi bul',
        ['cezbe', 8],
        { h: 3, n: 1 },
        'Kötü bir “tıss”tı, ilk gün. Sana sarıldı. “Büyümüşsün,” dedi.',
        { h: 1 },
        'Yolu sordun, her ses başka yönü gösterdi. Hepsi de bağırarak.',
      ],
      ['En ince uca yürü', { h: 2, s: -2 }, 'Orada küçücük bir delik vardı. Dünya oradan görünüyordu, bir ağız kadar.'],
      [
        'Hepsini dışarı çağır',
        { is: 1, k: 1, h: 2 },
        'Uyandığında köyün bütün köpekleri uluyordu. Bazıları makamında.',
      ],
    ],
  );
  d(
    'nefirci',
    3,
    'kasaba',
    'Uyuyan bir ordu',
    'Son boru',
    'İsrafil boynuzunu taşa dayamış, oturuyor. “Yoruldum,” diyor. “Hep ‘ha üfledim ha üfleyeceğim.’ Sen bir gece bak şuna.” Boynuz evler kadar.',
    [
      ['Al, ama üfleme', { h: 2, n: 2 }, 'Sabaha kadar elinde tuttun. Dünya bir gece daha sürdü, senin yüzünden.'],
      [
        'Çok yavaş, ninni gibi üfle',
        ['cezbe', 9],
        { h: 4 },
        'Ölüler uyanmadı, gülümsedi. Diriler ilk defa derin uyudu.',
        { h: 2, k: 1 },
        'Bir horoz sandı ki sabah oldu. Kıyamet bir horoz ötüşü sürdü, kimse yazmadı.',
      ],
      [
        '“Sen niye hiç sormadın, kim emretti?”',
        { g: 1, h: 1, o: 1 },
        'Uzun uzun boynuza baktı. Sonra içine çiçek koydu.',
      ],
    ],
  );
  d(
    'baci',
    1,
    'tekke',
    'Göğe asılı bir kazan',
    'Gökteki kazan',
    'Gökte bir kazan asılı, dibinden yıldızlar sızıyor. Etrafında bütün kadınların, ananın, onun anasının, elleri. Biri kepçeyi sana uzatıyor: “Sıra sende. Karıştır, yoksa sabah olmaz.”',
    [
      ['Karıştır', { h: 2, r: 2 }, 'Ağırdı. Gece dibine çökmüş, onu kaldırdın. Kenardan gün taştı.'],
      ['Kepçeyi yanındaki erkeğe ver', { o: 2, k: 1, h: 1 }, 'Şaşırdı, tuttu. Sabah biraz geç oldu, ama oldu.'],
      [
        'Tadına bak',
        ['cezbe', 8],
        { h: 4 },
        'Tuzu eksikti. Gözünden bir damla düştü. Tamam oldu.',
        { h: 1, k: 1 },
        'Dilin yandı. Bütün gün yıldız tadı aldın, biraz demir gibi.',
      ],
    ],
  );
  d(
    'baci',
    2,
    'koy',
    'Kapısı olmayan evler',
    'Kapısız köy',
    'Bu köyde kapı yok. Herkes herkesin evinden geçiyor, tencerelere bakıyor, çocukları seviyor. Bir evde sen varsın: başka bir hayat yaşamış, saçı uzun, eli hamurlu. Göz göze geliyorsunuz.',
    [
      ['“Mutlu musun?” diye sor', { h: 2, n: 1 }, '“Bazen,” dedi. “Sen?” Aynı kelimeyi söyledin.'],
      ['Hamuru beraber yoğurun', { h: 2, r: 1 }, 'Dört el, bir hamur. Hangisi senin elin, un örttü.'],
      [
        'Kepçeni onunkiyle değiş',
        ['cezbe', 8],
        { h: 3, y: 1 },
        'Uyandığında elinde tanımadığın bir kepçe vardı. Sapında bir çocuğun diş izi.',
        { h: 1, G: 1 },
        'Vermedi. “Benimki de bana lazım,” dedi. Haklıydı, sen de öyle derdin.',
      ],
    ],
  );
  d(
    'baci',
    3,
    'ziyaret',
    'Bir kadınlar kervanı',
    'Hatun Ana’nın odası',
    'Hatun Ana bir kilim dokuyor. Her ilmek bir kadın. Seninkini gösteriyor: kırmızı, biraz çarpık. “Söküp düzelteyim mi?” diyor.',
    [
      ['“Kalsın. Çarpık tutar”', { h: 3, y: 1 }, '“Ben de öyle demiştim,” dedi. Kendi ilmeği de çarpıktı.'],
      [
        'Yanına bir ilmek at',
        ['cesaret', 7],
        { o: 2, h: 2 },
        'Parmağına iğne battı. Kırmızı oradanmış.',
        { h: 2 },
        'İpin yetmedi. “Yarın,” dedi, “hep yarın dokuruz zaten.”',
      ],
      ['Kilimin arkasına bak', { h: 2, s: -1, n: 1 }, 'Arkada düğümler, kaçaklar, kesik ipler. Asıl resim oradaydı.'],
    ],
  );
  d(
    'ayici',
    1,
    'orman',
    'Ayakta yürüyen ayılar',
    'Ayıların pazarı',
    'Ayılar pazar kurmuş. Ortada bir insan, burnunda halka, dönüyor. Yavru ayılar gülüyor, fındık atıyor. İnsan sana bakıyor. Yüzü tanıdık.',
    [
      [
        'Halkayı çıkar',
        ['cesaret', 8],
        { h: 4 },
        'Ayılar kızmadı. En yaşlısı “biz de tam bunu konuşuyorduk,” dedi.',
        { h: 2, k: 1 },
        'Halka çıkmadı, sen takıldın. İki kişi döndünüz, daha çok fındık attılar.',
      ],
      ['Yavruların yanına otur', { h: 1, r: 2 }, 'Fındık ikram ettiler. Yedin. Boğazında kaldı, haklı olarak.'],
      ['Onunla beraber dön', { h: 3, k: 1 }, 'İkiniz dönünce kalabalık sustu. Dans artık gülünç değildi.'],
    ],
  );
  d(
    'ayici',
    2,
    'magara',
    'Sıcak bir karanlık',
    'Kürkün içi',
    'Karanlık, sıcak, nefes alan bir yer. Ayının içindesin. Onun gözünden bakıyorsun: karşıda küçük, tüysüz, titreyen bir şey. Elinde bir zincir. O sensin.',
    [
      ['Kendine yaklaş, kokla', { h: 3 }, 'Korku kokuyordu, biraz da soğan. Affettin, soğan için.'],
      [
        'Zinciri dişlerinle kır',
        ['cezbe', 8],
        { h: 3, D: 1 },
        'Dişinde demir tadıyla uyandın. Ayın ağzını siliyordu, mahcup.',
        { h: 1 },
        'Zincir kırılmadı ama elindeki el açıldı.',
      ],
      ['Uykuya devam et', { n: 2, h: 1 }, 'Bir kış geçti orada. Uyandığında bir gece geçmişti, ama dinlenmiştin.'],
    ],
  );
  d(
    'ayici',
    3,
    'kar',
    'Yedi yıldızlı bir gece',
    'Büyük Ayı',
    'Gökteki ayı iniyor. Yedi yıldızı tüylerinde. Ağır ağır oturuyor yanına, karı eritmeden. “Yukarıda da zincir var,” diyor. “Görünmüyor. Kutup yıldızına bağlıyım.”',
    [
      [
        '“Ben sana yolunu şaşırtırım”',
        ['dil', 8],
        { h: 3, k: 1 },
        'O gece gemiciler kayboldu, hepsi güzel yerlere vardı.',
        { h: 1, n: 1 },
        '“Şaşırınca çobanlar üşür,” dedi. Düşünceli bir ayıydı.',
      ],
      ['Sırtını kaşı', { h: 3 }, 'Homurdandı. Gök gürledi sandılar. Bir yıldızı düştü, sana bıraktı.'],
      [
        'Yanında dön, sabaha kadar',
        { h: 2, n: 1 },
        'Siz döndünüz, gök döndü. Zaten hep böyle dönermiş, kimin peşinden olduğunu ilk o gece gördün.',
      ],
    ],
  );
  // ÖNCEKİ DERVİŞİN İZİ: bir önceki oyunda kim yürüdüyse, nasıl bittiyse, yolda onun izine rastlarsın
  const o = (tip, b, x, c) =>
    KARTLAR.onceki.push({
      id: 'on_' + tip,
      b,
      x,
      c,
      n: 'Bu iz, senin bir önceki yolculuğundan kaldı. Kimle yürüdüysen, yol nasıl bittiyse burada o anlatılır.',
      kd: '-',
    });
  KARTLAR.onceki = [];
  o(
    'meczup',
    'Uluyan taş',
    'Yol kıyısında üst üste konmuş taşlar. En üstteki rüzgârda uluyor. Köylü “{ad} dizdi,” diyor, “bir meczuptu. {son}” Taşların dibinde kuru ot, bir de kuş tüyü.',
    [
      ['Bir taş da sen koy', { h: 2, G: 1 }, 'Uluma bir perde yükseldi. İki kişilik oldu.'],
      [
        'Rüzgârla konuş, ona selam yolla',
        ['cezbe', 7],
        { h: 2, n: 1 },
        'Cevap geldi, biraz geç, biraz gülerek.',
        { h: 1, k: 1 },
        'Köylü sana baktı: “Bir tane daha,” dedi, sevinçle.',
      ],
      ['Dibindeki taşı kaldır', { T: 1, A: 1 }, 'Altında bir adak ve bir not: “Açsan al, tokum.”'],
    ],
  );
  o(
    'gazi',
    'Çakılı kılıç',
    'Bir çeşme başında toprağa çakılı kırık bir kılıç. Üstüne çamaşır asmışlar. “{ad} çaktı onu,” diyor kadın, “bir gaziydi. {son} Biz de kullanıyoruz işte, ip geriyoruz.”',
    [
      [
        'İpi sağlamlaştır, bırak kalsın',
        { h: 2, G: 1 },
        'Çamaşırlar rüzgârda doldu. İlk defa bir ordu bu kadar temizdi.',
      ],
      [
        'Kılıcı çek',
        ['cesaret', 8],
        { D: 2, g: 1, h: 1 },
        'Toprak bir an tuttu, sonra bıraktı. Kabzasında elinin yeri hazırdı.',
        { h: 1, k: 1 },
        'Çıkmadı. Çamaşırlar üstüne düştü.',
      ],
      ['Onun hikâyesini anlattır', { y: 1, h: 1 }, 'Üç kadın üç ayrı hikâye anlattı. Üçünde de aynı yerde sustular.'],
    ],
  );
  o(
    'hurufi',
    'Kapıdaki harf',
    'Bir ahır kapısında kömürle yazılmış tek harf. Her sabah siliyorlarmış, her sabah oradaymış. “{ad} yazdı,” diyor çocuk, “hurufiydi. {son}”',
    [
      ['Yanına bir harf daha yaz', { h: 2, n: 1 }, 'İki harf bir hece etti. Çocuk okudu, kendi adının başıymış.'],
      [
        'Harfi oku',
        ['dil', 8],
        { h: 2, t: 1, s: -1 },
        '“Buradan geçtim, korkma” demekti. Tek harfte. İyi hurufiymiş.',
        { h: 1 },
        'Ters bakmışsın. Çocuk düzeltti.',
      ],
      ['Çocuğa kömürü ver', { G: 2, h: 1 }, 'Ertesi sabah kapıda kendi harfi vardı.'],
    ],
  );
  o(
    'sair',
    'Yarım deyiş',
    'Handa bir türkü söylüyorlar. Son dizesi yok, orada susup bir kaşık vuruyorlar. “{ad} öyle bıraktı,” diyor hancı. “Işık şairiydi. {son}”',
    [
      [
        'Son dizeyi söyle',
        ['dil', 8],
        { h: 2, o: 1, k: 1 },
        'Han sustu. Hancı kaşığı bıraktı. “Demek seni bekliyormuş,” dedi.',
        { h: 1, k: 1 },
        '“Yok,” dediler, “kaşık daha iyiydi.”',
      ],
      ['Sen de kaşık vur', { h: 2, y: 1 }, 'O sessizlikte onun sesini duydun, kısık, biraz çatlak.'],
      ['Türküyü öğren, yola götür', { G: 1, h: 1, n: 1 }, 'Üç köy sonra başka bir kaşıkla karşılaştın.'],
    ],
  );
  o(
    'nefirci',
    'Rüzgârın üflediği',
    'Bir ağaca asılmış eski bir nefir. Rüzgâr estikçe kendi kendine çalıyor. “{ad} bıraktı,” diyor çoban. “Nefirciydi. {son} O çalınca koyunlar duruyor, dinliyor.”',
    [
      [
        'Kendi nefirini uzat, ya da nefesini',
        { h: 2, is: 1 },
        'Rüzgâr bir an ikinizin arasında kaldı, hangisine gireceğini bilemedi.',
      ],
      [
        'Ağaçtan indir, üfle',
        ['cezbe', 7],
        { h: 2, n: 1 },
        'İçinde onun son nefesi duruyormuş. Dışarı çıktı, sana baktı, gitti.',
        { k: 1, h: 1 },
        'İçinden bir sincap çıktı, sana bağırdı.',
      ],
      ['İpini yenile', { G: 1, h: 1, s: -1 }, 'Çoban her gün bakacağına söz verdi. Koyunlar da.'],
    ],
  );
  o(
    'baci',
    'Sönmeyen ocak',
    'Yol üstünde bir ocak, yanında bir kepçe, bir tas. Kimse başında değil, ama ateş canlı. “{ad} yaktı,” diyor yaşlı biri. “Bir bacıydı. {son} O günden beri geçen bir odun atıyor.”',
    [
      ['Bir odun at, bir tas iç', { r: 2, h: 1 }, 'Çorbada herkesin eli vardı. En çok da onunki.'],
      ['Sabaha kadar başında kal', { h: 2, y: 1 }, 'Üç kişi geldi, ısındı, gitti. Üçü de seni o sandı. Düzeltmedin.'],
      [
        'Közünden bir parça al, taşı',
        ['cezbe', 7],
        { h: 2, o: 1, G: 1 },
        'Avucunda sönmedi. Üç durak ötede bir ocak daha yandı.',
        { h: 1, k: 1 },
        'Elin yandı. Yanan elinle ekmek böldün.',
      ],
    ],
  );
  o(
    'ayici',
    'Büyük ve küçük iz',
    'Kurumuş çamurda iki iz yan yana: bir ayı, bir insan. Köylü etrafına taş dizmiş, basılmasın diye. “{ad} ile ayısı,” diyor. “{son} Ayı hâlâ gelir, geceleri. Bir şey sorar gibi bakar.”',
    [
      ['Kendi ayağını izin yanına bas', { h: 2, k: 1 }, 'Üç iz oldu. Köylü taşları biraz genişletti.'],
      [
        'Geceyi orada geçir',
        ['cezbe', 8],
        { h: 3 },
        'Geldi. Kokladı. Sen değildin. Yine de yanına yattı.',
        { h: 1, r: -1 },
        'Gelmedi. Azığın gitmişti sabah. Demek ki gelmiş.',
      ],
      ['İzin içine bal bırak', { r: -1, h: 1, G: 2 }, 'Sabah çamur tertemizdi, bir de teşekkür gibi bir tüy.'],
    ],
  );
}
// Önceki yolculuk nasıl bitti: köylünün ağzından
const ONCEKI_SON = {
  aclik: 'Açlıktan gitti, şu ağacın dibinde. Kepeneğimizi örttük üstüne.',
  zindan: 'Kaleye götürdüler. Penceresinden bir ses gelirdi geceleri.',
  kilic: 'Dağa çıktı, borusu bir gece bütün ovayı uyandırdı.',
  huruc: 'Dağa çıktı, borusu bir gece bütün ovayı uyandırdı.',
  zaviye: 'Taşlığa bir zaviye açtı, kapısı hâlâ açık.',
  asitane: 'Koca dergâhta kaldı, eşiğinde ayakkabısı durur.',
  riza: 'Görünmeyen bir şehir kuracağım dedi, gitti. Giden dönmek istemiyor.',
  bizim: 'Bir düğünde halaya girdi, bir daha çıkmadı.',
  beka: 'Gitti gitti, sonra döndü. Komşumuz oldu, kimse söylemez.',
  fena: 'Bir sabah postu boştu, çerağı yanıyordu.',
  sir: 'Baltalı dervişin ocağına girdi. Sırrını soran çok, bilen susar.',
  bektasi: 'Bektaşi dergâhına sığındı. Bazı geceler avluda durur derler.',
  yedi: 'Yedi diyarın dumanını bir gecede birleştirdi, dumanla gitti.',
  terk: 'İstanbul’a yürüdü. Tahtı görmüş, dönmüş gelmiş derler.',
  taht: 'İstanbul’a yürüdü. Oradan haber gelmez, gelen haber de doğru değildir.',
  _: 'Yolu bitti, izi kaldı.',
};
