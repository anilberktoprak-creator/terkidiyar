// Etkiler: h Hâl, k Kınanma, s Şüphe, r Rızık, y Yoldaş, g Kılıç yolu, t Tekke yolu, e eşya, p hayvan
// Seçim: [yazı, etki, sonuç]  ya da  [yazı, [huy, hedef], iyiEtki, iyiSonuç, kötüEtki, kötüSonuç]
const KARTLAR = {
pazar:[
{id:'yuf',b:'Yuf borusu',x:'Çarşının ortasından bir bey alayı geçiyor. Esnaf iki büklüm. Nefirin omzunda, nefesin göğsünde.',n:'Âşık Çelebi, Seyyid Gazi abdallarının beylerin alayını görünce yuf borusu çaldığını yazar. Nefire bu yüzden “yuf borusu” da denmiştir.',c:[
['Alayın yüzüne nefiri üfle',['cesaret',8],{h:2,k:2,s:1,g:1},'Boru öyle bir öttü ki beyin atı şaha kalktı. Çarşı önce sustu, sonra bir çırak güldü. Bey, meczupla uğraşmayı kendine yediremedi.',{k:2,s:3},'Borudan cılız bir ses çıktı. Alayın çavuşu yüzünü iyice belledi.'],
['Kenara çekil, içinden yuf çek',{h:1,t:1},'Kimse duymadı. Nefsin “korktun” dedi, sen “gördüm” dedin.'],
['Alayın ardından dilen',{r:2,h:-1,s:-1},'Bey bir avuç akçe savurdu. Yerden toplarken başın onun üzengisi hizasındaydı.']]},
{id:'ayna',b:'Aynayı tutan',x:'Koynunda çelik aynan var. Zengin bir kumaşçı, dükkânının önünde sakalını sıvazlıyor.',n:'Şiirlerde kalender, önüne gelene ayna tutar. Ayna çehar darb için gereklidir; sürekli parlatılması gereken gönlün de simgesidir.',c:[
['Aynayı yüzüne tut ve sus',['dil',7],{r:2,h:1,k:1},'Kumaşçı uzun uzun baktı. “Yaşlanmışım,” dedi, keşkülüne ekmek ve peynir koydu.',{k:2},'“Uğursuz!” diye bağırdı, aynaya tükürdü. Silip koynuna koydun.'],
['Aynayı kendine çevir',{h:2,r:-1},'Kaşsız, sakalsız bir yüz. Bir an kime ait olduğunu çıkaramadın. İyiye işaret.']]},
{id:'sinif',b:'Âlemin fazlası',x:'Bir müderris seni parmağıyla gösteriyor: “Dünyada bey vardır, tüccar vardır, zanaatkâr vardır, çiftçi vardır. Sen hangisisin?”',n:'Hülagu, rastladığı kalenderileri sorunca Nasirüddin Tusi bu dört sınıfı sayıp onlara “âlemin fazlası” demiş; ardından idam emri gelmiştir. Ocak aktarır.',c:[
['“Dördünün de sırtına bineni sayarken unuttun”',['dil',9],{h:1,k:1,y:2,g:1},'Bir an sessizlik oldu. Sonra nalbant çekicini örse vurdu, bir daha vurdu. İki çırak o akşam peşine takıldı.',{k:2,s:2},'Söz ağzında dolandı. Müderris “işte cehalet” deyip kâtibine bir şey yazdırdı.'],
['“Fazlayım. Olmasam da pazar kurulur”',{h:2,k:1},'Müderris cevap bekliyordu, itiraz bekliyordu. Boşluğu beklemiyordu.'],
['“Çiftçiyim, elime çapa ver”',{r:2,t:1,k:-1},'Bir bostancı seni ciddiye aldı. Akşama kadar çapaladın, karnın doydu.']]},
{id:'keskul',b:'Selmana çıkmak',x:'Kuşluk vakti. Kalabalık sıkışık, keşkülün boş. Yoldaşların uzakta bekliyor.',n:'Dilenmeye “selmana çıkmak” denirdi. Amaç yalnız rızık değil, kibri kırmaktı. Ayna, meyve ya da gazel sunarak dilenirlerdi.',c:[
['Gazel okuyarak dilen',['dil',7],{r:3,k:1},'“Gel kalender olalım, terk-i diyar eyleyelim…” Sesin çatladı ama keşkül doldu.',{r:1,k:1},'Beyti yarıda unuttun. Bir çocuk elindeki simidi böldü, yarısını verdi.'],
['Sana en çok sövenin kapısını çal',{h:2,k:2,r:1},'Kapıyı yüzüne üç kere kapattı. Dördüncüde kuru bir ekmek fırlattı. Ekmeği öptün.']]},
{id:'mecmua',b:'Sahafın köşesi',x:'Bir sahaf yağmurdan kurtardığı bir şiir mecmuasını göstererek fısıldıyor: “İçinde Nesimî var. Bende durması tehlikeli.”',n:'Menavino, kalenderilerin derisi yüzülen Nesimî’nin sözlerini okuyarak dolaştığını anlatır. Hurufi etkisi XV. yüzyıldan sonra belirgindir.',c:[
['Mecmuayı al',{e:'Mecmua',s:1,h:1},'Kâğıt nemli, mürekkep yer yer akmış. Okunmayan yerleri sen tamamlayacaksın.'],
['Bir şiiri ezberle, kitabı bırak',['dil',8],{h:3},'Harfler yüzde, yüz harflerde. Kitap sahafta kaldı, şiir sende.',{h:1},'Aklında tek bir mısra kaldı. Bazen o da yeter.']]},
{id:'ayi',b:'Zincirdeki ayı',x:'Bir ayı oynatıcısı hayvanı kızgın sacla korkutup oynatıyor. Ayı seni görünce durdu.',n:'Hayvan postu giymek ve hayvanlarla dostluk, abdal menkıbelerinin ana motiflerindendir. Oyundaki bu sahne kurmacadır.',c:[
['Sen de ayı gibi oyna, kalabalığı kendine çek',['cezbe',8],{p:'ayı',k:2,h:1},'Homurdandın, ayağa kalktın, döndün. Herkes sana gülerken biri zinciri çözdü. Ayı arkandan geldi.',{k:2,r:-1},'Oynatıcı seni de sopaladı. Ayı başını çevirdi.'],
['Oynatıcıya bütün akçeni ver',{p:'ayı',r:-3,h:1},'Adam parayı saydı, zinciri eline tutuşturdu. Zinciri ırmağa attın.'],
['Geç git',{h:-1},'Ayının gözü sırtında kaldı.']]}],
kasaba:[
{id:'cuma',b:'Cuma vakti',x:'Ezan okundu. Cami avlusunda herkes sana bakıyor: girecek mi, girmeyecek mi?',n:'Belgelerde abdallar beş vakti kılmamakla suçlanır. Kaynaklarda aksi kayıtlar da var: Otman Baba’nın müritlerine namaz kıldırdığı anlatılır.',c:[
['“Bizim namazımız kılındı” de, eşikte otur',{h:1,k:2,s:2},'İmam sesini yükseltti. Sen eşiğin taşını okşadın. Taş soğuktu.'],
['En arka safa gir',{s:-2,k:-1,t:1},'Omzun bir hamalın omzuna değdi. Kimse bir şey diyemedi. Buna en çok kâtip bozuldu.'],
['Çıkanların pabuçlarını çevir',{h:2,k:1},'Kırk çift pabucu tek tek düzelttin. Bazısı para attı, bazısı pabucunu alırken yüzüne bakamadı.']]},
{id:'kahin',b:'Övgü tuzağı',x:'Hasta bir çocuk sen geçerken gözünü açmış. Artık evin önünde kuyruk var. “Ermiş geldi” diyorlar.',n:'Melamet, halkın övgüsünü en tehlikeli perde sayar. Şiirde şan ve şöhret “gizli şirk” diye anılır.',c:[
['Kuyruğu kabul et',{r:3,k:-3,h:-2},'Yumurta, peynir, bal. Gece uyuyamadın: içinden biri “hak ettin” diyordu.'],
['Kendini rezil et',['cezbe',7],{k:3,h:3},'Damdan horoz gibi öttün, herkesin önünde çamura yattın. Kuyruk homurdanarak dağıldı. Oh.',{k:1,h:-1},'Ne yaptıysan “hikmeti vardır” dediler. Kaçarak kurtuldun.'],
['Gece sessizce çek git',{h:1,r:-1},'Sabah kapıda kimseyi bulamayınca bir hafta daha konuştular.']]},
{id:'tahrir',b:'Vergi defteri',x:'Tahrir emini köylüleri dizmiş, hane hane yazıyor. İhtiyar bir kadın “öküzüm öldü” diyor, emin yazmaya devam ediyor.',n:'Celâlî ayaklanmaları dinî eğilimler kadar vergi yükü ve dirliğini yitirenlerin hoşnutsuzluğuyla da açıklanır.',c:[
['Defterin üstüne otur',['cesaret',9],{k:1,g:2,y:2,h:1},'Emin bağırdı, sen oturdun. Mürekkep kuruyana kadar kalkmadın. O gün kimse yazılamadı.',{s:3,g:1},'Seni kolundan tutup attılar. Kadın eline bir elma koydu.'],
['Kadının borcunu keşkülünden öde',{r:-3,h:2,y:1},'Keşkülün dibi göründü. Kadın adını sordu, söylemedin.'],
['Uzaktan bak',{h:-1,s:-1},'Öküzün adı neydi, onu bile sormadın.']]},
{id:'subasi',b:'Subaşının adamları',l:[2,3],x:'“Işık taifesinden misin?” Üç adam yolunu kesti. Belindeki cür’adana bakıyorlar.',n:'XVI. yüzyıl belgelerinde “ışık” sözü abdallar için, çoğu kez suçlayıcı bir tonda kullanılır.',c:[
['“Işığım. Söndürebilirsen söndür”',['cesaret',9],{h:2,k:1,g:1},'En gencinin eli kılıcından indi. “Benim dedem de öyle derdi,” dedi, yol verdiler.',{s:3,r:-1},'Keşkülünü döktüler, adını yazdılar.'],
['Deliye yat',['cezbe',7],{k:2,s:-1},'Kendi gölgene hesap sordun. Uğraşmadılar.',{s:2},'Fazla iyi oynadın. Güldüler, ama yazdılar.'],
['Bektaşi olduğunu söyle',{s:-2,h:-1},'Bektaşi adı bu yollarda daha az sorulur. Dilin söyledi, ağzın kurudu.']]},
{id:'caesar',b:'Kitabeli taş',x:'Yıkık bir duvarda okuyamadığın harflerle bir taş. Yaşlı bir Ermeni usta “Rum’dan da eski,” diyor. “Burada bir imparator geldi, gördü, yendi.”',n:'Sezar’ın “geldim, gördüm, yendim” sözü Zile’de kazanılan savaşa bağlanır (MÖ 47).',c:[
['“Biz geldik, gördük, yenildik” de',{h:2,k:1},'Usta güldü, sofrasına buyur etti. Yenilginin de bir sofrası varmış.'],
['Taşın dibinde gecele',['cezbe',8],{h:2,t:1},'Rüyanda bütün imparatorlar keşkülünde küçücüktü.',{r:-1},'Soğuk aldın. İmparatorlardan haber yok.']]}],
koy:[
{id:'sofra',b:'Bir köylü sofrası',x:'Kapıyı açan kadın kaşsız yüzünü görünce irkildi, sonra tarhana koydu. Çocuklar sana bakmaktan yemeğini yemiyor.',n:'Devletin baskısına rağmen halktan gördükleri ilgi kesilmemiştir; Şentürk bunun örneklerini verir.',c:[
['Çocuklara nefiri üflet',{r:2,h:1,y:1},'Evde kıyamet koptu. Kadın önce kızdı, sonra kendi de üfledi. Büyük oğlan seninle geldi.'],
['Borcunu odun yararak öde',{r:3,t:1},'Avluda bir araba odun yığıldı. Tarhana ikinci kez kaynadı.'],
['Kaşıkları ters çevir, sofrayı kınat',{k:2,h:1,r:1},'“Bu nasıl misafir?” dediler. Nasıl misafir olduğunu gece boyu düşündüler.']]},
{id:'kopek',b:'Köyün köpekleri',x:'Köpekler etrafını sardı. En irisi hırlıyor. Köylüler damdan seyrediyor, kimse çağırmıyor.',n:'Selçuklu dönemi kaynağı Fustatu’l-Adale, kalenderilerin yanında köpek gezdirdiğinden yakınır.',c:[
['Dört ayak üstüne çök, sen de hırla',['cezbe',8],{p:'köpek',k:2,h:1},'İri köpek kokladı, yanına uzandı. Damdakiler taş atmayı unuttu.',{r:-1,k:1},'Paçanı kaptırdın. Damdakiler çok eğlendi.'],
['Son lokmanı önlerine koy',{p:'köpek',r:-1,h:1},'Lokmayı bölüştüler. Biri bölüşmekle kalmadı, peşinden geldi.'],
['Asana dayan, bekle',['cesaret',7],{h:1},'Güneş battı, köpekler uyudu, sen de.',{r:-1,k:1},'Asa kırıldı.']]},
{id:'muhtar',b:'Boş tarla',x:'Köyün üstünde taşlık, sahipsiz bir yer var. Köylüler “açana helal” diyor, “ama taşı bitmez.”',n:'Barkan, dağ başında kendi emeğiyle toprak açıp gelene geçene hizmet eden dervişlerin kayıtlarını toplar ve onları dilenci dervişlerden ayırır.',c:[
['Taşı ayıkla, bir karık aç',{t:2,r:1,k:-1},'Elin kabardı. Akşam bir avuç toprağın rengi değişmişti.'],
['Köylüyle birlikte aç, kimsenin olmasın',['dil',8],{t:2,y:2,h:1},'“Kimin olacak?” dediler. “Ekenin,” dedin. “Ekmeyen?” “O da yesin.”',{t:1,k:1},'İlk gün on kişiydiniz, üçüncü gün yalnızdın.'],
['“Mülk bağdır” de, yürü',{h:1},'Taşlık arkanda kaldı. Güzel yerdi.']]},
{id:'siraz',b:'Sıraç ne demek?',x:'Ocak başında bir ihtiyar anlatıyor: “Kimi der ışık demek, kimi der sırrı saklayan. Sen ne dersin?”',n:'Selçuk’un görüştüğü Sıraçlar sözcüğü hem “ışık” hem “sırrı açmak ya da saklamak” diye açıklar; kökende uzlaşma yoktur. Kalenderilikle bağ, bu oyunun kurmaca yorumudur.',c:[
['“Işıktır. Saklasan da sızar”',{h:2,k:1,y:1},'İhtiyar ocağı eşeledi. Köz bir an hepinizin yüzünü aydınlattı.'],
['“Sırdır. Yezit’e söylenmez”',{h:1,s:-2},'Kapıdaki sürgü çekildi. O gece konuşulanları burada yazmayacağız.'],
['“Sen bana de”',{h:1,t:1,r:1},'Sabaha kadar anlattı. Hiçbirini doğrulamadı.']]},
{id:'dugun',b:'Düğün ve nefir',x:'Düğün alayının davulcusu hastalanmış. Gelin evi telaşta. Gözler nefirine ilişti.',n:'Abdal bölükleri kudüm, def ve boynuz borularla gezerdi. Vâhidî onları naralar ve çomak sesleriyle gelen bir kalabalık olarak çizer.',c:[
['Çal, oyna, gecenin sahibi ol',['cezbe',7],{r:3,y:1,k:1},'Damadın dedesi bile halaya kalktı. Sabah heybende üç günlük ekmek vardı.',{r:1,k:2},'Gelin alayına yuf borusu çaldığını sandılar. Haksız da sayılmazlar.'],
['Ateş kenarında semah dön',{h:2,k:1,r:1},'Kadınlar sustu, sonra biri seninle dönmeye başladı.']]}],
yol:[
{id:'kervan',b:'Kervan',x:'Yüklü bir kervan. Başındaki tüccar, bölüğünü görünce adamlarına işaret etti.',n:'Menavino, torlakların ıssız yerde rastladıkları varlıklı yolcuyu soyduğunu yazar. Seyyahların anlatılarını ihtiyatla okumak gerekir.',c:[
['Yolu kes: “Hepsi değil, fazlası”',['cesaret',9],{r:4,g:2,s:2},'Tüccar neyin fazla olduğunu uzun uzun düşündü. Sen yardımcı oldun.',{s:3,y:-2},'Kervanın okçuları varmış. İki yoldaşın dağıldı.'],
['Geçide kadar kılavuzluk et',{r:2,s:-1,t:1},'Yolu bilene yol kesilmez. Tuz ve kuru üzüm verdiler.'],
['Asalarla ritim tut, ilahiyle geç',{h:1,k:1},'Develer bile adımını uydurdu.']]},
{id:'catal',b:'Çatalda bir bölük',x:'Çomakları, sancakları ve kandilleriyle başka bir abdal bölüğü. Şeyhlerinin bıyığı var, kulağında demir halka.',n:'Haydarîler bıyıklarını bırakır, Kalenderîler dört yeri de kazıtırdı. Zamanla bu ayrımlar silikleşti.',c:[
['Bıyığını sor',['dil',7],{y:2,h:1},'“Sen dördünü kestin, ben birini unuttum,” dedi. İki bölük bir ateş yaktı.',{k:1,y:-1},'Konu bıyıktan çıktı. Bir yoldaşın onlarla gitti.'],
['Çerağları birleştir',{y:1,h:1,e:'Çerağ'},'İki alev bir oldu, sonra yine iki oldu. Biri sende kaldı.'],
['Çomakları tokuştur',['cesaret',8],{g:1,y:2},'Öyle bir tokuşma ki sonunda herkes birbirine sarıldı.',{r:-1,y:-1},'Omzun çıktı. Sarılan olmadı.']]},
{id:'ulak',b:'Yaralı ulak',l:[2,3],x:'Çalının dibinde yaralı bir ulak. Çantası mühürlü: “Tokat civarındaki ışık taifesine dair.”',n:'1519’da Bozoklu Celâl’in mehdilik iddiasıyla Tokat civarında başlattığı isyan sert biçimde bastırıldı. Mektup kurmacadır.',c:[
['Yarasını sar, mektuba dokunma',{h:2,t:1,s:-1},'Ayılınca çantasına baktı, sana baktı. “Görmedim seni,” dedi.'],
['Mührü boz',['dil',8],{s:-2,g:1},'Teftişin hangi köyden başlayacağını öğrendin. Mührü balmumuyla kapattın.',{s:3},'Balmumu eridi, mühür dağıldı. Artık bu mektup senin suçun.'],
['Atını al',{r:3,g:1,s:1},'At iyi attı. Bunu kendine sık sık söyledin.']]},
{id:'gazi',b:'Eski gazi',x:'Kolu eksik bir ihtiyar yol kenarında. “Dedem kostantiniye surunda sizinkilerle yan yanaydı,” diyor. Yanında eski bir teber.',n:'Oruç Bey ve Neşrî, 1453 kuşatmasına kalenderilerin de katıldığını yazar. Fatih onlara bugünkü Kalenderhane’yi tekke olarak verdi.',c:[
['Teberi al',{e:'Teber',g:1},'“Benim kesecek bir şeyim kalmadı,” dedi. “Senin?”'],
['Hikâyesini dinle',{h:1,y:1,t:1},'Surdan çok, surun dibinde pişen çorbayı anlattı.'],
['“Kimin için dövüştünüz?” diye sor',['dil',8],{h:2,g:1,k:1},'Uzun sustu. “Onu bize de sormadılar,” dedi.',{k:2},'Tek koluyla iyi asa sallıyormuş.']]},
{id:'eskiya',b:'Dirliği alınmış sipahi',l:[1,2],x:'Atı var, tımarı yok. “Bozok’ta biri var,” diyor, “Celâl. Dağa çıkanı doyuruyormuş. Gelir misin?”',n:'Dirliklerini yitiren sipahiler, Türkmenler ve ağır vergi altındaki köylüler bu isyanların önemli bir tabanıydı.',c:[
['“Gelirim. Ama kimseye kul olmaya değil”',{g:3,s:1,y:1},'Atın terkisine bindin, bir konak yer birlikte gittiniz.'],
['“Mehdi gelecekse yürüyerek de gelir”',{h:1,t:1},'Güldü. “Yürümeye vaktimiz yok,” dedi.'],
['Ekmeğini böl, soru sorma',{r:-1,h:1,y:1},'Ekmeği bölerken elinin titrediğini gördün.']]}],
dag:[
{id:'geyik',b:'Geyik',x:'Sis açıldı. Bir geyik, on adım ötende. Kaçmıyor.',n:'Neşrî’ye göre Geyikli Baba dağda geyiklerle yürürdü. Orhan Gazi’nin verdiği malı geri çevirmiş, dervişlere yalnız bir tepecik istemişti.',c:[
['Postunu çıkar, yere koy, bekle',['cezbe',8],{p:'geyik',h:2},'Geyik postu kokladı. Tanıdığı biri miydi? Sonra yanında yürüdü.',{h:1},'Bir dal kırıldı, geyik gitti. Yerinde sıcaklığı kaldı.'],
['Ardından git',{h:1,r:-1,t:1},'Seni bir pınara çıkardı ve kayboldu.'],
['Avla',{r:4,h:-4},'Bölük doydu. O gece kimse türkü söylemedi.']]},
{id:'tavk',b:'Demir halka',x:'Dağ başında bir demirci. Haydarî bir pir için tavk dövüyor: boyuna, bileğe, bir de adı alçak sesle söylenen yere. “Sana da döveyim mi?”',n:'Tavk, Hakk’a kulluğun simgesidir. Menavino ve Nicolay, şehvete set çekmek için cinsel uzva da halka takıldığını yazar ve resmeder.',c:[
['Boynuna tavk iste',{h:1,k:2,t:1},'Demir soğudu, boynun ısıttı. Artık kim olduğunu uzaktan bilecekler.'],
['“Halka içimde” de',['dil',8],{h:2},'Demirci çekici bıraktı. “O zaman onu paslandırma,” dedi.',{k:1},'“Herkes öyle der,” dedi, işine döndü.'],
['Körüğü çek, ustaya yardım et',{r:2,e:'Teber'},'Akşam eline küçük bir balta verdi. “Bu da kendi halkan.”']]},
{id:'elif',b:'Elif',x:'Yoldaşların göğüslerindeki eski yara izlerini gösteriyor. Âşıklığın nişanı sayıyorlar. Gözler sana döndü.',n:'Elif çekmek ve dağ yakmak o devirde sadakat nişanı sayılırdı. Kalenderi çevresinden Hayretî ise asıl tıraşın dışta değil, gönüldeki boş sözde olduğunu söyler.',c:[
['“Benimki gönülde” de',['dil',7],{h:3,t:1},'Hayretî’nin beytini okudun. En yaşlısı başını salladı: “Zoru o.”',{k:1,h:1},'“Kolayını seçti,” dediler. Belki de zorunu seçtin.'],
['Yaraların hikâyesini sor',{y:2,h:1},'Her izin altından bir ölüm, bir ayrılık, bir yol çıktı. Sabaha kadar dinledin.'],
['Halkadan kalk',{k:1,y:-1},'Kimse tutmadı. Biri de senin ardından kalktı.']]},
{id:'yalniz',b:'Kırk gün',x:'Bir kovuk, bir pınar, bir avuç kuru dut. Burada kalınabilir.',n:'Çile, dervişin dünyayı kapıda bıraktığı kırk günlük halvettir. Bu yüzden çileye girmeye “soyunmak” denirdi.',c:[
['Çileye gir',['cezbe',9],{h:4,r:-2,t:2,s:-2},'Kaçıncı gün olduğunu unuttuğun gün, kırkıncı gündü.',{h:1,r:-2,t:1},'Yirminci günde çorba kokusu aldın. Köy çok uzaktaydı ama sen indin.'],
['Bir gece kal',{h:1,s:-1},'Yıldızlar öyle yakındı ki keşkülünü uzattın.']]},
{id:'dis',b:'Diş kolyesi',x:'Kovukta tek başına bir abdal. Boynunda kendi dişlerinden bir kolye. “Dünyayı ısırmayı bıraktım,” diyor.',n:'Diş kolyesi oyuna yapımcısının isteğiyle girdi; okunan makalelerde doğrulanmadı. Bir abdal anlatısı olarak okuyun.',c:[
['Sofranı paylaş, lokmayı ona yumuşat',{r:-1,h:2},'Ekmeği suya bandın. İkiniz de ağır ağır yediniz.'],
['Ne ısırdığını sor',['dil',8],{h:2,k:1,y:1},'“Bir köyün hakkını,” dedi. Eski bir ağaymış. Kolyeyi eline verdi, sonra geri aldı.',{h:1},'Güldü. Gülüşü bomboştu ve çok güzeldi.']]}],
su:[
{id:'gecit',b:'Geçit',x:'Irmak kabarmış. Kayıkçı akçe istiyor. Sende akçe yok.',n:'Sıraç menkıbesinde Hubyar kayıkçıya “akçe yok, dua var” der, postunu suya atıp karşıya geçer.',c:[
['“Akçe yok, dua var”',['dil',8],{h:1,y:1},'Kayıkçı durdu. “Bunu bana dedem anlatırdı,” dedi, küreği uzattı.',{r:-1},'“Dua da ıslanmış,” dedi. Heybeni rehin aldı.'],
['Postunu suya ser',['cezbe',10],{h:4,k:1},'Ne olduğunu iki kıyıdakiler farklı anlatır. Sen karşıdasın.',{r:-2,k:2,h:1},'Post da battı, sen de. Kıyıdakiler aylarca güldü. Kurtulduğuna sen de güldün.'],
['Yukarıdan dolaş',{r:-1,t:1},'Yarım gün yürüdün. Bir değirmenci un verdi, eşit sayılır.']]},
{id:'yikan',b:'Suda yüzün',x:'Durgun bir göze. Tıraşın uzamış; kaşının yerinde bir gölge belirmiş.',n:'Bir yoruma göre yüz, tecellinin aynasıdır ve kıllar bu aynayı örter. Şâhidî her darba ayrı bir anlam verir: dünya sevgisi, benlik, kibir, perde.',c:[
['Çehar darbı yenile',{h:2,k:1},'Saç, sakal, bıyık, kaş. Suda yüzün yeniden kimsesiz.'],
['Bırak uzasın, bir süre görünmez ol',{s:-3,h:-1,k:-1},'Üç gün sonra seni bir yolcu sandılar. Üç gün boyunca öyleydin.']]},
{id:'degirmen',b:'Değirmen',x:'Değirmenci ırmağa karşı tek başına. Çark kırık, köyün unu bitmek üzere.',n:'Barkan’ın kayıtlarındaki dervişler değirmen kurar, ark açar, bahçe yetiştirir ve gelirini yolculara harcardı.',c:[
['Çarkı onar',{t:2,r:3},'İki gün suyun içinde. Çark dönünce değirmenci ağladı, sen unu kokladın.'],
['Köyü çağır, nöbetleşe çevirsinler',['dil',8],{y:2,r:2,g:1},'El çarkını imeceyle çevirdiler. Ağa da geldi, sıraya girdi. Girmek zorunda kaldı.',{r:1},'Herkes “yarın” dedi.']]}],
ziyaret:[
{id:'niksari',b:'Niksarlı Ebubekir',x:'Türbedar soruyor: “Niksar’dan bir şeyh çıkmış, Konya’ya gitmiş. Kaşı bile yokmuş. Sizden mi?”',n:'Ebu Bekr-i Niksârî, Mevlânâ ile çağdaş bir Cavlakî şeyhiydi; Konya’da zaviyesi vardı ve Mevlevîlerden saygı görürdü.',c:[
['“Bizden. Biz de sizdeniz”',{h:2,y:1},'Türbedar kandili sana yaktırdı.'],
['Onun gibi büyük şehre gitmeyi düşün',{r:1,h:-1,s:-1},'Bir an Konya’yı düşündün: taş zaviye, sıcak çorba, itibar. Sonuncusu seni ayılttı.'],
['Türbenin eşiğinde semah dön',['cezbe',8],{h:3,k:1},'Döndün, duvar döndü, isim döndü. Durunca hepsi yerini bulmuştu.',{k:2},'Türbedar süpürgeyle kovaladı.']]},
{id:'danisment',b:'Gazinin sandukası',x:'Bir gazi türbesi. Duvarda tahta bir kılıç asılı. Çocuklar “dokunma, ağırdır” diyor.',n:'Geyikli Baba ve Abdal Murad gibi dervişler menkıbelerde tahta kılıçla savaşır.',c:[
['Tahta kılıcı indir',['cesaret',8],{g:2,h:1},'Tüy gibi hafifti. Çocukların ağzı açık kaldı.',{h:1},'Gerçekten ağırmış.'],
['“Tahta kesmez, utandırır” de',{h:1,t:1,k:1},'Çocuklar bütün gün birbirini utandırarak oynadı.']]}],
};
// Karelere özel kartlar
const OZEL = {
hubyar:{id:'hubyar',b:'Baltalı derviş',x:'Gürgenlerin arasında bir balta sesi. Kırk beş yaşlarında bir adam yer açıyor. “Hubyar derler,” diyor, “gelen geçen burada dinlensin istiyorum.”',n:'Kayıtlarda Hubyar’ın adı 1520’de Değeryer’de geçer; 1554 tahriri baltasıyla yer açıp zaviye kurduğunu yazar. Bu karşılaşma kurmacadır.',c:[
['Baltanın öbür ucundan tut',{t:3,h:1,r:1},'Akşama kadar üç ağaç, bir pınar, az söz. Giderken arkandan “yolun açık” demedi; yolu gösterdi.'],
['Çıranı onun ateşinden yak',{e:'Çerağ',h:2},'Çıra eline değer değmez parladı. Kuruydu elbet. Yine de ikiniz de bir an sustunuz.'],
['“Celâl’e katılmaz mısın?” diye sor',['dil',9],{g:1,y:2,h:1},'“Onlar aç gelirse burada doyar,” dedi. Bu da bir cevaptı, belki en büyüğü.',{h:1},'Baltasını biledi. Sesinden başka cevap vermedi.']]},
magara:{id:'magara',b:'Celâl’in mağarası',x:'Turhal yakınında bir mağara. Önünde yüzlerce insan: topraksızlar, Türkmenler, dirliği alınmış sipahiler. İçeride Celâl. “Beklenen geldi,” diyorlar.',n:'1519 isyanının önderi Bozoklu Şeyh Celâl’dir. Sonraki isyanlara da onun adıyla “Celâlî” denmiştir.',c:[
['Kalabalığa katıl, nefiri onlar için üfle',{g:3,y:2,s:2,k:1},'Mağara boruyu büyüttü, kalabalık sesi büyüttü.'],
['İçeri gir, Celâl’in yüzüne bak',['cezbe',9],{h:3,g:1},'Yorgun bir adam gördün. “Mehdi misin?” dedin. “Onlara lazım olan neyse,” dedi.',{s:1,k:1},'Kapıdakiler bırakmadı. “Yüzü nur, bakılmaz,” dediler. Tam da bundan kuşkulandın.'],
['Ekmek taşı, kılıç taşıma',{r:-2,h:2,t:1,y:1},'Üç gün ekmek dağıttın. Kimin için olduğunu soran çocuğa “aç olan için” dedin.']]},
magara3:{id:'magara3',b:'Boş mağara',x:'Mağara artık boş. Ateş yerinde kül, taşta is. Celâl öldürülmüş, dağılanlar aranıyor. Dipte bir çocuk saklanıyor.',n:'İsyan aynı yıl şiddetle bastırıldı.',c:[
['Çocuğu bölüğe al, başını kazı, gizle',{y:1,h:3,s:2},'Usturayı tutarken elin titremedi. “Artık kimin oğlu olduğunu soramazlar,” dedin.'],
['Külden bir avuç al',{h:2,g:1},'Avucunda ağırlığı yoktu. Yine de ağırdı.']]},
tekeli:{id:'tekeli',b:'Ucu yanık çam',x:'Tekeli Dağı’nın eteğinde ucu yanık koca bir çam. Çoban diyor ki: “Horasan’dan atılan bir köseği buraya düşmüş, yeşermiş.”',n:'Hubyar menkıbesinde pir, ocaktaki çam köseğisini göğe fırlatır; düştüğü yer yurt olur ve köseği ağaca döner.',c:[
['Ağaca niyaz et',{h:2,t:1},'Kabuğu sıcaktı. Güneş çoktan batmıştı.'],
['Ağacın altında nefir üfle',['cezbe',8],{h:3,y:1},'Sesin dağın öbür yüzünden cevap geldi. Gelen, bir çoban ve kavalıydı.',{h:1,k:1},'Sürüyü ürküttün. Çoban sövdü, sonra ayran verdi.'],
['Çobanın azığını paylaş',{r:2},'Çökelek, soğan, dağ. Eksik bir şey yoktu.']]},
kadi:{id:'kadi',b:'Kadının huzuru',x:'“Namaz kılmazmışsın, kaşını kazırmışsın, beylere yuf çekermişsin. Ne dersin?” Kâtip kalemini hokkaya batırdı.',n:'Belgelerde “ehl-i sünnet mezhebi üzre olmamak” ve “râfızîlik” suçlamaları sıkça geçer; uslanmayı kabul edenler bırakılır, etmeyenler sürülür ya da hapsedilirdi.',c:[
['“Doğrudur. Bir de yazmadıkların var”',['dil',9],{h:3,k:2,s:-2,y:1},'Saydın. Rüşveti, tartısı bozuk tüccarı, kadının kendi bağını. Kadı davayı aceleyle kapattı.',{s:4,h:1},'Kâtip hepsini yazdı. Eksiksiz.'],
['“Tövbe ettim”',{s:-3,h:-2,k:-1},'Bıraktılar. Kapıdan çıkarken gölgen biraz geride kaldı.'],
['Köpek gibi havla',['cezbe',8],{k:3,s:-2,h:1},'Kadı “mecnundur, kalem kalkmıştır” dedi. Kalem gerçekten kalktı.',{s:2,k:1},'“Havlayan köpek kaçmaz,” dedi kadı.']]},
devir1:{id:'devir1',b:'Bahş-i kalenderî',x:'İlk devir bitti. Kar altındaki zaviyede herkes keşkülünü ortaya döküyor. Ekmek, akçe, bir nar, bir çift çarık. Sıra sende.',n:'Dervişler gün boyu topladıklarını tekkede ortaya döker, kendilerine pay ayırmadan bölüşürdü. “Bahş-i kalenderî” deyimi buradan gelir.',c:[
['Ne varsa ortaya dök',{r:-2,h:3,y:3},'Yığın büyüdü, sonra herkese dağıldı. Nar sana düştü. İçi doluydu.'],
['Yolluk ayır, kalanı dök',{r:1,h:-1,y:1},'Kimse bir şey demedi. Nar da sana düşmedi.'],
['Yalnız hikâyeni dök',['dil',8],{h:1,y:2,r:1},'Yolda ne gördünse anlattın. Karşılığında çorbanı iki kepçe koydular.',{h:1},'Hikâyenin ortasında uyudular. Ateş dinledi.']]},
devir2:{id:'devir2',b:'Esrar meclisi',x:'Bahar. Dışarıda isyan, içeride halka. Cür’adan elden ele geçiyor. Pir diyor ki: “Bunun adı niye esrar, bilir misin? Sırlar demektir.”',n:'Esrar, abdal şiirinde hem madde hem sırların çoğuludur; “hayran” da bu hâlin adıdır. Hayretî’nin mısraı: “Cür‘a-dânı getür abdâl yine hayrân olalum.”',c:[
['Halkaya katıl, semaha kalk',['cezbe',8],{h:4,y:1,k:1},'Duvar kalktı, isim kalktı, sen kalktın. Kimin döndüğü belli değildi.',{h:1,r:-2},'Sır sana helva kılığında geldi. Zaviyenin bütün pekmezini yedin.'],
['“Bana aşkın esrarı yeter” de',{h:2,t:1},'Pir güldü: “En pahalısını istedin.” Cür’adan seni geçti, meclis geçmedi.'],
['Kalk: “Dışarıda insanlar ölüyor”',{g:3,y:1,h:1},'Halka sustu. Sonra üç kişi seninle kalktı. Pir kapıyı kendi eliyle açtı.']]},
son:{id:'son',b:'Son eşik',x:'Güz. Üç devir döndün. Zaviyenin kapısında bir kâğıt: teftiş yarın. Yoldaşların yüzüne bakıyor. Hangi yöne?',n:'XVI. yüzyılda baskı arttıkça pek çok kalenderi zümre, özellikle Bektaşîlik içinde varlığını sürdürdü.',c:[]}};
const KARELER = [
['Işıklar zaviyesi','tekke'],['Tokat çarşısı','pazar'],['Yeşilırmak','su'],['Gümenek','koy'],['Kervan yolu','yol'],['Almus','koy'],['Tekeli Dağı','dag','tekeli'],
['Gürgen- çukuru','dag','hubyar'],['Tozanlı suyu','su'],['İskefsir','koy'],['Kelkit vadisi','yol'],['Niksar','kasaba'],['Gazi türbesi','ziyaret'],
['Canik yaylası','dag'],['Sonisa','koy'],['Kazova','yol'],['Turhal','kasaba'],['Mağara','dag','magara'],['Zile','kasaba'],
['Zile pazarı','pazar'],['Deveci Dağı','dag'],['Artova','koy'],['Çamlıbel geçidi','yol'],['Tokat kadısı','kasaba','kadi']];
const SONLAR = {
fena:['Fena','Kapıyı açık bıraktın, adını içeride. Teftişe gelenler boş bir post, sönmemiş bir çerağ ve duvarda tek mısra buldu: “Gel kalender olalum terk-i diyâr eyleyelüm.” Seni sonra Niksar’da, Şam’da, hiçbir yerde gördüler.'],
kilic:['Yuf borusu','Dağa çıktın. Türküler sayıyı abartır, defterler azaltır. Bir gece boru sesi Kazova’yı boydan boya geçti ve tahrir defterleri yandı. Seni asi diye yazdılar. Köylüler başka bir kelime kullandı.'],
zaviye:['Açılan yer','Taşlığı seçtin. Baltayla, çapayla, imeceyle. Otuz yıl sonra bir tahrir emini şunu yazdı: “Derviş kendi emeğiyle yer açmış, gelene geçene hizmet eder.” Kaşsızlığını yazmadı, çünkü kimse şikâyet etmedi.'],
sir:['Sır ve ışık','Baltalı dervişin ateşine sığındınız. Kaşlar uzadı, ad değişti, söz ocak başına çekildi. Yüzyıllar sonra bir ihtiyar torununa “bizde böyledir” diyecek, nedenini söylemeyecek. Bu son bir tarih iddiası değil, oyunun hayalidir.'],
bektasi:['Başka bir taç','Bektaşi dergâhının kapısını çaldın. Sana bir taç, bir oda, bir ad verdiler. Hepsi iyiydi. Bazı geceler başını açıp avluda durdun, kimse sormadı. Yolun böyle de sürdü.'],
zindan:['Kale','Şüphe ağır bastı. Uslanman istendi; sustun. Kalenin penceresinden tek bir yıldız görünüyordu. Keşkülünü ona uzattın. Yan hücreden biri duvara vurdu: iki uzun, bir kısa. Nefir gibi.'],
aclik:['Yol kenarı','Rızık bitti. Bir ağacın dibine oturdun. Seni bulan çoban kim olduğunu bilemedi, ama üstüne kendi kepeneğini örttü. Orası sonra ziyaret oldu. Adını yanlış koydular; buna gülerdin.']};
