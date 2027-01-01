// HEYBE: eşya penceresi. Eşya tutulup vücuttaki yerine sürüklenir, çıkarmak için heybeye geri sürüklenir.
// Yalnız dokununca da takılır ya da çıkar, ama yeri doluysa kendiliğinden yer değiştirmez: neyin ineceğini oyuncu seçer.
// O: oyunun kendi durumu ve işleri, oyun.js’ten gelir.
window.HEYBE_KUR = O => {
  const { tak, yerDolu, esyaCiz, nisanCiz, giyilir, ses, tazele } = O,
    $ = i => document.getElementById(i);
  const KIME = {
    bas: 'başına',
    boyun: 'boynuna',
    bel: 'beline',
    el: 'eline',
    sirt: 'sırtına',
    koyun: 'koynuna',
    ayak: 'ayağına',
  };
  const buyuk = s => s[0].toLocaleUpperCase('tr') + s.slice(1),
    yeri = n => ESYALAR[n]?.[0] || '';
  const ustundeki = y => O.S.tk.filter(n => yeri(n) === y),
    dolu = y => yerDolu(y) >= YERLER[y][1];
  const pencere = () => $('defterim'),
    SOZ =
      (window.TEL
        ? 'Eşyaya dokun ya da basılı tutup vücudundaki yerine sürükle.'
        : 'Eşyayı tut, vücudundaki yerine sürükle.') + ' Takmadığın eşya işe yaramaz.';
  let soz = '',
    yeni = '';

  // ÇİZİM: her yuva kendi satırında, adı yanında
  const yamaEtiket = n => {
    const y = window.MIRAS?.YAMALAR?.[O.S.yama?.[n]];
    return y ? `<em class="yama-rozet" title="${y.arti}, ${y.yuk}">${y.ad}</em>` : '';
  };
  const yamaAcik = n => {
    const y = window.MIRAS?.YAMALAR?.[O.S.yama?.[n]];
    return y ? ` · ${y.arti}, ${y.yuk}` : '';
  };
  const yuva = (y, n) =>
    `<div class="dyer" data-yer="${y}" ${n ? `data-ust="${n}"` : ''}><small>${YERLER[y][0]}</small>${n ? `<button data-cik="${n}" class="${n === yeni ? 'yeni' : ''}" title="Çıkarmak için bas ya da heybeye sürükle">${esyaCiz(n)}<span><b>${n}${yamaEtiket(n)}</b>${ESYALAR[n][1]}${yamaAcik(n)}</span></button>` : '<i class="bos">boş</i>'}</div>`;
  const yuvalar = () =>
    Object.keys(YERLER)
      .map(y => {
        const T = ustundeki(y);
        return Array.from({ length: Math.max(T.length, YERLER[y][1]) }, (_, i) => yuva(y, T[i])).join('');
      })
      .join('');
  function kart(n) {
    const e = ESYALAR[n] || [],
      y = yeri(n),
      sinir = window.MIRAS?.maxTak(O.S) || 99,
      sinirda = y && O.S.tk.length >= sinir,
      yerKapali = y && dolu(y),
      d = yerKapali || sinirda;
    return `<button data-tak="${n}" class="${!y ? 'takilmaz' : d ? 'dolu' : 'uygun'}" ${y ? '' : 'disabled'}>${esyaCiz(n)}<span><b>${n}${yamaEtiket(n)}</b><em>${y ? `${buyuk(KIME[y])} takılır${yerKapali ? ', yeri dolu' : sinirda ? `, çile sınırı (${sinir}/${sinir})` : ''}` : 'Takılmaz, heybede durur'}</em>${e[1] || ''}${yamaAcik(n)}<small>${e[2] || ''}</small></span></button>`;
  }
  function pencereCiz() {
    const H = O.S.e.filter(n => !tak(n)),
      var_ = H.some(yeri);
    return `<div class="dfig"><svg viewBox="-26 -84 346 716"><g>${dervisSvg(O.S.tip, { nisan: [O.S.rut, O.S.tk], kolsuz: 1, tk: O.S.tk })}</g></svg></div><div class="dyerler">${yuvalar()}</div><div class="dheybe"><h3>Heybende duranlar</h3><p class="dsoz" role="status">${soz || (var_ ? SOZ : O.S.e.length ? 'Takılacakların hepsi üstünde. Çıkarmak istediğini buraya sürükle.' : 'Pazar tezgâhından alırsın ya da bir görevin karşılığında gelir.')}</p>${var_ ? '<p class="dacik"><i class="uygun"></i>Yeri boş, takabilirsin <i class="dolu"></i>Yeri dolu</p>' : ''}<div class="dliste">${H.map(kart).join('')}</div></div>`;
  }
  function yenile() {
    const kay = () => pencere().querySelector('.dliste'),
      ust = kay()?.scrollTop || 0,
      k = pencere().querySelector('.dkutu').scrollTop;
    tazele();
    if (kay()) kay().scrollTop = ust;
    pencere().querySelector('.dkutu').scrollTop = k;
    yeni = '';
  }
  const odak = n =>
    [...pencere().querySelectorAll('[data-cik],[data-tak]')]
      .find(b => (b.dataset.cik || b.dataset.tak) === n)
      ?.focus({ preventScroll: true });
  function soyle(s) {
    soz = s;
    const p = pencere().querySelector('.dsoz');
    if (p) {
      p.textContent = s;
      p.classList.remove('dikkat');
      void p.offsetWidth;
      p.classList.add('dikkat');
    }
    soz = '';
  }

  // TAKMA, ÇIKARMA
  function izin() {
    if (giyilir()) return true;
    soyle('Şu an üstünü değiştiremezsin. Önce sıradaki işini bitir.');
    return false;
  }
  function koy(n, eski) {
    const y = yeri(n),
      sinir = window.MIRAS?.maxTak(O.S) || 99;
    if (!y || tak(n) || !O.S.e.includes(n)) return;
    if (eski) O.S.tk = O.S.tk.map(q => (q === eski ? n : q));
    else if (O.S.tk.length >= sinir)
      return soyle(`Yalınayak çilesindesin: en fazla ${sinir} eşya takabilirsin. Önce birini çıkar.`);
    else if (dolu(y)) return;
    else O.S.tk.push(n);
    ses('kart');
    yeni = n;
    soz = `${n} ${KIME[y]} takıldı${eski ? `, ${eski} heybene indi` : ''}.`;
    yenile();
    soz = '';
    odak(n);
  }
  function cikar(n) {
    if (!tak(n)) return;
    O.S.tk = O.S.tk.filter(q => q !== n);
    ses('tik');
    soz = `${n} heybene indi.`;
    yenile();
    soz = '';
    odak(n);
  }
  function yerYok(n) {
    const y = yeri(n),
      T = ustundeki(y);
    soyle(
      `${YERLER[y][0]} ${T.join(' ve ')} var. ${T.length > 1 ? 'Önce birini çıkar ya da bu eşyayı değişecek olanın üstüne sürükle.' : 'Önce onu çıkar ya da bu eşyayı onun üstüne sürükle.'}`,
    );
    pencere()
      .querySelectorAll(`.dyer[data-yer="${y}"]`)
      .forEach(e => {
        e.classList.remove('goster');
        void e.offsetWidth;
        e.classList.add('goster');
      });
  }
  function bas(d) {
    if (!izin()) return;
    if (d.cik) cikar(d.cik);
    else if (dolu(yeri(d.tak))) {
      const U = ustundeki(yeri(d.tak));
      if (U.length === 1) koy(d.tak, U[0]);
      else yerYok(d.tak);
    } else koy(d.tak);
  }

  // SÜRÜKLEME
  let T = null,
    yut = 0;
  // Bırakılacak yerde ne olur: [iş, yazı, eskisi, ışıyacak öğe]
  function hedefNe(x, y) {
    const e = document.elementFromPoint(x, y),
      n = T.n,
      yr = yeri(n),
      sinir = window.MIRAS?.maxTak(O.S) || 99,
      sinirda = O.S.tk.length >= sinir;
    if (!e || !pencere().contains(e)) return ['', ''];
    if (T.takili) return e.closest('.dheybe') ? ['cikar', 'Heybeye indir', '', e.closest('.dheybe')] : ['', ''];
    const h = e.closest('.dyer');
    if (h)
      return h.dataset.yer !== yr
        ? ['yanlis', `${buyuk(KIME[h.dataset.yer])} olmaz`, h.dataset.yer]
        : h.dataset.ust
          ? ['koy', 'Yer değiştir', h.dataset.ust, h]
          : sinirda
            ? ['sinir', `En fazla ${sinir} eşya (Yalınayak)`]
            : ['koy', `${buyuk(KIME[yr])} tak`, '', h];
    const f = e.closest('.dfig');
    if (f) {
      const U = ustundeki(yr);
      return !dolu(yr)
        ? sinirda
          ? ['sinir', `En fazla ${sinir} eşya (Yalınayak)`]
          : ['koy', `${buyuk(KIME[yr])} tak`, '', f]
        : U.length === 1
          ? ['koy', 'Yer değiştir', U[0], f]
          : ['dolu', 'Yeri dolu'];
    }
    return ['', ''];
  }
  function basla(ev) {
    if (ev.button || !ev.isPrimary || T) return;
    yut = 0;
    const b = ev.target.closest('[data-tak],[data-cik]');
    if (!b || b.disabled) return;
    T = {
      b,
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      n: b.dataset.tak || b.dataset.cik,
      takili: !!b.dataset.cik,
      dokun: ev.pointerType === 'touch',
    };
    // parmakla: kısa bir basılı tutuş eşyayı kaldırır, hemen kaydırmak listeyi kaydırır
    if (T.dokun) {
      const t = T;
      t.sx = t.x;
      t.sy = t.y;
      t.b.classList.add('tutuyor');
      t.tut = setTimeout(() => {
        t.b.classList.remove('tutuyor');
        if (T === t && !t.g && kaldir()) {
          navigator.vibrate?.(15);
          goster();
        }
      }, 260);
    }
  }
  function kaldir() {
    if (!izin()) {
      T = null;
      yut = 1;
      return false;
    }
    const p = pencere(),
      g = (T.g = document.createElement('div'));
    g.className = 'dtut';
    g.innerHTML = `${esyaCiz(T.n)}<span><b>${T.n}</b><em></em></span>`;
    p.append(g);
    p.classList.add('tasiyor');
    T.b.classList.add('kalkti');
    try {
      T.b.setPointerCapture(T.id);
    } catch (e) {}
    if (T.takili) p.querySelector('.dheybe').classList.add('acikyer');
    else
      p.querySelectorAll('.dyer').forEach(e =>
        e.classList.add(e.dataset.yer !== yeri(T.n) ? 'sonuk' : e.dataset.ust ? 'degisir' : 'acikyer'),
      );
    ses('tik');
    T.saat = requestAnimationFrame(kaydir);
    return true;
  }
  function yurut(ev) {
    if (!T || ev.pointerId !== T.id) return;
    const dx = ev.clientX - T.x,
      dy = ev.clientY - T.y;
    if (!T.g) {
      if (Math.hypot(dx, dy) < (T.dokun ? 10 : 6)) return;
      T.b.classList.remove('tutuyor');
      if (T.dokun && Math.abs(dy) > Math.abs(dx)) {
        clearTimeout(T.tut);
        T = null;
        return;
      }
      clearTimeout(T.tut);
      if (!kaldir()) return;
    }
    T.sx = ev.clientX;
    T.sy = ev.clientY;
    goster();
  }
  function goster() {
    const q = hedefNe(T.sx, T.sy),
      y = yeri(T.n),
      ox = T.dokun ? -Math.min(90, T.sx - 12) : 12,
      oy = T.dokun ? -62 : 10;
    T.g.style.transform = `translate(${Math.max(8, T.sx + ox)}px,${Math.max(8, T.sy + oy)}px)`;
    T.g.dataset.is = q[0];
    T.g.querySelector('em').textContent =
      q[1] || (T.takili ? 'Heybeye sürükle' : YERLER[y][0] + (dolu(y) ? ' yer dolu' : ' yer boş'));
    if (T.isik !== q[3]) {
      T.isik?.classList.remove('ustunde');
      q[3]?.classList.add('ustunde');
      T.isik = q[3];
    }
  }
  // Kenara yaklaşınca pencere kendi kayar (90/120 Hz ekranlarda sabit hız için zaman farkıyla)
  function kaydir(z) {
    if (!T?.g) return;
    const dt = T.kz ? Math.min(48, z - T.kz) : 16;
    T.kz = z;
    const k = pencere().querySelector('.dkutu'),
      r = k.getBoundingClientRect(),
      hiz = (460 * dt) / 1000,
      v = T.sy < r.top + 48 ? -hiz : T.sy > r.bottom - 48 ? hiz : 0;
    if (v) {
      const o = k.scrollTop;
      k.scrollTop += v;
      if (o !== k.scrollTop) goster();
    }
    T.saat = requestAnimationFrame(kaydir);
  }
  function birak() {
    const t = T;
    T = null;
    clearTimeout(t?.tut);
    t?.b?.classList.remove('tutuyor');
    if (!t?.g) return;
    cancelAnimationFrame(t.saat);
    yut = 1;
    setTimeout(() => (yut = 0), 300);
    t.g.remove();
    const p = pencere();
    p.classList.remove('tasiyor');
    t.b.classList.remove('kalkti');
    p.querySelectorAll('.sonuk,.degisir,.acikyer,.ustunde').forEach(e =>
      e.classList.remove('sonuk', 'degisir', 'acikyer', 'ustunde'),
    );
  }
  function bitir(ev) {
    if (!T || ev.pointerId !== T.id) return;
    if (!T.g) {
      clearTimeout(T.tut);
      T = null;
      return;
    }
    T.sx = ev.clientX;
    T.sy = ev.clientY;
    const q = hedefNe(T.sx, T.sy),
      n = T.n;
    birak();
    if (q[0] && !izin()) return;
    if (q[0] === 'koy') koy(n, q[2]);
    else if (q[0] === 'cikar') cikar(n);
    else if (q[0] === 'dolu') yerYok(n);
    else if (q[0] === 'sinir')
      soyle(`Yalınayak çilesindesin: en fazla ${window.MIRAS?.maxTak(O.S) || 3} eşya takabilirsin. Önce birini çıkar.`);
    else if (q[0] === 'yanlis') soyle(`${n} ${KIME[yeri(n)]} takılır, ${KIME[q[2]]} değil.`);
  }
  const o = pencere();
  o.addEventListener('pointerdown', basla);
  addEventListener('pointermove', yurut);
  addEventListener('pointerup', bitir);
  addEventListener(
    'touchmove',
    ev => {
      if (T?.g) ev.preventDefault();
    },
    { passive: false },
  );
  o.addEventListener('contextmenu', ev => {
    if (ev.target.closest('[data-tak],[data-cik]')) ev.preventDefault();
  });
  addEventListener('pointercancel', ev => {
    if (T && ev.pointerId === T.id) birak();
  });
  addEventListener('blur', birak);
  // Sürükleme bitince gelen tıklama eşyayı yeniden takıp çıkarmasın, pencereyi kapatmasın
  o.addEventListener(
    'click',
    ev => {
      if (yut) {
        yut = 0;
        ev.stopImmediatePropagation();
        ev.preventDefault();
      }
    },
    true,
  );
  // Esc önce taşınan eşyayı bıraktırır, taşınan yoksa pencere kapanır
  const vazgec = () => {
    if (!T?.g) return false;
    birak();
    return true;
  };
  return { ciz: pencereCiz, bas, vazgec };
};
