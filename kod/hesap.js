// HESAP: kırmızı bayrakla hesaplaşma, dervişin yoluna göre değişen Hesap Günü ve Kadı’nın karşı defteri.
// Burada kartlar ve sözler durur. Kurallar oyun.js içinde: bayrakVar, bayrakSor, hesapYol
{
  const M = window.MENAKIB.cumleler;
  // ——— KIRMIZI BAYRAK ——— zor: gereken, huy: hangi zar, e: tutarsa, kotu: tutmazsa
  const BAYRAK = {
    ad: 'Bayrağa hesap sor',
    b: 'Kırmızı bayrak',
    x: 'Direk köyün en yüksek yerinde, bezi yeni. Altında beyin adamı oturmuş, bayrağın gölgesini bile sayıyor. Köylü uzaktan bakıyor: bakalım derviş ne yapacak.',
    yol: {
      g: {
        ad: 'Direği sök, bayrağı yak',
        huy: 'cesaret',
        zor: 8,
        e: { bos: 1, g: 1, is: 1, s: 2 },
        kotu: { s: 2 },
        kot: 'Şüphe +2, yara da alabilirsin',
        tuttu:
          'Direk söküldü, bayraktan bir avuç kül kaldı. Beyin adamı külü deftere hangi haneye yazacağını bilemedi.',
        kac: 'Direk sandığından derinmiş. Sen asıldıkça bayrak sallandı, uzaktakiler bayram sandı. Sonra askerler geldi.',
      },
      o: {
        ad: 'Defteri sakla, sofrayı birleştir',
        huy: 'dil',
        zor: 8,
        pay: 1,
        e: { m: 1, o: 1, y: 1, tf: 2 },
        kotu: { k: 1 },
        kot: 'Kınanma +1',
        tuttu:
          'Defter hamur teknesinin altına girdi, iki sofra bir oldu. Kimin toprağı diye soracak yer kalmadı, her yer tabaktı.',
        kac: 'Beyin adamı da sofraya oturdu, herkesten çok yedi. Kalkarken defteri teknenin altından kendi eliyle aldı.',
      },
      t: {
        ad: 'Bayrağın altında otur, adamı utandır',
        huy: 'cezbe',
        zor: 8,
        e: { t: 1, k: -1, h: -1 },
        kotu: { da: 1 },
        kot: 'Kabz +1',
        ek: 'bayrak kalır ama burada senden bac istenmez',
        tuttu:
          'Üç gün bayrağın altında oturdun, gölgeni onun gölgesinin üstüne koydun. Dördüncü sabah beyin adamı bac kesesini ters çevirip gitti.',
        kac: 'Üç gün oturdun. Beyin adamı karşına oturdu, ekmeğini yavaş yavaş yedi. İçin daraldı, kalktın.',
      },
    },
  };
  // ——— HESAP GÜNÜ ——— yolculukta bir kez, İsyan ilk dolduğunda en çok yürünen yolun kartı gelir
  const kart = (y, b, x, c, kd, n) => ({ id: 'isyan_y' + y, kd, b, x, c, n, hesap: y });
  KARTLAR.saat.push(
    kart(
      'g',
      'Ambarın kilidi',
      'Borular çaldı, kalabalık sana bakıyor. Önünüzde beyin ambarı. Kilidi bir çocuk başı kadar, içeriden fare sesi geliyor, tok fare sesi. Kapıda iki asker var, ikisi de bu köyden. “Sen ne dersen o,” diyor arkandakiler.',
      [
        [
          'Kilidi kır, buğdayı dağıt',
          { r: 3, g: 1, s: 3, izk: 1, hg: 'g0' },
          'Kilit ilk vuruşta açıldı, meğer yıllardır bozukmuş. Buğday sabaha kadar etek etek gitti. Askerler saymadı. Ama köşede sayan biri vardı.',
        ],
        [
          'Geri çekil, bugün kan olmasın',
          { h: 2, s: -1, kus: 1, hg: 'g1' },
          'Kalabalık dağılırken kimse yüzüne bakmadı. Gece ambarın önünden geçtin. Askerlerden biri anasına bir torba taşıyordu, seni görünce ıslık çaldı.',
        ],
      ],
      'asker,koylu',
      'Kıtlık yıllarında ambar basmak, Anadolu’daki ayaklanmaların sık görülen işlerindendi. Bu sahne kurmacadır.',
    ),
    kart(
      'o',
      'Sınır taşını sökmek',
      'Borular çaldı ama kimse kılıca koşmadı. Kırk kişi tarlanın ucundaki taşın başında toplandı. Taşın üstünde beyin damgası, altında eski bir ocağın külü var. Kadınlar ip getirmiş. “Taş ağır,” diyorlar, “ama biz de kalabalığız.”',
      [
        [
          'İpe sen de asıl',
          { ort: 1, o: 1, tf: 3, hg: 'o0' },
          'Taşın altından tahta bir kaşık çıktı. Kimin olduğu belliydi. O akşam iki tarlanın ortasına tek sofra kuruldu. Defterdeki çizgi ise hâlâ duruyor.',
        ],
        [
          'Bekleyin, önce hasat kalksın',
          { r: 2, s: -1, hg: 'o1' },
          'İpi sardılar, kimse kızmadı. Hasat kalktı, herkes payını aldı. Taş bir kış daha durdu, üstüne bir karga yuva yaptı.',
        ],
      ],
      'kadin,koylu',
      'Toprağın kimin sayılacağı tahrir defterlerine yazılırdı. Taşı söken köylüler kurmacadır.',
    ),
    kart(
      't',
      'Meydan cemi',
      'Borular çaldı, ardından kapın çaldı. Avlu dolu: kimi yaralı, kimi aç, kimi yalnız korkmuş. Sokağın başında subaşının fenerleri. Cem kapalı kapı ister, kapıda bütün köy var. Muhbir de içlerinde, herkes kim olduğunu biliyor.',
      [
        [
          'Kapıyı sök, meydanda dönün',
          { h: 2, k: -2, t: 1, s: 2, hg: 't0' },
          'Kapıyı söküp ateşe attınız, halka sokağa taştı. Fenerler bir süre uzaktan seyretti. Sonra fenerlerden biri söndü, halkaya bir kişi daha girdi.',
        ],
        [
          'Kapıyı kapat, çerağı kıs',
          { s: -2, da: 1, hg: 't1' },
          'Karanlıkta nefes nefese durdunuz. Kimse yakalanmadı. Dışarıda kalanların ayak sesi sabaha kadar kapının önünde dolaştı.',
        ],
      ],
      'koylu,kadin',
      'Cemin kapalı kapı ardında, gözcüyle yapılması baskı yıllarının alışkanlığıdır. Bu gece kurmacadır.',
    ),
  );
  // ——— İSTANBUL ——— o günün hesabı padişaha sorulan sorulardan biri olur
  const DE = {
    tokat: 'Tokat’ta',
    sivas: 'Sivas’ta',
    kirsehir: 'Kırşehir’de',
    ankara: 'Ankara’da',
    seyitgazi: 'Seyitgazi’de',
    dersim: 'Dersim’de',
    elmali: 'Elmalı’da',
    maras: 'Maraş’ta',
    antakya: 'Antakya’da',
    konya: 'Konya’da',
  };
  // [soru düğmesi, konuşma]
  const SORU = {
    g0: [
      '{de} kırdığım kilidi yazdın mı?',
      [
        ['s', '{de} bir ambarın kilidini ben kırdım. Defterine yazdın mı?'],
        ['p', 'Yazıldı. Eksik buğday diye.'],
        ['s', 'Eksik değildi. Köy yedi.'],
        ['d', 'Kâtip “eksik” sözünü çizdi, üstüne ne yazacağını bilemedi. O satır hâlâ boş durur.'],
      ],
    ],
    g1: [
      '{de} açmadığım ambar ne oldu?',
      [
        ['s', '{de} bir ambarın kapısından döndüm, kan dökülmesin diye.'],
        ['p', 'İyi etmişsin.'],
        ['s', 'Buğday içeride çürüdü. Şimdi söyle, iyiliği kime etmişim?'],
        ['d', 'Padişah cevap vermedi. Divana bir küf kokusu geldi, kimse pencereye davranmadı.'],
      ],
    ],
    o0: [
      '{de} söktüğümüz taşı sen mi diktin?',
      [
        ['s', '{de} bir sınır taşı söktük. Sen mi diktirmiştin?'],
        ['p', 'Taşı kadı diker.'],
        ['s', 'Kadı “bey dikti” dedi. Bey “padişah” dedi. Taşın altından bu kaşık çıktı, bir de ona sor.'],
        ['d', 'Kaşığı minderin kenarına koydu. Tahta bir kaşıktı. Kimse el süremedi.'],
      ],
    ],
    o1: [
      '{de} karga kimden izin aldı?',
      [
        ['s', '{de} bir sınır taşını sökmedik, hasadı bekledik.'],
        ['p', 'Sabır güzeldir.'],
        ['s', 'Güzeldir. Taşın üstüne bir karga yuva yaptı. O kimden izin aldı?'],
        ['d', 'Vezir deftere baktı. Karga yoktu. Deftere bakan herkes ilk defa kargaya özendi.'],
      ],
    ],
    t0: [
      '{de} söktüğümüz kapıyı gördün mü?',
      [
        ['s', '{de} kapıyı söktük, meydanda döndük. Kapısız ev gördün mü hiç?'],
        ['p', 'Kapısız ev korunmaz.'],
        ['s', 'Korunmadı. Muhbirin de girdi, o da döndü.'],
        ['d', 'Kapıdaki nöbetçilerden biri yere baktı. Ayağı belli belirsiz usul vuruyordu.'],
      ],
    ],
    t1: [
      '{de} kapımı kapattım. Seninki açık mı?',
      [
        ['s', '{de} borular çaldığında kapımı kapattım. Dışarıda kalanlar oldu.'],
        ['p', 'Canını korumuşsun.'],
        ['s', 'Korudum. Seninki kaç kapının ardında?'],
        ['d', 'Padişah saymaya başladı. Yedincide durdu, daha vardı.'],
      ],
    ],
  };
  const soru = g => {
    const q = SORU[g?.n];
    if (!q) return null;
    const y = t => t.replace('{de}', DE[g.b] || 'Yolda');
    return [y(q[0]), q[1].map(([k, t]) => [k, y(t)])];
  };
  // ——— MENAKIBNAME ———
  Object.assign(M, {
    'isyan_yg:0': 'Boruların çaldığı gün bir ambarın kilidini kırmış. Buğday bitmiş, sayan bitmemiş.',
    'isyan_yg:1': 'Boruların çaldığı gün bir ambarın kapısından dönmüş. O gece rahat uyuyan olmamış, ölen de olmamış.',
    'isyan_yo:0': 'Kırk kişiyle bir sınır taşını sökmüş. Altından çıkan kaşığı ömrü boyunca yanında taşımış, derler.',
    'isyan_yo:1': 'Sınır taşını sökmek için gelenlere “önce hasat” demiş. Karga da öyle düşünmüş.',
    'isyan_yt:0': 'Cemin kapısını söküp ateşe atmış. O gece muhbir de dönmüş, kimi ihbar edeceğini şaşırmış.',
    'isyan_yt:1': 'Bir gece kapısını kapatmış. Dışarıda kalanların ayak sesini sonra her gece dinlermiş.',
    'byr:g': 'Beyin bayrağını direğinden söküp yakmış. Rüzgâr o gün neyi sallayacağını bilememiş.',
    'byr:o': 'Beyin defterini hamur teknesinin altına saklamış. O köyde ekmek uzun süre mürekkep kokmuş.',
    'byr:t':
      'Beyin bayrağının altında üç gün oturmuş, bac toplayan adam utanıp gitmiş. Bayrak kalmış, ne beklediğini bilmeden.',
  });
  // ——— KADI’NIN DEFTERİ ——— aynı yolculuğu devletin ağzından anlatır: soğuk, eksik, yanlış. Sayı yazılmaz.
  // Sıra önem sırasıdır; menakıbnameye giren işlerden en baştaki üçü seçilir
  const KADI = [
    ['byr:g', 'Beye ait bir sancağın rüzgârda kendiliğinden kopup yandığı bildirilmiştir. Rüzgârın eşkâli alınmıştır.'],
    [
      'isyan_yg:0',
      'Ambardaki buğdayın farelerce yenildiği tespit olunmuştur. Farelerin nasıl olup da etek giydiği sorulacaktır.',
    ],
    [
      'isyan_yt:0',
      'Bir hanenin kapısı eksiktir. Komşular kapının “semaha gittiğini” söylemiştir. İfade tutanağa geçirilmemiştir.',
    ],
    ['isyan_yo:0', 'Sınır taşının yerinde bulunmadığı, taşın kendi rızasıyla gittiği anlaşılmıştır.'],
    ['zn_cikis:0', 'Kale duvarı eskidiğinden bir taş düşmüştür. Taşın ardındaki mahpusun da düştüğü sanılmaktadır.'],
    ['zn_cikis:1', 'Zindan parmaklığının pastan eridiği görülmüştür. Demirciye azar yazılmıştır.'],
    [
      'zn_cikis:2',
      'Mahpus, mesai bitiminde herkesle birlikte çıkmıştır. Nöbetçi, selamının düzgün olduğunu beyan etmiştir.',
    ],
    ['zn_cikis:2x', 'Mahpus, mesai bitiminde herkesle birlikte çıkmıştır. Heybesi emanettedir, sahibi beklenmektedir.'],
    ['zn_cikis:3', 'Adı geçen tövbe etmiştir. Tövbesi dosyasındadır. Kendisi dosyasında değildir.'],
    ['zn_cikis:4', 'Mahpus yerindedir. Yüzünün değiştiği, boyunun uzadığı görülmüş, zindan havasına yorulmuştur.'],
    [
      'sr_defter:1',
      'Sarayda bir defter, bir kavuk ve bir molla eksiktir. Pencere yerindedir. Bahçıvan gülleri saymaktadır.',
    ],
    ['sr_mektup:0', 'Tuğralı mektup, affedilmiş olarak geri dönmüştür. Affın hangi kaleme yazılacağı sorulmuştur.'],
    [
      'sr_mektup:1',
      'Bir dervişin devlete şart koştuğu görülmüştür. Şart gizlidir, bütün kadılara okunmak üzere gönderilmiştir.',
    ],
    [
      'sr_mektup:1x',
      'Bir dervişin devlete şart koştuğu görülmüştür. Şart gizlidir, bütün kadılara okunmak üzere gönderilmiştir.',
    ],
    ['tahrir:0', 'Tahrir defteri, üzerinde oturulmak suretiyle ısıtılmıştır. Kış masrafına yazılsın.'],
    ['kesim:2', 'Mezat kürsüsü soğuk nedeniyle yakılmıştır. Köylünün ısındığına dair şikâyet gelmemiştir.'],
    ['kesim:0', 'Üç köyün satışında ödeme hava olarak teklif edilmiştir. Hazinede havanın karşılığı aranmaktadır.'],
    ['byr:o', 'Bir vergi defterinin kabardığı, üstünün kızardığı görülmüştür. Fırıncı sorgulanacaktır.'],
    ['byr:t', 'Bac memuru görevinden kendi isteğiyle ayrılmıştır. Sebep hanesine “gölge” yazmıştır.'],
    ['iz:emin', 'Tahrir emini, bulunamayan bir köyü deftere yazmıştır. Köyün vergisi vaktinde gelmektedir.'],
    ['surgun:1', 'Sürgün kafilesinde bir ölüm olmuştur. Ölen, ifadesi alınmak üzere aranmaktadır.'],
    ['imece:1', 'Bir sürü koyunun sis olduğu anlaşılmıştır. Sisten vergi alınmasına karar verilmiştir.'],
    ['iz:izci', 'Hafiye, şahsın izini iki ayrı yolda aynı anda bulmuştur. Hafiyeye yol parası iki kere ödenmiştir.'],
    ['ulak:1', 'Mühür sağlamdır. Mumunun sıcak oluşu mevsime bağlanmıştır.'],
    ['hamam:1', 'O gün verilen üç hüküm âdil bulunmuştur. Tekrarlanmaması için gereken yapılmıştır.'],
    ['cellat:1', 'Kasabanın cellat kadrosu boştur. Başvuru olmamıştır.'],
    ['ayi:0', 'Meydanda oynayan ayının derviş olduğu, dervişin ayı olduğu yolunda çelişkili ifadeler alınmıştır.'],
    ['w_sahte:0', 'Oruçlu şeyhin yeninden çıkan böreğe delil olarak el konulmuştur. Delil bulunamamaktadır.'],
    ['tefeci:0', 'Bir borç senedi yenmiştir. Borcun hazmı beklenmektedir.'],
    ['esir:0', 'Esir pazarında sayı bir eksik, bir fazla çıkmıştır. Toplam doğrudur.'],
    ['kervan:0', 'Kervandan alınan malın “fazlası” olduğu bildirilmiştir. Fazlanın tarifi İstanbul’dan sorulmuştur.'],
    ['cuma:2', 'Cuma çıkışı pabuçların yönünün değiştiği görülmüştür. Kimin yönünün değiştiği araştırılmaktadır.'],
    ['esik_g4', 'Kazova sırtından gelen sesin gök gürültüsü olduğuna karar verilmiştir. Gök, ifadeye çağrılmıştır.'],
    ['esik_t4', 'Issız taşlıkta ruhsatsız kırk kapı tespit olunmuştur. Duvar görülmemiştir.'],
    ['esik_o4', 'Beldede asayiş berkemaldir. Kimin sağladığı anlaşılamamıştır.'],
    ['yp:asevi', 'Ruhsatsız bir kazan tespit olunmuştur. Keşif heyeti iki tabak yemiş, rapor yazamamıştır.'],
    ['yp:sakli', 'Bir ahırda insan sesine rastlanmıştır. Hayvanların terbiyesi övülmüştür.'],
    ['yp:cesme', 'Sahibi belirsiz bir çeşmenin aktığı görülmüştür. Kapatılması için sahibi aranmaktadır.'],
    ['yp:zaviye', 'Kapısı ters takılmış bir bina görülmüştür. Ustası cahildir.'],
    ['ara', 'İki şahıs arasındaki kavganın sebepsiz bittiği görülmüştür. Kavga dosyası açık tutulacaktır.'],
    ['kahin:1', 'Vakitsiz öten bir horoz ihbar edilmiştir. Horozun hırka giydiği eklenmiştir.'],
    ['dogum:0', 'Bir çocuk doğmuştur. Vergisi yazılsın.'],
    ['isyan_yg:1', 'Ambar önünde toplanan kalabalığın ambarı seyretmeye geldiği anlaşılmıştır. Kapı güzeldir.'],
    ['isyan_yo:1', 'Sınır taşı yerindedir. Üzerindeki karga için ayrıca hane açılmıştır.'],
    ['isyan_yt:1', 'Karanlık bir hanede kırk kişinin uyuduğu tespit olunmuştur. Nefesleri ahenklidir.'],
  ];
  const KADI_BAS = [
    'Adı geçen şahsın mesleği sorulmuş, “yürürüm” cevabı alınmıştır. İşsizler hanesine yazılmıştır.',
    'Şahsın kaşı, kirpiği ve sabit adresi bulunmamaktadır. Eşkâl hanesi boş geçilmiştir.',
    'Şahsa neyle geçindiği sorulmuş, şahıs keşkülünü göstermiştir. Keşkül boştur. Şahıs memnundur.',
  ];
  const KADI_SON = {
    zindan: 'Şahıs kaleye konulmuştur. Pencereden dışarı bir keşkül uzattığı görülmüş, israf sayılmıştır.',
    molla: 'Şahıs ıslah olmuştur. Islah olan şahsın kim olduğu bulunamamıştır.',
    aclik: 'Şahıs bir ağacın altında uyumaktadır. Uyandırılmamıştır. Dosya kapanmıştır.',
    fena: 'Şahıs evinde bulunamamıştır. Evi de bulunamamıştır. Yanan çerağa yağ parası çıkarılmamıştır.',
    terk: 'Şahıs taht odasına girmiş, bir tas bırakıp çıkmıştır. Tasın içine bakılmış, bir şey görülmemiştir.',
    taht: 'Bu defterin padişahımızla ilgisi yoktur. İsim benzerliğidir.',
    huruc: 'Kale kapısının içeriden açık unutulduğu anlaşılmıştır. Kapıcı değiştirilmiştir.',
    bizim: 'Köyde ağa bulunamamıştır. Köylü, ağanın ne olduğunu sormuştur.',
    yedi: 'Yedi ayrı yerde duman görülmüştür. Mevsim icabıdır.',
  };
  function kadi(s) {
    const V = new Set((s.men || []).map(q => q.k)),
      L = KADI.filter(([k]) => V.has(k))
        .slice(0, 3)
        .map(q => q[1]),
      ad = String(s.ad || 'Üryan');
    if (L.length < 3) L.unshift(KADI_BAS[[...ad].reduce((t, c) => t + c.charCodeAt(0), s.yil || 0) % KADI_BAS.length]);
    L.push(KADI_SON[s.son] || 'Şahsın bugünkü yeri bilinmemektedir. Bilinmediği üst makama bildirilmiştir.');
    return L;
  }
  window.HESAPGUNU = { BAYRAK, soru, kadi };
}
