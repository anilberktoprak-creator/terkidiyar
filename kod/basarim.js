// KIRK MAKAM: kırk başarım, kırk çerağ. Biri olunca çerağı yanar; yeni oyuna başlasan da sönmez
{
  const deg = o => Object.values(o || {}),
    iyi = S => S.f === 'son' && S.son && !['zindan', 'aclik', 'molla'].includes(S.son),
    gun = (S, r) => (S.gun || []).slice(0, 3).some(x => r.test(x || ''));
  // [kimlik, ad, ne yapılır, sınama(S durum, H hafıza)]
  const MAKAM = [
    [
      'Yol',
      '#c9463a',
      [
        ['ilk', 'Çehar darb', 'Dört vuruşu ol, yola çık.', S => S.f !== 'yeni'],
        ['kirk', 'Kırk konak', 'Bir oyunda kırk kez yürü.', S => S.adim >= 40],
        ['yil', 'Dört mevsim', 'Bir yılı devir, ikinci yıla gir.', S => S.yil > 1519],
        ['icazet', 'Yol icazeti', 'Üç kapıyı dolaş, Tokat’tan çıkış iznini al.', S => S.gv?.bit?.includes('muhur')],
        [
          'hakyedi',
          'Hakikat’in yedi diyarı',
          'Hakikat kapısından gir, yedi ayrı diyar gez.',
          S => S.gez?.length >= 7 && S.zrmin === 2,
        ],
        ['yedi', 'Yedi diyar', 'Yedi ayrı diyara ayak bas.', S => S.gez?.length >= 7],
        [
          'yolsoz',
          'Yedi yolun sözü',
          'Yedi ayrı diyarın ana görevini tek oyunda bitir.',
          S => (S.gv?.bit || []).filter(i => typeof GOREV !== 'undefined' && GOREV[i]?.ana).length >= 7,
        ],
        ['ad5', 'Adın duyuldu', '5. makama var.', S => S.mk >= 5],
        ['ad15', 'Saraya varan ad', '15. makama var.', S => S.mk >= 15],
        ['don', 'Don değiştirmek', 'Bir donu bırak, başka bir dervişle yeniden doğ.', S => S.don >= 1],
      ],
    ],
    [
      'Hâl',
      '#6a4fa0',
      [
        ['dolu', 'Dolu', 'Hâlini 10’a çıkar.', S => S.h >= 10],
        ['donus', 'Dönen kalmadı', 'Semahta dördüncü dönüşü yap.', S => S.sem?.n >= 4],
        ['dustu', 'Yer ayağına küstü', 'Semahta düş. O da yoldandır.', S => gun(S, /semahta düştün/)],
        ['heyhat', 'Heyhat Sahrası', 'İlk düşünü gör.', (S, H) => H.dus.length >= 1],
        ['onikidus', 'On iki düş', 'On iki ayrı düş gör. Birden çok oyun sürebilir.', (S, H) => H.dus.length >= 12],
        ['yara', 'Yaran mübarek olsun', 'Bir yara al.', S => S.yara?.length > 0],
        ['bez', 'Bezi sıktın', 'Bir yarayı iyileştir.', S => gun(S, /^İyileşti/)],
        ['pir', 'Bir pir, bir söz', 'Yolda bir pirle karşılaş.', (S, H) => H.pir.length >= 1],
        ['onpir', 'On pirin eşiği', 'On ayrı pirle karşılaş. Birden çok oyun sürebilir.', (S, H) => H.pir.length >= 10],
        ['dal', 'Dalın meyvesi', 'Yol ağacında bir dalın ucundaki meyveye var.', S => S.yt?.some(y => /5$/.test(y))],
      ],
    ],
    [
      'Meydan',
      '#1f7a5a',
      [
        ['ortak', 'Kimsenin değil, herkesin', 'Bir toprağı ortak yer yap.', S => deg(S.mulk).includes('ortak')],
        ['sofra', 'Boydan boya sofra', 'Bir diyarda beylerin satın alabileceği toprak bırakma.', S => S.gk?.sofra > 0],
        ['tarikat', 'Tarikat kapısı', 'Hangi kapıdan girdiysen gir, yolu düşmeden bitir.', S => iyi(S)],
        ['bes', 'Beş çatı', 'Aşevi, çeşme, zaviye, ocak ve saklı ev: beşini de kur.', (S, H) => H.yapi.length >= 5],
        ['yoldas', 'Yol arkadaşı', 'Adı olan bir yoldaşı bölüğe kat.', S => S.dost?.length >= 1],
        ['uc', 'Üçler', 'Bölüğünde aynı anda üç adlı yoldaş bulunsun.', S => S.dost?.length >= 3],
        ['nefir', 'Vadiyi dolduran', 'Nefir üfle.', S => S.yapt?.includes('nefir')],
        [
          'senet',
          'Yanan senet',
          'Kılıç yolunda üçüncü rütbeye var, bir gece baskınına çık.',
          S => S.yapt?.includes('baskin'),
        ],
        [
          'rutbe',
          'Yolun başı',
          'Kılıç, Tekke ya da Ortaklık yolunda dördüncü rütbeye var.',
          S => deg(S.rut).some(v => v >= 4),
        ],
        [
          'marifet',
          'Marifet kapısı',
          'Yolu baştan sona Marifet’te ya da Hakikat’te yürü, düşmeden bitir.',
          S => iyi(S) && S.zrmin >= 1,
        ],
      ],
    ],
    [
      'Sır',
      '#c98a1e',
      [
        ['terk', 'Terk-i taht', 'İstanbul’a var, sana uzatılan tahtı alma.', S => S.f === 'son' && S.son === 'terk'],
        [
          'taht',
          'Taht dar geldi',
          'İstanbul’a var, tahta otur. Sonra ne olduğunu gör.',
          S => S.f === 'son' && S.son === 'taht',
        ],
        ['kale', 'İki uzun, bir kısa', 'Kalenin penceresinden yıldıza bak.', S => S.f === 'son' && S.son === 'zindan'],
        ['coban', 'Çobanın kepeneği', 'Bir ağacın dibinde, aç ve adsız uyu.', S => S.f === 'son' && S.son === 'aclik'],
        ['bessonu', 'Beş ayrı son', 'Yolu beş ayrı sonla bitir.', (S, H) => H.son.length >= 5],
        [
          'hakikat',
          'Hakikat kapısı',
          'Yolu baştan sona Hakikat’te yürü, düşmeden bitir.',
          S => iyi(S) && S.zrmin === 2,
        ],
        ['yedidon', 'Yedi don', 'Yedi dervişin her biriyle yolu düşmeden bitir.', (S, H) => H.tip.length >= 7],
        ['lugat', 'Lügat', 'Kalenderi sözlüğünden kırk madde oku.', (S, H) => H.soz >= 40],
        [
          'esik',
          'Eşikte oturanlar',
          'Açılış ekranındaki yedi dervişin yedisine de dokun.',
          (S, H) => H.avlu.length >= 7,
        ],
        ['esref', 'Eşref’in rızası', 'Hikâyede ya da finalde Dede’nin yanındaki sarmanı sev.', (S, H) => H.kedi],
      ],
    ],
  ];
  const SIRA =
    'ilk ortak yoldas nefir heyhat pir dolu yil yara ad5 bez tarikat esref esik sofra icazet kirk dustu uc dal marifet donus don senet rutbe lugat bes yedi onpir onikidus kale coban ad15 yolsoz bessonu taht terk yedidon hakikat hakyedi'.split(
      ' ',
    );
  const HEP = MAKAM.flatMap(([g, r, L]) => L.map(m => ({ k: m[0], ad: m[1], ne: m[2], s: m[3], r }))).sort(
      (a, b) => SIRA.indexOf(a.k) - SIRA.indexOf(b.k),
    ),
    AD = 'terkidiyar_makam',
    YOK = { a: {}, dus: [], pir: [], yapi: [], son: [], tip: [], avlu: [], soz: 0, kedi: 0, gor: 0 };
  let H = JSON.parse(JSON.stringify(YOK));
  try {
    const o = JSON.parse(localStorage.getItem(AD) || 'null');
    if (o && typeof o === 'object')
      for (const k in YOK)
        if (typeof o[k] === typeof YOK[k] && Array.isArray(o[k]) === Array.isArray(YOK[k]) && o[k] !== null)
          H[k] = o[k];
  } catch (e) {}
  const yaz = () => {
      try {
        localStorage.setItem(AD, JSON.stringify(H));
      } catch (e) {}
    },
    say = () => HEP.filter(m => H.a[m.k]).length;
  const ekle = (k, L) => {
    let d = 0;
    for (const x of L)
      if (x && !H[k].includes(x)) {
        H[k].push(x);
        d = 1;
      }
    return d;
  };
  // Her kayıtta bakılır. Eğitim kaydetmediği için burada sayılmaz
  function bak(S) {
    let d = 0;
    if (S) {
      d |= ekle(
        'dus',
        (S.dusg || []).filter(i => /^d_/.test(i)),
      );
      d |= ekle(
        'pir',
        Object.keys(S.gk || {}).filter(i => /^p_/.test(i)),
      );
      d |= ekle('yapi', deg(S.yapi));
      if (S.f === 'son' && S.son) {
        d |= ekle('son', [S.son]);
        if (iyi(S)) d |= ekle('tip', [S.tip]);
      }
    }
    const Y = HEP.filter(m => {
      if (H.a[m.k]) return 0;
      try {
        return m.s(S || {}, H);
      } catch (e) {
        return 0;
      }
    });
    for (const m of Y) H.a[m.k] = Date.now();
    if (Y.length || d) yaz();
    if (Y.length) {
      haber(Y);
      if (acik) ciz();
    }
    return Y;
  }
  // ——— çerağ çizimi ———
  const cerag = (yanar, r) =>
    `<svg class="b-cerag ${yanar ? 'yanar' : ''}" viewBox="0 0 48 56" aria-hidden="true">${yanar ? '<circle class="b-isik" cx="33" cy="20" r="19" fill="#ffb84a" opacity=".28"/><path class="b-alev" d="M33 5q9 10 6 18-2 6-6 6t-6-6q-2-7 6-18z" fill="#ff8a2a" stroke="#2a1a18" stroke-width="2"/><path class="b-alev" d="M33 14q4 6 2.500 10-1 3-2.500 3t-2.500-3Q29 20 33 14z" fill="#ffe58a"/>' : '<path d="M33 24q2 3 0 6" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'}<path d="M8 32q-6-1-6 5t8 6" fill="none" stroke="${yanar ? '#2a1a18' : 'currentColor'}" stroke-width="3.500"/><path d="M7 30h22l11-2q3 0 2 3-4 13-19 14h-3Q9 44 7 30z" fill="${yanar ? r : 'none'}" stroke="${yanar ? '#2a1a18' : 'currentColor'}" stroke-width="2.500" stroke-linejoin="round"/><path d="M17 45h10l4 7H13z" fill="${yanar ? '#e0a92e' : 'none'}" stroke="${yanar ? '#2a1a18' : 'currentColor'}" stroke-width="2.500" stroke-linejoin="round"/></svg>`;
  // ——— haber ———
  const hb = document.createElement('div');
  hb.id = 'bhaber';
  hb.setAttribute('role', 'status');
  document.body.append(hb);
  let sira = [],
    gosteren = 0;
  function haber(Y) {
    if (Y.length > 3)
      sira.push({
        ad: Y.length + ' çerağ birden yandı',
        ne: 'Kırk Makam sayfasında hepsini görebilirsin.',
        r: '#c98a1e',
      });
    else sira.push(...Y);
    if (!gosteren) {
      gosteren = 1;
      setTimeout(goster, 60);
    }
  }
  function goster() {
    // kısa sahnenin üstüne binmesin, bitmesini beklesin
    if (window.SONSAHNE?.acikMi() && document.querySelector('#sonsahne.kisa')) return void setTimeout(goster, 400);
    const m = sira.shift();
    if (!m) {
      gosteren = 0;
      hb.className = '';
      return;
    }
    gosteren = 1;
    hb.innerHTML = `${cerag(1, m.r)}<div><small>Kırk Makam, ${say()} / 40</small><b>${m.ad}</b><span>${m.ne}</span></div>`;
    hb.className = '';
    void hb.offsetWidth;
    hb.className = 'var';
    window.SES?.egil?.(0.45, 2200);
    setTimeout(() => window.SES?.efekt('cerag'), 350);
    setTimeout(() => {
      hb.className = 'git';
      setTimeout(goster, AZ ? 60 : 450);
    }, 4600);
  }
  // ——— sayfa: dört kapı, her kapıda on basamak. Hepsi tek ekrana sığar; her kapının başında bir sonrakinin ışığı, Hakikat’in başında nur ———
  const KAPI4 = [
      ['Şeriat', '#12305e', '#0c1230', '#5f8fc4'],
      ['Tarikat', '#4a2f7a', '#1a1340', '#b18ad8'],
      ['Marifet', '#a8506a', '#3a1a48', '#f0a08a'],
      ['Hakikat', '#f0b04a', '#7a2f58', '#ffe08a'],
    ],
    kapiL = k => HEP.slice(k * 10, k * 10 + 10),
    kacY = k => kapiL(k).filter(m => H.a[m.k]).length;
  const kok = document.createElement('div');
  kok.id = 'makam';
  kok.hidden = true;
  kok.setAttribute('role', 'dialog');
  kok.setAttribute('aria-modal', 'true');
  kok.setAttribute('aria-label', 'Kırk Makam');
  document.body.append(kok);
  let acik = false,
    bitince = null,
    ilkGor = 0,
    kp = 0,
    durak = 0,
    secK = '';
  const karis = (a, b, t) =>
    '#' +
    [1, 3, 5]
      .map(i =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  // Taç kapı: içinden bir sonraki kapının ışığı sızar
  const tacKapi = k => {
    const r = KAPI4[k + 1][3],
      R = KAPI4[k + 1][1];
    return `<svg class="b-tac" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><radialGradient id="tkg" cx=".5" cy=".78" r=".8"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="${r}"/><stop offset="1" stop-color="${R}"/></radialGradient></defs><g stroke="#2a1a18" stroke-width="3" stroke-linejoin="round"><path d="M78 300V52l18-14h208l18 14v248z" fill="#c9a266"/><path d="M96 300V66h208v234z" fill="#1f6a8a"/><path d="M96 66h208v22H96z" fill="#e0c48c"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${111 + i * 29.7} 70l7 7-7 7-7-7z" fill="${i % 2 ? '#b5352a' : '#1c3f70'}" stroke-width="1.800"/>`).join('')}<path d="M116 300V188q0-66 84-96 84 30 84 96v112z" fill="#e9d3a4"/><path d="M130 300V194q0-54 70-82 70 28 70 82v106z" fill="#a8743e"/><path d="M144 300V200q0-44 56-70 56 26 56 70v100z" fill="url(#tkg)"/>${[-1, 1].map(f => `<g transform="translate(200 0) scale(${f} 1)"><path d="M84 116q12-10 8-22-14 4-20 14z" fill="#e0a92e" stroke-width="2"/><path d="M122 300V20q0-14 10-22 10 8 10 22v280z" fill="#e6cf9c"/><path d="M122 24h20M122 120h20M122 210h20" stroke-width="2.500"/><path d="M56 200v100l-20 0V214q0-10-4-22z" fill="#6b4028"/><circle cx="42" cy="250" r="3.500" fill="#e0a92e" stroke-width="1.500"/></g>`).join('')}</g></svg>`;
  };
  function ciz(yon = 0) {
    const n = say(),
      L = kapiL(kp),
      y = L.filter(m => H.a[m.k]).sort((a, b) => H.a[a.k] - H.a[b.k]),
      D = [...y, ...L.filter(m => !H.a[m.k])],
      K = KAPI4[kp],
      t = window.OYUN?.durum?.().tip || 'meczup';
    if (!D.some(m => m.k === secK)) secK = (D[y.length] || D[9]).k;
    const s = D.find(m => m.k === secK);
    kok.style.setProperty('--ust', K[1]);
    kok.style.setProperty('--alt', K[2]);
    kok.dataset.k = kp;
    const cileBit = (window.MIRAS?.cileListe?.() || []).filter(q => q.bitti);
    const cileYazi = cileBit.length ? ` · ${cileBit.length}/${window.MIRAS.CILELER.length} çile mührü` : '';
    kok.innerHTML = `<div class="b-ust"><div class="b-ad"><h2>Kırk Makam</h2><p>${n === 40 ? 'Kırk çerağ da yandı.' : `${n} / 40 çerağ yandı`}${cileYazi}</p>${cileBit.length ? `<div class="b-cileler">${cileBit.map(q => `<span style="--cr:${q.r}">${q.muhur}</span>`).join('')}</div>` : ''}</div><div class="b-kapilar" role="tablist" aria-label="Dört kapı">${KAPI4.map((q, i) => `<button role="tab" data-kapi="${i}" aria-selected="${i === kp}" class="${kacY(i) === 10 ? 'dolu' : ''}" style="--r:${q[3]}"><b>${q[0]}</b><small>${kacY(i)} / 10</small></button>`).join('')}</div><button class="b-kapat">Kapat</button></div>
<div class="b-sahne"><div class="b-isin" aria-hidden="true"></div>${kp === 3 ? '<img class="b-nur" src="' + RESIM('makam_nur') + '" width="1000" height="1040" alt="Merdivenin sonunda, yüzü nurdan ibaret, dizinde Zülfikar’la oturan Hazreti Ali"><svg class="b-parla" viewBox="0 0 1000 1040" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><radialGradient id="bparla"><stop offset="0" stop-color="#fffbe6" stop-opacity=".95"/><stop offset=".3" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffc85a" stop-opacity="0"/></radialGradient><circle cx="500" cy="300" r="330" fill="url(#bparla)"/></svg>' : `<button class="b-gec" data-kapi="${kp + 1}" aria-label="${KAPI4[kp + 1][0]} kapısına geç">${tacKapi(kp)}<span>${KAPI4[kp + 1][0]} kapısı</span></button>`}</div>
<ol reversed start="${kp * 10 + 10}" class="${yon ? (yon > 0 ? 'cik' : 'in') : ''}">${D.map((m, i) => {
      const v = !!H.a[m.k],
        u = i / 9,
        z = v ? karis('#cf9f55', '#f4d68e', u) : karis(karis(K[2], '#4a4684', 0.55), K[1], u * 0.45);
      return `<li class="${v ? 'var' : ''}${v && H.a[m.k] > ilkGor ? ' taze' : ''}${m.k === secK ? ' sec' : ''}" value="${kp * 10 + i + 1}" style="--g:${100 - u * (EN() < 620 ? 10 : 20)}%;--z:${z};--u:${karis(z, '#ffffff', v ? 0.42 : 0.22)};--k:${karis(z, v ? '#8a4a1c' : '#0c0a24', v ? 0.3 : 0.4)}"><button data-mk="${m.k}" aria-pressed="${m.k === secK}"><span class="b-no" aria-hidden="true">${kp * 10 + i + 1}</span>${cerag(v, m.r)}<b>${m.ad}</b><span class="b-ne">${m.ne}</span>${v ? '<i class="b-gizli">Yandı</i>' : ''}</button>${i === y.length - 1 && kp === durak ? `<svg class="b-derv" viewBox="40 -70 260 690" aria-hidden="true">${dervisSvg(t).replace(/ id="kol"/, '')}</svg>` : ''}</li>`;
    })
      .reverse()
      .join('')}</ol>
<div class="b-bil" aria-live="polite">${cerag(!!H.a[s.k], s.r)}<p><b>${s.ad}</b>${s.ne}</p></div>`;
  }
  const gecK = (k, od = 1) => {
    if (k < 0 || k > 3 || k === kp) return;
    const y = k - kp;
    kp = k;
    secK = '';
    ciz(y);
    window.SES?.efekt('kart');
    if (od) kok.querySelector(`.b-kapilar [data-kapi="${k}"]`).focus({ preventScroll: true });
  };
  function kapat() {
    if (!acik) return;
    acik = false;
    kok.hidden = true;
    kok.innerHTML = '';
    document.getElementById('giris').inert = false;
    bitince?.();
    document.querySelector('#liste [data-m=basarim]')?.focus({ preventScroll: true });
  }
  kok.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.classList.contains('b-kapat')) {
      window.SES?.efekt('tik');
      kapat();
    } else if (b.dataset.kapi) gecK(+b.dataset.kapi);
    else if (b.dataset.mk) {
      secK = b.dataset.mk;
      ciz();
      kok.querySelector(`[data-mk="${secK}"]`).focus({ preventScroll: true });
    }
  });
  let bx = null;
  kok.addEventListener('pointerdown', ev => {
    bx = [ev.clientX, ev.clientY];
  });
  kok.addEventListener('pointerup', ev => {
    if (!bx) return;
    const x = ev.clientX - bx[0],
      y = ev.clientY - bx[1];
    bx = null;
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.8) gecK(kp + (x < 0 ? 1 : -1), 0);
  });
  addEventListener(
    'keydown',
    ev => {
      if (!acik) return;
      if (ev.key === 'Tab') {
        const L = [...kok.querySelectorAll('button')],
          i = L.indexOf(document.activeElement);
        ev.preventDefault();
        L[(i + (ev.shiftKey ? -1 : 1) + L.length) % L.length].focus();
      } else if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
        ev.preventDefault();
        gecK(kp + (ev.key === 'ArrowRight' ? 1 : -1));
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        kapat();
      }
    },
    true,
  );
  window.BASARIM = {
    birles: o => {
      for (const q in YOK)
        if (Array.isArray(YOK[q])) {
          if (Array.isArray(o[q]))
            ekle(
              q,
              o[q].filter(x => typeof x === 'string'),
            );
        } else if (q === 'a') {
          for (const m of HEP) if (+o.a?.[m.k]) H.a[m.k] = Math.min(H.a[m.k] || Infinity, +o.a[m.k]);
        } else H[q] = Math.max(H[q], +o[q] || 0);
      yaz();
    },
    HEP,
    bak,
    say,
    acikMi: () => acik,
    hafiza: () => H,
    ac(f) {
      bitince = f;
      acik = true;
      ilkGor = H.gor;
      H.gor = Date.now();
      yaz();
      {
        const o = HEP.map((m, i) => [H.a[m.k] || 0, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];
        durak = kp = o[0] ? Math.floor(o[1] / 10) : 0;
        secK = '';
      }
      ciz();
      kok.hidden = false;
      document.getElementById('giris').inert = true;
      kok.querySelector('.b-kapat').focus({ preventScroll: true });
      window.SES?.efekt('cerag');
    },
    avlu(t) {
      if (ekle('avlu', [t])) {
        yaz();
        bak();
      }
    },
    sozluk(n) {
      if (n > H.soz) {
        H.soz = n;
        yaz();
        bak();
      }
    },
    kedi() {
      if (!H.kedi) {
        H.kedi = 1;
        yaz();
        bak();
      }
    },
  };
}
