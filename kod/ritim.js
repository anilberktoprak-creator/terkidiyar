// RİTİMLE SEMAH: bendir vurur, oyuncu vuruşa denk basar. Her dönüş bir öncekinden hızlıdır.
// Bir vuruş kaçabilir (vecd dalı açıksa iki), fazlası düşürür. Boşa basmak da kaçırmak sayılır.
{
  const o = document.getElementById('orta'),
    NS = 'http://www.w3.org/2000/svg',
    kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const TUR = {
      2: { v: 6, hiz: 84, pay: 0.185 },
      3: { v: 7, hiz: 102, pay: 0.165 },
      4: { v: 8, hiz: 122, pay: 0.145 },
    },
    GIRIS = 4;
  const VURUS =
    '<svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r="70" fill="#7a4526" stroke="#2a1a18" stroke-width="5"/><circle r="60" fill="#f3e2bd" stroke="#2a1a18" stroke-width="3"/><g fill="none" stroke="#c9302a" stroke-width="2.6"><circle r="42"/>' +
    Array.from(
      { length: 8 },
      (_, i) => `<path transform="rotate(${i * 45})" d="M-8-14Q-13-32 0-40 13-32 8-14z"/>`,
    ).join('') +
    '</g><circle r="9" fill="#e0a92e" stroke="#2a1a18" stroke-width="2.6"/><g class="rthalka" data-ham="1"></g></svg>';
  let suren = null;
  function don(ms, duser) {
    const d = document.getElementById('dervis');
    if (!d || window.AZ) return;
    d.animate(
      duser
        ? [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'none' }]
        : [{ transform: 'none' }, { transform: 'scaleX(-1)' }, { transform: 'none' }],
      { duration: ms, easing: duser ? 'ease-out' : 'linear' },
    );
  }
  // tur: kaçıncı dönüş. pay: huydan ve ağaçtan gelen kolaylık (sn). af: kaç vuruş kaçabilir. bit(tuttu, kaç vuruş, kaçı tuttu)
  function oyna({ tur, pay = 0, af = 1, bit }) {
    if (suren) return;
    // Ses duyulmuyorsa yalnız göze bakılır, dokunuşta parmak gecikir: ikisinde de pay biraz genişler
    const T = TUR[tur] || TUR[4],
      ara = 60 / T.hiz,
      GEN = window.SES?.duyulur?.() === false || matchMedia('(pointer:coarse)').matches ? 0.03 : 0,
      P = Math.min(0.27, T.pay + pay + GEN, ara * 0.46);
    const buyudu = window.BUYUK?.ac({ sure: 0 }),
      e = document.createElement('div');
    e.id = 'ritim';
    e.setAttribute('role', 'application');
    e.setAttribute('aria-label', 'Bendire uy. Her vuruşta boşluk tuşuna bas ya da dokun.');
    e.tabIndex = -1;
    e.innerHTML = `<div class="rtust"><b>${tur}. dönüş</b><span role="status">Dinle</span></div><div class="rtdavul">${VURUS}</div><div class="rtsira">${'<i></i>'.repeat(T.v)}</div>`;
    const my = buyudu ? window.ANLAR?.meydan(T.v) : null;
    (buyudu ? o : document.body).append(e);
    if (!buyudu) e.classList.add('tek');
    e.focus({ preventScroll: true });
    const ic = e.querySelectorAll('.rtsira i'),
      soz = e.querySelector('.rtust span'),
      hk = e.querySelector('.rthalka'),
      dv = e.querySelector('.rtdavul');
    let t0,
      V,
      sus,
      kacan = 0,
      tutan = 0,
      bitti = false,
      sayi = -1,
      son = -1,
      sessiz = false;
    const kur = () => {
      V = Array.from({ length: T.v }, (_, i) => ({ z: (GIRIS + i) * ara, h: 0 }));
      kacan = tutan = 0;
      sayi = -1;
      ic.forEach(q => (q.className = ''));
      my?.bosalt();
      sus?.();
      const L = [
          ...Array.from({ length: GIRIS }, (_, i) => [i * ara, 0, 0.42]),
          ...V.flatMap((q, i) => [[q.z, 1, 0.95], ...(i < T.v - 1 && tur > 2 ? [[q.z + ara / 2, 0, 0.2]] : [])]),
        ],
        r = window.SES?.ritim(L, 0.55);
      sus = r?.sus;
      sessiz = !r;
      son = -1;
      t0 = performance.now() + (r ? r.gec : 0.55) * 1000;
    };
    const an = () => (performance.now() - t0) / 1000;
    const say = () => {
      soz.textContent =
        kacan > af
          ? 'Ayağın dolandı'
          : kacan === af && af
            ? 'Bir daha kaçırma'
            : sessiz
              ? 'Halka deriye değince bas'
              : 'Vuruşa denk bas';
    };
    function kapat(ok) {
      if (bitti) return;
      bitti = true;
      soz.textContent = ok ? (kacan ? 'Ayakta kaldın' : 'Hû! Hiç kaçırmadın') : 'Düştün';
      e.classList.add(ok ? 'oldu' : 'olmadi');
      if (!ok) {
        sus?.();
        don(620, 1);
      }
      setTimeout(
        () => {
          temizle();
          const son = () => bit(ok, T.v, tutan);
          if (buyudu && ok) son();
          else if (buyudu) {
            window.BUYUK.kapat();
            setTimeout(son, 420);
          } else son();
        },
        ok ? 620 : 760,
      );
    }
    function temizle() {
      suren = null;
      removeEventListener('keydown', tus, true);
      removeEventListener('pointerdown', dok, true);
      removeEventListener('click', yut, true);
      document.removeEventListener('visibilitychange', gizli);
      e.remove();
      my?.sil();
      setTimeout(() => window.SES?.kis(1), 300);
    }
    function kac(q) {
      if (q) q.h = -1;
      kacan++;
      const i = q ? V.indexOf(q) : -1;
      if (i >= 0) {
        ic[i].className = 'y';
        my?.son(i);
      }
      say();
      window.SES?.kacir?.();
      if (!window.AZ && window.TEL) navigator.vibrate?.(26);
      don(ara * 700, 1);
      if (kacan > af) kapat(false);
    }
    function bas() {
      if (bitti) return;
      const t = an() - (window.SES?.gecikme?.() || 0);
      if (!window.AZ) dv.animate([{ transform: 'scale(.93)' }, { transform: 'none' }], { duration: 130 });
      if (t < GIRIS * ara - ara / 2) return; // sayılırken basmak ısınmadır
      const q = V.find(q => !q.h && Math.abs(q.z - t) <= P);
      if (!q) return kac(null);
      q.h = 1;
      tutan++;
      const i = V.indexOf(q),
        tam = Math.abs(q.z - t) < P * 0.45;
      ic[i].className = tam ? 'v tam' : 'v';
      window.SES?.vurus?.(tam);
      if (!window.AZ && window.TEL) navigator.vibrate?.(tam ? [10, 18, 12] : 10);
      my?.yak(i);
      don(ara * 1000);
      const r = dv.getBoundingClientRect(),
        d = document.getElementById('dervis').getBoundingClientRect();
      window.CANLI?.halka(r.left + r.width / 2, r.top + r.height / 2, tam ? 96 : 70, tam ? '#fff3c4' : '#ffd76a');
      if (tam) window.CANLI?.kivilcim(d.left + d.width / 2, d.top + d.height * 0.4, 9, 190);
    }
    const tus = ev => {
        if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.key === 'Tab') return;
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.key === 'Escape') return;
        if (!ev.repeat) bas();
      },
      dok = ev => {
        ev.preventDefault();
        ev.stopPropagation();
        bas();
      },
      yut = ev => {
        ev.preventDefault();
        ev.stopPropagation();
      };
    // sekme arkaya düşerse ceza yok, baştan sayılır
    const gizli = () => {
      if (bitti) return;
      if (document.hidden) {
        sus?.();
        sus = null;
        t0 = 1e15;
      } else kur();
    };
    addEventListener('keydown', tus, true);
    addEventListener('pointerdown', dok, true);
    addEventListener('click', yut, true);
    document.addEventListener('visibilitychange', gizli);
    suren = e;
    window.SES?.kis(0.22);
    kur();
    (function kare() {
      if (bitti || !e.isConnected) return;
      const t = an() - (window.SES?.gecikme?.() || 0);
      if (t >= 0 && t < GIRIS * ara) {
        const n = Math.min(GIRIS, Math.floor(t / ara) + 1);
        if (n !== sayi) {
          sayi = n;
          soz.textContent = (sessiz ? 'Ses yok, halkaya bak: ' : '') + (GIRIS + 1 - n);
        }
      } else if (t >= GIRIS * ara - ara * 0.3 && sayi !== 99 && t < 1e6) {
        sayi = 99;
        say();
      }
      for (const q of V)
        if (!q.h && t > q.z + P) {
          kac(q);
          if (bitti) return;
        }
      // her vuruşta davul ışır, sayılırken de: ses kapalıyken ritim gözle tutulur
      const vu = Math.floor(t / ara);
      if (t >= 0 && t < 1e6 && vu !== son && vu < GIRIS + T.v) {
        son = vu;
        dv.classList.remove('vur');
        void dv.offsetWidth;
        dv.classList.add('vur');
      }
      let H = `<circle r="60" fill="none" stroke="#fff6dc" stroke-width="2.5" stroke-dasharray="5 6" opacity=".9"/>`;
      if (t >= 0 && t < (GIRIS - 0.5) * ara) {
        const u = 1 - (t / ara - vu);
        if (vu < GIRIS - 2)
          H += `<circle r="${(60 + 24 * u).toFixed(1)}" fill="none" stroke="#fff6dc" stroke-width="2" opacity="${(0.7 - 0.5 * u).toFixed(2)}"/>`;
      }
      const ilk = V.find(q => !q.h);
      for (const q of V) {
        const u = (q.z - t) / (ara * 2);
        if (q.h || u < -0.12 || u > 1) continue;
        H += `<circle r="${(60 + 48 * Math.max(0, u)).toFixed(1)}" fill="none" stroke="${u < P / (ara * 2) ? '#fff3c4' : '#ffb04a'}" stroke-width="${((q === ilk ? 5 : 2.5) + 5 * (1 - kis(u, 0, 1))).toFixed(1)}" opacity="${(kis(1.15 - u, 0, 1) * (q === ilk ? 1 : 0.55)).toFixed(2)}"/>`;
      }
      hk.innerHTML = H;
      if (V.every(q => q.h)) return kapat(true);
      requestAnimationFrame(kare);
    })();
  }
  window.RITIM = { oyna, acikMi: () => !!suren, TUR, GIRIS };
}
