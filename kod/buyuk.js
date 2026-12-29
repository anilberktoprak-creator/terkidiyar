// BÜYÜYEN SAHNE: pir gelince, isyan çıkınca, semah dönülünce ya da deyiş söylenince üstteki resim öne çıkar.
// Resmin kendisi taşınır, yerine aynı boyda boş bir kutu konur; bitince geri döner. Geniş ekranda ve telefonda.
{
  const o = document.getElementById('orta'),
    kis = (x, a, b) => Math.max(a, Math.min(b, x));
  let yer = null,
    perde = null,
    saat = 0,
    kalici = false,
    bitince = null,
    yazi = null,
    no = 0;
  const olur = () =>
    !window.AZ &&
    (window.TEL || (innerWidth >= 1080 && innerHeight >= 560)) &&
    document.getElementById('giris').hidden &&
    !window.ORTULU?.() &&
    !window.OYUN?.egit.var();
  const fark = (a, b) =>
    `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`;
  // sure: kaç ms dursun, 0 ise kapat() denene dek durur. ad: altta yazan başlık. son: kapanınca yapılacak iş
  function ac({ sure = 2400, ad = '', ofke = false, son = null } = {}) {
    if (yer) {
      clearTimeout(saat);
      kalici = !sure;
      if (ad) baslik(ad);
      const e = bitince;
      bitince = son;
      e?.();
      if (sure) saat = setTimeout(kapat, sure);
      return true;
    }
    if (!olur()) return false;
    const a = o.getBoundingClientRect();
    if (!a.width) return false;
    no++;
    yer = document.createElement('div');
    yer.className = 'ortayer';
    yer.style.height = a.height + 'px';
    yer.style.marginBottom = getComputedStyle(o).marginBottom;
    perde = document.createElement('div');
    perde.className = 'ortaperde' + (ofke ? ' ofke' : '');
    (window.TEL ? o.closest('main') : document.body).append(perde);
    o.before(yer);
    // telefonda resim enine sığmaz: boyuna büyür, kişiler de onunla büyür
    const dik = window.TEL && innerHeight > innerWidth,
      w = dik ? o.closest('main').clientWidth : Math.min(innerWidth * 0.88, (innerHeight * 0.76 * 1000) / 460),
      h = dik ? w * (ofke ? 0.72 : 0.95) : w * 0.46;
    o.classList.add('buyuk');
    Object.assign(o.style, {
      left: (dik ? 0 : (innerWidth - w) / 2) + 'px',
      top: kis((innerHeight - h) * 0.42, 16, 200) + 'px',
      width: w + 'px',
      height: h + 'px',
    });
    kalici = !sure;
    bitince = son;
    if (ad) baslik(ad);
    o.animate(
      [
        { transform: fark(a, o.getBoundingClientRect()), transformOrigin: '0 0' },
        { transform: 'none', transformOrigin: '0 0' },
      ],
      { duration: 520, easing: 'cubic-bezier(.2,.85,.25,1)' },
    );
    if (sure) saat = setTimeout(kapat, sure + 520);
    return true;
  }
  function baslik(t) {
    if (!yazi) {
      yazi = document.createElement('b');
      yazi.className = 'ortayazi';
      yazi.setAttribute('aria-hidden', 'true');
      o.append(yazi);
    }
    yazi.textContent = t;
  }
  function kapat() {
    if (!yer) return;
    clearTimeout(saat);
    const n = no,
      a = yer.getBoundingClientRect(),
      b = o.getBoundingClientRect(),
      y = yer,
      p = perde,
      s = bitince;
    yer = perde = bitince = null;
    kalici = false;
    yazi?.remove();
    yazi = null;
    p.classList.add('git');
    setTimeout(() => p.remove(), 420);
    const bit = () => {
      y.remove();
      if (n !== no) return;
      o.classList.remove('buyuk');
      for (const q of ['left', 'top', 'width', 'height']) o.style[q] = '';
    };
    if (window.AZ || !a.width) {
      bit();
      s?.();
      return;
    }
    const an = o.animate(
      [
        { transform: 'none', transformOrigin: '0 0' },
        { transform: fark(a, b), transformOrigin: '0 0' },
      ],
      { duration: 380, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' },
    );
    const tamam = () => {
      if (tamam.o) return;
      tamam.o = 1;
      bit();
      an.cancel();
      s?.();
    };
    an.onfinish = tamam;
    setTimeout(tamam, 600);
  }
  // bekleyen oyuncuyu tutmaz: bir dokunuş ya da tuş geri kapatır
  addEventListener(
    'pointerdown',
    e => {
      if (yer && !kalici) {
        e.preventDefault();
        e.stopPropagation();
        yutt = performance.now();
        kapat();
      }
    },
    true,
  );
  let yutt = -1e4;
  addEventListener(
    'click',
    e => {
      if (performance.now() - yutt < 500) {
        yutt = -1e4;
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  addEventListener(
    'keydown',
    e => {
      if (yer && !kalici && !e.metaKey && !e.ctrlKey && !e.altKey && e.key !== 'Tab') {
        e.preventDefault();
        e.stopPropagation();
        kapat();
      }
    },
    true,
  );
  addEventListener('resize', () => {
    if (yer && !kalici) kapat();
  });
  window.BUYUK = { ac, kapat, acikMi: () => !!yer, olur };
}
