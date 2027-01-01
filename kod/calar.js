// MÜZİK ÇALAR: küçüğü üst çubukta durur (önceki, dur, sonraki, büyüt), büyüğü ortada kare bir pencere olarak açılır.
// Parçalar ses.js'teki PARCALAR listesinden gelir. Yeni parça eklenince buraya dokunmak gerekmez, resmi de listede yazar
window.CALAR_KUR = ({ A, uygula, yaz }) => {
  const $ = i => document.getElementById(i),
    C = $('calar'),
    P = SES.parcalar,
    simge = {
      cal: '<path d="M6 4l14 8-14 8z"/>',
      dur: '<path d="M5 4h5v16H5zM14 4h5v16h-5z"/>',
      ileri: '<path d="M4 4l11 8-11 8zM16 4h4v16h-4z"/>',
      geri: '<path d="M20 4L9 12l11 8zM4 4h4v16H4z"/>',
      buyut:
        '<path d="M4 10V4h6M20 14v6h-6M4 4l7 7M20 20l-7-7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>',
      karis:
        '<path d="M3 7h4l9 10h4M3 17h4l2.500-2.800M13.500 9.500L16 7h4M17.500 4l3 3-3 3M17.500 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
    },
    im = k => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${simge[k]}</svg>`,
    tus = (c, ad, ek = '') =>
      `<button type="button" data-c="${c}" aria-label="${ad}" title="${ad}"${ek}>${im(c)}</button>`,
    cubuk = '<i class="c-cubuk" aria-hidden="true"><u></u><u></u><u></u></i>';
  SES.kurulu(A.parca, A.sirayla, A.duruk);
  C.innerHTML = `<button type="button" class="c-ad" data-c="buyut" title="Müzik penceresini aç" aria-label="Müzik penceresini aç" aria-haspopup="dialog">${cubuk}<span></span></button>${tus('geri', 'Önceki parça')}${tus('dur', 'Durdur')}${tus('ileri', 'Sonraki parça')}${tus('buyut', 'Büyüt', ' aria-haspopup="dialog"')}`;
  const M = document.createElement('div');
  M.id = 'muzik';
  M.hidden = true;
  M.setAttribute('role', 'dialog');
  M.setAttribute('aria-modal', 'true');
  M.setAttribute('aria-label', 'Müzik');
  M.innerHTML = `<section class="mz-kutu"><div class="mz-ust"><h2>Müzik</h2><button type="button" data-c="kapat">Kapat</button></div>
<div class="mz-simdi"><div class="mz-res"></div><div class="mz-bilgi"><small>Şimdi çalan</small><b></b><em></em><div class="mz-iz"><i></i></div><div class="mz-tus">${tus('geri', 'Önceki parça')}${tus('dur', 'Durdur', ' class="mz-ana"')}${tus('ileri', 'Sonraki parça')}<button type="button" class="mz-karis" data-c="karis" aria-pressed="false">${im('karis')}<span>Karışık çal</span></button></div><label class="mz-ses">Ses<input type="range" id="c-ses" min="0" max="1" step=".05"></label></div></div>
<div class="mz-liste" role="group" aria-label="Parçalar">${P.map((p, i) => `<button type="button" data-c="p${i}"><i class="mz-kr" data-r="${p.resim || 'sahne_yol'}">${cubuk}</i><b>${p.ad}</b><small>${p.ne}</small></button>`).join('')}</div></section>`;
  document.body.append(M);
  const kok = [C, M],
    hepsi = s => kok.flatMap(k => [...k.querySelectorAll(s)]),
    q = s => M.querySelector(s),
    yol = r => `url(${RESIM(r || 'sahne_yol')})`;
  // Yerinde günceller; düğmeler yeniden yaratılmaz, yoksa ilk tıklama boşa gider
  function ciz() {
    const h = SES.hal(),
      p = P[h.parca];
    if (!p.yer && !h.gecici) A.parca = h.parca;
    A.sirayla = h.sirayla;
    A.duruk = h.dur;
    yaz('terkidiyar_ayar', A);
    const kilit = !h.dur && A.muzik > 0 && window.SES?.kilitli?.();
    C.querySelector('.c-ad span').textContent = kilit ? 'Sesi açmak için dokun' : p.ad;
    q('.mz-bilgi b').textContent = p.ad;
    C.classList.toggle('kilitli', !!kilit);
    q('.mz-bilgi em').textContent = p.ne;
    for (const e of hepsi('.c-cubuk')) e.classList.toggle('dur', !!h.dur);
    for (const d of hepsi('[data-c=dur]')) {
      const ad = h.dur ? 'Çal' : 'Durdur';
      d.innerHTML = im(h.dur ? 'cal' : 'dur');
      d.title = ad;
      d.setAttribute('aria-label', ad);
    }
    P.forEach((_, i) => {
      const b = q(`[data-c=p${i}]`);
      b.classList.toggle('simdi', i === h.parca);
      b.setAttribute('aria-current', i === h.parca);
    });
    q('.mz-karis').setAttribute('aria-pressed', !!h.sirayla);
    q('#c-ses').value = A.muzik;
    if (!M.hidden) q('.mz-res').style.backgroundImage = yol(p.resim);
  }
  let odak = null,
    izSaat = 0;
  function ac() {
    if (!M.hidden) return;
    odak = document.activeElement;
    M.hidden = false;
    // resimler pencere ilk açılınca iner
    for (const e of M.querySelectorAll('[data-r]')) {
      e.style.backgroundImage = yol(e.dataset.r);
      e.removeAttribute('data-r');
    }
    ciz();
    q('.mz-iz i').style.width = SES.hal().oran * 100 + '%';
    clearInterval(izSaat);
    izSaat = setInterval(() => {
      q('.mz-iz i').style.width = SES.hal().oran * 100 + '%';
    }, 500);
    const s = q('.simdi');
    window.GORUN?.(s, { block: 'nearest' });
    (s || q('[data-c=kapat]')).focus({ preventScroll: true });
  }
  function kapat() {
    if (M.hidden) return;
    M.hidden = true;
    clearInterval(izSaat);
    izSaat = 0;
    odak?.focus?.({ preventScroll: true });
  }
  SES.dinle(ciz);
  ciz();
  const bas = ev => {
    if (ev.target === M) return kapat();
    const c = ev.target.closest('button')?.dataset.c;
    if (!c) return;
    if (c === 'buyut') return ac();
    if (c === 'kapat') return kapat();
    if (c === 'karis') return SES.sirala(!SES.hal().sirayla);
    if (c === 'dur') return SES.durdur();
    SES.otam();
    if (c === 'ileri') SES.atla(1);
    else if (c === 'geri') SES.atla(-1);
    else SES.sec(+c.slice(1));
  };
  for (const k of kok) k.addEventListener('click', bas);
  q('#c-ses').addEventListener('input', ev => {
    A.muzik = +ev.target.value;
    uygula();
  });
  // Pencere açıkken tuşlar arkadaki oyuna gitmez; Tab pencerede döner
  addEventListener(
    'keydown',
    ev => {
      if (M.hidden) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        kapat();
      } else if (ev.key === 'Tab') {
        const B = [...M.querySelectorAll('button,input')],
          i = B.indexOf(document.activeElement);
        ev.preventDefault();
        B[(i + (ev.shiftKey ? B.length - 1 : 1)) % B.length].focus();
      }
    },
    true,
  );
  window.CALAR = { ac, kapat, ciz, acikMi: () => !M.hidden };
};
