// HİMMETİ ÜSTÜMÜZDE OLANLAR: ilham verenlere teşekkür. Gece, yürüyen derviş, yukarı akan adlar
{
  const ADLAR = [
    'Ezel Akay',
    'Emin Alper',
    'Emre Kayış',
    'Ömer Lütfi Barkan',
    'Ahmet Yaşar Ocak',
    'Cemal Söyleyen',
    'Ali Can Meydan',
    'Bartu Bölükbaşı',
  ];
  const SEMSE = `<svg class="h-semse" viewBox="-60 -60 120 120" aria-hidden="true">${Array.from({ length: 12 }, (_, j) => `<path transform="rotate(${j * 30})" d="M-8-24Q-12-40 0-56 12-40 8-24z" fill="${j % 2 ? '#e0a92e' : '#c9463a'}" stroke="#2a1a18" stroke-width="2"/>`).join('')}<circle r="24" fill="#f3dfb0" stroke="#2a1a18" stroke-width="2.500"/><circle r="12" fill="#1f7a5a" stroke="#2a1a18" stroke-width="2.500"/></svg>`;
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const kok = document.createElement('div');
  kok.id = 'himmet';
  kok.hidden = true;
  kok.tabIndex = -1;
  kok.setAttribute('role', 'dialog');
  kok.setAttribute('aria-modal', 'true');
  kok.setAttribute('aria-label', 'Himmeti üstümüzde olanlar');
  kok.innerHTML = `<svg class="h-gok" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({ length: 120 }, (_, i) => `<path class="h-y${i % 4}" transform="translate(${(r() * 1600).toFixed(0)} ${(r() * 720).toFixed(0)}) scale(${(0.25 + r() * 0.75).toFixed(2)})" d="M0-10L2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z" fill="#ffe9b8"/>`).join('')}</svg><div class="h-pencere"><div class="h-akan"><h2>Himmeti üstümüzde olanlar</h2>${SEMSE}<ul>${ADLAR.map(a => `<li>${a}</li>`).join('')}</ul>${SEMSE}<div class="h-son"><img src="gorseller/amblem.webp" alt="" width="560" height="560"><b>Terk-i Diyar</b><span>Bir Zebercet oyunu</span></div></div></div><svg class="h-yer" viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 220V120Q260 60 620 96T1220 74 1600 50V220z" fill="#0c0f22"/><g id="h-derv"></g></svg><button class="h-kapat">Kapat</button>`;
  document.body.append(kok);
  const pen = kok.querySelector('.h-pencere'),
    ak = kok.querySelector('.h-akan'),
    dv = kok.querySelector('#h-derv');
  let acik = false,
    don = 0,
    bas = 0,
    bitince = null,
    eski = null,
    odak = null;
  const SURE = 34; // saniye
  const yerY = x => {
    const Q = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    return x < 620
      ? Q(120, 60, 96, x / 620)
      : x < 1220
        ? Q(96, 132, 74, (x - 620) / 600)
        : Q(74, 16, 50, (x - 1220) / 380);
  };
  function yuru(t) {
    const f = t * 5.6,
      z = -Math.abs(Math.cos(f)) * 7,
      S = Math.sin(f),
      C = Math.cos(f),
      R = (q, a, x, y, dx = 0, dy = 0) =>
        dv
          .querySelector(q)
          ?.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) rotate(${a.toFixed(1)} ${x} ${y})`);
    R('.bacak.a', S * 13, 130, 404, 0, z * 0.5 - Math.max(0, C) * 5);
    R('.bacak.b', -S * 13, 172, 404, 0, z * 0.5 - Math.max(0, -C) * 5);
    R('.arkol', S * 8, 104, 188, 0, z);
    R('.kesk', Math.sin(f - 0.9) * 11, 200, 332, 0, z);
    R('.bas2', S * 1.2, 150, 150, 0, z);
  }
  function kare(ms) {
    if (!acik) return;
    if (!bas) bas = ms;
    const t = (ms - bas) / 1000,
      H = pen.clientHeight,
      A = ak.offsetHeight,
      son = ak.lastElementChild,
      dur = H / 2 - (son.offsetTop + son.offsetHeight / 2),
      u = Math.min(1, t / SURE),
      y = H * 0.86 + (dur - H * 0.86) * (u < 0.92 ? u * 1.04 : 1 - 0.0432 * Math.pow((1 - u) / 0.08, 1.9));
    ak.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
    const g = kok.clientWidth / Math.max(kok.clientWidth / 1600, kok.querySelector('.h-yer').clientHeight / 220),
      x = 800 - g / 2 + 40 + (g - 80) * Math.min(1.1, t / (SURE + 4));
    dv.setAttribute(
      'transform',
      `translate(${x.toFixed(1)} ${(yerY(Math.max(0, Math.min(1600, x))) + 5).toFixed(1)}) scale(.27) translate(-150 -604)`,
    );
    yuru(t);
    if (t > SURE + 5) return kapat();
    don = requestAnimationFrame(kare);
  }
  const parca = ad => SES.parcalar.findIndex(p => p.ad === ad) ?? -1;
  function kapat() {
    if (!acik) return;
    acik = false;
    cancelAnimationFrame(don);
    const h = SES.hal();
    if (eski && h && !h.dur && h.parca === parca('Dem deyişi') && eski.parca !== h.parca) SES.sec(eski.parca);
    const f = () => {
      kok.hidden = true;
      kok.classList.remove('cik');
      dv.innerHTML = '';
    };
    document.getElementById('giris').inert = false;
    if (AZ) f();
    else {
      kok.classList.add('cik');
      setTimeout(f, 600);
    }
    bitince?.();
    odak?.isConnected && odak.focus({ preventScroll: true });
  }
  kok.querySelector('.h-kapat').addEventListener('click', kapat);
  addEventListener(
    'keydown',
    ev => {
      if (!acik) return;
      if (ev.key === 'Tab') {
        ev.preventDefault();
        kok.querySelector('.h-kapat').focus();
        return;
      }
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        kapat();
      }
    },
    true,
  );
  window.HIMMET = {
    acikMi: () => acik,
    ac(f) {
      if (acik) return;
      bitince = f;
      odak = document.activeElement;
      acik = true;
      bas = 0;
      kok.classList.remove('cik');
      kok.classList.toggle('duran', !!AZ);
      kok.hidden = false;
      document.getElementById('giris').inert = true;
      eski = SES.hal();
      if (eski && !eski.dur) {
        const i = parca('Dem deyişi');
        if (i >= 0 && eski.parca !== i) SES.sec(i);
      }
      kok.querySelector('.h-kapat').focus({ preventScroll: true });
      if (AZ) {
        ak.style.transform = '';
        pen.scrollTop = 0;
      } else {
        dv.innerHTML = dervisSvg('meczup').replace(/ id="kol"/, '');
        ak.style.transform = `translate3d(0,${pen.clientHeight}px,0)`;
        don = requestAnimationFrame(kare);
      }
    },
  };
}
