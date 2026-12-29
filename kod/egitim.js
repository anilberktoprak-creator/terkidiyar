// EĞİTİM: ayrı bir oyun modu. Gerçek tahtada, Muharrem Dede'yle adım adım. Oyuncunun kaydına dokunmaz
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
  ];
  const $ = i => document.getElementById(i),
    q = s => document.querySelector(s),
    s = () => OYUN.durum(),
    A = (o, ...k) => ({ ...o, ac: { ...s().ac, ...Object.fromEntries(k.map(x => [x, 1])) } });
  // k: konuşan, t: söz, h: gösterilen yer, y: burada ne yapılmalı (yoksa “Anladım” düğmesi), o: adımdan önce kurulan durum
  const ADIM = [
    {
      k: 'd',
      t: 'Aşk ola Anıl’ım, gel, postun ucuna otur. Bu daha yol değil, ısınma. Yanılırsan yazan olmaz, süren oyununa da dokunmaz. Hızır yoldaşın ola, başlayalım.',
    },
    {
      h: '#kunye .kim',
      t: 'Bu sensin, can. Yanında üç huyun yazar: Cezbe, Cesaret, Dil. Zar atınca hangisi lazımsa zarına eklenir. Meczubun Cezbesi yüksektir.',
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
      t: 'İki zar atılır, hangisiyle yürüyeceğini sen seçersin. Birine bas. Tahtada parlayan yere de basabilirdin.',
      c: 'eg_sofra',
      y: () => s().f === 'kart',
    },
    {
      h: '#olay .sec',
      t: 'Her durakta bir olay çıkar. Seçimlerin altında ne kazandırıp ne götüreceği yazar. Üstüne gelince yukarıdaki ölçüler de oynar.',
    },
    {
      h: '#olcu [data-o=k]',
      t: 'Gördün mü, bu kartla yeni bir ölçü belirdi: Kınanma. Gerçek yolda da böyledir, her şey ilk lazım olduğunda açılır, ben de o an anlatırım. Kınanma’dan korkma, 6’yı geçince Hâl getirir.',
    },
    {
      h: '#olay .sec [data-i="1"]',
      t: 'Yanında yüzde olan seçim zar ister. Yüzde, tutma ihtimalidir. Ya Hızır de, buna bas.',
      z: [4, 5],
      y: () => s().f === 'sonuc',
    },
    {
      h: '#olay .cip',
      t: 'Aşk ola, tuttu! Ne kazandığın, ne kaybettiğin burada yazar. Bir eksik kalsaydı da olurdu, ama bir bedel seçerdin.',
    },
    { h: '#olay [data-a=devam]', t: 'Devam et.', y: () => s().f === 'zar' },
    {
      h: '#olay [data-e=sema]',
      t: 'Şimdi bir semah dön can. Hâlini açmanın en kısa yolu budur.',
      o: () => ({ r: Math.max(6, s().r) }),
      y: () => s().f === 'semah',
    },
    {
      h: '#olay .semb',
      t: 'İlk dönüş güvenli. Dur dersen kazancın senin olur. Bir daha dönersen artar, ama düşersen hepsi gider, üstüne Kınanma ve Şüphe gelir. Karar senin.',
      z: [5, 4, 1, 1],
      y: () => s().f === 'zar',
    },
    {
      h: '#olay p',
      t: () =>
        /üştün/.test(s().not)
          ? 'Düştün, olsun. Düşmeyen semah dönmemiştir. Hak kaldıranın ola, bir dahakine ne zaman duracağını bilirsin.'
          : 'Semahın kabul ola. Zamanında durdun, aç gözlü derviş düşer.',
    },
    {
      h: '#olay [data-e=ortak]',
      o: () => A({}, 'mulk'),
      t: 'Burası boş, kimsenin değil. Yolumuzda lokma bölüşülür, toprak da öyle. Ortaklaştırırsan herkesin olur, her devirde bir kez seni doyurur. Bas.',
      y: () => s().mulk[s().kon] === 'ortak',
    },
    {
      h: '.kare.burada',
      t: 'Yeşil kâse ortak yeri gösterir. Kırmızı bayrak görürsen orası beyindir, geçerken bac ister.',
    },
    {
      h: '.ytas.emin',
      t: 'Şu atlıyı gördün mü? Tahrir emini. Teftiş dolmaya yaklaşınca yola çıkar. Kırmızı halkalı yere gider, varınca orayı beye verir. Bu sefer senin yerine geliyor.',
      o: () =>
        A(
          { tef: 7, yapt: [], emin: { h: [s().kon], k: 20, b: 23, t0: 6 }, mz: { A: 4, K: 6, T: 6, D: 3, C: 0 } },
          'tef',
          'mal',
        ),
    },
    {
      h: '#olay [data-e=insa]',
      t: 'Yetişelim. İçinde yapı olan yere el süremez. “Bir şey kur”a bas.',
      y: () => s().f === 'insa',
    },
    { h: '#olay .yapilar', t: 'Heybendeki malzemeyle hangisini kurabiliyorsan onu seç.', y: () => !!s().yapi[s().kon] },
    {
      h: '.kare.emhedef',
      t: 'Bak, yön değiştirdi. Köy kurtuldu, emeğin zayi olmaya. Her uğradığında orada bir şey bulacaksın.',
    },
    {
      h: '#olay [data-a=yuru]',
      t: 'Hadi yine yola. Zar at.',
      o: () => A({ tef: 2, emin: null }, 'nf'),
      z: [1, 1],
      y: () => s().f === 'yol',
    },
    {
      h: '#olay [data-a=nef]',
      t: 'Zarların kötü geldi. Dert etme, zara mahkûm değilsin. Bir Nefes harca, yolu kendin seç.',
      y: () => !!s().nef,
    },
    {
      h: '#olay .yollar',
      t: 'Şimdi bir ile altı arasında istediğin kadar git.',
      c: 'eg_kahya',
      y: () => s().f === 'kart',
    },
    {
      h: '#olay .sec [data-i="0"]',
      t: 'Bir de tutmayan zar görelim. Bas, korkma, ben yanındayım.',
      z: [1, 1],
      o: () => ({ yara: [], yarad: -9, izad: -9, izci: null }),
      y: () => s().f === 'sonuc',
    },
    {
      h: '#olay .yarak',
      t: 'Zar çok kötü kaçınca yara alırsın. Hem güçtür hem yük. Zaviyede, ziyarette, kendi yapında sarabilirsin. İstersen sarma, onunla yürü. Dert de derman da aynı kapıdandır.',
    },
    { h: '#olay [data-a=devam]', t: 'Devam et.', y: () => s().f === 'zar' },
    {
      h: '.ytas.izci',
      t: 'Fenerli adam da bıraktığın izi sürüyor. Üç yürüyüşte yetişir. Ortak bir yerde konaklarsan köylü izini süpürür.',
    },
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
    { h: '#agac [data-kapa]', t: 'Güzel. Kapat, yola dönelim.', y: () => $('agac').hidden },
    {
      h: '#kunye [data-r=o]',
      o: () => A({}, 'yol'),
      t: 'Üç yol var: Kılıç, Tekke, Ortaklık. Hangisinde ilerlersen rütben artar, sonun da ona göre açılır. Hepsini birden yürümeye kalkma. Yol cümleden uludur, ama ayak ikidir.',
    },
    {
      h: '#andugme',
      o: () => A({}, 'gorev'),
      t: 'Haritada ünlem gördüğün yerde birinin derdi vardır, dinle. Zaviyedeki ana iş bitince Anadolu’nun öbür diyarları açılır.',
    },
    {
      h: '#sozdugme',
      t: 'Bilmediğin bir söz görürsen Sözlük’e bak, Ali ilmini artıra. “Nasıl oynanır” da sayfanın altında duruyor.',
    },
    { k: 'a', t: 'Dede, peki kazanmak nasıl oluyor?' },
    {
      k: 'd',
      t: 'Birini seçip sonuna kadar yürüyerek. Kimi dağa çıkar, kimi zaviye açar, kimi sofra kurar. Gerisini yol öğretir. Bunların hepsini aklında tutma, yolda sırası gelince yine söylerim. Hızır kılavuzun, Ali yoldaşın ola. Demin daim, yolun açık ola. Gerçeğe hû!',
      son: 1,
    },
  ];
  let izR = '',
    n = -1,
    acik = false,
    hazir = false,
    saat = 0,
    bas_ = 0,
    bitince = null,
    yer = null;
  const kok = document.createElement('div');
  kok.id = 'egitim';
  kok.hidden = true;
  kok.innerHTML =
    '<div class="eg-isik" aria-hidden="true"></div><section class="eg-kutu" role="dialog" aria-live="polite" aria-label="Eğitim"><div class="eg-yuz" aria-hidden="true"></div><div class="eg-ic"><b class="eg-ad"></b><p></p><div class="eg-alt"><button class="eg-ileri">Anladım</button><span></span><button class="eg-birak">Eğitimi bırak</button></div></div></section>';
  document.body.append(kok);
  const isik = kok.querySelector('.eg-isik'),
    kutu = kok.querySelector('.eg-kutu');
  const hedef = () => {
    const a = ADIM[n];
    if (!a.h) return null;
    const e = q(a.h);
    return e && e.getClientRects().length ? e : null;
  };
  function yerles() {
    if (!acik || n < 0) return;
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
      x = r.left - p,
      y = r.top - p,
      w = r.width + 2 * p,
      h = r.height + 2 * p;
    isik.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    const kw = kutu.offsetWidth,
      kh = kutu.offsetHeight,
      ara = 16,
      L = [
        [x + w / 2 - kw / 2, y + h + ara],
        [x + w / 2 - kw / 2, y - kh - ara],
        [x - kw - ara, y + h / 2 - kh / 2],
        [x + w + ara, y + h / 2 - kh / 2],
      ].map(([a, b]) => [Math.max(8, Math.min(W - kw - 8, a)), Math.max(8, Math.min(H - kh - 8, b))]),
      ort = ([a, b]) =>
        Math.max(0, Math.min(a + kw, x + w) - Math.max(a, x)) * Math.max(0, Math.min(b + kh, y + h) - Math.max(b, y));
    L.sort((a, b) => ort(a) - ort(b));
    if (!yer || ort(yer) > ort(L[0]) + 4 || yer[0] + kw > W || yer[1] + kh > H) yer = L[0];
    kutu.style.left = yer[0] + 'px';
    kutu.style.top = yer[1] + 'px';
  }
  function goster() {
    const a = ADIM[n];
    hazir = true;
    yer = null;
    const t = typeof a.t === 'function' ? a.t() : a.t,
      d = a.k !== 'a';
    kok.querySelector('.eg-yuz').innerHTML = d ? portreDede() : portreAnil();
    kok.querySelector('.eg-ad').textContent = d ? 'Muharrem Dede' : 'Anıl';
    kok.querySelector('p').textContent = t;
    kok.querySelector('.eg-alt span').textContent = `${n + 1}/${ADIM.length}`;
    const b = kok.querySelector('.eg-ileri');
    b.hidden = !!a.y;
    b.textContent = a.son ? 'Ana menüye dön' : 'Anladım';
    kok.classList.toggle('yap', !!a.y);
    kutu.classList.remove('gel');
    void kutu.offsetWidth;
    kutu.classList.add('gel');
    kok.classList.remove('bekle');
    const e = hedef();
    if (e) {
      const r = e.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 70)
        e.scrollIntoView({ block: EN() < 860 ? 'center' : 'nearest', inline: 'nearest' });
    }
    yerles();
    if (!a.y) b.focus({ preventScroll: true });
    else e?.matches('button') && e.focus({ preventScroll: true });
  }
  function adim(i) {
    n = i;
    hazir = false;
    bas_ = Date.now();
    const a = ADIM[n];
    kok.classList.add('bekle');
    OYUN.egit.zar(a.z || []);
    OYUN.egit.kart(a.c || '');
    if (a.o) OYUN.egit.yama(a.o());
    bak();
  }
  function bak() {
    if (!acik) return;
    const a = ADIM[n];
    if (!hazir) {
      const e_ = hedef(),
        r_ = e_?.getBoundingClientRect(),
        im = r_ ? [r_.left, r_.top, r_.width, r_.height].map(Math.round).join() : '',
        dur = im === izR;
      izR = im;
      if (
        ((!a.h || (e_ && dur)) && !OYUN.egit.mesgul() && Date.now() - bas_ > (AZ ? 60 : 420)) ||
        Date.now() - bas_ > 9000
      )
        goster();
    } else {
      yerles();
      if (a.y?.()) adim(n + 1);
    }
  }
  // Yalnız gösterilen yere basılabilir
  const engel = ev => {
    if (!acik || ev.target.closest?.('#egitim,#calar,#giris')) return;
    if (ev.target.closest?.('#menu')) {
      return;
    }
    const a = ADIM[n],
      e = hedef();
    if (hazir && a.y && (e?.contains(ev.target) || (a.h === '#olay .yollar' && ev.target.closest?.('.kare.hedef'))))
      return;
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
    acik = false;
    clearInterval(saat);
    kok.hidden = true;
    $('agac').hidden = true;
    OYUN.egit.bitir();
    const f = bitince;
    bitince = null;
    if (menuye) f?.();
  }
  kok.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    // Sonuna gelen ya da yarısını geçen için menü artık eğitimi öne çıkarmaz
    if (ADIM[n].son || (b.classList.contains('eg-birak') && n > ADIM.length / 2))
      try {
        localStorage.setItem('terkidiyar_egitim', '1');
      } catch (e) {}
    if (b.classList.contains('eg-birak')) bitir(1);
    else if (ADIM[n].son) bitir(1);
    else if (hazir && !ADIM[n].y) adim(n + 1);
  });
  addEventListener('scroll', yerles, { passive: true });
  addEventListener('resize', () => {
    yer = null;
    yerles();
  });
  window.EGITIM = {
    acikMi: () => acik,
    bitir,
    basla(f) {
      bitince = f;
      acik = true;
      kok.hidden = false;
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
      });
      clearInterval(saat);
      saat = setInterval(bak, 110);
      adim(0);
    },
  };
}
