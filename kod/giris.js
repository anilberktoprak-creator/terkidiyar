{
  const $ = i => document.getElementById(i),
    oku = k => {
      try {
        return JSON.parse(localStorage.getItem(k) || 'null');
      } catch (e) {
        return null;
      }
    },
    yaz = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
        return 1;
      } catch (e) {
        return 0;
      }
    };
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  // Tam ekran bir sayfa açıkken arkadaki sahne, rüzgâr ve kar durur
  window.ORTULU = () =>
    window.SONSAHNE?.acikMi() ||
    window.MENAKIB?.acikMi() ||
    window.MIRAS?.acikMi() ||
    window.LEVHA?.acikMi() ||
    window.FASIL?.acikMi() ||
    ['agac', 'anadolu', 'sozluk', 'defterim', 'msay', 'makam', 'muzik', 'deyis', 'levha'].some(
      i => $(i) && !$(i).hidden,
    );
  const A = {
    muzik: 0.6,
    efekt: 0.6,
    buyuk: false,
    canli: !matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    ...oku('terkidiyar_ayar'),
  };
  delete A.hareket;
  // rüzgâr: çizgiler ve savrulan yapraklar
  function ruzgar(cv, adet, cizgiSay, acikMi) {
    const g = cv.getContext('2d');
    let W = 0,
      H = 0,
      son = 0,
      don = 0;
    const boy = () => {
      const o = Math.min(2, devicePixelRatio || 1),
        r = cv.getBoundingClientRect();
      if (!r.width) return;
      W = r.width;
      H = r.height;
      cv.width = W * o;
      cv.height = H * o;
      g.setTransform(o, 0, 0, o, 0, 0);
    };
    new ResizeObserver(boy).observe(cv);
    const yap = Array.from({ length: adet }, () => ({
        x: Math.random(),
        y: 0.3 + Math.random() * 0.7,
        h: 0.05 + Math.random() * 0.09,
        f: Math.random() * 7,
        b: 3 + Math.random() * 4.5,
        r: ['#c22f25', '#ffd27a', '#ee8a6b', '#7f3b73'][(Math.random() * 4) | 0],
      })),
      cizgi = Array.from({ length: cizgiSay }, (_, i) => ({
        y: 0.2 + (i * 0.55) / cizgiSay,
        s: Math.random(),
        h: 0.09 + Math.random() * 0.06,
        l: 0.2 + Math.random() * 0.15,
      }));
    function kare(t) {
      if (AZ || document.hidden || (window.HAFIF && cv.id === 'oruzgar') || !acikMi()) {
        don = 0;
        g.clearRect(0, 0, W, H);
        return;
      }
      requestAnimationFrame(kare);
      if (t - son < 30) return;
      const d = Math.min(0.1, (t - son) / 1000);
      son = t;
      const s = t / 1000,
        esinti = 1 + 0.6 * Math.sin(s * 0.45) + 0.3 * Math.sin(s * 1.1);
      g.clearRect(0, 0, W, H);
      g.lineCap = 'round';
      for (const c of cizgi) {
        c.s += c.h * d * esinti;
        if (c.s > 1.5) {
          c.s = -0.1;
          c.y = 0.15 + Math.random() * 0.7;
        }
        g.beginPath();
        for (let i = 0; i <= 22; i++) {
          const u = c.s - c.l + (c.l * i) / 22,
            x = u * W,
            y = (c.y + 0.022 * Math.sin(u * 9 + c.y * 20) + 0.01 * Math.sin(u * 23 + s)) * H;
          i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = '#fff0dc';
        g.globalAlpha = 0.24;
        g.lineWidth = 2;
        g.stroke();
      }
      for (const p of yap) {
        p.x += p.h * d * esinti * 1.5;
        if (p.x > 1.05) {
          p.x = -0.05;
          p.y = 0.3 + Math.random() * 0.7;
        }
        const x = p.x * W,
          y = (p.y + 0.03 * Math.sin(s * 1.3 + p.f)) * H;
        g.globalAlpha = 0.85;
        g.fillStyle = p.r;
        g.beginPath();
        g.ellipse(x, y, p.b, p.b * 0.42 * Math.abs(Math.sin(s * 2.2 + p.f)) + 0.6, Math.sin(s * 1.7 + p.f), 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    return () => {
      if (!AZ && !don && !(window.HAFIF && cv.id === 'oruzgar')) {
        don = 1;
        boy();
        requestAnimationFrame(kare);
      }
    };
  }
  const esGiris = ruzgar($('ruzgar'), 34, 7, () => !$('giris').hidden && !$('giris').inert),
    esOyun = ruzgar($('oruzgar'), 11, 4, () => $('giris').hidden && !ORTULU());
  setInterval(() => {
    if (!document.hidden) $('giris').hidden ? esOyun() : esGiris();
  }, 1500);
  const uygula = () => {
    window.AZ = A.canli === false;
    document.documentElement.classList.toggle('az', AZ);
    SES.ayarla({ muzik: A.muzik, efekt: A.efekt });
    document.documentElement.classList.toggle('buyuk', A.buyuk);
    yaz('terkidiyar_ayar', A);
  };
  const GOZ = [1, 2, 3],
    K = n => 'terkidiyar_kayit' + n,
    suren = () => {
      const s = OYUN.durum();
      return s.f !== 'yeni' && s.f !== 'son';
    };
  const ozet = k =>
    `${esc(k.ad)}, ${k.d | 0}. devir, ${esc(OYUN.yer(k))}<small>${k.zaman ? new Date(k.zaman).toLocaleString('tr', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : ''}</small>`;
  // KAYIT DOSYASI: süren oyun, üç kayıt gözü, yanan çerağlar, menakıbname rafı ve okunan sözler tek dosyada.
  // Başka tarayıcıda ya da telefonda açılır. SURUM 1: gözler ve sözlük yoktu, süren oyun şarttı; o dosyalar da açılır.
  // Dosyanın düzeni eskisinin okuyamayacağı kadar değişirse SURUM bir artar
  const IM = 'terki-diyar-kayit',
    SURUM = 2,
    temizle = v =>
      typeof v === 'string'
        ? v.replace(/[<>&"]/g, '')
        : Array.isArray(v)
          ? v.map(temizle)
          : v && typeof v === 'object'
            ? Object.fromEntries(
                Object.entries(v)
                  .filter(([k]) => !/[<>&"]|^(?:__proto__|constructor|prototype)$/.test(k))
                  .map(([k, q]) => [k, temizle(q)]),
              )
            : v;
  let dosyaNot = '',
    gelen = null;
  async function indir(b) {
    const { onc, ...S } = OYUN.durum(),
      gozler = Object.fromEntries(
        GOZ.map(n => [n, oku(K(n))])
          .filter(([, k]) => k)
          .map(([n, { onc: _o, ...k }]) => [n, k]),
      ),
      gun = new Date(),
      ad = `celalname-${gun.getFullYear()}-${String(gun.getMonth() + 1).padStart(2, '0')}-${String(gun.getDate()).padStart(2, '0')}.json`,
      yazi = JSON.stringify({
        tur: IM,
        surum: SURUM,
        zaman: Date.now(),
        oyun: suren() ? S : null,
        gozler,
        sozluk: SOZLUK_.okunan(),
        notlar: TARIHNOT.okunan(),
        makam: oku('terkidiyar_makam'),
        gorulen: oku('terkidiyar_gorulen'),
        raf: MENAKIB.raf(),
        miras: window.MIRAS?.disa?.(),
        ayar: { muzik: A.muzik, efekt: A.efekt, canli: A.canli, buyuk: A.buyuk, tema: A.tema || '' },
      });
    dosyaNot = '';
    try {
      if (window.UYGULAMA) {
        const s = await UYGULAMA.kaydet(ad, yazi);
        if (s === 'hata') throw 0;
        if (s === 'tamam')
          dosyaNot = 'Dosya kaydedildi. Geri yüklemek için “Kaydı yükle” içinden “Dosyadan aç” de, bu dosyayı seç.';
        if (ek === 'kaydet' || ek === 'yukle') ciz();
        return;
      }
      const u = URL.createObjectURL(new Blob([yazi], { type: 'application/json' })),
        a = document.createElement('a');
      a.href = u;
      a.download = ad;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 20000);
      dosyaNot = 'Dosya hazırlandı. Geri yüklemek için “Kaydı yükle” içinden “Dosyadan aç” de, bu dosyayı seç.';
    } catch (e) {
      dosyaNot = 'Dosya indirilemedi. Bir daha dene.';
    }
    if (ek === 'kaydet' || ek === 'yukle') ciz();
  }
  async function dosyaOku(f) {
    gelen = null;
    dosyaNot = '';
    try {
      if (f.size > 4e6) throw 0;
      const q = temizle(JSON.parse(await f.text())),
        s = q?.oyun;
      if (q?.tur !== IM) throw 0;
      if (q.surum > SURUM) throw 'yeni';
      const G = q.gozler && typeof q.gozler === 'object' ? q.gozler : {};
      q.gozler = GOZ.filter(n => OYUN.uygunMu(G[n])).map(n => [n, { ...G[n], zaman: +G[n].zaman || 0 }]);
      // Süren oyun yoksa dosyada yalnız birikmiş şeyler vardır
      if (s ? !OYUN.uygunMu(s) : !(q.surum >= 2)) throw 0;
      gelen = q;
    } catch (e) {
      dosyaNot =
        e === 'yeni'
          ? 'Bu dosya oyunun daha yeni bir sürümünden. Sayfayı yenile, sonra bir daha dene. Oyununa dokunulmadı.'
          : 'Bu dosya bir Celâlname kaydı değil ya da bozulmuş. Oyununa dokunulmadı.';
    }
    ciz();
    $('liste').querySelector('[data-m=dosyaac],[data-m=dosya]')?.focus();
  }
  function dosyaAc() {
    const q = gelen;
    gelen = null;
    const m = oku('terkidiyar_makam') || {},
      g = oku('terkidiyar_gorulen') || {};
    // Çerağlar birleşir: iki cihazda yananların hepsi kalır
    if (q.makam && typeof q.makam === 'object') {
      BASARIM.birles(q.makam);
    }
    if (q.gorulen && typeof q.gorulen === 'object') {
      for (const k in q.gorulen) g[k] = Math.max(+g[k] || 0, +q.gorulen[k] || 0);
      yaz('terkidiyar_gorulen', g);
    }
    MENAKIB.birles(q.raf);
    window.MIRAS?.birles?.(q.miras);
    SOZLUK_.birles(q.sozluk);
    TARIHNOT.birles(q.notlar);
    if (q.ayar && typeof q.ayar === 'object' && !Array.isArray(q.ayar)) {
      if (Number.isFinite(+q.ayar.muzik)) A.muzik = Math.max(0, Math.min(1, +q.ayar.muzik));
      if (Number.isFinite(+q.ayar.efekt)) A.efekt = Math.max(0, Math.min(1, +q.ayar.efekt));
      if (typeof q.ayar.canli === 'boolean') A.canli = q.ayar.canli;
      if (typeof q.ayar.buyuk === 'boolean') A.buyuk = q.ayar.buyuk;
      uygula();
    }
    // Kayıt gözleri: aynısı varsa geçilir, yoksa ilk boş göze girer. Dolu gözün üstüne yazılmaz
    let sigmayan = 0;
    for (const [n, k] of q.gozler) {
      const es = JSON.stringify(k);
      if (GOZ.some(m => JSON.stringify(oku(K(m))) === es)) continue;
      const bos = [n, ...GOZ].find(m => !oku(K(m)));
      if (!bos || !yaz(K(bos), k)) sigmayan++;
    }
    if (!q.oyun) {
      dosyaNot =
        'Dosyadakiler yerine kondu.' + (sigmayan ? ` Boş yer kalmadığı için ${sigmayan} kayıt dışarıda kaldı.` : '');
      return ciz();
    }
    OYUN.yukle(q.oyun);
    OYUN.kaydet();
    kapat();
    OYUN.hatirlat();
  }
  $('g-surum').textContent = 'Sürüm ' + window.SURUM;
  // YENİ SÜRÜM HABERİ: kurulu oyun (exe, apk) kendi güncellenmez. Sitedeki numara büyükse ana menüde haber verir,
  // basınca indirme sayfası dışarıda açılır. İnternet yoksa sessizce geçer. Tarayıcıda hiç bakmaz, orası zaten yenidir
  // Dik telefonda düğmelerin üstüne binmesin diye listenin başına girer, ötekilerde sağ altta durur
  const YENI = $('g-yeni');
  YENI.remove();
  let bakilan = 0,
    yeniAd = '';
  function yeniYer() {
    if (ek !== 'ana' || !yeniAd) return YENI.remove();
    YENI.innerHTML = `Yeni sürüm var: ${yeniAd}<small>İndirmek için bas</small>`;
    if ($('giris').classList.contains('dik')) $('liste').prepend(YENI);
    else $('g-surum').before(YENI);
  }
  addEventListener('resize', () => setTimeout(yeniYer, 300));
  const yeniMi = (a, b) => {
    const [x, y] = [a, b].map(s => s.split('.').map(Number)),
      i = x.findIndex((n, j) => n !== y[j]);
    return i >= 0 && x[i] > y[i];
  };
  function yeniSurum() {
    if (!(window.CELAL_APP || location.protocol === 'celalname:') || Date.now() - bakilan < 36e5) return;
    bakilan = Date.now();
    fetch(`https://zebercet60.github.io/celalname/${window.CELAL_APP ? 'android' : 'windows'}/surum.json`, {
      cache: 'no-store',
    })
      .then(r => r.json())
      .then(({ ad }) => {
        if (!/^\d+\.\d+\.\d+$/.test(ad) || !yeniMi(ad, window.SURUM)) return;
        yeniAd = ad;
        yeniYer();
      })
      .catch(() => {});
  }
  let ek = 'ana',
    eminlik = '',
    temaNot = '',
    surdu = 0; // sayfa açıldıktan sonra ilk “Devam et”te Muharrem Dede hatırlatır
  // OYUNU İLK AÇAN: ne eğitime girmiş ne oynamış. Eğitim öne çıkar, ötekiler kararır; doğrudan başlamak yine serbest
  const yeniGelen = () =>
    !oku('terkidiyar_egitim') && !suren() && !oku('terkidiyar_gorulen') && !GOZ.some(n => oku(K(n)));
  const dedeSoz = t =>
    `<div class="g-dede"><i aria-hidden="true">${portreDede()}</i><p><b>Muharrem Dede</b>${t}</p></div>`;
  function ciz() {
    const L = $('liste');
    let h = '';
    const v = suren(),
      ilk = (ek === 'ana' || ek === 'dogrudan') && yeniGelen();
    $('giris').classList.toggle('ilk', ilk);
    if (ek === 'dogrudan')
      h = `${dedeSoz('Dur hele can. Bu oyunda zar atmaktan çok iş var: semah, deyiş, düş, yoldaşlar, yapılar, Yol ağacı… Doğrudan girersen bazılarını hiç fark etmeden geçersin. Önce benimle bir ısın.')}<button class="bas" data-m="egitim">Önce eğitime gir</button><button data-m="yenikesin">Yine de doğrudan başla</button><button data-m="ana">Geri</button>`;
    if (ek === 'ana')
      h = `${ilk ? dedeSoz('Hoş geldin can. İstersen 2 dakikalık çekirdek ısınmayla başla, istersen doğrudan yola çık.') + '<button class="bas g-egitim" data-m="egitim">Eğitim<small>2 dakikalık ısınma</small></button>' : ''}${v ? `<button class="bas" data-m="devam">Devam et<small>${esc(OYUN.durum().ad)}, ${OYUN.durum().d}. devir</small></button>` : ''}<button class="${v ? '' : ilk ? 'g-yeni-ilk' : 'bas'}" data-m="yeni">${eminlik === 'yeni' ? 'Süren oyun silinsin mi? Bir daha bas' : 'Yeni oyun'}</button>${v ? '<button data-m="kaydet">Kaydet</button>' : ''}${ilk ? '' : '<button data-m="egitim">Eğitim</button>'}<button data-m="yukle">Kaydı yükle</button><div class="g-ayir" aria-hidden="true"><span>Dergâh arşivi ve ayarlar</span></div><button data-m="sozluk">Kalenderi sözlüğü</button><button data-m="hikaye">Hikâyeyi izle</button><button data-m="tema">Temalar</button><button data-m="ayar">Ayarlar</button>${window.YATAY?.ad() ? `<button data-m="yatay">${YATAY.ad()}</button>` : ''}<button data-m="basarim">Kırk Makam ${BASARIM.say()}/40</button><button data-m="kulliyat">Yol Külliyatı ${(() => {
        const [g, t] = window.MIRAS?.ozetSayi?.() || [0, 0];
        return `${g}/${t}`;
      })()}</button>${MENAKIB.raf().length ? `<button data-m="raf">Menakıbname rafı</button>` : ''}<button data-m="himmet">Himmeti üstümüzde olanlar</button><button data-m="cikis">Çıkış</button>`;
    if (ek === 'kaydet' || ek === 'yukle')
      h = `<h2>${ek === 'kaydet' ? 'Nereye kaydedilsin?' : 'Kaydı yükle'}</h2>${GOZ.map(n => {
        const k = oku(K(n));
        return `<button data-n="${n}" ${!k && ek === 'yukle' ? 'disabled' : ''}>${eminlik === 'g' + n ? (ek === 'yukle' ? 'Süren oyunun yerine bu açılsın mı? Bir daha bas' : 'Üzerine yazılsın mı? Bir daha bas') : k ? ozet(k) : n + '. kayıt boş'}</button>`;
      }).join(
        '',
      )}${ek === 'kaydet' ? '<button data-m="indir">Dosya olarak indir<small>Başka bir cihazda sürdürmek ya da saklamak için</small></button>' : gelen ? `<button class="bas" data-m="dosyaac">${v && gelen.oyun ? 'Süren oyunun yerine bunu aç' : 'Bunu aç'}<small>${gelen.oyun ? ozet({ ...gelen.oyun, zaman: gelen.zaman }) : 'Kayıtlar, çerağlar ve menakıbnameler'}</small></button>` : '<button data-m="dosya">Dosyadan aç<small>Başka bir cihazda indirdiğin kayıt</small></button><input id="a-dosya" type="file" accept=".json,application/json" hidden>' + (v ? '' : '<button data-m="indir">Dosya olarak indir<small>Kayıtlar, çerağlar ve menakıbnameler</small></button>')}${dosyaNot ? `<p class="alt" role="status">${dosyaNot}</p>` : ''}<button data-m="ana">Geri</button>`;
    if (ek === 'ayar')
      h = `<h2>Ayarlar</h2><label class="satir">Müzik<input id="a-muzik" type="range" min="0" max="1" step=".05" value="${A.muzik}"></label><label class="satir">Rüzgâr ve efektler<input id="a-efekt" type="range" min="0" max="1" step=".05" value="${A.efekt}"></label><label class="satir">Büyük yazı<input id="a-buyuk" type="checkbox" ${A.buyuk ? 'checked' : ''}></label><label class="satir">Hareketler<input id="a-canli" type="checkbox" ${AZ ? '' : 'checked'}></label><p class="alt">Sürüm ${window.SURUM}</p>${v ? `<button data-m="kapi">Yolun kapısı: ${OYUN.zorAd()}</button>` : ''}<button data-m="ana">Geri</button>`;
    if (ek === 'tema' || ek === 'ilktema') {
      const secT = TEMALAR.find(t => t.id === (window.TEMA || '')) || TEMALAR[0];
      h = `${ek === 'tema' ? '<h2>Temalar</h2><p class="alt">Oyunun görünüşünü seç. Kurallar ve kayıtların değişmez.</p>' : `<div class="g-dede ilkacik"><p><b role="heading" aria-level="2">Temanı seç</b>Bu oyunu beş ayrı görünüşte oynayabilirsin. ${INTRO.gorulmus() ? 'Oyunun ve kayıtların olduğu gibi duruyor. ' : ''}Üstüne gelip önizle, beğendiğini seç.</p></div><div class="ilk-onizle" id="ilk-onizle"><img src="${secT.r}" alt=""><div><b>${secT.ad}</b><small>${secT.ne}</small></div></div>`}${TEMALAR.map(
        t => {
          const s = t.id === (window.TEMA || '');
          return `<button class="temakart${s ? ' secili' : ''}" data-tema="${t.id}" data-r="${t.r}" data-ad="${t.ad}" data-ne="${t.ne}" aria-pressed="${s}"><img src="${t.r}" alt="" width="1000" height="460"><b>${t.ad}</b><small>${s ? 'Şimdi bu açık. ' : ''}${t.ne}</small></button>`;
        },
      ).join(
        '',
      )}${temaNot ? `<p class="alt" role="status">${temaNot}</p>` : ''}${ek === 'tema' ? '<button data-m="ana">Geri</button>' : '<button class="bas" data-m="ilkdevam">Bununla devam et</button>'}`;
    }
    if (ek === 'kapi')
      h = `<h2>Yolun kapısı</h2><div class="kapiayar">${OYUN.zorSec('kapi')}</div><button data-m="ayar">Geri</button>`;
    if (ek === 'cikis')
      h = `<h2>Yolun açık olsun</h2><p class="alt">Oyunun olduğu yerde duruyor.${window.UYGULAMA ? '</p><button class="bas" data-m="appkapat">Uygulamayı kapat</button>' : ' Sekmeyi ya da paneli kapatabilirsin.</p>'}<button data-m="don">Geri dön</button>`;
    L.classList.toggle('iki', ek === 'ana');
    L.classList.toggle('dogrudan', ek === 'dogrudan');
    L.classList.toggle('yukle', ek === 'yukle');
    L.classList.toggle('temalar', ek === 'tema' || ek === 'ilktema');
    L.classList.toggle('ilktema', ek === 'ilktema');
    L.innerHTML = h;
    yeniYer();
    if (ek === 'ana') yeniSurum();
  }
  const git = e => {
    ek = e;
    eminlik = dosyaNot = '';
    gelen = null;
    ciz();
    const L = $('liste');
    ((ek === 'ilktema' && L.querySelector('.secili')) || L.querySelector('button:not(:disabled),input'))?.focus({
      preventScroll: true,
    });
  };
  // TEMA: oyun kaydedilir, seçim yazılır, sayfa yeni görünüşle baştan açılır
  function temaDonus() {
    try {
      const v = sessionStorage.getItem('terkidiyar_temadon');
      sessionStorage.removeItem('terkidiyar_temadon');
      return !!v;
    } catch (e) {
      return false;
    }
  }
  function temaSec(id) {
    const ilk = ek === 'ilktema';
    if (id === (window.TEMA || '')) return ilk ? ilkDevam() : git('ana');
    if (suren()) OYUN.kaydet();
    A.tema = id;
    if (!yaz('terkidiyar_ayar', A)) {
      temaNot = 'Tarayıcı seçimini saklamaya izin vermedi, görünüş değişmedi.';
      return ciz();
    }
    // ilk açılışta tema seçilince işaret koyulur, sayfa yeni temayla yenilenip doğrudan hikâyeyi açar
    if (ilk)
      try {
        localStorage.setItem('terkidiyar_temasoruldu', '1');
      } catch (e) {}
    else
      try {
        sessionStorage.setItem('terkidiyar_temadon', '1');
      } catch (e) {}
    location.reload();
  }
  // İLK AÇILIŞ: önce tema seçilir, sonra hikâye başlar. Seçim bir kez sorulur. Oyunu daha önce oynamış olana da
  // bir kez çıkar, o hikâyeyi görmüştür, ana ekrana döner
  const temaSoruldu = () => {
    try {
      return !!localStorage.getItem('terkidiyar_temasoruldu');
    } catch (e) {
      return false;
    }
  };
  function ilkDevam() {
    try {
      localStorage.setItem('terkidiyar_temasoruldu', '1');
    } catch (e) {}
    git('ana');
    if (!INTRO.gorulmus()) hikaye();
  }
  let perde = 0;
  const kapat = () => {
    setTimeout(() => {
      KADRO.yeniden();
      HAREKET.sigdir();
    });
    SES.yer('');
    document.querySelector('header').insertBefore($('calar'), $('sozdugme'));
    const G = $('giris'),
      bit = () => {
        G.hidden = true;
        G.classList.remove('kapan');
        esOyun();
      };
    clearTimeout(perde);
    if (AZ) bit();
    else {
      G.classList.add('kapan');
      perde = setTimeout(bit, 750);
    }
    for (const e of document.querySelectorAll('header,main,#alt')) e.inert = false;
    document.body.style.overflow = '';
    scrollTo(0, 0);
  };
  const ac = () => {
    EGITIM.bitir();
    clearTimeout(perde);
    $('giris').classList.remove('kapan');
    $('giris').hidden = false;
    $('giris').append($('calar'));
    for (const e of document.querySelectorAll('header,main,#alt')) e.inert = true;
    document.body.style.overflow = 'hidden';
    git('ana');
    esGiris();
    SES.yer('ana');
  };
  $('liste').addEventListener('pointerover', ev => {
    const k = ev.target.closest('.temakart[data-r]');
    const on = $('ilk-onizle');
    if (!k || !on) return;
    const im = on.querySelector('img');
    if (im && im.getAttribute('src') !== k.dataset.r) im.src = k.dataset.r;
    const b = on.querySelector('b'),
      s = on.querySelector('small');
    if (b) b.textContent = k.dataset.ad || '';
    if (s) s.textContent = k.dataset.ne || '';
  });
  $('liste').addEventListener('focusin', ev => {
    const k = ev.target.closest('.temakart[data-r]');
    const on = $('ilk-onizle');
    if (!k || !on) return;
    const im = on.querySelector('img');
    if (im && im.getAttribute('src') !== k.dataset.r) im.src = k.dataset.r;
    const b = on.querySelector('b'),
      s = on.querySelector('small');
    if (b) b.textContent = k.dataset.ad || '';
    if (s) s.textContent = k.dataset.ne || '';
  });
  $('liste').addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    const m = b.dataset.m,
      n = b.dataset.n;
    if (m !== 'cikis') SES.bas();
    if (b.dataset.tema !== undefined) return temaSec(b.dataset.tema);
    if (n) {
      const k = oku(K(n));
      if (ek === 'yukle' && suren() && eminlik !== 'g' + n) {
        eminlik = 'g' + n;
        ciz();
        $('liste').querySelector(`[data-n="${n}"]`).focus();
      } else if (ek === 'yukle') {
        if (!OYUN.uygunMu(k)) {
          dosyaNot = 'Bu kayıt bozulmuş, açılamadı. Oyununa dokunulmadı.';
          eminlik = '';
          ciz();
          return;
        }
        OYUN.yukle(k);
        kapat();
        OYUN.hatirlat();
      } else if (k && eminlik !== 'g' + n) {
        eminlik = 'g' + n;
        ciz();
        $('liste').querySelector(`[data-n="${n}"]`).focus();
      } else if (yaz(K(n), (({ onc: _o, ...d }) => ({ ...d, zaman: Date.now() }))(OYUN.durum()))) {
        eminlik = '';
        ciz();
        $('liste').querySelector(`[data-n="${n}"]`).focus();
      } else b.textContent = 'Tarayıcı kaydetmeye izin vermedi';
    } else if (m === 'devam') {
      kapat();
      if (!surdu) {
        surdu = 1;
        OYUN.hatirlat();
      }
    } else if (m === 'indir') indir();
    else if (m === 'dosya') $('a-dosya').click();
    else if (m === 'dosyaac') dosyaAc();
    else if (m === 'hikaye') hikaye();
    else if (m === 'himmet') HIMMET.ac();
    else if (m === 'yatay') YATAY.bas();
    else if (m === 'raf') {
      $('giris').inert = true;
      MENAKIB.rafAc(() => {
        $('giris').inert = false;
        git('ana');
        $('liste').querySelector('[data-m=raf]')?.focus({ preventScroll: true });
      });
    } else if (m === 'basarim') BASARIM.ac(() => git('ana'));
    else if (m === 'kulliyat') {
      $('giris').inert = true;
      MIRAS.ac(() => {
        $('giris').inert = false;
        git('ana');
        $('liste').querySelector('[data-m=kulliyat]')?.focus({ preventScroll: true });
      });
    } else if (m === 'egitim') {
      eminlik = '';
      kapat();
      EGITIM.basla(ac);
    } else if (m === 'sozluk') SOZLUK_.ac();
    else if (m === 'yeni' && yeniGelen()) git('dogrudan');
    else if (m === 'yeni' || m === 'yenikesin') {
      if (suren() && eminlik !== 'yeni') {
        eminlik = 'yeni';
        ciz();
        $('liste').querySelector('[data-m=yeni]').focus();
      } else {
        surdu = 1;
        OYUN.yeni();
        kapat();
      }
    } else if (m === 'cikis') {
      SES.sustur();
      git('cikis');
    } else if (m === 'appkapat') UYGULAMA.kapat();
    else if (m === 'don') git('ana');
    else if (m === 'ilkdevam') ilkDevam();
    else git(m);
  });
  $('liste').addEventListener('change', ev => {
    if (ev.target.id === 'a-dosya' && ev.target.files[0]) dosyaOku(ev.target.files[0]);
  });
  $('liste').addEventListener('input', ev => {
    if (ev.target.id === 'a-dosya') return;
    if (ev.target.name === 'kapi') {
      OYUN.kapiKoy(+ev.target.value);
      ev.target.closest('.kapisec').nextElementSibling.innerHTML = OYUN.zorNe();
      SES.bas();
      return;
    }
    const k = ev.target.id.slice(2);
    A[k] = ev.target.type === 'checkbox' ? ev.target.checked : +ev.target.value;
    uygula();
    SES.bas();
    esGiris();
  });
  $('giris').addEventListener('pointerdown', ev => {
    if (ek !== 'cikis' && !ev.target.closest('[data-m=cikis]')) SES.bas();
  });
  $('sozdugme').addEventListener('click', () => {
    SES.bas();
    SOZLUK_.ac();
  });
  CALAR_KUR({ A, uygula, yaz });
  $('menu').addEventListener('click', () => {
    SES.bas();
    ac();
  });
  addEventListener('keydown', ev => {
    if (
      INTRO.acikMi() ||
      SOZLUK_.acikMi() ||
      HIMMET.acikMi() ||
      BASARIM.acikMi() ||
      MENAKIB.acikMi() ||
      MIRAS.acikMi() ||
      window.LEVHA?.acikMi?.() ||
      FASIL.acikMi() ||
      window.RITIM?.acikMi?.()
    )
      return;
    if (ev.key === 'Escape') {
      if ($('giris').hidden || $('giris').classList.contains('kapan')) ac();
      else if (ek === 'ilktema') ilkDevam();
      else if (ek !== 'ana') {
        if (ek === 'cikis') SES.bas();
        git('ana');
      } else if (suren()) kapat();
    }
  });
  // Uygulamada telefonun geri tuşu Esc gibi çalışır; ana menüde false döner ve uygulama arkaya geçer
  if (window.UYGULAMA)
    UYGULAMA.geri = () => {
      if (window.CALAR?.acikMi()) {
        CALAR.kapat();
        return true;
      }
      const ustte =
        [HATA, INTRO, SOZLUK_, HIMMET, BASARIM, MENAKIB, MIRAS, FASIL].some(k => k.acikMi()) ||
        window.LEVHA?.acikMi?.();
      if (!ustte && ek === 'ana' && !$('giris').hidden && !$('giris').classList.contains('kapan')) return false;
      (document.activeElement || document.body).dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
      );
      return true;
    };
  // İlk açılışta önce tema seçimi, sonra hikâye gelir, en son başlık ekranı
  function hikaye() {
    $('giris').inert = true;
    SES.yer('hikaye');
    INTRO.ac(() => {
      SES.yer('ana');
      $('giris').inert = false;
      git('ana');
    });
  }
  addEventListener('yatayhal', () => {
    if (ek === 'ana' && !$('giris').hidden) ciz();
  });
  uygula();
  ac();
  // Tema değişince sayfa yenilenir; oyuncu yine Temalar sayfasına döner
  if (temaDonus()) git('tema');
  window.GIRIS = {
    ac,
    // kod/hata.js çağırır: kayıt yazılamıyorsa oyuncu dosyayı uyarının içinden indirir
    async indir() {
      await indir();
      const n = dosyaNot;
      dosyaNot = '';
      return n;
    },
  };
  if (window.HATA?.donus() && suren()) kapat();
  else if (!temaSoruldu()) git('ilktema');
  else if (!INTRO.gorulmus()) hikaye();
}
