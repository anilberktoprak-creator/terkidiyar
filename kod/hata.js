// HATA PENCERESİ: oyunun içinde bir şey kırılırsa düğmeler kilitli kalmasın, oyuncu ne yapacağını bilsin.
// Listenin ilk dosyasıdır ve başka hiçbir dosyaya güvenmez: ötekilerden biri açılırken bile kırılsa pencere gelir
{
  const K = 'terkidiyar1', // süren oyunun kaydı, oyun.js'teki K ile aynı
    SAG = 'terkidiyar_saglam', // sorunsuz çizilmiş son iki adım: [önceki, son]
    KENAR = 'terkidiyar_bozuk', // kenara konan oyun, silinmez
    OKUNMAYAN = 'terkidiyar_okunmayan', // okunamayan kaydın ham metni
    DEVAM = 'terkidiyar_hatadan';
  const oku = k => {
      try {
        return JSON.parse(localStorage.getItem(k) || 'null');
      } catch (e) {
        return null;
      }
    },
    yaz = (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    };
  const L = [], // olan hatalar, en çok beş
    gecti = new Set(); // oyuncunun kapattığı hatalar bir daha sormaz
  let dokunus = -1e9,
    kutu = null,
    durak = Array.isArray(oku(SAG)) ? oku(SAG) : [];
  for (const o of ['pointerdown', 'click', 'keydown'])
    addEventListener(o, () => (dokunus = performance.now()), { capture: true, passive: true });

  // Adım başına bir kez yazar: yazma işi her çizimde yapılırsa yavaş bilgisayar bunu duyar
  function saglam(S) {
    if (!S || S.f === 'yeni' || S.f === 'son') return;
    const im = [S.ad, S.don, S.yil, S.adim].join();
    if (durak[1]?.im === im) return;
    durak = [durak[1]?.ad === S.ad ? durak[1] : null, { im, ad: S.ad, s: JSON.stringify(S) }];
    yaz(SAG, JSON.stringify(durak));
  }
  // Geri dönülecek adım, şimdiki kayıttan önceki olmalı
  function geri() {
    const s = oku(K),
      im = s && [s.ad, s.don, s.yil, s.adim].join();
    return [durak[1], durak[0]].find(d => d && s && d.ad === s.ad && d.im !== im);
  }
  const yenile = devam => {
    try {
      if (devam) sessionStorage.setItem(DEVAM, '1');
    } catch (e) {}
    location.reload();
  };
  const acildi = () => !!(window.OYUN && window.GIRIS);
  // Oyun kilitli mi: bir iş sürüyor görünüyor ama ekranda ne pencere ne geçilecek bir bekleyiş var
  const kilitli = () =>
    !acildi() ||
    (OYUN.egit.mesgul() &&
      !document.body.classList.contains('gecilir') &&
      ![...document.querySelectorAll('[role=dialog],#an,.fspen')].some(e => e.getClientRects().length));

  function metin() {
    let S = {};
    try {
      S = window.OYUN?.durum() || {};
    } catch (e) {}
    return [
      `Celâlname ${window.SURUM}${window.UYGULAMA ? ' (Android)' : location.protocol === 'celalname:' ? ' (Windows)' : ''}`,
      `Yer: ${['bol', 'kon', 'd', 'yil', 'adim', 'f', 'kart', 'tip', 'zrl'].map(a => a + '=' + S[a]).join(' ')}`,
      `Cihaz: ${navigator.userAgent}, ${innerWidth}x${innerHeight}`,
      ...L.map(h => `${h.t} sn: ${h.m}\n${h.s}`),
    ].join('\n');
  }
  async function kopyala(b) {
    const t = metin();
    let ok = 0;
    try {
      await navigator.clipboard.writeText(t);
      ok = 1;
    } catch (e) {
      const a = document.createElement('textarea');
      a.value = t;
      kutu.append(a);
      a.select();
      try {
        ok = document.execCommand('copy');
      } catch (e) {}
      a.remove();
    }
    b.textContent = ok ? 'Kopyalandı' : 'Kopyalanamadı';
  }
  // Oyunun kendi tuşları pencerenin arkasında çalışmasın, Tab pencerede dönsün. Bu dosya ilk açıldığı için tuşu ilk o görür
  addEventListener(
    'keydown',
    ev => {
      if (!kutu) return;
      ev.stopImmediatePropagation();
      if (ev.key === 'Escape') return kutu.querySelector('[data-h=kapat]')?.click();
      if (ev.key !== 'Tab') return;
      const B = [...kutu.querySelectorAll('button')],
        i = B.indexOf(document.activeElement);
      ev.preventDefault();
      B[(i + (ev.shiftKey ? B.length - 1 : 1)) % B.length].focus();
    },
    true,
  );
  // Pencerenin kendisi. is: {düğmenin data-h adı: basınca ne olur}
  function pencere(ic, is) {
    const odak = document.activeElement;
    kutu = document.createElement('div');
    kutu.id = 'hata';
    kutu.innerHTML = `<section role="alertdialog" aria-modal="true" aria-labelledby="h-bas" aria-describedby="h-soz">${ic}</section>`;
    kutu.addEventListener('click', ev => {
      ev.stopPropagation();
      const b = ev.target.closest('button'),
        h = b?.dataset.h;
      if (!h) return;
      is[h]?.(b);
      if (h === 'kapat') {
        kutu.remove();
        kutu = null;
        odak?.focus?.({ preventScroll: true });
      }
    });
    const koy = () => {
      document.body.append(kutu);
      kutu.querySelector('.bas').focus({ preventScroll: true });
    };
    document.body ? koy() : addEventListener('DOMContentLoaded', koy);
  }
  function ac(kapanir, m) {
    if (kutu) return;
    const s = oku(K),
      suren = s && s.f && s.f !== 'yeni' && s.f !== 'son',
      g = suren && geri();
    pencere(
      `<h2 id="h-bas">Yolda bir taşa takıldık</h2><p id="h-soz">Oyunun içinde bir şey kırıldı. Kabahat sende değil. ${suren ? (yazilmadi ? 'Son adımların kaydedilememişti, son kayıttan sürdürebilirsin.' : 'Yolculuğun kayıtlı, kaldığın yerden sürdürebilirsin.') : 'Oyunu yeniden açmak çoğu zaman düzeltir.'}</p><div class="h-tus"><button class="bas" data-h="devam">${suren ? 'Kaldığım yerden sürdür' : 'Yeniden aç'}</button>${g ? '<button data-h="geri">Bir adım geriden sürdür<small>Aynı yerde yine takılırsan</small></button>' : suren && !acildi() ? '<button data-h="kenar">Bu yolculuğu kenara koy, ana menüyü aç<small>Kayıt gözlerindeki oyunlara dokunulmaz</small></button>' : ''}${kapanir ? '<button data-h="kapat">Kapat, oyuna dön</button>' : ''}</div><p class="h-alt">Bize haber vermek istersen: <button data-h="kopya">Hatanın metnini kopyala</button></p>`,
      {
        devam: () => yenile(suren),
        geri() {
          yaz(K, g.s);
          yenile(1);
        },
        kenar() {
          const ham = localStorage.getItem(K) || '';
          if (ham.length < 120000) yaz(KENAR, ham);
          localStorage.removeItem(K);
          yenile(0);
        },
        kopya: kopyala,
        kapat: () => gecti.add(m),
      },
    );
  }
  // KAYIT YAZILAMADI: tarayıcının yeri dolmuş ya da izni kapalı. Oyun sürer, oyuncu bilsin ve kaydını dosyaya alabilsin.
  // Bir kez söylenir; kayıt düzelip yeniden bozulursa bir daha
  let yazilmadi = 0;
  function kayitOldu(ok) {
    if (ok) return void (yazilmadi = 0);
    if (yazilmadi++) return;
    setTimeout(() => {
      if (kutu || !yazilmadi || !window.GIRIS) return void (yazilmadi = 0);
      const nerede = window.UYGULAMA ? 'Telefon' : location.protocol === 'celalname:' ? 'Uygulama' : 'Tarayıcı';
      pencere(
        `<h2 id="h-bas">Kaydın yazılamıyor</h2><p id="h-soz">${nerede} oyunu kaydetmeye izin vermiyor. Yeri dolmuş ya da izni kapalı olabilir. Oynamayı sürdürebilirsin, ama oyunu kapatırsan son adımların kaybolur. Kapatmadan önce kaydını dosyaya indir.</p><div class="h-tus"><button class="bas" data-h="indir">Kaydı dosyaya indir</button><button data-h="kapat">Kapat, oyuna dön</button></div><p class="h-alt" role="status">Dosyayı sonra da indirebilirsin: ana menüde “Kaydet”, orada “Dosya olarak indir”.</p>`,
        {
          async indir(b) {
            const k = kutu;
            if (b.dataset.is) return; // disabled olursa odak kaçar, Esc çalışmaz
            b.dataset.is = 1;
            const n = await GIRIS.indir();
            delete b.dataset.is;
            if (n) k.querySelector('.h-alt').textContent = n;
          },
        },
      );
    }, 900);
  }
  // KAYIT OKUNMUYOR: süren oyunun kaydı bozulmuş. Oyun onu yok sayıp yeni kayıtla üstüne yazmadan önce oyuncu bilsin.
  // Son sağlam adım duruyorsa oradan sürdürür. Bozuk metin de saklanır, belki kurtarılır
  function okunmayan() {
    let ham = null;
    try {
      ham = localStorage.getItem(K);
    } catch (e) {}
    const ok = oku(K);
    if (!ham || ham === 'null' || (ok?.f && (!window.OYUN || window.OYUN.uygunMu(ok))) || kutu || !window.GIRIS) return;
    if (ham.length < 120000) yaz(OKUNMAYAN, ham);
    const d = [durak[1], durak[0]].map(d => {
        try {
          return JSON.parse(d.s);
        } catch (e) {
          return null;
        }
      }),
      s = d.find(s => window.OYUN.uygunMu(s)),
      g = s && document.createElement('i');
    if (g) g.textContent = s.ad;
    pencere(
      `<h2 id="h-bas">Son kaydın okunamıyor</h2><p id="h-soz">Süren yolculuğun kaydı bozulmuş. ${s ? 'Ama son sağlam adımın duruyor, oradan sürdürebilirsin.' : 'Son sağlam adımı da bulamadık. Kayıt gözlerinde ya da indirdiğin bir dosyada kaydın varsa ana menüde “Kaydı yükle” ile açabilirsin.'}</p><div class="h-tus">${s ? `<button class="bas" data-h="sagdon">Son sağlam adımdan sürdür<small>${g.innerHTML}, ${s.d}. devir</small></button>` : ''}<button class="${s ? '' : 'bas'}" data-h="kapat">Ana menüye geç${s ? '<small>Yeni oyuna başlarsan bu adım silinir</small>' : ''}</button></div>${s ? '<p class="h-alt" role="status"></p>' : ''}`,
      {
        sagdon() {
          yaz(K, JSON.stringify(s));
          if (oku(K)?.f) return yenile(1);
          kutu.querySelector('.h-alt').textContent = 'Kayıt yazılamadı. Tarayıcıda yer açıp bir daha dene.';
        },
      },
    );
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', okunmayan) : okunmayan();
  function oldu(e, m) {
    m = String(m || e?.message || e).slice(0, 300);
    L.unshift({ m, s: String(e?.stack || '').slice(0, 900), t: Math.round(performance.now() / 1000) });
    L.length = Math.min(L.length, 5);
    if (kutu || gecti.has(m)) return;
    const elden = performance.now() - dokunus < 1500;
    // Açılıştaki hata sayfa yüklenince anlaşılır. Oyuncunun bastığı şey kırıldıysa hemen, süs işi kırıldıysa yalnız oyun kilitlendiyse sorulur
    setTimeout(
      () => {
        const kl = kilitli();
        if (kl || elden) ac(!kl, m);
        else setTimeout(() => kilitli() && ac(0, m), 5000);
      },
      acildi() ? 700 : 1500,
    );
  }
  const bizden = t => /paket\/|kod\/|oyun\.js/.test(t || '');
  addEventListener('error', ev => {
    if (!ev.message || /ResizeObserver/.test(ev.message)) return; // resim ve ses yüklenmezse message olmaz
    if (bizden(ev.filename) || bizden(ev.error?.stack)) oldu(ev.error, ev.message);
  });
  addEventListener('unhandledrejection', ev => {
    const r = ev.reason;
    if (r instanceof Error && !(window.DOMException && r instanceof DOMException) && bizden(r.stack)) oldu(r);
  });
  window.HATA = {
    saglam,
    kayitOldu,
    metin,
    acikMi: () => !!kutu,
    // giris.js sorar: sayfa hatadan sonra mı yenilendi
    donus() {
      try {
        const v = sessionStorage.getItem(DEVAM);
        sessionStorage.removeItem(DEVAM);
        return !!v;
      } catch (e) {
        return false;
      }
    },
  };
}
