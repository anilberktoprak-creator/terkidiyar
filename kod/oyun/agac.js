// AGAC: ağaç ekranı ve dal açma
// AĞAÇ EKRANI
let agSec = '',
  agSek = 'oz';
// İki sekme: dervişin kendi ağacı ve ortak Yol ağacı. Kök ikisinde de durur. Eğitimde yalnız ortak ağaç görünür
const agOz = () => agSek === 'oz' && !asil,
  agIdler = () => (agOz() ? [...OZAGAC.idler(S.tip), 'kok'] : Object.keys(AGAC)),
  agResim = (ek = '') => RESIM(`agac${agOz() ? '_' + S.tip : ''}${ek}`);
function agSekme(s) {
  if (agOynuyor || agSek === s) return;
  agSek = s;
  agSec = agIdler().find(dalAcik) || agIdler()[0];
  ses('tik');
  agacCiz();
}
let agOdak = null;
function agacAc(id) {
  if (S.f === 'yeni' || yuruyor || agOynuyor) return;
  if (!agIdler().includes(id || agSec)) agSec = agIdler().find(dalAcik) || agIdler()[0];
  else if (id) agSec = id;
  const o = $('agac');
  if (o.hidden) agOdak = document.activeElement;
  o.hidden = false;
  agacCiz();
  const y = o.querySelector('.dugum.secili') || o.querySelector('[data-kapa]');
  y?.focus({ preventScroll: true });
  if (y && EN() < 620) window.GORUN?.(y, { block: 'nearest', inline: 'center' });
}
function agacKapa() {
  const o = $('agac');
  if (o.hidden) return;
  o.hidden = true;
  agOdak?.isConnected && agOdak.focus({ preventScroll: true });
  agOdak = null;
}
let agOynuyor = 0;
// Düğüm çiçeği: kapalıyken tomurcuk, açılınca taç yapraklar yayılır
const CICEK = (n, r, ic) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<path transform="rotate(${(i * 360) / n})" d="M-${ic} -19Q-${ic + 3.5}-${r - 7} 0-${r} ${ic + 3.5}-${r - 7} ${ic} -19z"/>`,
    ).join(''),
  dugumSvg = id => {
    const m = meyve(id) || AGAC[id][3] === 'tac';
    return `<svg class="dsv" viewBox="-40 -40 80 80" aria-hidden="true"><g class="tacy" fill="var(--a)" stroke="#2a1a18" stroke-width="1.700" stroke-linejoin="round">${CICEK(m ? 14 : CIFT[id] ? 8 : 10, m ? 39 : 36, m ? 4 : 5)}</g><circle class="hal" r="25"/><circle class="yuv" r="22.500"/><svg class="smg" x="-17.500" y="-17.500" width="35" height="35" viewBox="0 0 48 48"><g stroke="#2a1a18" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" fill="none">${AGAC[id][8]}</g></svg></svg>`;
  };
const YARIC = id => (AGAC[id][3] === 'tac' ? 125 : meyve(id) ? 150 : id === 'kok' ? 0 : CIFT[id] ? 78 : 98),
  agDurum = id => (Y(id) ? 'acik' : dalAcik(id) ? 'hazir' : CIFT[id] && Y(CIFT[id]) ? 'kuru' : 'kapali');
function agacCiz() {
  const H = $('ag-har'),
    IDL = agIdler();
  if (!IDL.includes(agSec)) agSec = IDL.find(dalAcik) || IDL[0];
  H.style.backgroundImage = `url(${agResim()})`;
  H.classList.toggle('ozag', agOz());
  $('ag-bas').textContent = asil ? 'Yol ağacı' : 'Ağaçların';
  $('ag-acik').textContent = agOz()
    ? `Yalnız ${TIP[S.tip][0]} yürürken açılır, başka dervişin ağacı başkadır.`
    : 'Dal gövdeden uca doğru açılır. Çatalda iki tomurcuktan birini seçersin.';
  $('ag-sek').hidden = !!asil;
  $('ag-sek').innerHTML = [
    ['oz', OZAGAC.ad(S.tip)],
    ['ortak', 'Yol ağacı'],
  ]
    .map(
      ([i, ad]) =>
        `<button role="tab" data-agsek="${i}" aria-selected="${i === (agOz() ? 'oz' : 'ortak')}">${ad}</button>`,
    )
    .join('');
  const baglar = [];
  for (const id of IDL) {
    if (!AGYOL[id]) continue;
    const u = agDurum(id);
    if (u !== 'acik' && u !== 'hazir') continue;
    const pt = AGYOL[id].split(' ').map(q => q.split(',').map(Number));
    if (pt.length < 2) continue;
    const d = 'M' + pt.map(q => q.join(' ')).join('L'),
      a = AGAC[id],
      m = pt[Math.floor(pt.length * 0.72)];
    baglar.push(
      `<path d="${d}" class="${u === 'acik' ? 'bag-acik' : 'bag-hazir'}" style="--t:${DAL[a[3]][1]}"/>` +
        (u === 'acik' && m
          ? `<circle cx="${m[0]}" cy="${m[1]}" r="7" class="bag-yaprak" style="--t:${DAL[a[3]][2]}"/>`
          : ''),
    );
  }
  H.innerHTML =
    `<svg class="agys" viewBox="0 0 1500 960" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="agyg"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="agym" maskUnits="userSpaceOnUse" x="0" y="0" width="1500" height="960">${IDL.filter(
      Y,
    )
      .map(
        id =>
          `<circle data-y="${id}" cx="${AGAC[id][4] * 1.5}" cy="${AGAC[id][5] * 1.5}" r="${YARIC(id)}" fill="url(#agyg)"/>`,
      )
      .join(
        '',
      )}</mask></defs><image href="${agResim('_yesil')}" width="1500" height="960" preserveAspectRatio="none" mask="url(#agym)"/><g id="ag-bag">${baglar.join('')}</g><g id="ag-oz"></g></svg>` +
    IDL.map(id => {
      const a = AGAC[id],
        u = agDurum(id);
      return `<button class="dugum ${u} ${id === agSec ? 'secili' : ''} ${a[3]}${meyve(id) ? ' meyve' : ''}${CIFT[id] ? ' cift' : ''}" data-dal="${id}" style="left:${a[4] / 10}%;top:${a[5] / 6.4}%;--t:${DAL[a[3]][1]};--a:${DAL[a[3]][2]}" aria-label="${a[0]}, ${{ acik: 'açık', hazir: 'açılabilir', kuru: 'öteki tomurcuk açık', kapali: 'kapalı' }[u]}">${dugumSvg(id)}<b>${a[0]}</b></button>`;
    }).join('');
  const a = AGAC[agSec],
    bd = dalBedel(agSec),
    D = DAL[a[3]],
    eks = a[6].filter(i => !Y(i)).map(i => AGAC[i][0]),
    sr = a[7] && !sartVar(agSec) ? a[7][1] : '',
    yer = S.f !== 'son' && S.f !== 'bedel',
    es = CIFT[agSec],
    asi = es && Y(es);
  $('ag-bil').innerHTML =
    `<p class="agmk"><b>${S.mk}. makam</b><span class="fx"><i style="width:${(S.fx / fxUst()) * 100}%"></i></span>Feyz ${S.fx}/${fxUst()}, <b>${S.hm} Himmet</b><br>${(q => (q < PORTRE.length ? `Suretin ${SURET[q] + (S.sm || 0)}. makamda değişir` : 'Suretin çözüldü, bir ışık kaldı'))(suretUst(mkD()) + 1)}<br>${S.mk < DUSMK ? `Uyku kapısı ${DUSMK}. makamda açılır` : 'Uyku kapısı açık'}<br>${UNSOZ[un()] || `Adın ${zrl()[3] + (S.sm || 0)}. makamda duyulmaya başlar, zarlar zorlaşır`}</p><div class="agb" style="--t:${D[1]}"><i>${DALSIMGE(agSec)}</i><div><small>${D[0]}${es ? ', çatal' : meyve(agSec) ? ', dalın meyvesi' : agSec === 'kok' ? ', ' + TIP[S.tip][0] : ''}</small><h2>${a[0]}</h2></div></div><p class="agne">${a[1]}</p><p class="agsz">“${a[2]}”</p>${es && !asi && !Y(agSec) ? `<p class="agca">Çatalda iki tomurcuk var, yalnız biri açık durur. Öteki: <b>${AGAC[es][0]}</b>, ${AGAC[es][1].replace(/^[A-ZÇĞİÖŞÜ]/, x => x.toLocaleLowerCase('tr'))}.</p>` : ''}${agSec === 'kok' ? '<p class="agca">Kökteki güç dervişine göredir. Don değiştirirsen kök açık kalır, gücü yeni dervişinkine döner.</p>' : ''}${
      agSec === 'kok' && !asil && MIRAS.acikKok2()
        ? (() => {
            const oteki = S.kok2 ? KOK[S.tip] : MIRAS.kok2(S.tip),
              ucret = Y('kok') ? 1 : 0;
            return `<div class="ag-kok2"><b>İkinci kök açık (8 çerağ):</b> Öteki seçenek <b>${oteki[0]}</b> — ${oteki[1]}.<button data-kokdeg="1" ${!yer || (ucret && S.hm < ucret) ? 'disabled' : ''}>${S.kok2 ? 'Asıl köke dön' : 'İkinci köke geç'}: ${oteki[0]}${ucret ? ' (1 Himmet)' : ' (bedelsiz)'}</button></div>`;
          })()
        : ''
    }${Y(agSec) ? '<p class="annot">Bu dal açık, gücü seninle.</p>' : eks.length || sr ? `<p class="annot kil">${eks.length ? 'Önce şunu aç: ' + eks.join(', ') + '. ' : ''}${sr ? sr + '.' : ''}</p>` : S.hm < bd ? `<p class="annot">${bd} Himmet ister. Kart oynadıkça Feyz birikir, her makam bir Himmet verir.</p>` : `${asi ? `<p class="agca">Şu an <b>${AGAC[es][0]}</b> açık. Aşılarsan o kurur, bu açılır.</p>` : ''}<button class="ana" data-dalac="${agSec}" ${yer ? '' : 'disabled'}>${asi ? 'Buraya aşıla' : agSec === 'kok' ? 'Kökü uyandır' : 'Bu dalı aç'}<small>${bd} Himmet, sende ${S.hm} var</small></button>`}<p class="agno">Feyz her olaydan gelir. Tutan zar, pir, mevsim olayı, rütbe ve biten iş daha çok verir. ${agOz() ? 'Kendi hikâyelerinin her bölümü de bir Himmet verir. Başka donda doğarsan bu ağaca verdiğin Himmet sana geri döner.' : 'Başka donda doğsan da bu ağaç seninle kalır. Himmet her dala yetmez, yolunu seç.'}</p>`;
}
// DAL AÇILIŞI: özsu kökten yürür, tomurcuk çatlar, çevresi yeşerir, yeni açılabilenler uyanır
const AZbekle = ms => new Promise(r => setTimeout(r, ms));
async function agacAn(id, eski) {
  const H = $('ag-har'),
    h = H.querySelectorAll('.dugum.hazir'),
    onceki = new Set([...h].map(b => b.dataset.dal)),
    bit = () => {
      agSec = id;
      agacCiz();
    };
  ses('tik');
  if (AZ || $('agac').hidden || !H.querySelector('.agys')) {
    bit();
    ses('tuttu');
    return;
  }
  agOynuyor = 1;
  H.classList.add('oynuyor');
  const d = H.querySelector(`[data-dal="${id}"]`),
    pt = AGYOL[id].split(' ').map(q => q.split(',').map(Number)),
    oz = $('ag-oz');
  $('ag-bil').querySelector('.ana')?.setAttribute('disabled', '');
  try {
    if (EN() < 960) window.GORUN?.(d, { block: 'center', inline: 'center', smooth: 1 });
    if (eski) {
      const y = H.querySelector(`[data-y="${eski}"]`),
        e = H.querySelector(`[data-dal="${eski}"]`);
      e.classList.remove('acik');
      e.classList.add('kuru', 'solan');
      y && canlaR(y, +y.getAttribute('r'), 0, 600);
      await AZbekle(420);
    }
    const yol = 'M' + pt.map(q => q.join(' ')).join('L');
    oz.innerHTML = `<path d="${yol}" class="oz1"/><path d="${yol}" class="oz2"/><g class="ozb"><circle r="24" fill="#ffe08a" opacity=".45"/><circle r="12" fill="#fff8dc"/></g>`;
    const p = oz.querySelector('.oz1'),
      L = p.getTotalLength(),
      bas = oz.querySelector('.ozb'),
      sure = Math.max(620, Math.min(1500, L * 1.15));
    ses('cerag');
    for (const x of oz.querySelectorAll('path')) {
      x.style.strokeDasharray = L;
      x.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
        duration: sure,
        easing: 'cubic-bezier(.45,.05,.4,1)',
        fill: 'both',
      });
    }
    await new Promise(r => {
      const t0 = performance.now(),
        k = t => {
          const u = Math.min(1, (t - t0) / sure),
            v = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u),
            q = p.getPointAtLength(L * v);
          bas.setAttribute('transform', `translate(${q.x} ${q.y})`);
          if (u < 1 && bas.isConnected && !document.hidden) requestAnimationFrame(k);
          else r();
        };
      requestAnimationFrame(k);
      setTimeout(r, sure + 300);
    });
    bas.remove();
    d.className = d.className.replace(/hazir|kuru|kapali/, 'acik') + ' patla';
    ses(id === 'kok' || meyve(id) || AGAC[id][3] === 'tac' ? 'pir' : 'tuttu');
    const m = H.querySelector('mask'),
      c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', AGAC[id][4] * 1.5);
    c.setAttribute('cy', AGAC[id][5] * 1.5);
    c.setAttribute('fill', 'url(#agyg)');
    c.setAttribute('r', 0);
    m.append(c);
    canlaR(c, 0, YARIC(id), 1000);
    const [x, y] = CANLI.orta(d);
    CANLI.kivilcim(x, y, 26, 240);
    yaprakSac(H, d, DAL[AGAC[id][3]], meyve(id) ? 22 : 14);
    oz.querySelectorAll('path').forEach(q =>
      q.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 250, fill: 'both' }),
    );
    await AZbekle(1050);
  } finally {
    agOynuyor = 0;
    H.classList.remove('oynuyor');
    bit();
  }
  const yeni = [...H.querySelectorAll('.dugum.hazir')].filter(b => !onceki.has(b.dataset.dal));
  yeni.forEach((b, i) => {
    b.style.animationDelay = i * 0.12 + 's';
    b.classList.add('uyan');
  });
  if (yeni.length) ses('kart');
  $('ag-bil').querySelector('.agb')?.classList.add('agyan');
}
function canlaR(c, a, b, ms) {
  const t0 = performance.now();
  (function k(t) {
    const u = Math.min(1, Math.max(0, (t - t0) / ms)),
      v = 1 - Math.pow(1 - u, 3);
    c.setAttribute('r', (a + (b - a) * v).toFixed(1));
    if (u < 1 && c.isConnected) requestAnimationFrame(k);
  })(t0);
}
function yaprakSac(H, d, D, n) {
  for (let i = 0; i < n; i++) {
    const y = document.createElement('i'),
      a = Math.random() * 6.283,
      u = 46 + Math.random() * 78,
      b = 9 + Math.random() * 9;
    y.className = 'ucy';
    y.style.cssText = `left:${d.style.left};top:${d.style.top};width:${b * 1.7}px;height:${b}px;background:${i % 3 ? D[2] : D[1]}`;
    H.append(y);
    const X = Math.cos(a) * u,
      Z = Math.sin(a) * u - 22,
      r = Math.random() * 360;
    y.animate(
      [
        { transform: `translate(-50%,-50%) rotate(${r}deg) scale(.2)`, opacity: 1 },
        {
          transform: `translate(calc(-50% + ${X}px),calc(-50% + ${Z}px)) rotate(${r + 160}deg) scale(1)`,
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: `translate(calc(-50% + ${X * 1.25}px),calc(-50% + ${Z + 95}px)) rotate(${r + 420}deg) scale(.8)`,
          opacity: 0,
        },
      ],
      { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' },
    ).onfinish = () => y.remove();
  }
}
function kokDeg() {
  if (asil || !MIRAS.acikKok2() || S.f === 'son' || S.f === 'bedel' || agOynuyor) return;
  const ucret = Y('kok') ? 1 : 0;
  if (ucret && S.hm < ucret) return;
  if (ucret) S.hm -= ucret;
  S.kok2 = S.kok2 ? 0 : 1;
  S.gun.unshift(`Kök değişti: ${AGAC.kok[0]}`);
  kayit();
  ses('pir');
  ciz();
  agacCiz();
}
function dalAc(id) {
  const es = CIFT[id],
    asi = es && Y(es) && AGAC[id][6].every(Y);
  if ((!dalAcik(id) && !asi) || S.hm < dalBedel(id) || S.f === 'son' || S.f === 'bedel' || agOynuyor) return;
  S.hm -= dalBedel(id);
  S.yt = [...S.yt.filter(x => x !== es || !asi), id];
  if (id === 'sema2' || id === 'hurufi_b') S.nf = Math.min(NFM(), S.nf + 1);
  if (id === 'sema3' && !S.p) uygula({ p: 'geyik' });
  {
    const ag = OZAGAC.hepsi.includes(id) ? OZAGAC.ad(S.tip) : 'Yol ağacı';
    S.gun.unshift(asi ? `${ag}: ${AGAC[es][0]} kurudu, ${AGAC[id][0]} açıldı` : ag + ': ' + AGAC[id][0] + ' açıldı');
  }
  S.nf = Math.min(S.nf, NFM());
  kayit();
  ciz();
  agacAn(id, asi ? es : '');
}
// Rütbe yükseldikçe yolun kendi olayları daha sık çıkar
const yolAday = () => KARTLAR.rutbe.filter(k => rut(...k.yol) && !S.gk[k.id]);
function yolKarti() {
  const t = S.rut.g + S.rut.t + S.rut.o;
  return t && yolAday().length && Math.random() < Math.min(0.38, 0.1 + 0.07 * t);
}
