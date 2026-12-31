// YATAY OYNA: telefonda oyunu yan ekrana geçirir. Önce tam ekran ve yön kilidi denenir (Android tarayıcıları);
// olmazsa oyun yatay.html içinde yan çevrilmiş durur. Dik oynamak isteyen için hiçbir şey değişmez
if (window.TEL) {
  const icte = window.name === 'yatay-oyun' && parent !== window,
    yan = () => innerWidth > innerHeight,
    tam = () => !!document.fullscreenElement,
    bekle = (p, n) => Promise.race([p, new Promise((_, y) => setTimeout(y, n))]);
  const hal = () =>
    window.UYGULAMA
      ? UYGULAMA.yanMi()
        ? 'dik'
        : 'yatay'
      : icte
        ? 'dik'
        : tam()
          ? 'cik'
          : !yan()
            ? 'yatay'
            : document.fullscreenEnabled
              ? 'tam'
              : '';
  const AD = { dik: 'Dik oyna', cik: 'Tam ekrandan çık', yatay: 'Yatay oyna', tam: 'Tam ekran oyna' };
  let mesgul = false;
  async function bas() {
    const h = hal();
    if (mesgul || !h) return;
    mesgul = true;
    try {
      localStorage.setItem('terkidiyar_yatay', '1');
    } catch {}
    try {
      if (window.UYGULAMA) return void UYGULAMA.yon(h);
      if (h === 'cik') return void (await document.exitFullscreen());
      if (h !== 'tam' && OYUN.durum().f !== 'yeni') OYUN.kaydet();
      if (h === 'dik') return void parent.postMessage('dik', '*');
      try {
        await bekle(document.documentElement.requestFullscreen({ navigationUI: 'hide' }), 1500);
        await bekle(screen.orientation.lock('landscape'), 1800);
        if (!yan()) await new Promise(r => setTimeout(r, 500));
      } catch {}
      if (h === 'tam' || yan()) return;
      if (tam()) await document.exitFullscreen().catch(() => {});
      location.href = 'yatay.html';
    } finally {
      mesgul = false;
      tazele();
    }
  }
  // alt menüdeki düğme
  const d = document.createElement('button');
  d.className = 'mdug';
  d.type = 'button';
  document.querySelector('header').insertBefore(d, document.getElementById('menu'));
  d.addEventListener('click', () => {
    if (document.body.classList.contains('s-menu')) MOBIL.ac('menu');
    bas();
  });
  let son = null;
  function tazele() {
    const h = hal();
    if (h === son) return;
    son = h;
    d.style.display = h ? '' : 'none';
    d.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="9" width="20" height="11" rx="2"/><path d="M7 5q5-4 10 0M17 1.500V5h-3.500"/></svg>${AD[h] || ''}`;
    dispatchEvent(new Event('yatayhal'));
  }
  for (const e of ['resize', 'fullscreenchange']) addEventListener(e, () => setTimeout(tazele, 60));
  // dik ekranda bir kez, açılış hikâyesinden sonra söylenir; seçim yapılınca bir daha gelmez
  const oner = document.createElement('div');
  oner.id = 'yoner';
  oner.hidden = true;
  oner.setAttribute('role', 'dialog');
  oner.setAttribute('aria-label', 'Yatay oyna');
  oner.innerHTML =
    '<p><b>Yan ekranda daha rahat</b>Resim, yazı ve seçimler yan yana durur. İstersen dik de oynarsın.</p><button data-y="1">Yatay oyna</button><button>Böyle iyi</button>';
  document.body.append(oner);
  oner.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    oner.hidden = true;
    if (b.dataset.y) bas();
    else
      try {
        localStorage.setItem('terkidiyar_yatay', '0');
      } catch {}
  });
  addEventListener('keydown', ev => {
    if (ev.key !== 'Escape' || oner.hidden || ev.defaultPrevented) return;
    ev.preventDefault();
    oner.hidden = true;
    try {
      localStorage.setItem('terkidiyar_yatay', '0');
    } catch {}
  });
  let gordu = 1;
  try {
    gordu = localStorage.getItem('terkidiyar_yatay');
  } catch {}
  if (!gordu && !icte) {
    const s = setInterval(() => {
      if (!oner.hidden && yan()) oner.hidden = true;
      else if (
        oner.hidden &&
        hal() === 'yatay' &&
        INTRO.gorulmus() &&
        !INTRO.acikMi() &&
        !document.querySelector('.ilktema') &&
        !document.getElementById('giris').hidden
      )
        oner.hidden = false;
      try {
        if (localStorage.getItem('terkidiyar_yatay')) clearInterval(s);
      } catch {}
    }, 900);
  }
  window.YATAY = { ad: () => AD[hal()] || '', bas };
  tazele();
}
