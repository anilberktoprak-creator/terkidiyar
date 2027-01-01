// MENAKIBNAME: yol bitince dervişin başından geçenler eski bir menkıbe kitabı gibi yazılır, kitap rafa kalkar.
// Oyun, hatırlanmaya değer seçimleri S.men listesine yazar (kart ve yaz). Cümleler burada, hepsi kurmacadır.
{
  const $ = i => document.getElementById(i),
    esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  // ——— CÜMLELER ——— 'kart:seçim'. Zarlı seçim yalnız tuttuysa yazılır, tutmadıysa sonu x olan satır varsa o
  const M = {
    // yolda, köyde, pazarda
    'yuf:0':
      'Bir bey alayı geçerken nefirini öyle bir öttürmüş ki beyin atı şaha kalkmış. Çarşıda önce bir çırak gülmüş, sonra kimin güldüğü sayılamamış.',
    'yuf:0x': 'Bir bey alayına nefir üflemek istemiş, borudan bir civciv sesi çıkmış. Civcivi de fermana yazmışlar.',
    'ayna:1': 'Koynundaki aynayı bir gün kendine çevirmiş. “Bu kim?” demiş. Cevap gelmeyince sevinmiş.',
    'sinif:0':
      'Müderris âlemi dört sınıfa ayırmış, derviş beşinciyi saymış: dördünün sırtına bineni. O akşam peşinden iki çırak yürümüş.',
    'tefeci:0': 'Bir köylünün borç senedini yemiş. Evet, yemiş. “Borç bende,” demiş, “gel, içimden al.”',
    'tefeci:1':
      'Pazarda bezirgânın terazisini kaldırmış, altından bir taş çıkmış. O gün bütün kadınlar borçlarını yeniden tarttırmış.',
    'tefeci:2': 'Bir gün keşkülünü bezirgâna uzatmış. Râvi bunu yazmak istememiş, derviş “yaz” demiş.',
    'tefeci:3': 'Bezirgâna iki dize söylemiş. Akşam çeşme başında üç dize, sabah köyde bir türkü olmuş.',
    'esir:0':
      'Esir pazarında zincire kendini de bağlamış, tellal sayıyı şaşırmış. O karışıklıkta bir çocuk kaybolmuş, çok şükür bulunamamış.',
    'esir:1': 'Bütün adağını bir çocuğun zincirine vermiş. Çocuk “kimin oldum?” diye sormuş. “Kimsenin,” demiş.',
    'ayi:0':
      'Zincirdeki bir ayının yerine kendi oynamış. Halk dervişe gülerken ayı çıkıp gitmiş, sonra dönüp dervişin arkasına takılmış.',
    'ayi:1':
      'Bir ayının zincirine bütün akçesini saymış, zinciri de ırmağa atmış. Balıklar hâlâ etrafından dolanırmış.',
    'ayi:2': 'Bir meydanda zincirli bir ayının yanından geçip gitmiş. Bunu râviye kendi anlatmış, iki kere.',
    'kesim:0':
      'Üç köy mezata çıkınca bir keşkül hava teklif etmiş. “Siz olmayanı satıyorsunuz, ben olmayanla alıyorum.” Mezat o gün kapanmış.',
    'kesim:2': 'Üç köyün satıldığı kürsüyü ateşe vermiş. O gece hem senetler yanmış hem köylüler ısınmış.',
    'tahrir:0': 'Vergi defterinin üstüne oturmuş, mürekkep kuruyana kadar kalkmamış. O gün o köyde kimse yazılamamış.',
    'tahrir:1':
      'Öküzü ölmüş bir kadının vergisini keşkülünden ödemiş. Kadın adını sormuş, söylememiş. Biz de kadından öğrendik.',
    'cuma:2':
      'Cuma çıkışı kırk çift pabucu tek tek çevirmiş. Kırk birinciyi ararken kendi ayağına bakmış, onu da çevirip geldiği yoldan geri gitmiş.',
    'kahin:1': 'Adı ermişe çıkınca dama çıkıp horoz gibi ötmüş. Kapıdaki kuyruk dağılmış, derviş rahat etmiş.',
    'hamam:1': 'Hamamda kadının kavuğunu tellağın başına koymuş. Tellak üç dava görmüş, üçü de adil bitmiş.',
    'cellat:0': 'Kimsenin yanına oturmadığı bir cellatla aynı tastan çorba içmiş.',
    'cellat:1':
      'Bir cellatın elini tutup “kimin eli bu?” diye sormuş. Ertesi hafta kasaba yeni bir cellat aramış, bulamamış.',
    'gecit:1': 'Postunu suya sermiş, ırmağı öyle geçmiş. İki kıyıdakiler farklı anlatır. Balıklar hiç anlatmaz.',
    'fena:0': 'Bir gece ırmağa girmiş, adını orada bırakmış. Kıyıya çıkanın kim olduğunu kendisi de sormuş.',
    'agabogul:2':
      'Boğulan bir ağayla ırmağın ortasında pazarlık etmiş: tarlalar gelsin, ip gitsin. Ağa ağzı su doluyken “peki” demiş.',
    'geyik:0':
      'Postunu yere serip beklemiş, bir geyik gelip koklamış. O günden sonra yan yana yürümüşler. Hangisi hangisini gezdirirmiş, bilinmez.',
    'geyik:2': 'Bir geyiği vurmuş, bölük doymuş. O gece kimse türkü söylememiş. Kitap da burada bir satır boş bırakır.',
    'yalniz:0': 'Bir kovukta kırk gün kalmış. Kaç gün olduğunu unuttuğu gün, kırkıncı günmüş.',
    'kartal:0': 'Bir uçuruma tırmanıp subaşının mührünü aşağı atmış. O dağdan bir daha ferman geçmemiş.',
    'coban2:0': 'İki koyunun davasını görmüş: otlak ortak, boynuz yasak. O dağda hâlâ bu kanun geçermiş.',
    'yanik:0': 'Yakılmış bir köyde ölüleri tek tek gömmüş. Adını bilmediklerine “can” demiş.',
    'yanik:1': 'Yakılmış bir köyden on bir kişi çıkarmış, bir de bakır kaşık. Kaşık sırayla herkesi doyurmuş.',
    'yanik:2': 'Yanan köyün külünü yüzüne sürüp çarşıya inmiş. O gün kimse “görmedim” diyememiş.',
    'ulak:0': 'Yolda yaralı bir ulak bulmuş, yarasını sarmış, mektubuna dokunmamış. Mektupta kendi adı varmış.',
    'ulak:1': 'Bir ulağın mührünü bozmuş, teftişin yolunu öğrenmiş, mührü geri yapıştırmış. Mum hâlâ sıcakmış.',
    'ulak:2': 'Yaralı bir ulağın atını almış. At iyi atmış. Derviş bunu çok tekrar edermiş.',
    'dogum:0':
      'Bir gece bir kapıdan içeri çekilmiş, sabah kucağında bir bebekle çıkmış. “Dünyayı terk ettim ama kapısında çalıştım,” dermiş.',
    'dogum:1':
      'Bir kadın doğururken dışarıda sabaha kadar dönmüş. Durduğu an çocuk ağlamış. İkisinin ilgisi yokmuş, köylü var dermiş.',
    'eskiya:0': 'Dirliksiz bir sipahinin terkisine binmiş, yolda ona şunu demiş: “Gelirim, ama kul olmaya değil.”',
    'eskiya:3': 'Dağınık bir çeteye nöbet ve pay öğretmiş. Akşam kimse aç yatmamış, sabah çete değil bölükmüş.',
    'kervan:0': 'Bir kervanı durdurup “hepsi değil, fazlası” demiş. Tüccar neyin fazla olduğunu akşama kadar düşünmüş.',
    'imece:0':
      'Yörük kazanının kanununu ezberlemiş: önce çocuk, sonra hasta, sonra çalışan, bey en son. Gittiği her yere bu kanunu götürmüş.',
    'imece:1': 'Tahsildar gelince bir sürüyü sisin içine saklamış. Tahsildar çan sesini vergiye yazmış.',
    'w_uyuyan:0':
      'Uyuyan bir kadı adayını dört vuruşta tıraş etmiş. Adam sabah suya bakıp “ben hâlâ uyuyorum” diye kendini aramaya çıkmış.',
    'surgun:0': 'Rumeli’ye sürülenlerle bir konak yürümüş. Kimin çocuğunu taşıdığını bilmeden taşımış.',
    'surgun:1': 'Sürgün kafilesinin önünde ölmüş, atlılar inip bakarken kafilenin yarısı dağa kaçmış. Sonra dirilmiş.',
    'surgun:2': 'Sürgüne gidenlerin hepsine köylerinden birer avuç toprak vermiş. Toprak yetmiş. Hep yetermiş.',
    'dilsiz:0': 'Hiç konuşmayan bir çocuk taşları dizip ortasını boş bırakmış. Derviş oraya oturmuş, dizi tamam olmuş.',
    'w_sahte:0': 'Kırk gündür oruçlu bir şeyhin yeninden börek çıkarmış. Börek hâlâ sıcakmış.',
    'w_sahte:1': 'Sahte bir şeyhin karşısında ondan da çok ah çekmiş. Halk hangisinin elini öpeceğini şaşırmış.',
    'muhtar:0':
      'Köyün üstündeki taşlıktan bir avuç toprak çıkarmış. Taşın altından toprak, toprağın altından yine taş.',
    'muhtar:1': 'Bir taşlığı köylüyle beraber açmış, “ekmeyen de yesin” demiş. Tarlanın sahibi hâlâ aranırmış.',
    // zindan
    'zn_cikis:0':
      'Kaleye düşmüş. Yüzünü hiç görmediği biriyle duvarın iki yanından aynı anda itmiş. Taş yerinden oynamış. Duvarın öbür yanındaki de aynı menkıbeyi kendi adıyla anlatırmış.',
    'zn_cikis:1':
      'Kaleye düşmüş. Dört gece parmaklık kesmiş, sesini nefesiyle örtmüş. Kestiği demirden sonra saban yapmışlar.',
    'zn_cikis:2': 'Kaleye düşmüş, bir gece nöbet değişirken yürüyüp çıkmış. Koşmamış. Kapıdaki selam vermiş.',
    'zn_cikis:2x':
      'Kaleye düşmüş, nöbet değişirken yürüyüp çıkmış, son kapıda ayağı takılmış. Heybesi hâlâ oradaymış, kapı da biraz eğriymiş.',
    'zn_cikis:3':
      'Kaleye düşmüş, tövbe kâğıdına parmak basıp çıkmış. Mürekkep üç gün çıkmamış. Bu satırı derviş yazdırmış.',
    'zn_cikis:4':
      'Kaleye düşmüş, bir yoldaşı onun yerine kalmış. Kitapta o yoldaşın adı yok. Derviş her akşam söylermiş, râvi yetişememiş.',
    // açlık, meydan, menkıbe, perde
    'ac': 'Bir gün yolda açlıktan yığılmış. Onu bulan ocak adını sormamış, “tuzu az mı?” diye sormuş.',
    'atis:1': 'Bir âşıkla üç tur atışmış, âşık kopuzunu yere koymuş. Koyarken çok yavaş koymuş, kopuz alınmasın diye.',
    'atis:2': 'Bir âşıkla üç tur atışmış, ikisi de susmuş. Hangisinin önce sustuğu hâlâ konuşulur.',
    'atis:0': 'Bir âşıkla atışıp yenilmiş. Doğru cevap üç gün sonra, dere kenarında aklına gelmiş. Dereye söylemiş.',
    'mnk:guvercin':
      'Düşünde güvercin olup kapalı yolun üstünden uçmuş, bir doğanı boğazından tutup bırakmış. Sabah minderinde tüy varmış, minder yünmüş.',
    'mnk:guvercinx':
      'Düşünde güvercin olmuş, menkıbeye uymamış, başka yere konmuş. Uyanınca bir süre başını yan tutup bakmış insanlara.',
    'mnk:duvar': 'Düşünde bir duvara “yürü” demiş, duvar yürümüş. Sonra yanında yer açıp aslandan ineni oturtmuş.',
    'mnk:duvarx': 'Düşünde yürüyen duvarla anlaşamamış. O günden sonra duvarlara yaslanmadan önce izin istermiş.',
    'mnk:ates':
      'Düşünde arkasında dağlar, bir de küçük bir çalı, ateşin içine dönerek girmiş. Ateş sönmüş, çalı büyümüş.',
    'mnk:atesx': 'Düşünde ateşin kenarında başka bir iş tutmuş. Sabah eteği tütüyormuş, kendi üşüyormuş.',
    'mnk:cinar':
      'Düşünde sırtında bir çınarla saraya girmiş, dikmiş, bir şehir vermişler, almamış. Uyanınca omzu ağrımış.',
    'mnk:cinarx': 'Düşünde bir sarayın avlusunda ağacıyla ayrı düşmüş. Uyandığında avucunda yaprak yokmuş, ama aramış.',
    'hayal:0':
      'Bir handa gölge oyunu seyretmiş, perdedeki dervişe mumu üfletmiş. Karanlıkta herkes eşitmiş, bir süre kimse mumu aramamış.',
    'hayal:1': 'Bir handa gölge oyunu seyretmiş. Perdedeki bey ışığa yaklaştıkça büyümüş, sonunda yalnız burnu kalmış.',
    'hayal:2':
      'Bir handa perdenin arkasına geçmiş. Kadı da, bey de, kendisi de aynı elin parmaklarındaymış. Öndekilere söylememiş, bize söyledi.',
    // geri dönenler
    'ht_kasik':
      'Yıllar sonra bir aşevinde o bakır kaşığı yine görmüş. Bir kızın boynundaymış, kızın önünde de koca bir sofra.',
    'ht_ulak':
      'Yolu kesenlerin başında, bir zamanlar yarasını sardığı ulak varmış. Yirmi atlıya dağı seyrettirmiş, derviş aradan geçmiş.',
    'ht_at': 'Aldığı atın sahibi bir gün yaya çıkagelmiş. Ne konuştuklarını at bilir.',
    'ht_bebek': 'Doğumunda bulunduğu çocuğa {ben} adını vermişler. Çocuk adaşını görünce avazı çıktığı kadar bağırmış.',
    'ht_cocuk':
      'Zincirden kurtardığı çocuğa bir handa rastlamış. “Kiminsin?” diyene “kimsenin!” diye bağırırmış, keyifle.',
    'ht_tohum': 'Borcundan kurtardığı köylü ilk hasattan bir çuval tohum ayırmış, faizi yokmuş.',
    'ht_irgat':
      'Keşkülüne konan buğdayın asıl sahibiyle aynı tarlada karşılaşmış. İkisi de aynı ekmeği yemiş, zor yutmuşlar.',
    'ht_bolukbasi':
      '“Kimseye kul olmam” diyen sipahi otuz atlıya bey olmuş, dönüp dervişe “ben ne yapacağım?” diye sormuş.',
    'ht_tuccar':
      'Fazlasını aldığı tüccar yıllar sonra küçük bir tezgâhın arkasındaymış. Önce sövmüş, sonra bir avuç tuz vermiş.',
    'ht_kazan': 'Taşıdığı kazan kanunu ondan önce varmış bir obaya. “Yüz yıllık,” demişler, “kaşsız bir ermişten.”',
    'ht_kavuk': 'Uykusunda tıraş ettiği kadı adayı hâlâ kendini ararmış. Kavuğuna kuşlar yuva yapmış.',
    'ht_yenikadi': 'Sakalına dokunmadığı yolcu kadı olmuş, onu görünce ayağa kalkmış: “Zaviyedeki temiz insan!”',
    'ht_ayi': 'Yanından geçip gittiği ayıya bir daha rastlamış. Ayı onu tanımış.',
    'ht_filiz': 'Rumeli’den bir filiz gelmiş, bir avuç toprağın içinde. “Kaşsız birine verin,” demişler.',
    'ht_ilksoz': 'Hiç konuşmayan çocuk yıllar sonra ağzını açmış, ilk sözü dervişe olmuş: “Geç kaldın.”',
    'ht_borek': 'Sahte şeyh hakiki börekçi olmuş. Cübbesini kısaltmış, önünde kuyruk varmış.',
    'ht_tarla': 'Açtığı tarlanın unundan ekmek yemiş, dişine kendi ayıklamadığı bir taş gelmiş.',
    'ht_bostan': 'Cellatlığı bırakan adamı bir bostanda bulmuş. Soğanların başını kaldırıyormuş, alışamamış.',
    ht_cit: 'Söktüğü çitin bekçisi yıllarca yerinde oturmuş. Çit yokmuş, maaş varmış.',
    ht_ambar: 'Mührünü kırdığı ambarda çocuklar harf öğrenirmiş. Tane koyacak yer kalmamış.',
    ht_pinar: 'Pınarın kilidini boynunda taşıyan bir adama rastlamış. Su kaçmış, kilit kalmış.',
    ht_golge: 'Gölge bekçiliğinden istifa eden adam bir fidan dikmiş. Gölgesi kaşık kadarmış, sandalyesi hazırmış.',
    ht_kira: 'Evinden çıkarılmayan ihtiyar kapısını söküp sofra yapmış. Tokmağını tuz istemeye çalarlarmış.',
    ht_kiraz: 'Bir kere başını eğip geçtiği ihtiyarı yolda bulmuş, sırtında kapısı varmış.',
    ht_yolekini: 'Döktüğü tohumdan yol boyunca ekin çıkmış. Tahsildar buraya ne yazacağını hâlâ düşünürmüş.',
    ht_senet: 'Senedi boş çıkan bekçi, köylüye rüya gördürür olmuş. Rüyada herkesin tarlası varmış.',
    ht_susan: 'Susmuş köyün çocuğu bir gün konuşmaya başlamış, bir daha durduran olmamış.',
    ht_elizi: 'Han duvarında elinin yanına el bastığı kadın onu bulmuş, elini eline ölçmüş.',
    ht_delik: 'Aynı kayadan sıkışıp çıktığı çocuk büyümüş, ona kardeşim dermiş. Büyüğünün kim olduğu davalıktır.',
    ht_malya: 'Malya’nın buğdayından ekmek pişmiş, ilk lokmayı ona vermişler. Kimse yemeden önce çok susmuşlar.',
    ht_kosk: 'Viran köşkün bekçisi fırıncı olmuş. Ekmeklerinin üstünde kurbağa çıkarmış.',
    ht_oglan: 'Askere yazılan oğlan yürüyerek dönmüş. Ayaklarını derviş yıkamış.',
    ht_bekci: 'Onu aramaya çıkan gece bekçisi ateşinin başında ısınmış, “bulamadım” diye yazmış.',
    ht_kurklu: 'Yolda kendi yüzüyle, kürk içinde bir adama rastlamış. İki kişi oturmuşlar, bir kişi kalkmış.',
    'ht_komsu':
      'Bir gece kapısı iki uzun, bir kısa çalınmış. Zindan komşusuyla ilk defa yüz yüze gelmişler, ikisi de öbürünü uzun boylu sanırmış.',
    // yoldaşlar
    'gel:durmus': 'Kınını yastık yapmış eski bir sipahi, Dirliksiz Durmuş, yoluna katılmış.',
    'gel:gulbahar': 'Köyü yanmış, kazanı yanmamış Gülbahar Bacı yoluna katılmış. O günden sonra bölüğün sofrası olmuş.',
    'gel:mirza': 'Duvarlara, taşlara, bir de uyuyan bir eşeğe harf yazan Mirza yoluna katılmış.',
    'gel:saban': 'Köse Şaban sofraya oturmuş, sofra kalkmış, Şaban kalkmamış. Böylece yoldaş olmuşlar.',
    'gel:ayici': '“Siz nereye?” diyen Ayıcı’ya “hiçbir yere” demiş. Ayıcı da orayı ararmış.',
    'git:durmus': 'Durmuş bir gece küsüp gitmiş. Ateşin başında kınının izi kalmış.',
    'git:gulbahar': 'Gülbahar kazanını sırtlayıp gitmiş. O akşamın çorbasını kimse anlatmaz.',
    'git:mirza': 'Mirza dervişin duvardaki yüzünü silip gitmiş.',
    'git:saban': 'Şaban azık torbasını alıp gitmiş. Azık da biraz bölüğünmüş.',
    'git:ayici': 'Ayıcı bir gece hiçbir şey demeden gitmiş. Sessizliği uzun süre yürümüş yanlarında.',
    'helal:': '{dost} ile helalleşmişler. Yol ikiye ayrılmış, ikisi de yolmuş.',
    'dilek_durmus':
      'Durmuş’la eski köyüne doğru uzun uzun bakmışlar. Sipahinin kırık kılıcı o günden sonra dervişte dururmuş.',
    'dilek_gulbahar': 'Gülbahar’ın anasından kalan maya onun yolunda yeniden kabarmış. Yanan köy böylece ekmek olmuş.',
    'dilek_mirza': 'Mirza’nın yarısı yanık yaprağını beraber okumuşlar. Yanık yer en güzel yeriymiş.',
    'dilek_saban': 'Şaban’a dervişi satması için bir kese vermişler. Kese sofraya gelmiş, Şaban da.',
    'dilek_ayici': 'Ayıcı’yla ormanın kıyısında bir gece, saldıkları ayıyı beklemişler.',
    'ct_durmus_gulbahar':
      'Durmuş ile Gülbahar bir demir parçasını çekiştirmiş: bıçak mı, kepçe mi? Demir dervişe bakmış.',
    'ct_durmus_mirza': 'Mirza nöbette yıldız okurken heybe gitmiş. Durmuş yıldızlardan şikâyetçi olmuş.',
    'ct_durmus_saban': 'Baskında ilk kaçan Şaban, son kaçan Durmuş’muş. Aralarına derviş oturmuş.',
    'ct_durmus_ayici': 'Durmuş atlıya tuzak kurmuş, Ayıcı tilkiyi çözmüş. Atlılar bu tartışmayı beklemeden geçmiş.',
    'ct_gulbahar_mirza': 'Mirza son una bir yüz çizmiş, Gülbahar elekle başında beklemiş.',
    'ct_gulbahar_saban': 'Kilerden bir teker peynir eksilmiş. Şaban tanık olmak istemiş, ağzı doluymuş.',
    'ct_gulbahar_ayici': 'Sofraya bir kurt yavrusu gelmiş. Gülbahar’ın eski bir hesabı varmış o soyla.',
    'ct_mirza_saban': 'Şaban, Mirza’nın yarım cümlelerini muska diye satmış. Üç hasta iyileşmiş.',
    'ct_mirza_ayici': 'Mirza üç gece yüksek sesle kitap yazmış, dördüncü gece Ayıcı elini ağzına kapatmış.',
    'ct_saban_ayici': 'Bir kovuk bal için Şaban ile Ayıcı davalık olmuş. Davacı ayı duruşmaya gece gelmiş.',
    // rütbeler
    esik_g1: 'Hanlarda bir hikâye dolaşmaya başlamış. Hikâyedeki dervişin masa devirdiği söylenirmiş. Kapıymış.',
    esik_g2: 'Üç dağdan üç duman yükselip onu sormuş. Dördüncü dumanı kendisi yakmış.',
    esik_g3: 'Çaldıran’dan kalma bir kılıcı eline vermişler. Ağırmış. Hafif olsa almazmış.',
    esik_g4: 'Kazova’ya bakan sırtta borusunu üflemiş. Ses kaleye, deftere, buraya kadar gelmiş.',
    esik_t1: 'Bir sabah ayakucunda bir adam bulmuş. Bir şey istemezmiş, yalnız beklermiş. Eşik böyle kurulmuş.',
    esik_t2: 'Ortaya bir ak post sermişler, herkes ona bakmış.',
    esik_t3: 'Vakıf kâtibi adının önüne “şeyh” yazıp getirmiş. Kâtibin eğildiğini ilk defa görmüşler.',
    esik_t4: 'Issız taşlıkta kırk kapılı bir dergâh yükselmiş. Kapıların çoğu kapanmazmış.',
    esik_o1: 'Bir çocuk ekmeğini bölmüş, kendine kalmamış, şaşırmamış. Derviş bölüşmenin kanununu ondan öğrenmiş.',
    esik_o2: 'Kocakarı kepçeyi ona vermiş. O bakışı kılıçtan ağır bulmuş.',
    esik_o3: 'Yedi köy bir çınarın altında söz vermiş, el ele koymuşlar, on beşinci el onunmuş.',
    esik_o4: 'Bir sabah kimse kimseye bir şey sormadan işine gitmiş. Tahsildar kime soracağını bilememiş.',
    ret: 'Önüne bir makam koymuşlar, nazikçe geri vermiş. Makam bir süre ayakta kalmış, oturacak yer aramış.',
    // yapılar, niyet, kendi hikâyesi, pirler
    'yp:asevi': '{yer} konağında bir aşevi kurmuş. Kazan ilk gece taşmış, kimse silmemiş.',
    'yp:cesme': '{yer} konağında bir çeşme yapmış, üstüne ad yazmamış. Su soranlara “kimseden” dermiş.',
    'yp:zaviye': '{yer} konağında bir zaviye açmış, kapısı dışarı açılırmış. Çıkana kolay olsun diye.',
    'yp:ocak': '{yer} konağında bir demirci ocağı yakmış. İlk dövülen saban demiriymiş, ikincisini söylemezler.',
    'yp:sakli': '{yer} konağında dışı ahır, içi sığınak bir ev kurmuş. Bu cümle silinecekmiş, unutulmuş.',
    'ny:dilen': 'Bir devir boyunca keşkülünü kimseye uzatmamış. Keşkül alınmış, sonra alışmış.',
    'ny:el': 'Bir devir kimseye el kaldırmayacağım demiş, tutmuş. Eli iki kere kalkmış, ikisinde de başını kaşımış.',
    'ny:bas': 'Bir devir kimseye baş eğmemiş. Alçak kapılardan da girmemiş, dışarıda yatmış.',
    'ny:halk': 'Üç kapıda halka karışmış, dördüncüde halk onu bulamamış, çünkü ayırt edilmezmiş.',
    'ny:sema': 'Bir devirde üç kere semah dönmüş. Durduğunda dünya biraz daha dönmüş, nezaketen.',
    'ny:geri': 'Bir devir hiç geri dönmemiş. Unuttuğu asası hâlâ orada beklermiş.',
    'ny:nefes': 'Bir devir nefesini saklamış, sonunda bir kere derin derin iç çekmiş.',
    'ny:sir': 'Bir devir adını duyurmamış. Bu yüzden o devirde ne yaptığını biz de bilmiyoruz.',
    'ny:cati': 'Giderken arkasında bir çatı bırakacağım demiş, bırakmış.',
    'ny:gonul': 'Bir devir hiçbir yoldaşını incitmemiş. Râvi bunu en zor menkıbe sayar.',
    'pir:': 'Bir gece ışık mavileşmiş, karşısında {pir} belirmiş. Ne konuştuklarını sormuşlar, “az,” demiş.',
    'oz:':
      'Bir de “{ad}” diye bilinen bir hikâyesi vardır ki bu diyarda bitmiş. Onu yalnız kendi anlatırmış, her seferinde başka türlü.',
  };
  const ONEM = k =>
    /^zn_/.test(k)
      ? 6
      : /^mnk|^hayal|^ac$/.test(k)
        ? 5
        : /^atis/.test(k)
          ? 4
          : /^ht_|^pir|^yk|^gl_|^ara|^iz/.test(k)
            ? 5
            : /^esik|^git|^oz|^sr_(mektup|defter)/.test(k)
              ? 4
              : /^gel|^dilek/.test(k)
                ? 3
                : /^ny|^ret|^yp/.test(k)
                  ? 1
                  : 2;
  const GIRIS = {
    tokat: 'Yolun başı Tokat’mış. Yeşilırmak’ın kıyısında, dik kalenin altında, kaşsız biri görülmüş.',
    sivas: 'Sivas’a kar üstünde varmış. Taş kapılar o kadar güzelmiş ki kimse içeride ne olduğunu sormazmış.',
    kirsehir: 'Kırşehir’de Hacı Bektaş’ın kapısına gelmiş. Kapı açıkmış, içerisi kalabalıkmış, kazan küçükmüş.',
    ankara: 'Ankara’da yüzlerce tezgâhın sesine uyanmış. Şehir sof dokur, kendi yamalı gezermiş.',
    seyitgazi:
      'Seyitgazi’ye güz vakti yalınayak binlerle girmiş. Işıkların toplandığı yermiş burası, devletin de baktığı yer.',
    dersim: 'Dersim’de yol bitmiş, dağ başlamış. Su köpürürmüş, taş yürürmüş, kimse şaşmazmış.',
    antakya:
      'Antakya’da ırmak ters akarmış, o da ters yürümüş. Kıyıda ak bir kubbenin çevresinde üç kere dönmüş, dördüncüsünü kimse saymamış.',
    konya:
      'Konya’da herkes bir kubbeye doğru yürürmüş, o sırtını dönüp yürümüş, yine kubbeye varmış. Düşeni de dönmüş saymışlar orada.',
    maras:
      'Maraş’ta iki obanın arasında yürümüş. Biri yayladan bakarmış, biri ovadan, ikisi de onu öbürünün akrabası sanmış.',
    elmali: 'Elmalı’ya Toros’un üstünden inmiş. Sedirlerin arkasında deniz varmış, ilk görüşte onu da ova sanmış.',
  };
  const BITIS = {
    fena: 'Bir gece adı kendinden önce gitmiş. Sabah gelenler boş bir post ile yanan bir çerağ bulmuş. Kimse üflememiş, hâlâ yanarmış.',
    kilic:
      'Sonunda dağa çıkmış. Yenilmiş, ama defterler de yanmış. O yıl Kazova’da kimin toprağı kimindir bilinememiş, herkes ekmiş.',
    zaviye:
      'Sonunda bir taşlık seçmiş, orayı açmış, orada kalmış. Otuz yıl gelene geçene çorba vermiş. Yolu bırakmamış, yol ona gelir olmuş.',
    sir: 'Sonunda kaşını uzatmış, adını değiştirmiş, sözünü ocak başına çekmiş. Onu arayanlar kapısında yemek yemiş, tanımamış.',
    bektasi:
      'Sonunda bir taç giymiş, bir oda almış, bir ada cevap vermiş. Bazı geceler başını açıp avluda dururmuş. Kimse sormazmış.',
    zindan:
      'Kale kapısı bu sefer açılmamış. Keşkülünü pencereden tek bir yıldıza uzatmış. Keşkül boş gelmemiş, derler.',
    molla:
      'Saraya girmiş, kavuk giymiş. Râvi buraya kadar anlatır, sonra susar. Bu menkıbenin gerisi yazılmamıştır, yeri boş bırakılmıştır.',
    aclik:
      'Bir ağacın dibine oturmuş, kalkmamış. Bir çoban üstüne kepeneğini örtmüş. Orası sonra ziyaret olmuş, adını yanlış koymuşlar. Doğrusu bu kitaptadır.',
    riza: 'Sonunda dağın görünmeyen yüzünde bir şehir kurmuşlar. Kapısı varmış, kilidi yokmuş. Yolunu soranlara “acıkınca bulursun” derlermiş.',
    beka: 'Sonunda ne kaçmış ne aramış. Su taşımış, ekmek pişirmiş. “Hak nerede?” diyene sıradaki işi gösterirmiş.',
    huruc:
      'Sonunda borular üç gün susmamış, kale içeriden açılmış. Yenildi diye yazmışlar. O güz doğan çocukların yarısının adı Kalender’miş.',
    asitane: 'Sonunda kırk kapılı dergâhı ayakta kalmış. Padişahlar değişmiş, süpürge değişmemiş.',
    bizim:
      'Sonunda bir sabah bakmışlar ki ağa yok. Kovulmamış, gerekmemiş. Derviş bunu düğünde, halay çekerken duymuş.',
    yedi: 'Yedi diyarda birer parça bırakmış, geriye taşıyacak bir şey kalmamış. O gece yedi ateş yanmış, dumanları bir yüz çizmiş. Yüz gülmüş.',
    terk: 'İstanbul’a varmış, tahtı görmüş, üstüne keşkülünü koyup çıkmış. Adını soranlara “bıraktım,” demiş, “bulan kullansın.”',
    taht: 'İstanbul’a varmış, tahta oturmuş. İyi padişahmış derler. Bir sabah kapıya kaşsız bir derviş gelmiş, padişah onu bir yerden hatırlar gibi olmuş.',
  };
  const KIM = {
    meczup: 'Meczup',
    gazi: 'Gazi',
    hurufi: 'Hurufi',
    sair: 'Işık şairi',
    nefirci: 'Nefirci',
    baci: 'Rum bacısı',
    ayici: 'Ayı oynatan',
  };
  const SIRA_ = [
      'Birinci',
      'İkinci',
      'Üçüncü',
      'Dördüncü',
      'Beşinci',
      'Altıncı',
      'Yedinci',
      'Sekizinci',
      'Dokuzuncu',
      'Onuncu',
    ],
    sira = i => SIRA_[i] || i + 1 + '.',
    AGIZ = ['', 'Râvi der ki: ', '', '', 'Rivayettir: ', '', 'Köylüler anlatır: ', ''];
  // ——— KAYIT ———
  const S = () => window.OYUN.durum();
  function yaz(k, ek) {
    const s = S(),
      [a, b] = k.split(':'),
      i = M[k] ? k : M[a + ':'] ? a + ':' : M[a] ? a : '';
    if (!i) return;
    const L = s.men || [];
    if (L.some(q => (q.k === k && !/^(ny|yp|ret)/.test(k)) || (q.k === k && q.b === s.bol && q.y === s.yil))) return;
    s.men = [...L, { k, b: s.bol, y: s.yil, ...(/^yp/.test(k) ? { n: s.kon } : {}), ...(ek ? { ek } : {}) }].slice(-90);
  }
  function kart(k, i, ok, e = {}) {
    if (k.c[i]?.ara) return yaz('ara');
    if (k.c[i]?.yara) return yaz('yk:' + k.id);
    if (k.esik) {
      if (e.rut) yaz(k.id);
      else if (e.ret) yaz('ret');
      return;
    }
    if (e.dost) {
      const [d, ne] = e.dost;
      if (ne === 'gel' || ne === 'git') yaz(ne + ':' + d);
      else if (ne === 'helal') yaz('helal:' + d);
      return;
    }
    if (k.pir) return yaz('pir:' + k.id, k.pir[0]);
    const q = /^hk_\D+\d3$/.test(k.id) && k.b;
    if (q) return yaz('oz:' + k.id, q);
    if (M[k.id]) return yaz(k.id);
    yaz(k.id + ':' + i + (ok === false ? 'x' : ''));
  }
  // ——— KİTAP ———
  const durak = (b, n) => (BOLGE[b]?.kareler?.[n]?.[0] || '').replace('- ', '');
  const cumle = (q, ad) => {
    const [a, b] = q.k.split(':'),
      t = M[q.k] || M[a + ':'] || M[a] || '';
    return t
      .replace('{ben}', ad)
      .replace('{yer}', durak(q.b, q.n))
      .replace('{dost}', DOST_[b]?.kisa || '')
      .replace('{pir}', q.ek || '')
      .replace('{ad}', q.ek || '');
  };
  // durumdan kitabın kendisi: rafta da bu saklanır
  function kur(s) {
    const ad = s.ad || 'Üryan',
      B = [];
    for (const q of s.men || []) {
      const t = cumle(q, ad);
      if (!t) continue;
      let b = B.at(-1);
      if (!b || b.b !== q.b || b.y !== q.y) B.push((b = { b: q.b, y: q.y, L: [] }));
      b.L.push([ONEM(q.k), t]);
    }
    const gor = {},
      bab = B.map(b => {
        let L = b.L.map((x, i) => [...x, i]);
        if (L.length > 7)
          L = L.sort((a, c) => c[0] - a[0] || a[2] - c[2])
            .slice(0, 7)
            .sort((a, c) => a[2] - c[2]);
        const ilk = !gor[b.b];
        gor[b.b] = 1;
        return {
          ad: BOLGE[b.b]?.ad || '',
          y: b.y,
          g: ilk ? GIRIS[b.b] || '' : 'Yol yine buraya düşmüş.',
          L: L.map(x => x[1]),
        };
      });
    const son = [BITIS[s.son] || ''],
      D = (s.dost || []).map(d => DOST_[d.id]?.kisa).filter(Boolean),
      yp = Object.keys(s.yapi || {}).length;
    // Saray mollasının kitabı yarım kalır: arkasına bir şey eklenmez
    const yarim = s.son === 'molla';
    if (D.length && !yarim)
      son.push(
        `Son güne kadar yanında ${D.length > 1 ? D.slice(0, -1).join(', ') + ' ile ' + D.at(-1) : D[0]} yürümüş.`,
      );
    if (s.p && !yarim) son.push(`Bir de ${s.p} varmış. Menkıbenin aslını o bilir, kimse sormamış.`);
    if (s.nyb > 1 && !yarim)
      son.push(`Yolda ${s.nyb} niyetini tutmuş. Bozduklarını kimseye söylememiş, bize söylemiş, biz de yazmadık.`);
    if (yp > 1 && !yarim) son.push(`Arkasında ${yp} çatı kalmış, hiçbirinde adı yazmazmış.`);
    return {
      ad,
      tip: s.tip,
      tk: s.tk || [],
      e: (s.e || []).filter(n => typeof ESYALAR !== 'undefined' && ESYALAR[n]?.[0]),
      yama: s.yama || {},
      cile: s.cile || [],
      dost: D,
      gez: (s.gez || [s.bol]).map(b => BOLGE[b]?.ad).filter(Boolean),
      yapiS: yp,
      adim: s.adim || 0,
      son: s.son,
      sonad: (typeof SONLAR !== 'undefined' && SONLAR[s.son]?.[0]) || '',
      don: s.don || 0,
      y0: B[0]?.y || 1519,
      y1: s.yil,
      bab,
      bitis: son,
      kadi: window.HESAPGUNU?.kadi(s) || [],
    };
  }
  // ——— RAF ———
  const RAF = 'terkidiyar_raf',
    yazi = a => Array.isArray(a) && a.every(t => typeof t === 'string'),
    duz = v =>
      Array.isArray(v)
        ? v.filter(k => k && yazi(k.bitis) && Array.isArray(k.bab) && k.bab.every(b => b && yazi(b.L)))
        : [],
    raf = () => {
      try {
        const v = JSON.parse(localStorage.getItem(RAF) || '[]');
        return duz(v);
      } catch {
        return [];
      }
    };
  function kaldir(s) {
    if (!s || s.f !== 'son' || window.OYUN.egit.var()) return;
    const no = [s.ad, s.tip, s.son, s.adim, s.yil, s.don || 0].join('|'),
      L = raf();
    if (L.some(k => k.no === no)) return;
    try {
      localStorage.setItem(RAF, JSON.stringify([{ no, t: Date.now(), ...kur(s) }, ...L].slice(0, 24)));
    } catch {}
  }
  // Kayıt dosyasından gelen kitaplar raftakilere eklenir
  function birles(v) {
    const L = raf(),
      y = duz(v).filter(k => !L.some(q => q.no === k.no));
    if (y.length)
      try {
        localStorage.setItem(RAF, JSON.stringify([...L, ...y].sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, 24)));
      } catch {}
  }
  // ——— SAYFA ———
  const kok = document.createElement('div');
  kok.id = 'menakib';
  kok.hidden = true;
  kok.setAttribute('role', 'dialog');
  kok.setAttribute('aria-modal', 'true');
  kok.setAttribute('aria-label', 'Menakıbname');
  document.body.append(kok);
  let acik = 0,
    donus = null,
    odak = null;
  const yuz = (k, c = '') =>
    `<svg class="mn-yuz ${c}" viewBox="40 -40 260 330" aria-hidden="true">${dervisSvg(KIM[k.tip] ? k.tip : 'meczup', { tk: k.tk || [] }).replace(/ id="kol"/, '')}</svg>`;
  const cileRozet = k =>
    Array.isArray(k.cile) && k.cile.length && !['zindan', 'aclik', 'molla'].includes(k.son)
      ? `<div class="mn-cile">${k.cile
          .map(id => {
            const q = window.MIRAS?.CILE_MAP?.[id];
            return q ? `<span>${esc(q.muhur)}</span>` : '';
          })
          .join('')}</div>`
      : '';
  const esyaMin = n => {
    const e = typeof ESYALAR !== 'undefined' && ESYALAR[n];
    return e?.[3] ? `<svg viewBox="0 0 48 48" aria-hidden="true">${e[3]}</svg>` : '';
  };
  const ciltCiz = k => {
    const es = (Array.isArray(k.tk) && k.tk.length ? k.tk : Array.isArray(k.e) ? k.e : []).slice(0, 6),
      gez = Array.isArray(k.gez) && k.gez.length ? k.gez : [...new Set((k.bab || []).map(b => b.ad).filter(Boolean))],
      dost = Array.isArray(k.dost) ? k.dost : [],
      sicil = yazi(k.kadi) && k.kadi[0] ? k.kadi[0] : '';
    if (!es.length && !gez.length && !dost.length && !sicil) return '';
    return `<div class="mn-cilt">${
      gez.length
        ? `<div class="mn-iz"><b>Yol izi</b><span>${gez.map(g => `<em>${esc(g)}</em>`).join('<i>→</i>')}</span></div>`
        : ''
    }${
      es.length
        ? `<div class="mn-esya"><b>Kuşandıkları</b><span>${es
            .map(n => {
              const ym = k.yama?.[n] && window.MIRAS?.YAMALAR?.[k.yama[n]];
              return `<u title="${esc(n)}${ym ? ' · ' + ym.ad : ''}">${esyaMin(n)}<b>${esc(n)}${ym ? ` <em>(${esc(ym.ad)})</em>` : ''}</b></u>`;
            })
            .join('')}</span></div>`
        : ''
    }${
      dost.length
        ? `<div class="mn-dost"><b>Yoldaşlar</b><span>${dost.map(d => `<em>${esc(d)}</em>`).join('')}</span></div>`
        : ''
    }${sicil ? `<blockquote class="mn-sicil">“${esc(sicil)}”</blockquote>` : ''}</div>`;
  };
  const kitapCiz =
    k => `<article class="mn-kitap"><div class="mn-bas">${yuz(k)}<div><small>Menâkıb-ı</small><h2>${esc(k.ad)}</h2><p>${esc(KIM[k.tip] || 'Derviş')}, ${k.y0 === k.y1 ? k.y0 : k.y0 + '–' + k.y1}${k.don ? `, ${k.don + 1}. donunda` : ''}. ${esc(k.sonad)}</p>${cileRozet(k)}</div></div>
${ciltCiz(k)}
<p class="mn-ilk">Bu kitap, ${esc(k.ad)} adıyla bilinen bir dervişin yolunu anlatır. Yazan orada değilmiş, orada olanlardan dinlemiş, onlar da yarısını unutmuş. Kalan yarısı aşağıdadır.</p>
${
  k.bab.length
    ? k.bab
        .map(
          (b, i) =>
            `<section><h3>${sira(i)} bâb<small>${esc(b.ad)}, ${b.y}</small></h3><p>${[b.g, ...b.L]
              .filter(Boolean)
              .map((t, j) => esc((j ? AGIZ[(i * 3 + j) % AGIZ.length] : '') + t))
              .join('</p><p>')}</p></section>`,
        )
        .join('')
    : '<section><p>Bu kitabın ilk yaprakları yolda ıslanmış. Râvi yalnız sonunu okuyabilmiş.</p></section>'
}
<section><h3>Son bâb<small>${esc(k.sonad)}</small></h3><p>${k.bitis.filter(Boolean).map(esc).join('</p><p>')}</p></section>
<p class="mn-hatime">Tamam oldu. Eksiği yazandan, fazlası yoldan.</p>${
      !['zindan', 'aclik', 'molla'].includes(k.son) &&
      ((Array.isArray(k.e) && k.e.length) || (Array.isArray(k.tk) && k.tk.length)) &&
      window.MIRAS
        ? `<div class="mn-emanet"><b>Tekke emaneti:</b> Bu dervişin taşıdığı tek bir eşyayı sonraki yolculuğuna emanet olarak ayırabilirsin.<br>${(k
            .e?.length
            ? k.e
            : k.tk
          )
            .map(
              n =>
                `<button data-mn="emanet" data-es="${esc(n)}" data-ad="${esc(k.ad)}" data-tp="${esc(k.tip)}" data-yl="${k.y1 || 1519}" data-sn="${esc(k.sonad || '')}" data-ym="${esc(k.yama?.[n] || '')}">${esc(n)}${k.yama?.[n] && MIRAS.YAMALAR[k.yama[n]] ? ` (${MIRAS.YAMALAR[k.yama[n]].ad})` : ''}</button>`,
            )
            .join('')}</div>`
        : ''
    }${
      yazi(k.kadi) && k.kadi.length
        ? `<div class="mn-kadi"><button class="mn-muhur" data-mn="kadi" aria-expanded="false"><i aria-hidden="true"></i><span>Kadı’nın defterine bak</span></button><div class="mn-defter" hidden><h3>Sicil kaydı<small>${esc(k.ad)} nam şahıs</small></h3>${k.kadi.map(t => `<p>${esc(t)}</p>`).join('')}<p class="mn-imza">Gereği düşünülmüş, düşünen bulunamamıştır.</p></div></div>`
        : ''
    }</article>`;
  const RENK = ['#8e1d16', '#16345e', '#1f5a52', '#7f3b73', '#8a4b1c', '#3d5a2a'];
  function rafCiz() {
    const L = raf();
    kok.innerHTML = `<div class="mn-ust"><h2>Menakıbname rafı</h2><button class="mn-kapat" data-mn="kapat">Kapat</button></div><div class="mn-ic"><div class="mn-raf">${L.length ? L.map((k, i) => `<button data-mn="${i}" style="--r:${RENK[(String(k.ad).length + i) % RENK.length]}">${yuz(k, 'kucuk')}<span><small>Menâkıb-ı</small><b>${esc(k.ad)}</b><i>${esc(KIM[k.tip] || '')}, ${k.y1}. ${esc(k.sonad)}${k.cile?.length && !['zindan', 'aclik', 'molla'].includes(k.son) ? ` · ${k.cile.length} mühür` : ''}</i></span></button>`).join('') : '<p class="mn-bos">Raf boş. Bir yolu sonuna kadar yürüdüğünde, o dervişin menkıbesi buraya kalkar.</p>'}</div></div>`;
  }
  function goster(k, geri) {
    kok.innerHTML = `<div class="mn-ust"><h2>Menakıbname</h2>${geri ? '<button data-mn="raf">Rafa dön</button>' : ''}<button class="mn-kapat" data-mn="kapat">Kapat</button></div><div class="mn-ic" tabindex="0">${kitapCiz(k)}</div>`;
  }
  function ac(f) {
    acik = 1;
    odak = document.activeElement;
    donus = f;
    kok.hidden = false;
    kok.querySelector('.mn-kapat').focus({ preventScroll: true });
    window.SES?.efekt('kart');
  }
  function kapat() {
    if (!acik) return;
    acik = 0;
    kok.hidden = true;
    kok.innerHTML = '';
    donus?.();
    if (odak?.isConnected) odak.focus({ preventScroll: true });
  }
  kok.addEventListener('click', ev => {
    const d = ev.target.closest('button')?.dataset.mn;
    if (!d) return;
    window.SES?.efekt('tik');
    if (d === 'kapat') kapat();
    else if (d === 'kadi') {
      const b = ev.target.closest('button'),
        q = b.nextElementSibling;
      q.hidden = !q.hidden;
      b.setAttribute('aria-expanded', !q.hidden);
      b.lastElementChild.textContent = q.hidden ? 'Kadı’nın defterine bak' : 'Defteri kapat';
      if (!q.hidden) {
        window.SES?.efekt('kart');
        window.GORUN?.(q, { block: 'nearest', smooth: 1 });
      }
    } else if (d === 'emanet') {
      const b = ev.target.closest('button'),
        kutu = b.closest('.mn-emanet');
      if (kutu?.dataset.secildi) return;
      if (
        window.MIRAS?.emanetBirak({
          esya: b.dataset.es,
          yama: b.dataset.ym,
          ad: b.dataset.ad,
          tip: b.dataset.tp,
          yil: +b.dataset.yl,
          sonad: b.dataset.sn,
        })
      ) {
        if (kutu) {
          kutu.dataset.secildi = '1';
          kutu.querySelectorAll('button').forEach(q => (q.disabled = true));
        }
        window.SES?.efekt('tuttu');
        b.textContent = b.dataset.es + ' · Emanete ayrıldı';
      }
    } else if (d === 'raf') {
      rafCiz();
      kok.querySelector('.mn-raf button,.mn-kapat').focus({ preventScroll: true });
    } else {
      const k = raf()[d];
      if (k) {
        goster(k, 1);
        kok.querySelector('.mn-ic').focus({ preventScroll: true });
      }
    }
  });
  addEventListener(
    'keydown',
    ev => {
      if (!acik) return;
      if (ev.key === 'Tab') {
        const L = [...kok.querySelectorAll('button,[tabindex]')],
          i = L.indexOf(document.activeElement);
        ev.preventDefault();
        L[(i + (ev.shiftKey ? -1 : 1) + L.length) % L.length].focus();
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        kapat();
      }
    },
    true,
  );
  window.MENAKIB = {
    kart,
    yaz,
    kur,
    raf,
    kaldir,
    birles,
    cumleler: M,
    cumle,
    acikMi: () => !!acik,
    oku() {
      const s = S();
      kaldir(s);
      goster(kur(s));
      ac();
    },
    rafAc(f) {
      rafCiz();
      ac(f);
    },
  };
}
