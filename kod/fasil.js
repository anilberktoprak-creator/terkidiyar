// FASIL: yolun içindeki beş küçük fasıl.
//  1. Açlık bölümü: ilk yığılışta kısa bir kurtuluş hikâyesi, sonunda bir geçim yolu öğrenilir (Hakikat kapısında yok)
//  2. Âşık meydanı: kulağında kalan dizelerle üç turluk atışma
//  3. Menkıbe düşü: yolda duyulan menkıbe sonra düşte yaşanır, düş anlatılana tam uymaz
//  4. Hayâl perdesi: gölge oyunu gecesi
//  5. Nerede kalmıştık: kayıtlı oyun açılınca Muharrem Dede son olanı hatırlatır
// Kartlar ve pencereler burada, oyuna bağlandığı yerler oyun.js içinde (FASIL. ile başlayanlar).
// c.oyn seçimi bir pencere açar, sonucu o pencere verir. c.mnk menkıbeyi düşe gönderir. c.uy düşte menkıbeye uyan seçim.
{
  let u = null;
  const S = new Proxy({}, { get: (_, a) => u?.S[a], set: (_, a, v) => ((u.S[a] = v), true) });
  const rast = L => L[Math.floor(Math.random() * L.length)],
    kos = (f, c) => ((c.kos = f), c),
    ne = (t, c) => ((c.ne = t), c),
    ek = (o, c) => Object.assign(c, o);
  const kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    ses = a => window.SES?.efekt(a);

  // ——— 1. AÇLIK ———
  const NASIP = {
    kesk: ['Kapı bilgisi', 'Köylerde dilenince Rızık 1 fazla'],
    sofra: ['Sofra bilgisi', 'Ortak yerler 1 fazla Rızık verir'],
    azik: ['Azık bilgisi', 'Her devir dönüşünde Rızık 2 fazla'],
  };
  const ak = (id, yr, kd, b, x, c) => ({
    id,
    yr,
    kd,
    b,
    x,
    c,
    n: 'İmaretler, zaviyeler ve köy sofraları yolcuyu parasız doyururdu; vakıf kayıtlarında “ayende ve revende”, gelen ve giden diye geçer. Bu sahne kurmacadır.',
    ozl: 1,
    ack: 1,
  });
  KARTLAR.acbolum = [
    ak(
      'ac_tandir',
      'ocak',
      'nine,cocuk',
      'Tandırın başında',
      'Gözünü açtığında tavan is karası, yanın sıcak. Bir nine ağzına ıslak ekmek değdiriyor. “Üç gündür konuşuyorsun,” diyor, “hepsi yemek adı.” Kapıda bir çocuk kaşığını saklamış, sana bakıyor.',
      [
        [
          'Yavaş yavaş ye',
          { r: 2, h: 1 },
          'Nine lokmaları saydı, sen saymadın. Onuncuda ellerin geri geldi, on ikincide adın.',
        ],
        [
          'Yarısını çocuğa ver',
          { r: 1, y: 1 },
          'Çocuk kaşığını çıkardı. Meğer aç değilmiş, sırasını bekliyormuş. İkiniz de güldünüz, karnın ağrıdı.',
        ],
        [
          '“Ben oruçluydum,” de',
          { r: 2, k: 1 },
          '“Oruç üç günde yıkılmaz,” dedi nine. “Sen inat etmişsin.” Tası bir daha doldurdu.',
        ],
      ],
    ),
    ak(
      'ac_agil',
      'ocak',
      'coban,kiz',
      'Çobanların ocağı',
      'Seni kepeneğe sarıp taşımışlar. Çoban sütü üfleyerek içiriyor. “Kurt sandık,” diyor. “Yaklaştık, kurttan zayıftın.” Kızı elindeki değneği hâlâ bırakmamış.',
      [
        ['Sütü iki elinle tut', { r: 2, h: 1 }, 'Tas elinde titredi, bir damla dökülmedi. Köpekler bile seyretti.'],
        [
          'Kıza değneği neden tuttuğunu sor',
          { r: 1, h: 1, A: 1 },
          '“Kalkarsan vururum, kalkmazsan ağlarım,” dedi. Kalktın. İkisini de yapmadı.',
        ],
        [
          '“Kurdun payını da ben yedim”',
          { r: 2, k: 1 },
          'Çoban uzun uzun güldü. Dağda o yıl iki kurt aç kalmış, ikisi de seni konuşmuş.',
        ],
      ],
    ),
    ak(
      'ac_kepcebasi',
      'ocak',
      'kocakari,abdal',
      'İmaret kazanının dibi',
      'Bir imaretin mutfağındasın. Aşçı kadın seni un çuvalına yaslamış, çuval sandıkları için iki kişi üstünden atlamış. “Kaşı yok, sesi yok,” diyor, “ama eli kaşık tutuyor, demek canlı.”',
      [
        ['Kazanın dibini sıyır', { r: 2, h: 1 }, 'Dibi tutmuş pilavın tadını sultan bilmez. Aşçı “sır kalsın,” dedi.'],
        [
          'Çuval gibi durmaya devam et',
          { r: 2, k: 1 },
          'Bir kâtip seni saydı: “Un, bir çuval, biraz kemikli.” Deftere girdin, erzak hanesine.',
        ],
        [
          'Kalk, tasları yıka',
          { r: 1, K: 1, A: 1 },
          'Kırk tas yıkadın. Kırk birincide kendi yüzün vardı, daha doymamıştı.',
        ],
      ],
    ),
    ak(
      'ac_ogren',
      'ocak',
      '',
      'Aç kalmamanın üç yolu',
      'Akşam, kül eşelenirken: “Seni bir kere buldum,” diyor seni doyuran. “İkinciyi sana öğreteyim de beni yorma. Üç yolu var, birini iyi bellersen yeter.”',
      [
        ne('Bundan sonra köylerde dilenince Rızık 1 fazla gelir', [
          'Kapı çalmasını öğren',
          { ns: 'kesk' },
          '“Kapıya iki kere vur, bir adım geri çekil. Açan seni değil, aradaki yeri görsün.” Denedin. Aradaki yer çok iyi karşılandı.',
        ]),
        ne('Bundan sonra ortak yerler 1 fazla Rızık verir', [
          'Sofra kurmasını öğren',
          { ns: 'sofra' },
          '“Bir ekmekle otur, iki ekmek der, üç ekmek çağır.” Hesabı anlamadın. Sofra anladı.',
        ]),
        ne('Bundan sonra her devir dönüşünde Rızık 2 fazla', [
          'Azık saklamasını öğren',
          { ns: 'azik' },
          '“Kuru ekmeği heybenin dibine koy, üstüne unutmayı koy.” Unuttun, mevsim dönünce buldun.',
        ]),
      ],
    ),
    ak(
      'ac_yola',
      'ocak',
      '',
      'Kapının eşiği',
      'Sabah. Ayakların seni tutuyor, eşik de. Heyben boş değil, dün gece birileri doldurmuş. Kapıda sıra bekleyen başka bir aç var, gözünü heybenden kaçırıyor.',
      [
        ['Heybeni al, dua bırak, çık', { r: 2 }, '“Dua hafif kalır,” dedi arkandan. “Bir gün sen de birini bul.”'],
        [
          'Sıradakine yarısını bırak',
          { r: 1, G: 1, h: 1 },
          'Yarısını aldı, onun da yarısını arkasındakine verdi. Sıra uzundu. Son görene göre hâlâ bitmemiş.',
        ],
        [
          'Bir gün daha kal, odun kır',
          { r: 1, K: 1, y: 1 },
          'Akşama odun bitti, yanında kıran biri belirdi. “Ben de bugün kalkıyorum,” dedi. Beraber çıktınız.',
        ],
      ],
    ),
  ];
  const AC1 = ['ac_tandir', 'ac_agil', 'ac_kepcebasi'];

  // ——— 2. ÂŞIK MEYDANI ———
  const as = (id, kd, ad, b, x, gec) => ({
    id,
    kd,
    b,
    x,
    as: ad,
    ozl: 1,
    n: 'Saz şairlerinin karşılıklı deyişmesi, ayak açma, taşlama ve muamma (askı) kısımlarıyla sonraki yüzyıllardan bilinir. 1519’da bu düzende yapıldığını gösteren bir kaynak yok, sahne kurmacadır. Dizeler ve bilmeceler oyunun kendi sözüdür.',
    c: [
      ek({ oyn: 'atis', ne: 'Üç tur: ayak, taşlama, muamma. Kulağındaki dizelerle cevap verirsin' }, [
        'Meydana otur, atış',
        {},
        '',
      ]),
      [
        'Kenara çök, dinle',
        { h: 1 },
        'Kendi kendine atıştı, iki tarafı da haklı çıkardı. Bir tek sen alkışladın, kime olduğunu sormadı.',
      ],
      gec,
    ],
  });
  KARTLAR.asik = [
    as(
      'as_dertli',
      'asik_dertli',
      'Dertsiz Dede',
      'Dertsiz Dede meydanda',
      'Çınarın altında halka olmuşlar, ortada bir ihtiyar, kucağında kopuz. “Adım Dertsiz,” diyor, “derdi olan karşıma otursun, bende yok, ödünç alacağım.” Halk sana bakıyor. Kaşsız olunca kalabalıkta saklanılmıyor.',
      [
        '“Benim derdim meşgul” de, geç',
        { k: 1, s: -1 },
        '“Dizeyi kaptırdım,” dedi, hemen tele vurdu. Akşama üç köy söylüyordu, senin adın yoktu. İyi oldu.',
      ],
    ),
    as(
      'as_zohre',
      'asik_zohre',
      'Zöhre Bacı',
      'Zöhre Bacı’nın kopuzu',
      'Kopuzun sapına kırmızı bir ip bağlamış. “Bağladığım her ip, susturduğum bir âşık,” diyor. İp uzun. Yanındaki kadınlar bir minder daha atıyor, minder sana doğru.',
      [
        'Minderi al, uyu',
        { r: 1, k: 1 },
        'Uyuyan adamla atışılmaz diye bir kanun yokmuş. Uykunda iki tur kaybetmişsin.',
      ],
    ),
    as(
      'as_veli',
      'asik_veli',
      'Kör Veli',
      'Kör Veli’nin askısı',
      'Gözleri kapalı bir ozan duvara bir çıkın asmış. “İçinde ne olduğunu bilen alsın,” diyor. “Ben de bilmiyorum, asarken bakmadım.” Yüzünü tam sana çeviriyor. “Sen, kaşı olmayan. Nefesinden belli.”',
      ['Çıkını kokla, git', { r: 1 }, 'İçinde kavurma varmış. “Koku benden,” dedi, “gerisi askıda.”'],
    ),
  ];
  // rakibin açılışı: iki dize, ikincisi ayağı açar
  const ACILIS = {
    ar: [
      ['Dertli çaldım, tel inledi', 'Gel de söyle, meydan pek dar'],
      ['Yolun tozu yüze vurdu', 'Kaşsız gelen neyi arar'],
      ['Ben bu telin ustasıyım', 'Karşımda dağ olsa susar'],
    ],
    an: [
      ['Sözüm vardır, dinle beni', 'Söze doymaz bu yaşlı can'],
      ['Kopuz dedi, ben işittim', 'Boş heybeyle dolmaz meydan'],
      ['Bir tel kopsa bin tel ağlar', 'Otur karşıma, sen de yan'],
    ],
    ez: [
      ['Ustam bana bir söz verdi', 'Söz ağırdır, çeken gülmez'],
      ['Nice yiğit geldi geçti', 'Bu meydanda düşen bilmez'],
      ['Bağım vardır, üzümü yok', 'Bekçisi var, bağ dinlemez'],
    ],
    im: [
      ['Ben sazımı dağa astım', 'Rüzgâr çalar, ben dinlerim'],
      ['Kapı kapı gezdim durdum', 'En sonunda bende evim'],
      ['Bilen gelsin, bilmez gelsin', 'İkisine birdir dilim'],
    ],
  };
  const TASLAMA = [
    ['ar', 'Kaşı yoktur, aklı nerde', 'Kel başına kuşlar konar'],
    ['ar', 'Heybesinde rüzgâr taşır', 'Yolda onu da kaybolar'],
    ['an', 'Post giymiş de ermiş sanır', 'Post koyunun, sen ne zaman'],
    ['an', 'Aynaya bak, ayna kaçsın', 'Yüzün sabun, sözün duman'],
    ['ez', 'Nefir çalar kulak sağır', 'Eşek bile böyle bilmez'],
    ['ez', 'Üç dizeyle âşık olmuş', 'Dördüncüyü kimse bilmez'],
    ['im', 'Sakal gitmiş, bıyık gitmiş', 'Sen nerdesin, der gözlerim'],
    ['im', 'Boş keşkülle söz satarsın', 'Karnım toktur, yok niyetim'],
  ].map(([a, b, c]) => ({ a, L: [b, c] }));
  const MUAMMA = [
    [
      ['Ben yürürüm, o yürümez', 'Ben biterim, o hiç bitmez'],
      ['Yol', 'Gölge', 'Su'],
    ],
    [
      ['Güneşte peşimden gelir', 'Karanlıkta kaçar gider'],
      ['Gölge', 'Hafiye', 'Köpek'],
    ],
    [
      ['Yedikçe büyür, doymaz hiç', 'Su verirsen ölür o genç'],
      ['Ateş', 'Kadı', 'Çocuk'],
    ],
    [
      ['Senindir, sen az söylersin', 'Elin dilinde gezinir'],
      ['Ad', 'Sır', 'Borç'],
    ],
    [
      ['Paylaştıkça hiç azalmaz', 'Sakladıkça ağır olur'],
      ['Sır', 'Ekmek', 'Taş'],
    ],
    [
      ['Dişi vardır, ekmek yemez', 'Kâkülünden geçer gider'],
      ['Tarak', 'Kurt', 'Orak'],
    ],
    [
      ['Dönüp durur, yol alamaz', 'Yediğini beyaz verir'],
      ['Değirmen', 'Semah eden', 'Koyun'],
    ],
    [
      ['Ağzı var da dili yoktur', 'Üflersen dağları tutar'],
      ['Nefir', 'Kuyu', 'Balık'],
    ],
    [
      ['Ne kapı var ne pencere', 'Kırılmadan can çıkamaz'],
      ['Yumurta', 'Zindan', 'Mezar'],
    ],
  ];
  const SEYIRCI = {
    tam: [
      'Halka “hayy!” diye uğuldadı.',
      'Bir ihtiyar dizini dövdü, sonra yanındakinin dizini.',
      'Kopuz bile bir an sustu.',
    ],
    yarim: [
      'Birkaç baş sallandı, birkaçı komşusuna baktı.',
      '“Fena değil,” dedi biri, eniştesiymiş gibi.',
      'Çocuklar güldü, büyükler düşündü.',
    ],
    yok: [
      'Bir öksürük duyuldu, o da kibardı.',
      'Rüzgâr geçti. Rüzgâr bile söz bekliyormuş.',
      'Bir horoz senin yerine cevap verdi.',
    ],
  };
  const atisSonuc = p =>
    p >= 5
      ? [
          { n: 1, h: 1, G: 1, A: 1, y: 1, izs: 1 },
          '{ad} kopuzunu yere koydu, bu bir kere olurmuş. “Yenildim,” demedi, “dinledim,” dedi. Halk senin son dizeni mırıldanarak dağıldı.',
        ]
      : p >= 3
        ? [
            { h: 1, G: 1, izs: 1 },
            'İkiniz de sustunuz, kim yendi belli olmadı. Halk iki tarafa da ekmek bıraktı, sonra ekmekler de karıştı.',
          ]
        : [
            { k: 1 },
            'Yenildin, halk sevindi, sen de biraz. {ad} kalkarken kulağına eğildi: “Üç gün sonra doğru cevap gelir aklına. Hep öyle olur, sakla onu.”',
          ];

  function pencere(id, ad, ic, tus) {
    const w = document.createElement('div');
    w.id = id;
    w.className = 'fspen';
    w.tabIndex = -1;
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-modal', 'true');
    w.setAttribute('aria-label', ad);
    w.innerHTML = ic;
    document.body.append(w);
    const f = ev => {
      if (ev.key === 'Tab') {
        const B = [...w.querySelectorAll('button:not(:disabled)')],
          i = B.indexOf(document.activeElement);
        ev.preventDefault();
        ev.stopPropagation();
        B[(i + (ev.shiftKey ? -1 : 1) + B.length) % B.length]?.focus();
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
      } else tus?.(ev);
    };
    addEventListener('keydown', f, true);
    acik = 1;
    w.focus({ preventScroll: true });
    return {
      w,
      sil() {
        acik = 0;
        removeEventListener('keydown', f, true);
        w.remove();
        document.getElementById('olay')?.focus?.({ preventScroll: true });
      },
    };
  }
  let acik = 0;

  function atisma(O, bit) {
    const D = DEYIS.D,
      k = O.kart,
      ayak = rast(
        Object.keys(ACILIS)
          .filter(a => O.elde.some(i => D[i][1] === a))
          .concat(O.elde.length > 3 ? [] : Object.keys(ACILIS)),
      ),
      tas = rast(TASLAMA),
      mu = rast(MUAMMA),
      TUR = ['Ayak açıldı', 'Taşlama', 'Muamma'];
    let tur = 0,
      puan = 0,
      kull = [],
      P = [],
      bekle = 0;
    const kisi = (ic, c) => `<svg class="as-kisi ${c}" viewBox="-20 -40 340 660" aria-hidden="true">${ic}</svg>`;
    const { w, sil } = pencere(
      'atisma',
      'Âşık atışması',
      `<div class="as-sahne" style="background-image:linear-gradient(#0a0f1e00 55%,#0a0f1ecc),url(${window.RESIM('sahne_' + O.yr)})"><h2>${kac(k.as)} ile atışma</h2><div class="as-puan" role="img"></div>${kisi(dervisSvg(O.tip, { tk: O.tk, kolsuz: 1 }), 'ben')}${kisi(KADRO.ciziv(k.kd), 'o')}<div class="as-soz ben" aria-live="polite" hidden></div><div class="as-soz o" aria-live="polite" hidden></div></div><div class="as-alt"></div>`,
    );
    const q = s => w.querySelector(s),
      alt = q('.as-alt'),
      K1 = window.KUKLA?.dervis(q('.as-kisi.ben'), O.tip),
      K2 = window.KUKLA?.yap(q('.as-kisi.o'), ''),
      soz = (kim, L) => {
        const e = q('.as-soz.' + kim);
        e.hidden = !L;
        if (L) {
          e.innerHTML = L.map(s => `<p>${kac(s)}</p>`).join('');
          if (!window.AZ) {
            e.classList.remove('gel');
            void e.offsetWidth;
            e.classList.add('gel');
            const A = kim === 'o' ? K2 : K1;
            A?.oyna(rast(['soyle', 'goster', 'kalp']));
            A?.konus?.(2.4);
          }
        }
      };
    K1?.durus({ bak: 1 });
    K2?.durus({ bak: 1 });
    const puanCiz = () => {
      q('.as-puan').innerHTML = [0, 1, 2]
        .map(i => `<i class="${P[i] === undefined ? '' : ['yok', 'yarim', 'tam'][P[i]]}"></i>`)
        .join('');
      q('.as-puan').setAttribute('aria-label', `${P.length} tur bitti, puan ${puan}, en çok 6`);
    };
    // doğaçlama: aklına gelen dize, huyu Dil olanın işine yarar
    const sansi = () => Math.max(15, Math.min(85, 28 + O.dil * 9));
    const dizeler = () => {
      const uy = i => (tur ? (D[i][0] === 'tas' ? 2 : D[i][1] === tas.a ? 1 : 0) : D[i][1] === ayak ? 2 : 0),
        E = O.elde
          .filter(i => !kull.includes(i))
          .map(i => [uy(i), Math.random(), i])
          .sort((a, b) => b[0] - a[0] || a[1] - b[1]);
      const L = E.filter(e => e[0] > 1).slice(0, 2);
      for (const e of E.filter(e => !L.includes(e)).sort((a, b) => a[1] - b[1])) if (L.length < 4) L.push(e);
      return L.sort((a, b) => a[1] - b[1]);
    };
    const etiket = i =>
      `<em style="--kr:${DEYIS.KONU[D[i][0]][1]}">${DEYIS.KONU[D[i][0]][0]}</em><u>${DEYIS.AYAK[D[i][1]]}</u>`;
    function basla() {
      bekle = 0;
      puanCiz();
      soz('ben', null);
      const L = tur === 0 ? rast(ACILIS[ayak]) : tur === 1 ? tas.L : mu[0];
      soz('o', L);
      ses('kart');
      const nasil =
        tur === 0
          ? `Ayağı o açtı: <u>${DEYIS.AYAK[ayak]}</u>. Aynı ayakta bir dizeyle karşılık ver.`
          : tur === 1
            ? `Seni taşladı. En iyi karşılık yine <b>Taşlama</b>. Bulamazsan ayağına uy: <u>${DEYIS.AYAK[tas.a]}</u>.`
            : 'Duvara bilmece astı. İçinde ne var?';
      const B =
        tur < 2
          ? dizeler()
              .map(
                ([p, , i]) =>
                  `<button data-as="${p}" data-dz="${i}"><b>${D[i][2]}</b><span>${etiket(i)}</span></button>`,
              )
              .concat(
                `<button data-as="d"><b>Aklına geleni söyle</b><span>Dilin tutarsa olur, %${sansi()}</span></button>`,
              )
          : mu[1]
              .map((s, i) => [Math.random(), `<button data-as="${i ? 0 : 2}" data-mu="${kac(s)}"><b>${s}</b></button>`])
              .sort((a, b) => a[0] - b[0])
              .map(x => x[1]);
      alt.innerHTML = `<p class="as-tur"><b>${tur + 1}. tur: ${TUR[tur]}.</b> ${nasil}</p><div class="as-sec ${tur > 1 ? 'uclu' : ''}">${B.join('')}</div>`;
      alt.querySelector('button')?.focus({ preventScroll: true });
    }
    function cevap(b) {
      if (bekle) return;
      bekle = 1;
      let p = b.dataset.as,
        s;
      if (p === 'd') {
        const ok = Math.random() * 100 < sansi(),
          L = D.map((_, i) => i).filter(
            i =>
              !O.elde.includes(i) &&
              (ok
                ? tur
                  ? D[i][0] === 'tas'
                  : D[i][1] === ayak
                : tur
                  ? D[i][0] !== 'tas' && D[i][1] !== tas.a
                  : D[i][1] !== ayak),
          );
        p = ok ? 2 : 0;
        s = L.length ? D[rast(L)][2] : 'Hû de, gerisi gelir';
      } else if (b.dataset.dz) {
        kull.push(+b.dataset.dz);
        s = D[+b.dataset.dz][2];
      } else s = b.dataset.mu + '!';
      p = +p;
      P.push(p);
      puan += p;
      soz('ben', [s]);
      puanCiz();
      ses(['olmadi', 'kart', 'tuttu'][p]);
      if (!window.AZ)
        setTimeout(() => {
          K2?.oyna(['gul', 'omuz', 'kalp'][p]);
          K1?.oyna(['utan', 'omuz', 'cosku'][p]);
        }, 900);
      const tut =
        tur > 1
          ? p
            ? 'Bildin.'
            : `Bilemedin. Cevap: ${mu[1][0]}.`
          : p > 1
            ? 'Tuttu.'
            : p
              ? 'Yarım tuttu.'
              : 'Ayağın kaydı.';
      alt.innerHTML = `<p class="as-tur" role="status"><b>${tut}</b> ${rast(SEYIRCI[['yok', 'yarim', 'tam'][p]])}</p><button class="ana" data-ileri="1">${tur > 1 ? 'Kalk, selam ver' : 'Sıradaki tur'}</button>`;
      alt.querySelector('button').focus({ preventScroll: true });
    }
    w.addEventListener('click', ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.as) return cevap(b);
      if (b.dataset.ileri) {
        if (tur++ < 2) return basla();
        K1?.sil();
        K2?.sil();
        sil();
        bit(puan);
      }
    });
    basla();
  }

  // ——— 3. MENKIBE DÜŞÜ ———
  const VN =
    'Hacı Bektaş Velâyetnâmesi’nde anlatılan menkıbeden uyarlandı. Konuşmalar ve düşteki sapmalar oyunun kendi sözüdür.';
  const MNK = {
    guvercin: {
      ad: 'Güvercin donu',
      kay: VN,
      ozet: 'Rum erenleri yolu kapayınca Hacı Bektaş güvercin olup üstlerinden uçmuş. Bir taşa konmuş. Hacı Doğrul doğan olup üstüne inmiş. Hünkâr silkinip insan olmuş, doğanı boğazından tutmuş, sonra bırakmış: “Er erin üstüne böyle gelmez. Biz size güvercin donunda geldik.”',
    },
    duvar: {
      ad: 'Yürüyen duvar',
      kay: 'Hacı Bektaş ile Seyyid Mahmud Hayrânî arasında anlatılan, başka veliler için de söylenen bir menkıbeden uyarlandı. Konuşmalar ve düşteki sapmalar oyunun kendi sözüdür.',
      ozet: 'Seyyid Mahmud aslana binmiş, eline yılandan kamçı almış, misafirliğe gelmiş. Hacı Bektaş bir duvara oturup “yürü” demiş, duvar yürümüş. “Canlıyı yürütmek kolay,” demişler, “cansızı yürütene söz yok.” Aslandan inen el öpmüş.',
    },
    ates: {
      ad: 'Ateşe giren semah',
      kay: 'Abdal Musa Velâyetnâmesi’nde anlatılan menkıbeden uyarlandı. Konuşmalar ve düşteki sapmalar oyunun kendi sözüdür.',
      ozet: 'Teke Beyi, Abdal Musa’yı yakmak için dağ gibi odun yığdırmış. Abdal Musa kalkmış, dervişleriyle semah döne döne yürümüş. Dağlar, ağaçlar, kayalar da arkasından yürümüş. Ateşe girmişler, ateş sönmüş, kimse yanmamış.',
    },
    cinar: {
      ad: 'Sırtta gelen çınar',
      kay: 'Âşıkpaşazâde ve Neşrî gibi 15. yüzyıl kaynaklarında Geyikli Baba için anlatılan menkıbeden uyarlandı. Konuşmalar ve düşteki sapmalar oyunun kendi sözüdür.',
      ozet: 'Sultan çağırmış, Geyikli Baba gitmemiş. Sonra bir gün, kimse çağırmadan, sırtında bir fidanla gelmiş, saray kapısının içine dikip dönmüş. Sultan İnegöl’ü bağışlamak istemiş, almamış: dervişlerine bir avuç yer yeter demiş.',
    },
  };
  const duy = (m, kd, b, x, c) => ({
    id: 'dy_' + m,
    kd,
    b,
    x,
    ozl: 1,
    c: [
      ek({ mnk: m, ne: 'Hâl +1. Birkaç konak sonra düşünde bu menkıbenin içine girersin' }, [
        'İçine al, düşüne sakla',
        { h: 1 },
        c,
      ]),
      [
        'Sen de ona bir menkıbe anlat',
        ['dil', 8],
        { G: 1, h: 1 },
        'Seninkinde de aynı ermiş vardı, bu sefer tavşan olmuştu. “Benimki daha eski,” dedi. “Benimki daha hızlı,” dedin.',
        { k: 1 },
        'Ortasında sonunu unuttun. Dinleyen tamamladı, senden iyi anlattı.',
      ],
      ['Çorbana bak, dinleme', { r: 1 }, 'Çorba güzeldi. Menkıbe de seni anlatıyordu aslında, kaçırdın.'],
    ],
    n: MNK[m].kay,
  });
  KARTLAR.duyum = [
    duy(
      'guvercin',
      'ihtiyar',
      'Güvercini anlatan ihtiyar',
      'Ocak başında bir ihtiyar elini kuş yapıp duvara gölgesini düşürüyor. “Yolu kapamışlar,” diyor, “o da <b>güvercin olup üstlerinden uçmuş</b>. Varmış, <b>bir taşa konmuş</b>. Hacı Doğrul doğan olmuş, tepesine inmiş. Hünkâr silkinmiş, <b>insan olup doğanı boğazından tutmuş, sonra bırakmış</b>.”',
      '“Uyurken kollarını örtme,” dedi ihtiyar. “Lazım olur.”',
    ),
    duy(
      'duvar',
      'kocakari,cocuk',
      'Duvara binen',
      'Kocakarı yıkık duvara oturmuş, torununu susturuyor. “Biri aslana binip gelmiş, elinde yılandan kamçı. Hünkâr <b>korkmamış, yerinden kalkmamış</b>. Oturduğu duvara <b>‘yürü’ demiş, duvar yürümüş</b>. Aslandaki utanmış inmiş, o da <b>yer gösterip yanına oturtmuş</b>.” Duvar hafifçe kıpırdıyor, ya da sana öyle geliyor.',
      'Duvardan kalkarken elinle iki kere vurdun. “At değil o,” dedi çocuk. “Daha değil,” dedi kocakarı.',
    ),
    duy(
      'ates',
      'oduncu',
      'Oduncunun ateşi',
      'Oduncu baltayı bırakmış, elini ateşe uzatıyor. “Bey odun yığdırmış, Abdal Musa’yı yakacak. O <b>kaçmamış, semaha kalkmış</b>. Dağ da kalkmış arkasından, taş da, ağaç da. <b>Hepsini yanına almış, bir tanesine git dememiş</b>. Sonra <b>döne döne ateşin içine girmiş</b>. Ateş utanmış.”',
      'Oduncu o gece bir kütüğü yakmadı. “Bu da belki yürüyecekti,” dedi.',
    ),
    duy(
      'cinar',
      'coban',
      'Sırtında ağaçla gelen',
      'Çoban fidanın dibini suluyor. “Sultan çağırmış, gitmemiş. <b>Çağrılmadığı gün gitmiş</b>, sırtında bir çınar. <b>Kapıdan girmiş, fidanı avluya dikmiş</b>, kimseye bir şey dememiş. Sultan koca İnegöl’ü vermiş, <b>almamış, bir avuç yer yeter</b> demiş. Çınar hâlâ orada, sultanlar değişti.”',
      'Çoban fidana “akşama kadar büyü” dedi. Fidan dinledi, ama hangi akşam olduğunu sormadı.',
    ),
  ];
  // düş kartı: m menkıbe, s sıra. Uyan seçim c.uy ile işaretli, düş anlatılana hiçbir zaman tam uymaz
  const dm = (m, s, yr, b, x, c, svg = '') => ({
      id: `dm_${m}${s}`,
      kapi: MNK[m].ad,
      b,
      x,
      c,
      dus: 1,
      dm: [m, s],
      yr,
      rs: svg,
      n: `<b>Duyduğun menkıbe:</b> ${MNK[m].ozet} ${MNK[m].kay}`,
    }),
    uy = c => ek({ uy: 1 }, c);
  KARTLAR.menkibe = [
    dm(
      'guvercin',
      1,
      'gecit',
      'Yolun kapandığı yer',
      'Kaşsız erenler yolu kapamış, kol kola. Hepsinin yüzü biraz sana benziyor. “Geçemezsin,” diyorlar, “burada zaten sen varsın.” Omuzlarında bir kaşıntı, sırtında tüyler.',
      [
        [
          'Kolların arasından zorla geç',
          { g: 1, k: 1 },
          'İki sen seni tuttu, üçüncüsü çelme taktı. Geçtin ama yarın orada kaldı.',
        ],
        uy([
          'Kollarını aç, tüylere bırak',
          { h: 1 },
          'Kanat değil kol gibi çırptın, yine de oldu. Aşağıda hepsi aynı anda başını kaldırdı, aynı ağızla “hıı” dedi.',
        ]),
        [
          'Sen de sıraya gir, kol kola dur',
          { y: 1, s: -1 },
          'Yolu biraz da sen kapadın. Kimse gelmedi. Kimseyi böyle iyi beklememiştin.',
        ],
      ],
      'kus',
    ),
    dm(
      'guvercin',
      2,
      'dag',
      'Konacak taş',
      'Menkıbedeki taş yerinde, ama üstünde uyuyan biri var. Kanatların ağrıyor. Uyuyan kaşsız, horluyor, horultusu da güvercin sesi.',
      [
        uy([
          'Yine de taşa kon, sessizce',
          { h: 1, n: 1 },
          'Ayakların taşa battı, taş hamur gibiydi. Uyuyan yer açtı, uyanmadı. İzin orada kaldı.',
        ]),
        [
          'Uyuyanın göğsüne kon',
          { h: 1, k: 1 },
          'Göğsü inip kalktıkça sen de inip kalktın. Rüyasında güvercin gördü. Seni gördü.',
        ],
        [
          'Konma, daha yükseğe çık',
          { h: 2, r: -1 },
          'Yükseldikçe taş küçüldü, sen de. Bir ara gökte yalnız kanat sesi vardı, kimin olduğu belli değildi.',
        ],
      ],
      'kus,tas',
    ),
    dm(
      'guvercin',
      3,
      'dag',
      'Tepeden inen doğan',
      'Gölge üstüne düşüyor. Doğan. Pençeleri açık, gözü sende. Tam inerken konuşuyor, ses senin sesin: “Ben de korkuyorum.”',
      [
        [
          'Kaç, kovuğa gir',
          { s: -2, k: 1 },
          'Kovuk doluydu, bütün güvercinler oradaydı. Doğan dışarıda uzun süre bekledi, sonra küstü.',
        ],
        [
          'Sen de doğan ol, karşısına çık',
          { g: 2, h: -1 },
          'İki doğan havada birbirine girdi. Yere düşen tüylerin hangisi kimin, ikiniz de seçemediniz.',
        ],
        uy([
          'Silkin, insan ol, tut ve bırak',
          { h: 2, n: 1 },
          'Boğazından tuttun, yüreği avucunda çarptı. Açtın avucunu. Uçmadı, omzuna kondu, uzun uzun utandı.',
        ]),
      ],
      'kus,tas,dogan',
    ),
    dm(
      'duvar',
      1,
      'yol',
      'Aslanın üstündeki',
      'Yolun ucunda toz. Aslana binmiş biri geliyor, elinde yılandan bir kamçı. Yaklaştıkça küçülüyorlar. Önünde durduklarında aslan bir kedi kadar, binen daha da az, ama kükremesi yerinde.',
      [
        uy([
          'Yerinden kalkma, “hoş geldin” de',
          { h: 1 },
          '“Korkmadın,” dedi, sevinmişti. Belli ki günlerdir korkmayan birini arıyordu, yorulmuş.',
        ]),
        [
          'Aslanı kucağına al, okşa',
          { G: 1, k: 1 },
          'Aslan mırladı. Binen “ayıp oluyor,” dedi ama o da gözlerini kapamıştı.',
        ],
        [
          'Yılanı elinden al',
          { g: 1, s: 1 },
          'Yılan bileğine dolandı, bilezik gibi durdu. “Kamçı gitti,” dedi adam, “şimdi neyle hızlanacağız?” Kimse acele etmiyordu.',
        ],
      ],
      'aslan',
    ),
    dm(
      'duvar',
      2,
      'harabe',
      'Binecek duvar',
      'Altında bir duvar var, yarısı yıkık. Duvar fısıldıyor: “Ben yürümem. Dedem yürümüş, dizleri gitmiş. Beni karıştırma.” Aslandaki bekliyor, bıyık altından gülüyor.',
      [
        [
          'Duvardan in, yaya yürü',
          { r: 1, s: -1 },
          'Yürüdün. Arkandan duvar “gördün mü, onun da ayağı varmış,” dedi. Kırılmadı, sen de.',
        ],
        [
          'Duvarı sırtına al',
          { g: 1, h: 1, r: -1 },
          'Bir taşını aldın, gerisi peşinden geldi. Ağırdı. Yürüyen kimdi, tartışmalı.',
        ],
        uy([
          'Taşı okşa, “yürü ya mübarek” de',
          { h: 1, n: 1 },
          'Duvar önce esnedi. Sonra bir adım attı, sonra utana utana bir adım daha. Dedesini görseydi keşke.',
        ]),
      ],
      'aslan,duvar',
    ),
    dm(
      'duvar',
      3,
      'koy',
      'İki binici',
      'Karşı karşıyasınız. Aslan yoruldu, duvar terledi. Halk toplanmış, kim kazandı diye bekliyor. Aslandaki inecek ama yer yok: “İnersem,” diyor, “yalnız ben kalırım.”',
      [
        [
          '“Kazandım” de, halka el salla',
          { G: 1, k: 2 },
          'Halk alkışladı. Duvar bozuldu, oracıkta duvar oldu, bir daha kımıldamadı.',
        ],
        uy([
          'Duvarda yana kay, yer aç',
          { h: 2, t: 1 },
          'Oturdu. Aslan duvara yaslandı, yılan güneşe uzandı. Halk kim kazandı diye beklemeyi bıraktı, çekirdek istedi.',
        ]),
        [
          'Değişelim de: o duvara, sen aslana',
          { h: 1, k: 1, o: 1 },
          'Aslan sana “sen daha hafifsin,” dedi. Duvar ona “sen de fena değilsin,” dedi. Herkes evine başkasının atıyla döndü.',
        ],
      ],
      'aslan,duvar',
    ),
    dm(
      'ates',
      1,
      'orman',
      'Yığılan odun',
      'Beyin adamları odun yığıyor, dağ kadar olmuş. En üstteki kütük senin oturduğun kütük. Biri sana bir dal uzatıyor: “Sen de koy, herkes koyuyor.” Dal sıcak.',
      [
        [
          'Dalı al, yığına koy',
          { r: 1, k: 1 },
          'Koydun. “Eline sağlık,” dediler. Yakacaklarının adını sordun, seninkini söylediler.',
        ],
        uy([
          'Dalı bırak, semaha kalk',
          { h: 1 },
          'Ayağa kalktın, etekliğin yoktu, dönünce oldu. Odun yığanlardan biri usul tuttuğunu fark edip elini cebine soktu.',
        ]),
        ['Gece olunca kaç', { s: -2, r: -1 }, 'Kaçtın. Dağ arkandan baktı, kalkacaktı, oturdu.'],
      ],
      'yigin',
    ),
    dm(
      'ates',
      2,
      'dag',
      'Arkandan yürüyenler',
      'Dönüyorsun. Arkanda bir gürültü: taşlar, ağaçlar, bir de tepe yürüyor. En arkada küçücük bir çalı, yetişemiyor, ağlıyor. Tepe “beklemeyelim,” diyor.',
      [
        [
          '“Siz dönün, ben giderim”',
          { h: 1, g: 1 },
          'Taşlar yerine oturdu, ağaçlar kök saldı. Gittiler. Sırtın birden ne kadar açıktı.',
        ],
        [
          'Tepenin üstüne çık, yolu göster',
          { t: 1, k: 1 },
          'Tepeye bindin. Yüksekten her şey sıraya girmiş gibi duruyordu. Çalıyı göremedin.',
        ],
        uy([
          'Dönmeyi yavaşlat, çalıyı bekle',
          { h: 1, y: 1 },
          'Çalı yetişti, eteğine tutundu. Tepe homurdandı ama o da nefes alacaktı zaten.',
        ]),
      ],
      'agaclar',
    ),
    dm(
      'ates',
      3,
      'r_ates',
      'Ateşin ağzı',
      'Ateş göğe varmış. Yaklaşıyorsun, sıcak değil, soğuk. İçinden bir ses: “Girme,” diyor ateş, “ben senden korkuyorum. Her giren beni söndürüyor.”',
      [
        uy([
          'Döne döne gir',
          { h: 2, n: 1 },
          'Girdin. Üşüyen birine sarılmak gibiydi. Söndü ama küsmedi, közünü avucuna bıraktı.',
        ]),
        [
          'Üstüne su dök',
          { s: -1, h: -1 },
          'Cızladı. Bey “hile var,” dedi, ateş “var,” dedi. İkisi ilk defa aynı fikirdeydi.',
        ],
        [
          'Yanına otur, ısın',
          { r: 1, h: 1 },
          'Soğuk ateşte ısındın, olur mu, düşte olur. Sabaha kadar bey odun attı, siz sohbet ettiniz.',
        ],
      ],
      'agaclar,ates',
    ),
    dm(
      'cinar',
      1,
      'orman',
      'Çağıran ulak',
      'Bir ulak nefes nefese: “Sultan seni çağırıyor.” Mektubu açıyorsun, içi boş. Ulak omzuna bakıyor. Orada ince bir fidan bitmiş, iki yaprağı var, kımıldıyor.',
      [
        ['Ulakla hemen git', { A: 2, k: 1 }, 'Vardınız. “Çağırmadım,” dedi sultan. Haklıydı, mektup boştu.'],
        [
          'Fidanı sök, mektubu cevapla',
          { s: -1, h: -1 },
          '“Gelemem” yazdın. Omzunda küçük bir delik kaldı, rüzgâr oradan ıslık çaldı.',
        ],
        uy([
          '“Bugün değil,” de, fidanı sula',
          { h: 1 },
          'Ulak bekledi, uyudu, çocukları oldu. Fidan bir karış uzadı. O gün, hiç kimse çağırmadan kalktın.',
        ]),
      ],
      'fidan',
    ),
    dm(
      'cinar',
      2,
      'kasaba',
      'Avlunun ortası',
      'Saray kapısı açık. Fidan sırtında ağaç olmuş, dalları kapıya sığmıyor. Avluda bir çukur var, ama içinde bir taht duruyor. Muhafız “ağaç giremez,” diyor, “ağaçsız adam girebilir.”',
      [
        uy([
          'Eğil, gir, tahtın dibine dik',
          { h: 1, o: 1 },
          'Kökler tahtı nazikçe kaldırdı, yana koydu. Muhafız defterine “bir adam girdi” yazdı. Ağaç hâlâ içeride.',
        ]),
        [
          'Ağacı dışarıda bırak, sen gir',
          { A: 1, k: 1 },
          'İçeride sana güzel bir gölge gösterdiler. Senin ağacınındı, dışarıdan düşüyordu.',
        ],
        [
          'Kapıyı sök, ağaca göre genişlet',
          { g: 1, s: 2, D: 1 },
          'Kapı genişledi, saray üşüdü. Sultan içeriden “kim o?” dedi, ilk defa merak ediyordu.',
        ],
      ],
      'agac',
    ),
    dm(
      'cinar',
      3,
      'r_agac',
      'Sultanın armağanı',
      'Sultan geliyor, tacını ağaca asmış. “Sana İnegöl’ü verdim,” diyor, avucunda küçücük bir şehir, bacaları tütüyor. İçinden biri sana el sallıyor, o da kaşsız.',
      [
        [
          'Şehri al, cebine koy',
          { A: 2, k: 2 },
          'Cebinde bir şehir, gece gürültüden uyunmadı. Vergi vermek isteyen bile oldu.',
        ],
        [
          'Şehri ağacın kovuğuna sakla',
          { o: 1, s: 1, h: 1 },
          'Kovuk büyüktü. İçindekiler tavanın yaprak olmasına çabuk alıştı. Sultan avucuna baktı, hafiflemişti.',
        ],
        uy([
          '“Bir avuç yer yeter,” de',
          { h: 2, o: 1 },
          'Sultan yere çömeldi, bir avuç yeri kendi eliyle gösterdi. Eline toprak bulaştı, silmeyi unuttu.',
        ]),
      ],
      'agac',
    ),
  ];
  const uyn = (id, b, x, c) => ({
    id,
    b,
    x,
    c,
    dus: 1,
    dmu: 1,
    yr: 'sedir',
    n: 'Bir efsaneyi baştan yaşayıp değişerek dönmek dünyanın birçok anlatısında vardır. Bu düş kurmacadır.',
  });
  KARTLAR.menkibe.push(
    uyn(
      'dm_tam',
      'Menkıbe sende',
      'Uyandın. Üstünde ne tüy var ne kül, ama avucun kapalı. Menkıbeyi baştan sona, bir adım şaşmadan yürüdün. Artık anlatan sensin, belki anlatılan da.',
      [
        [
          'Sabah ilk gördüğüne anlat',
          { G: 1, h: 2, fz: 6 },
          'Anlatırken bir yerini değiştirdin. Dinleyen fark etti: “Öyle değildi.” Nereden biliyordu?',
        ],
        [
          'Kimseye söyleme, taşı',
          { n: 2, t: 1, h: 1 },
          'İçinde sıcak bir taş gibi durdu. Ağır değildi, yalnız yerini belli ediyordu.',
        ],
      ],
    ),
    uyn(
      'dm_az',
      'Bir yeri eksik',
      'Uyandın. Menkıbeyi neredeyse tuttun, bir yerinde kendi bildiğini yaptın. O yer hâlâ açık, oradan hava geliyor.',
      [
        [
          'O eksiği sev',
          { h: 1, n: 1, k: 1 },
          'Eksik yerden bakınca dünya biraz yan duruyordu. Sen de yan durdun, düzeldi.',
        ],
        [
          'Sabah tamamla, öyle anlat',
          { G: 1, h: 1, fz: 3 },
          'Kendi yaptığını ermişe yazdın, ermişin yaptığını kendine. Kimse itiraz etmedi. Ermiş de.',
        ],
      ],
    ),
    uyn(
      'dm_sap',
      'Başka biri uyandı',
      'Uyandın. Uyuyan sendin, uyanan pek değil. Menkıbeyi bırakıp kendi yoluna sapmıştın, yol da sana. Düşten bir şey getirmişsin, elinde iki tane var, yalnız biri sığar.',
      [
        kos(
          S => yer(S, 'ofke'),
          ne('Yara: Soğumayan öfke. Cesaret +2, Dil −1', [
            'Düşteki yumruğu al',
            { yra: 'ofke', h: 1 },
            'Elin yumruk uyanmıştı. Açmadın. İçinde ne tuttuğunu kimseye söylemedin, kendine de.',
          ]),
        ),
        kos(
          S => yer(S, 'cunun'),
          ne('Yara: Cünun. Cezbe +2, Dil −2', [
            'Düşteki gülüşü al',
            { yra: 'cunun', h: 1 },
            'Gülüş sende kaldı, neye güldüğün düşte. Kahvaltıda birkaç kişi yer değiştirdi.',
          ]),
        ),
        [
          'İkisini de bırak, suya anlat',
          { h: 1, s: -1 },
          'Suya anlattın, su aldı götürdü. Aşağı köyde birinin o gece tuhaf bir düş gördüğü söylenir.',
        ],
      ],
    ),
  );
  const yer = (S, y) => (S.yara || []).length < 2 && !(S.yara || []).includes(y);

  // ——— düşün içindeki resimler: 1000x460 sahneye çizilir ———
  const INKK = '#2a1a18',
    cg = (w = 3) => `stroke="${INKK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const RESIM = {
    kus: t =>
      `<g class="fs-kus${t ? ' konuk' : ''}" transform="translate(${t ? 318 : 300} ${t ? 262 : 190}) scale(1.5)"><path d="M-62 10q-28 4-44 22 26 8 52-4z" fill="#c9d4e4" ${cg()}/><path d="M-60 8Q-34-30 14-26q18-26 42-14 14 8 10 24l16 8-18 6Q58 34 6 34-40 34-60 8z" fill="#f2f4fa" ${cg()}/><path d="M22 2Q46-6 58-20" fill="none" stroke="#7fc0a8" stroke-width="6" opacity=".8"/><circle cx="48" cy="-24" r="4.200" fill="${INKK}"/><path d="M36-34q8-5 14 1" fill="none" stroke="#c22f25" stroke-width="3"/><g class="fs-kanat"><path d="M-34 2Q-30-64 24-92 22-54 40-40 18-6-8 12z" fill="#dfe6f2" ${cg()}/><path d="M-14-6Q-8-44 18-66M0 0q8-28 26-42" fill="none" stroke="#9fb0c8" stroke-width="3"/></g>${t ? `<path d="M0 34v16M14 33v17M-6 52h12M8 52h12" stroke="#c9634a" stroke-width="4" stroke-linecap="round"/>` : ''}</g>`,
    tas: () =>
      `<g transform="translate(330 0)"><path d="M-130 442q-20-70 40-96 60-24 130-8 70 16 74 66 2 26-14 40z" fill="#8d92a8" ${cg(4)}/><path d="M-96 384q40-26 92-24M10 420q40-14 80-8" fill="none" stroke="#c4c9da" stroke-width="5" opacity=".7"/><path d="M-20 362l-4 10M6 360l2 11" stroke="${INKK}" stroke-width="4"/></g>`,
    dogan: () =>
      `<g class="fs-dogan" transform="translate(690 130)"><path d="M-20 0Q-90-70-190-60q40 20 44 40-34-6-56 4 50 10 74 34-24 0-36 12 60 10 108-8z" fill="#8a5a34" ${cg(4)}/><path d="M20 0Q90-70 190-60q-40 20-44 40 34-6 56 4-50 10-74 34 24 0 36 12-60 10-108-8z" fill="#8a5a34" ${cg(4)}/><path d="M-34-20Q0-54 34-20q12 56-34 96-46-40-34-96z" fill="#c98a4a" ${cg(4)}/><path d="M-14 24l6 8M8 24l-6 8M-12 44l6 8M10 44l-6 8" stroke="${INKK}" stroke-width="3"/><circle cx="-13" cy="-14" r="8" fill="#ffd76a" ${cg(2.6)}/><circle cx="13" cy="-14" r="8" fill="#ffd76a" ${cg(2.6)}/><circle cx="-13" cy="-13" r="3.600"/><circle cx="13" cy="-13" r="3.600"/><path d="M-7-5h14q3 12-6 20-1-7-8-20z" fill="#e0a92e" ${cg(2.6)}/><path d="M-27-28l22 12M27-28L5-16" ${cg(6)}/><path d="M-22 0q-4 18 2 30M22 0q4 18-2 30" stroke="#4a2a18" stroke-width="6" fill="none"/><path d="M-16 74l-14 30M-16 74l-2 34M-16 74l12 26M16 74l14 30M16 74l2 34M16 74l-12 26" stroke="#e0a92e" stroke-width="7" stroke-linecap="round"/></g>`,
    aslan: () =>
      `<g class="fs-aslan" transform="translate(640 330) scale(1.15)"><path d="M118-6q46-10 44-54 0-14 12-16" fill="none" stroke="${INKK}" stroke-width="15" stroke-linecap="round"/><path d="M118-6q46-10 44-54 0-14 12-16" fill="none" stroke="#e0a448" stroke-width="9" stroke-linecap="round"/><circle cx="175" cy="-78" r="12" fill="#8f4a22" ${cg()}/><g transform="translate(46 14) scale(.44) translate(-150 -430)">${KADRO.ciziv('seyh')}</g><path d="M-40 40v56h28V50M92 40v56h28V20" fill="#c98a36" ${cg()}/><path d="M-60-16Q-10-46 70-36q62 6 58 60-4 30-60 32H-30q-44-10-30-56z" fill="#e8b058" ${cg()}/><path d="M-14 48v50h30V50M62 50v48h30V44" fill="#e8b058" ${cg()}/><g class="fs-bas"><path d="M-70-92q18-16 38-8 22-10 38 6 20 2 22 24 14 16 2 34 2 22-18 28-12 18-34 12-22 10-38-6-22-2-26-22-14-16-4-34-2-22 20-34z" fill="#8f4a22" ${cg()}/><circle cx="-30" cy="-42" r="36" fill="#f0c070" ${cg()}/><path d="M-50-52q6-6 12 0M-24-52q6-6 12 0" fill="none" ${cg(3.4)}/><circle cx="-44" cy="-45" r="4"/><circle cx="-18" cy="-45" r="4"/><path d="M-38-34h14l-7 9zM-31-25q-2 10-14 8M-31-25q2 10 14 8" fill="#8e1d16" ${cg(2.6)}/></g><path class="fs-yilan" d="M66-86q18-30 34-12t30-14 26-16" fill="none" stroke="${INKK}" stroke-width="11" stroke-linecap="round"/><path class="fs-yilan" d="M66-86q18-30 34-12t30-14 26-16" fill="none" stroke="#4f8a4c" stroke-width="6" stroke-linecap="round"/></g>`,
    duvar: () =>
      `<g class="fs-duvar" transform="translate(110 372)">${[
        [0, 40, 64],
        [66, 40, 52],
        [120, 40, 70],
        [192, 40, 56],
        [14, 4, 58],
        [74, 4, 66],
        [142, 4, 54],
        [4, -32, 62],
        [68, -32, 54],
        [124, -32, 60],
      ]
        .map(
          ([x, y, w], i) =>
            `<path d="M${x} ${y}h${w}q3 16 0 33h${-w}q-3-16 0-33z" fill="${['#c9b48a', '#b8a078', '#d6c49c', '#ab9470'][i % 4]}" ${cg()}/>`,
        )
        .join(
          '',
        )}<path d="M40 74l-14 16M88 74l-8 18M150 74l10 18M206 74l14 16" ${cg(9)}/><path d="M40 74l-14 16M88 74l-8 18M150 74l10 18M206 74l14 16" stroke="#c9b48a" stroke-width="5" stroke-linecap="round"/></g>`,
    yigin: () =>
      `<g transform="translate(720 436)">${Array.from({ length: 26 }, (_, i) => {
        const s = [8, 7, 5, 4, 2],
          y = [0, 1, 2, 3, 4];
        let k = 0,
          n = i;
        while (n >= s[k]) {
          n -= s[k];
          k++;
        }
        const x = (n - (s[k] - 1) / 2) * 44;
        return `<g transform="translate(${x.toFixed(0)} ${-k * 36}) rotate(${((i * 37) % 17) - 8})"><path d="M-30-14h60v26h-60z" fill="${['#8f5530', '#a4683a', '#7a4526'][i % 3]}" ${cg()}/><ellipse cx="30" cy="-1" rx="7" ry="13" fill="#e3b880" ${cg(2.4)}/></g>`;
      }).join('')}</g>`,
    agaclar: () =>
      `<g class="fs-yuruyen">${[
        [560, 430, 1],
        [660, 440, 1.25],
        [770, 432, 0.95],
        [880, 440, 1.35],
      ]
        .map(
          ([x, y, o], i) =>
            `<g transform="translate(${x} ${y}) scale(${o})"><g class="fs-ag a${i}"><path d="M-10 0q6-40 0-70h20q-6 30 0 70l12 10M-10 0l-14 10" fill="#7a4526" ${cg()}/><path d="M-50-70q-14-34 16-46 4-34 36-32 30-6 38 28 30 10 14 44-20 24-52 14-34 10-52-8z" fill="${['#4f8a4c', '#3d7a5a', '#6b9a3c', '#2f6a4a'][i]}" ${cg()}/><circle cx="-10" cy="-96" r="3.500"/><circle cx="12" cy="-96" r="3.500"/></g></g>`,
        )
        .join(
          '',
        )}<g transform="translate(476 442)"><g class="fs-ag a1"><path d="M-22 0q-10-22 8-26 4-16 18-10 18-2 16 14 12 10 0 22z" fill="#8aa83c" ${cg()}/><circle cx="-4" cy="-16" r="2.600"/><circle cx="9" cy="-16" r="2.600"/><path d="M-6-8q-2 6-1 10" stroke="#7fc0e8" stroke-width="3"/></g></g></g>`,
    ates: () =>
      `<g class="fs-ates" transform="translate(700 448)"><path d="M-170 0q-40-90 20-150 4 40 30 46-20-100 60-190-4 70 40 96 10-70 60-120-6 80 36 120 20-20 16-50 60 70 40 140 30-10 34-40 30 80-14 148z" fill="#3f8fd0" ${cg(4)}/><path d="M-120 0q-20-60 24-104 6 34 26 34-10-70 40-122 4 60 42 80 14-30 10-56 48 60 40 104 20-6 24-28 16 50-10 92z" fill="#9fd8f4"/><path d="M-60 0q-10-40 20-66 6 24 22 22-2-40 22-66 6 50 36 66 10 24-6 44z" fill="#fff"/></g>`,
    fidan: () =>
      `<g class="fs-ag a0" transform="translate(262 168)"><path d="M0 0q-6-34 8-62" fill="none" stroke="${INKK}" stroke-width="9" stroke-linecap="round"/><path d="M0 0q-6-34 8-62" fill="none" stroke="#7a9a3c" stroke-width="5" stroke-linecap="round"/><path d="M6-54q-34-2-38-30 34-2 38 30zM8-60q8-32 38-32-4 34-38 32z" fill="#6bb04a" ${cg()}/></g>`,
    agac: () =>
      `<g class="fs-ag a2" transform="translate(660 442)"><path d="M-30 0q14-90-4-160l34 20 34-26q-18 76 0 166 14 6 34 8H-66q22-2 36-8z" fill="#8a5a34" ${cg(4)}/><path d="M-150-150q-40-60 10-100 0-66 74-66 40-46 96-18 66-16 84 40 60 26 34 86 6 54-60 60-50 34-104 6-50 26-90-2-34 10-44-6z" fill="#5a9a48" ${cg(4)}/><path d="M-96-210q20-26 50-20M20-260q34-16 56 6M60-180q30 4 44-18M-40-170q26 14 50-2" fill="none" stroke="#a9d078" stroke-width="6" stroke-linecap="round"/></g>`,
  };

  // ——— 4. HAYÂL PERDESİ ———
  KARTLAR.hayal = [
    {
      id: 'hz_perde',
      yr: 'ocak',
      kd: 'hayalci,cocuk',
      ozl: 1,
      b: 'Hayâl perdesi',
      x: 'Handa bir çarşaf germişler, arkasında tek bir mum. “Mısır’dan geldim,” diyor ince parmaklı biri, elinde deriden kesilmiş insanlar. “Orada sultan da seyretti. Bir gecelik gölge, bedeli bir gülüş.” Çocuklar en öne oturmuş, kadının kâhyası arkaya, sen ortaya.',
      c: [
        ek({ oyn: 'hayal', ne: 'Oyun başlar. Perdedeki derviş ne yapacak, sana sorulur' }, ['Otur, seyret', {}, '']),
        [
          'Perdenin arkasına değil, mumun yanına bak',
          { n: 1 },
          'Mum da oynuyordu, kimse ona bakmıyordu. Göz göze geldiniz, ikiniz de titrediniz.',
        ],
        [
          'Kâhyanın yerine otur',
          { k: 1, s: 1, G: 1 },
          'Kâhya ayakta kaldı, gölgesi perdeye düştü. Halk en çok ona güldü, oyunun parçası sandı.',
        ],
      ],
      n: 'Gölge oyununun adı o devirde “hayâl-i zıl”dır; Karagöz adı 17. yüzyılda görülür. Yavuz Selim’in 1517’de Mısır’da bir gölge oyunu seyrettiği ve oynatanı İstanbul’a götürmek istediği yazılır. 1519’da Anadolu’da bir handa böyle bir perde kurulduğuna dair kaynak yok, bu gece ve oyunun sözleri kurmacadır.',
    },
  ];
  const HZ1 = [
    [
      'Kadının kavuğunu kap',
      { k: 1, G: 1 },
      'Kavuk perdede uçtu, dervişin başına kondu. İçinden bir kavuk daha çıktı, ondan bir daha. En sonuncusu boştu.',
      'kavuk',
    ],
    [
      'Eğil, selam ver',
      { s: -1, r: 1 },
      'Derviş öyle eğildi ki başı yere, ayağı göğe geldi. Kadı da eğildi, geri kalmamak için. Kimse önce doğrulamadı.',
      'selam',
    ],
    [
      'Kadıya sırtını dön, seyirciye bak',
      { h: 1, n: 1 },
      'Deriden derviş döndü, sana baktı. Kaşı yoktu, gözü bir delikti, delikten mum görünüyordu. Göz kırptın, kırptı.',
      'bak',
    ],
  ];
  const HZ2 = [
    [
      'Muma üfle',
      { h: 1, s: -1 },
      'Karanlık. Bey “bu karanlık kimin?” diye bağırdı, tapusunu aradı. Mum yanınca perdede yalnız sen vardın, o da az.',
      'ufle',
    ],
    [
      'Beyi muma yaklaştır, büyüsün',
      { G: 1, k: 1 },
      'Büyüdü, perdeye sığmadı, burnu tavana vardı. Sonra o kadar büyüdü ki yalnız burnu kaldı. Bir çocuk burna güldü, burun kaçtı.',
      'buyut',
    ],
    [
      'Perdenin arkasına geç',
      { h: 1, t: 1 },
      'Arkaya geçtin. Kadı da, bey de, derviş de aynı elin parmaklarındaydı. Usta fısıldadı: “Öndekiler üç kişi sanıyor. Söyleme.”',
      'arka',
    ],
  ];
  // Perdede ne oynanacağını oyuncu seçer, oyunun sözü o devrin sonuna kadar köylerde dolaşır (oyun.js perde)
  const HZ0 = [
    [
      'Taşlama',
      { k: -1, s: 1 },
      'Usta kavuklu bir gölge çıkardı, kâhya boğazını temizledi. Çocuklar şimdiden gülüyordu.',
      'tas',
      'Kınanma −1, Şüphe +1. Bu devir nefir İsyan’ı 1 fazla artırır, Kınanma getirmez',
      'Taşlama köye senden önce vardı. Bu devir nefir üfleyince Kınanma gelmez, İsyan 1 fazla artar.',
    ],
    [
      'Paylaşma oyunu',
      {},
      'Usta deriden bir kazan çıkardı, dibi delik. Işık delikten sızdı, herkese yetti.',
      'sofra',
      'Bu devir dilenince Rızık 1 fazla',
      'Kazanın hikâyesi kapı kapı gezdi. Bu devir dilenince Rızık 1 fazla gelir.',
    ],
    [
      'Sabır kıssası',
      { h: 1 },
      'Usta küçük bir kandil çıkardı, uzun süre yakmadı. Beklediniz. Kıssa buymuş, ama devamı da varmış.',
      'sabir',
      'Hâl +1. Bu devir Teftiş iki yürüyüşte bir durur',
      'Kıssayı emin de duydu, atının dizginini gevşetti. Bu devir Teftiş iki yürüyüşte bir durur.',
    ],
  ];
  const PSIM = {
    tas: '<path d="M8 34q-2-20 16-22 18 2 16 22z" fill="#fff3d0"/><path d="M11 24q13-8 26 0M10 30q14-7 28 0" fill="none"/><circle cx="24" cy="9" r="4" fill="#c22f25"/>',
    sofra:
      '<path d="M7 20h34q0 20-17 20T7 20z" fill="#b5532f"/><path d="M4 20h40" stroke-width="4"/><path d="M17 14q-4-5 0-9M25 14q-4-5 0-9M33 14q-4-5 0-9" fill="none"/>',
    sabir:
      '<path d="M10 28h28q-3 13-14 13T10 28z" fill="#2f8f9a"/><path d="M24 6q10 11 0 20-10-9 0-20z" fill="#ff9a2e"/>',
  };
  const perdeSimge = t =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#2a1a18" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round">${PSIM[t]}</g></svg>`;
  const hayalSonuc = (a, b, c) => {
    const e = {},
      z = HZ0[c];
    if (z) S.hzy = { t: z[3], d: S.yil + '-' + S.d, y: 1 };
    for (const q of [HZ1[a][1], HZ2[b][1], z?.[1]]) for (const i in q) e[i] = (e[i] || 0) + q[i];
    for (const i in e) if (!e[i]) delete e[i];
    return [
      e,
      HZ2[b][2] +
        ' Mum söndü, çarşafı katladılar. Gölgeler katlanmadı, sizinle beraber dağıldı.' +
        (z ? ' ' + z[5] : ''),
    ];
  };
  function hayal(O, bit) {
    const NS = 'http://www.w3.org/2000/svg';
    const kafa = (x, o, t) =>
      `<g transform="translate(${x} 900) scale(${o})">${t === 'k' ? '<path d="M-70 0q0-86 46-104-26-60 24-72 50 12 24 72 46 18 46 104z"/><path d="M-20-168l20-92 20 92z"/>' : t === 's' ? '<path d="M-74 0q0-90 46-106-44-14-30-52 58-50 116 0 14 38-30 52 46 16 46 106z"/>' : '<path d="M-66 0q0-80 44-98-22-62 22-70 44 8 22 70 44 18 44 98z"/>'}</g>`;
    const { w, sil } = pencere(
      'hayal',
      'Hayâl perdesi',
      `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<radialGradient id="hzisik" cx=".5" cy=".62" r=".72"><stop offset="0" stop-color="#fff6d0"/><stop offset=".34" stop-color="#ffdf94"/><stop offset=".72" stop-color="#eda24e"/><stop offset="1" stop-color="#a4521f"/></radialGradient>
<radialGradient id="hzal"><stop offset=".35" stop-color="#ff9a3a" stop-opacity=".42"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
<pattern id="hzdelik" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="23" height="23" fill="#fff"/><circle cx="8" cy="8" r="2.100" fill="#000"/></pattern><mask id="hzm" maskUnits="userSpaceOnUse" x="-60" y="-120" width="460" height="780"><rect x="-60" y="-120" width="460" height="780" fill="url(#hzdelik)"/></mask>
<filter id="hzderi" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="saturate" values="1.700"/><feGaussianBlur stdDeviation=".7"/></filter>
<pattern id="hzkum" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#7a1a18"/><path d="M32 6l9 17 17 9-17 9-9 17-9-17-17-9 17-9z" fill="#e0a92e"/><circle cx="32" cy="32" r="6" fill="#16345e"/><circle cx="0" cy="0" r="6" fill="#2f8f9a"/><circle cx="64" cy="0" r="6" fill="#2f8f9a"/><circle cx="0" cy="64" r="6" fill="#2f8f9a"/><circle cx="64" cy="64" r="6" fill="#2f8f9a"/></pattern><clipPath id="hzkes"><rect x="330" y="120" width="940" height="560"/></clipPath></defs>
<rect width="1600" height="900" fill="#170b16"/><path d="M0 700h1600v200H0z" fill="#24101a"/><g class="hz-isilti"><rect width="1600" height="900" fill="url(#hzal)"/></g>
<rect x="266" y="56" width="1068" height="688" fill="url(#hzkum)" stroke="#2a1a18" stroke-width="6"/><rect x="318" y="108" width="964" height="584" fill="#e0a92e" stroke="#2a1a18" stroke-width="5"/>
<g class="hz-perde"><rect x="330" y="120" width="940" height="560" fill="url(#hzisik)"/><path d="M430 120q8 280-4 560M640 120q-8 280 4 560M980 120q8 270-2 560M1160 120q-6 280 2 560" stroke="#c9782e" stroke-width="3" opacity=".25" fill="none"/></g>
<g clip-path="url(#hzkes)"><path d="M330 652h940" stroke="#5a2a18" stroke-width="10" opacity=".55"/><g class="hz-golge"></g></g>
<rect class="hz-kara" x="330" y="120" width="940" height="560" fill="#0d0610" opacity="0"/>
<g fill="#0c0509">${kafa(250, 1.15, 'k')}${kafa(470, 0.8, 'c')}${kafa(610, 0.74, 'c')}${kafa(770, 1.3, '')}${kafa(960, 0.78, 'c')}${kafa(1130, 1.2, 'k')}${kafa(1370, 1.35, 's')}</g></svg><div class="hz-alt"><p aria-live="polite"></p><div class="hz-dug"></div></div>`,
      ev => {
        if ((ev.key === ' ' || ev.key === 'Enter') && !ev.target.closest?.('button')) ileri();
      },
    );
    const G = w.querySelector('.hz-golge'),
      yazi = w.querySelector('.hz-alt p'),
      dug = w.querySelector('.hz-dug'),
      T = {};
    let sira = 0,
      sec1 = 0,
      mesgul = 0,
      bitti_ = 0;
    // tasvir: içi değişmeyen deri, dışı çubuğun ucunda oynar. Arkada sopası görünür
    class Tasvir {
      constructor(ic, x, o = {}) {
        this.x = x;
        this.h = x;
        this.y = this.y2 = o.y || 648;
        this.b = o.b || 0.62;
        this.b2 = this.b;
        this.yon = o.yon || 1;
        this.yg = this.yon;
        this.f = Math.random() * 6;
        this.ziyan = 0;
        this.eg = 0;
        this.eg2 = 0;
        const g = (this.g = document.createElementNS(NS, 'g'));
        g.innerHTML = o.ham
          ? ic
          : `<path d="M150 300L${150 + 90} 900" stroke="#5a2a18" stroke-width="12" opacity=".5"/><g mask="url(#hzm)"><g filter="url(#hzderi)">${ic}</g></g>`;
        this.ham = o.ham;
        G.append(g);
        this.koy();
      }
      koy() {
        const z = Math.abs(Math.sin(this.f)) * this.ziyan;
        this.g.setAttribute(
          'transform',
          `translate(${this.x.toFixed(1)} ${(this.y - (z * 26 * this.b) / 0.62).toFixed(1)}) rotate(${(this.eg + Math.sin(this.f) * this.ziyan * 5).toFixed(1)}) scale(${(this.b * this.yg).toFixed(3)} ${this.b.toFixed(3)})${this.ham ? '' : ' translate(-150 -604)'}`,
        );
      }
      tik(d) {
        const m = this.h - this.x,
          a = Math.min(Math.abs(m), (this.hiz || 240) * d);
        this.x += Math.sign(m) * a;
        const v = Math.abs(m) > 2 ? 1 : this.oyna_ > 0 ? 1 : 0;
        if (this.oyna_ > 0) this.oyna_ -= d;
        this.ziyan += (v - this.ziyan) * Math.min(1, d * 7);
        this.f += d * 11;
        this.yg += (this.yon - this.yg) * Math.min(1, d * 9);
        this.b += (this.b2 - this.b) * Math.min(1, d * 1.8);
        this.y += (this.y2 - this.y) * Math.min(1, d * 1.8);
        this.eg += (this.eg2 - this.eg) * Math.min(1, d * 5);
        this.koy();
      }
      oyna(s = 1.4) {
        this.oyna_ = s;
        return this;
      }
      git(x, hiz) {
        this.h = x;
        this.hiz = hiz;
        if (window.AZ) this.x = x;
        return this;
      }
    }
    const L = () => Object.values(T);
    let son = 0,
      no = 0;
    const kare = t => {
      if (!w.isConnected) return;
      no = requestAnimationFrame(kare);
      if (t - son < 24) return;
      const d = son ? Math.min(0.08, (t - son) / 1000) : 0.02;
      son = t;
      if (document.hidden) return;
      if (window.AZ) {
        for (const a of L()) {
          a.x = a.h;
          a.yg = a.yon;
          a.b = a.b2;
          a.y = a.y2;
          a.eg = a.eg2;
          a.ziyan = 0;
          a.koy();
        }
        return;
      }
      for (const a of L()) a.tik(d);
      w.querySelector('.hz-perde').style.opacity = 0.94 + 0.05 * Math.sin(t / 170) + 0.03 * Math.sin(t / 61);
    };
    requestAnimationFrame(kare);
    const GEMI = `<g transform="scale(1.25)"><path d="M-190-60h380q-30 90-110 96H-90q-80-10-100-96z" fill="#8f3a1c" stroke="#3a140c" stroke-width="6"/><path d="M-170-34h340M-150-8h300" stroke="#ffcf7a" stroke-width="5" stroke-dasharray="4 14"/><path d="M-60-64v-250M70-64v-210" stroke="#3a140c" stroke-width="10"/><path d="M-66-300q-110 60-96 210h96zM-52-300q96 70 90 210h-90z" fill="#1f7a6a" opacity=".85" stroke="#3a140c" stroke-width="5"/><path d="M78-262q92 60 86 176H78z" fill="#c22f25" opacity=".85" stroke="#3a140c" stroke-width="5"/><path d="M-60-318h64l-18 14 18 14h-64z" fill="#e0a92e" stroke="#3a140c" stroke-width="4"/><g fill="#ffe9b0"><circle cx="-110" cy="-150" r="7"/><circle cx="-96" cy="-190" r="7"/><circle cx="-4" cy="-160" r="7"/><circle cx="-14" cy="-210" r="7"/><circle cx="120" cy="-140" r="7"/><circle cx="110" cy="-180" r="7"/></g><path d="M-250 44q30-22 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#16507a" stroke-width="12"/></g>`;
    const KAVUK =
      '<g><path d="M-52 10q-14-52 52-60 66 8 52 60z" fill="#fff3d0" stroke="#3a140c" stroke-width="6"/><path d="M-44-10q44-24 88 0M-50 4q50-20 100 0" stroke="#3a140c" stroke-width="4" fill="none"/><circle cx="0" cy="-54" r="10" fill="#c22f25" stroke="#3a140c" stroke-width="5"/></g>';
    const yaz = t => {
      yazi.textContent = t;
      if (!window.AZ) {
        yazi.classList.remove('gel');
        void yazi.offsetWidth;
        yazi.classList.add('gel');
      }
    };
    const sor = (C, f) => {
      mesgul = 1;
      dug.innerHTML = C.map(
        (c, i) =>
          `<button data-hz="${i}" ${c[4] ? 'class="hz-oy"' : ''}>${c[4] ? perdeSimge(c[3]) : ''}<span>${c[0]}${c[4] ? `<small>${c[4]}</small>` : ''}</span></button>`,
      ).join('');
      dug.onclick = ev => {
        const b = ev.target.closest('[data-hz]');
        if (!b) return;
        dug.onclick = null;
        dug.innerHTML = '';
        mesgul = 0;
        devamCiz();
        f(+b.dataset.hz);
      };
      dug.querySelector('button').focus({ preventScroll: true });
    };
    const devamCiz = () => {
      dug.innerHTML = '<button class="hz-ileri" data-ileri="1">Devam</button>';
      dug.querySelector('button').focus({ preventScroll: true });
    };
    const kara = (o, ms = 350) => {
      const e = w.querySelector('.hz-kara');
      e.style.transition = window.AZ ? 'none' : `opacity ${ms}ms`;
      e.style.opacity = o;
    };
    let sec2 = 0,
      sec0 = 0;
    const AKIS = [
      () => {
        yaz(
          'Usta mumu dikti, sandığını açtı. “Bu gece ne oynatayım?” diye sordu. “Perdede söylenen, sabaha köye varır.”',
        );
        ses('kart');
        sor(HZ0, i => {
          sec0 = i;
          yaz(HZ0[i][2]);
          ses('tuttu');
        });
      },
      () => {
        T.gemi = new Tasvir(GEMI, 800, { ham: 1, b: 0.9, y: 560 });
        yaz('Mum yandı. Perdede bir gemi, karada duruyor. Kimse şaşırmadı, bir çocuk hariç, o da denizi hiç görmemiş.');
        ses('cerag');
      },
      () => {
        T.gemi.git(-300, 520);
        T.ben = new Tasvir(dervisSvg(O.tip, { tk: O.tk }), 1420, { yon: -1 });
        T.ben.git(960, 260);
        yaz(
          'Gemi gitti. Yerine sıçraya sıçraya biri geldi. Kaşsız. Önündeki çocuk dönüp sana baktı, sonra perdeye, sonra yine sana.',
        );
        ses('nefir');
      },
      () => {
        delete T.gemi;
        G.firstChild?.remove();
        T.kadi = new Tasvir(KADRO.ciziv('kadi_'), 180, { yon: 1 });
        T.kadi.git(620, 220);
        yaz('Karşıdan kadı çıktı. “Adın ne?” diye sordu perdedeki dervişe. “Sahibime sor,” dedi derviş, “çubuk onda.”');
        T.ben.oyna(2);
      },
      () => {
        yaz('Usta perdenin arkasından seslendi: “Ey ortada oturan! Bu derviş sana benziyor. Ne yapsın?”');
        sor(HZ1, i => {
          sec1 = i;
          const m = HZ1[i][3];
          yaz(HZ1[i][2]);
          if (m === 'kavuk') {
            T.kv = new Tasvir(KAVUK, 620, { ham: 1, b: 1, y: 270 });
            T.kv.git(960, 420);
            T.kv.oyna(2.5);
            T.kadi.oyna(2.5);
            T.kadi.eg2 = -8;
            ses('tuttu');
          } else if (m === 'selam') {
            T.ben.eg2 = -66;
            T.kadi.eg2 = 62;
            T.ben.git(1200, 300);
            T.kadi.git(400, 300);
            ses('kart');
          } else {
            T.ben.yon = 1;
            T.ben.b2 = 0.86;
            T.ben.git(860, 120);
            T.kadi.git(520, 120);
            ses('pir');
          }
        });
      },
      () => {
        for (const a of L()) a.eg2 = 0;
        if (T.kv) {
          T.kv.git(1500, 500);
        }
        T.ben.b2 = 0.62;
        T.ben.yon = -1;
        T.ben.git(1010, 240);
        T.kadi.git(780, 240);
        T.bey = new Tasvir(KADRO.ciziv('bey'), 150, { yon: 1, b: 0.68 });
        T.bey.git(520, 190);
        yaz(
          'Bir de bey geldi, elinde ferman. Perdeyi adımladı. “Bu ışık kaç dönüm?” dedi. “Yaz kâtip: bir perde, iki gölge, bir mum. Hepsi benim.”',
        );
        ses('kart');
      },
      () => {
        yaz('Usta yine seslendi, bu sefer daha yavaş: “Bey perdeyi aldı. Sen olsan ne yapardın?”');
        sor(HZ2, i => {
          sec2 = i;
          const m = HZ2[i][3];
          yaz(HZ2[i][2]);
          if (m === 'ufle') {
            kara(1, 260);
            ses('olmadi');
            setTimeout(
              () => {
                if (!w.isConnected) return;
                T.bey.g.style.display = T.kadi.g.style.display = 'none';
                kara(0, 900);
                ses('cerag');
              },
              window.AZ ? 0 : 1700,
            );
          } else if (m === 'buyut') {
            T.bey.b2 = 6.6;
            T.bey.y2 = 3630;
            T.bey.git(790, 120);
            T.ben.git(1460, 150);
            T.kadi.git(140, 170);
            ses('tuttu');
          } else {
            for (const a of [T.ben, T.bey, T.kadi]) {
              a.oyna(9);
            }
            kara(0.42, 900);
            const e = document.createElementNS(NS, 'g');
            e.innerHTML =
              '<g class="hz-el" fill="#3a140c" opacity=".8"><path d="M760 760q-60-120-150-150l-60-190q-4-16 12-18 12 0 18 16l62 150 30-240q4-18 20-16 16 2 14 20l-8 236 60-250q6-16 20-12 14 6 10 22l-40 250 92-196q10-14 22-6 12 8 4 24l-70 220q60-40 92-30 16 8 4 22-60 40-92 148z"/></g>';
            G.prepend(e);
            ses('pir');
          }
        });
      },
      () => {
        kara(1, 700);
        yaz(
          'Usta mumu iki parmağıyla söndürdü. “Gördüğünüz gölgeydi,” dedi karanlıkta. “Göremediğinize de selam olsun.”',
        );
        bitti_ = 1;
      },
    ];
    function ileri() {
      if (mesgul) return;
      if (bitti_) {
        cancelAnimationFrame(no);
        sil();
        window.SES?.kis?.(1);
        return bit(sec1, sec2, sec0);
      }
      AKIS[sira++]();
      if (!mesgul) devamCiz();
    }
    w.addEventListener('click', ev => {
      if (mesgul) return;
      if (ev.target.closest('[data-hz]')) return;
      ileri();
    });
    window.SES?.kis?.(0.35);
    ileri();
  }

  // ——— 5. NEREDE KALMIŞTIK ———
  // Güncede semah, yapı, açılan kapı da yazar: satır bir kartın adı ve o kartın seçimiyse [satır, kart, seçim] döner
  const kartSatiri = t => {
    for (const k of u.kartlar()) {
      if (!k?.b || !Array.isArray(k.c) || !String(t).startsWith(k.b + ': ')) continue;
      const n = t.slice(k.b.length + 2);
      if (k.c.some(c => c[0] === n)) return [t, k.b, n];
    }
    return null;
  };
  function kaldik(s) {
    if (!s || s.f === 'yeni' || s.f === 'son' || !s.adim) return '';
    const B = BOLGE[s.bol] || BOLGE.tokat,
      yr = (B.kareler?.[s.kon]?.[0] || '').replace('- ', ''),
      duz = t =>
        String(t)
          .replace(/[“”]/g, '')
          .replace(/[.:,]+$/, '');
    const kart = s.f === 'kart' || s.f === 'sonuc' || s.f === 'bedel',
      g = (s.gun || []).map(kartSatiri).find(Boolean);
    const bir = g
      ? `En son “${kac(duz(g[1]))}” çıkmıştı karşına, sen de “${kac(duz(g[2]))}” demiştin; ${s.kon ? `şimdi ${B.ad} diyarında, ${yr} durağındasın.` : `şimdi ${B.ad} diyarının başındasın.`}`
      : `${B.ad} diyarında${s.kon ? `, ${yr} durağında` : 'n yola çıkmak üzere'} kalmıştın.`;
    let iki = '';
    const al = Object.keys(s.gv?.al || {}).filter(i => GOREV[i]?.bol === s.bol),
      id = al.find(i => GOREV[i].ana) || al[0];
    if (s.zn) iki = s.zn.ac ? 'Açlıktan yığılmıştın, seni doyuran ocağın başındasın.' : 'Kaledesin, çıkışı arıyorsun.';
    else if (s.sry) iki = 'Saraydasın, kavuk askıda seni bekliyor.';
    else if (s.ruya) iki = 'Düşün ortasındasın, uyanmadan karar verme de, ver de.';
    else if (s.r <= 2) iki = 'Heyben boşalmak üzere: önce dilen, sonra yürü.';
    else if (s.s >= 7) iki = 'Devletin gözü üstünde, Şüphe’yi biraz indir.';
    else if (id) {
      const G = GOREV[id],
        z = s.gv.al[id],
        a = G.ana && z.a < 3 ? G.adim.slice(0, 3).find((_, i) => !z.g?.[i]) : G.adim[z.a];
      iki = `Elindeki iş “${G.ad}”${a ? '. Sırada bu var: ' + a[0] : ''}.`;
    } else if (s.ny && HATIRA.NIYET?.[s.ny.id]) iki = `Niyetin duruyor: ${HATIRA.NIYET[s.ny.id].ad}.`;
    else if ((s.dost || []).length)
      iki = `Yanında ${s.dost
        .map(d => DOST_[d.id]?.kisa)
        .filter(Boolean)
        .join(', ')} var, seni bekliyorlar.`;
    else iki = kart ? 'Karşındaki hâlâ cevap bekliyor.' : 'Yol seni bekliyor, acelesi yok.';
    return `<b>Nerede kalmıştık?</b> ${bir} ${iki}`;
  }

  // ——— OYUNA BAĞLANAN YERLER ———
  const sira = () => ['koy', 'pazar', 'kasaba', 'tekke', 'yol'];
  window.FASIL = {
    NASIP,
    MNK,
    atisSonuc,
    hayalSonuc,
    perdeSimge,
    HZ: [HZ1, HZ2],
    kaldik,
    DUZ: { ACILIS, TASLAMA, MUAMMA },
    bagla: o => {
      u = o;
    },
    acikMi: () => !!acik,
    // Açlıktan yığılınca: 1 dönerse bölüm başladı
    yigil() {
      S.post = 0;
      S.zn = { b: 0, don: S.f === 'kart' ? S.kart : '', ac: 1 };
      S.f = 'kart';
      S.kart = u.azGor(KARTLAR.acbolum.filter(k => AC1.includes(k.id))).id;
      S.gk[S.kart] = 1;
      S.ruya = null;
      S.sem = null;
      S.r = 1;
      S.not = 'Açlıktan yığıldın. Biri seni buldu. Bu yolculukta bir kez olur.';
      S.gun.unshift('Açlıktan yığıldın, bir ocak seni aldı');
      window.MENAKIB?.yaz('ac');
      return 1;
    },
    aclik() {
      const z = S.zn;
      z.b++;
      S.r = Math.max(1, S.r);
      if (z.b < 3) {
        S.kart = z.b === 1 ? 'ac_ogren' : 'ac_yola';
        S.gk[S.kart] = 1;
        S.f = 'kart';
        S.not = '';
        return 1;
      }
      S.zn = null;
      S.r = Math.max(4, S.r);
      S.f = 'zar';
      S.yapt = [];
      S.not = 'Ocak arkanda kaldı. Bir dahaki sefere kimse çıkmayabilir, heybeni gözle.';
      if (z.don) {
        S.f = 'kart';
        S.kart = z.don;
      }
      return 1;
    },
    nasip(v) {
      S.nasip = v;
      return [[`${NASIP[v][0]}: ${NASIP[v][1]}`, 0]];
    },
    yara(v) {
      if (!yer(S, v)) return [];
      S.yara = [...(S.yara || []), v];
      S.yarad = S.adim;
      S.gun.unshift('Düşten bir yara: ' + YARA[v][0]);
      return [['Yara: ' + YARA[v][0], 1]];
    },
    // Yolda sıra kimin: âşık, perde ya da bir menkıbe
    sec(tur) {
      const a = S.adim;
      if (a < 4 || a - (S.fsa ?? -9) < 5 || !sira().includes(tur)) return 0;
      const L = [],
        yeni = t => KARTLAR[t].filter(k => !S.gk[k.id]);
      if (a >= 6 && tur !== 'yol' && yeni('hayal').length) L.push([0.3, () => yeni('hayal')[0]]);
      if ((S.diz || []).length > 1 && a - (S.asa ?? -9) >= 12 && yeni('asik').length)
        L.push([0.34, () => ((S.asa = a), u.azGor(yeni('asik')))]);
      if (!S.mnk && a - (S.dya ?? -9) >= 11 && yeni('duyum').length)
        L.push([0.34, () => ((S.dya = a), u.azGor(yeni('duyum')))]);
      for (const [p, f] of L.sort(() => Math.random() - 0.5))
        if (Math.random() < p) {
          S.fsa = a;
          S.kart = f().id;
          return 1;
        }
      return 0;
    },
    secildi(k, i, ok) {
      const c = k.c[i];
      if (c?.mnk) S.mnk = { id: c.mnk, a: S.adim };
      if (k.dm && S.ruya) S.ruya.u = (S.ruya.u || 0) + (c?.uy && ok !== false ? 1 : 0);
    },
    // Konakta gözün dalar, duyduğun menkıbenin içindesin
    dus() {
      const m = S.mnk;
      if (!m || S.f !== 'zar' || S.ruya || !S.kon || S.adim - m.a < 2 || S.sira.length || S.r < 1) return 0;
      S.mnk = null;
      S.ruya = { n: 0, kap: [], mnk: m.id, u: 0 };
      S.kart = `dm_${m.id}1`;
      S.f = 'kart';
      S.not = 'Gözün daldı. Duyduğun menkıbenin içindesin, ama bir şeyler başka.';
      u.gordum(S.kart);
      return 1;
    },
    dusSira() {
      const r = S.ruya;
      if (HEPSI_(S.kart).dmu) {
        S.ruya = null;
        S.f = 'zar';
        S.not = 'Sabah oldu. Menkıbe eskisi gibi duruyor, sen durmuyorsun. ' + u.dusYol();
        return;
      }
      r.n++;
      S.f = 'kart';
      S.not = '';
      if (r.n < 3) S.kart = `dm_${r.mnk}${r.n + 1}`;
      else {
        S.kart = r.u >= 3 ? 'dm_tam' : r.u === 2 ? 'dm_az' : 'dm_sap';
        window.MENAKIB?.yaz(`mnk:${r.mnk}${r.u >= 2 ? '' : 'x'}`);
        S.gun.unshift(`Düşünde bir menkıbe yaşadın: ${MNK[r.mnk].ad}`);
      }
      u.gordum(S.kart);
    },
    etiket(k) {
      if (k.ack) return `Açlık, ${(S.zn?.b || 0) + 1}/3`;
      if (k.dm) return `Menkıbenin içinde, ${k.dm[1]}/3`;
      if (k.dmu) return S.ruya?.u ? `Üç adımın ${S.ruya.u} tanesi menkıbeye uydu` : 'Hiçbir adımın menkıbeye uymadı';
      if (k.id?.startsWith('dy_')) return 'Bir menkıbe duydun';
      if (k.as) return 'Âşık meydanı';
      if (k.id === 'hz_perde') return 'Gölge oyunu gecesi';
      return '';
    },
    resim: k =>
      (k?.rs || '')
        .split(',')
        .filter(Boolean)
        .map(r => {
          const ku = r === 'kus' && k.rs.includes('tas');
          return [r === 'kus' ? 1 : 0, RESIM[r](ku)];
        })
        .sort((a, b) => a[0] - b[0])
        .map(q => q[1])
        .join(''),
    kusMu: k => !!k?.rs?.includes('kus'),
    dusler: () =>
      Object.entries(MNK).map(([id, m]) => ({
        id: 'dm_' + id + '1',
        b: m.ad,
        kapi: m.kapi || m.ad,
        x: (OZEL['dm_' + id + '1'] || {}).x || m.ad,
        n: (OZEL['dm_' + id + '1'] || {}).n || '',
        c: (OZEL['dm_' + id + '1'] || {}).c || [],
        dus: 1,
      })),
    oyna(ad, cb) {
      const k = HEPSI_(S.kart);
      if (ad === 'atis')
        return atisma(
          { kart: k, tip: S.tip, tk: S.tk, elde: [...(S.diz || [])], dil: u.guc('dil'), yr: u.sahne() },
          p => {
            const [e, t] = atisSonuc(p);
            window.MENAKIB?.yaz(p >= 5 ? 'atis:1' : p >= 3 ? 'atis:2' : 'atis:0');
            cb(e, t.replace('{ad}', k.as));
          },
        );
      hayal({ tip: S.tip, tk: S.tk }, (a, b, c) => {
        const [e, t] = hayalSonuc(a, b, c);
        window.MENAKIB?.yaz('hayal:' + b);
        cb(e, t);
      });
    },
  };
  const HEPSI_ = id => window.OYUN.bilgi(id);
}
