// TELEFON SÜRÜMÜ: ekranı iki hâl arasında geçirir (harita, kart), sekmeleri ve alttan açılan sayfaları yönetir
if (window.TEL) {
  const $ = i => document.getElementById(i),
    B = document.body,
    R = document.documentElement,
    S = () => OYUN.durum();
  const el = (t, o, ic = '') => {
    const e = document.createElement(t);
    Object.assign(e, o);
    e.innerHTML = ic;
    return e;
  };
  const IK = {
    harita: '<path d="M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2z" fill="none"/><path d="M8 3v15M16 6v15"/>',
    kunye: '<path d="M12 3a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4zM4 21q0-7 8-7t8 7z" fill="none"/>',
    gorev: '<path d="M5 3h14v18l-3-2-4 2-4-2-3 2z" fill="none"/><path d="M12 7v5M12 15v.6"/>',
    agac: '<path d="M12 22V10M12 15l-5-4M12 13l5-4"/><circle cx="6" cy="9" r="3" fill="none"/><circle cx="18" cy="7" r="3" fill="none"/><circle cx="12" cy="6" r="3.500" fill="none"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    kitap: '<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14" fill="none"/>',
    gunce: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" fill="none"/>',
    soru: '<circle cx="12" cy="12" r="9" fill="none"/><path d="M9 9q0-3 3-3t3 3q0 2-3 3v2M12 17v.5"/>',
    ev: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="none"/>',
    buyut: '<circle cx="10" cy="10" r="6.500" fill="none"/><path d="M15 15l6 6M10 7v6M7 10h6"/>',
  };
  const im = k =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k]}</svg>`;
  // sekmeler
  const nav = el(
    'nav',
    { id: 'mnav' },
    [
      ['harita', 'Harita'],
      ['kunye', 'Künye'],
      ['gorev', 'Görevler'],
      ['agac', 'Ağaç'],
      ['menu', 'Menü'],
    ]
      .map(([k, a]) => `<button data-m="${k}">${im(k)}<span>${a}</span><b></b></button>`)
      .join(''),
  );
  B.append(nav);
  const D = k => nav.querySelector(`[data-m=${k}]`),
    perde = el('div', { id: 'perde' });
  B.append(perde);
  let sayfa = '',
    buyuk = false;
  const tit = n => {
    try {
      navigator.vibrate?.(n);
    } catch {}
  };
  function ac(k) {
    sayfa = k === sayfa ? '' : k;
    B.classList.toggle('s-kunye', sayfa === 'kunye');
    B.classList.toggle('s-menu', sayfa === 'menu');
    B.classList.toggle('sayfa-acik', !!sayfa);
    if (sayfa === 'kunye') $('kunye').scrollTop = 0;
    isaret();
  }
  const isaret = () => {
    for (const b of nav.children) b.classList.toggle('sec_', b.dataset.m === (sayfa || (buyuk ? 'harita' : '')));
  };
  function buyut(v) {
    buyuk = v;
    if (v && genel) genelle(false);
    bbYaz();
    B.classList.toggle('m-buyuk', v);
    isaret();
    if (v) requestAnimationFrame(() => ortala());
    else olc();
  }
  const cer = document.querySelector('.cerceve');
  // harita kendi kutusunda durur; mevsim, hava ve düğmeler haritayla birlikte kaymaz
  const mhar = el('div', { id: 'mharita' }),
    hust = el('div', { id: 'mhust' });
  cer.before(mhar);
  mhar.append(cer, hust);
  for (const k of ['mevsim', 'mevbil', 'hava', 'andugme']) hust.append($(k));
  // dervişi, yol seçerken de dervişle gidilebilecek durakları ortaya alır
  const yatay = matchMedia('(orientation:landscape) and (max-height:520px) and (min-width:540px)');
  const ortala = yumusak => {
      const b = $('tahta').querySelector('.kare.burada'),
        L = [...$('tahta').querySelectorAll('.kare.hedef')];
      if (b) L.push(b);
      if (!L.length) return;
      const x = L.map(e => e.offsetLeft),
        a = Math.min(...x),
        z = Math.max(...x),
        W = cer.clientWidth,
        sol = z - a < W - 60 || !b ? (a + z) / 2 : kis(b.offsetLeft, z - W / 2 + 30, a + W / 2 - 30);
      const Y = L.map(e => e.offsetTop),
        H_ = cer.clientHeight,
        ya = Math.min(...Y),
        yz = Math.max(...Y),
        ust = yz - ya < H_ - 70 || !b ? (ya + yz) / 2 : kis(b.offsetTop, yz - H_ / 2 + 35, ya + H_ / 2 - 35);
      cer.scrollTo({ left: sol - W / 2, top: ust - H_ / 2, behavior: yumusak && !window.AZ ? 'smooth' : 'auto' });
    },
    kis = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
  // yürürken harita dervişin peşinden kayar
  let izle = 0;
  const pesinden = () => {
    const g = $('tahta').querySelector('.gezgin');
    if (!g) {
      izle = 0;
      return;
    }
    const r = g.getBoundingClientRect(),
      c = cer.getBoundingClientRect(),
      d = r.left + r.width / 2 - c.left - c.width / 2;
    cer.scrollLeft += d * 0.12;
    cer.scrollTop += (r.top + r.height / 2 - c.top - c.height / 2) * 0.12;
    izle = requestAnimationFrame(pesinden);
  };
  new MutationObserver(() => {
    if (!izle && $('tahta').querySelector('.gezgin')) izle = requestAnimationFrame(pesinden);
  }).observe($('tahta'), { childList: true });
  // harita kutusunun boyu değişince derviş ortada kalsın
  new ResizeObserver(() => ortala()).observe(cer);
  let genel = false;
  const genelle = v => {
    genel = v;
    B.classList.toggle('m-genel', v);
    bbYaz();
    if (!v) ortala();
  };
  nav.addEventListener('click', ev => {
    const k = ev.target.closest('button')?.dataset.m;
    if (!k) return;
    tit(8);
    if (k === 'harita') {
      if (sayfa) ac(sayfa);
      buyut(!buyuk);
    } else if (k === 'gorev' || k === 'agac') {
      if (sayfa) ac(sayfa);
      $(k === 'gorev' ? 'gvdugme' : 'agdugme').click();
    } else ac(k);
  });
  perde.addEventListener('click', () => sayfa && ac(sayfa));
  // menü sayfası: üstteki düğmeler ve alttaki bilgiler buraya taşınır
  const H = document.querySelector('header');
  $('sozdugme').innerHTML = im('kitap') + 'Sözlük';
  $('topdugme').innerHTML = im('kunye') + 'Topluluklar';
  $('menu').innerHTML = im('ev') + 'Ana menü, kayıt ve ayarlar';
  const msay = el('div', { id: 'msay', hidden: true });
  msay.setAttribute('role', 'dialog');
  B.append(msay);
  const bilgiler = [...document.querySelectorAll('#alt details')];
  [
    [1, 'gunce'],
    [0, 'soru'],
    [2, 'gunce'],
  ].forEach(([i, ik]) => {
    const d = bilgiler[i],
      ad = d.querySelector('summary').textContent;
    const b = el('button', { className: 'mdug', type: 'button' }, im(ik) + ad);
    b.addEventListener('click', () => {
      msay.innerHTML = `<h2>${ad}</h2><button class="mkapa">Kapat</button>${d.querySelector('.altic').outerHTML.replace(/ id="[^"]*"/g, '')}`;
      msay.hidden = false;
      msay.scrollTop = 0;
    });
    H.insertBefore(b, $('menu'));
  });
  msay.addEventListener('click', ev => {
    if (ev.target.closest('.mkapa')) msay.hidden = true;
  });
  H.addEventListener('click', ev => {
    if (ev.target.closest('#sozdugme,#topdugme,#menu') && sayfa) ac(sayfa);
  });
  // üst şeritte küçük portre
  const por = el('button', { id: 'mportre' });
  por.setAttribute('aria-label', 'Künyeyi aç');
  $('panel').prepend(por);
  por.addEventListener('click', () => ac('kunye'));
  const mhey = el('div', { id: 'mheybe' });
  function kunyeDuz() {
    por.innerHTML = $('kunye').querySelector('.pcer')?.innerHTML || '';
    const h = $('olcu').querySelector('.heybe');
    if (h && !$('kunye').hidden) {
      mhey.innerHTML = [...h.querySelectorAll('span')].map(e => `<span>${e.innerHTML}</span>`).join('');
      if (mhey.parentNode !== $('kunye')) $('kunye').insertBefore(mhey, $('kunye').querySelector('.g-huy'));
    } else mhey.remove();
  }
  new MutationObserver(kunyeDuz).observe($('kunye'), { childList: true });
  new MutationObserver(() => {
    kunyeDuz();
    $('panel').classList.toggle('sade', $('olcu').querySelectorAll('[data-o]').length <= 4);
  }).observe($('olcu'), { childList: true });
  const rozet = () => {
    for (const [k, d, s] of [
      ['agac', 'agdugme', 'agsay'],
      ['gorev', 'gvdugme', 'gvsay'],
    ]) {
      D(k).hidden = $(d).hidden;
      D(k).querySelector('b').textContent = $(s).hidden ? '' : $(s).textContent;
    }
  };
  new MutationObserver(rozet).observe(H, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['hidden'],
  });
  // künyeden açılan pencereler künyeyi kapatır
  $('kunye').addEventListener('click', ev => {
    if (ev.target.closest('[data-agac],[data-es]') && sayfa) ac(sayfa);
  });
  // konakta yapılan iş haritanın önünde oynar, bitince ya da dokununca harita geri gelir
  let isS = 0;
  const isBit = () => {
      clearTimeout(isS);
      B.classList.remove('m-is');
    },
    is_ = KUKLA.is;
  KUKLA.is = (a, x) => {
    is_(a, x);
    clearTimeout(isS);
    isS = setTimeout(isBit, 4200);
  };
  // harita açıkken büyüyecek sahne önce haritanın önüne gelir, oradan büyür
  const buy = BUYUK.ac;
  BUYUK.ac = (q = {}) => {
    if (!BUYUK.acikMi() && B.classList.contains('m-harita') && BUYUK.olur()) {
      B.classList.add('m-is');
      clearTimeout(isS);
      isS = setTimeout(isBit, (q.sure || 3000) + 900);
    }
    return buy(q);
  };
  $('orta').addEventListener('click', () => B.classList.contains('m-harita') && isBit());
  // haritayı büyütme
  const bb = el('button', { id: 'mbuyut' }, im('buyut') + '<span>Küçült</span>');
  hust.append(bb);
  function bbYaz() {
    bb.lastChild.textContent = buyuk ? 'Kapat' : genel ? 'Yakınlaş' : 'Bütün harita';
  }
  bbYaz();
  bb.addEventListener('click', ev => {
    ev.stopPropagation();
    buyuk ? buyut(false) : genelle(!genel);
  });
  // Dede'nin sözü
  const dede = el('div', { id: 'mdede', hidden: true });
  dede.setAttribute('role', 'dialog');
  B.append(dede);
  let sonSoz = '';
  function dedeSoz() {
    const p = $('olay').querySelector('.ipucu'),
      t = p?.textContent || '';
    if (!t) {
      dede.hidden = true;
      return;
    }
    if (t === sonSoz) return;
    if (BUYUK.acikMi()) return void setTimeout(dedeSoz, 400);
    sonSoz = t;
    ipSil();
    dede.innerHTML = `<div class="dy" aria-hidden="true">${portreDede()}</div><p>${p.innerHTML}</p><button>Anladım</button>`;
    dede.hidden = false;
  }
  dede.addEventListener('click', () => {
    dede.hidden = true;
    tit(8);
  });
  // okunacak daha varsa haber ver
  const daha = el('div', { id: 'mdaha', hidden: true }, 'Kaydır, devamı var');
  document.querySelector('.yaprak').append(daha);
  document.querySelector('.yaprak').style.position = 'relative';
  function dahaBak() {
    const o = $('olay'),
      s = o.querySelector(':scope>.sec'),
      fazla = o.scrollHeight - o.clientHeight - o.scrollTop,
      det = 0;
    daha.hidden = !(fazla > 14) || B.classList.contains('m-yeni') || !s;
    if (!daha.hidden)
      daha.style.bottom = (B.classList.contains('m-serbest') ? 8 : s.offsetHeight * (+o.style.zoom || 1) - 6) + 'px';
  }
  $('olay').addEventListener('scroll', dahaBak, { passive: true });
  // fare olmadığı için: basılı tutunca seçimin sonucu yukarıdaki ölçülerde görünür, bırakınca seçilmez
  const ip = el('div', { id: 'mipucu', hidden: true });
  B.append(ip);
  let ipS = 0;
  const ipSil = () => {
      ip.hidden = true;
      clearTimeout(ipS);
    },
    ipGoster = (t, n = 4200) => {
      ip.textContent = t;
      ip.hidden = false;
      clearTimeout(ipS);
      ipS = setTimeout(ipSil, n);
    };
  let tutS = 0,
    tutB = null,
    yut = false;
  const olayla = (t, ad) =>
    t.dispatchEvent(new PointerEvent(ad, { bubbles: ad !== 'pointerleave', pointerType: 'mouse' }));
  function tutBit() {
    clearTimeout(tutS);
    if (tutB) {
      tutB.classList.remove('tut');
      olayla($('olay'), 'pointerleave');
      tutB = null;
      setTimeout(() => (yut = false), 350);
    }
  }
  $('olay').addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'touch') return;
    yut = false;
    const b = ev.target.closest('.sec button,.uc button,.yollar button,.kapilar button,.yapilar button');
    clearTimeout(tutS);
    if (!b || b.disabled) return;
    const x = ev.clientX,
      y = ev.clientY;
    b._xy = [x, y];
    tutS = setTimeout(() => {
      tutB = b;
      yut = true;
      b.classList.add('tut');
      tit(15);
      olayla(b, 'pointerover');
      try {
        localStorage.setItem('terkidiyar_tut', '1');
      } catch {}
    }, 340);
  });
  $('olay').addEventListener('pointermove', ev => {
    const b = ev.target.closest?.('button');
    if (!tutB && b?._xy && Math.hypot(ev.clientX - b._xy[0], ev.clientY - b._xy[1]) > 12) clearTimeout(tutS);
  });
  for (const a of ['pointerup', 'pointercancel']) addEventListener(a, tutBit);
  $('olay').addEventListener(
    'click',
    ev => {
      if (yut) {
        yut = false;
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }
    },
    true,
  );
  $('olay').addEventListener('contextmenu', ev => {
    if (ev.target.closest('button')) ev.preventDefault();
  });
  // ekranın hâli ve sığdırma
  let onceki = '';
  // içeriğin boyu yerleşimden okunur; scrollHeight giriş animasyonundaki eğik düğmeleri de sayar, hep taşmış gösterir
  // m-olc sınıfını olc() bir kez takıp bir kez çıkarır: her ölçümde takıp çıkarmak bütün sayfanın stilini baştan hesaplatır
  function boy(L) {
    let y = 0;
    for (const e of L) {
      const h = e.offsetHeight;
      if (h) y = Math.max(y, e.offsetTop + h);
    }
    return y;
  }
  // sahnenin kamerası: karede kim varsa en sağdakine kadar gösterir. Az kişi varsa resim uzar, kişiler yaklaşır
  function kamera(s, hal) {
    let x = 300;
    if (hal === 'kart' && s.f !== 'son') {
      const L = [...KADRO.L.values()].filter(a => !a.giden);
      for (const a of L) x = Math.max(x, a.hedef + (a.asil?.ana ? 150 : 90));
      if (s.p) x = Math.max(x, 480);
      if (['kart', 'sonuc', 'bedel'].includes(s.f) && $('pir').firstChild) x = Math.max(x, 800);
      B.classList.toggle(
        'm-kisi',
        L.some(a => a.asil?.ana),
      );
    } else x = 1000;
    R.style.setProperty('--kam', (460 / Math.max(470, Math.min(1000, x))).toFixed(3));
  }
  function olc() {
    const s = S(),
      f = s.f,
      hal = f === 'yeni' ? 'yeni' : ['zar', 'yol'].includes(f) ? 'harita' : 'kart',
      o = $('olay');
    for (const h of ['yeni', 'harita', 'kart']) B.classList.toggle('m-' + h, h === hal);
    B.classList.toggle('m-son', f === 'son');
    if (buyuk && hal !== 'harita') buyut(false);
    const an = f + s.kart + s.adim;
    if (an !== onceki) {
      onceki = an;
      o.scrollTop = 0;
      ipSil();
    }
    o.style.maxHeight = '';
    o.style.zoom = '';
    kamera(s, hal);
    B.classList.remove('m-ince', 'm-ince2', 'm-sozsuz', 'm-serbest', 'm-siki');
    // sığmazsa sırayla: yazı bir tık küçülür, resim incelir, satır araları ve boşluklar daralır, yazı bir tık daha küçülür. Ondan sonrası kayar; resim hiç kaybolmaz
    if (hal !== 'yeni') {
      B.classList.add('m-olc');
      const L = [...o.children].filter(e => getComputedStyle(e).position !== 'absolute'),
        tas = () => boy(L) > o.clientHeight + 3;
      if (yatay.matches && hal === 'kart') {
        // Yatayda kart çoğu zaman üç daraltmayı da ister. Önce ikisi birden denenir, yetmiyorsa üçüncüye geçilir;
        // yetiyorsa hangisinin yettiğine baştan bakılır. Sonuç tek tek denemekle aynıdır
        B.classList.add('m-ince', 'm-ince2');
        seritle();
        if (tas()) {
          B.classList.add('m-sozsuz');
          seritle();
        } else {
          B.classList.remove('m-ince', 'm-ince2');
          seritle();
          for (const c of ['m-ince', 'm-ince2'])
            if (tas()) {
              B.classList.add(c);
              seritle();
            }
        }
      }
      for (const z of yatay.matches ? [0.97, 0.94, 0.91] : [0.97, 0.94]) if (tas()) o.style.zoom = z;
      if (tas() && !yatay.matches) B.classList.add('m-ince');
      if (tas()) B.classList.add('m-siki');
      for (const z of yatay.matches ? [0.88, 0.85] : [0.91, 0.88, 0.85])
        if (tas()) {
          o.style.zoom = z;
          if (yatay.matches && hal === 'kart') seritle();
        }
      const sc = o.querySelector(':scope>.sec');
      if (tas() && sc && sc.offsetHeight > o.clientHeight * 0.62) B.classList.add('m-serbest');
      B.classList.remove('m-olc');
    }
    if (yatay.matches && hal === 'kart') seritle();
    dahaBak();
    if (hal === 'harita') ortala(1);
  }
  // yatay kartta seçim şeridi resmin altından da geçer: resmin eni ve şeridin boyu stile bildirilir
  function seritle() {
    const o = $('olay'),
      z = +o.style.zoom || 1,
      c = o.querySelector(':scope>.sec,:scope>.ana');
    // Köke yazılan her değer bütün sayfayı yeniden hesaplatır: değişmediyse yazılmaz
    for (const [ad, v] of [
      ['--resp', parseFloat(getComputedStyle(o).paddingLeft) - 14 + 'px'],
      ['--secy', (c ? c.offsetHeight * z : 0) + 'px'],
    ])
      if (R.style.getPropertyValue(ad) !== v) R.style.setProperty(ad, v);
  }
  HAREKET.sigdir = () => {
    olc();
    dedeSoz();
    tutSoyle();
  };
  addEventListener('resize', () => requestAnimationFrame(olc));
  $('olay').addEventListener('toggle', olc, true);
  document.fonts?.ready.then(olc);
  // yol seçerken büyük haritadan basılırsa harita küçülür
  $('tahta').addEventListener(
    'click',
    ev => {
      if (buyuk && ev.target.closest('.kare.hedef')) requestAnimationFrame(() => buyut(false));
    },
    true,
  );
  $('olay').addEventListener('click', ev => {
    if (ev.target.closest('button')) tit(8);
  });
  const tutSoyle = () => {
    let g;
    try {
      g = localStorage.getItem('terkidiyar_tut');
    } catch {}
    if (!g && dede.hidden && S().f === 'kart' && S().kart !== 'son' && !window.EGITIM?.acikMi() && S().adim < 6)
      ipGoster('Bir seçeneğe basılı tutarsan ne getirip ne götüreceği yukarıda görünür.');
  };
  $('olay').addEventListener('click', ev => {
    const d = $('olay').querySelector(':scope>details[data-not][open]');
    if (d && !ev.target.closest('summary')) d.open = false;
  });
  // iki parmakla harita büyür, küçülür
  {
    let d0 = 0;
    const c = document.querySelector('.cerceve'),
      ara = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    c.addEventListener(
      'touchstart',
      ev => {
        d0 = ev.touches.length === 2 ? ara(ev.touches) : 0;
      },
      { passive: true },
    );
    c.addEventListener(
      'touchmove',
      ev => {
        if (ev.touches.length !== 2) return;
        ev.preventDefault();
        const k = ara(ev.touches) / d0;
        if (k > 1.18 && genel) {
          genelle(false);
          d0 = 1e9;
        } else if (k < 0.85 && !genel && !buyuk && d0 < 1e8) {
          genelle(true);
          d0 = 0;
        }
      },
      { passive: false },
    );
  }
  // eğitim: gösterilecek yer kapalı bir sayfadaysa önce o sayfa açılır
  let egSon = '';
  window.MOBIL = {
    ac,
    buyut,
    hazirla(h) {
      if (h === egSon) return;
      egSon = h;
      const ist = /^#kunye/.test(h) ? 'kunye' : /^#(sozdugme|topdugme|calar|menu)/.test(h) ? 'menu' : '';
      if (sayfa !== ist) {
        if (ist) ac(ist);
        else ac(sayfa);
      }
      // haritadaki bir yer gösterilecekse harita büyür ve o yer ortaya gelir
      const har = /^\.(kare|ytas)/.test(h);
      if (buyuk !== har) buyut(har);
      if (har)
        for (const t of [60, 380])
          setTimeout(() => {
            const e = document.querySelector(h),
              c = cer.getBoundingClientRect(),
              r = e?.getBoundingClientRect();
            if (!r || !buyuk) return;
            cer.scrollLeft += r.left + r.width / 2 - c.left - c.width / 2;
            cer.scrollTop += r.top + r.height / 2 - c.top - c.height / 3;
          }, t);
    },
  };
  // geri tuşu ve Esc açık sayfayı kapatır
  addEventListener(
    'keydown',
    ev => {
      if (ev.key === 'Escape' && (sayfa || !msay.hidden || !dede.hidden)) {
        ev.stopImmediatePropagation();
        if (!msay.hidden) msay.hidden = true;
        else if (sayfa) ac(sayfa);
        else dede.hidden = true;
      }
    },
    true,
  );
  // ağaç ve Anadolu açılınca ilgili yer ortada dursun
  for (const [k, sec] of [
    ['agac', '[aria-label$=açılabilir]'],
    ['anadolu', '.bura'],
  ])
    new MutationObserver(() => {
      if ($(k).hidden) return;
      const a = $(k).querySelector('.ankay');
      requestAnimationFrame(() => {
        const e = a.querySelector(sec),
          r = e?.getBoundingClientRect(),
          q = a.getBoundingClientRect();
        a.scrollLeft = e
          ? a.scrollLeft + r.left + r.width / 2 - q.left - q.width / 2
          : (a.scrollWidth - a.clientWidth) / 2;
        if (e) a.scrollTop += r.top + r.height / 2 - q.top - q.height / 2;
      });
    }).observe($(k), { attributes: true, attributeFilter: ['hidden'] });
  kunyeDuz();
  rozet();
  olc();
}
