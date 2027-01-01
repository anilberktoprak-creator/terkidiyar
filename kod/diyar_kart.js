// DİYARA ÖZEL OLAYLAR: eskiler yerinde durur, bunlar üstüne eklenir. Tokat dışındaki her diyarın kendi yıl dönümü,
// isyanı, teftişi, kadısı, mevsimi, meclisi, düşü ve durak olayları. Seçim oyun.js içinde: diyarKarti ve cek
{
  const N = 'Kişiler ve olay kurmacadır.';
  const D = (bol, f) => {
    const k = (id, b, x, c, kd, n, ek) => ({ id: id + '_' + bol, b, x, n: n || N, c, kd: kd || '-', bol, ...ek });
    f({
      dv: (no, b, x, c, kd, n) => {
        OZEL[`devir${no}_${bol}`] = k('devir' + no, b, x, c, kd, n, { devir: no });
      },
      isyan: (b, x, c, kd, n) => KARTLAR.saat.push(k('isyan', b, x, c, kd, n)),
      teftis: (b, x, c, kd, n) => KARTLAR.saat.push(k('teftis', b, x, c, kd, n, { kim: 'emin' })),
      kadi: (b, x, c, kd, n) => {
        OZEL['kadi_' + bol] = k('kadi', b, x, c, kd, n, { kim: 'kadi' });
      },
      mevsim: (l, b, x, c, kd, n) => KARTLAR.mevsim.push(k('mv' + l, b, x, c, kd, n, { l: [l], mev: 1 })),
      esrar: (b, x, c, kd, n) => KARTLAR.esrar.push(k('e', b, x, c, kd, n)),
      dus: (kapi, yr, b, x, c) =>
        KARTLAR.ruya.push(k('d', b, x, c, '-', 'Bu düş oyunun kendi sözüdür.', { kapi, yr, dus: 1 })),
      uyan: (b, x, c) =>
        KARTLAR.ruya2.push(
          k('d_uyan', b, x, c, '-', 'Bu uyanış oyunun kendi sözüdür.', {
            kapi: '',
            dus: 1,
            yr: {
              sivas: 'tasoyma',
              kirsehir: 'peri',
              ankara: 'koy',
              seyitgazi: 'ova',
              dersim: 'magara',
              elmali: 'frig',
              maras: 'harabe',
              antakya: 'makam',
              konya: 'dolap',
            }[bol],
          }),
        ),
      yer: (no, yer, b, x, c, kd, n) => KARTLAR.yer.push(k('dy' + no, b, x, c, kd, n, { yer })),
    });
  };

  // SİVAS
  D('sivas', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Buzun üstündeki sofra',
      'Kızılırmak donmuş, zaviyenin damı kar yükünden çökmüş. Şeyh Çoban’ın dervişleri sofrayı ırmağın üstüne sermiş. “Yer bulamadık,” diyorlar, “su bize yer oldu.” Ortada bir ateş yanıyor. Herkes ateşe bakıyor, buza bakmıyor.',
      [
        [
          'Heybeni buza boşalt',
          { r: -2, h: 3, y: 3 },
          'Ne varsa döküldü, buz ses etmedi. Alttan balıklar baktı, üstten siz. Arada ince bir şey vardı, ona güvendiniz.',
        ],
        ['Payını al, kıyıda ye', { r: 1, h: -1, y: 1 }, 'Kıyı sağlamdı, rüzgârlıydı. Karşıdan kahkaha geliyordu.'],
        [
          'Ateşin başında kışı taklit et',
          ['dil', 8],
          { h: 1, y: 2, r: 1 },
          'Homurdandın, estin, sakalını buz tutturdun. Kış uzaktan gördü, alındı, o gece biraz geri çekildi.',
          { h: 1 },
          'Kimse gülmedi. Kış güldü, ayaz arttı.',
        ],
      ],
      'abdal,ihtiyar',
    );
    dv(
      2,
      'Bahar divanı',
      'Irmak çözülmüş, Şah Veli’nin adı köyden köye geçiyor. Zaviyede iki sıra oturmuş: bir yanda dağa çıkacaklar, bir yanda tohum ekecekler. İkisi de haklı, ikisi de sana bakıyor. Şeyhin elinde bir avuç buğday var, ne yapacağını bilmiyor.',
      [
        [
          'Buğdayı iki sıraya da dağıt',
          ['dil', 8],
          { h: 2, o: 2, y: 1 },
          'Dağa çıkan cebine koydu, ekecek olan toprağa. Güzün ikisi de aynı tarlada bitti.',
          { h: 1, k: 1 },
          'Avucundan döküldü, serçeler geldi. Serçeler taraf tutmadı.',
        ],
        [
          'Dağa çıkanlarla yürü',
          { g: 3, y: 1, s: 1 },
          'Sabaha kadar yürüdünüz. Arkada tohum serpenlerin türküsü duyuluyordu, adımınızı ona uydurdunuz.',
        ],
        [
          'Ekeceklerin yanında kal',
          { o: 2, t: 1, r: 1 },
          'Bir karık açtın, bir daha. Dağdan ateş görününce doğruldunuz, saydınız, eğildiniz.',
        ],
      ],
      'seyh,sipahi',
      'Şah Veli 1520’lerin başında Sivas ve Tokat çevresinde adı geçen bir ayaklanmanın önderidir. Meclis ve konuşmalar kurmacadır.',
    );
    isyan(
      'Keçeden ordu',
      'Yıldız Dağı’ndan aşağı bir kalabalık iniyor, ses yok. Atların ayağına keçe sarmışlar. Sivas’ın surunda nöbetçi esniyor. Yanına gelen kadın fısıldıyor: “Önce defteri mi alalım, ambarı mı?” Kalabalığın hepsi seni dinlemek için nefesini tutmuş.',
      [
        [
          '“Defteri”',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Defterhane ses çıkarmadan yandı, keçeden alev gibi. Sabah paşa kimden ne isteyeceğini bilemedi.',
        ],
        [
          '“Ambarı”',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Çuvallar elden ele geçti, keçeye sarılı. Nöbetçiye de bir çuval bıraktınız. Uyanınca kimseye söylemedi.',
        ],
        [
          '“Yaralıyı,” de, dağa dön',
          { h: 3, y: 1, t: 1, s: -1 },
          'Kösedağ’da geçen kıştan kalanlar vardı. Keçeler sargı oldu.',
        ],
      ],
      'kadin,sipahi',
      'Türkmen obalarının XVI. yüzyıl başında Sivas ve Tokat yöresinde birkaç kez ayaklandığı bilinir. Bu gece kurmacadır.',
    );
    teftis(
      'Karda ayak sayan emin',
      'Emin bu sefer kapı çalmıyor. Karın üstündeki izleri sayıyor: “Beş kişi girmiş, dört kişi çıkmış. Biri içeride.” Kâtip her izin boyunu parmağıyla ölçüyor. Kar da yağmaya devam ediyor, işleri uzun.',
      [
        [
          'Dere yatağından git, iz bırakma',
          { r: -2, s: -1 },
          'Su dondurdu, saklamayı da bildi. Kâtip izlerin bittiği yere bir nokta koydu.',
        ],
        [
          'Emini içeri çağır, ayağını ısıt',
          ['dil', 9],
          { o: 1, y: 1, s: -3 },
          'Çizmesinden su çıktı, içinden bir çocuk ayağı gibi pembe bir ayak. “Bunu yazma,” dedi. “Sen de bizi yazma,” dediniz.',
          { s: 3 },
          'Isındı, kendine geldi, yazdı.',
        ],
        [
          'Bütün köyü geri geri yürüt',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Bin iz, hepsi köyden içeri. Çıkan yok. Emin o gece “Sivas’ta yer yutuyor” diye arz yazdı.',
          { s: 3, feda: 1 },
          'Biriniz arkasına bakamadı, emine çarptı. Onu götürdüler.',
        ],
      ],
      '+asker',
    );
    kadi(
      'Ocaklı mahkeme',
      'Sivas kadısı mahkemeyi ocağın dibinde kuruyor. Davacılar ısınmak için dava uyduruyor, sıra kapıdan taşmış. Sıra sende. “Senin davan ne?” diyor kadı, “Yoksa sen de mi üşüdün?”',
      [
        [
          '“Kıştan şikâyetçiyim”',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'Kışı üç kere çağırttı, gelmedi. Gıyabında mahkûm etti: şehir odununun yarısı yoksula. Kâtip mührü basınca herkes alkışladı.',
          { s: 2, k: 1 },
          '“Kış devlettendir,” dedi kadı. Bir gece de bununla uğraştılar.',
        ],
        [
          'Ocağın içine otur, közle konuş',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          '“Yanmıyor bu,” diye yazdı kâtip, sonra yazdığına baktı, o da biraz ısındı.',
          { s: 2, k: 1, h: 1 },
          'Yandın. Kadı “delil tam” dedi.',
        ],
        ['“Tövbe ettim, şurada durayım”', { s: -3, h: -1, k: -1 }, 'Durdun. Akşama kadar sırtın sıcak, yüzün soğuktu.'],
      ],
      '+koylu',
    );
    mevsim(
      1,
      'Kangal’ın gecesi',
      'Sürü ağılda, köpek kapıda, kurt tepede. Üçü de birbirini görüyor. Köpeğin adı Karabaş, kurdun adı yok. Çoban: “Her gece böyle bakışırlar,” diyor. “Kurt köpeğe imrenir, köpek kurda. Koyunlar uyur.”',
      [
        [
          'Üçünün ortasına otur',
          ['cezbe', 8],
          { h: 3, k: 1 },
          'Bakışma bozuldu. İkisi de sana imrendi, sebebini bulamadın.',
          { h: 1, r: -1 },
          'Üçü de seni kokladı, hiçbiri beğenmedi.',
        ],
        [
          'Kurda bir kemik at',
          { r: -1, o: 1, G: 2 },
          'Kemiği aldı, bir sonraki gece bir tavşan bıraktı. Hesabı sizinkinden doğruydu.',
        ],
        [
          'Koyunların yanında uyu',
          { r: 1, h: 1, s: -1 },
          'Yün, nefes, sıcak. O gece kimse seni aramadı, arasaydı yün bulurdu.',
        ],
      ],
      'coban,köpek',
    );
    mevsim(
      2,
      'Buzun çözüldüğü gün',
      'Irmak bir top gibi gürledi, buz yarıldı. Üstünde kışın kurulmuş ne varsa yürüyor: bir kızak, bir ocak taşı, bir de mezatçının unuttuğu kürsü. Kürsünün üstünde tokmak hâlâ duruyor.',
      [
        [
          'Kürsüye atla, ırmağı satışa çıkar',
          ['cesaret', 8],
          { k: 2, g: 1, o: 2 },
          '“Satıyorum, satıyorum!” İki kıyı da güldü. Alıcı çıkmadı, ırmak kendinde kaldı.',
          { r: -2, k: 1 },
          'Kürsü döndü, sen de döndün. Sizi Eğri Köprü durdurdu.',
        ],
        [
          'Ocak taşını kurtar',
          { T: 2, G: 1 },
          'Hâlâ ılıktı. Bir kadın tanıdı, “bu bizim,” dedi, sonra “bizim,” derken sizi de gösterdi.',
        ],
      ],
      'koylu',
    );
    esrar(
      'Çobanın sürüsü',
      'Şeyh Çoban’ın post odasında duman yere yakın dolaşıyor, sürü gibi. Biri ıslık çaldı, duman toplandı. Biri “hoşt” dedi, dağıldı. Pir gözü kapalı: “Asıl çoban kim, onu söyleyin.”',
      [
        ['“Islık”', { h: 2, o: 1 }, 'Kimin çaldığını kimse üstlenmedi. Islık bir daha geldi.'],
        [
          'Dumanın önüne düş, yürü',
          ['cezbe', 8],
          { h: 4, da: -2 },
          'Sabah hepiniz Kösedağ’ın eteğindeydiniz. Kar vardı, izler dört ayaklıydı.',
          { h: 1, k: 1 },
          'Duvara yürüdün. Duvar “dur” demeyi bilirmiş.',
        ],
      ],
      'abdal,seyh',
    );
    dus(
      'Karın altından gelen bir ışık',
      'r_kopru',
      'Kösedağ’ın öteki sabahı',
      'Bir ordu dağdan inmiş, bir ordu dağa çıkmış, ikisi de kar altında kalmış. Kar eriyor, askerler doğruluyor. Kimse kimin kime karşı olduğunu hatırlamıyor. Biri sana soruyor: “Biz galiba bir yere gidiyorduk?”',
      [
        ['“Eve” de', { h: 2, o: 1, y: 1 }, 'Dağ boşaldı. Kılıçları karda bıraktılar, baharda oradan sümbül çıktı.'],
        [
          'Aralarına karış, sen de unut',
          ['cezbe', 8],
          { h: 3, n: 1 },
          'Adını sordular, bilemedin. “Tamam,” dediler, “bizdensin.”',
          { h: 1 },
          'Bir tek sen hatırladın. Kimseye söylemedin.',
        ],
        [
          'Miğferlerden bir çorba kazanı seç',
          { r: 2, h: 1 },
          'En derini bir sultanınmış. Dibi tuttu, yine de iyi pişirdi.',
        ],
      ],
    );
    uyan(
      'Taş kapının dibi',
      'Uyandığında sırtın bir medrese kapısında. Taşın çiçekleri yanağına çıkmış. Bir öğrenci yanağına bakıp okumaya çalışıyor: “Burada bir harf var,” diyor, “ama bizde yok.”',
      [
        ['Harfi ona yazdır', { t: 1, n: 1 }, 'Defterinin kenarına çizdi. Hocası görünce sildirmedi, uzun uzun baktı.'],
        [
          '“Yüzümde kal” de, git',
          { h: 1, s: -1 },
          'Akşama kadar geçmedi. Çarşıda herkes sana kapıymışsın gibi yol verdi.',
        ],
        ['Öğrenciyi de uyut', { o: 1, y: 1, k: 1 }, 'O gün derse gelmeyen on üç kişiydi, on üçü de aynı düşü anlattı.'],
      ],
    );
    yer(
      1,
      [4, 9, 11],
      'Keçeci’nin ayakları',
      'Bir ev dolusu insan yerde keçe tepiyor: “Ha hû, ha hû.” Ayaklar bir, soluk bir. Ortada henüz keçe olmamış yün var, her tepmede biraz daha birbirine tutunuyor. Usta: “Bir kişi yetmez,” diyor. “Yün inanmıyor.”',
      [
        ['Halkaya gir, tep', { o: 2, h: 2, r: -1 }, 'Akşama yün inandı. Kimin ayağı nerede, seçilmiyordu.'],
        [
          'Keçenin nakışını sen koy',
          ['dil', 7],
          { A: 2, G: 1 },
          'Kırmızı bir yol çizdin, ucu açık. Usta “nereye gider bu?” dedi, sonra kendi cevapladı: “Sahibinin ayağına.”',
          { h: 1 },
          'Nakış kaydı. Kaymış hâlini daha çok sevdiler.',
        ],
        [
          'Tepenlere nefir üfle, usul ver',
          { k: 1, y: 1, h: 1 },
          'Bir gecede üç keçe çıktı. Dördüncüsü siz uyurken kendiliğinden tepilmiş.',
        ],
      ],
      'usta,koylu',
    );
    yer(
      2,
      [1, 22, 12],
      'Paşanın üşüyen heykeli',
      'Çarşıda bir kardan adam: kavuk, kürk, elinde defter. Çocuklar paşayı yapmış, çok da benzemiş. Asker önünde nöbet tutuyor; yıksa hakaret, yıkmasa hakaret. Güneş de yavaş yavaş çıkıyor.',
      [
        [
          '“Bekleyin, kendisi görevi bırakır”',
          ['dil', 8],
          { k: 1, o: 2, s: -1 },
          'Öğlene kavuk, ikindiye baş gitti. Asker selam durmaya devam etti, neye olduğunu kendi de bilmiyordu.',
          { s: 2, k: 1 },
          'Asker güldü, sonra güldüğü için seni aldı.',
        ],
        [
          'Yanına bir de köylü yap',
          { o: 1, h: 1, k: 1 },
          'Kardan köylü daha geç eridi. Üstünde kürk yoktu, belki ondan.',
        ],
        [
          'Defterini al, karla sil',
          ['cesaret', 8],
          { g: 2, tf: -1, s: 1 },
          'Kardan defterdi, ama ertesi gün gerçeğinde de bir sayfa ıslaktı.',
          { s: 3 },
          'Asker nihayet yapacak bir iş bulmuştu.',
        ],
      ],
      'cocuk,asker',
    );
    yer(
      3,
      [10, 13, 21],
      'Dağın karcısı',
      'Yolda, sırtında bir çuval karla inen bir adam var. “Şehre kar götürüyorum,” diyor. “Beyin şerbeti için.” Çuval damlıyor, arkasında ıslak bir çizgi. Şehre kaç avuç varır, o da bilmiyor.',
      [
        [
          'Çuvalın yarısını yolda çocuklara dağıt',
          { o: 2, h: 1, k: 1 },
          'Adam “eksik çıkacak,” dedi. “Hep eksik çıkıyor zaten,” dedi içinden biri. İçinden konuşan oydu.',
        ],
        [
          'Islak çizginin peşinden yukarı çık',
          { h: 2, n: 1, r: -1 },
          'Çizgi bir pınara vardı. Kar şerbet olmadan önce suymuş, onu hatırlattı.',
        ],
        [
          'Çuvala bir de dilekçe koy',
          ['dil', 8],
          { g: 1, o: 1, is: 1 },
          'Bey bardağının dibinde bir cümle buldu: “Susadık.”',
          { s: 2 },
          'Mürekkep kara karıştı. Bey o yaz mor şerbet içti, beğendi.',
        ],
      ],
      'koylu',
    );
  });

  // KIRŞEHİR
  D('kirsehir', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Kara kazanın dibi',
      'Dergâhta kış. Kara kazan iki kepçe doymuş, üçüncüde dibi görünüyor. Kapıda otuz misafir daha var. Aşçı baba kepçeyi sana uzatıyor: “Kazan bizim değil,” diyor. “Dibi de bizim değil. Ne dersin?”',
      [
        [
          'Heybeni kazana boşalt, kapıyı aç',
          { r: -2, h: 3, y: 3 },
          'Taştı. Neyle taştığını aşçı baba da anlamadı. Otuz kişi doydu, kazan bir daha dibini göstermedi.',
        ],
        ['Önce sen ye, sonra dağıt', { r: 1, h: -1, y: 1 }, 'Kepçe elinde ağırlaştı. Kimse saymadı ama sen saydın.'],
        [
          '“Dibinde ne yazıyor, bakalım”',
          ['dil', 8],
          { h: 1, y: 2, r: 1 },
          'Otuz kişi başını kazana soktu. İs vardı, her biri kendi yüzünü okudu. Gülerken karınları unuttu.',
          { h: 1 },
          '“Aş yok,” yazıyormuş. Bunu biliyorlardı.',
        ],
      ],
      'usta,abdal',
      'Hacı Bektaş dergâhının büyük kara kazanı ve aşevi, dergâhın en saygı gören yerlerindendir. Olay kurmacadır.',
    );
    dv(
      2,
      'İki kapının baharı',
      'Dergâhın iki kapısı var, bu bahar birinden girenle öbüründen giren selamlaşmıyor. Çelebiler bir ağacın altında, babalar öbüründe. Ortada kırlangıç yuva yapıyor, iki taraftan da çamur alıyor.',
      [
        [
          'Yuvanın altına post ser, semaha kalk',
          ['cezbe', 8],
          { h: 4, y: 1, k: 1 },
          'Kırlangıç dönmeye başladı, sen de. Sonra iki ağacın gölgesi birbirine değdi, kimse çekilmedi.',
          { h: 1, k: 1 },
          'Döndün, iki taraf da seni ötekinden sandı.',
        ],
        ['İki tarafa da su taşı', { o: 2, h: 1, t: 1 }, 'Aynı kuyudandı. İkisi de “bizim su tatlıdır,” dedi.'],
        [
          '“Kapıyı bırakın, Kalender’in atı eyerli”',
          { g: 3, y: 1, s: 1 },
          'Bir an sustular. Ardından üç genç kalktı, ikisi bir ağaçtan, biri öbüründen.',
        ],
      ],
      'seyh,abdal',
      'Çelebiler ile babagân kollarının ayrılığı Bektaşilik tarihinde bilinir. Meclis kurmacadır.',
    );
    isyan(
      'Davulun dediği',
      'Teber obasının davulu gece yarısı vurmaya başladı. Düğün havası değil, cenaze değil. Köyler tanıdı: bu, dedelerinin dedesinden kalma, Malya’da susmuş olan havaydı. Kapılar açılıyor, herkes kendi eşyasıyla çıkıyor: orak, kepçe, süpürge.',
      [
        [
          'Süpürgeyle başla: defterhaneyi süpürün',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Süpürdüler, yaktılar, külünü de süpürdüler. Sabah defterhane hiç bu kadar temiz olmamıştı.',
        ],
        [
          'Kepçeyle başla: ambarı açın',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Kepçe kılıçtan uzun menzilli çıktı. Üç köy doydu, ikisi bey tanımaz oldu.',
        ],
        [
          'Davulcunun yanında dur',
          { h: 3, y: 1, t: 1, s: -1 },
          'Elleri kanıyordu, sırayla vurdunuz. Hava bitince Malya’da rüzgâr bir an usul tuttu.',
        ],
      ],
      'koylu,kadin',
      'Babaî ayaklanması 1240’ta Malya ovasında kanla bastırıldı. 1527’de Kalender Çelebi’nin çevresinde de büyük bir ayaklanma oldu. Bu gece kurmacadır.',
    );
    teftis(
      'Vakfın defteri',
      'Emin dergâhın vakıf defterini istiyor: kaç kazan, kaç kepçe, kaç can. Türbedar defteri getiriyor, içi boş. “Biz söyleriz, siz yazın,” diyor. “Yalnız burada can sayılmaz, eksilir.”',
      [
        [
          'Çilehanenin deliğinden çık, git',
          { r: -2, s: -1 },
          'Dar yerden geçtin, geniş yere çıktın. Emin deliğe eğildi, kavuğu sığmadı.',
        ],
        [
          'Emini kazana davet et',
          ['dil', 9],
          { o: 1, y: 1, s: -3 },
          'Bir kepçe, bir kepçe daha. “Kaç kepçe yedim?” dedi. “Sayılmaz,” dediniz. Kalemi cebine koydu.',
          { s: 3 },
          'Yedi, saydı, kendi yediğini de vakfa borç yazdı.',
        ],
        [
          'Herkes “can” diye bağırsın',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          '“Bir can, bir can, bir can…” Kâtip yüze varınca hâlâ birdi. Sayfa kapanmadı, defter kapandı.',
          { s: 3, feda: 1 },
          'Biriniz “iki,” dedi alışkanlıktan. İkinciyi aldılar.',
        ],
      ],
      '+ihtiyar',
    );
    kadi(
      'Ahinin şahitliği',
      'Kırşehir kadısının önünde bir pabuç duruyor. Dericiler getirmiş: tabanı kâğıttan. Yapanı dama atacaklar, kadı izin istiyor sanıyor, ahiler haber veriyor. Sonra kadı eğilip senin ayağına bakıyor: “Ya seninkini kim yaptı? Bunun da bir suçu olmalı.”',
      [
        [
          '“Benim pabucumu yapan henüz utanıyor”',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'Dericiler başını öne eğdi, kadı ayağını masanın altına çekti. Onunki de kâğıttı.',
          { s: 2, k: 1 },
          '“Ayağı tozlu, dili uzun,” yazdı kâtip.',
        ],
        [
          'Pabucu başına giy, selam ver',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          '“Baş ile ayak yer değiştirmiş,” dedi kadı, “biz buna devlet deriz.” Ağzından kaçtı, seni aceleyle yolladı.',
          { s: 2, k: 1 },
          'Dar geldi. Üç kişi çekti, dava uzadı.',
        ],
        ['Yamak ol, özür dile', { s: -3, h: -1, k: -1 }, 'Üç gün deri taşıdın. Koku çıkmadı, özür de tam çıkmadı.'],
      ],
      '+usta',
      'Ahi geleneğinde kötü iş yapan ustanın pabucunun dama atıldığı anlatılır; deyim bugün de yaşar. Olay kurmacadır.',
    );
    mevsim(
      1,
      'Seyfe’nin donan turnaları',
      'Seyfe gölü bir gecede donmuş. Turnaların ayakları buzda, kanatları havada. Köylüler elinde ılık su, kıyıda sıraya girmiş. En yaşlısı: “Dökerken bir şey söyleyin,” diyor, “yoksa uçmayı unutur.”',
      [
        [
          'Kulağına bir deyiş söyle',
          ['dil', 8],
          { h: 2, o: 1, G: 1 },
          'Çırptı, kalktı. Baharda aynı ezgiyle döndü, bir yerini değiştirmişti. Daha iyiydi.',
          { h: 1, k: 1 },
          'Turna sana “kısa kes” der gibi baktı.',
        ],
        [
          'Buza yat, nefesinle erit',
          { r: -1, h: 3 },
          'Bir çift ayak kadar yer açtın. Turna kalkınca yerinde sen kaldın, seni de köylüler çözdü.',
        ],
      ],
      'koylu,nine',
    );
    mevsim(
      2,
      'Bozkırda bir kilim',
      'Bir gecede bozkır çiçeğe durmuş. Bey atını bağlamış, “kim serdi bunu?” diyor. Teber kadınları kilimlerini yanına sermiş, hangisi ova hangisi dokuma belli değil. Tahsildar kilim vergisi hesaplıyor, ovanın ucu görünmüyor.',
      [
        [
          'Ovanın ucunu bulmaya yolla',
          { tf: -2, k: 1, h: 1 },
          'Gitti, gelincik topladı, kendi de şaştı. Akşam defterinin arasında üçü kurumuştu.',
        ],
        [
          'Çiçeklerin üstünde yuvarlan',
          ['cezbe', 7],
          { h: 3, k: 1 },
          'Kalkınca sırtın kilimdi. Kadınlar motife baktı, örneğini aldılar.',
          { h: 1, r: -1 },
          'Altında kirpi varmış. O da bahara çıkmış.',
        ],
      ],
      'kadin,tahsildar',
    );
    esrar(
      'Babaların suskunluğu',
      'Dergâhın meydan evi. Cür’adan dolaşıyor, kimse konuşmuyor. Bir ara hepiniz aynı anda güldünüz. Hangi söze güldüğünüzü sormaya cesaret eden olmadı.',
      [
        [
          'Sor',
          ['dil', 7],
          { h: 2, y: 1, o: 1 },
          '“Senin soracağına,” dediler. Bu daha komikti.',
          { h: 1, k: 1 },
          'Gülme kesildi. Soru ortada kaldı, süpürgeyle aldılar.',
        ],
        ['Bir daha gül', { h: 2, da: -1 }, 'Bu sefer kazan da güldü. İçi boştu, sesi oradan geliyormuş.'],
      ],
      'abdal,seyh',
    );
    dus(
      'Güvercin kanadı sesi',
      'ruya',
      'Güvercin donu',
      'Gökte bir güvercin, yerde üç doğan. Doğanlar yemin etmiş, güvercin etmemiş. Tam pençe inerken güvercin insan oldu, doğanın boynunu tuttu, sıkmadı. Sana bakıyor: “Şimdi ne yapayım? Sıksam doğan olurum.”',
      [
        ['“Bırak” de', { h: 2, o: 1 }, 'Bıraktı. Doğan uzaklaştı, geri geldi, omzuna kondu. Ağırdı, taşıdı.'],
        [
          'Doğanla konuş',
          ['dil', 8],
          { t: 1, n: 1, h: 1 },
          '“Emir kuluyum,” dedi doğan. “Emri kim verdi?” Düşündü, tüyünü yoldu: altında bir güvercin vardı.',
          { h: 1 },
          '“Ben et yerim,” dedi. Dürüsttü.',
        ],
        [
          'Sen de güvercin ol',
          ['cezbe', 9],
          { h: 3, n: 1 },
          'Yukarıdan bakınca doğanla güvercin aynı gölgeyi yapıyordu.',
          { k: 1, h: 1 },
          'Tavuk oldun. Yine de bir kanattı.',
        ],
      ],
    );
    uyan(
      'Bacanın içi',
      'Bir peri bacasının oyuğunda uyanıyorsun. Duvarda eski bir haç, yanında yeni bir zülfikar, altında bir çocuğun çizdiği keçi. Bir köylü başını uzatıyor: “Hangisini sen yaptın?”',
      [
        ['“Keçiyi”', { k: 1, h: 1, o: 1 }, 'İnandı. Gerçekten sana benziyordu.'],
        [
          'Boş yere bir göz çiz',
          { t: 1, n: 1 },
          'Oyuk artık bakıyordu. Köylü şapkasını çıkardı, neden çıkardığını bilmeden.',
        ],
        ['Oyuğun ağzını taşla ört, dinlen', { r: 1, s: -1 }, 'Bir gün daha kimse seni bulmadı. Keçi bekçilik etti.'],
      ],
    );
    yer(
      1,
      [8, 20, 23],
      'Tuz ağası',
      'Bir ağa tuzun başına oturmuş. Göl vermiş, güneş kurutmuş, ağa satıyor. Köylü: “Aşım tatsız,” diyor. Ağa: “Ağlarsan bedava.” Kadın gerçekten ağlıyor, tencereye.',
      [
        [
          'Köyü göle götür, hepsi kendi tuzunu alsın',
          { o: 3, s: 1 },
          'Ağa bağırdı, sesi tuzluktan geldi. O akşam bütün aşlar biraz fazla tuzluydu, kimse şikâyet etmedi.',
        ],
        [
          'Ağanın tuzuna su dök',
          ['cesaret', 8],
          { g: 2, k: 1, o: 1 },
          'Eridi, göle geri yürüdü. Ağa arkasından baktı, ilk defa ağlayan oydu.',
          { s: 2, k: 1 },
          'Islak tuz daha ağır çekti. Ağa bir de teşekkür etti.',
        ],
        ['Kadının tenceresinden ye', { h: 2, r: 1 }, 'Hayatında yediğin en tuzlu, en doğru aştı.'],
      ],
      'bey,kadin',
    );
    yer(
      2,
      [11, 1],
      'Sağır kalenin nöbetçisi',
      'Kırşehir kalesinde yaşlı bir nöbetçi, yirmi yıldır kapıda. “Neyi bekliyorsun?” diyorsun. “Düşmanı.” “Geldi mi?” “Bilmem,” diyor, “her gün birileri geliyor.” Nöbeti bırakacak kimse bulamamış.',
      [
        [
          'Mızrağını al, bir gün sen bekle',
          { h: 2, G: 2, r: -1 },
          'O gün düğünü varmış torununun, gitti geldi. Kapıdan üç yüz kişi geçti, düşman yoktu.',
        ],
        [
          '“Düşman geldi, içeride oturuyor”',
          ['dil', 8],
          { g: 2, o: 1, is: 1 },
          'Dönüp içeri baktı: bey sofrada. Mızrağın ucunu usulca çevirdi.',
          { s: 2 },
          '“Sus,” dedi, “yirmi birinci yılıma çıkacağım.”',
        ],
        ['Kapıya mızrak yerine süpürge koy', { k: 1, h: 1, A: 1 }, 'Gelen herkes ayağını sildi. Kale biraz ev oldu.'],
      ],
      'asker,ihtiyar',
    );
    yer(
      3,
      [3, 5, 19],
      'Çileden çıkmayan',
      'Çilehanede bir derviş kırk günü doldurmuş, çıkmıyor. Dışarıda pilav hazır, dualar okunmuş. İçeriden sesi geliyor: “Kırk birinci günü merak ettim.”',
      [
        [
          'Yanına gir, otur',
          { h: 3, r: -2 },
          'Kırk ikinci gün sıkıldınız, ikiniz de aynı anda. Güldünüz, çıktınız. Pilav soğumuştu, iyi olmuştu.',
        ],
        [
          '“Pilavı yiyoruz” diye seslen',
          ['dil', 7],
          { r: 2, y: 1 },
          'Önce burnu çıktı. “Nefis,” dedi, hem pilav için hem kendi için.',
          { r: 1, k: 1 },
          '“Afiyet olsun,” dedi. Gerçekten içinden geldi, yutamadınız.',
        ],
        [
          'Deliği taşla ör, bir pencere bırak',
          { t: 2, T: -1 },
          'Pencereden ekmek, haber, bir de kedi girdi. Kırk birinci gün kalabalık oldu.',
        ],
      ],
      'abdal',
    );
  });

  // ANKARA
  D('ankara', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Yarım hırkalar',
      'Kış, tezgâhların yarısı susmuş. Tekkeye dokumacılar sığınmış, her birinin sırtında yarım kalmış bir sof: kolu var, yakası yok. Şeyh herkese bir iplik veriyor: “Herkes yanındakinin eksiğini diksin.” Sana da iğne düştü.',
      [
        [
          'Kendi hırkanı söküp ipliğini ver',
          { r: -2, h: 3, y: 3 },
          'Sen açıldın, on kişi örtündü. Sabaha hepsinin omzunda aynı renk bir dikiş vardı.',
        ],
        ['Önce kendi eksiğini dik', { r: 1, h: -1, y: 1 }, 'Sıcak oldu. Dikiş içeriden kaşındırdı.'],
        [
          'Dikerken bir masal uydur',
          ['dil', 8],
          { h: 1, y: 2, r: 1 },
          'Kör bir terzinin masalıydı. Kimse iğnesini şaşırmadı, kör terzi dışında.',
          { h: 1 },
          'Parmağına battı, masal orada bitti. En doğru yeri orasıydı.',
        ],
      ],
      'usta,kadin',
    );
    dv(
      2,
      'Kırkım gecesi',
      'Bahar. Keçiler kırkılmış, ova çıplak keçilerle dolu, hepsi utanmış gibi. Tekkede yünün üstüne oturmuşsunuz. Bir bezirgân kapıda, peşin parayla gelmiş: “Hepsini alırım,” diyor, “kışın geri satarım.”',
      [
        [
          'Keçilere benzeyin: hepiniz soyunun',
          ['cezbe', 8],
          { h: 4, y: 1, k: 2 },
          'Bezirgân neyi alacağını şaşırdı. Keçiler ilk defa kalabalıktaydı.',
          { h: 1, k: 2 },
          'Bir tek sen soyundun. Keçiler yer açtı.',
        ],
        [
          'Yünü kadınlara dağıt, ortak dokusunlar',
          { o: 3, h: 1, s: 1 },
          'Tezgâhlar o gece hep birden başladı. Bezirgân sesin içinde küçüldü.',
        ],
        [
          'Bezirgâna otur de, bir iplik eğirt',
          { h: 2, t: 1, A: 1 },
          'Beceremedi, bir daha denedi. Sabah parmağı sızlıyordu, fiyatı kendi düşürdü.',
        ],
      ],
      'bezirgan,kadin',
    );
    isyan(
      'Tezgâhların durduğu sabah',
      'Ankara’da bir ses vardı, bin tezgâhın sesi. Bu sabah yok. Şehir kulağını tutmuş, sessizlikten uyanmış. Dokumacılar bedestenin önünde, ellerinde mekikler. Ustabaşı terliyor. “Konuşun,” diyorlar sana, “biz ses çıkarmayı unuttuk.”',
      [
        [
          '“Borç defterini dokuyun”',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Sayfaları şerit şerit kestiler, çözgüye geçirdiler. Çok güzel bir kilim oldu, kimse okuyamadı.',
        ],
        [
          '“Bedestenin kapısını açın”',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Kumaş dokuyana, ekmek acıkana gitti. İki mahalle o gün kira sormadı.',
        ],
        [
          '“Tezgâhın başında ölenleri sayalım”',
          { h: 3, y: 1, t: 1, s: -1 },
          'Birer mekik koydunuz yere. Akşama kadar sürdü. Asker de bir mekik koydu, anasınınmış.',
        ],
      ],
      'usta,sipahi',
    );
    teftis(
      'Mührün mürekkebi',
      'Emin sof toplarına tek tek damga vuruyor. Damgasız kumaş kaçak, damgasız insan da öyle. Elinde mühür, sana yaklaştı: “Kolunu uzat, kayda geçesin.”',
      [
        [
          'Sıcak suyun buharına karış',
          { r: -2, s: -1 },
          'Hamamda kimsenin damgası yoktu. Emin kapıda bekledi, gözlüğü buğulandı.',
        ],
        [
          '“Önce kendi koluna vur, görelim”',
          ['dil', 9],
          { o: 1, y: 1, s: -3 },
          'Vurdu. Silmeye çalıştı, çıkmadı. “Şimdi ikimiz de kumaşız,” dedi, gülümseyecek gibi oldu.',
          { s: 3 },
          'Vurdu, kolunu indirdi, seninkini tuttu.',
        ],
        [
          'Mührü şalgama değil, pilava batır',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Bin top sofun üstünde pirinç taneleri kaldı. Güvercinler o gün bütün vergiyi yedi.',
          { s: 3, feda: 1 },
          'Emin mührü sıcak bastı. Birinizin omzunda kaldı izi, onu da izinden buldular.',
        ],
      ],
      '+usta',
    );
    kadi(
      'Fiyatı olan dava',
      'Ankara kadısının kapısında bir narh levhası: alacak davası şu kadar, miras bu kadar. En altta küçük yazıyla: “Hak, pazarlıksız.” Kadı seni süzüyor: “Sende para yok. Demek ki doğru söyleyeceksin, ne sıkıcı.”',
      [
        [
          '“Hak kaça?” diye pazarlık et',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'İndirdi, indirdi, bedavaya geldi. “Zararına oldu,” dedi. Arkandaki kırk kişi de aynı fiyattan istedi.',
          { s: 2, k: 1 },
          '“Bitti,” dedi, “dün satıldı.”',
        ],
        [
          'Levhayı boynuna as, çarşıyı dolaş',
          ['cesaret', 8],
          { k: 2, g: 1, s: 1, o: 1 },
          'Müşteriler seni kadı sandı. Üç dava gördün, üçü de barıştı.',
          { s: 3, k: 1 },
          'Levha ağırdı. Kaçarken yavaşlattı.',
        ],
        [
          'Tövbeni taksitle öde',
          { s: -3, h: -1, k: -1 },
          'İlk taksitte üzüldün, ikincide alıştın, üçüncüde kadı unuttu.',
        ],
      ],
      '+tuccar',
    );
    mevsim(
      1,
      'Susan tezgâhın kedisi',
      'Tezgâh soğuktan durmuş, çözgü buz tutmuş. Üstünde bir kedi, bembeyaz, bir gözü mavi bir gözü sarı. Usta: “O inmeden dokunmam,” diyor, “iki gözü de başka şey görüyor, belki biri baharı görüyordur.”',
      [
        [
          'Kedinin gözünden bak',
          ['cezbe', 8],
          { h: 3, n: 1 },
          'Mavisinde kar vardı, sarısında aynı kar, ama ılık. İkisi birden bakınca bahara az kalmıştı.',
          { h: 1, k: 1 },
          'Kedi senden önce gözünü kırptı. Kaybettin.',
        ],
        [
          'Tezgâhın altına mangal koy',
          { K: -1, o: 2, G: 1 },
          'Çözgü çözüldü, kedi yayıldı. O kumaşın bir yerinde uzun, sıcak bir leke var, en pahalısı o.',
        ],
      ],
      'usta',
    );
    mevsim(
      2,
      'Yetim oğlak',
      'Kırkım yerinde bir oğlak anasını arıyor. Bütün analar aynı görünüyor, hepsi çıplak. Çoban: “Kokusundan bulur,” diyor, “ama bugün hepsi makas kokuyor.”',
      [
        [
          'Oğlak gibi mele, anayı çağır',
          ['cezbe', 7],
          { h: 2, k: 1, G: 2 },
          'Üç ana geldi. Oğlak üçünü de beğendi.',
          { h: 1, k: 1 },
          'Bir ana geldi, seni yaladı, gitti.',
        ],
        [
          'Bir tutam yünü ona sar',
          { A: 1, h: 1, o: 1 },
          'Yün kokuyu buldu. Çoban kırktığı yünden her keçiye bir tutam bırakmaya başladı.',
        ],
      ],
      'coban',
    );
    esrar(
      'Bezin arkası',
      'Hüseyin Gazi’nin tekkesinde meclis bir perdenin iki yanında. Duman perdeyi geçiyor, ses geçiyor, yalnız yüzler geçmiyor. Öbür taraftan biri senin sesinle konuşuyor.',
      [
        [
          'Perdeyi kaldır',
          ['cesaret', 8],
          { h: 3, k: 1 },
          'Arkada kimse yoktu, minderin çukuru sıcaktı.',
          { h: 1, s: 1 },
          'Perdeyle birlikte kiriş de geldi. Gülmekten kimse kalkamadı.',
        ],
        ['Sesine cevap ver', { h: 2, n: 1 }, 'Sabaha kadar anlaştınız. İlk defa biri seni sözünü kesmeden dinledi.'],
      ],
      'abdal,seyh',
    );
    dus(
      'Mekik gibi gidip gelen bir ses',
      'r_sehir',
      'Gökteki tezgâh',
      'Yıldızların arasında bir tezgâh, başında bir kadın. Geceyi dokuyor, sabah olunca söküyor. “Kırk bin yıldır aynı top,” diyor. “Bitse satarlar, ondan.”',
      [
        ['Yanına otur, mekiği at', { h: 2, o: 1 }, 'Bir sıra dokudun. O gece Ankara’da ay biraz geç battı.'],
        [
          'Bir ilmeği kaçır',
          ['cezbe', 8],
          { h: 2, n: 2 },
          'Delikten sabah göründü. Kadın kızmadı, “oradan bakarlar,” dedi.',
          { h: 1, k: 1 },
          'İlmek kaçtı, bir yıldız da onunla. Dilek tutan oldu.',
        ],
        ['“Kime dokuyorsun?”', { t: 1, h: 1, G: 1 }, '“Üşüyene,” dedi, “herkes gece üşür.”'],
      ],
    );
    uyan(
      'Yün balyası',
      'Bir ağılda, yün balyasının içinde uyanıyorsun. Bir çocuk seni keçi sanıp kırkmaya hazırlanmış, makas havada. Kaşının olmadığını görünce duruyor: “Bunu biri kırkmış.”',
      [
        ['“Evet, dün”', { k: 1, h: 1, o: 1 }, '“İyi kırkmışlar,” dedi. Bu işten anlayan biriydi.'],
        [
          'Makası al, düşü yüne kes',
          { t: 1, n: 1 },
          'Yünden bir ev, bir merdiven, bir de çıkmayan kapı kestin. Çocuk kapıyı açtı.',
        ],
        [
          'Balyaya geri göm başını',
          { r: 1, s: -1 },
          'O balya öğlene Halep yolundaydı. Sen inmeyi son anda akıl ettin.',
        ],
      ],
    );
    yer(
      1,
      [13, 3, 20],
      'Akköprü’nün iki yakası',
      'Köprünün bir başında bac memuru, öbür başında başka bir bac memuru. Ortada bir köylü kalmış, eşeğiyle. İki taraf da “çıkış parası” istiyor. Üç gündür orada, eşek sakin.',
      [
        [
          'Köprünün ortasında bir han aç',
          ['dil', 8],
          { o: 2, r: 2, k: 1 },
          'Sen çorba kaynattın, köylü eşeği gezdirdi. Dördüncü gün memurlar da yemeğe geldi, kendilerine bac ödediler.',
          { s: 2 },
          'İki memur birleşti. Bu kadar iyi anlaştıklarını kimse görmemişti.',
        ],
        [
          'Köylüyü ve eşeği suya indir',
          ['cesaret', 8],
          { g: 1, o: 2, h: 1 },
          'Eşek yüzmeyi biliyormuş, üç gündür söylememiş.',
          { r: -2, o: 1 },
          'Üçünüz de ıslandınız, ama bedava.',
        ],
        ['Bacı üçünüz için de öde', { A: -2, G: 2, s: -1 }, 'Memur makbuza “üç eşek” yazdı. Düzelttirmediniz.'],
      ],
      'tahsildar,koylu',
    );
    yer(
      2,
      [14, 16, 9],
      'Kendini satan at',
      'At pazarında cambaz atını övüyor: “Rüzgâr!” At dişlerini gösteriyor, topallıyor, bir daha gösteriyor. Alıcı kararsız. At sana bakıp gözünü kırptı, yemin edebilirsin.',
      [
        [
          'Atın kulağına “kaç yaşındasın?” de',
          ['cezbe', 7],
          { h: 2, k: 2, o: 1 },
          'Yirmi yedi kere yere vurdu. Pazar gülmekten dağıldı, at da cambaz da eve döndü, ikisi de rahatlamış.',
          { k: 1 },
          'At cevap vermedi. Cambaz verdi: “Dört.”',
        ],
        [
          'Alıcıya topal ayağı göster',
          { o: 1, G: 1, s: -1 },
          'Alıcı yine de aldı: “Ben de topalım,” dedi. Uzaktan bakınca düzgün yürüyorlardı.',
        ],
        [
          'Bir turluğuna sen al, ovaya sal',
          { A: -3, h: 3 },
          'Durdu, inanmadı, sonra koştu. Gerçekten rüzgârmış, müşteri görünce topallıyormuş.',
        ],
      ],
      'tuccar',
    );
    yer(
      3,
      [1, 7, 22],
      'Çamın içindeki saat',
      'Oduncular bir çam devirmiş, halkalarını sayıyorlar. “Bu kıtlık yılı, ince. Bu bolluk. Burada bir yangın.” En dıştaki halkaya gelince susmuşlar: çok ince.',
      [
        [
          'Bir halka da sen ekle: parmağınla çiz',
          { h: 2, n: 1 },
          'Geniş çizdin. “Gelecek yıl,” dedin. Oduncular kütüğü satmadı, sakladı.',
        ],
        [
          'Yangın halkasını sor',
          ['dil', 8],
          { g: 1, h: 1, o: 1 },
          'Bir ihtiyar anlattı: “Yakan devletmiş, söndüren biziz.” Daha önce kimse sormamıştı.',
          { h: 1 },
          '“Eski iş,” dediler, balta bilediler.',
        ],
        [
          'Keresteyi yetim eve taşıt',
          { K: 2, G: 1, r: -1 },
          'Evin kirişinde kıtlık da vardı, bolluk da. Dengede durdu.',
        ],
      ],
      'oduncu,ihtiyar',
    );
  });

  // SEYİTGAZİ
  D('seyitgazi', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Son odun',
      'Dergâhta odun sayılıyor: üç gün için yedi kütük. Yedincisi eski bir çerağ sehpası, üstünde bin yılın mumu birikmiş. Kapıda yeni gelen on abdal, dişleri birbirine vuruyor. Meydancı kütüğe bakıyor, sonra sana.',
      [
        [
          'Asanı da ateşe at',
          { r: -2, h: 3, y: 3 },
          'Asa yanarken yürüdüğün bütün yolları anlattı. On abdal ısındı, onlar da asalarını attı. Bahara hepiniz yaya kaldınız, daha yakın yürüdünüz.',
        ],
        [
          'Kütüğü sakla, yarına kalsın',
          { r: 1, h: -1, y: 1 },
          'Yarın geldi. Kütük aynı kütüktü, on abdalın ikisi gitmişti.',
        ],
        [
          '“Isınalım”: güreş tuttur',
          ['cesaret', 8],
          { h: 2, y: 2, k: 1 },
          'Gece yarısı kapıyı açmak zorunda kaldınız, içerisi hamam gibiydi.',
          { h: 1, r: -1 },
          'Yenildin, ama terlemiştin.',
        ],
      ],
      'abdal,nefirci',
    );
    dv(
      2,
      'Yola çıkan üç yüz',
      'Bahar. Üç yüz abdal kapıda, her biri başka yola. Nefirler deneniyor, davullar gerilmiş, bir ayı esniyor. Dede herkese bir söz veriyor, güze kadar taşısınlar diye. Sana gelince duruyor: “Senin sözünü unuttum. Sen bana bir söz ver.”',
      [
        [
          '“Güzün bir eksik gelmeyelim”',
          { h: 2, y: 2, o: 1 },
          'Üç yüz ağız tekrar etti. Tutulması imkânsız bir sözdü, hepsi bunu bilerek verdi.',
        ],
        [
          'Söz verme, nefiri üfle',
          ['cezbe', 8],
          { h: 4, k: 1 },
          'Uzun üfledin. Dede başını salladı: “Bunu taşırım.”',
          { h: 1, k: 1 },
          'Ayı cevap verdi. Dede onunkini aldı.',
        ],
        [
          '“Yuf olsun yolu kapayana!”',
          { g: 3, s: 1, y: 1 },
          'Üç yüz boru birden. Karacahisar’da kadı fincanını düşürdü, kahvesizdi, çorbaydı.',
        ],
      ],
      'seyh,nefirci',
      'Baharda dağılan, güzde Seyyid Gazi’de toplanan abdalları dönemin yazarları anlatır. Konuşmalar kurmacadır.',
    );
    isyan(
      'Nefir gecesi',
      'Bir abdalı yolda kırbaçlamışlar. Haber dergâha varınca kimse bağırmadı. Biri nefirini duvardan aldı, sonra biri daha. Şimdi yüz nefir Karacahisar’a bakıyor, dudakta, nefes tutulmuş. Köylüler de gelmiş, elleri boş. İşareti senden bekliyorlar.',
      [
        [
          'Üfle: defter yerinden oynasın',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Yüz nefir birden. Defterler raftan düştü, düştükleri yerde mangal vardı.',
        ],
        [
          'Üfle: kilitler açılsın',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Bekçi kulağını tutarken anahtar elinden kaydı. Köylünün boş eli dolu döndü.',
        ],
        [
          'Üfleme, kırbaçlananı arayın',
          { h: 3, y: 1, t: 1, s: -1 },
          'Bir hendekte buldunuz. “Sesinizi duymadım,” dedi, “nefesinizi duydum.”',
        ],
      ],
      'nefirci,koylu',
    );
    teftis(
      'Işık teftişi',
      'Bu teftişin defteri kalın: “Işık taifesi, namaz bilen, bilmeyen.” Emin iki sütun açmış. Abdallar sıraya girmiş, sırası gelen öbür sütuna atlıyor. Kâtibin alnı terli.',
      [
        [
          'Üryan Baba’nın kapısız odasına gir',
          { r: -2, s: -1 },
          'Kapısı yoktu ki çalsınlar. Emin duvarın çevresini üç kere dolandı, tavaf gibi oldu, canı sıkıldı.',
        ],
        [
          '“Üçüncü sütunu aç: bilmediğini bilen”',
          ['dil', 9],
          { o: 1, h: 1, s: -3 },
          'Açtı, ilk satıra kendi adını yazdı, sonra bizi de altına sığdırdı.',
          { s: 3 },
          'Açtı. Başlığını “firari” koydu.',
        ],
        [
          'Herkes aynı anda nefir üflesin',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Mürekkep hokkadan sıçradı, iki sütun birleşti. Ortada büyük, siyah, güzel bir kuş oldu.',
          { s: 3, feda: 1 },
          'Ses büyüktü, uzaktaki bölüğü de çağırdı.',
        ],
      ],
      '+abdal',
      'XVI. yüzyılda Seyyid Gazi ışıkları hakkında soruşturma ve baskılar olduğunu dönemin belgeleri gösterir. Bu sahne kurmacadır.',
    );
    kadi(
      'Arzı çok kadı',
      'Karacahisar kadısı İstanbul’a yetmiş arz yazmış, hepsi ışıklardan şikâyet. Cevap gelmemiş. Yetmiş birinciyi yazarken seni getirdiler. “Bakalım,” diyor, “neyi eksik yazmışım?”',
      [
        [
          'Dinle, yanlışlarını düzelt',
          ['dil', 8],
          { h: 2, t: 1, s: -2 },
          '“Kudüm iki tane, bir değil,” dedin. “Haa,” dedi. Arz, dergâhın en güzel tarifi oldu. Yollamadı, sakladı.',
          { s: 2, k: 1 },
          'Her düzelttiğin bir suç daha oldu.',
        ],
        [
          'Yetmiş arzı üst üste koy, üstünde sema dön',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          '“Yetmiş bir,” dedi kadı yavaşça, kalemi bıraktı, seyretti.',
          { s: 3, k: 1 },
          'Kaydın. Yetmiş arz odaya yayıldı, hepsini bir daha okumaya başladı.',
        ],
        [
          'Boynunu bük, üç gün mescit süpür',
          { s: -3, h: -1, k: -1 },
          'Süpürgenin sesi kudüme benziyordu. Kimse fark etmedi, sen ettin.',
        ],
      ],
      '+molla',
    );
    mevsim(
      1,
      'Buhardaki köy',
      'Ilıcanın başında kar yok. Çevrede ne kadar yoksul, sakat, yorgun varsa sıcak taşa oturmuş. Hamamcı parayla sokuyor, dışarıdaki buhara karışamıyor. “Buharın sahibi kim?” diye tartışıyorlar, sıcak sıcak.',
      [
        [
          'Hamamın kapısını buhara aç',
          ['cesaret', 7],
          { o: 2, G: 2, s: 1 },
          'Köy bir anda görünmez oldu. Hamamcı parayı kimden alacağını seçemedi.',
          { s: 1, h: 1 },
          'Kapı şişmiş, açılmadı. Omzun açıldı.',
        ],
        [
          'Sen de otur, taşın sıcağına inan',
          { h: 2, r: 1, da: -1 },
          'Yanındaki sakat, “ayağım düşümde yürüyor,” dedi. Seninki de.',
        ],
      ],
      'ihtiyar,koylu',
    );
    mevsim(
      2,
      'Lületaşı',
      'Kuyudan beyaz, hafif bir taş çıkmış. Suya koyuyorlar, yüzüyor. İşçi: “Denizin köpüğüymüş,” diyor, “burada ne işi varsa.” Ağa taşı tartıyor, tartı kıpırdamıyor. Taş o kadar hafif.',
      [
        [
          '“Demek ki borç yok”',
          ['dil', 8],
          { o: 2, A: 1 },
          'Tartı sıfırı gösterdi. Ağa tartıya vurdu, tartı ona da sıfır gösterdi.',
          { s: 1, o: 1 },
          'Ağa parmağıyla bastı. Taş ağırlaştı, herkes gördü, kimse söylemedi.',
        ],
        [
          'Taştan bir yüz yont, kaşsız',
          { h: 2, T: 1, k: 1 },
          'İşçiler gülümsedi. Yüz de gülümsedi, sen öyle yontmamıştın.',
        ],
      ],
      'koylu,usta',
      'Eskişehir çevresinde çıkan lületaşı, hafifliğiyle suda yüzebilen beyaz bir taştır. Kişiler kurmacadır.',
    );
    esrar(
      'Üç yüz nefes',
      'Işıkların ocağında meclis büyük, cür’adan küçük. Sana gelinceye kadar bitecek gibi. Herkes bir nefes çekip yarısını yanındakine üflüyor. Sıra yaklaşıyor.',
      [
        [
          'Gelen yarım nefesi al, sen de yarısını ver',
          { h: 3, o: 1 },
          'İçinde iki yüz doksan dokuz kişinin nefesi vardı. Bir tek seninki yoktu, rahatladın.',
        ],
        [
          'Tut, bırakma',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Bir an bütün meclis senin göğsündeydi. Sonra hepsini geri saldın, kimse eksilmemişti.',
          { h: 1, r: -1, k: 1 },
          'Öksürdün. Çerağ söndü, üç yüz kişi güldü, karanlık ısındı.',
        ],
      ],
      'abdal,nefirci',
    );
    dus(
      'Kulağı kapıya dayalı biri',
      'r_sehir',
      'Kralın berberi',
      'Bir kuyunun başında bir berber, içine fısıldıyor. Kral Midas’ın kulaklarını gören bir tek o. “Söylemezsem patlarım,” diyor, “söylersem asılırım.” Kuyunun dibinden kamış bitmiş, kulak kesilmiş.',
      [
        [
          'Kamıştan nefir yap, üfle',
          { g: 1, h: 2, is: 1 },
          '“Kralın kulakları uzun!” Bütün Frigya duydu. Kral da duydu, en iyi o duydu zaten.',
        ],
        [
          'Kuyuya kendi sırrını söyle',
          ['cezbe', 8],
          { h: 3, n: 1 },
          'Uzun sürdü. Berber sırtını sıvazladı: “Seninki daha beter.”',
          { h: 1 },
          'Aklına sır gelmedi. Kuyu bekledi.',
        ],
        [
          'Krala git: “Uzun kulak iyi dinler”',
          ['dil', 8],
          { t: 1, o: 2 },
          'Tacını çıkardı, kulakları doğruldu. O gün ilk defa bir şikâyeti sonuna kadar dinledi.',
          { k: 1, h: 1 },
          '“Ne dedin?” dedi. Duymazdan geldi, o kulaklarla.',
        ],
      ],
    );
    uyan(
      'Haşhaş tarlası',
      'Beyaz çiçeklerin arasında uyanıyorsun. Arı bile yavaş uçuyor. Yanında bir ihtiyar oturmuş, bekliyor: “Burada uyuyan ya bir saat uyur,” diyor, “ya bir ömür. Hangisi oldu?”',
      [
        ['“İkisi de”', { h: 2 }, '“İyi,” dedi, “ben de öyle uyanmıştım.” Senden gençti.'],
        ['Düşü tarlaya anlat', { t: 1, n: 1 }, 'Çiçekler sallandı. Rüzgâr yoktu.'],
        [
          'Kalk, toplayanlara su taşı',
          { o: 1, G: 1, r: 1 },
          'Su uyandırdı onları. Biri türkü tuttu, tarla biraz sinirlendi.',
        ],
      ],
    );
    yer(
      1,
      [5, 8, 7],
      'Kayadan bakan koltuk',
      'Frig vadisinde kayaya oyulmuş bir taht, boş. Çobanlar üstüne oturmaz, “sahibi gelir,” derler. İki bin yıldır gelmemiş. Bir keçi orada geviş getiriyor, gayet rahat.',
      [
        [
          'Keçiye arzuhal ver',
          ['dil', 7],
          { k: 1, h: 2, o: 1 },
          'Dinledi, kâğıdı yedi. Çobanlar bunu kabul saydı, o yıl otlak kirası istemediler.',
          { k: 1, h: 1 },
          'Keçi başını çevirdi. Bütün sultanlar gibi.',
        ],
        ['Tahta sırtını dayayıp yere otur', { h: 2, n: 1 }, 'Gölgesi iyiymiş. Bir taht için bundan iyisi yok.'],
        ['Tahtı yont, yalak yap', { T: 2, o: 1, g: 1 }, 'Sürü içti. Taht ilk defa birini doyurdu.'],
      ],
      'coban',
    );
    yer(
      2,
      [11, 14, 10],
      'Yeşili tutmayan çini',
      'Çinici tabağı fırından çıkarıyor: çatlak. Bir daha: çatlak. “Sarayın siparişi,” diyor, “kusursuz istiyorlar.” Arkasında çatlak tabaklardan bir dağ. Çocuklar onlardan yiyor.',
      [
        [
          'Saraya çatlağı yolla: “Işık buradan girer”',
          ['dil', 8],
          { t: 1, k: 1, o: 1, A: 2 },
          'Bir vezir beğenmiş. Şimdi çatlak istiyorlar, usta kusursuz yapıyor, inadına.',
          { s: 2 },
          'Tabak geri geldi, içinde bir ceza kâğıdı.',
        ],
        [
          'Bir tabağa parmak izini bas, fırına ver',
          { h: 2, G: 1 },
          'İzin yeşil kaldı. Usta aradığı yeşili orada buldu.',
        ],
        ['Çocuklarla çatlaktan ye', { r: 2, h: 1 }, 'Çorba sızdı, hızlı yediniz. Çok güldünüz.'],
      ],
      'usta,cocuk',
    );
    yer(
      3,
      [12, 17, 13],
      'Porsuk’un öğle uykusu',
      'Irmak o kadar yavaş ki değirmenci dolabı eliyle itiyor. “Akıyor mu bu?” diyorsun. “Akıyor da,” diyor, “acelesi yok. Un isteyen acele.” Un isteyen arkada, asker, elinde ferman.',
      [
        [
          'Fermanı suya bırak: “Yetişirsen götür”',
          { k: 1, s: 1, g: 1, h: 1 },
          'Kâğıt yarım saat aynı yerde durdu. Asker de başında bekledi, uyuyakaldı.',
        ],
        [
          'Dolabı sen it, köyün ununu önce öğüt',
          ['cesaret', 7],
          { o: 2, r: 1, s: 1 },
          'Asker uyanınca un bitmişti, ırmak hâlâ oradaydı.',
          { r: -1, o: 1 },
          'Kolun çıktı, un çıkmadı.',
        ],
        ['Suya uzan, onun hızıyla git', { h: 3, r: -1 }, 'Akşama kadar kırk adım gittin. Hayatının en uzun yoluydu.'],
      ],
      'usta,asker',
    );
  });

  // DERSİM
  D('dersim', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Hızır lokması',
      'Ocakta üç gün oruç tutulmuş, bugün lokma var. Kavrulmuş un, bir testi su. Pir bir tabağı boş bırakıp kapının yanına koyuyor: “Bu, yolda olanın.” Dışarıda tipi. Herkes tabağa bakıyor, kimse sayının bir fazla olduğunu söylemiyor.',
      [
        [
          'Payını boş tabağa koy',
          { r: -2, h: 3, y: 3 },
          'Kapı vuruldu. Gelen, atını kaybetmiş bir yolcuydu. Belki. Tabağı bitirdi, sabaha izi yoktu.',
        ],
        [
          'Kendi payını ye, sus',
          { r: 1, h: -1, y: 1 },
          'Un boğazında durdu. Testiyi uzattılar, yine kimse bir şey demedi.',
        ],
        [
          '“Yolda olan benim” diye türkü tut',
          ['dil', 8],
          { h: 1, y: 2, r: 1 },
          'Kendi dillerinden karşılık verdiler. Kelimeler başka, yol aynıydı.',
          { h: 1 },
          'Sesin tipiye karıştı. Tipi daha iyi söylüyordu.',
        ],
      ],
      'seyh,kadin',
      'Hızır orucu ve lokması kışın tutulan, Dersim’de çok güçlü yaşayan bir Alevi geleneğidir. Kişiler kurmacadır.',
    );
    dv(
      2,
      'Taşan su, duran köprü',
      'Munzur taşmış, köprü gitmiş. Bir yakada pir, öbür yakada talipleri kalmış. Cem kurulacak ama su ortada, köpüre köpüre. İki yaka da bir ağızdan başlamış, ses suyun üstünde buluşuyor.',
      [
        [
          'Suyun ortasındaki kayaya çık, orada dön',
          ['cezbe', 8],
          { h: 4, y: 1, k: 1 },
          'İki yakanın ortasında bir tek sen vardın. Su seni dolandı, eteğini ıslatmadı.',
          { h: 1, r: -2 },
          'Kaya kaygandı. Seni iki yaka birden çekti, ip cemin ipi oldu.',
        ],
        [
          'Meşeden yeni köprü atın',
          { o: 2, K: 1, G: 1 },
          'Pir geçti, sonra herkes geçti, sonra köprünün ortasında kaldınız. Cem orada oldu.',
        ],
        [
          'Askerin geçeceği yeri de su alsın',
          { g: 3, s: 1, is: 1 },
          'İki taşı oynattınız, su aşağı ovaya yürüdü. Beyin yolu bahar boyu göl kaldı.',
        ],
      ],
      'seyh,koylu',
    );
    isyan(
      'Dağdan dağa ateş',
      'Bir tepede ateş yandı. Sonra karşısındakinde. Sonra bir daha, bir daha. Kimse kimin başlattığını bilmiyor, bir tek ne dediği belli: “Bey geliyor.” Obalar toplanmış, çocuklar sırtlarda. Bir ihtiyar sana dönüyor: “Üç yol var, üçü de karlı.”',
      [
        [
          'Aşağı in: vergi defterini yakın',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Defter meşe közünde yandı. Bey ertesi gün dağa baktı, dağ ona baktı. Söyleyecek bir şey bulamadılar.',
        ],
        [
          'Beyin zahiresini geçitte paylaşın',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Katırlar yolu biliyordu, köylere kendileri saptı. Herkes komşusunun çuvalını taşıdı.',
        ],
        [
          'Yukarı çık: çocukları mağaraya taşıyın',
          { h: 3, y: 1, t: 1, s: -1 },
          'Sayarak girdiniz, sayarak çıktınız. Sayı tutunca ihtiyar oturdu, ilk defa.',
        ],
      ],
      'ihtiyar,kadin',
    );
    teftis(
      'Dağa çıkamayan defter',
      'Emin Pertek’ten öteye geçemiyor. Katır yürümüyor, yol karın altında. Bir taşın üstüne oturmuş, uzaktan dağa bağırıyor: “Kaç hanesiniz?” Dağ cevap veriyor: “…sınız? …nız?” Kâtip duyduğunu yazıyor.',
      [
        [
          'Kar geçidinden dolan',
          { r: -2, s: -1 },
          'Çığın eteğinden geçtiniz, fısıldayarak. Emin hâlâ bağırıyordu, çığ onu da düşünüyordu.',
        ],
        [
          'Aşağı in, elinden tut, bir haneye götür',
          ['dil', 9],
          { o: 1, y: 1, s: -3 },
          'Bir haneydi, içinde kırk kişi oturuyordu. “Bir hane,” yazdı. Doğruydu.',
          { s: 3 },
          'Yolu öğrendi. Bu kötüydü.',
        ],
        [
          'Dağın yerine sen cevap ver',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          '“Binlerceyiz!” Yankı çoğalttı. Emin katırı çevirdi, katır buna hazırdı.',
          { s: 3, feda: 1 },
          'Yankı seni ele verdi, nereden geldiğini de söyledi. Birinizi inerken tuttular.',
        ],
      ],
      '+',
    );
    kadi(
      'Tercümanlı mahkeme',
      'Mazgirt kadısı Osmanlıca soruyor, köylü Kırmancki cevap veriyor, tercüman ikisini de anlamıyor, utancından uyduruyor. Üç yıldır böyle, kimse şikâyet etmemiş. Şimdi seni çağırdılar: “Sen hangi dildensin?”',
      [
        [
          '“Çevir de duyalım” de, tercümana göz kırp',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'Tercüman: “Bu adam masumdur, efendim, kadı da yorgundur,” dedi. Kadı ağladı. İlk doğru çeviriydi.',
          { s: 2, k: 1 },
          'Tercüman korktu, sözünü olduğu gibi çevirdi.',
        ],
        [
          'Keçi gibi mele',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          'Bir tek köylü güldü, sonra kadı. O gün ikisi ilk defa aynı şeyi anladı.',
          { s: 2, k: 1 },
          '“Bunu da çevir,” dedi kadı.',
        ],
        ['Sus, başını eğ', { s: -3, h: -1, k: -1 }, 'Suskunluğun üç dilde de aynıydı. Kâtip bir satır boş bıraktı.'],
      ],
      '+koylu',
    );
    mevsim(
      1,
      'Gağan gecesi',
      'Yılın dönümü. Bir ihtiyar keçi postu giymiş, yüzü unlu, yanında gelin kılığında bir delikanlı. Kapı kapı dolaşıp ceviz, un, kavurma topluyorlar. İhtiyar yere düşüp ölüyor, gelin ağlıyor, ceviz verince diriliyor. Bu kapıda ceviz yok.',
      [
        [
          'Sen de yanına düş, öl',
          ['cezbe', 7],
          { h: 3, k: 1, G: 1 },
          'İkiniz de dirilmediniz. Ev sahibi bir hikâye verdi ceviz yerine. Kabul ettiniz, kalktınız.',
          { h: 1, r: -1 },
          'Kar soğuktu, erken dirildin. Güldüler.',
        ],
        [
          'Heybendeki cevizi gizlice ev sahibine ver',
          { r: -1, o: 2, h: 1 },
          '“Buldum!” dedi. Çocuklar evin ilk defa bir şey verdiğini gördü.',
        ],
      ],
      'ihtiyar,genc',
      'Gağan, Dersim’de yılın dönümünde kutlanan bir gelenektir; ihtiyar ile gelin oyunu ve kapı kapı toplama onun parçasıdır. Kişiler kurmacadır.',
    );
    mevsim(
      2,
      'Çığın bıraktığı ayakkabı',
      'Kar çekilirken bir ayakkabı çıkmış, tek. Köyün ortasına koymuşlar. Herkes kışın kimi kaybettiğini sayıyor. Ayakkabı kimseninkine uymuyor, kimse de kaldıramıyor.',
      [
        [
          'Yanına kendi ayakkabını bırak',
          { h: 3, G: 1, r: -1 },
          'Çift oldu. O yıl geçitten geçen her yolcu orada durdu, biri çorap bıraktı.',
        ],
        [
          'Sahibini aramaya çık',
          ['cesaret', 8],
          { h: 1, o: 2, y: 1 },
          'Üç köy öteden topallayarak geliyordu, o da ayakkabısını arıyormuş. Köy üç gün düğün yaptı.',
          { r: -2, h: 1 },
          'Bulamadın. Ama aradığını duydular, bu da bir şeydi.',
        ],
      ],
      'koylu,kadin',
    );
    esrar(
      'Meşenin közü',
      'Meclis bir mağarada, ateş meşeden. Duman yukarı çıkıp kayada bir delikten gökyüzüne karışıyor. Delikten yıldız görünüyor, hep aynı yıldız, sizi izliyor gibi.',
      [
        [
          'Yıldıza da yer açın',
          { h: 3, y: 1 },
          'Halkayı genişlettiniz. Biraz sonra delik karanlıktı, içerisi aydınlık.',
        ],
        [
          'Dumanla beraber yukarı çık',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Kendini aşağıda gördün, küçük, ısınan bir şey. Sevdin.',
          { h: 1, k: 1 },
          'Başın kayaya değdi. Kaya “hû” dedi, ya da sen.',
        ],
      ],
      'abdal,ihtiyar',
    );
    dus(
      'Akan süt sesi',
      'r_av',
      'Dökülen kırk damla',
      'Bir çoban koşuyor, elinde bir bakraç süt. Arkasından bütün köy: “Dur, sende bir şey var!” Çoban utanıyor, kaçıyor, süt dökülüyor. Her damladan bir pınar çıkıyor. Koşarken senin yanından geçti, bakracı uzattı.',
      [
        [
          'Bakracı al, sen koş',
          { h: 2, n: 2 },
          'Arkana bakmadan koştun. Her damlada ayağının altı ıslandı, sonra yeşerdi.',
        ],
        [
          'Köyün önüne dur: “Bırakın utansın”',
          ['dil', 8],
          { o: 2, h: 1 },
          'Durdular. Kimsenin gelip elini öpmediği tek ermiş o oldu, en rahatı da.',
          { h: 1, k: 1 },
          'Bu sefer senin elini öptüler. Sen de kaçtın.',
        ],
        ['Bir damlayı avucunda tut', { r: 2, h: 1 }, 'Uyanınca avucun ıslaktı. Tadı süt değildi, su da değildi.'],
      ],
    );
    uyan(
      'Mağara ağzı',
      'Bir mağaranın ağzında uyanıyorsun. Üstüne biri keçe örtmüş, yanına sıcak ekmek koymuş. Kimse yok. Karda gelen iz var, giden iz yok.',
      [
        ['Ekmeği böl, yarısını bırak', { o: 1, h: 1, G: 1 }, 'Uzaklaşınca dönüp baktın. Yarısı yoktu.'],
        ['Düşü kayaya çiz', { t: 1, n: 1 }, 'Altında daha eski bir düş vardı. İkisi iyi durdu yan yana.'],
        ['Keçeyi omzuna al, yürü', { s: -1, r: 1 }, 'Bir gün boyunca kim örttüğünü düşündün. Yakıştı sana bu soru.'],
      ],
    );
    yer(
      1,
      [1, 22, 21],
      'Dut pekmezinin terazisi',
      'Pazarda bir kadın pekmez satıyor, ölçüsü yok. Alan bir parmak batırıp yalıyor, yüzüne bakıyorlar, yüzü kadar para veriyor. Beyin kâhyası gelmiş, sirke içmiş gibi bir yüzle on testi istiyor.',
      [
        [
          'Kâhyaya bir parmak uzat',
          ['dil', 8],
          { o: 2, h: 1, A: 1 },
          'Yaladı, yüzü çocuk oldu. O yüzün fiyatı yüksekti, ödedi.',
          { s: 1, h: 1 },
          'Yaladı, yüzünü bozmadı. İçinden bozulduğunu herkes gördü.',
        ],
        [
          'Sen tat, bütün yüzünle',
          { r: 1, h: 2, k: 1 },
          'Kaşın yoktu ama anladılar. Kadın “bu kadarına bozukluğum yok,” dedi.',
        ],
        ['Testileri köyün yoluna diz', { o: 2, s: 1, G: 1 }, 'Kâhya on birinci testiyi ararken onu da içmişlerdi.'],
      ],
      'kadin,kahya',
    );
    yer(
      2,
      [4, 10, 18, 23],
      'Kapısını kilitlemeyen',
      'Bu köyde kapıda kilit yok. Bir yolcu şaşırmış, “çalarlar,” diyor. Ev sahibi: “Çaldılar,” diyor. “Kilidi.” Beyin adamı köye kilit satmaya gelmiş, kimseye derdini anlatamıyor.',
      [
        [
          '“Kapıya değil, defterine tak”',
          ['dil', 8],
          { k: 1, o: 2, tf: -1 },
          'Taktı, anahtarı kaybetti. Köy bütün gün ciddi ciddi aradı.',
          { s: 1, o: 1 },
          '“Bu olabilir,” dedi, not aldı.',
        ],
        [
          'Bir kilit al, çocuklara oyuncak ver',
          { A: -1, h: 1, G: 2 },
          'Açtılar, kapadılar, açtılar. Akşama yalnız açılıyordu.',
        ],
        [
          'Gece her evde biraz otur',
          { h: 2, r: 1, y: 1 },
          'Dokuz evde dokuz çorba içtin. Onuncusunda uyudun, kimse “sen kimsin” demedi.',
        ],
      ],
      'koylu,tuccar',
    );
    yer(
      3,
      [12, 16, 17, 9],
      'Ağaçtan izin',
      'Bir meşenin dallarına bezler bağlanmış, dibinde bir balta duruyor. Oduncu üç gündür karşısında: kış geliyor, çocuk üşüyor, ağaç da ziyaret. “Kessem çarpılırım,” diyor, “kesmesem donarız.”',
      [
        [
          'Ağaca sor, kulağını daya',
          ['cezbe', 8],
          { h: 2, K: 2, G: 1 },
          'Kuru bir dal kendiliğinden düştü. Sonra bir tane daha. Oduncu baltayı orada bıraktı.',
          { h: 1, r: -1 },
          'İçinden bir ağaçkakan çıktı. O da ağaca sormuş.',
        ],
        [
          'Köyden birer odun toplayın',
          { o: 3, r: -1 },
          'Kırk evden kırk odun. Oduncu ilk defa yakmaya kıyamadı, sonra kıydı.',
        ],
        [
          'Kendi bezini de bağla',
          { h: 2, n: 1 },
          'Rüzgârda seninki de diğerleri gibi salladı. Ne dilediğini unuttun, ağaç unutmadı.',
        ],
      ],
      'oduncu',
    );
  });

  // ELMALI
  D('elmali', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Damlayan dam',
      'Abdal Musa’nın tekkesinde yağmur içeride de yağıyor. Kırk tas dizilmiş, her biri başka ses veriyor. Dervişler önce söylenmiş, sonra dinlemeye başlamış. Aşın içine de damlıyor, aş çoğalıyor.',
      [
        [
          'Heybeni ortaya, tasını damlanın altına koy',
          { r: -2, h: 3, y: 3 },
          'Senin tasınla ezgi tamamlandı. Sabaha kadar yağmur çaldı, siz söylediniz. Dam bir daha onarılmadı, bile bile.',
        ],
        ['Kuru köşeyi kap', { r: 1, h: -1, y: 1 }, 'Kuruydu, sessizdi. Ezgi öbür köşedeydi.'],
        [
          'Dama çık, bulutla konuş',
          ['cezbe', 8],
          { h: 2, y: 1, k: 1 },
          '“Biraz da denize,” dedin. Gerçekten çekildi. Kırk tas birden sustu, herkes sana küstü.',
          { h: 1, r: -1 },
          'Dama çıktın, damdan indin. Aynı delikten.',
        ],
      ],
      'abdal,ihtiyar',
    );
    dv(
      2,
      'Geyikli sofra',
      'Yaz. Tekkenin avlusuna bir geyik girmiş, böğründe bir ok. Avcısı arkasından gelmiş, bey oğlu, terli. “O benim,” diyor. Dede geyiğe su veriyor, bey oğluna da. İkisi aynı tastan içiyor, ikisi de titriyor.',
      [
        [
          'Oku çıkar, kendi koynuna sok',
          ['cezbe', 8],
          { h: 4, y: 1, k: 1 },
          'Bey oğlu kendi okunu senin koynunda tanıdı. Yayını kapıya astı, inmedi, gitmedi.',
          { h: 1, s: 1 },
          'Ok derindeydi. Üçünüz beraber çıkardınız, elleriniz birbirine karıştı.',
        ],
        ['“Tuzu olan otursun” de, sofra kur', { o: 2, h: 2 }, 'Geyik otla, bey oğlu ekmekle oturdu. Tuz ortadaydı.'],
        [
          'Bey oğlunu yayan yolla',
          { g: 3, y: 1, s: 1 },
          'Atını geyiğe bıraktınız. Bir ay dağda bir geyik, bir at, yan yana görüldü.',
        ],
      ],
      'seyh,genc',
      'Kaygusuz Abdal’ın bir bey oğluyken vurduğu geyiğin peşinden Abdal Musa’nın dergâhına vardığı ve okun şeyhin koynundan çıktığı anlatılır. Sahne buradan esinlendi.',
    );
    isyan(
      'Külün altındaki',
      'Teke’de yaşlılar “kızılbaş yılı” deyince susar. Bu gece susmadılar. Tahtacılar ormandan, balıkçılar kıyıdan, yörükler yayladan geldi. Birinin elinde eski bir sancak, yarısı yanık. “Bunu tutacak el arıyoruz,” diyorlar. “Ya da gömecek.”',
      [
        [
          'Tut: sürgün defterine yürüyün',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Defter yandı, adlar duman oldu. Gemi o ay iskeleden boş kalktı.',
        ],
        [
          'Bez yap: ambardan çuval taşıyın',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Yanık sancaktan on çuval ağzı bağlandı. Hiç bu kadar işe yaramamıştı.',
        ],
        [
          'Yaralının altına ser',
          { h: 3, y: 1, t: 1, s: -1 },
          'Yirmi yıl önceki kanın üstüne yenisi değdi. Yaralı sabaha yaşadı, sancak onundu.',
        ],
      ],
      'oduncu,koylu',
      'Şahkulu ayaklanması 1511’de Teke yöresinde başladı. Ardından bölgeden Mora’ya sürgünler yapıldı. Bu gece kurmacadır.',
    );
    teftis(
      'Ağaçları sayan emin',
      'Emin bu sefer insan değil ağaç sayıyor. Her sedire bir çentik: “Donanma için.” Tahtacılar arkasından gidip çentiklere reçine sürüyor, ağaç kapatıyor yarasını. Emin hep bir eksik buluyor.',
      [
        ['Kıyıdan, kayaların dibinden git', { r: -2, s: -1 }, 'Deniz izlerini tek tek yıkadı. Çok titiz bir ortaktı.'],
        [
          'Emini bir ağaçla tanıştır',
          ['dil', 9],
          { o: 1, h: 1, s: -3 },
          '“Bin yaşında,” dedin. Şapkasını çıkardı, yaşını sordular, elli. O ağacı yazmadı, yanındakini de.',
          { s: 3 },
          '“Bin yaşında, demek kalın,” dedi. İki çentik attı.',
        ],
        [
          'Geceleyin kendinize çentik atın, ormanda durun',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Sabah emin seni de saydı. Balta gelince ağaçlar bağırdı, balta kaçtı.',
          { s: 3, feda: 1 },
          'Biriniz hapşırdı. Ağaçlar hapşırmaz.',
        ],
      ],
      '+oduncu',
    );
    kadi(
      'Sandık kokan mahkeme',
      'Elmalı kadısının mahkemesi elma sandıklarının arasında. Sürgün listesi önünde, bir eksik var. Sana bakıyor, bir elma ısırıyor: “Adın ne?” Kalem hazır. Belli ki eksik ad sensin.',
      [
        [
          '“Bir isim söyle, onu olayım” de, elmayı al',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'Düşündü, kendi adından başka ad gelmedi aklına. Listeyi kapattı, elmayı geri istemedi.',
          { s: 2, k: 1 },
          '“Firari Ahmed ol,” dedi. Firari Ahmed’in dosyası kalınmış.',
        ],
        [
          'Bir sandığa gir, kapağı kapat',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          '“Kaç para bu?” diye sordu bir müşteri. Kadı satmaya kıyamadı, seni salıverdi.',
          { s: 2, k: 1 },
          'Sandık dardı. Seni sandıkla birlikte mühürlediler, akşam açtılar.',
        ],
        [
          'Tövbe et, elma topla',
          { s: -3, h: -1, k: -1 },
          'Üç gün topladın. Kurtlu çıkanları kendine ayırdın, kurtlarla iyi geçindin.',
        ],
      ],
      '+',
    );
    mevsim(
      1,
      'Yağmurun kiracıları',
      'Kırkıncı gün yağmur. Göl köye gelmiş, kapıyı çalmadan girmiş. Aileler sandıkların üstünde, tavuklar kirişte. Ağa kayıkla dolaşıyor, kira topluyor: “Ev duruyor ya.”',
      [
        [
          'Evleri birbirine bağlayın',
          ['dil', 8],
          { o: 3, K: -1 },
          'Köy bir sal oldu. Ağa kirayı hangi eve yazacağını bilemedi, ev yürüyordu.',
          { o: 1, r: -1 },
          'Düğüm çözüldü, iki komşu yer değiştirdi. İkisi de memnun kaldı.',
        ],
        [
          'Ağanın kayığına kiracı ol',
          { k: 2, h: 1, G: 1 },
          'Bindin, yerleştin, tavuk da geldi. Akşam ağa sandığın üstündeydi, siz kayıkta.',
        ],
      ],
      'bey,kadin',
    );
    mevsim(
      2,
      'Sineğin vergisi',
      'Sıcak kıyıya çökmüş. Köy yaylaya çıkacak, bey bırakmıyor: “Harman kalır.” Sivrisinek beyi de sokuyor, kimseyi ayırmıyor. Bir çocuk titriyor, bir ihtiyar titriyor. Bey de elini saklıyor, o da titriyor.',
      [
        [
          '“Sinek deftere bakmıyor, gördün mü?”',
          ['dil', 8],
          { o: 2, h: 1 },
          'Bey elini sakladığı yerden çıkardı. Ertesi gün en önde o vardı, eşeğin üstünde, sarılı.',
          { s: 1, o: 1 },
          '“Benimki soğuktan,” dedi, sıcakta.',
        ],
        [
          'Çocukla ihtiyarı geceden kaçır',
          { r: -1, o: 2, s: 1 },
          'Yaylada rüzgâr alınlarını yokladı. Sabah köyün yarısı arkanızdaydı.',
        ],
        ['Titreyenlerle otur, titre', { h: 3, r: -1 }, 'Üç gün aynı düşü gördünüz. Hepinizin düşünde kar vardı.'],
      ],
      'bey,cocuk',
      'Kıyı ovalarında yazın sıtma yaygındı, köyler bu yüzden yaylaya çıkardı. Olay kurmacadır.',
    );
    esrar(
      'Kaygusuz’un karpuzu',
      'Abdal Musa’da meclis bostanda kurulmuş. Biri karpuz kesiyor, kırmızısı ayın altında siyah. “Kaygusuz olsa buna yirmi beyit yazardı,” diyor. Herkes çekirdeğini tükürüyor, düştüğü yere bakıyor.',
      [
        [
          'Yirmi birinci beyti sen söyle',
          ['dil', 8],
          { h: 3, o: 1 },
          'Yenir yutulur gibi değildi, yediler. Karpuz utandı, bir dilim daha verdi.',
          { h: 1, k: 1 },
          'Ağzın doluydu. En anlaşılır beyit o oldu.',
        ],
        ['Çekirdeği yut, sus', { h: 2, r: 1 }, 'Üç gün karnında bir bostan taşıdın. İçinden serin bir ses geliyordu.'],
      ],
      'abdal,seyh',
      'Kaygusuz Abdal’ın yemekleri, bostanları abartıyla anlatan şathiyeleri ünlüdür. Meclis kurmacadır.',
    );
    dus(
      'Dipten gelen bir çan',
      'r_kopru',
      'Suyun altındaki pazar',
      'Batık şehirde pazar kurulmuş. Balıklar tezgâhta, satıcı da onlar. İnsanlar ağda, canlı canlı, çırpınıyor. Bir levrek seni işaret ediyor: “Bu taze mi?”',
      [
        [
          '“Dün tutuldum” de',
          ['dil', 8],
          { k: 1, h: 2, n: 1 },
          'Levrek kokladı, burnunu buruşturdu. “Tövbe kokuyor,” dedi, denize geri attı. Yani karaya.',
          { h: 1, r: -1 },
          'Terazide eksik geldin. Üstüne bir ihtiyar koydular.',
        ],
        [
          'Ağın ipini dişinle kes',
          ['cesaret', 8],
          { g: 2, o: 1, h: 1 },
          'Herkes yüzeye çıktı. Balıklar arkanızdan “haksızlık!” diye bağırdı, tanıdık geldi.',
          { h: 1 },
          'İp yosundu. Yine de ısırmaya devam ettin.',
        ],
        [
          'Balıkların türküsünü dinle',
          { h: 2, t: 1 },
          'Sözü yoktu, ağızları açılıp kapanıyordu. Hepiniz gözyaşına boğuldunuz, orada fark edilmedi.',
        ],
      ],
    );
    uyan(
      'Kaya mezarı',
      'Bir kaya mezarının içinde uyanıyorsun. Aşağıda deniz, yukarıda bir çoban. Ölülerin çoktan taşındığı bir ev burası. Çoban sesleniyor: “Kiraya mı verdiler?”',
      [
        [
          '“Bedava, komşusu sessiz”',
          { k: 1, h: 1, o: 1 },
          'Çoban sürüsünü de getirdi. O gece mezar hiç bu kadar yaşamamıştı.',
        ],
        [
          'Düşü duvara kazı',
          { t: 1, n: 1 },
          'Yanında eski bir yazı vardı, okuyamadın. O da seninkini okuyamazdı, ödeştiniz.',
        ],
        ['Denize bak, kalk', { h: 1, s: -1 }, 'Bir gemi geçti, seni ölü sandı. Bundan iyi saklanılmaz.'],
      ],
    );
    yer(
      1,
      [6, 22, 15],
      'Yörüğün çadır direği',
      'Kıl çadırın direği yolun ortasında. Kervan geçemiyor, bey öfkeli. Yörük kadını ocağın başında, istifini bozmuyor: “Yol çadırın içinden geçiyor,” diyor. “Buyurun, ayakkabınızı çıkarın.”',
      [
        [
          'Kervanı içeri buyur et',
          ['dil', 8],
          { o: 2, y: 1, r: 1 },
          'Kırk deve eşikten eğilerek geçti. Her biri bir yudum ayran içti, bey dahil.',
          { k: 1, r: 1 },
          'İlk deve direğe sürtündü. Çadır herkesin üstüne indi, içerisi sıcaktı.',
        ],
        ['Direği tut, sallanmasın', { h: 2, G: 1 }, 'Bir gün direk oldun. Üstünden gölge, altından insan geçti.'],
        [
          '“Ferman mı, direk mi eski?”',
          ['cesaret', 8],
          { g: 2, o: 1, s: 1 },
          'Bey hesapladı. Direk dedesinin dedesindenmiş. Yolu o kaydırdı.',
          { s: 3 },
          '“Ferman yeni,” dedi, “onun için keskin.”',
        ],
      ],
      'kadin,bey',
    );
    yer(
      2,
      [12, 11, 4],
      'Ağdaki mektup',
      'Balıkçının ağına bir şişe takılmış, içinde bir kâğıt. Sürgüne gidenlerden biri yazmış, Mora’dan. “İyiyiz,” yazıyor, “siz sakın iyi değiliz demeyin.” Adres yok, ad yok. İskelede herkes kendi yakınından sanıyor.',
      [
        ['Herkese bir kere oku', { h: 3, o: 1 }, 'Kırk kere okudun. Her birinde ses başkaydı, kâğıt aynıydı.'],
        [
          'Cevabı beraber yazın, denize bırakın',
          ['dil', 8],
          { o: 3, G: 1, k: 1 },
          '“Biz de iyiyiz,” yazdınız. Şişe batmadı, bir süre iskelenin dibinde durdu, sonra döndü.',
          { o: 1, h: 1 },
          'Kimse ne yazacağını bilemedi. Boş kâğıdı yolladınız, anlarlar.',
        ],
        ['Kâtibin gözü önünde ye', { k: 2, s: -2, h: 1 }, '“Ne yazıyordu?” dedi kâtip. “Tuzlu,” dedin.'],
      ],
      'kayikci,kadin',
      '1511’den sonra Teke yöresinden Mora’ya, Koron ve Modon tarafına sürgünler yapıldığı bilinir. Mektup kurmacadır.',
    );
    yer(
      3,
      [9, 18, 7, 16],
      'Yere yatan sedir',
      'En yaşlı sedir fırtınada devrilmiş. Tahtacılar çevresinde halka, baltalar yerde. “Kendi yattı,” diyor ustaları. “Kesemeyiz, gömelim.” Yerde kırk adım uzunluğunda bir cenaze.',
      [
        [
          'Namazını, niyazını sen kıldır',
          ['cezbe', 8],
          { h: 3, G: 1, k: 1 },
          'Uzun bir cenazeydi, bir uçtan öbür uca yürüdünüz. Kuşlar da indi, onların da eviydi.',
          { h: 1, k: 1 },
          'Ne diyeceğini bilemedin, “iyi bilirdik,” dedin. “İyi bilirdik,” dedi orman.',
        ],
        ['Dallarından beşik yapın', { K: 3, o: 1, h: 1 }, 'Yedi beşik çıktı. Yedisi de sallanınca aynı sesi veriyor.'],
        [
          'Kozalağını yanına dik',
          { h: 2, n: 1 },
          'Bin yıl sonra biri altında oturup “bunu kim dikmiş” diyecek. Demezse de olur.',
        ],
      ],
      'oduncu,oduncukadin',
    );
  });
  // MARAŞ
  D('maras', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Kışlayan misafir',
      'Kış. Ümmet Baba’nın kapısına bir oba dayanmış, yaylada kar erken basmış. İçeride kırk kişilik yer, dışarıda seksen kişi, iki yüz koyun. Pir kapının ortasında duruyor. “Sığmayız,” diyor. Bir koyun başını uzatıp içeriye bakıyor, sığacağını düşünüyor.',
      [
        [
          'Heybeni boşalt, koyunları da al',
          { r: -2, h: 3, y: 3 },
          'Koyunlar kapandı, üstlerine siz. Tekke kışı yorgansız çıkardı. Pir bahara kadar yün koktu, şikâyet etmedi.',
        ],
        [
          'Önce kendine bir köşe tut',
          { r: 1, h: -1, y: 1 },
          'Köşe sıcaktı. Gece uyandığında yanında bir kuzu vardı, o senden utanmamıştı.',
        ],
        [
          '“Sığmayan kapıdır” de, kapıyı sök',
          ['cesaret', 8],
          { o: 2, y: 2, K: 1 },
          'Kapı gitti, içerisi dışarıya karıştı. Ateşi ortaya yaktınız, tekke iki kat büyüdü.',
          { h: 1, r: -1 },
          'Menteşe direndi. Ama pir “haklısın” dedi, kapıyı açık tutup ayağını dayadı.',
        ],
      ],
      'seyh,avsar',
    );
    dv(
      2,
      'Göçün önündeki ferman',
      'Bahar. Göç yola çıkmış: develer, beşikler, tencereler. Yolun ortasında bir kâtip oturuyor, önünde masa. “Durun,” diyor, “yazılmadan yaylaya çıkılmaz.” En öndeki deve masayı kokluyor. Arkada binlerce ayak, kimse duramıyor.',
      [
        [
          'Masayı da deveye yükle',
          ['dil', 8],
          { k: 1, h: 2, y: 2 },
          'Kâtip yazmaya devam etti, yürüyerek. Üç gün sonra yayladaydı, yazdığı satırlar deve gibi sallanıyordu.',
          { s: 1, y: 1 },
          'Masa düştü, kâtip altına girdi. Oradan yazdı.',
        ],
        [
          'Göçü masanın iki yanından geçir',
          { o: 2, y: 1, h: 1 },
          'Kâtip bir ırmağın ortasındaki taş gibi kaldı. Sonunda kalemi bırakıp geçenlere su verdi.',
        ],
        [
          'Defteri dağıt: herkese bir yaprak',
          { g: 3, y: 1, s: 1 },
          'Kimi peynir sardı, kimi beşiğe koydu. O yıl defter yaylaya çıktı, geri inmedi.',
        ],
      ],
      'barak,molla',
    );
    isyan(
      'Kesilen üzengiler',
      'Ali Bey Celâl’in üstüne asker çıkaracak. Kale avlusunda üç yüz at eyerli bekliyor, seyislerin hepsi obalardan. Gece yarısı bir seyis kapıyı aralıyor, elinde bıçak: “Üzengileri keselim mi, ambarı mı açalım?” Atlar başını çevirmiş, cevabı bekliyor.',
      [
        [
          '“Üzengileri. Defteri de”',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Sabah boru çaldı, üç yüz kişi ata bindi, üç yüz kişi düştü. Asker defteri o kargaşada yandı.',
        ],
        [
          '“Ambarı. Atlara yükleyin”',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Üç yüz at yolu kendi obasına tuttu, her birinin sırtında iki çuval. Sefer aç karnına düşünüldü, vazgeçildi.',
        ],
        [
          '“Kapıyı. Yaralı gelecek, yer hazırla”',
          { h: 3, y: 1, t: 1, s: -1 },
          'Kuzeyden gelenler vardı, yürüyemeyen. Seyisler ahıra saman serdi. Beyin haberi yoktu, beyin ahırıydı.',
        ],
      ],
      'sipahi,coban',
      'Şehsuvaroğlu Ali Bey 1519’da Celâlîlerin bastırılmasında yer aldı. Bu gece kurmacadır.',
    );
    teftis(
      'Çadır sayan emin',
      'Emin bir tepeden çadır sayıyor. Kırk bir, kırk iki. Bir çadır kalkıyor, öbür tepenin ardında yeniden kuruluyor. Emin baştan başlıyor. “Bu ova benimle eğleniyor,” diyor. Kâtip başını eğiyor, gülmemek için kalemi ısırıyor.',
      [
        [
          'Fırat’ın sazlığından dolan',
          { r: -2, s: -1 },
          'Beline kadar suydu. Bir turna da oradaydı, ikiniz de tek ayak durdunuz.',
        ],
        [
          'Emini çadıra buyur et, içeriden saydır',
          ['dil', 9],
          { o: 1, h: 1, s: -3 },
          'İçeriden bakınca çadır birdi. “Bir,” yazdı, ayranını içti. Dışarı çıkmak istemedi.',
          { s: 3 },
          'İçeride seni de saydı.',
        ],
        [
          'Bütün çadırları bir gecede sökün',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Sabah ovada yalnız ocak külleri vardı. Emin külleri saydı, rüzgâr çıktı.',
          { s: 3, feda: 1 },
          'Bir çadırın direği sıkıştı. Kalan, direği tutandı.',
        ],
      ],
      '+barak',
    );
    kadi(
      'Su başının davası',
      'Maraş kadısının önünde iki oba, bir su başı için dört yıldır geliyor. Kadı ikisine de hak veriyor, ikisinden de harç alıyor. Seni görünce kaşını kaldırıyor, o da olmayan kaşına bakıyor: “Sen hangi taraftansın?”',
      [
        [
          '“Suyun tarafındayım, akmaya geldim”',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'İki oba da güldü. Kadı ilk defa davanın dışında kaldı. “Su burada yok,” yazdı, “dava düştü.”',
          { s: 2, k: 1 },
          '“Su harcını sen ver o zaman,” dedi kadı.',
        ],
        [
          'Avucuna su doldurup kürsüye koy',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          'Defterin üstüne aktı, dört yıllık yazı birbirine karıştı. İki oba bir satırda kaldı, ayıramadılar.',
          { s: 2, k: 1 },
          'Yolda sızdı, kadıya ıslak bir el kaldı. Kâtip “hakaret” yazdı, mürekkep dağıldı.',
        ],
        ['Başını eğ, harcı öde', { s: -3, h: -1, k: -1 }, 'Makbuz verdi. Üstünde “su” yazıyordu, kuruydu.'],
      ],
      '+avsar,barak',
    );
    mevsim(
      1,
      'Ocağı taşıyan kadın',
      'Kar yolu kesmiş, oba göçü yarıda bırakmış. En önde yaşlı bir kadın, kucağında bir çömlek, çömlekte köz. Üç gündür uyumamış. “Bu ateş sönerse yeni ateş yakarız,” diyor gelini. Kadın çömleğe sarılıyor: “Yeni ateş bizi tanımaz.”',
      [
        [
          'Çömleği sen taşı, o uyusun',
          { h: 3, r: -1, G: 1 },
          'Göğsün yandı, sırtın dondu. Sabah kadın uyandı, közün üstüne üfledi, sana da üfledi.',
        ],
        [
          'Közü kırk ocağa böl',
          ['dil', 8],
          { o: 3, h: 1 },
          'Kadın önce vermedi. Sonra kırk çadırın kırkı da aynı ateşi tanıdı, içlerinden biri sönse öbürü bilirdi.',
          { o: 1, k: 1 },
          '“Bölünürse üşür,” dedi. Çömleğin başına kırk kişi siz geldiniz.',
        ],
      ],
      'avsarnine,avsarkadin',
    );
    mevsim(
      2,
      'Develerin gelinliği',
      'Göç yaylaya çıkıyor. Develere kilim örtmüşler, boncuk takmışlar, en öndekinin sırtında bir gelin. Yolun kenarında beyin adamı durmuş: “Süslü deveden iki kat alınır.” Gelin yukarıdan bakıyor, deve de.',
      [
        [
          'Beyin adamının eşeğini de süsleyin',
          ['dil', 8],
          { o: 2, h: 1, k: 1 },
          'Boncuk yakıştı. Kendi yazdığına göre iki kat o ödeyecekti, defteri kapattı, düğüne katıldı.',
          { s: 1, o: 1 },
          'Eşek ısırdı. Yine de bir boncuk kaldı kulağında, akşama kadar şıngırdadı.',
        ],
        [
          'Boncukları yol boyu dağıt',
          { G: 2, h: 2 },
          'Göç geçince yolun iki yanındaki çocuklar süslüydü. Develer hafiflemişti, vergi de.',
        ],
      ],
      'barakkadin,kahya',
    );
    esrar(
      'Kepeneğin altında',
      'Uzunyayla’da çadır kurulmamış. Dokuz kişi bir kepeneğin altına girmiş, dumanı da içeri almışlar. Dışarıda yağmur. Kepeneğin bir deliği var, sırayla oradan göğe bakıyorlar. Sıra sende.',
      [
        [
          'Deliği parmağınla kapat',
          { h: 3, y: 1 },
          'Karanlık oldu. Dokuzunuz birden içeride bir gök gördünüz, kimse sırasını beklemedi.',
        ],
        [
          'Delikten dışarı seslen',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Biri cevap verdi. Kepeneğin üstünde de dokuz kişi varmış, onlar da içeriye bakıyormuş.',
          { h: 1, r: -1 },
          'Yağmur ağzına doldu. Duman dışarı kaçtı, bir koyun keyiflendi.',
        ],
      ],
      'abdal,avsar',
    );
    dus(
      'Uzaktan bir köpek havlaması',
      'r_ates',
      'Son yumurta',
      'Bir kayanın tepesinde koca bir kuş, tüyleri dökülmüş. Altında üç yumurta. “İkisinden kuş çıktı,” diyor, “üçüncüsü başka.” Yumurta içeriden havlıyor. “Yaşlandım. Biri üstüne otursun, ben gideyim.”',
      [
        [
          'Sen otur',
          ['cezbe', 8],
          { h: 3, n: 1, k: 1 },
          'Üç yıl oturdun, bir gece sürdü. Çatladı. Islak, tüylü bir şey kucağına düştü, sana ana dedi.',
          { h: 1 },
          'Kaydın, yumurta üstüne oturdu. O da sıcaktı.',
        ],
        [
          'Kuşu sırtına al, yumurtayı koynuna',
          { h: 2, o: 1, y: 1 },
          'Üçünüz indiniz kayadan. Kuş yolda küçüldü, yumurta büyüdü. Aşağıda kimin kimi taşıdığı belli değildi.',
        ],
        [
          'Yumurtaya kulak ver, sen de havla',
          { h: 2, k: 2 },
          'İçeriden cevap geldi. Uzun uzun konuştunuz. Kuş “ben elli yıldır anlamamıştım,” dedi.',
        ],
      ],
    );
    uyan(
      'Devrik taşlar',
      'Devrik bir taşın dibinde uyanıyorsun. Üstünde bir asker kabartması, gölgesi üstüne düşmüş. Yanında tüylü bir köpek yatıyor. Senin mi, taşın mı, belli değil.',
      [
        [
          'Köpeği dürtme, sen de kal biraz',
          { h: 2, G: 1 },
          'Gölge yer değiştirdi, ikiniz de değiştirdiniz. Öğlene doğru köpek kalktı, sana “hadi” der gibi baktı.',
        ],
        ['Düşü taşın boş yerine kazı', { t: 1, n: 1 }, 'Askerin yanında artık bir yumurta vardı. Bulan şaşırsın.'],
        ['Kalk, toza karış', { s: -1, r: 1 }, 'Köpek yarı yola kadar geldi, bir kemik bıraktı. Azık niyetine.'],
      ],
    );
    yer(
      1,
      [1, 10],
      'Tuz ile yün',
      'Elbistan pazarında bir Avşar kadını yün satıyor, karşısında bir tuzcu. Üç saattir pazarlık ediyorlar, akçe yok. “Bir çuval tuz, iki post.” “Bir post.” Derken beyin adamı geliyor, ikisinden de pazar vergisi istiyor. İkisi ilk defa aynı yana bakıyor.',
      [
        [
          '“Satış yok, takas var” de',
          ['dil', 8],
          { o: 2, A: 1, tf: -1 },
          '“Neyin vergisi?” dedin. “Bunlar birbirine misafir.” Adam defterinde misafirin yerini aradı, yoktu.',
          { s: 1, o: 1 },
          '“Takasın da vergisi var,” dedi. Bir avuç tuz aldı. Rüzgâr ters esti.',
        ],
        [
          'Yünü tuza ban, adama uzat',
          { k: 2, h: 2 },
          'İkisinden de pay istemişti, bir arada verdin. Tattı, tükürdü. Kadınla tuzcu omuz omuza gülüyordu.',
        ],
        [
          'İkisinin çuvalını da köye taşı',
          { r: 1, o: 1, G: 1 },
          'Ter tuz oldu, yün terledi. Akşam ikisinden de birer avuç vardı heybende.',
        ],
      ],
      'avsarkadin,tuccar',
    );
    yer(
      2,
      [6, 20, 19],
      'Misafir direği',
      'Obanın en büyük çadırında ortadaki direğe kimse yaslanmıyor. “Orası misafirin yeri,” diyorlar. Bu akşam iki misafir var: biri sensin, biri beyin tahsildarı. İkinizin de sırtı ağrıyor. Bütün çadır direğe bakıyor.',
      [
        [
          'Sırt sırta verin, direk ikinizin olsun',
          { o: 2, h: 1, G: 1 },
          'Tahsildarın sırtı sıcaktı, seninki de. Sabah hesap sormaya utandı, sırtını tanıyordun artık.',
        ],
        [
          'Yerini ona ver, sen kapıda yat',
          { h: 3, r: -1, s: -1 },
          'Gece direk gıcırdadı, tahsildar uyuyamadı. Sen eşikte mışıl mışıldın. Sabah erkenden, bir şey istemeden gitti.',
        ],
        [
          '“Bu direk kaç kişilik?”',
          ['dil', 8],
          { o: 3, k: 1 },
          'Ev sahibi düşündü, kalktı, o da yaslandı. Sonra karısı, sonra çocuklar. Çadır bir direğin çevresinde uyudu.',
          { o: 1, h: 1 },
          '“Bir,” dediler. “Ama biri eskiden kalabalıkmış.”',
        ],
      ],
      'barak,tahsildar',
    );
    yer(
      3,
      [4, 9, 14, 23],
      'Kaybolan ses',
      'Bir çoban dağa bağırıyor, dağ cevap vermiyor. “Dün veriyordu,” diyor. “Dün ‘oğlum’ diye bağırdım, ‘oğlum’ dedi. Bugün sustu.” Oğlu kalede, atlı yazılmış. Çoban kepeneğini çıkarmış, dağa tutuyor, belki üşümüştür diye.',
      [
        [
          'Karşı kayaya geç, sen cevap ver',
          ['cesaret', 7],
          { h: 3, o: 1 },
          '“Oğlum!” dedi. “Baba!” dedin. Sesini tanımadı, bir şey de demedi. Kepeneğini giydi.',
          { h: 1, r: -1 },
          'Kaydın, “ah!” dedin. Dağ üç kere tekrarladı. Çoban güldü: “Geri geldi.”',
        ],
        [
          'Birlikte daha yüksek bağırın',
          { g: 1, h: 2, is: 1 },
          'Obadan duyanlar geldi, onlar da bağırdı. Kaledeki on iki oğlan o akşam aynı anda başını kaldırdı.',
        ],
        [
          'Kepeneği dağa bırak',
          { h: 2, G: 1 },
          'Ertesi gün kepenek yoktu. Dağ kısık bir sesle “sağ ol” dedi, ya da rüzgârdı.',
        ],
      ],
      'avsar',
    );
  });

  // ANTAKYA
  D('antakya', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Taşan ırmağın misafirleri',
      'Kış. Asi taşmış, aşağı bahçeler su altında. Habib-i Neccar tekkesinin merdiveninde kırk kişi oturuyor, her basamakta bir aile, en altta su. Su bir basamak daha çıkıyor, herkes bir basamak yukarı kayıyor. En üst basamakta pir, kapının önünde: “İçeride yer var,” diyor, “ama kapı içeriye açılıyor.”',
      [
        [
          'Heybeni boşalt, herkesi içeri çağır',
          { r: -2, h: 3, y: 3 },
          'Kapı içeriye açıldı, içerisi de içeriye. Irmak son basamakta durdu, davet bekledi. Ona da bir tas çorba döktünüz.',
        ],
        [
          'En üst basamağa kurul',
          { r: 1, h: -1, y: 1 },
          'Kuruydu, manzarası vardı. Aşağıdakiler sana baktı, su sana baktı. Uykun gelmedi.',
        ],
        [
          'Kapıyı sök, sal yap',
          ['cesaret', 8],
          { o: 2, y: 2, K: 1 },
          'Üç sefer yaptın. Damda kalan iki nine ile bir horoz geldi. Pir “kapısız daha sıcak oldu,” dedi, doğruydu.',
          { h: 1, r: -1 },
          'Sal döndü, döndü, yine merdivene çarptı. Ama gelirken bir keçi binmişti, o da canmış.',
        ],
      ],
      'seyh,nine',
    );
    dv(
      2,
      'Dut açtı',
      'Bahar. Musa Dağı’nda dut açmış, kıyıda Nusayri köylüleri tohumluk bakla ayırıyor. İki köy aynı gün aynı gemiyi bekliyor: birinin ipeği gidecek, öbürünün inciri. Gemi küçük. İki köyün ihtiyarı iskelede yan yana oturmuş, birbirine “buyur” diyor. Sabahtan beri.',
      [
        [
          'Geminin reisini de iskeleye oturt',
          ['dil', 8],
          { h: 2, o: 2, y: 1 },
          'O da “buyurun” dedi. Akşam oldu, ipek ile incir aynı sofrada kaldı, gemi boş gitti, hafifti, sevindi.',
          { h: 1, k: 1 },
          'Reis “ben beklemem” dedi. İkisi birden “buyur git” dedi. Gitti.',
        ],
        [
          'İnciri ipeğe sar, tek yük yap',
          { o: 3, h: 1 },
          'Hangisinin kimin olduğu karıştı. Karşı limanda ballı ipek diye sattılar, iki köy yarı yarıya böldü.',
        ],
        [
          'Gemiyi tut, dağdakilere azık yükle',
          { g: 3, s: 1, y: 1 },
          'İki ihtiyar bir daha “buyur” dedi, bu sefer sana. Gemi kuzeye gitti, içinde ne olduğunu yalnız martılar sordu.',
        ],
      ],
      'nus,ermeni',
    );
    isyan(
      'Geri yürüyen kuyruk',
      'Köprünün başındaki kuyruk bugün geri yürüyor. En arkadaki öne geçmiş, öndeki arkaya, damgacı kimseye yetişemiyor. Biri fısıldamış: “Irmak ters akıyorsa biz niye düz duralım?” Emin kılıçlıları çağırmış. Yüz kişi sırtını dönüp sana doğru geliyor, seninle beraber köprüye doğru.',
      [
        [
          '“Damgayı ırmağa!”',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Damga düştü, su onu aldı, ters yana götürdü. Defterler de arkasından. O gün geçen hiçbir şey geçmemiş sayıldı.',
        ],
        [
          '“Han’ın ambarına, geri geri”',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Ambara sırtınızla girdiniz, bekçi çıkıyorsunuz sandı. Çuvallar da sizinle “çıktı”.',
        ],
        [
          '“Yürüyün. Yaralıyı ortaya alın”',
          { h: 3, y: 1, t: 1, s: -1 },
          'Kimse vurmadı, çünkü kimin kaçtığı belli değildi. Akşama kadar yürüdünüz, düşeni sırtladınız.',
        ],
      ],
      'koylu,ermeni',
      'Köprü damgası 16. yüzyıl defterlerinde ayrı bir gelirdir. Bu kalkışma kurmacadır.',
    );
    teftis(
      'Kayığa binen emin',
      'Emin seni arıyor, bu sefer kayıkla. Asi’ye girmiş, kürek çekiyor. Aşağı gittiğini sanıyor, ırmak onu yukarı götürüyor. Kâtip defterini su üstünde tutuyor: “Efendim, bu köyden üçüncü geçişimiz.” Kıyıda çamaşır yıkayan kadınlar her geçişte selam veriyor.',
      [
        [
          'Sazlığa gir, çamurdan geç',
          { r: -2, s: -1 },
          'Boğazına kadar battın. Bir yılan balığı baktı, seni akraba saydı.',
        ],
        [
          'Kıyıdan yol tarif et',
          ['dil', 9],
          { o: 1, h: 1, s: -3 },
          '“Şu dönemeçten sonra,” dedin. Dönemeçten sonra yine sen vardın. Dördüncüde emin kendisi “buradan değil” dedi.',
          { s: 3 },
          '“Sen kendin gel, göster,” dedi. Kayıkta yer vardı.',
        ],
        [
          'Çamaşırlarla kayığı bağlayın',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'Kırk gömlek, kırk düğüm. Kayık ırmağın ortasında kaldı. Emin akşama kadar gömleklerin sahibini saydı.',
          { s: 3, feda: 1 },
          'Bir gömlek yırtıldı. Kıyıda kalan, sahibiydi.',
        ],
      ],
      '+nuskadin',
    );
    kadi(
      'Irmağın davası',
      'Antakya kadısının önünde bir bahçeci, karşısında kimse yok. “Kimden davacısın?” “Irmaktan,” diyor bahçeci. “Geçen yıl tarlamı aldı, bu yıl komşuya verdi.” Kadı ciddi ciddi not alıyor, sonra seni görüyor: “Sen de Asi misin?”',
      [
        [
          '“Asi’yim. Tarlayı ortak verdim”',
          ['dil', 8],
          { h: 2, o: 1, s: -2 },
          'Bahçeciyle komşusu birbirine baktı. Kadı kararı yazdı: taraflar barışık, ırmak serbest.',
          { s: 2, k: 1 },
          '“O zaman harcı sen öde,” dedi kadı. Irmaktan alınacak harç epeyceymiş.',
        ],
        [
          'Kürsünün altına bir tas su koy',
          ['cezbe', 8],
          { k: 3, s: -2, h: 1 },
          '“Davalı geldi,” dedin. Kadı tasın içine eğildi, kendi yüzünü gördü. Dava bir başka güne kaldı.',
          { s: 2, k: 1 },
          'Kâtip suyu içti. Delil gitti.',
        ],
        [
          'Başını eğ, harcı öde',
          { s: -3, h: -1, k: -1 },
          'Irmak adına ödedin. Çıkışta sana daha yavaş aktı gibi geldi.',
        ],
      ],
      '+koylu',
    );
    mevsim(
      1,
      'Turunca kar',
      'Süveydiye’ye kar yağmış, yağmazmış buraya. Turunçlar dalında donuyor. Köylüler ağaçların altına ateş yakmış, sırayla üflüyor. Bir çocuk ağaca kendi hırkasını giydirmiş, titriyor. Anası bağırıyor: “Ağaç üşümez!” Çocuk: “Üşümese titremez,” diyor.',
      [
        [
          'Postunu da bir ağaca giydir',
          { h: 3, r: -1, G: 1 },
          'Sabaha kadar ikiniz de titrediniz, o yapraklı, sen yapraksız. Sabah turunçlar ılıktı.',
        ],
        [
          'Ateşleri birleştir, bütün köy bir bahçede',
          ['dil', 8],
          { o: 3, h: 1 },
          'Kimin bahçesi kurtulacak diye kavga etmediler, bir sırayla hepsini dolaştılar. Ateş yürüdü, köy arkasından.',
          { o: 1, k: 1 },
          'Kavga ettiler. Kavganın sıcağı da bir şeydi, üç ağaç ondan kurtuldu.',
        ],
      ],
      'nuskadin,cocuk',
    );
    mevsim(
      2,
      'Köprüdeki düğün',
      'Bahar. Asi’nin bir yakasından gelin, öbür yakasından damat gelmiş, köprünün ortasında buluşmuşlar. Alayın yarısı bu yanda, yarısı o yanda. Damgacı ortada duruyor: “Bir yandan öbür yana geçen öder.” Kimse geçmiyor. Davul çalıyor, düğün köprünün ortasına sığmış, bir ayak eninde.',
      [
        [
          'Damgacıyı halayın başına geçir',
          ['dil', 8],
          { o: 2, h: 1, k: 1 },
          'Mendili eline verdiler. Halay bir yandan öbür yana geçti, o da başındaydı, kendine damga basacak eli yoktu.',
          { s: 1, o: 1 },
          'Mendile damga bastı. Yine de ayağı oynuyordu, herkes gördü.',
        ],
        [
          'Sofrayı köprünün iki yanına uzat',
          { G: 2, h: 2 },
          'Ekmek elden ele geçti, kimse geçmedi. Damgacıya da bir lokma geldi, onu da damgalamadan yedi.',
        ],
      ],
      'kiz,tahsildar',
    );
    esrar(
      'Direğin üstünde duman',
      'Simeon’un kırık direğinin dibinde altı abdal oturuyor. Dumanı yukarı üflüyorlar, direk gibi yükseliyor. “Üstünde biri var,” diyor biri. Bakıyorsun, var. Bacaklarını sallıyor. “İnsene,” diyorlar. “Siz çıksanıza,” diyor.',
      [
        [
          'Dumandan bir basamak daha üfle',
          { h: 3, y: 1 },
          'Hepiniz birer basamak yaptınız. O da bir basamak indi. Ortada bir yerde el sıkıştınız.',
        ],
        [
          'Tırman',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Üstü genişti, bir sofra sığardı. Oradaki sendin. Aşağıda altı abdal sana bakıp “insene” dedi.',
          { h: 1, r: -1 },
          'Üçüncü basamakta rüzgâr çıktı. Yumuşak düştün, yere kadar güldün.',
        ],
      ],
      'abdal,kesis',
    );
    dus(
      'Denizin tersine esmesi',
      'r_kopru',
      'Balığın düşü',
      'Kuru bir balık seni koynunda taşıyor. Gözü ak. “Ağırsın,” diyor, “ama Musa’yı bulmam lazım. Dirildiğin yerde o olacakmış.” Bir köprüden geçiyorsunuz, altında ırmak yok, bir kalabalık akıyor, hepsi ters yana.',
      [
        [
          'Diril, kalabalığa atla',
          ['cezbe', 8],
          { h: 3, n: 1, k: 1 },
          'Sıcaktı. Herkes yüzünü sana döndü, akıntı bir nefes durdu. Balık köprüden baktı: “Demek burasıymış.”',
          { h: 1 },
          'Kıpırdadın, bir pul düştü üstünden. “Daha var,” dedi balık, yürüdü.',
        ],
        [
          'Balığa “beni bırak, sen yüz” de',
          { h: 2, o: 1, y: 1 },
          'Bırakmadı. “Yolda bırakılmaz,” dedi. Sabaha kadar sırayla birbirinizi taşıdınız.',
        ],
        [
          'Kalabalığın içinde Musa’yı ara',
          { h: 2, k: 2 },
          'Birini çevirdin, sendin. Birini daha, balıktı. Üçüncüsü soru soruyordu, onu bıraktın, buldu seni.',
        ],
      ],
    );
    uyan(
      'Kıyıda ağ',
      'Denizin kıyısında bir ağın içinde uyanıyorsun. Balıkçı seni çözüyor, bir yandan söyleniyor: “Üçüncü derviş bu ay.” Koynun tuz içinde. Uzakta ak bir kubbe, çevresinde sabahın ilk üç turu.',
      [
        [
          'Ağın çözülmesini bekle',
          { h: 2, G: 1 },
          'Düğümleri tek tek açtı, acele etmedi. “Sen balık olsan bırakırdım,” dedi. Bıraktı.',
        ],
        [
          'Düşü ağın bir düğümüne bağla',
          { t: 1, n: 1 },
          'O ağa o gün çok balık geldi. Hepsi bir şey anlatacak gibiydi.',
        ],
        [
          'Kalk, ıslak ıslak yürü',
          { s: -1, r: 1 },
          'Ayak izini deniz sildi. Balıkçı arkandan iki istavrit attı, tuttun.',
        ],
      ],
    );
    yer(
      1,
      [1, 4],
      'Köpüğün hesabı',
      'Sabunhanede kazan kaynıyor, zeytinyağı ile kül. Sahibi kalıpları sayıyor, işçiler sessiz. Bir çocuk köpükten bir balon üflüyor, balon yükseliyor, içinde bütün sabunhane küçücük, ters dönmüş. Sahibi yukarı bakıyor: “O benim köpüğüm,” diyor. “İndirin onu.”',
      [
        [
          'Sen de üfle, hepiniz üfleyin',
          ['dil', 8],
          { o: 2, h: 1, tf: -1 },
          'Kırk balon çıktı, her birinde kırk işçi, hiçbirinde sahibi yok. O kapının yanında duruyordu, sığmamış.',
          { k: 1, o: 1 },
          'Balon burnunda patladı. Sahibi güldü, ilk defa. Sonra kalıpları baştan saydı.',
        ],
        [
          'Bir kalıp iste, kendini yıka',
          { h: 2, k: 1 },
          'Kazanın başında yıkandın, dirseğinden köpük aktı. “Ben bunu satıyorum,” dedi sahibi, “ne işe yaradığını görmemiştim.”',
        ],
        [
          'Külünü taşı, payını al',
          { r: 1, A: 1, o: 1 },
          'Kül sırtına, sabun koynuna. Akşam hangi yanın temiz, belli değildi.',
        ],
      ],
      'tuccar,cocuk',
    );
    yer(
      2,
      [21, 20],
      'Dağın içindeki kapı',
      'Mağara kilisesinin duvarında küçük bir delik, bir insan ancak sürünür. Keşiş gösteriyor: “Baskın olunca buradan dağa çıkarlarmış.” “Nereye çıkıyor?” “Bilmem,” diyor. “Ben hiç kaçmadım. Ama her sabah süpürürüm, gelen olursa üstü kirlenmesin.”',
      [
        [
          'Delikten gir',
          ['cesaret', 8],
          { h: 3, g: 1, T: 1 },
          'Karanlıkta yüzlerce diz izi vardı. Öbür uçtan çıktın, dağın öte yanıydı, bir zeytinlik. Bir çocuk “bugün kim kovaladı?” dedi.',
          { h: 1, r: -1 },
          'Yarıda sıkıştın. Keşiş ayağından çekti. “Benim de gençliğimde oldu,” dedi.',
        ],
        [
          'Süpürgeyi al, sen süpür',
          { h: 2, G: 1, s: -1 },
          'Keşiş oturdu, ilk defa seyretti. O hafta delikten iki kişi geçmiş. Üstleri temizmiş.',
        ],
        [
          'Yerini derviş kardeşlerine de söyle',
          { o: 1, y: 1, s: 1 },
          'Keşiş duydu, başını salladı. Ertesi sabah iki süpürge vardı.',
        ],
      ],
      'kesis',
    );
    yer(
      3,
      [9, 10, 5, 14],
      'Kapıyı bekleyen bulut',
      'Keldağ’ın üstünde bir bulut duruyor, gitmiyor. Bir kız ile bir ihtiyar aşağıdan bakıyor. “Eskiden orada tanrılar otururmuş,” diyor ihtiyar, “herkesin tanrısı aynı dağda. Kavga ederlermiş, şimşek ondan.” “Şimdi?” “Şimdi gitmişler,” diyor kız. “Bulut kapıyı bekliyor.”',
      [
        [
          'Çık, bulutun içinde otur',
          ['cesaret', 8],
          { h: 4 },
          'Kimse yoktu. Kırk oturma yeri vardı, hepsi ıslak, hepsi aynı boyda. En rahatı kapıya yakın olandı.',
          { h: 1, r: -1 },
          'Yarı yolda bulut sana indi. “Ben gelirim, sen yorulma,” der gibi. Islandın.',
        ],
        [
          'Buluta aşağıdan ekmek kaldır',
          { r: -1, h: 2, G: 1 },
          'İhtiyar da kaldırdı, kız da. Akşam yağmur yağdı, ekmek kadar, fazla değil.',
        ],
        [
          '“Kavga etmeseler nereye sığarlardı?”',
          ['dil', 8],
          { o: 2, h: 1 },
          'Kız düşündü. “Hepsi sığarmış ki orada oturmuşlar,” dedi. İhtiyar bunu altmış yıldır düşünmemişti.',
          { k: 1, h: 1 },
          'Şimşek çaktı. İhtiyar “bak yine başladılar” dedi.',
        ],
      ],
      'ihtiyar,kiz',
      'Keldağ, eskiçağda Kasios adıyla ayrı ayrı halkların fırtına tanrılarının yurdu sayılırdı. Kişiler kurmacadır.',
    );
  });

  // KONYA
  D('konya', ({ dv, isyan, teftis, kadi, mevsim, esrar, dus, uyan, yer }) => {
    dv(
      1,
      'Ovada kaybolan kapı',
      'Kış. Tipi ovayı almış, Niksarlı’nın zaviyesi karın altında. Matbahtan bir derviş gelmiş, belinde ip, ipin öbür ucu yeşil kubbeye bağlı. “Kazan kaynıyor,” diyor, “gelen ipi tutsun, bırakmasın.” Pir ipe bakıyor: “Biz kimsenin ipiyle yürümedik.” Sonra titreyen çocuklara bakıyor.',
      [
        [
          'Heybeni kazana götür, ipe herkesi diz',
          { r: -2, h: 3, y: 3 },
          'Kırk kişi bir ipte yürüdü, en arkada pir. Kubbeye varınca ipi çözdü, ucuna bir düğüm attı: “Bu da bizim ipimiz olsun.”',
        ],
        [
          'Sen git, karnını doyur, gel anlat',
          { r: 1, h: -1, y: 1 },
          'Anlattın: etliydi, sıcaktı. Çocuklar dinledi. Anlatmakla da biraz doyulurmuş, az.',
        ],
        [
          'Tipide semâa kalk, ısın',
          ['cezbe', 8],
          { h: 2, y: 2, n: 1 },
          'Dervişle sırt sırta döndünüz, kar çevrenizde halka oldu, içeride bir avuç yer açıldı. Çocuklar oraya sığdı.',
          { h: 1, r: -1 },
          'Kar da seninle döndü, kapı büsbütün kayboldu. İpi tutan derviş ikinizi de çekti.',
        ],
      ],
      'seyh,mevlevi',
    );
    dv(
      2,
      'Bağ budama',
      'Bahar. Meram’da bağlar budanıyor. Ağa, “kesilen çubuk benim,” demiş, “odundur.” Bağcılar, “kesen biziz,” demiş. Dergâhtan bir derviş de gelmiş, matbaha çalı arıyor. Üçü bir yığın çubuğun başında duruyor. Çubukların ucundan su damlıyor, kesildiği yerden ağlıyor asma.',
      [
        [
          'Çubukları geri dikin, yol boyunca',
          { o: 3, h: 1 },
          'Üç yıl sonra yolun iki yanı bağ olacak, kimin olduğu yazılmamış. Derviş çalıyı ağanın çitinden aldı, zaten eskiydi.',
        ],
        [
          'Ağaya “ağlayan odun yanmaz” de',
          ['dil', 8],
          { h: 2, o: 2, y: 1 },
          'Bir tanesini yaktı denemek için, tütmedi bile. Yığını bıraktı gitti. Akşam o yığından kırk sepet örüldü.',
          { h: 1, k: 1 },
          '“Kurur, yanar,” dedi ağa. Haklıydı. Ama kuruyana kadar kim öle kim kala, bağcılar gece taşıdı.',
        ],
        [
          'Yükle, dağdakilere kazık olsun',
          { g: 3, s: 1, y: 1 },
          'Çubuklar Takkeli Dağ’a çıktı. Kimi çadır kazığı oldu, kimi başka şey. Biri orada yine yaprak vermiş.',
        ],
      ],
      'kahya,mevlevi',
    );
    isyan(
      'Buğdayın vergisi',
      'Pazarda kapan kurulmuş, giren her çuvaldan bir ölçek alınıyor. Ova bu yıl kurak, çuvallar yarım. Bir köylü boş çuvalını kapana koyuyor: “Bundan da al.” Arkasındaki de koyuyor. Bütün pazar boş çuval koyuyor terazinin kefesine. Emin kılıçlıları çağırıyor. Boş çuvallar sana bakıyor.',
      [
        [
          '“Ölçeği kırın!”',
          { g: 2, h: 1, s: 2, yak: 1 },
          'Ölçek kırıldı, dibi iki kat çıktı. Meğer yıllardır yarımı tam sayıyormuş. Pazar bir an sustu, sonra susmadı.',
        ],
        [
          '“Ambara. Boş çuval dolmak ister”',
          { o: 2, r: 3, s: 1, ac: 1 },
          'Kapıyı açan ambarcının kendi çuvalı da boştu. Herkes getirdiği kadar değil, evdeki ağız kadar aldı.',
        ],
        [
          '“Dağılın. Yaralıyı çuvala koyun”',
          { h: 3, y: 1, t: 1, s: -1 },
          'Kapıdan elli çuval çıktı, kimi inliyordu. Bekçi buğday sandı, inlediğini duydu, sandığını değiştirmedi.',
        ],
      ],
      'koylu,kadin',
      'Konya’nın buğday pazarından alınan vergi 1518 defterinde ayrı bir kalemdir. Bu kalkışma ve hileli ölçek kurmacadır.',
    );
    teftis(
      'Semâhanede emin',
      'Emin seni arıyor, dergâhın avlusuna girmiş. Semâ var, bütün etekler açık, bütün külahlar bir. “Hangisi o?” diye soruyor. “Hangisi dönüyorsa,” diyor kapıdaki. Emin saymaya kalkıyor, dönen adamı saymak zor, her seferinde yüzü başka. Kâtibin de ayağı oynamaya başladı.',
      [
        [
          'Eşikteki pabuçların altına gir',
          { r: -2, s: -1 },
          'Kırk çift pabucun altında yattın. Emin pabuçları saydı, seksen buldu, hiçbirinin içinde ayak yoktu.',
        ],
        [
          'Bir sikke geçir, aralarına karış',
          ['cezbe', 9],
          { h: 3, s: -3 },
          'Döndün. Emin senin yüzünü üç kere gördü, üçünde de sen değildin. Sonunda oturdu, su istedi.',
          { s: 3 },
          'Kalenderî gibi döndün, kollar bir yana, sen bir yana. Bütün meydanda bir tek sen terliyordun.',
        ],
        [
          'Eminin eteğinden tut, onu da çevir',
          ['cesaret', 9],
          { g: 2, is: 2, k: 1, s: 1 },
          'İki tur attı, kavuğu gitti. Üçüncüde defter gitti. Durunca hangi yana bakacağını unutmuştu, yanlış kapıdan çıktı.',
          { s: 3, feda: 1 },
          'Eteği yırtıldı, kendine geldi. Yanındaki kılıçlıların başı hiç dönmemişti.',
        ],
      ],
      '+mevlevi',
    );
    kadi(
      'Neyin davası',
      'Konya kadısının önünde bir ney duruyor, tek başına, bir yastığın üstünde. Bir molla davacı: “Kamışa üflemek günahtır.” Kadının sakalı sızlıyor sanki, kaşıyor. “Davalı kendini savunsun,” diyor. Kimse kıpırdamıyor. Sonra herkes sana bakıyor, çünkü içeride nefesi en bol sen görünüyorsun.',
      [
        [
          'Al, üfle, savunsun kendini',
          ['cezbe', 8],
          { h: 3, s: -2, tp: 'mev' },
          'Kırık dökük bir ses çıktı, uzadı. Molla gözünü sildi, “toz,” dedi. Kadı yazdı: davalı dinlendi, davacı da dinledi.',
          { s: 2, k: 1 },
          'Acı bir ıslık çıktı, dışarıda bütün köpekler ayağa kalktı. Molla “işte,” dedi.',
        ],
        [
          '“Kesilen kamış, kesen molla. Davacı ters oturmuş”',
          ['dil', 9],
          { o: 2, h: 1, s: -2 },
          'Kadı ikisine baktı, sonra yer değiştirmelerini istedi. Molla yastığa oturdu, ses çıkaramadı.',
          { s: 2, o: 1 },
          'Kadı not aldı: “Üfürükçü.” Seni yazmıştı.',
        ],
        [
          'Başını eğ, neyin cezasını öde',
          { s: -3, h: -1, k: -1 },
          'Ney ile beraber kapı dışarı çıktınız. Dışarıda rüzgâr vardı, biraz konuştunuz.',
        ],
      ],
      '+molla',
    );
    mevsim(
      1,
      'Düğün gecesi',
      'Kışın en uzun gecesine az kalmış. Dergâhta bir telaş: kandiller, helva, temiz etekler. “Kimin düğünü?” diyorsun. “Ölenin,” diyor derviş. “Üstadımız bu gece gitti. Ağlamayın, ayrılık demeyin, demiş, kavuşmadır.” Kapıda yaşlı bir kadın yine de ağlıyor: “Damat onun, gözyaşı benim,” diyor.',
      [
        [
          'Kadının gözyaşını helvaya kat',
          { h: 3, G: 2, tp: 'mev' },
          'Bir damla düştü, kimse çıkarmadı. Helva biraz tuzluydu. “Bu yıl güzel olmuş,” dediler, kadın o vakit güldü.',
        ],
        [
          'Düğün dediler, davul çal',
          ['dil', 8],
          { o: 2, h: 1, k: 1 },
          'Mahalle kapıya çıktı, gerçekten düğün sandı, sandık açtı, çerez getirdi. İçeride ney, dışarıda davul. İkisi de aynı ölüye.',
          { k: 2, h: 1 },
          'Davul ağır kaçtı. Dede kaşını kaldırdı, sen kaldıramadın, yoktu. Sustun.',
        ],
      ],
      'mevlevi,nine',
    );
    mevsim(
      2,
      'Kırağı kesmesin',
      'Meram’da kayısı çiçek açmış, gece de ayaz. Bağcılar her ağacın dibine bir ateş yakıyor, duman çiçekleri örtsün. Odun yetmiyor. Dul kadının son ağacı ateşsiz. Kahya kendi ağaçlarını sayıyor: kırk ateş. “Bir ateş fazlam var,” diyor, “ama ödünç vermem, söner.”',
      [
        [
          'Dumanı rüzgâra çevir, dul ağaca git',
          ['cezbe', 8],
          { h: 2, o: 2 },
          'Postunu salladın, kırk ateşin dumanı bir ağaca yürüdü. Kahya dumanı da geri çağıracaktı, adını bilmiyordu.',
          { h: 1, r: -1 },
          'Duman sana geldi, öksürdün, öksürüğün ağacı uyandırdı. İki çiçek düştü, gerisi kaldı.',
        ],
        [
          'Ağaca sarıl, sabaha kadar nefes ver',
          { h: 3, r: -1, G: 1 },
          'Bir yanı ısındı ağacın. O yıl kayısı hep o yana verdi, senin durduğun yana.',
        ],
      ],
      'kahya,kadin',
    );
    esrar(
      'Dumanın semâsı',
      'Alâeddin tepesinde, yıkık sarayın kemeri altında altı abdal. Duman yükseliyor, kendi çevresinde dönüyor, eteği açılıyor. “Bak,” diyor biri, “Mevlevî.” Duman kollarını açıyor. Bir avucu yukarı bakıyor, bir avucu aşağı. Sonra başını eğiyor size, selam veriyor.',
      [
        [
          'Selamını al, bir nefes de ona ver',
          { h: 3, y: 1 },
          'Büyüdü, kemerden çıktı, şehrin üstünde bir tur attı. Aşağıdan birileri “bu gece yağmur var,” dedi. Yağmadı.',
        ],
        [
          'Eteğine tutun',
          ['cezbe', 9],
          { h: 4, n: 1 },
          'Ayağın yerden kesildi, bir karış, iki karış. Sultanların tahtının durduğu yerin üstünden geçtin. Oturacak yer yoktu, herkes ayaktaydı.',
          { h: 1, r: -1 },
          'Eteği elinde kaldı, dağıldı. Altı abdal sana baktı: “Yırttın adamı.”',
        ],
      ],
      'abdal,mevlevi',
    );
    dus(
      'Boş kuyunun dolması',
      'r_sehir',
      'Suya atılan kitaplar',
      'Bir havuzun başındasın. İki adam oturuyor, biri kitap yazıyor, öbürü yazılanı suya atıyor. Yazan atılana kızmıyor, atan yazana. Su kitapları okuyor, sayfa sayfa, dudakları kıpırdıyor. Sıra sana geliyor: ikisi de elini uzatmış, biri kalem veriyor, biri suyu gösteriyor.',
      [
        [
          'Kalemi suya at',
          ['cezbe', 8],
          { h: 3, n: 1, k: 1 },
          'Su kalemi aldı, yazmaya başladı, halka halka. İkisi eğilip okudu, ilk defa aynı satırı.',
          { h: 1 },
          'Kalem yüzdü. Bir balık geldi, aldı ağzına, dayandı kulağına. Okuma bilmiyormuş.',
        ],
        [
          'Suya gir, kitapları kurula',
          { h: 2, o: 1, y: 1 },
          'Her sayfadan bir balık çıktı, her balıktan bir harf. Sabaha kadar dizdiniz. Ne yazdığını sorma, güzeldi.',
        ],
        [
          'İkisinin yerini değiştir',
          { h: 2, k: 2 },
          'Yazan attı, atan yazdı. Bir şey değişmedi. Su sana göz kırptı: “İki yüz elli yıldır bunu ben de denerim.”',
        ],
      ],
    );
    uyan(
      'Bağda bir çardak',
      'Bir çardağın altında uyanıyorsun, yüzünde asma yaprağının gölgesi, gölge yüzünde beş parmaklı bir el. Yakında bir değirmen dönüyor, taşı taşa anlatıyor. Bir çocuk başucunda oturmuş, sakızını sayıyor: “Üç kere döndün uykuda,” diyor. “Yataktan düşecektin, yatak yoktu.”',
      [
        [
          'Değirmenin sesini dinle, kalkma',
          { h: 2, G: 1 },
          'Taş anlattı: buğdaymış, unmuş, ekmekmiş. Sonra baştan. Hiç sıkılmamış bundan.',
        ],
        [
          'Düşü çocuğa anlat, o sana yol göstersin',
          { t: 1, n: 1 },
          'Dinledi. “Ben de görmüştüm onu,” dedi, “ama benimkinde balık yoktu.” Yolu eliyle gösterdi, yanlış yönü, daha güzeldi.',
        ],
        ['Bir salkım kopar, yürü', { s: -1, r: 1 }, 'Ekşiydi, yüzün buruştu. Yolda seni gören tanımadı, işine yaradı.'],
      ],
    );
    yer(
      1,
      [13, 9, 17],
      'Dağın takkesi',
      'Takkeli Dağ’ın tepesi düz, eski bir kale yıkıntısı. Bir çoban koyunları surun içine sokmuş. “Burada bir bey oturmuş, şehre bakarmış,” diyor. “Şehir de ona bakarmış, boynu tutulurmuş. Sonra bey inmiş, dağ takkesini takmış, rahat etmiş.” Bulut geliyor, tepeye oturuyor. Çoban başını kaşıyor: “Bak, yine taktı.”',
      [
        [
          'Bulutun içine gir, sen de takın',
          ['cesaret', 8],
          { h: 3, T: 2 },
          'İçerisi ıslak, sessizdi. Kale taşları birer birer yanına geldi, ikisini aldın. Koyunlar yolu biliyordu, çıktınız.',
          { h: 1, r: -1 },
          'Surdan düştün, bir koyunun üstüne. O zaten alışıkmış.',
        ],
        [
          'Şehre yukarıdan selam ver',
          { h: 2, G: 1 },
          'Yeşil kubbe parladı, bir kere. Güneşti belki. Çoban “bana hiç yapmaz,” dedi, biraz küstü.',
        ],
        [
          '“Beyin yerinde kim oturuyor?”',
          ['dil', 7],
          { o: 2, h: 1 },
          'Çoban en yaşlı koyunu gösterdi. Vergi almıyormuş, bir tek yün veriyormuş. Uzun uzun övdünüz.',
          { k: 1, o: 1 },
          '“Ben,” dedi çoban, utandı. Hemen kalktı oturduğu taştan, yerini sana verdi, sen de almadın.',
        ],
      ],
      'coban',
      'Takkeli Dağ’ın tepesindeki Gevale kalesi Karamanoğulları’nın elindeydi, Osmanlı şehri alınca yıkıldı. Çoban ve anlattıkları kurmacadır.',
    );
    yer(
      2,
      [5, 6, 8],
      'Suyu gösteren hava',
      'Ovanın ortasında hava titriyor, uzakta bir göl. Bir kervan ona doğru üç gündür yürüyor. “Yaklaştık,” diyor kervancı her sabah. Develerin en yaşlısı artık yatmış, kalkmıyor, çeneyle bir tek yönü gösteriyor: arkayı. Kervancı sana soruyor: “Sen görüyor musun o gölü?”',
      [
        [
          '“Görüyorum. İçilmez, bakılır”',
          ['dil', 8],
          { o: 2, h: 1, r: 1 },
          'Oturup baktılar. Çok güzeldi. Sonra yaşlı devenin gösterdiği yana gittiler, bir kuyu vardı, çirkin, soğuk.',
          { h: 1, k: 1 },
          'Kervancı “demek var,” dedi, hızlandı. Deve sana baktı, hayal kırıklığına uğramıştı.',
        ],
        [
          'Yaşlı devenin yanına yat',
          { h: 2, G: 2 },
          'O sana gölge oldu, sen ona. Akşam serinleyince kalktı, seni beklemedi, ama yavaş yürüdü.',
        ],
        [
          'Göle kadar koş, dal',
          ['cezbe', 8],
          { h: 4, k: 1 },
          'Daldın. Islandın. Kervandakiler gözünü ovuşturdu, sakalın damlıyordu. Terdi, dediler. Balık da mı terdi?',
          { h: 1, r: -1 },
          'Toza daldın. Kervancı o vakit anladı, seni kaldırdı: “Sağ ol,” dedi, “üç günü bir nefeste gösterdin.”',
        ],
      ],
      'tuccar',
      'Konya ovasının sıcağında uzakta su görünmesi, serap, eskiden beri anlatılır. Kervan kurmacadır.',
    );
    yer(
      3,
      [14, 16, 15],
      'Değirmenin sırrı',
      'Meram değirmeninde taş dönüyor, bir türlü durmuyor. Değirmenci kızı anahtarı kaybetmiş, su kesilemiyor. Ağanın buğdayı bitti, köylününki bitti, taş boşa dönüyor, kıvılcım atıyor. “Bir şey verin, yoksa kendini yer,” diyor kız. Kimsede buğday kalmamış.',
      [
        [
          'Heybendeki kuru ekmeği at',
          { r: -1, h: 2, o: 1 },
          'Ekmek un oldu, geriye döndü yani. Kız o undan yine ekmek yaptı, sana verdi. Bir tur atmış oldunuz.',
        ],
        [
          'Taşa gövdeni daya, yavaşlat',
          ['cesaret', 8],
          { g: 1, h: 2, T: 1 },
          'Topuğun yere çizgi çekti, taş yoruldu, sen yorulmadın sanki. Durdu. İkiniz de bir süre başka yöne bakamadınız.',
          { h: 1, t: -1 },
          'Taş seni de aldı, üç tur attırdı. “Mevlevî misin?” dedi kız. “Şimdi oldum,” dedin.',
        ],
        [
          'Ne derdin varsa taşın ağzına söyle',
          ['cezbe', 8],
          { h: 3, G: 1 },
          'Söyledin, öğüttü. Oluktan ince ak bir toz aktı, kız parmağını batırdı, tattı: “Tuzluymuş.” Taş kendiliğinden ağırlaştı, durdu.',
          { h: 1, k: 1 },
          'Taş geri söyledi, bütün değirmen duydu. Bazıları kendi derdi sandı, ağladı.',
        ],
      ],
      'kiz,koylu',
    );
  });

  // Rütbenin ve dervişin açtığı ek seçimler diyarın kendi teftişinde, isyanında ve kadısında da durur
  {
    const bul = id => KARTLAR.saat.find(k => k.id === id) || OZEL[id];
    for (const tur of ['teftis', 'isyan', 'kadi']) {
      const ek = bul(tur).c.filter(c => c.yol || c.tip);
      for (const b of ['sivas', 'kirsehir', 'ankara', 'seyitgazi', 'dersim', 'elmali', 'maras', 'antakya', 'konya']) {
        const k = bul(tur + '_' + b);
        for (const c of ek) k.c.push(Object.assign([...c], { yol: c.yol, tip: c.tip }));
      }
    }
  }
}
