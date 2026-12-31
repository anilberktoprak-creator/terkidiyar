// MASA: haritadaki taş, mevsim, hava, mülk, ölçüler, künye
function borula() {
  const t = document.querySelector('.kare .tas');
  if (!t || AZ) return;
  t.classList.remove('uflee');
  void t.offsetWidth;
  t.classList.add('uflee');
  setTimeout(() => t.classList.remove('uflee'), 2300);
}
let tasGiyim = '';
function tasKoy(n) {
  document.querySelectorAll('.kare').forEach((q, i) => {
    const b = i === n;
    if (q.classList.contains('burada') !== b) {
      q.classList.toggle('burada', b);
      q.querySelector('.tas')?.remove();
      if (b) q.insertAdjacentHTML('beforeend', TAS());
      tasGiyim = '' + S.tk;
    } else if (b && tasGiyim !== '' + S.tk) {
      q.querySelector('.tas')?.remove();
      q.insertAdjacentHTML('beforeend', TAS());
      tasGiyim = '' + S.tk;
    }
  });
  HAREKET.tasBoy();
}
const BEY = SG.BEY,
  ORTAK = SG.ORTAK;
function mevsimCiz(yeni) {
  const t = $('tahta'),
    m = yeni || S.ruya ? '' : S.d;
  t.dataset.mv = m;
  $('orta').dataset.mv = m;
  HAREKET.haritaKoy(S.bol in BOLGE ? S.bol : 'tokat', S.ruya || yeni ? +t.dataset.sm || 0 : (t.dataset.sm = S.d));
  document.querySelectorAll('.kare').forEach((k, i) => {
    const v = yeni ? '' : karda(i) ? 'kar' : yayla(i) && S.yayl?.[i] !== S.yil ? 'yayla' : '';
    if ((k.dataset.kr || '') !== v) {
      k.dataset.kr = v;
      k.querySelector('.krs')?.remove();
      if (v) k.insertAdjacentHTML('beforeend', v === 'kar' ? SG.KAR : SG.YAYLA);
    }
    if (v) k.ariaLabel += v === 'kar' ? ', kar altında' : ', yayla açık';
  });
}
const havaSatir = () => {
  const t = havaT();
  return t
    ? `<p class="havas">${HAVA.simge(t, S.d === 1)}<span><b>${havaAd(t)}, ${S.hv.n} yürüyüş daha.</b> ${HAVAL[t][1]}</span></p>`
    : '';
};
const PERDE = {
    tas: ['Taşlama', 'Nefir üfleyince Kınanma gelmez, İsyan 1 fazla artar.'],
    sofra: ['Paylaşma oyunu', 'Dilenince Rızık 1 fazla.'],
    sabir: ['Sabır kıssası', 'Teftiş iki yürüyüşte bir durur.'],
  },
  perdeSatir = () =>
    S.hzy?.d === devirK()
      ? `<p class="havas perdes">${FASIL.perdeSimge(S.hzy.t)}<span><b>${PERDE[S.hzy.t][0]} dilden dile.</b> ${S.hzy.t === 'sabir' && kural('kirsehir') ? 'Teftiş dört yürüyüşte yalnız bir dolar.' : PERDE[S.hzy.t][1]} Bu devir boyunca.</span></p>`
      : '',
  yaraIpucu = L =>
    L.some(q => q[0].startsWith('sar_') && !q[3])
      ? '<p class="yaraip">Sarmazsan yolda bazı gözler bu izi tanır.</p>'
      : '';
// Perde kapanınca oyunun gölgesi durağın üstüne mühür gibi düşer
function perdeMuhur() {
  if (!S.hzy?.y || S.f !== 'zar') return;
  delete S.hzy.y;
  if (AZ) return;
  const [x, y] = NOKTALAR[S.kon],
    e = document.createElement('div');
  e.className = 'perdemuhur';
  e.style.cssText = `left:${x / 16}%;top:${y / 10}%`;
  e.innerHTML = FASIL.perdeSimge(S.hzy.t);
  $('tahta').append(e);
  setTimeout(() => e.remove(), 4200);
}
function havaCiz(yeni) {
  const t = yeni ? '' : havaT(),
    b = $('hava');
  b.hidden = !t;
  if (t) {
    b.innerHTML = HAVA.simge(t, S.d === 1) + havaAd(t);
    b.title = HAVAL[t][1];
  }
}
function mevsimAc() {
  const o = $('mevbil');
  if (!o.hidden || S.f === 'yeni' || S.ruya) {
    o.hidden = true;
    return;
  }
  const yz = kural('elmali');
  o.innerHTML =
    havaSatir() +
    [1, 2, 3]
      .map(i => `<p class="${i === S.d ? 'simdi' : ''}"><b>${yz && i === 2 ? 'Yaz' : MEVB[i][0]}</b> ${MEVB[i][1]}</p>`)
      .join('');
  o.hidden = false;
}
// Önceki ömründen kalan yapının ve ortak yerin üstünde ince bir tütsü tüter
const TUTSU =
  '<svg class="tutsu" viewBox="0 0 24 60" aria-hidden="true"><path d="M12 58q-8-10 0-19t0-19 2-18"/><path d="M13 58q8-9 1-18t-2-15"/></svg>';
function mulkCiz() {
  hedefSil();
  const y = S.f === 'yol' ? yollar() : [];
  document.querySelectorAll('.kare').forEach((k, i) => {
    const m = S.f === 'yeni' ? '' : S.mulk[i] || '';
    if ((k.dataset.m || '') !== m) {
      k.dataset.m = m;
      k.querySelector('.mulk')?.remove();
      if (m) k.insertAdjacentHTML('beforeend', m === 'bey' ? BEY : ORTAK);
    }
    k.classList.toggle('bacsiz', S.f !== 'yeni' && bacsiz(i));
    {
      const y = S.f === 'yeni' ? '' : S.yapi[i] || '';
      if ((k.dataset.yp || '') !== y) {
        k.dataset.yp = y;
        k.querySelector('.yapi')?.remove();
        if (y) k.insertAdjacentHTML('beforeend', yapiCiz(y));
      }
    }
    {
      const e = S.f !== 'yeni' && !S.ruya && S.don && S.glg?.yer?.[S.bol]?.[i],
        v = !!e && (e === 'ortak' ? S.mulk[i] === 'ortak' : S.yapi[i] === e);
      if (v !== !!k.querySelector('.tutsu')) {
        if (v) k.insertAdjacentHTML('beforeend', TUTSU);
        else k.querySelector('.tutsu').remove();
      }
    }
    k.ariaLabel =
      adi(i) +
      (S.yapi[i] ? ', ' + YAPI[S.yapi[i]].ad : '') +
      (S.gon[i] ? ', gönül ' + S.gon[i] : '') +
      (m === 'bey' ? ', beyin malı' : m === 'ortak' ? ', ortak' : '');
  });
  document.querySelectorAll('.kare').forEach((k, i) => {
    const s = sisli(i);
    k.classList.toggle('sisli', s);
    if (s) k.ariaLabel = 'Sisin içinde bir durak';
  });
  for (const [n, h] of y) {
    const k = document.querySelectorAll('.kare')[h % 24];
    k.classList.add('hedef');
    k.dataset.n = n;
    k.insertAdjacentHTML('beforeend', S.tay ? '' : `<b class="kac">${n < 0 ? '−' + -n : h - S.kon}</b>`);
  }
}
window.YUZCIZ = k => (HATIR[k] ? yuzCiz(k) : '');
SOZ_PIR(a => pirSvg(a, { bas: 1 }));
// Kartta geçen kelimeler sözlüğe bağlanır
const sozBag = k => {
  const L = SOZLUK_.bul([k.b, k.x, k.n, ...k.c.map(c => c[0])].join(' '));
  return L.length
    ? `<div class="sozbag">Sözlükte: ${L.map(s => `<button data-s="${s[0]}">${s[1]}</button>`).join('')}</div>`
    : '';
};
const zarCiz = () => {
  $('zar').innerHTML = S.zar.map(z => ZARYUZ(z)).join('');
};
const dilim = (n, m, r, ic = '') =>
  `<svg viewBox="0 0 36 36" aria-hidden="true">${Array.from({ length: m }, (_, i) => {
    const a = (i / m) * 6.2832 - 1.5708 + 0.07,
      b = ((i + 1) / m) * 6.2832 - 1.5708 - 0.07,
      p = (q, w) => `${(18 + w * Math.cos(q)).toFixed(1)} ${(18 + w * Math.sin(q)).toFixed(1)}`;
    return `<path d="M${p(a, 11)}L${p(a, 17)}A17 17 0 0 1 ${p(b, 17)}L${p(b, 11)}A11 11 0 0 0 ${p(a, 11)}z" fill="${i < n ? r : '#ffffff24'}"/>`;
  }).join('')}${ic}</svg>`;
let acik = '',
  eski = null,
  eskiS = null,
  eskiM = null;
const KUME = [
    ['ben', 'Ben', ['h', 'r', 'nf', 'dar']],
    ['halk', 'Halk', ['k', 'y', 'isy']],
    ['devlet', 'Devlet', ['s', 'tef']],
  ],
  OLKAP = { nf: 'nf', dar: 'dar', k: 'k', y: 'y', isy: 'is', tef: 'tef' },
  olVar = a => !OLKAP[a] || acildi(OLKAP[a]);
let eskiAc = null;
function olcuCiz(yeni) {
  pvSil();
  const o = $('olcu');
  o.hidden = yeni;
  if (yeni) {
    eski = eskiS = eskiM = eskiAc = null;
    return;
  }
  const once = eskiAc,
    var_ = [],
    yac = a => {
      var_.push(a);
      return once && !once.includes(a) ? ' yac' : '';
    };
  const bir = a => {
    const Q = OLCU[a];
    if (Q) {
      const f = eski ? S[a] - eski[a] : 0,
        t = a === 's' ? S.s >= 8 : a === 'r' ? S.r <= 2 : 0;
      return `<button data-o="${a}" aria-pressed="${acik === a}" class="${t ? 'tehlike' : ''}${yac(a)}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.OLCU[a]}</svg><b>${S[a]}</b><span>${AD[a]}</span><span class="c" style="--b:${Q[0]}"><i style="width:${S[a] * 10}%"></i>${Q[1] && Q[1] < 10 ? `<u style="left:${Q[1] * 10}%"></u>` : ''}</span>${f ? `<em>${f > 0 ? '+' : '−'}${Math.abs(f)}</em>` : ''}</button>`;
    }
    const [ad, m0, r] = SAAT[a],
      m = a === 'tef' ? TEFM() : a === 'isy' ? ISYM() : a === 'nf' ? NFM() : m0;
    return `<button data-o="${a}" aria-pressed="${acik === a}" class="st${eskiS && eskiS[a] !== S[a] ? ' oynadi' : ''}${a !== 'nf' && S[a] >= m - 1 ? ' yakin' : ''}${yac(a)}">${dilim(S[a], m, r, SG.SAAT[a])}<b>${S[a]}<small>/${m}</small></b><span>${ad}</span></button>`;
  };
  const ML = Object.keys(MAL).filter(a => acildi(a === 'C' ? 'C' : 'mal'));
  o.innerHTML = `<div class="kumeler">${KUME.map(([id, ad, L]) => {
    const V = L.filter(olVar);
    return V.length
      ? `<div class="kume k-${id}" style="--n:${V.length}"><small>${ad}</small><div>${V.map(bir).join('')}</div></div>`
      : '';
  }).join(
    '',
  )}</div>${ML.length ? `<div class="heybe ust" role="group" aria-label="Heyben"><em>Heyben</em>${ML.map(a => `<span data-mal="${a}" class="${eskiM && eskiM[a] !== S.mz[a] ? 'oynadi' : ''}">${malCiz(a)}<b>${S.mz[a]}</b><i>${MAL[a][0]}</i></span>`).join('')}</div>` : ''}${acik && olVar(acik) ? `<p class="olbil pop">${OLCU[acik]?.[2] || SAAT[acik][3]}${acik === 'h' ? ` <b>Şimdi makamın onu ${halTaban()}’${NIN[halTaban()]} altına düşürmez.</b>` : acik === 's' && supTaban() ? ` <b>Burada taban ${supTaban()}.</b>` : ''}${acik === 's' && un() ? ` ${UNSOZ[un()]}` : ''}</p>` : S.s >= 8 && !S.zn ? '<p class="uyar"><b>Yakalanmak üzeresin.</b> Şüpheyi düşürecek bir seçim ara.</p>' : S.r <= 2 ? '<p class="uyar"><b>Açsın.</b> Yürümeden önce dilen.</p>' : ''}`;
  eskiAc = var_;
  eskiM = { ...S.mz };
  eskiS = { tef: S.tef, isy: S.isy, dar: S.dar, nf: S.nf };
  eski = { h: S.h, k: S.k, s: S.s, r: S.r, y: S.y };
}
let rutAcik = '',
  yaraAcik = '',
  bolukAcik = '',
  panelAcik = false;
const ek = n =>
  ({
    4: 'te',
    6: 'da',
    8: 'de',
    12: 'de',
    15: 'te',
    16: 'da',
    18: 'de',
    20: 'de',
    30: 'da',
    5: 'te',
    10: 'da',
    14: 'te',
    26: 'da',
    28: 'de',
    44: 'te',
    46: 'da',
    58: 'de',
    100: 'de',
  })[n] || 'de';
$('kunye').addEventListener('click', ev => {
  if (ev.target.closest('[data-agac]')) return agacAc();
  if (ev.target.closest('[data-es]')) return defterAc('esya');
  {
    const y = ev.target.closest('[data-yr]')?.dataset.yr;
    if (y) {
      yaraAcik = yaraAcik === y ? '' : y;
      rutAcik = bolukAcik = '';
      kunyeCiz(false);
      $('kunye').querySelector(`[data-yr=${y}]`)?.focus({ preventScroll: true });
      return;
    }
  }
  const b = ev.target.closest('[data-r]');
  if (!b) return;
  rutAcik = rutAcik === b.dataset.r ? '' : b.dataset.r;
  yaraAcik = bolukAcik = '';
  kunyeCiz(false);
  $('kunye').querySelector(`[data-r=${b.dataset.r}]`).focus({ preventScroll: true });
});
const esikCiz = ([y, n]) => {
  const q = RUTBE[y].b[n - 1];
  return `<div class="esik" style="--m:${MADEN[n]}"><b>${RUTBE[y].ad} ${ROMA[n]}</b><span>${q[0]}</span><p><em class="ar">Güç</em> ${q[1]}</p><p><em class="ek">Yük</em> ${q[2]}</p></div>`;
};
const kapaliCiz = () => {
  const L = Object.keys(ACILIS).filter(k => !acildi(k)).length;
  return `<small class="kbas_">Kapılar</small><p class="kapali"><span aria-hidden="true">${Object.keys(ACILIS)
    .map(k => `<i class="${acildi(k) ? 'v' : ''}"></i>`)
    .join('')}</span>Önünde ${L} kapı daha var. Yürüdükçe açılır.</p>`;
};
function kunyeCiz(yeni) {
  const o = $('kunye');
  o.hidden = yeni;
  if (yeni) return;
  const kapi = { g: S.g >= KAPI().g, t: S.t >= KAPI().t, o: S.o >= 12 && say('ortak') >= 3 },
    kosul = { g: 'Kılıç ' + KAPI().g, t: 'Tekke ' + KAPI().t, o: 'Ortaklık 12 ve 3 ortak yer' };
  const yol = y => {
    const q = RUTBE[y],
      n = S.rut[y],
      alt = n ? q.esik[n - 1] : 0,
      ust = q.esik[n],
      w = ust ? Math.max(0, Math.min(100, ((S[y] - alt) / (ust - alt)) * 100)) : 100;
    return `<button class="y rt${n}" data-r="${y}" aria-expanded="${rutAcik === y}" style="--m:${MADEN[n]};--m2:${MADEN[Math.min(4, n + 1)]}"><b>${q.ad}${n ? ` <u>${ROMA[n]}</u>` : ''}</b><i style="--w:${w}%"></i><b>${ust ? S[y] + '/' + ust : S[y]}</b></button>${
      rutAcik === y
        ? `<div class="rd pop">${
            n
              ? q.b
                  .slice(0, n)
                  .map(
                    (b, i) =>
                      `<p><b style="color:${MADEN[i + 1]}">${ROMA[i + 1]}. ${b[0]}</b><br><em class="ar">＋</em> ${b[1]}<br><em class="ek">－</em> ${b[2]}</p>`,
                  )
                  .join('')
              : ''
          }${ust ? `<p class="son_"><b>${ust}’${ek(ust)} ${ROMA[n + 1]}. ${q.b[n][0]}</b><br><em class="ar">＋</em> ${q.b[n][1]}<br><em class="ek">－</em> ${q.b[n][2]}</p>` : ''}<p>Son kapısı (${q.kapi}): ${kapi[y] ? '<b>açık</b>' : kosul[y] + ' ister'}.</p></div>`
        : ''
    }`;
  };
  const eskiYuz = o.querySelector('.pcer')?.innerHTML,
    pn = suretKademe(mkD(), S.h),
    po = o.dataset.p,
    degis = po !== undefined && po !== '' + pn && o.dataset.ad === S.ad + S.tip;
  o.dataset.p = pn;
  o.dataset.ad = S.ad + S.tip;
  const V = a => olVar(a),
    n = L => L.filter(V).length,
    dn = S.dost.length + (S.p ? 1 : 0),
    hayvan = S.p ? S.p[0].toLocaleUpperCase('tr') + S.p.slice(1) : '',
    bir = (id, yz, ad, bag, iyi) =>
      `<button class="bl" data-bl="${id}" aria-expanded="${bolukAcik === id}" title="${iyi}">${yz}<span><b>${ad}</b>${bag}</span></button>${bolukAcik === id ? `<p class="blne pop"><b>${ad}.</b> ${iyi}.</p>` : ''}`;
  {
    const p = $('panel'),
      halk = n(KUME[1][2]);
    p.style.setProperty(
      '--sut',
      `minmax(236px,1.25fr) ${Math.max(3, n(KUME[0][2])) * 0.36}fr ${halk ? `${Math.max(halk, Math.min(3, dn)) * 0.38}fr ` : ''}${Math.max(1.6, n(KUME[2][2])) * 0.42}fr minmax(196px,1fr)`,
    );
    p.style.setProperty(
      '--alan',
      `"kim ben ${halk ? 'halk ' : ''}devlet yol" "kim huy ${halk ? 'boluk ' : ''}toprak heybe"`,
    );
    p.classList.toggle('halksiz', !halk);
    p.classList.toggle('acik', panelAcik || !!asil);
  }
  o.innerHTML = `<div class="kim${degis ? ' degis' : ''}"><div class="pcer">${portreCiz(S.tip, pn, S.tk)}</div><div class="kimic"><h2>${esc(S.ad)}</h2><div class="kimt">${TIP[S.tip][0]}<i title="${PORTRE[pn][1]}">${PORTRE[pn][0]}</i></div>${
    S.cile?.length
      ? `<div class="cile-serit">${S.cile
          .map(id => {
            const q = MIRAS.CILE_MAP[id];
            return q ? `<i title="${q.yuk} ${q.tat}">${q.ad}</i>` : '';
          })
          .join('')}</div>`
      : ''
  }<div class="ku">${acildi('agac') ? `<button class="mkb${S.hm ? ' var' : ''}" data-agac="1" title="Feyz ${S.fx}/${fxUst()}. Yol ağacını aç"><svg viewBox="-2 -2 36 36" aria-hidden="true">${AGACIK}</svg><span><b>${S.mk}. makam</b><i style="--w:${(S.fx / fxUst()) * 100}%"></i></span>${S.hm ? `<em>${S.hm}</em>` : ''}</button>` : ''}${
    acildi('esya')
      ? `<button class="esbtn" data-es="1" aria-label="Eşyalarını aç" title="${S.tk.map(n => n + (S.yama?.[n] ? ` (${MIRAS.YAMALAR[S.yama[n]]?.ad})` : '') + ': ' + ESYALAR[n][1]).join('. ') || 'Henüz takılı eşyan yok'}">${S.tk
          .slice(0, 4)
          .map(esyaCiz)
          .map(q => `<span>${q}</span>`)
          .join(
            '',
          )}${S.e.length > S.tk.length || S.tk.length > 4 ? `<b>+${S.e.length - Math.min(4, S.tk.length)}</b>` : S.e.length ? '' : '<b>Eşya yok</b>'}</button>`
      : ''
  }${(S.yara || []).map(y => `<button class="yrb" data-yr="${y}" aria-expanded="${yaraAcik === y}" title="${YARA[y][0]}" aria-label="Yara: ${YARA[y][0]}">${yaraCiz(y)}</button>${yaraAcik === y ? `<p class="yrne pop"><b>${YARA[y][0]}.</b> <em class="ar">Güç</em> ${YARA[y][1]}. <em class="ek">Yük</em> ${YARA[y][2]}.</p>` : ''}`).join('')}</div></div><button class="pac" data-pac="1" aria-expanded="${panelAcik}"><span>Künye</span></button></div>
<div class="g-huy k-ben">${[
    ['Cezbe', 'cezbe', 'Coşmak, semah, hayvanlar'],
    ['Cesaret', 'cesaret', 'Beye, kadıya kafa tutmak'],
    ['Dil', 'dil', 'Söz, şiir, ikna'],
  ]
    .map(
      ([a, h, t]) => `<div class="h" title="${t}. Zarına eklenir"><b>${a}</b><b>${guc(h)}</b><span>${t}</span></div>`,
    )
    .join('')}</div>
<div class="g-boluk k-halk${dn > 2 ? ' cok' : ''}">${S.dost.map(d => bir(d.id, yuzCiz(d.id), DOST_[d.id].kisa, `<i class="bag${d.b <= 1 ? ' az_' : ''}" aria-label="Bağ ${d.b}, en çok 6">${Array.from({ length: 6 }, (_, i) => `<u class="${i < d.b ? 'v' : ''}"></u>`).join('')}</i>`, DOST_[d.id].iyi + (d.b <= 1 ? '. Küsüyor' : d.b >= 5 ? '. Sana bağlı' : ''))).join('')}${S.p ? bir('hayvan', `<svg class="yuz" viewBox="${S.p === 'geyik' ? '0 -100 200 200' : S.p === 'ayı' ? '-10 -56 160 160' : '10 -6 160 160'}" aria-hidden="true"><rect x="-20" y="-110" width="260" height="300" fill="#9fbf83"/>${HAY[S.p] || ''}</svg>`, hayvan, `<small>${DOST[S.p]}</small>`, DOST[S.p]) : ''}${dn || !acildi('y') ? '' : '<p class="bosl">Bölüğünde henüz kimse yok.</p>'}</div>
<div class="g-toprak k-devlet">${acildi('mulk') ? `<div class="ktop"><div class="toprak" aria-hidden="true"><i style="flex:${say('bey')}" class="b"></i><i style="flex:${SATILIR.length - say('bey') - say('ortak')}"></i><i style="flex:${say('ortak')}" class="o"></i></div><p class="tp" title="${say('bey') >= 6 ? 'Bey tekel kurdu, bac 1 arttı.' : 'Bey 6 yere varırsa bac 1 artar.'}"><span><s class="b"></s>Bey <b>${say('bey')}</b></span><span><s class="o"></s>Ortak <b>${say('ortak')}</b></span>${Object.keys(S.yapi).length ? `<span>Yapı <b>${Object.keys(S.yapi).length}</b></span>` : ''}<span>${sofrada() ? 'Sofra kuruldu' : bacNe(-1) ? `Bac <b>${bacNe(-1)}</b>` : 'Bac yok'}</span></p></div>` : '<p class="bosl">Yakalanma sınırı 10.</p>'}</div>
<div class="g-yol">${acildi('yol') ? `<small class="kbas_">Yolun</small>${yol('g')}${yol('t')}${yol('o')}` : kapaliCiz()}</div>`;
  if (degis && eskiYuz && !AZ) HAREKET.yuz(eskiYuz, o.querySelector('.pcer'), pn > +po, PORTRE[pn][0]);
}
