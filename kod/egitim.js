// EĞİTİM: ayrı bir oyun modu. Gerçek tahtada, Muharrem Dede'yle, yedi bölüm. Her bölüm kendi başına da açılır, oyuncunun kaydına dokunmaz
{
  const N = 'Bu olay yalnız eğitimde çıkar.';
  KARTLAR.egitim = [
    {
      id: 'eg_sofra',
      b: 'Eşikteki sofra',
      x: 'Yaşlı bir kadın kapının önüne sofra kurmuş, üstünde bir tas yoğurt. “Adını sormam,” diyor, “ama bir şey göster de öyle otur.”',
      n: N,
      c: [
        ['Otur, sessizce ye', { r: 1 }, 'Yedin, kalktın. Kadın tası çevirdi: dibinde bir çiçek varmış.'],
        [
          'Kaşığı bırak, olduğun yerde dön',
          ['cezbe', 8],
          { h: 2, r: 2 },
          'Döndün, yoğurt ayran oldu. Kadın güldü: “Şimdi oldu.”',
          { k: 1 },
          'Döndün, tas da döndü. Kadın üstünü sildi, bir şey demedi.',
        ],
      ],
    },
    {
      id: 'eg_kahya',
      b: 'Kâhyanın sorusu',
      x: 'Yolun ortasında bir iskemle, iskemlede bir kâhya. “Buradan geçen herkes bir şey öder,” diyor. “Paran yoksa sözünü ver.”',
      n: N,
      c: [
        [
          'Sözünü ver: “Yol senin mi, iskemle mi?”',
          ['dil', 9],
          { h: 1, s: -1 },
          'Kalktı, iskemleyi kaldırdı.',
          { s: 1 },
          '“İkisi de,” dedi, yazdı.',
        ],
        ['Etrafından dolaş', { r: -1 }, 'Tarladan geçtin. Tarla da onunmuş.'],
      ],
    },
    {
      id: 'eg_kopru',
      b: 'Dar köprü',
      x: 'Köprünün bir ucunda bir sipahi, öbür ucunda aç bir köylü. Köprü tek kişilik. İkisi de sana bakıyor, köprü de.',
      n: N,
      c: [
        ['Sipahinin önüne dikil', { g: 2, s: 1 }, 'Atı geri geri gitti. At senden önce anlamıştı.'],
        ['Köylüyü sofrana oturt', { o: 2, r: -1 }, 'Köprünün ortasında yediniz. Sipahi beklerken acıktı.'],
      ],
    },
    {
      id: 'eg_dus',
      b: 'Ters akan çeşme',
      kapi: 'Yukarı akan bir çeşme',
      yr: 'ruya',
      dus: 1,
      kd: '-',
      x: 'Çeşmenin suyu göğe akıyor. Altına tas koyan yok, herkes yukarı bakıyor. Bir çocuk ağzını açmış, uçuyor.',
      n: N,
      c: [
        ['Ağzını aç, sen de bekle', { h: 2 }, 'Bir damla döndü geldi, tam sana. Tadı toprak gibiydi, sevdin.'],
        ['Çeşmeyi ters çevir', { n: 1 }, 'Şimdi gök çeşmeye akıyor. Kimse şaşırmadı.'],
      ],
    },
  ];
  const $ = i => document.getElementById(i),
    q = s => document.querySelector(s),
    s = () => OYUN.durum(),
    A = (o, ...k) => ({ ...o, ac: { ...s().ac, ...Object.fromEntries(k.map(x => [x, 1])) } }),
    gorunur = e => !!e && e.getClientRects().length > 0,
    uyakli = () => {
      // aynı uyakta üç dize, yanına iki yabancı
      const D = window.DEYIS.D,
        a = D[0][1],
        L = D.map((_, i) => i);
      return [...L.filter(i => D[i][1] === a).slice(0, 3), ...L.filter(i => D[i][1] !== a).slice(0, 2)];
    };
  // BÖLÜMLER. o: başlangıç durumu. Adımda k: konuşan, t: söz, h: gösterilen yer, y: burada ne yapılmalı (yoksa “Anladım” düğmesi),
  // o: adımdan önce kurulan durum, z: gelecek zarlar, c: gelecek kart, iz: o adımda açık işler, r: sözün yanındaki resim, gec: doğruysa adım atlanır
  const DEVAM = { h: '#olay [data-a=devam]', t: 'Devam et.', y: () => s().f !== 'sonuc' },
    MAL6 = { A: 6, K: 6, T: 6, D: 4, C: 0 };
  const BOLUM = [
    {
      ad: 'Yola çıkmak',
      ne: 'Rızık, Şüphe, Hâl. Yürümek, kart okumak, zar atmak',
      r: 'sahne_yol',
      o: { r: 4 },
      adim: [
        {
          t: 'Aşk ola Anıl’ım, gel, postun ucuna otur. Bu daha yol değil, ısınma. Yanılırsan yazan olmaz, süren oyununa da dokunmaz. Hızır yoldaşın ola, başlayalım.',
          r: 'sahne_tekke',
        },
        {
          h: '#kunye .kim',
          t: 'Bu sensin, can. Yanında üç huyun yazar: Cezbe, Cesaret, Dil. Zar atınca hangisi lazımsa zarına eklenir. Meczubun Cezbesi yüksektir. Yolda yedi derviş var, her birinin huyu, gücü, hikâyesi ayrı.',
        },
        {
          h: '#olcu [data-o=r]',
          t: 'Rızık lokmandır. Her yürüyüş birini götürür, biterse yol da biter. Lokman eksik olmasın.',
        },
        {
          h: '#olcu [data-o=s]',
          t: 'Şüphe, devletin sana diktiği gözdür. 10 olursa yakalanırsın. Sen en çok bu ikisini kolla yavrum: Rızık bitmesin, Şüphe dolmasın.',
        },
        {
          h: '#olcu [data-o=h]',
          t: 'Hâl, içinin açıklığıdır. Misafirdir, yürüdükçe solar. Kalıcı olan makamdır, o arttıkça Hâlin daha yukarıda durur.',
        },
        {
          h: '#olay [data-e=dilen]',
          t: 'Her konakta yola çıkmadan iki iş yapabilirsin. Lokman az, önce keşkülünü uzat. İstemek ayıp değil, biriktirmek ayıp. “Dilen”e bas.',
          y: () => s().yapt.includes('dilen'),
        },
        {
          h: '#olay [data-a=yuru]',
          t: 'Bereketi bol ola. Bir işin daha var ama kalsın. Şimdi zar at.',
          z: [2, 5],
          y: () => s().f === 'yol',
        },
        {
          h: '#olay .yollar',
          t: 'İki zar atılır, hangisiyle yürüyeceğini sen seçersin. Birine bas. Tahtada parlayan yere de basabilirsin.',
          c: 'eg_sofra',
          y: () => s().f === 'kart',
        },
        {
          h: '#olay .sec',
          t: 'Her durakta bir olay çıkar. Seçimlerin altında ne kazandırıp ne götüreceği yazar. Üstüne gelince yukarıdaki ölçüler de oynar.',
        },
        {
          h: '#olcu [data-o=k]',
          t: 'Gördün mü, bu kartla yeni bir ölçü belirdi: Kınanma. Gerçek yolda da böyledir, her şey ilk lazım olduğunda açılır, ben de o an anlatırım. Kınanma’dan korkma, 6 ve üstündeyken Hâl getirir.',
        },
        {
          h: '#olay .sec [data-i="1"]',
          t: 'Yanında yüzde olan seçim zar ister. Yüzde, tutma ihtimalidir. Ya Hızır de, buna bas.',
          z: [4, 5],
          y: () => s().f === 'sonuc',
        },
        {
          h: '#olay .cip',
          t: 'Aşk ola, tuttu! Ne kazandığın, ne kaybettiğin burada yazar. Kıl payı kaçsaydı yine olurdu, ama karşılığında bir bedel seçerdin.',
        },
        DEVAM,
        {
          h: '#mevsim',
          t: 'Bir devir yirmi dört duraktır, tahtayı bir dönünce mevsim değişir: kış, bahar, güz. Kışın karlı duraklar atlanır, baharda yaylalar açılır, güzün hasat bereketi de beyin bacı da artar. Üç mevsim bir yıl eder.',
        },
        {
          t: 'Yürümesini öğrendin. Bundan ötesi yolun süsü değil, kendisi: semah, söz, toprak, yoldaş, düş. Sıradan gidelim, yorulursan dur, kaldığın bölüm seni bekler.',
          r: 'sahne_dag',
        },
      ],
    },
    {
      ad: 'Semah, deyiş, Nefes',
      ne: 'İçin daralınca açılan üç kapı',
      r: 'sahne_direk',
      o: { h: 3, r: 7, nf: 3, ac: { k: 1, nf: 1 } },
      adim: [
        {
          t: 'Yol yalnız yürüyerek alınmaz can. Dönerek alınır, söyleyerek alınır, bazen de susup bir nefes vererek. Önce dönelim.',
          r: 'muzik_konya',
        },
        {
          h: '#olay [data-e=sema]',
          t: 'Hâlini açmanın en kısa yolu semahtır. 1 Rızık ister. Bas.',
          y: () => s().f === 'semah',
        },
        {
          h: '#olay .semd',
          t: 'İlk dönüş güvenli. Döndükçe kazancın artar, en çok dörde kadar. Ama düşersen hepsi gider, üstüne Kınanma ve Şüphe gelir.',
          iz: 'ritim',
        },
        {
          h: '#olay [data-sm=ritim]',
          t: 'Dönmenin iki yolu var. Zarla dönersen işi zara bırakırsın. Ritimle dönersen iş sende: halka daralıp ortadaki çembere değince dokun ya da boşluk tuşuna bas. Önce dört vuruş sayılır. Hadi, bendiri dinle.',
          iz: 'ritim',
          y: () => !RITIM.acikMi() && (s().f !== 'semah' || s().sem.n > 1),
        },
        {
          h: '#olay [data-sm=dur]',
          t: 'Vuruşu tuttun, bir dönüş daha senin. Sesi kapalı olan halkaya bakar, o da olur. Şimdi dur, kazancını topla.',
          gec: () => s().f !== 'semah',
          y: () => s().f !== 'semah',
        },
        {
          h: '#olay p:not(.yer)',
          t: () =>
            /üştün/.test(s().not)
              ? 'Düştün, olsun. Düşmeyen semah dönmemiştir. Bir dahakine ne zaman duracağını bilirsin. Yolda bir daha dene, el alışır.'
              : 'Semahın kabul ola. Üç dönüş yaranı uyuşturur, dördüncüde seyredenlerden biri ardına düşer. Ama zamanında duran kazanır, aç gözlü derviş düşer.',
        },
        {
          h: '#olay [data-e=deyis]',
          t: 'Yolda bazı karşılaşmalardan kulağına bir dize takılır. Üç dizen olunca kendi deyişini söylersin. Sende beş tane var, bas.',
          o: () => ({ diz: uyakli(), yapt: [], f: 'zar' }),
          iz: 'deyis',
          y: () => !!q('#deyis') && gorunur(q('#deyis')),
        },
        {
          h: '#deyis',
          t: 'Üç dize seç. Konusu neyse onu getirir: sofra dizesi lokma, aşk dizesi Hâl, kavga dizesi isyan. Üçü de aynı sesle biterse uyak tutar, bir Nefes de o verir. “Anladım” de, dizelerini seç, sonra söyle.',
          iz: 'deyis',
          kose: 1,
          y: () => s().yapt.includes('deyis') && !gorunur(q('#deyis')) && !OYUN.egit.mesgul(),
          don: () => !gorunur(q('#deyis')) && !s().yapt.includes('deyis') && !OYUN.egit.mesgul(),
        },
        {
          h: '#olay p:not(.yer)',
          t: 'Ağzına sağlık. Söylediğin dizeler gider, yolda yenileri gelir. Kadının kapısında söylenen söz başka, köy meydanında söylenen başka tutar.',
        },
        { h: '#olay [data-a=yuru]', t: 'Şimdi yola. Zar at.', z: [1, 1], y: () => s().f === 'yol' },
        {
          h: '#olay [data-a=nef]',
          t: 'Zarların kötü geldi. Dert etme, zara mahkûm değilsin. Bir Nefes harca, yolu kendin seç. Her pirden, her devirden bir Nefes gelir.',
          y: () => !!s().nef,
        },
        {
          h: '#olay .yollar',
          t: 'Bir ile altı arasında istediğin kadar git.',
          c: 'eg_sofra',
          y: () => s().f === 'kart',
        },
        {
          t: 'Üç kapıyı da gördün: ayağınla dönersin, dilinle söylersin, nefesinle seçersin. Hepsinin bir sırası var, sırası gelmeden zorlama.',
        },
      ],
    },
    {
      ad: 'Toprak, bey ve devlet',
      ne: 'Ortak yer, yapı, bayrak, emin ve hafiye',
      r: 'sahne_kasaba',
      o: {
        kon: 5,
        r: 7,
        s: 2,
        y: 4,
        mz: { A: 4, K: 6, T: 6, D: 3, C: 0 },
        ac: { k: 1, y: 1, mal: 1, mulk: 1 },
        mulk: { 9: 'bey', 14: 'bey' },
      },
      adim: [
        {
          t: 'Kış bitince devlet köyleri mezata çıkarır. Kimin parası varsa onun olur. Parası olan kim? Bey. Biz başka türlü alırız: bölüşerek.',
          r: 'sahne_koy',
        },
        {
          h: '#olay [data-e=ortak]',
          t: 'Burası boş, kimsenin değil. Yolumuzda lokma bölüşülür, toprak da öyle. Ortaklaştırırsan herkesin olur, her devirde bir kez seni doyurur. Bas.',
          y: () => s().mulk[s().kon] === 'ortak',
        },
        {
          h: '.kare.burada',
          t: 'Yeşil kâse ortak yeri gösterir. Kırmızı bayrak görürsen orası beyindir, durursan bac ister. Bey altı yere varırsa bac da artar.',
        },
        { h: '#kunye .g-toprak', t: 'Kimin kaç yeri var, burada yazar. Kırmızı beyin, yeşil ortağın.' },
        {
          h: '.ytas.emin',
          t: 'Şu atlıyı gördün mü? Tahrir emini. Teftiş dolmaya yaklaşınca yola çıkar. Kırmızı halkalı yere gider, varınca orayı beye verir. Bu sefer senin yerine geliyor.',
          o: () => A({ tef: 7, yapt: [], emin: { h: [s().kon], k: 20, b: 23, t0: 6 } }, 'tef'),
        },
        {
          h: '#olay [data-e=insa]',
          t: 'Yetişelim. İçinde yapı olan yere el süremez. “Bir şey kur”a bas.',
          y: () => s().f === 'insa',
        },
        {
          h: '#olay .yapilar',
          t: 'Heybendeki kereste, taş, demir, adak bunun içindir. Gücünün yettiği birini seç.',
          y: () => !!s().yapi[s().kon],
        },
        {
          h: '.kare.emhedef',
          t: 'Bak, yön değiştirdi. Köy kurtuldu, emeğin zayi olmaya. Her uğradığında orada bir şey bulacaksın, yaranı da burada sararsın.',
        },
        {
          h: '#olay [data-e=bayrak]',
          t: 'Beyin köyündesin, bayrağı tepende. Yoldaşın dört olunca ya da halkın öfkesi kabarınca o bayrağa el uzatabilirsin. Bas.',
          o: () => ({ kon: 9, yapt: [], emin: null, tef: 2, s: 2, isy: 5, mulk: { ...s().mulk, 9: 'bey' } }),
          iz: 'bayrak',
          y: () => s().f === 'bayrak',
        },
        {
          h: '#olay .sec',
          t: 'Üç yolu var: cesaretle yakarsın, dille sofra kurarsın, cezbeyle adamı utandırırsın. Hepsi zar ister, hepsinin bedeli var. Birini seç.',
          z: [5, 5],
          iz: 'bayrak',
          y: () => s().f !== 'bayrak' && !OYUN.egit.mesgul(),
        },
        {
          h: '#olcu [data-o=isy]',
          o: () => A({}, 'is'),
          t: 'Halkın öfkesi de birikir, adı İsyan. Dolunca borular çalar, o gün herkes tarafını seçer. Nefir üflersen çabuk dolar, ama Şüphe de duyar.',
        },
        {
          h: '.ytas.izci',
          t: 'Bir de fenerli adam var: hafiye. Şüphen artınca bıraktığın izi sürer, üç yürüyüşte yetişir. Ortak bir yerde konaklarsan köylü izini süpürür.',
          o: () => ({ yapt: [], izci: { k: 6, n: 3, b: 6, yer: 'Tekeli Dağı' }, emin: null }),
        },
        {
          h: '#olay [data-e=siz]',
          t: 'Köylüyü beklemeye vaktin yoksa yalan söyle. İzini ters yöne bıraktır. Bas.',
          iz: 'siz',
          y: () => s().f === 'soylenti',
        },
        {
          h: '#olay .sec',
          t: 'Geri mi yollarsın, ileri mi, yoksa bir çobana adak verip onu mu konuşturursun? Yalnız unutma: yolladığın yöne kendin yürürsen yalan çözülür.',
          z: [5, 5],
          iz: 'siz',
          y: () => s().f !== 'soylenti' && !OYUN.egit.mesgul(),
        },
        {
          t: 'Şüphe 10 olursa kaleye götürürler. Tarikat’ta ilk seferinde bir çıkış yolu ararsın, Marifet’te yalnız ilk dört yıl, Hakikat’te kapı bir daha açılmaz. Onun için sırtını hep ortak yere daya.',
          r: 'muzik_zindan',
        },
      ],
    },
    {
      ad: 'Yara, heybe ve hava',
      ne: 'Zar kaçınca ne olur, üstüne ne takarsın',
      r: 'sahne_pazar',
      o: { kon: 2, r: 7, ac: { k: 1, mal: 1 }, mz: MAL6 },
      adim: [
        {
          h: '#olay [data-a=yuru]',
          t: 'Bugün aksilik günü can, öyle ayarladım. Zar at.',
          z: [3, 3],
          y: () => s().f === 'yol',
        },
        { h: '#olay .yollar', t: 'Yürü.', c: 'eg_kahya', y: () => s().f === 'kart' },
        {
          h: '#olay .sec [data-i="0"]',
          t: 'Bir de tutmayan zar görelim. Bas, korkma, ben yanındayım.',
          z: [1, 1],
          o: () => ({ yara: [], yarad: -9, izad: -9, izci: null }),
          y: () => s().f === 'sonuc',
        },
        {
          h: '#olay .yarak',
          t: 'Zar çok kötü kaçınca yara alırsın. Hem güçtür hem yük: bir huyunu artırır, birini eksiltir. Yaralıyken bazı kapılar da yalnız sana açılır. Dert de derman da aynı yerdendir.',
        },
        DEVAM,
        {
          h: '#olay [data-e^=sar_]',
          t: 'Yarayı zaviyede, ziyarette ya da kendi yapında sararsın. İstersen sarma, onunla yürü. Şimdi bir türbedeyiz, sar.',
          o: () => ({ kon: 12, yapt: [], izci: null, sofra: {} }),
          y: () => !s().yara.length,
        },
        {
          h: '#kunye [data-es]',
          t: 'Yolda eline eşya geçer. Heybede duran işe yaramaz, üstüne takman gerek. İki eşya koydum heybene. Şeride bas.',
          o: () => A({ e: ['Teber', 'Çerağ', 'Keşkül'].filter(n => ESYALAR[n]).slice(0, 2), tk: [], yapt: [] }, 'esya'),
          y: () => !$('defterim').hidden,
        },
        {
          h: '#defterim .dkutu',
          t: 'Eşyayı tut, vücudundaki yerine sürükle. Altında nereye takıldığı yazar. Yeri boşsa yeşil, doluysa kırmızı yanar. Önce “Anladım” de, sonra birini tak.',
          kose: 1,
          y: () => s().tk.length > 0,
        },
        {
          h: '#defterim [data-kapa]',
          t: 'Yakıştı. Taktığın üstünde görünür, düşman da görür. Kapat, yola dönelim.',
          y: () => $('defterim').hidden,
        },
        {
          h: '#olay [data-e=tezgah]',
          t: 'Pazarda eşya akçeyle değil, malzemeyle değişilir. Tezgâha bakmak iki işinden yemez. Bas.',
          o: () => ({ kon: 1, yapt: [], mz: { ...MAL6, D: 6 } }),
          y: () => s().f === 'tezgah',
        },
        {
          h: '#olay .tez',
          t: 'Gücünün yettiğini al. Beğenmezsen aşağıdan vazgeç. Her devirde bir eşya alabilirsin.',
          y: () => s().f !== 'tezgah',
        },
        {
          h: '#olay',
          t: 'Göğe de bak. Yağmurda yol fazladan Rızık ister, fırtınada en çok üç durak gidersin, siste önünü göremezsin ama devlet de seni göremez: sise karışırsan bey toprağından bac vermeden geçersin.',
          o: () => ({ kon: 5, yapt: [], f: 'zar', hv: { t: 'yagmur', n: 3 } }),
          iz: 'hava',
        },
        { t: 'Heybeni ağır, gönlünü hafif tut diyenlere bakma. İkisi de hafif olsun. Geçelim.', r: 'sahne_gecit' },
      ],
    },
    {
      ad: 'Yoldaşlar ve halk',
      ne: 'Kiminle yürürsün, kim küser, kimden el alırsın',
      r: 'muzik_maras',
      o: {
        kon: 2,
        r: 8,
        y: 4,
        dost: [
          { id: 'durmus', b: 4 },
          { id: 'gulbahar', b: 4 },
        ],
        tanis: ['durmus', 'gulbahar'],
        ac: { k: 1, y: 1, yol: 1 },
        diz: [],
      },
      adim: [
        {
          h: '#kunye .g-boluk',
          t: 'Bu yol tek başına yürünmez. Durmuş ile Gülbahar ardına düşmüş. Altlarındaki çentikler sana bağlılıkları. Üstlerine basarsan ne işe yaradıklarını okursun.',
        },
        {
          h: '#olay [data-a=yuru]',
          t: 'Bir olay görelim, ne diyecekler bakalım. Zar at.',
          z: [2, 3],
          y: () => s().f === 'yol',
        },
        { h: '#olay .yollar', t: 'Seç, yürü.', c: 'eg_kopru', y: () => s().f === 'kart' },
        {
          h: '#olay .sec',
          t: 'Seçimin yanında bir yüz görüyorsan o yoldaşın gönlü ondan yana. Birini sevindirirken öbürünü küstürebilirsin. Herkesi memnun eden derviş görmedim. Seç birini.',
          y: () => s().f === 'sonuc',
        },
        {
          h: '#olay',
          t: 'Kim memnun kaldı, kim küstü, burada yazar. Bağı biten yoldaş bir gece kalkar gider. Çok seven ise sana kendi derdini açar.',
        },
        DEVAM,
        {
          h: '#olay .sec',
          t: 'İki yoldaşın arası bozulunca iş sana düşer. Birini haklı çıkarırsan öbürü kırılır. Üç dizen varsa bir deyişle aralarını da bulabilirsin. Bu sefer dizen yok, bir yol seç.',
          o: () => ({ f: 'kart', kart: 'ct_durmus_gulbahar' }),
          z: [5, 4],
          y: () => s().f === 'sonuc' || s().f === 'bedel',
        },
        {
          h: '#olay .sec',
          t: 'Kıl payı kaldı. İstediğin olur ama bir bedel seçersin.',
          gec: () => s().f !== 'bedel',
          y: () => s().f === 'sonuc',
        },
        DEVAM,
        {
          h: '#olay [data-e=karis]',
          t: 'Yoldaşın dışında halk var. “Halka karış” dersen o durağın gönlünü kazanırsın. Gönlü sende olan yerde zarların kolaylaşır. Bas.',
          o: () => ({ kon: 3, yapt: [], f: 'zar', kart: '', izci: null }),
          y: () => s().yapt.includes('karis'),
        },
        {
          h: '#topdugme',
          t: 'Bir de topluluklar var: Abdallar, Tahtacılar, Çepniler, Ahiler, daha niceleri. Her birinin duraklarında olayları olur. Bir toplulukla üç kere yakınlaşırsan ondan el alırsın, verdiği güç hep seninle kalır. Buradan bakarsın.',
        },
        {
          t: 'Devir başında sana bir niyet de sorulur: kimseye dilenmemek, kılıca el sürmemek gibi. Tutarsan karşılığı var, bozarsan için daralır. Verdiğin söz büyük olmasın, tuttuğun büyük olsun.',
          r: 'muzik_menzil',
        },
      ],
    },
    {
      ad: 'Makam, yol ve düş',
      ne: 'Yol ağacı, üç rütbe yolu, Kabz, Heyhat Sahrası',
      r: 'sahne_ruya',
      o: { kon: 2, h: 6, r: 8, ac: { k: 1, mal: 1 } },
      adim: [
        {
          h: '#kunye [data-agac]',
          t: 'Her olay sana Feyz verir. Feyz dolunca makamın yükselir, bir Himmet kazanırsın. İşte biri. Küçük ağaca bas.',
          o: () => A({ hm: 1, mk: 1, yt: [] }, 'agac'),
          y: () => !$('agac').hidden,
        },
        {
          h: '#agac [data-dalac]',
          t: 'Yol ağacı bu. Her dal bir güç verir, gövdeden uca doğru açılır. Himmetin hepsine yetmez, seçerek aç. Pirin himmeti üstüne ola, bu dalı aç.',
          y: () => s().yt.length > 0 && OYUN.agacDuruyor(),
        },
        {
          h: '#agac [data-kapa]',
          t: 'Güzel. Gerçek yolda bir ağacın daha olacak: yalnız senin dervişine ait, meyvesi başka. Kapat, dönelim.',
          y: () => $('agac').hidden,
        },
        {
          h: '#kunye .g-yol',
          o: () => A({ g: 4, t: 2, o: 3 }, 'yol'),
          t: 'Üç yol var: Kılıç, Tekke, Ortaklık. Hangisinde ilerlersen rütben artar. Rütbe hem güç verir hem yük, sonun da ona göre açılır. Hepsini birden yürümeye kalkma. Yol cümleden uludur, ama ayak ikidir.',
        },
        {
          h: '#olcu [data-o=dar]',
          o: () => A({ dar: 3 }, 'dar'),
          t: 'Huyuna ters bir şey yaparsan için daralır, buna Kabz derler. Beş olunca taşarsın. Huyuna uygun bir şey yaparsan boşalır. Seçimlerin altında “Huyuna ters” diye yazar.',
        },
        {
          h: '#olay [data-e=uyu]',
          t: 'Dokuzuncu makamda bir kapı daha açılır, o kapı gözünün içinde. Hâlin 3 ve üstüyse konakta uykuya yatarsın. Bas.',
          o: () => ({ mk: 9, h: 7, ruyad: 0, yapt: [], f: 'zar' }),
          y: () => s().f === 'kap',
        },
        {
          h: '#olay .kapilar',
          t: 'Burası Heyhat Sahrası. Zar yok, yol yok, para yok. Birkaç şey görünür, birine yürürsün. Kırk kadar düş var, diyarına göre de değişir. Beğendiğine bas.',
          y: () => s().f === 'kart',
        },
        {
          h: '#olay .sec',
          t: 'Düşte yaptığın elinde kalır. Doğrusu yanlışı yok, içinden geleni seç.',
          z: [5, 5],
          y: () => s().f === 'sonuc',
        },
        {
          t: 'Gerçek yolda üç durak sürer, sonra uyanırsın. Uyanınca ilk yürüyüşte bir zar fazla atarsın, çünkü düşünde yolu görmüşsündür. Her devirde bir kez uyunur.',
          r: 'sahne_r_agac',
        },
        {
          t: 'Yolda başka oyunlar da çıkar karşına: âşıklarla atışma, perdenin arkasında hayâl oynatma, pirlerle karşılaşma. Hepsi sırası gelince kendini anlatır. Üstüne gelince şaşırma, gül.',
          r: 'muzik_sivas',
        },
      ],
    },
    {
      ad: 'Anadolu ve yolun sonu',
      ne: 'Görevler, on diyar, sonlar ve başka donda doğmak',
      r: 'sahne_kale',
      o: { kon: 5, r: 8, ac: { k: 1, y: 1, mal: 1, mulk: 1, gorev: 1, yol: 1, agac: 1 }, mk: 3, mz: MAL6 },
      adim: [
        {
          h: '#olay .gvb',
          t: 'Haritada ünlem gördüğün yerde birinin derdi vardır. Tam karşında biri duruyor, dinle.',
          o: () => ({ kon: OYUN.egit.gorevYeri() ?? 5, yapt: [] }),
          y: () => s().f === 'kart',
        },
        {
          h: '#olay .sec [data-i="0"]',
          t: 'İşi alırsan adımları defterine yazılır. Karşılığı seçimin altında yazar. Al.',
          y: () => s().f === 'sonuc',
        },
        DEVAM,
        {
          h: '#andugme',
          t: 'Zaviyedeki ünlem bu diyarın asıl işidir: üç kapı gezilir, sonra pirine dönülür. O bitince Anadolu’nun öbür diyarları açılır.',
        },
        {
          h: '#olay [data-har]',
          t: 'Diyelim ki bitirdin. Zaviyede ya da geçitte dururken haritayı aç.',
          o: () => ({ kon: 0, yapt: [], f: 'zar', gecAd: -1, gv: { ...s().gv, bit: ['muhur'] } }),
          y: () => !$('anadolu').hidden,
        },
        {
          h: '#an-har',
          t: 'On diyar var, hepsi yürüyerek. Her birinin haritası, halkı, piri, düşü, müziği başka. Yanan yollar açık, sönükler o yoldaki işi bekliyor.',
          kose: 1,
        },
        {
          h: '#an-bil',
          t: 'Gitmeden kuralını oku. Kiminde kış iki lokma ister, kiminde su izini siler, kiminde semahta düşsen de Hâlin yarısı kalır. Kural bilen derviş aç kalmaz.',
        },
        { h: '#anadolu [data-kapa]', t: 'Kapat, son sözlerimi söyleyeyim.', y: () => $('anadolu').hidden },
        {
          t: 'Yıl dönüp yolun dolunca büyük sonlar açılır: dağa çıkarsın, zaviye açarsın, köyleri bir ova edersin. Yolu yeten İstanbul’a, padişahın karşısına kadar gider. Bir yolu seçip sonuna kadar yürü.',
          r: 'sahne_kale',
        },
        {
          t: 'Lokman biterse, Şüphen dolarsa yol yarıda kalır. Kalsın. Başka donda yeniden doğarsın, önceki ömrünün gölgesi karşına çıkar, bıraktığın bir şey seni bulur. Ömrün menakıbname olur, rafa kalkar, açıp okursun.',
          r: 'muzik_agit',
        },
        {
          h: '#sozdugme',
          t: 'Bilmediğin bir söz görürsen Sözlük’e bak, Ali ilmini artıra. “Nasıl oynanır” da sayfanın altında duruyor.',
        },
        { h: '#calar', t: 'Bu da müzik. Küçüğü burada durur, büyütürsen her parçayı resminden seçersin.' },
        { k: 'a', t: 'Dede, peki kazanmak nasıl oluyor?' },
        {
          t: 'Birini seçip sonuna kadar yürüyerek. Kimi dağa çıkar, kimi zaviye açar, kimi sofra kurar. Bunların hepsini aklında tutma, yolda sırası gelince yine söylerim. Hızır kılavuzun, Ali yoldaşın ola. Demin daim, yolun açık ola. Gerçeğe hû!',
          r: 'sahne_yol',
        },
      ],
    },
  ];
  const oku = () => {
      try {
        return JSON.parse(localStorage.getItem('terkidiyar_egitim_bolum') || '[]').filter(i => BOLUM[i]);
      } catch (e) {
        return [];
      }
    },
    // 1. bölüm (Çekirdek Isınma) bitince menü artık eğitimi zorlamaz; 2-7 isteğe bağlı ustalık bölümüdür
    bitti = i => {
      const L = [...new Set([...oku(), i])];
      try {
        localStorage.setItem('terkidiyar_egitim_bolum', JSON.stringify(L));
        if (L.includes(0) || L.length > BOLUM.length / 2) localStorage.setItem('terkidiyar_egitim', '1');
      } catch (e) {}
    };
  let izR = '',
    sonIz = '',
    ADIM = [],
    bl = 0,
    n = -1,
    acik = false,
    liste = false,
    hazir = false,
    saat = 0,
    bas_ = 0,
    bitince = null,
    yer = null;
  const kok = document.createElement('div');
  kok.id = 'egitim';
  kok.hidden = true;
  kok.innerHTML =
    '<div class="eg-isik" aria-hidden="true"></div><section class="eg-kutu" role="dialog" aria-live="polite" aria-label="Eğitim"><div class="eg-yuz" aria-hidden="true"></div><div class="eg-ic"><b class="eg-ad"></b><div class="eg-res" aria-hidden="true"></div><p></p><div class="eg-alt"><button class="eg-ileri">Anladım</button><span></span><button class="eg-birak">Bölümler</button></div></div></section><section class="eg-liste" role="dialog" aria-label="Eğitim bölümleri" hidden></section>';
  document.body.append(kok);
  const isik = kok.querySelector('.eg-isik'),
    kutu = kok.querySelector('.eg-kutu'),
    lis = kok.querySelector('.eg-liste');
  // BÖLÜM LİSTESİ: başta, bölüm bitince ve “Bölümler”e basınca gelir
  function listeAc(yeni) {
    liste = true;
    n = -1;
    const B = oku(),
      sira = BOLUM.findIndex((_, i) => !B.includes(i)),
      ilk = yeni !== undefined && yeni + 1 < BOLUM.length && !B.includes(yeni + 1) ? yeni + 1 : sira;
    $('agac').hidden = $('anadolu').hidden = $('defterim').hidden = true;
    const soz =
      yeni !== undefined
        ? sira < 0
          ? 'Hepsi bitti can. Artık yol senin. İstediğin bölüme yine bakabilirsin.'
          : yeni === 0
            ? 'Çekirdek ısınma bitti, eyvallah! Şimdi doğrudan yola çıkabilirsin; 2–7. bölümler isteğe bağlı ustalık rehberidir.'
            : `“${BOLUM[yeni].ad}” bitti, eyvallah. İstersen sürelim, istersen yola çık, burası kaçmaz.`
        : B.length
          ? sira < 0
            ? 'Hepsini görmüşsün. Neyi unuttuysan ona bak.'
            : 'Hoş geldin. Kaldığın yerden sürelim, ya da istediğin bölümü seç.'
          : '1. bölüm 2 dakikalık çekirdek ısınmadır; onu bitirince doğrudan yola çıkabilirsin. 2–7. bölümler isteğe bağlı ustalık rehberidir.';
    const ilkMenkibe =
      yeni === 0
        ? '<div class="eg-menkibe"><b>İlk Menkıbe Önizlemesi — Çırak Abdal</b><p>“1519 kışında Işıklar zaviyesinden ilk adımını attı. Bir zar, bir semah, bir avuç rızıkla yolun tadına baktı; asıl menkıbe şimdi başlıyor.”</p></div>'
        : '';
    lis.innerHTML = `<div class="eg-lkutu"><div class="eg-lust"><div class="eg-yuz" aria-hidden="true">${portreDede()}</div><div><h2>Eğitim</h2><p>${soz}</p></div></div>${ilkMenkibe}<div class="eg-bol">${BOLUM.map(
      (b, i) =>
        `<button data-b="${i}" class="${B.includes(i) ? 'tamam' : ''}${i === ilk ? ' sira' : ''}"><i style="background-image:url(${RESIM(b.r)})"></i><b>${i + 1}. ${b.ad}${i === 0 ? ' (Çekirdek)' : ''}</b><small>${b.ne}</small>${B.includes(i) ? '<em>Bitti</em>' : i === ilk ? '<em>Sırada</em>' : ''}</button>`,
    ).join(
      '',
    )}</div><div class="eg-lalt"><span>${B.length}/${BOLUM.length} bölüm bitti</span>${B.includes(0) ? '<button class="bas" data-b="yola">Şimdi gerçek yola çık</button>' : ''}<button data-b="cik">Ana menüye dön</button></div></div>`;
    lis.hidden = false;
    kok.classList.add('listede');
    (lis.querySelector('.sira') || lis.querySelector('button')).focus({ preventScroll: true });
  }
  function bolumAc(i) {
    liste = false;
    lis.hidden = true;
    kok.classList.remove('listede');
    bl = i;
    sonIz = '';
    ADIM = BOLUM[i].adim;
    OYUN.egit.basla({
      f: 'zar',
      ad: 'Çırak Abdal',
      tip: 'meczup',
      h: 3,
      k: 2,
      s: 1,
      r: 4,
      y: 2,
      nf: 3,
      d: 2,
      gun: ['Muharrem Dede’yle ısınma yürüyüşü.'],
      mulk: { 14: 'bey', 19: 'bey' },
      ...structuredClone(BOLUM[i].o),
    });
    adim(0);
  }
  const hedef = () => {
    const a = ADIM[n];
    if (!a?.h) return null;
    return [...document.querySelectorAll(a.h)].find(gorunur) || null;
  };
  // ritim, zar, yürüyüş ve kısa sahne sürerken eğitim çekilir, dokunuş oyuna gider
  const arada = () => RITIM.acikMi() || !!window.SONSAHNE?.acikMi() || OYUN.egit.mesgul();
  function yerles() {
    if (!acik || liste || n < 0) return;
    const e = hedef(),
      W = innerWidth,
      H = innerHeight;
    if (!e) {
      isik.style.cssText = 'left:50%;top:50%;width:0;height:0';
      kutu.style.left = (W - kutu.offsetWidth) / 2 + 'px';
      kutu.style.top = (H - kutu.offsetHeight) / 2 + 'px';
      return;
    }
    const r = e.getBoundingClientRect(),
      p = e.matches('.kare,.ytas') ? 13 : 7,
      x = Math.max(2, r.left - p),
      y = Math.max(2, r.top - p),
      w = Math.min(W - 2, r.right + p) - x,
      h = Math.min(H - 2, r.bottom + p) - y;
    isik.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    const kw = kutu.offsetWidth,
      kh = kutu.offsetHeight,
      ara = 16,
      L = [
        [x + w / 2 - kw / 2, y + h + ara],
        [x + w / 2 - kw / 2, y - kh - ara],
        [x - kw - ara, y + h / 2 - kh / 2],
        [x + w + ara, y + h / 2 - kh / 2],
        ...(ADIM[n].kose
          ? [
              [0, 0],
              [W, 0],
              [0, H],
              [W, H],
            ]
          : []),
      ].map(([a, b]) => [Math.max(8, Math.min(W - kw - 8, a)), Math.max(8, Math.min(H - kh - 8, b))]),
      ort = ([a, b]) =>
        Math.max(0, Math.min(a + kw, x + w) - Math.max(a, x)) * Math.max(0, Math.min(b + kh, y + h) - Math.max(b, y));
    L.sort((a, b) => ort(a) - ort(b));
    if (!yer || ort(yer) > ort(L[0]) + 4 || yer[0] + kw > W || yer[1] + kh > H) yer = L[0];
    // kutu basılacak yeri örtüyorsa “Anladım” ile çekilir
    if (ADIM[n].y) kok.querySelector('.eg-ileri').hidden = !ADIM[n].kose && ort(yer) < w * h * 0.05;
    kutu.style.left = yer[0] + 'px';
    kutu.style.top = yer[1] + 'px';
  }
  function goster() {
    const a = ADIM[n];
    hazir = true;
    yer = null;
    const t = typeof a.t === 'function' ? a.t() : a.t,
      d = a.k !== 'a',
      res = kok.querySelector('.eg-res');
    kok.querySelector('.eg-yuz').innerHTML = d ? portreDede() : portreAnil();
    kok.querySelector('.eg-ad').textContent = d ? 'Muharrem Dede' : 'Anıl';
    res.hidden = !a.r;
    res.style.backgroundImage = a.r ? `url(${RESIM(a.r)})` : '';
    kutu.querySelector('p').textContent = t;
    kok.querySelector('.eg-alt span').textContent = `${n + 1}/${ADIM.length}`;
    const b = kok.querySelector('.eg-ileri');
    b.hidden = !!a.y;
    b.textContent = n === ADIM.length - 1 ? 'Bölümü bitir' : 'Anladım';
    kok.classList.toggle('yap', !!a.y);
    kutu.classList.remove('gel');
    void kutu.offsetWidth;
    kutu.classList.add('gel');
    kok.classList.remove('bekle', 'cekil');
    const e = hedef();
    if (e) window.GORUN?.(e, { block: EN() < 860 ? 'center' : 'nearest', inline: 'nearest' });
    yerles();
    if (!a.y) b.focus({ preventScroll: true });
    else e?.matches('button') && e.focus({ preventScroll: true });
  }
  function adim(i) {
    while (i < ADIM.length && ADIM[i].gec?.()) i++;
    if (i >= ADIM.length) {
      bitti(bl);
      return listeAc(bl);
    }
    n = i;
    hazir = false;
    bas_ = Date.now();
    const a = ADIM[n];
    kok.classList.add('bekle');
    const yeniIz = a.iz || '',
      izDegisti = yeniIz !== sonIz;
    sonIz = yeniIz;
    OYUN.egit.izin(yeniIz);
    OYUN.egit.zar(a.z || []);
    OYUN.egit.kart(a.c || '');
    if (a.o || izDegisti) OYUN.egit.yama(a.o?.() || {});
    window.MOBIL?.hazirla(a.h || '');
    bak();
  }
  function bak() {
    if (!acik || liste) return;
    const a = ADIM[n];
    if (hazir) {
      const b = arada();
      kok.classList.toggle('bekle', b);
      if (b) return;
    }
    if (!hazir) {
      const e_ = hedef(),
        r_ = e_?.getBoundingClientRect(),
        im = r_ ? [r_.left, r_.top, r_.width, r_.height].map(Math.round).join() : '',
        dur = im === izR;
      izR = im;
      if (
        ((!a.h || (e_ && dur)) && !OYUN.egit.mesgul() && !arada() && Date.now() - bas_ > (AZ ? 60 : 420)) ||
        Date.now() - bas_ > 9000
      )
        goster();
    } else if (a.don?.()) adim(n - 1);
    else {
      yerles();
      if (a.y?.() && !OYUN.egit.mesgul()) adim(n + 1);
    }
  }
  // Yalnız gösterilen yere basılabilir
  const engel = ev => {
    if (!acik || ev.target.closest?.('#egitim,#calar,#muzik,#giris,#hata')) return;
    if (liste) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      return;
    }
    if (ev.target.closest?.('#menu') || arada()) return;
    const a = ADIM[n],
      e = hedef();
    if (hazir && a.y && (e?.contains(ev.target) || (a.h === '#olay .yollar' && ev.target.closest?.('.kare.hedef'))))
      return;
    if (OYUN.egit.mesgul()) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    if (hazir) {
      isik.classList.remove('vur');
      void isik.offsetWidth;
      isik.classList.add('vur');
    }
  };
  addEventListener('click', engel, true);
  function bitir(menuye) {
    if (!acik) return;
    acik = liste = false;
    clearInterval(saat);
    kok.hidden = lis.hidden = true;
    kok.classList.remove('listede');
    $('agac').hidden = $('anadolu').hidden = $('defterim').hidden = true;
    OYUN.egit.bitir();
    const f = bitince;
    bitince = null;
    if (menuye) f?.();
  }
  kok.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.b === 'cik') bitir(1);
    else if (b.dataset.b === 'yola') {
      bitir(0);
      OYUN.yeni();
    } else if (b.dataset.b) bolumAc(+b.dataset.b);
    else if (b.classList.contains('eg-birak')) listeAc();
    else if (hazir && ADIM[n].y) kok.classList.add('cekil');
    else if (hazir) adim(n + 1);
  });
  addEventListener('scroll', yerles, { passive: true });
  addEventListener('resize', () => {
    yer = null;
    yerles();
  });
  window.EGITIM = {
    acikMi: () => acik,
    adimda: () => (liste ? 'liste' : `${bl + 1}.${n + 1}`),
    bolum: BOLUM.length,
    ac: i => bolumAc(i),
    bitir,
    basla(f) {
      bitince = f;
      acik = true;
      kok.hidden = false;
      clearInterval(saat);
      saat = setInterval(bak, 110);
      listeAc();
    },
  };
}
