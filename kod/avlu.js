// GİRİŞ EKRANI CANLI: dervişe dokunulur; ekranda beklendikçe yoldan insanlar geçer, konuşur, bazen soru sorar
{
  const G = document.getElementById('giris'),
    L = document.getElementById('liste'),
    KAP = G.querySelector('.kapak'),
    NS = 'http://www.w3.org/2000/svg';
  const ses = a => window.SES?.efekt(a),
    ras = a => a[(Math.random() * a.length) | 0],
    kis = (v, a, b) => Math.max(a, Math.min(b, v));
  G.querySelector('.kapakd')?.remove();
  const S = document.createElementNS(NS, 'svg');
  S.id = 'avlu';
  S.setAttribute('aria-hidden', 'true');
  S.innerHTML = '<g id="a-kus"></g><g id="a-derv"></g><g id="a-gelen"></g><g id="a-ust"></g>';
  G.insertBefore(S, G.querySelector('.on'));
  const B = document.createElement('div');
  B.id = 'a-soz';
  B.hidden = true;
  G.append(B);
  const D = document.createElement('button');
  D.id = 'a-dok';
  D.setAttribute('aria-label', 'Dervişle konuş');
  G.append(D);
  const q = i => S.querySelector('#' + i);

  // ——— KİŞİLER ———
  const SALVAR = c =>
    `<path d="M104 312q46 14 92 0l24 150q-14 40-46 26l-24-70-24 70q-32 14-46-26z" fill="${c}" ${cz()}/><path d="M124 340q-10 60-14 120M176 340q10 60 14 120" fill="none" stroke="${koyu(c, 0.35)}" stroke-width="2.600"/><path d="M100 308q50 15 100 0l2 20q-52 15-104 0z" fill="#e0a92e" ${cz(2.4)}/>`;
  const SARIK = (t = '#c9302a', c = '#fdf6e8') =>
    `<path d="M118 22Q122-30 150-36q28 6 32 58z" fill="${t}" ${cz()}/><path d="M100 60Q92 10 150 4q58 6 50 56-50-20-100 0z" fill="${c}" ${cz()}/><path d="M104 46q40-34 92-26M112 24q40-14 86 18" fill="none" stroke="#b9a99a" stroke-width="2.600"/>`;
  const KULAH = c =>
    `<path d="M106 58Q112-12 150-18q38 6 44 76-44-18-88 0z" fill="${c}" ${cz()}/><path d="M104 50q46-20 92 0" fill="none" stroke="${koyu(c, 0.4)}" stroke-width="4"/>`;
  const BORK = `<path d="M118-40q-52 26-44 134l24 4q-2-70 22-96z" fill="#efe6d2" ${cz()}/><path d="M108 56L114-44q36-16 72 0L192 56q-42-18-84 0z" fill="#fdf6e8" ${cz()}/><path d="M106 38q44-20 88 0l0 18q-44-18-88 0z" fill="#e0a92e" ${cz(2.4)}/><path d="M144-2h12v36h-12z" fill="#c9302a" ${cz(2)}/>`;
  const DEFTER =
    '<g transform="translate(186 280) rotate(-8)"><path d="M-26-30h50v64h-50z" fill="#b5352a" stroke="#2a1a18" stroke-width="3"/><path d="M-18-22h34v48h-34z" fill="#f3ead8"/><path d="M-12-12h22M-12-2h22M-12 8h16" stroke="#2a1a18" stroke-width="2.400"/></g>';
  const KESE =
    '<path d="M172 288q-22 40 14 44 36-4 14-44z" fill="#a4683a" stroke="#2a1a18" stroke-width="3"/><circle cx="186" cy="312" r="7" fill="#e0a92e"/>';
  const kisi = o => {
    const t = o.ten || '#d9a47c',
      kr = o.kol;
    return `<g class="govde2">${govdeCiz({ ten: t, kolRenk: kr, govde: () => o.govde }, { kup: 0, halka: o.halka || 0, ay: o.ay })}<g class="bas2">${o.yuz || basCiz({ ten: t, kupe: 0, cizgi: 1, ...o.b })}${o.bas || ''}</g>${cizgiUz('M198 188Q236 240 214 282L186 292', kr, 20)}<path d="M176 282q-14 6-8 18 14 8 24-4 0-16-16-14z" fill="${t}" ${cz(2.6)}/>${o.el ? `<g color="${t}">${o.el}</g>` : ''}</g>`;
  };
  const kilik = t => dervisSvg(t, { kolsuz: 1 });
  const HAYAD = { ayi: 'ayı', kopek: 'köpek', geyik: 'geyik' },
    hay = (k, o) => `<g transform="translate(150 604) scale(${o}) translate(-75 -160)">${HAY[k]}</g>`;
  const KIM = {
    tahsildar: {
      ad: 'Tahsildar',
      c: () =>
        kisi({
          ay: 'cizme #8e1d16',
          kol: '#1f4e8c',
          govde: KAFTAN('#1f4e8c', '#f3ead8'),
          b: { biyik: '#2a1a18', kas: '#2a1a18' },
          bas: SARIK('#1f7a45'),
          el: DEFTER,
        }),
    },
    koylu: {
      ad: 'Köylü',
      c: () =>
        kisi({
          ay: 'carik',
          ten: '#cf9468',
          kol: '#efe6d2',
          govde: YELEK('#efe6d2', '#8a5a34') + SALVAR('#5d6b4a'),
          b: { biyik: '#5a4030', kas: '#5a4030', cizgi: 2 },
          bas: KULAH('#8f5530'),
        }),
    },
    kadin: {
      ad: 'Köylü kadın',
      c: () =>
        kisi({
          ay: 'nakis',
          ten: '#e3b48c',
          kol: '#c9463a',
          govde: YELEK('#c9463a', '#1f5a52') + SALVAR('#7a5bb0'),
          bas: KILIK.baci.bas,
        }),
    },
    komsu: {
      ad: 'Komşusu',
      c: () =>
        kisi({
          ay: 'nakis #8f5530 #f3ead8 #1f5a52',
          ten: '#d9a47c',
          kol: '#2f8f9a',
          govde: YELEK('#2f8f9a', '#7a2018') + SALVAR('#c98a4a'),
          bas: KILIK.baci.bas,
        }),
    },
    cocuk: {
      ad: 'Çocuk',
      o: 0.64,
      c: () =>
        kisi({
          ay: 'carik #a4683a #e8dcc0',
          ten: '#e0ae82',
          kol: '#e0a92e',
          govde: YELEK('#e0a92e', '#c9463a') + SALVAR('#2f8f9a'),
          b: { cizgi: 0, goz: 'acik', kas: '#3a2420' },
          bas: `<path d="M110 52q4-44 40-46 36 2 40 46-40-16-80 0z" fill="#1f7a45" ${cz()}/>`,
        }),
    },
    molla: {
      ad: 'Molla',
      c: () =>
        kisi({
          ay: 'mest #1f4e8c',
          kol: '#3d5a4a',
          govde: KAFTAN('#3d5a4a', '#f3ead8', '#c9bba8'),
          b: { sakal: '#4a3428', kas: '#4a3428' },
          bas: SARIK('#fdf6e8'),
        }),
    },
    kadi: {
      ad: 'Kadı',
      c: () =>
        kisi({
          ay: 'mest',
          kol: '#6b2440',
          govde: KAFTAN('#6b2440', '#e0a92e'),
          b: { sakal: '#cfc8be', uzun: 1, kas: '#cfc8be', cizgi: 3 },
          bas: `<g transform="translate(150 50) scale(1.18) translate(-150 -50)">${SARIK('#6b2440')}</g>`,
        }),
    },
    tuccar: {
      ad: 'Tüccar',
      c: () =>
        kisi({
          ay: 'yemeni',
          ten: '#dba67a',
          kol: '#a4683a',
          govde: KAFTAN('#a4683a', '#1f7a45'),
          b: { sakal: '#5a3420', biyik: '#5a3420', kas: '#5a3420' },
          bas: SARIK('#e0a92e', '#dfeaf0'),
          el: KESE,
        }),
    },
    yeniceri: {
      ad: 'Yeniçeri',
      tepe: 75,
      c: () =>
        kisi({
          ay: 'cizme #e0a92e',
          ten: '#d59a6c',
          kol: '#c9302a',
          govde: KAFTAN('#c9302a', '#1f4e8c'),
          b: { biyik: '#2a1a18', kas: '#2a1a18' },
          bas: BORK,
        }),
    },
    dede: {
      ad: 'Muharrem Dede',
      c: () =>
        kisi({
          ay: 'potin #2a2230 #4a5560',
          kol: '#efe6d2',
          govde: YELEK('#efe6d2', '#6b4630') + SALVAR('#4a5560'),
          yuz: DEDE_BAS(),
        }),
    },
    anil: {
      ad: 'Anıl',
      c: () =>
        kisi({
          ay: 'potin #f3ead8 #2c4a78',
          ten: '#e6b48e',
          kol: '#b5352a',
          govde: SALVAR('#2c4a78') + KAZAK('#b5352a'),
          yuz: ANIL_BAS(),
        }),
    },
    baci: { ad: 'Bacı', c: () => kilik('baci') },
    gazi: { ad: 'Gazi', tepe: 70, c: () => kilik('gazi') },
    hurufi: { ad: 'Hurufi', c: () => kilik('hurufi') },
    sair: { ad: 'Âşık', tepe: 50, c: () => kilik('sair') },
    nefirci: { ad: 'Yolcu kalender', tepe: 60, c: () => kilik('nefirci') },
    ayici: { ad: 'Ayıcı', c: () => kilik('ayici') },
    ayi: { ad: 'Ayı', tepe: -190, c: () => hay('ayı', 1.95) },
    kopek: { ad: 'Köpek', tepe: -420, c: () => hay('köpek', 1.35) },
    geyik: { ad: 'Geyik', tepe: -110, c: () => hay('geyik', 1.9) },
  };

  // ——— GEÇENLER ——— d: derviş. {sor:[[düğme, yaptığı iş, sözler]]} oyuncuya bırakır, cevap gelmezse derviş kendi seçer
  const OLAY = [
    {
      s: 'tahsildar',
      x: [
        ['s', 'Çift resmi, bennak, mücerred… Sen hangisisin derviş?'],
        ['d', 'Hiçbiri. Ben yokum.'],
        ['s', 'Defterde “yok” diye bir hane yok.'],
        {
          sor: [
            [
              'Keşkülü uzat',
              'keskul',
              [
                ['d', 'Yazma öyleyse, bir şey koy.'],
                ['s', 'Devletten sadaka mı istiyorsun?'],
                ['d', 'Köylüden aldığını geri istiyorum.'],
              ],
            ],
            [
              'Nefiri üfle',
              'nefir',
              [
                ['s', 'Tamam, tamam! Yazdım: bir adet gürültü.'],
                ['', 'kac'],
              ],
            ],
          ],
        },
      ],
    },
    {
      g: 'koylu',
      x: [
        ['g', 'Öşrü verdim, öküz gitti. Öküz gitti, tarla kaldı. Tarla kimin şimdi?'],
        ['d', 'Ekenin.'],
        ['g', 'Kadı öyle demiyor.'],
        ['d', 'Kadı hiç ekti mi?'],
      ],
    },
    {
      s: 'cocuk',
      x: [
        ['s', '{Amca}, kaşın nereye gitti?'],
        {
          sor: [
            [
              'Rüzgâr aldı',
              'bas',
              [
                ['d', 'Rüzgâr istedi, verdim.'],
                ['s', 'Benimkini de alsın!'],
              ],
            ],
            [
              'Ben bıraktım',
              'bas',
              [
                ['d', 'Yük oluyordu, bıraktım.'],
                ['s', 'Ya geri gelirse?'],
                ['d', 'Yine bırakırım.'],
              ],
            ],
          ],
        },
        ['s', 'Anama söyleme, ben de derviş olacağım.'],
        ['', 'kac'],
      ],
    },
    {
      g: 'molla',
      x: [
        ['g', 'Kapı bu yanda derviş, içeri gelsene.'],
        ['d', 'Kapıyı gördüm hoca, eşiğinde oturuyorum.'],
        ['g', 'Eşikte oturulur mu?'],
        ['d', 'İçeri girenler hep ona basıp geçiyor. Biri de hâlini sorsun.'],
      ],
    },
    {
      s: 'dede',
      g: 'anil',
      x: [
        ['g', 'Dede, biz bu hikâyeyi dinliyor muyuz, içinde miyiz?'],
        ['s', 'İnsan dinlediği hikâyenin içindedir oğul.'],
        ['d', 'Şu camı gözüne takmış delikanlı kim?'],
        ['g', 'Ben daha doğmadım, kusura bakma.'],
        ['d', 'Olsun. Doğanların da çoğu haberini almadı.'],
      ],
    },
    {
      s: 'baci',
      x: [
        ['s', 'Ağaya kilim dokudum, nakışını beğenmemiş.'],
        ['d', 'Ne dokumuştun?'],
        ['s', 'Kendisini.'],
        ['d', 'Desene ilk defa aynaya baktı.'],
      ],
    },
    {
      s: 'ayici',
      g: 'ayi',
      x: [
        ['s', 'Dervişe selam ver oğlum.'],
        ['g', 'Hırrr.'],
        ['d', 'Aleykümselam.'],
        ['s', 'Ne dediğini anladın mı?'],
        ['d', 'Zincirin hangi ucu daha ağır, onu sordu.'],
      ],
    },
    {
      g: 'sair',
      x: [
        ['g', 'Bir mısram eksik. Üç gündür arıyorum.'],
        {
          sor: [
            [
              'Sus, kendi gelsin',
              'bas',
              [
                ['d', '…'],
                ['g', '…'],
                ['g', 'Geldi! Eksik olan susmakmış.'],
              ],
            ],
            [
              'Nefirle tamamla',
              'nefir',
              [
                ['g', 'Vezne uymadı.'],
                ['g', 'Ama dağa uydu, bırakıyorum öyle.'],
              ],
            ],
          ],
        },
      ],
    },
    {
      s: 'gazi',
      x: [
        ['s', 'Çaldıran’dan beri yürüyorum. İki ordu da geceleri aynı türküyü söylüyordu.'],
        ['d', 'Kim kazandı?'],
        ['s', 'Kargalar.'],
        ['d', 'Otur, soluklan. Burada saf tutulmaz.'],
      ],
    },
    {
      g: 'hurufi',
      x: [
        ['g', 'İnsanın yüzünde yedi hat yazılıdır. Sen hepsini kazıtmışsın. Nasıl okuyacağım seni?'],
        ['d', 'Boş sayfa da okunur.'],
        ['g', 'En zoru odur.'],
        ['d', 'Acelemiz yok.'],
      ],
    },
    {
      s: 'kopek',
      x: [
        ['s', 'Hav.'],
        {
          sor: [
            [
              'Lokmanı böl',
              'keskul',
              [
                ['d', 'Yarısı senin. Öbür yarısı da senin, ben toktum zaten.'],
                ['s', 'Hav!'],
                ['d', 'Bak bu, kadıdan daha iyi teşekkür ediyor.'],
              ],
            ],
            [
              'Sen de havla',
              'bas',
              [
                ['d', 'Hav.'],
                ['s', '…'],
                ['d', 'Dil öğrenmek böyle başlar.'],
              ],
            ],
          ],
        },
      ],
    },
    {
      s: 'tuccar',
      g: 'koylu',
      x: [
        ['s', 'Buğday kaça hemşerim?'],
        ['g', 'Satılık değil, yemelik.'],
        ['s', 'İki katını veririm.'],
        ['g', 'Akçeyi değirmene versem un çıkar mı?'],
        ['d', 'Koca pazarı bir soruyla kapattı.'],
      ],
    },
    {
      s: 'kadin',
      g: 'komsu',
      x: [
        ['s', 'Duydun mu, padişah yine sefere çıkacakmış.'],
        ['g', 'Yine mi? Bizim dam akıyor.'],
        ['s', 'Sefer damdan mühimmiş.'],
        ['g', 'Yağmur öyle demiyor.'],
        ['d', 'Yağmur haklı.'],
      ],
    },
    {
      g: 'yeniceri',
      x: [
        ['g', 'Yol ver derviş! Benim pirim de Hacı Bektaş’tır.'],
        ['d', 'Selam söyle. Kimin kılıcını taşıdığını da söyle.'],
        ['g', 'Ulufem var benim, ne diyeyim…'],
        {
          sor: [
            [
              'Lokma uzat',
              'keskul',
              [
                ['d', 'Al, bunun defteri yok.'],
                ['g', 'Eyvallah. Bunu kimseye anlatma.'],
              ],
            ],
            [
              'Nefiri üfle',
              'nefir',
              [
                ['g', 'Mehterden iyi üflüyorsun, vallahi.'],
                ['d', 'Mehter yürüt diye üfler, ben uyan diye.'],
              ],
            ],
          ],
        },
      ],
    },
    {
      s: 'nefirci',
      x: [
        ['s', 'Hû!'],
        ['d', 'Hû! Nereden?'],
        ['s', 'Oradan.'],
        ['d', 'Nereye?'],
        ['s', 'Oraya.'],
        ['d', 'Yol uzun mu?'],
        ['s', 'Durana uzun.'],
        ['', 'nefir'],
      ],
    },
    {
      s: 'geyik',
      x: [
        ['d', 'Şşş. Kımıldama.'],
        ['s', '…'],
        ['d', 'Abdal Musa’nın geyiği mi bu, yoksa yalnız geyik mi?'],
        ['d', 'Her iki hâlde de selam verilir.'],
      ],
    },
    {
      s: 'kadi',
      g: 'tahsildar',
      x: [
        ['s', 'Fetva hazır.'],
        ['g', 'Soru neydi kadı efendi?'],
        ['s', 'Onu da yazarız.'],
        ['d', 'Cevabı önce, sorusu sonra. Kervan böyle soyulur.'],
      ],
    },
    {
      g: 'cocuk',
      x: [
        ['g', '{Amca}, camın arkasından bize bakan kim?'],
        ['d', 'Yolcu. Gelecek de elini bir türlü “Yeni oyun”a götüremiyor.'],
        ['g', 'Korkuyor mu?'],
        ['d', 'Yol da ondan korkuyor. Ödeşirler.'],
      ],
    },
    {
      s: 'kadin',
      x: [
        ['s', 'Derviş, bir dua et de vergi memuru bizim köyü bulamasın.'],
        {
          sor: [
            [
              'Dua et',
              'don',
              [
                ['d', 'Yolu dolandırdım. Üç gün aynı köprüden geçer artık.'],
                ['s', 'Ömrüne bereket!'],
              ],
            ],
            [
              'Yolu şaşırt',
              'bas',
              [
                ['d', 'Tabelayı çevirsek daha çabuk olur.'],
                ['s', 'Bizim oğlan çevirdi bile.'],
              ],
            ],
          ],
        },
      ],
    },
  ];

  // ——— DOKUNUŞLAR ——— beden kutusu 300 x 620
  const YER = [
    [
      'kupe',
      (x, y) => Math.hypot(x - 104, y - 118) < 15 || Math.hypot(x - 196, y - 118) < 15,
      [
        'Çın! Duydun mu? Ben bunu yıllardır duyuyorum.',
        'Kulağımdaki demir, duyduğumu tartsın diye.',
        'Çekme! Küpe benim, kulak emanet.',
      ],
    ],
    [
      'nefir',
      (x, y) => x > 214 && x < 304 && y > 228 && y < 424 && (x > 250 || y < 326),
      [
        'Kalk ey gafil, gün döndü!',
        'Bu ses kaleye çarpar, döner, yine sahibini bulur.',
        'Üfleyen ben. Peki ses kimin?',
        'Bir de sen üfle desem, kale uyanır.',
      ],
    ],
    ['bas', (x, y) => x > 100 && x < 200 && y > -T().tepe && y < 146, []],
    [
      'tavk',
      (x, y) => x > 106 && x < 194 && y >= 146 && y < 186,
      ['Bu halkayı boynuma ben taktım. Seninkini kim taktı?', 'Ağır mı? Taç kadar değil.', 'Demir soğuk, içi sıcak.'],
    ],
    [
      'teber',
      (x, y) => x > -6 && x < 100 && y > 140 && y < 220,
      [
        'Dikkat, keskindir. Dilim kadar değil.',
        'Teber odun keser, gölge keser. Baş kesmez.',
        'Sapı ceviz, sabrı benden.',
      ],
    ],
    [
      'keskul',
      (x, y) => x > 178 && x < 250 && y > 326 && y < 420,
      [
        'Boşken hafif, doluyken paylaşılır. İki hâli de iyi.',
        'Bir lokma koy, yarısını sana vereyim.',
        'Dibine bak. Gördüğün yüz seninki.',
      ],
    ],
    ['etek', (x, y) => x > 84 && x < 216 && y > 306 && y < 446, []],
    [
      'ayak',
      (x, y) => x > 84 && x < 226 && y >= 446 && y < 620,
      [
        'Gıdıklama! Daha Sivas’a yürüyeceğim.',
        'Bu ayaklar yedi şehir gördü, bir tapu görmedi.',
        'Dur bir döneyim, toz kalksın.',
      ],
    ],
    ['gogus', (x, y) => x > 60 && x < 236 && y >= 170 && y < 330, []],
    [
      'deynek',
      (x, y) => x > 40 && x < 92 && y >= 200 && y < 620,
      ['Bana yaslanıyor. Ben ona yaslanıyorum sanıyorum.', 'Yolun üçüncü ayağı.'],
    ],
  ];
  const ORTAK = Object.fromEntries(YER.map(y => [y[0], y[2]]));
  Object.assign(ORTAK, {
    bas: ['Kaşım yok ama kızdığımı anlarsın.'],
    gogus: ['Bu izler eski. Acısı geçti, yazısı kaldı.'],
    etek: ['Gerisini kış gelince düşünürüz.'],
  });
  const BIKTI = [
    'Parmağın yoruldu mu? Yol daha başlamadı bile.',
    'Bu kadar dokunan ya hekimdir ya âşık. Sen hangisisin?',
    'Peki, sana bir dönüş borcum vardı.',
  ];
  const MIRIL = [
    'Menüye bakıp durma, yola bak.',
    'Tokat’ın rüzgârı da burada bekliyor.',
    'Bir çorba olsa… Neyse, olmasın.',
    'Kale yerinde. Ben de yerimdeyim. Bakalım kim önce gidecek.',
  ];
  // ——— HANGİ DERVİŞ ——— her açılışta başka biri. Ortak cevaplara kendi cevapları eklenir
  const TIP = {
    meczup: {
      ad: 'Meczup',
      tepe: 40,
      m: [
        'Dokun bakalım, taş değilim.',
        'Az önce burada bir düşünce vardı. Üstüne mi bastın?',
        'Bana deli diyorlar. Defterde tek boş sayfa benimki.',
      ],
      bas: [
        'Saç, kaş, sakal, bıyık. Dördünü de bıraktım, yüzüm hafifledi.',
        'Vurma, içini yeni boşalttım. Yankı yapıyor.',
        'Akıl mı? Komşuya emanet verdim, geri getirmedi.',
      ],
      gogus: ['Kalbi mi arıyorsun? Evde yok, yola çıktı.'],
      etek: ['Hop! Edep yahu.', 'Kumaşı az, hikâyesi çok.'],
    },
    gazi: {
      ad: 'Gazi',
      tepe: 75,
      m: [
        'Dokunabilirsin, silahı bıraktım.',
        'Çok nöbet bekledim. Bunun sonunda kimse ölmüyor, güzel.',
        'Sırtımı duvara vermeden durmayı burada öğrendim.',
      ],
      bas: [
        'Börk bu, miğfer değil. Artık başıma söz çarpsın yeter.',
        'Yüzümdeki izi sorma. Karşı taraf da benimkini soruyordur.',
      ],
      gogus: ['Bu yelek ganimet değil, yamadır.', 'Göğsüme nişan takacaklardı, dağ vurdum, yer kalmadı.'],
      etek: ['Belimde kılıç vardı, yerine sabır astım. O daha ağır.'],
    },
    hurufi: {
      ad: 'Hurufi',
      tepe: 40,
      m: [
        'Parmağın bir elif çizdi, farkında mısın?',
        'Yüzünü biraz yaklaştır, okuyamıyorum.',
        'Harfler dağılmasın diye kımıldamıyorum.',
      ],
      bas: ['Yüzüme dokunma, yazısı yaş.', 'Alnımda ne yazıyor bilmem. Herkes başka okuyor.'],
      gogus: ['Üstümdeki yazıları sırayla okuma. Sırası yok.', 'Bu harf dün burada değildi.'],
      etek: ['Eteğimdeki satırı çekme, cümle bozulur.'],
    },
    sair: {
      ad: 'Işık şairi',
      tepe: 52,
      m: [
        'Seninle ilgili bir şey yazıyorum. Kımıldama.',
        'Sazım arkamda, sözüm önümde. Hangisini istersin?',
        'Mahlasımı unuttum. Sen bir tane söylesene.',
      ],
      bas: ['Tüyümle oynama, ilhamım kaçıyor.', 'Başımda üç mısra dönüyor, dördüncüsü sensin.'],
      gogus: ['Tam buradan çıkıyor, evet. Ama aç karnına çıkmıyor.', 'Kaftan ödünç, dert benim.'],
      etek: ['Belimdeki deftere bakma, orada adın geçiyor.'],
    },
    nefirci: {
      ad: 'Nefirci',
      tepe: 62,
      m: ['Sessizlik uzadı. Üfleyeyim mi?', 'Boynuzları merak ettin, sor hadi.', 'Ben susunca dağ sıkılıyor.'],
      bas: ['Boynuza dikkat, geçen bir bulut takıldı.', 'Bu boynuzlar koçtan emanet. Ayda bir selamını iletirim.'],
      gogus: ['Nefes burada birikiyor. Bastırma, öter.'],
      etek: ['Ziller şıngırdamasın diye yavaş yürüyorum. Yine de duyuyorlar.'],
      nefir: ['Bunu Sivas’tan duydular. Birazdan cevap gelir.', 'Bir nefes daha var, onu kıyamete saklıyorum.'],
    },
    baci: {
      ad: 'Rum bacısı',
      tepe: 40,
      m: ['Buyur, bir diyeceğin mi var?', 'Hane reisi kim diye soran çok. Benim.', 'Çorba ocakta. Acele etme, yanmaz.'],
      bas: ['Yazmamı düzeltme, ben böyle bağladım.', 'Alnımdaki pulları saymışlar, vergisini soruyorlar.'],
      gogus: ['Uzak dur bakalım, orada akıl duruyor.', 'Omzuma yük koyan çok oldu. Sen elini çek.'],
      etek: [
        'Önlüğümü çekme çocuk gibi. Ekmek mi istiyorsun?',
        'Nakışı kendim dokudum. Ağa beğenmedi, demek ki güzel.',
      ],
    },
    ayici: {
      ad: 'Ayı oynatan',
      tepe: 62,
      m: [
        'Ayım suya indi. Gelene kadar bana dokun, idare et.',
        'Yavaş dokun, uyanırsa ikimiz de uyanırız.',
        'Geçen kış hangimiz uyudu, bilmiyorum.',
      ],
      bas: ['Üstteki yüz ayının, alttaki benim. Çoğu karıştırıyor.', 'Kulağına değil, kulağıma söyle.'],
      gogus: ['Bu post bana dar geliyor. Ona da insanlık dar gelmişti.', 'Hırrr… Pardon, alışkanlık.'],
      etek: ['Orası gıdıklanıyor, ısırırım.'],
    },
  };
  let tip = 'meczup';
  const T = () => TIP[tip];
  // kapak resminin üstündekiler: resim birimiyle 1600 x 900
  const RESIM = [
    [
      1219,
      330,
      125,
      'Güneş',
      [
        'Ben her gün doğuyorum, kimseden vergi almıyorum.',
        'Uyumuyorum, gözümü dinlendiriyorum.',
        'Dervişe söyle, biraz gölgeye geçsin.',
      ],
    ],
    [1330, 830, 75, 'Geyik', ['…', 'Hıh.']],
    [1560, 750, 70, 'Nar ağacı', ['Bir tane al. Hepsini alana ağa derler.']],
    [960, 310, 150, 'Kale', ['İçimde kaç kişi kaldı, bir bilsen.', 'Taşımı köylü taşıdı, adımı bey aldı.']],
    [909, 620, 75, 'Türbe', ['Sessiz ol, içeride biri dinleniyor.']],
    [775, 760, 120, 'Köprü', ['Üstümden geçen geçene. Hatırımı soran yok.']],
  ];

  KAP.innerHTML = RESIMCAN.svg('kapak', 'none');
  const KAPCAN = KAP.firstChild;

  // ——— YERLEŞİM ———
  let W = 0,
    H = 0,
    K = 0.5,
    Z = 0,
    DX = 0,
    SOL = 0,
    SAG = 0,
    SOLSIN = 8,
    RS = 1,
    RX = 0,
    RY = 0;
  function yerles() {
    const r = G.getBoundingClientRect();
    if (!r.width) return;
    W = r.width;
    H = r.height;
    const dik = W < 700 && H > W;
    G.classList.toggle('dik', dik);
    G.classList.toggle('kisa', dik && H < 690);
    G.classList.toggle('yat', !dik && H < 520);
    const l = L.getBoundingClientRect(),
      lg = G.querySelector('.kunyelogo').getBoundingClientRect();
    if (dik) {
      const ust = lg.bottom - r.top,
        alt = l.top - r.top;
      Z = Math.max(alt - 10, H * 0.4);
      K = kis((Z - ust - 52) / 690, 0.17, 0.4);
      DX = W / 2 - 14 * K;
      SOLSIN = 8;
      G.style.setProperty('--z', Z + 9 + 'px');
    } else {
      const s = Math.max(W / 1600, H / 900),
        mr = l.right - r.left;
      K = 0.72 * s;
      Z = Math.min(H / 2 + 415 * s, H - 10);
      if (K * 690 > H * 0.78) K = (H * 0.78) / 690;
      SOLSIN = mr + 10;
      DX = kis(W / 2 + 308 * s, Math.min(mr + 520 * K, W - 420 * K), W - 170 * K);
    }
    SOL = Math.max(SOLSIN + (dik ? 90 : 120) * K, DX - 390 * K);
    SAG = Math.min(W - 105 * K, DX + 420 * K);
    const kh = dik ? Z + 9 : H;
    RS = Math.max(W / 1600, kh / 900);
    RX = (W - 1600 * RS) * 0.6;
    RY = kh - 900 * RS;
    KAPCAN.style.transform = `translate(${RX}px, ${RY}px) scale(${RS})`;
    q('a-derv').setAttribute('transform', `translate(${DX} ${Z}) scale(${K}) translate(-150 -604)`);
    D.style.cssText = `left:${DX - 110 * K}px;top:${Z - 620 * K}px;width:${220 * K}px;height:${620 * K}px`;
    for (const a of gelen)
      if (a.dur) {
        a.x = a.taraf === 's' ? SOL : SAG;
        koy(a);
      }
    sozYer();
  }
  new ResizeObserver(yerles).observe(G);
  let sayi = '';
  new MutationObserver(() => {
    if (L.classList.contains('iki')) {
      const n = L.children.length + '';
      if (n !== sayi) {
        sayi = n;
        yerles();
      }
    }
  }).observe(L, { childList: true });

  // ——— DERVİŞ ———
  let DK = null;
  function giy(t) {
    tip = t;
    DK?.sil();
    q('a-derv').innerHTML = `<g class="a-ic">${dervisSvg(t, { nisan: [{ g: 0, t: 0, o: 0 }], kolsuz: 1 })}</g>`;
    DK = KUKLA.dervis(q('a-derv').firstChild, t, { acik: () => acikMi() });
  }
  function yeniDervis() {
    let eski = 'meczup';
    try {
      eski = localStorage.getItem('terkidiyar_kapi') || eski;
    } catch (e) {}
    giy(ras(Object.keys(TIP).filter(t => t !== eski)));
    try {
      localStorage.setItem('terkidiyar_kapi', tip);
    } catch (e) {}
  }
  yeniDervis();
  const can = (sec, kare, sure, ek = {}) => {
    if (AZ) return;
    const e = typeof sec === 'string' ? q('a-derv').querySelector(sec) : sec;
    if (!e) return;
    e.style.transformBox = 'fill-box';
    e.style.transformOrigin = ek.o || '50% 100%';
    e.animate(
      kare.map(t => ({ transform: t })),
      { duration: sure, easing: 'ease-in-out', iterations: ek.n || 1 },
    );
  };
  const sal = (sec, a, sure, o) =>
    can(sec, ['none', `rotate(${a}deg)`, `rotate(${-a * 0.8}deg)`, `rotate(${a * 0.5}deg)`, 'none'], sure, { o });
  const yerel = (x, y) => [DX + (x - 150) * K, Z + (y - 604) * K];
  function parcacik(ic, kare, sure) {
    if (AZ) return;
    const e = document.createElementNS(NS, 'g');
    e.innerHTML = ic;
    q('a-ust').append(e);
    e.animate(kare, { duration: sure, easing: 'ease-out', fill: 'both' }).finished.then(
      () => e.remove(),
      () => e.remove(),
    );
  }
  function halka() {
    const [x, y] = yerel(300, 30);
    for (let i = 0; i < 4; i++)
      setTimeout(
        () =>
          parcacik(
            `<circle r="16" fill="none" stroke="#ffd76a" stroke-width="3" vector-effect="non-scaling-stroke"/>`,
            [
              { transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 0.95 },
              { transform: `translate(${x + 150 * K}px,${y - 90 * K}px) scale(${7 * K + 1})`, opacity: 0 },
            ],
            1500,
          ),
        i * 330,
      );
  }
  let kusT = 0;
  function turna() {
    if (AZ || performance.now() - kusT < 9000) return;
    kusT = performance.now();
    const g = document.createElementNS(NS, 'g'),
      o = 0.5 + W / 2600,
      y = H * 0.12 + Math.random() * H * 0.1;
    g.innerHTML = [
      [0, 0],
      [-46, 26],
      [-46, -26],
      [-94, 52],
      [-94, -52],
    ]
      .map(
        ([x, z], i) =>
          `<g transform="translate(${x} ${z})" fill="none" stroke="#fdf1d8" stroke-width="5" stroke-linecap="round"><path class="a-kanat" style="animation-delay:-${i * 0.17}s" d="M-22-12Q-10-14 0 0 10-14 22-12"/><path d="M-4 0l24 2"/></g>`,
      )
      .join('');
    q('a-kus').append(g);
    g.animate(
      [
        { transform: `translate(-120px,${y + 40}px) scale(${o})` },
        { transform: `translate(${W + 160}px,${y - 30}px) scale(${o})` },
      ],
      { duration: 9000 + W * 3 },
    ).finished.then(
      () => g.remove(),
      () => g.remove(),
    );
  }
  const IS = {
    nefir() {
      ses('nefir');
      DK.oyna('nefir');
      setTimeout(halka, AZ ? 0 : 380);
      setTimeout(turna, 900);
    },
    bas() {
      ses('bos');
      DK.oyna('kasi');
    },
    kupe() {
      ses('dolu');
      DK.oyna('duy');
    },
    tavk() {
      ses('tik');
      can('.a-ic', ['none', 'translateY(-9px)', 'none'], 320);
    },
    teber() {
      ses('kart');
      sal('.a-ic', 2.6, 700);
    },
    deynek() {
      ses('adim');
      can('.a-ic', ['none', 'translateY(-14px)', 'none'], 260);
    },
    keskul() {
      ses('tik');
      DK.oyna('keskul');
      const [x, y] = yerel(300, 262);
      parcacik(
        `<circle r="${11 * K + 1}" fill="#e0a92e" stroke="#2a1a18" stroke-width="1.500"/>`,
        [
          { transform: `translate(${x + 30 * K}px,${y - 190 * K}px)`, opacity: 1 },
          { transform: `translate(${x + 14 * K}px,${y - 230 * K}px)`, opacity: 1, offset: 0.35 },
          { transform: `translate(${x}px,${y}px)`, opacity: 1 },
        ],
        700,
      );
    },
    etek() {
      ses('olmadi');
      can('.a-ic', ['none', 'translateX(16px) rotate(2deg)', 'translateX(12px)', 'none'], 700);
    },
    gogus() {
      ses('adim');
      can('.a-ic', ['none', 'scale(1.03,1.012)', 'none', 'scale(1.03,1.012)', 'none'], 900);
    },
    don() {
      ses('sema');
      DK.sema(2.7, 3);
    },
    ayak() {
      IS.don();
    },
  };

  // ——— SÖZ ———
  let soz = null,
    saat = 0,
    mesgul = false,
    nesil = 0;
  const gelen = [],
    bekleyen = [];
  const kafa = a =>
    a === 'd' ? [DX, Z - (604 + T().tepe) * K] : [a.x, Z - (604 + (a.k.tepe ?? 40)) * K * (a.k.o || 1)];
  function sozYer() {
    if (!soz || B.hidden) return;
    const [x, y] = kafa(soz.kim),
      w = B.offsetWidth,
      h = B.offsetHeight,
      l = kis(x - w / 2, Math.min(SOLSIN, W - w - 8), W - w - 8),
      t = Math.max(8, y - h - 14);
    B.style.left = l + 'px';
    B.style.top = t + 'px';
    B.style.setProperty('--u', kis(x - l, 18, w - 18) + 'px');
  }
  // Konuşan karşısındakine döner, dinleyen ona bakar; söz ne diyorsa el, kaş ve ağız onu yapar
  let sonYan = 's';
  const alcak = a => a && (['kopek', 'geyik', 'cocuk'].includes(a.tip) ? 1 : 0);
  function tepki(kim, t) {
    if (AZ) return;
    const s = gelen.find(a => a.taraf === 's'),
      g = gelen.find(a => a.taraf === 'g'),
      sn = 1.2 + t.length * 0.055,
      J = KUKLA.jestSec(t.replace(/^(Amca|Abla)/, '{Amca}'));
    if (kim !== 'd' && !kim.k?.c) {
      DK.durus({ bak: kim.x > DX ? 1 : -1, bak2: -0.6 });
      DK.oyna('bak');
      return;
    }
    if (kim !== 'd') sonYan = kim.taraf;
    const yan = s && g ? sonYan : s ? 's' : 'g',
      karsi = yan === 's' ? s : g;
    DK.durus(gelen.length ? { bak: yan === 's' ? -1 : 1, bak2: alcak(karsi) } : {});
    for (const a of gelen) a.kk?.durus({ bak: 1, bak2: a.tip === 'cocuk' ? -1 : 0 });
    const k = kim === 'd' ? DK : kim.kk,
      d = kim === 'd' ? karsi?.kk : s && g ? (kim === s ? g : s).kk || DK : DK;
    k?.oyna(kim === 'd' && J[0] === 'omuz' ? 'omuz2' : kim === 'd' && J[0] === 'ac' ? 'ac2' : J[0]).konus(sn);
    if (J[1]) d?.oyna(J[1], 0.9);
  }
  function sozKapa() {
    soz = null;
    B.hidden = true;
  }
  function de(kim, t, son) {
    t = t.replace('{Amca}', tip === 'baci' ? 'Abla' : 'Amca');
    B.innerHTML = '<b></b><span></span>';
    B.children[0].textContent = kim === 'd' ? T().ad : kim.ad || kim.k.ad;
    B.children[1].textContent = t;
    B.className = '';
    B.hidden = false;
    soz = { kim, bit: saat + 1.5 + t.length * 0.062, son };
    sozYer();
    if (!AZ)
      B.animate(
        [
          { opacity: 0, transform: 'translateY(8px) scale(.94)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 190, easing: 'ease-out' },
      );
    if (kim !== 'd' && kim.ic && !kim.kk && !AZ)
      kim.ic.animate([{ transform: 'none' }, { transform: 'translateY(-10px)' }, { transform: 'none' }], {
        duration: 260,
      });
    tepki(kim, t);
  }
  const konus = (kim, t) => new Promise(f => de(kim, t, f));
  const ilerle = () => {
    const s = soz;
    if (!s || s.sor) return false;
    sozKapa();
    s.son?.();
    return true;
  };
  const sor = sec =>
    new Promise(f => {
      B.innerHTML = '<b>Sen söyle</b>' + sec.map((c, i) => `<button data-a="${i}"></button>`).join('');
      sec.forEach((c, i) => (B.querySelector(`[data-a="${i}"]`).textContent = c[0]));
      B.className = 'sor';
      B.hidden = false;
      const son = i => {
        sozKapa();
        f(sec[i]);
      };
      soz = { kim: 'd', sor: son, bit: saat + 14, son: () => son((Math.random() * sec.length) | 0) };
      sozYer();
      if (!AZ) B.animate([{ opacity: 0 }, { opacity: 1 }], 160);
    });
  B.addEventListener('click', ev => {
    ev.stopPropagation();
    const b = ev.target.closest('button');
    if (b && soz?.sor) {
      SES.bas();
      soz.sor(+b.dataset.a);
    } else ilerle();
  });
  const bekle = sn => new Promise(f => bekleyen.push([saat + sn, f]));

  // ——— YÜRÜYÜŞ ———
  function koy(a) {
    const o = (a.k.o || 1) * K;
    a.g.setAttribute(
      'transform',
      `translate(${a.x.toFixed(1)} ${(Z - (a.zip || 0) * K).toFixed(1)}) scale(${(o * a.yon).toFixed(4)} ${o.toFixed(4)}) translate(-150 -604)`,
    );
  }
  function bacak(a, f) {
    const s = Math.sin(f),
      c = Math.cos(f),
      R = (q, d, x, y, z = 0) =>
        a.g
          .querySelector(q)
          ?.setAttribute('transform', `translate(0 ${z.toFixed(1)}) rotate(${d.toFixed(1)} ${x} ${y})`),
      g = a.duz ? 0 : 1;
    R('.bacak.a', s * 13 * g, 130, 404, -Math.max(0, c) * 5 * g);
    R('.bacak.b', -s * 13 * g, 172, 404, -Math.max(0, -c) * 5 * g);
    R('.ayak.a', 0, 0, 0, -Math.max(0, s) * 12 * g);
    R('.ayak.b', 0, 0, 0, -Math.max(0, -s) * 12 * g);
    a.kk?.adim(f, g);
    a.zip = Math.abs(c) * 8 * g;
  }
  function dogur(tip, taraf) {
    const k = KIM[tip],
      g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g class="a-ic">${k.c()}</g>`;
    q('a-gelen').append(g);
    const a = {
      k,
      g,
      ic: g.firstChild,
      taraf,
      x: taraf === 's' ? -190 * K : W + 190 * K,
      yon: taraf === 's' ? 1 : -1,
      f: Math.random() * 6,
      tip,
    };
    a.kk = g.querySelector('.govde2')
      ? KUKLA.yap(a.ic, tip)
      : HAY[HAYAD[tip]]
        ? new KADRO.Hayvan(a.ic, { tur: HAYAD[tip] })
        : null;
    gelen.push(a);
    koy(a);
    return a;
  }
  const yuru = (a, hedef, hiz = 1) =>
    new Promise(f => {
      a.dur = false;
      a.duz = 0;
      if (AZ) {
        a.x = hedef;
        koy(a);
        return f();
      }
      a.yon = hedef >= a.x ? 1 : -1;
      a.hedef = hedef;
      a.hiz = hiz;
      a.vardi = f;
    });
  const kaldir = a => {
    a.g.remove();
    a.kk?.sil();
    gelen.splice(gelen.indexOf(a), 1);
  };
  async function oyna(o) {
    const n = ++nesil,
      ben = () => n === nesil;
    mesgul = true;
    const A = { d: 'd' };
    for (const t of 'sg') if (o[t]) A[t] = dogur(o[t], t);
    const L2 = [A.s, A.g].filter(Boolean);
    let kac = 0;
    await Promise.all(
      L2.map(a =>
        yuru(a, a.taraf === 's' ? SOL : SAG).then(() => {
          a.dur = true;
          a.yon = a.taraf === 's' ? 1 : -1;
          a.duz = 1;
          bacak(a, 0);
          koy(a);
        }),
      ),
    );
    const akit = async X => {
      for (const m of X) {
        if (!ben()) return;
        if (m.sor) {
          const c = await sor(m.sor);
          if (!ben()) return;
          IS[c[1]]();
          await bekle(c[1] === 'nefir' ? 1.9 : c[1] === 'don' ? 2.5 : 0.7);
          await akit(c[2]);
        } else if (!m[0]) {
          if (m[1] === 'kac') kac = 1;
          else {
            IS[m[1]]();
            await bekle(2);
          }
        } else {
          if (m[0] === 's' && A.s?.tip === 'kopek') ses('kopek');
          else if (m[0] === 'g' && A.g?.tip === 'ayi') ses('ayi');
          await konus(A[m[0]], m[1]);
          await bekle(0.22);
        }
      }
    };
    await bekle(0.3);
    await akit(o.x);
    if (!ben()) return;
    if (!kac && !AZ) {
      for (const a of L2) a.kk?.durus({ bak: 1 }).oyna('kalp');
      DK.oyna('kalp', 0.25);
      await bekle(1.4);
    } else await bekle(0.5);
    DK.durus();
    for (const a of L2) a.kk?.birak().durus();
    await Promise.all(
      L2.map(a =>
        yuru(a, (kac ? a.taraf === 's' : a.taraf !== 's') ? -200 * K : W + 200 * K, kac ? 2.3 : 1).then(() =>
          kaldir(a),
        ),
      ),
    );
    if (ben()) {
      mesgul = false;
      sira = saat + 8 + Math.random() * 9;
    }
  }
  function temizle() {
    nesil++;
    DK.birak().durus();
    mesgul = false;
    bekleyen.length = 0;
    sozKapa();
    for (const a of [...gelen]) kaldir(a);
    sira = saat + 9;
  }

  // ——— ZAMAN ———
  let sira = 11,
    miril = 3.5,
    torba = [],
    once = 0,
    ilk = true,
    gitti = false;
  const acikMi = () => !G.hidden && !G.inert && !G.classList.contains('kapan');
  let don = 0;
  function baslat() {
    if (!don && !G.hidden && !G.classList.contains('kapan') && !document.hidden) {
      once = performance.now();
      don = requestAnimationFrame(kare);
    }
  }
  function kare(t) {
    don = 0;
    const d = Math.min(0.05, (t - once) / 1000);
    once = t;
    if (G.hidden || G.classList.contains('kapan')) {
      if (gelen.length || soz) temizle();
      gitti = true;
      return;
    }
    if (document.hidden) return;
    don = requestAnimationFrame(kare);
    if (gitti) {
      gitti = false;
      yeniDervis();
      miril = saat + 3;
      ilk = true;
    }
    if (G.inert || window.AZ) return;
    saat += d;
    for (const a of [...gelen]) {
      if (!a.vardi) continue;
      const v = 235 * K * a.hiz * d,
        u = a.hedef - a.x;
      a.f += d * 6.2 * a.hiz;
      if (Math.abs(u) <= v) {
        a.x = a.hedef;
        const f = a.vardi;
        a.vardi = null;
        koy(a);
        f();
      } else {
        a.x += Math.sign(u) * v;
        bacak(a, a.f);
        koy(a);
      }
      if (soz?.kim === a) sozYer();
    }
    for (let i = bekleyen.length; i--;) if (saat >= bekleyen[i][0]) bekleyen.splice(i, 1)[0][1]();
    if (soz && saat >= soz.bit) {
      const s = soz;
      if (!s.sor) sozKapa();
      s.son?.();
    }
    if (!mesgul && !soz) {
      if (saat >= sira) {
        if (!torba.length) torba = OLAY.map((_, i) => i).sort(() => Math.random() - 0.5);
        const o = OLAY[torba.pop()];
        if (o.s !== tip && o.g !== tip) oyna(o);
      } else if (saat >= miril) {
        de('d', ilk ? T().m[0] : ras([...T().m, ...MIRIL]));
        ilk = false;
        miril = saat + 26 + Math.random() * 14;
      }
    }
  }
  new MutationObserver(() => {
    if (G.hidden || G.classList.contains('kapan')) {
      if (gelen.length || soz) temizle();
      gitti = true;
    } else baslat();
  }).observe(G, { attributes: true, attributeFilter: ['hidden', 'class'] });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) baslat();
  });
  baslat();

  // ——— DOKUNMA ———
  const tur = {};
  let vur = 0,
    sonV = -9;
  const sirayla = (k, A) => A[(tur[k] = ((tur[k] ?? (Math.random() * A.length) | 0) + 1) % A.length)];
  function neVar(px, py) {
    const r = G.getBoundingClientRect(),
      x = px - r.left,
      y = py - r.top;
    for (const a of gelen) {
      const o = (a.k.o || 1) * K,
        yk = (604 + (a.k.tepe ?? 40)) * o;
      if (Math.abs(x - a.x) < 95 * o && y < Z + 8 && y > Z - yk) return { a };
    }
    const bx = (x - DX) / K + 150,
      by = (y - Z) / K + 604;
    for (const y of YER) if (y[1](bx, by)) return { y };
    const ix = (x - RX) / RS,
      iy = (y - RY) / RS;
    if (y < Z + 12)
      for (const m of RESIM)
        if (Math.hypot(ix - m[0], iy - m[1]) < m[2]) return { m, x: RX + m[0] * RS, y: RY + (m[1] - m[2] * 0.8) * RS };
  }
  function dokun(y) {
    window.BASARIM?.avlu(tip);
    if (saat - sonV < 4) vur++;
    else vur = 1;
    sonV = saat;
    miril = Math.max(miril, saat + 16);
    sira = mesgul ? sira : Math.max(sira, saat + 5);
    if (vur >= 9) {
      vur = 0;
      IS.don();
      if (!mesgul) de('d', sirayla('bikti', BIKTI));
      return;
    }
    IS[y[0]]();
    if (!mesgul) {
      const oz = T()[y[0]],
        ort = ORTAK[y[0]] || [];
      de('d', sirayla(tip + y[0], oz ? [...oz, ...ort] : ort));
    }
  }
  const bosluk = e =>
    e.classList.contains('on') ||
    e.id === 'giris' ||
    e.closest('#avlu') ||
    e.closest('.kunyelogo') ||
    e.classList.contains('kapak') ||
    e.id === 'liste';
  G.addEventListener('click', ev => {
    if (!acikMi() || !bosluk(ev.target)) return;
    const n = neVar(ev.clientX, ev.clientY);
    if (!n) {
      if (mesgul) ilerle();
      return;
    }
    if (n.a) {
      ses('adim');
      if (!AZ)
        n.a.ic.animate([{ transform: 'none' }, { transform: 'translateY(-26px)' }, { transform: 'none' }], {
          duration: 300,
        });
      n.a.kk?.oyna('bak');
      ilerle();
    } else if (n.m) {
      if (mesgul) return;
      ses('tik');
      de({ ad: n.m[3], k: {}, x: n.x }, sirayla(n.m[3], n.m[4]));
      soz.kim.x = n.x;
      soz.y = n.y;
      const w = B.offsetWidth,
        l = kis(n.x - w / 2, Math.min(SOLSIN, W - w - 8), W - w - 8);
      B.style.left = l + 'px';
      B.style.top = Math.max(8, n.y - B.offsetHeight - 14) + 'px';
      B.style.setProperty('--u', kis(n.x - l, 18, w - 18) + 'px');
    } else dokun(n.y);
  });
  G.addEventListener('pointermove', ev => {
    if (ev.pointerType === 'mouse') G.classList.toggle('a-el', bosluk(ev.target) && !!neVar(ev.clientX, ev.clientY));
  });
  D.addEventListener('click', () => {
    SES.bas();
    dokun(ras(YER));
  });
  yerles();
  document.fonts?.ready.then(yerles);
  window.AVLU = {
    giy,
    tip: () => tip,
    TIP,
    olaylar: OLAY,
    oyna: i => {
      temizle();
      return oyna(OLAY[i]);
    },
    ilerle,
    hal: () => ({ mesgul, W, H, K, Z, DX, SOL, SAG, soz: soz && B.textContent, sor: !!soz?.sor, gelen: gelen.length }),
    yerel,
    YER,
    KIM,
    dogur,
    temizle,
    koy,
    parca: { SALVAR, SARIK, KULAH, kisi },
  };
}
