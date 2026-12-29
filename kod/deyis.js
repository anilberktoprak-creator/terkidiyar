// DEYİŞ: yolda kulağında kalan dizeler. Üçü yan yana gelince, dördüncüde kendi adınla, bir deyiş olur.
// Dizeler oyunun kendi sözüdür, sekiz hecelidir. [konu, ayak, dize]
{
  const KONU = {
    kavga: ['Kavga', '#c22f25', 'Halkı coşturur'],
    sir: ['Sır', '#3a4f8c', 'Şüpheyi dağıtır'],
    ask: ['Aşk', '#b8741a', 'Hâl verir'],
    sofra: ['Sofra', '#2f7a4a', 'Rızık getirir'],
    tas: ['Taşlama', '#7a3a86', 'Halk güler, devlet kızar'],
  };
  const AYAK = { ar: '-ar', an: '-an', ez: '-ez', im: '-im' };
  const D = [
    ['kavga', 'ar', 'Kadıya sığmaz bu dağlar'],
    ['kavga', 'ar', 'Zalimin tahtı çatırdar'],
    ['kavga', 'an', 'Kalktı göçtü koca meydan'],
    ['kavga', 'an', 'Nefir çaldı, uyan ey can'],
    ['kavga', 'ez', 'Baş verir de boyun eğmez'],
    ['kavga', 'ez', 'Yol yürür de ferman bilmez'],
    ['kavga', 'im', 'Dağlar benim, yol da benim'],
    ['kavga', 'im', 'Kırdım zinciri, gelirim'],
    ['sir', 'ar', 'Bir sır saklar eski duvar'],
    ['sir', 'ar', 'Harf içinde bir deniz var'],
    ['sir', 'an', 'Adım sorma, yok bir nişan'],
    ['sir', 'an', 'Görünmeden geçer kervan'],
    ['sir', 'ez', 'Bilen söylemez, el bilmez'],
    ['sir', 'ez', 'Bu kapıdan gölge geçmez'],
    ['sir', 'im', 'Sis içinde yürür izim'],
    ['sir', 'im', 'Kimse bilmez, kimdir ismim'],
    ['ask', 'ar', 'Döndüm, döndü bütün yollar'],
    ['ask', 'ar', 'Gönül bir kuş, yâre uçar'],
    ['ask', 'an', 'Bir yudumla dolar cihan'],
    ['ask', 'an', 'Yandı gönül, tüter duman'],
    ['ask', 'ez', 'Aşk ateşi sönmek bilmez'],
    ['ask', 'ez', 'Dost yüzünü gören ölmez'],
    ['ask', 'im', 'Bir od düştü, yanar içim'],
    ['ask', 'im', 'Yâr yüzünde gördüm yerim'],
    ['sofra', 'ar', 'Bir lokmada kırk el de var'],
    ['sofra', 'ar', 'Kazan kaynar, sofra kaynar'],
    ['sofra', 'an', 'Bölündükçe çoğalır nan'],
    ['sofra', 'an', 'Buyur otur, aç gelen can'],
    ['sofra', 'ez', 'Paylaşılan ekmek bitmez'],
    ['sofra', 'ez', 'Bu sofradan aç gidilmez'],
    ['sofra', 'im', 'Yarım ekmek, bütün evim'],
    ['sofra', 'im', 'Kapım açık, gel kardeşim'],
    ['tas', 'ar', 'Kadı efendi uyuklar'],
    ['tas', 'ar', 'Bey dediğin ekmek çalar'],
    ['tas', 'an', 'Eminin defteri yalan'],
    ['tas', 'an', 'Kavuk büyük, içi saman'],
    ['tas', 'ez', 'Kavuk verir, akıl vermez'],
    ['tas', 'ez', 'Sofu yutar, haram demez'],
    ['tas', 'im', 'Eşek güler, ben neyleyim'],
    ['tas', 'im', 'Sakalın var, keçi derim'],
  ];
  const EN = 9,
    hece = s => (s.toLocaleLowerCase('tr').match(/[aeıioöuüâîû]/g) || []).length;
  // son dize: adın kaç heceyse gerisi sekize tamamlar
  const SON = {
    ar: { 6: 'der ki daha yol var', 5: 'der ki bir yol var', 4: 'der, bir yol var', 3: 'der, yol var' },
    an: { 6: 'der ki yoldur vatan', 5: 'der ki gel ey can', 4: 'der, gel ey can', 3: 'der, gel can' },
    ez: { 6: 'der ki bu yol bitmez', 5: 'der ki yol bitmez', 4: 'der, yol bitmez', 3: 'der, bitmez' },
    im: { 6: 'der ki yoldur evim', 5: 'der ki yol benim', 4: 'der, yol benim', 3: 'der, benim' },
  };
  const mahlas = (ad, ayak) => {
    let a = ad.trim();
    if (hece(a) > 5) a = a.split(/\s+/).pop();
    if (hece(a) < 2 || hece(a) > 5) a = 'Derviş';
    return a + ' ' + SON[ayak][8 - hece(a)];
  };
  // ne getirir: üç dizenin konusuna, ayağına ve söylendiği yere bakar
  function etki(L, yer) {
    const n = {},
      e = {},
      ek = (a, v) => {
        if (v) e[a] = (e[a] || 0) + v;
      };
    for (const i of L) n[D[i][0]] = (n[D[i][0]] || 0) + 1;
    if (n.kavga) {
      ek('is', n.kavga);
      if (n.kavga > 1) {
        ek('y', 1);
        ek('s', 1);
      }
    }
    if (n.sir) {
      ek('s', -n.sir);
      if (n.sir > 2) ek('n', 1);
    }
    if (n.ask) ek('h', n.ask);
    if (n.sofra) {
      ek('r', n.sofra);
      if (n.sofra > 1) ek('G', 1);
    }
    if (n.tas) {
      ek('G', n.tas > 1 ? 2 : 1);
      ek('k', 1);
      if (n.tas > 1) ek('s', 1);
      if (['kasaba', 'kadi'].includes(yer)) ek('s', 1);
    }
    if (uyak(L)) {
      ek('n', 1);
      ek('fz', 3);
    }
    for (const a in e) if (!e[a]) delete e[a];
    return e;
  }
  const uyak = L => L.length === 3 && L.every(i => D[i][1] === D[L[0]][1]);
  // kulağında kalan dize: karşılaşma neyse dize de ondan olur
  function sec(elde, k, e, ton) {
    const w = { kavga: 1, sir: 1, ask: 1, sofra: 1, tas: 1 };
    if (e.g > 0 || e.is > 0) w.kavga += 4;
    if (e.n > 0 || e.s < 0) w.sir += 3;
    if (e.h > 0 || e.t > 0 || k.pir) w.ask += 3;
    if (e.o > 0 || e.r > 0 || e.y > 0) w.sofra += 4;
    if (ton === 'deli' || ton === 'galip' || e.k > 0) w.tas += 3;
    const L = D.map((q, i) => i).filter(i => !elde.includes(i));
    if (!L.length) return -1;
    let t = L.reduce((a, i) => a + w[D[i][0]], 0) * Math.random();
    for (const i of L) if ((t -= w[D[i][0]]) <= 0) return i;
    return L[0];
  }
  // dizenin ateşe yaptığı: -1 yumuşatır, 1 kızdırır
  const ton = i => ({ sofra: -1, ask: -1, kavga: 1, tas: 1 })[D[i][0]] || 0;
  // ara bulurken yanan ateş: seçilen dizeye göre altına ya da kızıla döner, iki yoldaş da ona göre durur
  const atesCiz = (L, once, yuz) => {
    const n = L.reduce((t, i) => t + ton(i), 0),
      t = Math.sign(n),
      y = L.length > once ? ton(L[L.length - 1]) : 0;
    return `<div class="dyates ${['yumusak', 'orta', 'kizgin'][t + 1]} ${y ? (y > 0 ? 'kivilcim' : 'parilti') : ''}" style="--b:${(1 + Math.abs(n) * 0.09).toFixed(2)}" role="img" aria-label="${['Ateş altın rengi, ortam yumuşuyor', 'Ateş kendi halinde', 'Ateş kızıl, ortam geriliyor'][t + 1]}"><span class="yz sol">${yuz[0]}</span><svg viewBox="-150 -118 300 132" aria-hidden="true"><ellipse class="is" cy="-30" rx="140" ry="62"/><path d="M-40 6L40-8M40 6L-40-8" stroke="#2a1a18" stroke-width="16" stroke-linecap="round"/><path d="M-40 6L40-8M40 6L-40-8" stroke="#7a4a30" stroke-width="10" stroke-linecap="round"/><g class="al"><path class="a1" d="M-34-4Q-46-44-14-66-14-48-4-50-10-84 14-106 12-76 28-62 34-56 32-46 40-24 32-4z"/><path class="a2" d="M-22-4Q-30-34-8-48-6-34 2-36 0-58 12-72 14-48 22-36 28-18 20-4z"/><path class="a3" d="M-10-4Q-14-22 0-36 12-20 10-4z"/></g>${Array.from({ length: 10 }, (_, i) => `<circle class="kv" style="--x:${(i - 4.5) * 24}px;--y:${-60 - ((i * 37) % 50)}px;animation-delay:${(i % 4) * 0.05}s" cy="-50" r="${3 + (i % 3)}"/>`).join('')}</svg><span class="yz sag">${yuz[1]}</span></div>`;
  };
  // aynı ayaktaki dizelerin son sözü altın çizgiyle bağlanır
  const uyakli = (L, j) => {
    const s = D[L[j]][2];
    if (!L.some((i, q) => q !== j && D[i][1] === D[L[j]][1])) return s;
    const k = s.lastIndexOf(' ') + 1;
    return `${s.slice(0, k)}<u class="uy">${s.slice(k)}</u>`;
  };
  const etiket = i => `<em style="--kr:${KONU[D[i][0]][1]}">${KONU[D[i][0]][0]}</em><u>${AYAK[D[i][1]]}</u>`;
  const kutu = i =>
    D[i]
      ? `<div class="dizek"><small>Kulağında bir dize kaldı</small><b>“${D[i][2]}”</b><span>${etiket(i)}</span></div>`
      : '';
  // PENCERE. O: {ad, elde, yer, yaz(etki), eski, soyle(L, dört dize)}
  function ac(O) {
    if (document.getElementById('deyis')) return;
    let L = [],
      once = 0;
    const w = document.createElement('div');
    w.id = 'deyis';
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-modal', 'true');
    w.setAttribute('aria-label', 'Deyiş kur');
    document.body.append(w);
    const donus = document.activeElement;
    const kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const ciz = odak => {
      const tam = L.length === 3,
        ay = L.length ? D[L[L.length - 1]][1] : '',
        e = tam ? (O.ne ? O.ne(L) : O.yaz(etki(L, O.yer))) : '';
      w.innerHTML = `<div class="dykutu"><h2>${O.b || 'Deyiş kur'}</h2><p>${O.x ? O.x + ' ' : ''}Kulağında kalan dizelerden üçünü sırayla seç. Son dizeye adını koyarsın. Söylenen dize halkın olur, sende kalmaz.</p><div class="dyic ${O.yuz ? 'atesli' : ''}">${O.yuz ? atesCiz(L, once, O.yuz) : ''}<div class="dyliste">${O.elde.map(i => `<button data-dz="${i}" aria-pressed="${L.includes(i)}" ${!L.includes(i) && tam ? 'disabled' : ''} title="${KONU[D[i][0]][2]}">${L.includes(i) ? `<i>${L.indexOf(i) + 1}</i>` : ''}<b>${D[i][2]}</b><span>${etiket(i)}</span></button>`).join('')}</div><div class="dysag"><ol>${[0, 1, 2].map(j => `<li class="${L[j] === undefined ? 'bos' : ''}">${L[j] === undefined ? '…' : O.yuz ? uyakli(L, j) : D[L[j]][2]}</li>`).join('')}<li class="${tam ? 'ben' : 'bos'}">${tam ? kac(mahlas(O.ad, ay)) : '…'}</li></ol><div class="dyne" role="status">${
        tam
          ? `<b>${kac(e)}</b>${uyak(L) ? '<span class="dyuyak">Uyak tuttu: üç dize aynı ayakta.</span>' : O.ne ? '<span>Sofra ve aşk dizesi yumuşatır, kavga ve taşlama kızdırır. Üç dizenin ayağı aynıysa iş kolaylaşır.</span>' : '<span>Üç dizenin ayağı aynı olsaydı Nefes ve Feyz de gelirdi.</span>'}`
          : Object.values(KONU)
              .map(k => `<span><em style="--kr:${k[1]}">${k[0]}</em> ${k[2]}</span>`)
              .join('')
      }</div></div></div><div class="dyalt"><button class="yan" data-kapat="1">Vazgeç</button><button class="ana" data-soyle="1" ${tam ? '' : 'disabled'}>${tam && O.dugme ? O.dugme(L) : 'Söyle'}</button></div></div>`;
      (
        (odak !== undefined && w.querySelector(`[data-dz="${odak}"]:not(:disabled)`)) ||
        w.querySelector(tam ? '[data-soyle]' : '[data-dz]:not(:disabled)')
      )?.focus({ preventScroll: true });
    };
    const kapat = () => {
      w.remove();
      removeEventListener('keydown', tus, true);
      donus?.isConnected && donus.focus?.({ preventScroll: true });
    };
    const tus = ev => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        kapat();
      } else if (ev.key === 'Tab') {
        const B = [...w.querySelectorAll('button:not(:disabled)')],
          i = B.indexOf(document.activeElement);
        ev.preventDefault();
        B[(i + (ev.shiftKey ? -1 : 1) + B.length) % B.length]?.focus();
      }
    };
    w.addEventListener('click', ev => {
      const b = ev.target.closest('button');
      if (ev.target === w || b?.dataset.kapat) return kapat();
      if (!b || b.disabled) return;
      if (b.dataset.soyle) {
        const M = L,
          d = [...M.map(i => D[i][2]), mahlas(O.ad, D[M[2]][1])];
        kapat();
        O.soyle(M, d);
        return;
      }
      const i = +b.dataset.dz;
      once = L.length;
      L = L.includes(i) ? L.filter(q => q !== i) : [...L, i];
      window.SES?.efekt('tik');
      ciz(i);
    });
    addEventListener('keydown', tus, true);
    ciz();
  }
  // SÖYLEYİŞ: sahne büyür, dizeler bir bir belirir, bağlama eşlik eder
  function soyle(d, L, son) {
    const n = {};
    for (const i of L) n[D[i][0]] = (n[D[i][0]] || 0) + 1;
    const as = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    if (window.AZ || !window.BUYUK?.olur() || !window.BUYUK.ac({ sure: 6600, son })) {
      window.SES?.deyis();
      return son();
    }
    const o = document.getElementById('orta'),
      e = document.createElement('div');
    e.className = 'dysoz';
    d.forEach((s, i) => {
      const p = document.createElement('p');
      p.textContent = s;
      p.style.animationDelay = 0.5 + i * 1.25 + 's';
      e.append(p);
    });
    o.append(e);
    window.SES?.kis(0.2);
    window.SES?.deyis();
    const K = window.KUKLA?.D();
    K?.birak().oyna('soyle').oyna('kalp', 2.6).oyna('soyle', 4);
    for (const a of window.KADRO?.L.values() || [])
      if (!a.giden) a.k.oyna({ kavga: 'cosku', tas: 'gul', sofra: 'kalp' }[as] || 'dusun', 2.4);
    const bak = setInterval(() => {
      if (window.BUYUK.acikMi()) return;
      clearInterval(bak);
      e.remove();
      window.SES?.kis(1);
    }, 120);
  }
  window.DEYIS = { D, KONU, AYAK, EN, hece, mahlas, etki, uyak, ton, sec, kutu, ac, soyle };
}
