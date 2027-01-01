// İSTANBUL FİNALİ: yedi diyarın dumanı birleşince. Muharrem Dede anlatır, soruları oyuncu sorar
{
  const $ = i => document.getElementById(i),
    ses = a => window.SES?.efekt(a),
    esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div id="final" hidden tabindex="-1" role="dialog" aria-label="İstanbul finali"><div id="f-sahne"></div><i class="perdeu"></i><i class="perdea"></i><div id="f-deyis" aria-live="polite"></div><button id="f-don">Tokat’a dön</button><div class="i-alt"><div class="i-kutu"><div class="i-por" id="f-sol" aria-hidden="true"></div><div class="i-por" id="f-sag" aria-hidden="true"></div><b id="f-ad"></b><p id="f-yazi" aria-live="polite"></p><div id="f-secim"></div><span class="i-ok" aria-hidden="true"></span></div><div class="i-cubuk"><span></span><div id="f-nokta" aria-hidden="true"></div><span class="i-ipucu">Devam etmek için tıkla</span></div></div></div>`,
  );
  const kok = $('final'),
    sahne = $('f-sahne'),
    yazi = $('f-yazi'),
    secim = $('f-secim');
  const padisah = () =>
    `<svg viewBox="30 -98 240 356" aria-hidden="true"><path d="M18 290q2-92 84-112h96q82 20 84 112z" fill="${KANUNI.kaftan}" ${cz()}/><path d="M138 216l12 60 12-60z" fill="#c9463a" ${cz(2.4)}/>${KANUNI.benek(62, 246)}${KANUNI.benek(238, 246)}${KANUNI.yaka()}${KANUNI.yuz()}${KANUNI.kavuk()}</svg>`;
  const KIM = {
    d: ['Muharrem Dede', 0, portreDede],
    a: ['Anıl', 1, () => portreAnil()],
    A: ['Anıl', 1, () => portreAnil(1)],
    p: ['Padişah', 1, padisah],
    s: ['', 0, () => kilikBas(B.tip, B.tk)],
  };
  const ODAK = {
    yuruyus: 800,
    sehir: 760,
    divan: 560,
    cem: 800,
    taht: 930,
    tahtbos: 1130,
    oturus: 800,
    tepeler: 1130,
    ev: 800,
    yol: 800,
  };
  let oyna = null;
  let B = null,
    Q = [],
    bitince = null,
    acik = false,
    yaziyor = 0,
    kilit = 0,
    bek = null,
    resim = '',
    cx = 800,
    tur = 0,
    R = {},
    eski = null,
    bosluk = 0;
  const dik = () => EN() < 620 && innerHeight > innerWidth;
  function kadraj(x, hemen, sure = 900) {
    if (!dik()) oyna?.kadraj(x);
    const s = sahne.querySelector('.is:last-child svg.fr');
    if (!s) return;
    const n = ++tur,
      b = cx,
      t0 = performance.now();
    cx = x;
    const yaz = c => {
      oyna?.kadraj(c);
      s.setAttribute('viewBox', dik() ? `${Math.max(0, Math.min(968, c - 316))} 0 632 900` : '0 0 1600 900');
    };
    if (hemen || AZ || !dik()) return yaz(x);
    (function f(t) {
      if (n !== tur || !s.isConnected) return;
      const o = Math.max(0, Math.min(1, (t - t0) / sure)),
        k = o * o * (3 - 2 * o);
      yaz(b + (x - b) * k);
      if (o < 1) requestAnimationFrame(f);
    })(t0);
  }
  function resmet(r, kisi = 1) {
    const e = sahne.querySelector('.is:last-child'),
      d = document.createElement('div');
    resim = r;
    d.className = 'is' + (e && !AZ ? ' yeni' : '');
    d.innerHTML = `<div class="itab ${{ cem: 1, taht: 1, tahtbos: 1 }[r] ? 'dip' : ''}"><svg class="fr" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><image href="${RESIM('arka_' + (r === 'tahtbos' ? 'taht' : r))}" width="1600" height="900" preserveAspectRatio="none"/></svg></div>`;
    sahne.append(d);
    oyna = window.HIKAYEOYNA?.tak(d.firstChild, r, { x: ODAK[r] || 800, tip: kisi ? B.tip : 0 });
    kadraj(ODAK[r] || 800, 1);
    kilit = 1;
    setTimeout(
      () => {
        e?.remove();
        kilit = 0;
      },
      AZ || !e ? 0 : 850,
    );
  }
  function por(k) {
    const [ad, sag, f] = KIM[k];
    kok.dataset.kim = sag ? 'a' : 'd';
    $('f-ad').textContent = k === 's' ? B.ad : ad;
    $(sag ? 'f-sag' : 'f-sol').innerHTML = f();
    if (k === 'p') $('f-sol').innerHTML = KIM.s[2]();
    if (k === 's' && resim === 'divan') $('f-sag').innerHTML = padisah();
    if (k === 'd') $('f-sag').innerHTML = portreAnil();
    if (k === 'a' || k === 'A') $('f-sol').innerHTML = portreDede();
    if (resim === 'divan') kadraj(k === 'p' ? 1240 : 520);
  }
  function soyle([k, t]) {
    por(k);
    oyna?.konus(k, t);
    secim.innerHTML = '';
    clearTimeout(yaziyor);
    kok.classList.remove('hazir', 'hepsi', 'soru');
    yazi.innerHTML = t
      .split(' ')
      .map((w, i) => `<span class="kel" style="animation-delay:${i * 45}ms">${esc(w)}</span>`)
      .join(' ');
    const n = t.split(' ').length,
      bit = () => {
        yaziyor = 0;
        kok.classList.add('hazir');
        if (Q[0]?.sec) sor();
      };
    if (AZ) bit();
    else yaziyor = setTimeout(bit, n * 45 + 300);
  }
  function sor() {
    if (bek) return;
    bek = Q.shift();
    kok.classList.add('soru');
    secim.innerHTML = bek.sec
      .map((s, i) => `<button data-c="${i}" style="animation-delay:${AZ ? 0 : i * 0.1}s">${s[0]}</button>`)
      .join('');
    secim.className = bek.agir ? 'agir' : '';
  }
  function nokta() {
    $('f-nokta').innerHTML = [0, 1, 2, 3, 4]
      .map(i => `<i class="${i < bosluk ? 'gecti' : i === bosluk ? 'simdi' : ''}"></i>`)
      .join('');
  }
  function ilerle() {
    while (Q.length) {
      const q = Q.shift();
      if (Array.isArray(q)) {
        soyle(q);
        return;
      }
      if (typeof q === 'function') {
        const e = q();
        if (e) Q.unshift(...e);
        continue;
      }
      if (q.sec) {
        Q.unshift(q);
        return sor();
      }
      if (q.n !== undefined) {
        bosluk = q.n;
        nokta();
      }
      if (q.muzik) cal(q.muzik);
      if (q.ses) {
        ses(q.ses);
        if (q.ses === 'sema' && resim === 'cem') oyna?.evre(1);
      }
      if (q.r) resmet(q.r, q.kisi);
      if (q.deyis) return deyis();
      if (q.bit) return kapat(q.bit);
    }
  }
  function tik() {
    if (!acik || kilit || bek) return;
    if (yaziyor) {
      clearTimeout(yaziyor);
      yaziyor = 0;
      kok.classList.add('hepsi', 'hazir');
      if (Q[0]?.sec) sor();
      return;
    }
    ses('tik');
    ilerle();
  }
  function cal(ad) {
    const h = SES.hal?.();
    if (!h || h.dur) return;
    const i = SES.parcalar.findIndex(p => p.ad === ad);
    if (i >= 0 && h.parca !== i) SES.sec(i, 1);
  }
  // Deyişin son dörtlüğü: gökyüzüne kelime kelime yazılır
  const DEYIS = [
    'Kalksam İstanbul’u alsam',
    'Padişahı suya salsam',
    'Ayasofya’da bir cem kursam',
    'Böyle bir niyetim vardır',
  ];
  let dz = [];
  function deyis() {
    kok.classList.add('deyiste');
    cal('Dem deyişi');
    ses('pir');
    const d = $('f-deyis'),
      A0 = AZ ? 0 : 1600,
      S0 = AZ ? 0 : 3100;
    d.innerHTML =
      DEYIS.map(
        (s, i) =>
          `<p>${s
            .split(' ')
            .map((w, j) => `<span style="animation-delay:${A0 + i * S0 + j * 430}ms">${w}</span>`)
            .join(' ')}</p>`,
      ).join('') +
      `<small style="animation-delay:${A0 + 4 * S0 - 500}ms">Hubyar semahından</small><button data-son="1" style="animation-delay:${A0 + 4 * S0 + 300}ms">${R.son === 'terk' ? 'Yola karış' : 'Defteri kapat'}</button>`;
    d.dataset.b = '';
    dz = DEYIS.map((_, i) => setTimeout(() => ses(i < 3 ? 'cerag' : 'sema'), A0 + i * S0));
    dz.push(setTimeout(() => (d.dataset.b = 1), A0 + 4 * S0 + 300));
    if (dik()) {
      cx = 1130;
      kadraj(R.son === 'terk' ? 430 : 700, 0, A0 + 4 * S0);
    }
  }
  // --- metin
  const h = (k, t) => [k, t];
  const HESAP = {
    toprak: [
      'Toprak kimin?',
      () => [
        h('s', 'Toprak kimin?'),
        h('p', 'Allah’ındır. Tasarrufu benimdir.'),
        h('s', 'Peki, Allah’ın mührünü göster. Seninkini her köyde gördüm.'),
        h('d', 'Padişah mührüne baktı. Üstünde yalnız kendi adı yazıyordu.'),
      ],
    ],
    defter: [
      'Baban Çaldıran’a giderken kimleri yazdı?',
      () => [
        h('s', 'Çaldıran’a gidilirken kimler yazıldı?'),
        h('p', 'Fitne çıkaracak olanlar.'),
        h('s', 'Say o zaman. Sayı değil, ad say.'),
        h(
          'd',
          'Defteri açtılar. Kâtip yüksek sesle okudu. Okudukça kapıda duranlardan biri “buradayım” dedi. Sonra biri daha.',
        ),
        h('A', 'Ölmemişler mi?'),
        h('d', 'Çocuklarıydı. Ad kalınca yetiyor.'),
      ],
    ],
    vergi: [
      'Rüzgârdan neden vergi almadın?',
      () => [
        h('s', 'Koyundan aldın, kovandan aldın, gelinden aldın. Rüzgârdan neden almadın?'),
        h('p', 'Değirmenden alıyoruz.'),
        h('d', 'Salonda biri güldü. Kimin güldüğünü aradılar, bulamadılar. Vezirdi.'),
      ],
    ],
    aclik: [
      'Sen hiç acıktın mı?',
      () => [
        h('s', 'Sen hiç acıktın mı?'),
        h('p', 'Soframız hiç boş kalmadı.'),
        h('s', 'Onu sormadım.'),
        h('d', 'Uzun bir sessizlik oldu. Sonra padişahın karnı guruldadı. Koca divan duydu.'),
      ],
    ],
    yara: [
      'Şu yaraya bak',
      () => [
        h('s', 'Şu yaraya bak. Tanıdın mı?'),
        h('p', 'Sana ben vurmadım.'),
        h('s', 'Vuranın elinde kâğıt vardı. Kâğıtta senin mührün.'),
        h('d', 'İlk defa bir padişah bir yaraya bu kadar yakından baktı.'),
      ],
    ],
    ogul: [
      'Askere giden oğullar nerede?',
      () => [
        h('s', 'Anaların elinden tuttum geldim. Oğullarını soruyorlar.'),
        h('p', 'Gaza yolunda şehit düştüler.'),
        h('s', 'Hangi yolda, hangi taşın dibinde? Mezarını bilmediğine yol deme.'),
        h('d', 'Analar bir şey söylemedi. Zaten soruyu onlar sormuştu.'),
      ],
    ],
  };
  function hesapSor(n, kalan) {
    return {
      sec: kalan.slice(0, 3).map(k => [
        HESAP[k][0],
        () => [
          ...HESAP[k][1](),
          { ses: 'kart' },
          ...(n > 1
            ? [
                h(
                  'd',
                  n === 3
                    ? 'Defterden bir yaprak düştü. Soracak daha iki soru vardı.'
                    : 'Bir yaprak daha düştü. Son soru.',
                ),
                hesapSor(
                  n - 1,
                  kalan.filter(x => x !== k),
                ),
              ]
            : []),
        ],
      ]),
    };
  }
  function kur() {
    const dost = B.dost.length ? B.dost.slice(0, 3).join(', ') : '',
      sira = ['toprak', 'vergi', 'defter', 'aclik', 'ogul'];
    if (B.yara) sira.splice(1, 0, 'yara');
    // Hesap Günü'nde ne yapıldıysa ilk soru odur
    // Kanuni’nin mektubuna verilen cevap da sorulardan biri olur
    for (const a of ['mektup', 'gun']) {
      delete HESAP[a];
      if (!B[a]) continue;
      HESAP[a] = [B[a][0], () => B[a][1].map(([k, t]) => h(k, t))];
      sira.unshift(a);
    }
    const dargin = B.bey > B.ortak;
    return [
      { n: 0, r: 'yuruyus', muzik: 'Yol havası', ses: 'nefir' },
      h('d', 'Yedi diyar gezildi, yedi ateş yakıldı. Bir sabah yedisinin dumanı göğün ortasında buluştu.'),
      h('d', 'Dumanı gören evinden çıktı. Kimse kimseye “kalk” demedi.'),
      h('a', 'Nereye gidiyorlar dede?'),
      h('d', 'Defterin yazıldığı yere, İstanbul’a.'),
      h(
        'd',
        `${B.ad} önde yürümüyordu. Kalabalığın içindeydi, soranlar zor buldu.${dost ? ` Yanında ${dost} vardı.` : ''}`,
      ),
      ...(B.dost.length
        ? [
            h(
              'd',
              B.dost
                .slice(0, 3)
                .map(ad => {
                  const v = {
                    Durmuş: 'Durmuş omzundaki çomağı yere vurdu: “Kapı açılmazsa menteşesi var.”',
                    Gülbahar: 'Gülbahar bakır kazanı yokladı: “İstanbul’da da acıkan bulunur.”',
                    Mirza: 'Mirza defterine son satırı düşüp güldü: “Bakalım bizim adımız nereye yazılacak.”',
                    Şaban: 'Şaban surlara baktı: “Bu kapıdan vergisiz geçersek ömrümce anlatırım.”',
                    Ayıcı: 'Ayıcı ayısının kulağına eğildi: “Sıra saray meydanına geldi, utanma.”',
                  }[ad];
                  return v || `${ad} başını eğip yürüyüşe katıldı.`;
                })
                .join(' '),
            ),
          ]
        : []),
      h('d', 'Yol uzundu. Bir akşam ateşin başında sordular: “Kapıya nasıl varalım?”'),
      {
        sec: [
          [
            'Borularla. Uyuyan kalmasın',
            () => {
              R.kapi = 'Kapıya borularla vardınız.';
              return [
                { ses: 'nefir' },
                h('d', 'Yedi diyarın borusu bir ağızdan üflendi. İstanbul’da horozlar o sabah ötmeye utandı.'),
              ];
            },
          ],
          [
            'Kazanlarla. Yol boyu herkes doysun',
            () => {
              R.kapi = 'Kapıya kazanlarla vardınız.';
              return [
                h(
                  'd',
                  'Her konakta kazan kuruldu. Önce çocuk yedi, sonra hasta, sonra çalışan. Tutmaya gelen asker de sıraya girdi, bir daha çıkmadı.',
                ),
              ];
            },
          ],
          [
            'Sessizce. Toz bile kalkmasın',
            () => {
              R.kapi = 'Kapıya sessizce vardınız.';
              return [
                h(
                  'd',
                  'Öyle sessiz yürüdüler ki köpekler havlamadı. Subaşı sabah uyandı, bütün Anadolu geçip gitmişti.',
                ),
              ];
            },
          ],
        ],
      },
      { n: 1, r: 'sehir', ses: 'pir' },
      h('d', 'Derken önlerine deniz çıktı. Karşıda İstanbul, ortasında koca bir kubbe.'),
      h('a', 'Gemileri var mıydı?'),
      h('d', 'Bir atı vardı. Düldül derlerdi adına.'),
      h('A', 'At suda yürür mü dede?'),
      h('d', 'Tek başına yürümez. Arkasında yedi diyar varsa, deniz de biraz düşünür.'),
      h(
        'd',
        'Karşı kıyıya toplar dizilmişti. Topçular gelenlere baktı, içlerinde analarını gördü. Bütün fitiller ıslak çıktı.',
      ),
      { n: 2, r: 'divan', muzik: 'Divan önünde', ses: 'nefir' },
      h('d', 'Kapılar açıldı. Padişah tahtındaydı, önünde defterler, yanında kâtipler.'),
      h('p', 'Kimsin sen? Kimin adına geldin?'),
      {
        sec: [
          [
            'Defterinde varım. “Işık” diye yazmışsın',
            () => [
              h('s', 'Defterinde varım. “Işık” diye yazmışsın.'),
              h('p', 'Işık söndürülür.'),
              h('s', 'Yazarken iyi görmüşsün işte.'),
            ],
          ],
          [
            'Sattığın köylerin adına',
            () => [
              h('s', 'Sattığın köylerin adına.'),
              h('p', 'Köylerin adı bende yazılı.'),
              h('s', 'Yazılı. Biri de seni tanımıyor.'),
            ],
          ],
          [
            'Hiç kimseyim. Kapı açıktı',
            () => [
              h('s', 'Hiç kimseyim. Kapı açıktı.'),
              h('p', 'O kapı hiç açık kalmadı.'),
              h('s', 'Demek ki birini bekliyormuş.'),
            ],
          ],
        ],
      },
      h('d', 'Sonra kalabalık sustu. Hesap vakti gelmişti. Üç soru soracaktı.'),
      hesapSor(3, sira),
      h('d', 'Defterde yaprak kalmadı. Padişah ilk defa kendi ellerine baktı.'),
      h('d', 'Cellat baltasını uzattı: “Alın, sizin olsun.” Kimse almadı.'),
      {
        sec: [
          [
            'Padişahı suya sal',
            () => {
              R.ceza = 'Padişah suya salındı.';
              return [
                { ses: 'sema' },
                h(
                  'd',
                  'Bir kayık verdiler, bir çift kürek. Kürek çekmeyi bilmiyordu. Haliç’te üç gün döndü durdu, dördüncü gün bir balıkçı öğretti.',
                ),
                h('d', 'Yıllar sonra bir kıyıda ağ onarırken görmüşler. Eski işini soran olursa “memurdum” dermiş.'),
              ];
            },
          ],
          [
            'Usturayı getirin',
            () => {
              R.ceza = 'Padişahın kaşları alındı.';
              return [
                { ses: 'tik' },
                h('d', 'Kavuğunu çıkardılar. Saçı gitti, sakalı gitti, en son kaşı. Aynayı tuttular.'),
                h('p', 'Bu kim?'),
                h('s', 'İlk doğru sorun bu.'),
              ];
            },
          ],
          [
            'Kepçeyi verin, kazanın başına geçsin',
            () => {
              R.ceza = 'Padişah kazanın başına geçti.';
              return [
                h('d', 'Eline bir kepçe verdiler. Önce çocuğa, sonra hastaya, sonra çalışana dağıttı.'),
                h('a', 'Kendisi en son mu yedi?'),
                h('d', 'En son. O gece ilk defa ekmeğin tadını sormuş: “Bu hep böyle miydi?”'),
              ];
            },
          ],
        ],
      },
      h('a', 'Neden öldürmediler dede?'),
      h('d', 'Öldürselerdi yerine biri otururdu. Böyle olunca taht boş kaldı.'),
      { n: 3, r: 'cem', muzik: 'Dem deyişi', ses: 'cerag' },
      h('d', 'O akşam Ayasofya’nın kapıları açıldı. Kırk pencerenin kırkı da ışıdı.'),
      h(
        'd',
        'Kadın erkek, köylü asker, hangi dilden, hangi dinden gelirse gelsin, herkes yüz yüze oturdu. Kimse kimseye sırtını dönmedi.',
      ),
      h('d', `Çerağ uyandı, sazlar başladı. Sonra ${B.ad} ortaya çıktı, dâra durdu.`),
      h('s', 'Benden incinen var mı? Hakkı kalan var mı?'),
      ...(dargin
        ? [
            h(
              'd',
              'Kalabalıktan bir ihtiyar kalktı: “Bizim oralarda toprak hâlâ beylerin elinde. Yanımızdan geçtin, durmadın.”',
            ),
            {
              sec: [
                [
                  '“Haklısın.” Boynunu eğ',
                  () => {
                    R.riza = 'Hakkı kalan çıktı, boynunu eğdin.';
                    return [
                      h('s', 'Haklısın.'),
                      h('d', 'İhtiyar geldi, elini omzuna koydu. “Haklısın diyeni ilk defa duydum,” dedi. “Razıyım.”'),
                    ];
                  },
                ],
                [
                  '“Yarın birlikte gideriz”',
                  () => {
                    R.riza = 'Hakkı kalan çıktı, ona bir yol borçlandın.';
                    return [
                      h('s', 'Yarın birlikte gideriz. Bu sefer önde sen.'),
                      h('d', '“Yarını not edin,” dedi ihtiyar. Sonra güldü: “Yok, etmeyin. Yazılmasın.”'),
                    ];
                  },
                ],
              ],
            },
          ]
        : [
            h(
              'd',
              `Kalabalıktan bir ihtiyar kalktı: “Bizim tarlayı birlikte sürdük. Ne sen fazla aldın ne biz.” Oturdu.`,
            ),
            () => {
              R.riza = 'Dârda sorduğunda herkes razı çıktı.';
            },
          ]),
      h('d', '“Razı mısınız?” diye sordular. “Razıyız,” dedi herkes. Kubbe sesi aldı, bir daha söyledi.'),
      { ses: 'sema' },
      h('d', 'Sonra semah döndüler. Kaç kişi döndü, sayan olmadı. Sayan olmaması güzeldi zaten.'),
      { n: 4, r: 'taht', muzik: 'Divan önünde', ses: 'pir' },
      h('d', 'Sabah oldu. Taht olduğu yerde duruyordu, boş.'),
      h('d', `Kalabalık yavaşça açıldı. Tahtla ${B.ad} arasında bir yol kaldı.`),
      h('d', 'Biri seslendi: “Otur. Senden iyisini mi bulacağız?” Kötü niyetli değildi. Hiçbiri değildi.'),
      h('a', 'Oturdu mu dede?'),
      h('d', 'Orasını bana sorma. Sen söyle.'),
      {
        agir: 1,
        sec: [
          ['Tahta otur', otur],
          ['Tahtı halka bırak, yola çık', birak],
        ],
      },
    ];
  }
  function birak() {
    R.son = 'terk';
    return [
      { r: 'tahtbos', ses: 'cerag' },
      h('d', 'Keşkülünü çıkardı, tahtın üstüne koydu.'),
      h('s', 'Bu doluysa herkes doymuştur. Boşsa doldurun. Başına kimse oturmasın.'),
      h('d', 'Kapıdan çıkarken bir çocuk koştu, kendi çanağını uzattı: “Yolda lazım olur.”'),
      { r: 'ev', ses: 'tik' },
      h('a', 'Sonra dede?'),
      h('d', 'Sonrası yok. Yürüdü. Kaşını, adını, korkusunu yolda bırakmıştı. En son tahtı bıraktı.'),
      ...gercek(),
      h('a', 'Bunun bir deyişi var mı?'),
      h('d', 'Olmaz mı. Kapat gözünü, dinle.'),
      { r: 'tepeler' },
      { deyis: 1 },
      { bit: 'terk' },
    ];
  }
  function otur() {
    R.son = 'taht';
    return [
      { r: 'oturus', ses: 'bos' },
      h('d', 'Oturdu. İlk gün kapıyı açık bıraktı, giren çıkan belli değildi.'),
      h('d', 'Üçüncü gün kapıya biri dikildi. “Kalabalık oluyor,” dedi, “sıraya koyalım.”'),
      h('d', 'Yedinci gün bir kâtip geldi, elinde boş bir defter. “Kaç kişiler,” dedi, “yazalım mı?”'),
      h('A', 'Yazdı mı dede?'),
      h('d', 'Yazdı. İlk satıra kendi adını yazdılar. Köpek o gece saraydan çıktı, dönmedi.'),
      { r: 'ev', ses: 'tik' },
      h('a', 'Kötü biri miydi?'),
      h('d', 'Değildi. Tahtın da ondan haberi yoktu.'),
      ...gercek(),
      h('a', 'Deyişte böyle mi geçiyor?'),
      h('d', 'Deyiş oraya kadar gelmiyor. Niyette duruyor. Dinle.'),
      { r: 'tepeler', kisi: 0 },
      { deyis: 1 },
      { bit: 'taht' },
    ];
  }
  const gercek = () => [
    h('a', 'Bunlar gerçekten oldu mu?'),
    h(
      'd',
      'Olmadı. Sekiz yıl sonra Kalender Çelebi yürüdü, on binlerce kişiyle. Önünü dağda kestiler. Ben sana olsaydıyı anlattım.',
    ),
  ];
  Object.assign(SONLAR, {
    terk: [
      'Son terk',
      'Taht Ayasofya’da duruyor, üstünde bir keşkül. Gelen içine bir şey koyuyor, giden bir şey alıyor. Anadolu’da o yıl kimse kimseye “kimdensin” diye sormadı. Bir derviş yürüyormuş diyorlar, önünde bir köpek, elinde bir çocuğun çanağı. Adını soran olmuş. “Bıraktım,” demiş, “bulan kullansın.”',
    ],
    taht: [
      'Tahttaki derviş',
      'İyi bir padişah oldun, herkes öyle söyledi. Sonra herkesin öyle söylediği bir ülke oldu. Bir sabah kapıda bir derviş gördün: kaşsız, elinde boş bir çanak. “Kimsin?” diye sordun. “Defterinde varım,” dedi.',
    ],
  });
  Object.assign(DEFTER, {
    terk: 'Son yaprak boştur. Kâtip kalemi bırakıp semaha kalkmış.',
    taht: '“Cülûs-ı hümâyûn vâki oldu, eski defterler yenilendi.” Yeni defter eskisinden kalın çıktı.',
  });
  window.FINAL = {
    acikMi: () => acik,
    ozet: f => (f ? `<p>${[f.kapi, f.ceza, f.riza].filter(Boolean).join(' ')}</p>` : ''),
    not: 'Bu son bir “ya olsaydı”dır. Kalender Çelebi 1527’de Hacı Bektaş dergâhından yürüdü, ordusu dağıtıldı, aynı yıl öldürüldü. Tahrir defterleri, koyun, kovan, değirmen ve gelin resimleri gerçektir. Çaldıran seferinden önce Kızılbaşların deftere yazdırıldığını dönemin kaynakları anlatır, sayıları tarihçiler tartışır. Dörtlük, Hubyar semahında söylenen geleneksel deyiştendir.',
    ac(b, f) {
      B = b;
      bitince = f;
      R = {};
      bek = null;
      acik = true;
      bosluk = 0;
      eski = SES.hal?.();
      window.HIKAYEOYNA?.oyuncu(b.tip, b.tk);
      sahne.innerHTML = '';
      $('f-deyis').innerHTML = '';
      kok.classList.remove('cik', 'soru', 'deyiste');
      kok.hidden = false;
      for (const r of ['yuruyus', 'sehir', 'divan', 'cem', 'taht']) window.HIKAYEOYNA?.hazirla(r);
      Q = kur();
      nokta();
      ilerle();
      kok.focus({ preventScroll: true });
    },
  };
  function kapat(s) {
    if (!acik) return;
    acik = false;
    clearTimeout(yaziyor);
    yaziyor = 0;
    dz.forEach(clearTimeout);
    tur++;
    if (eski && !eski.dur && SES.hal().parca !== eski.parca) SES.sec(eski.parca, 1);
    const f = () => {
      kok.hidden = true;
      kok.classList.remove('cik', 'deyiste', 'soru');
      sahne.innerHTML = $('f-deyis').innerHTML = '';
    };
    if (s) bitince?.(s, { kapi: R.kapi, ceza: R.ceza, riza: R.riza });
    if (AZ) f();
    else {
      kok.classList.add('cik');
      setTimeout(f, 1100);
    }
  }
  kok.addEventListener('click', ev => {
    window.SES?.bas();
    const b = ev.target.closest('button');
    if (!acik) return;
    if (kok.classList.contains('deyiste')) {
      const d = $('f-deyis');
      if (b?.dataset.son && (d.dataset.b || AZ)) {
        kok.classList.remove('deyiste');
        return ilerle();
      }
      return;
    }
    if (!b) return !ev.target.closest('.i-kutu,.i-cubuk') && oyna?.oksa?.(ev.clientX, ev.clientY) ? 0 : tik();
    if (b.id === 'f-don') return kapat();
    if (kilit) return;
    if (b.dataset.c && bek) {
      const c = bek.sec[b.dataset.c];
      bek = null;
      secim.innerHTML = '';
      secim.className = '';
      ses('cerag');
      const e = c[1]();
      if (e) Q.unshift(...e);
      ilerle();
    }
  });
  addEventListener(
    'keydown',
    ev => {
      if (!acik || window.SOZLUK_?.acikMi()) return;
      if (ev.key === 'Tab') return;
      ev.stopImmediatePropagation();
      if ((ev.key === ' ' || ev.key === 'Enter' || ev.key === 'ArrowRight') && !ev.target.closest?.('#final button')) {
        ev.preventDefault();
        window.SES?.bas();
        if (!kok.classList.contains('deyiste')) tik();
      }
    },
    true,
  );
  addEventListener('resize', () => {
    if (acik) kadraj(cx, 1);
  });
  kok.addEventListener('pointermove', ev => {
    if (AZ || ev.pointerType === 'touch') return;
    kok.style.setProperty('--fx', (-(ev.clientX / innerWidth - 0.5) * 26).toFixed(1));
    kok.style.setProperty('--fy', (-(ev.clientY / innerHeight - 0.5) * 12).toFixed(1));
  });
}
