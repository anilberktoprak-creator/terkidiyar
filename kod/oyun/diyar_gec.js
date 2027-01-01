// DIYAR GEC: Anadolu haritası, yıl dönümü, yeni diyara varış
// ANADOLU HARİTASI: açılan diyarlar seçilir, kapalılar kilitli durur
const diyarAcik = id =>
  S.gez.includes(id) || S.gez.some(b => BOLGE[b].kom.includes(id) && S.gv.bit.includes(BOLGE[b].ana));
const acikDiyar = () => Object.keys(BOLGE).filter(id => id !== S.bol && diyarAcik(id));
const taze = () => S.gecAd === S.adim,
  gecitte = () =>
    !yuruyor &&
    !S.ruya &&
    !taze() &&
    ((Y('mekan') && S.f === 'zar') ||
      (S.f === 'zar' && (S.kon === 0 || S.kon === DIYAR().gecit)) ||
      (S.f === 'kart' && S.kart === 'son'));
// günün saati: her yürüyüşte bir vakit geçer, yalnız ışığı değiştirir
const VAKIT = ['sabah', 'ogle', 'aksam', 'gece'],
  vakit = () => VAKIT[S.adim % 4];
let anSec = '',
  anOdak = null;
function anadoluAc(id) {
  anSec = id || S.bol;
  const o = $('anadolu');
  if (o.hidden) anOdak = document.activeElement;
  o.hidden = false;
  anadoluCiz();
  const y = o.querySelector('.anyer.secili');
  y?.focus({ preventScroll: true });
  if (y && EN() < 620) window.GORUN?.(y, { block: 'nearest', inline: 'center' });
}
const anadoluKapa = () => {
  const o = $('anadolu');
  if (o.hidden) return;
  o.hidden = true;
  anOdak?.isConnected && anOdak.focus({ preventScroll: true });
  anOdak = null;
};
function anadoluCiz() {
  const X = q => [(q[0] - 25.5) * 82.9, (42.4 - q[1]) * 118],
    yol = [];
  for (const a in BOLGE)
    for (const b of BOLGE[a].kom)
      if (a < b) {
        const p = X(BOLGE[a].yer),
          q = X(BOLGE[b].yer),
          ac = diyarAcik(a) && diyarAcik(b);
        yol.push(
          `<path d="M${p}Q${(p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18} ${(p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.18} ${q}" class="${ac ? 'ac' : ''}"/>`,
        );
      }
  $('an-har').innerHTML =
    `<svg viewBox="0 0 1600 800" aria-hidden="true">${yol.join('')}</svg>` +
    Object.entries(BOLGE)
      .map(([id, B]) => {
        const [x, y] = X(B.yer),
          ac = diyarAcik(id),
          bu = id === S.bol,
          bit = S.gv.bit.includes(B.ana);
        return `<button class="anyer ${ac ? '' : 'kilitli'} ${bu ? 'bura' : ''} ${id === anSec ? 'secili' : ''}" data-an="${id}" style="left:${x / 16}%;top:${y / 8}%" aria-label="${B.ad}${ac ? '' : ', kilitli'}${bu ? ', buradasın' : ''}"><i>${ac ? `<svg viewBox="-9 -9 50 50">${{ tokat: IK.tekke, sivas: IK.ziyaret, kirsehir: IK.yol, ankara: IK.kasaba, seyitgazi: IK.tekke, dersim: IK.dag, elmali: IK.koy, maras: IK.yol, antakya: IK.su, konya: IK.ziyaret }[id]}</svg>` : '<svg viewBox="0 0 32 32"><path d="M9 15v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#f3e6c8" stroke-width="4"/><path d="M6 14h20v14H6z" fill="#f3e6c8"/><circle cx="16" cy="20" r="3" fill="#2a1a18"/></svg>'}</i><b>${B.ad}</b>${bu ? '<em>Buradasın</em>' : bit ? '<em>İşi bitti</em>' : ''}</button>`;
      })
      .join('');
  const B = BOLGE[anSec],
    ac = diyarAcik(anSec),
    bu = anSec === S.bol,
    gezdi = S.gez.includes(anSec),
    P = PIR.find(k => k.bol === anSec) || HEPSI.p_savi,
    bit = S.gv.bit.includes(B.ana),
    kim = Object.values(BOLGE).filter(b => b.kom.includes(anSec)),
    kp = gecitte(),
    kay = bu ? { mulk: S.mulk, yapi: S.yapi } : S.bolge?.[anSec] || { mulk: {}, yapi: {} },
    ortS = Object.values(kay.mulk || {}).filter(x => x === 'ortak').length,
    beyS = Object.values(kay.mulk || {}).filter(x => x === 'bey').length,
    ypS = Object.keys(kay.yapi || {}).length,
    sof = !!S.sofra?.[anSec],
    harAd = (B.har || 'gorseller/harita.webp').replace(/^gorseller\/|\.webp$/g, ''),
    onizRozet = !ac
      ? '<span>Kapalı diyar</span>'
      : gezdi
        ? [
            sof ? '<span class="sof">✦ Büyük Sofra</span>' : '',
            ortS ? `<span>${ortS} ortak yer</span>` : '',
            beyS ? `<span>${beyS} bey yeri</span>` : '',
            ypS ? `<span>${ypS} yapı</span>` : '',
            bit ? '<span class="tam">✓ Ana iş tamam</span>' : '',
          ]
            .filter(Boolean)
            .join('') || '<span>Yolun düştü</span>'
        : '<span>Keşfedilmeyi bekler</span>';
  $('an-bil').innerHTML =
    `<div class="an-oniz ${ac ? (gezdi ? 'gez' : 'acik') : 'kilitli'}" style="background-image:url(${RESIM(harAd)})"><div class="an-oniz-iz">${onizRozet}</div></div><div class="anpir"><svg viewBox="40 -84 220 300" aria-hidden="true">${pirSvg(P.pir[1], { bas: 1 })}</svg></div><h2>${B.ad}</h2><p>${B.tan}</p><p class="ankur"><b>Buranın kuralı</b> ${B.kural}</p><p class="anzor"><b>Zorluk</b> ${[0, 1, 2, 3].map(i => `<i class="${i <= Math.min(3, zorN(B)) ? 'dolu' : ''}"></i>`).join('')} ${zorN(B) ? `Zarlar ${zorN(B)} zor, Şüphe ${Math.min(3, zorN(B))}’${NIN[Math.min(3, zorN(B))]} altına inmez` : 'Zarlar olağan'}, ${B.bey} yer beyin</p><div class="antop">${B.top.map(t => `<span style="--t:${TOPLULUK[t][3]}">${TOPLULUK[t][0]} <i>${'●'.repeat(Math.min(elE(), S.top?.[t] || 0))}${'○'.repeat(Math.max(0, elE() - (S.top?.[t] || 0)))}</i></span>`).join('')}</div><p><b>Ana iş</b> ${bit ? GOREV[B.ana].ad + ', bitti' : ac ? GOREV[B.ana].ad : 'Oraya varınca öğrenirsin'}. <b>Pir</b> ${P.pir[0]}</p>${bu ? '<p class="annot">Şimdi buradasın.</p>' : !ac ? `<p class="annot kil">Kilitli. Önce ${kim.map(b => b.ad + ' diyarının ana işini, “' + GOREV[b.ana].ad + '”').join(' ya da ')} bitir.</p>` : kp ? `<button class="ana" data-git="${anSec}">${S.gez.includes(anSec) ? 'Geri dön' : 'Yola düş'}: ${B.ad}<small>${S.gez.includes(anSec) ? (Y('seferB') ? 'Azığın yeter' : 'Yol 2 Rızık götürür') : varisYaz(B) || 'Yola çık'}</small></button>` : taze() ? '<p class="annot">Yol açık. Ama daha yeni geldin, önce biraz yürü.</p>' : `<p class="annot">Yol açık. Çıkmak için ${adi(0)} ya da ${adi(DIYAR().gecit)} durağında ol.</p>`}`;
}
function yilDon() {
  Object.assign(S, {
    d: 1,
    yd: 0,
    kon: 0,
    zar: [],
    yapt: [],
    ruyad: 0,
    ilk: null,
    tefn: 0,
    isyn: 0,
    nef: 0,
    kart: '',
    f: 'zar',
    yedi: {},
    hed: {},
    yil: S.yil + 1,
  });
  if (S.pir) S.pir.d = 0;
  const c = uygula({ s: MIRAS.cileVar(S, 'gurbet') ? 2 : 1, r: 1 }),
    m = mezat(1);
  S.gun.unshift(`${S.yil}: ${DIYAR().ad} diyarında bir yıl daha`);
  S.hv = null;
  S.not =
    'Kar yeniden yağdı, sen gitmedin. ' +
    c.map(x => x[0]).join(', ') +
    (m.length ? `. ${m[0]} beye satıldı.` : '.') +
    SARAY.haber(S) +
    (S.zrl !== 0 && S.zrl !== 2 && S.yil === HATIRA.KACISSIZ && !S.znd
      ? ' Adın artık defterde: bundan sonra yakalanırsan kaleden çıkış yok.'
      : '');
  bitti();
  eski = null;
  kayit();
  gecis(() => {
    ciz(1);
    ses('kart');
  });
}
// Yeni diyara ilk varış: hesap da haritadaki yazı da buradan. Yeni diyarın Şüphe tabanı yüksekse Şüphe oraya doğru en çok VARIS_SUP çıkar
const VARIS_SUP = 2;
const ilkVaris = B => ({
  r: Math.min(10, S.r + 2 + 3 * Y('seferB')),
  s: Math.max(Math.min(supTaban(B), S.s + VARIS_SUP), S.s - 1 - 2 * Y('seferB')),
});
const varisYaz = B => {
  const v = ilkVaris(B),
    L = [
      ['Rızık', v.r - S.r],
      ['Şüphe', v.s - S.s],
    ].filter(q => q[1]);
  return L.length ? 'İlk varışta ' + L.map(q => q[0] + ' ' + isaret(q[1])).join(', ') + '.' : '';
};
function bolGec(id) {
  if (!gecitte() || !diyarAcik(id) || id === S.bol) return;
  const ilk = !S.gez.includes(id),
    B = BOLGE[id],
    eskiBol = S.bol,
    eskiAd = DIYAR().ad,
    eskiBey = Object.values(S.mulk || {}).filter(x => x === 'bey').length,
    eskiOrt = Object.values(S.mulk || {}).filter(x => x === 'ortak').length,
    eskiSofra = !!S.sofra?.[eskiBol],
    eskiYapi = Object.keys(S.yapi || {}).length;
  S.bolge[S.bol] = { mulk: S.mulk, yapi: S.yapi, gon: S.gon, yedi: {}, hed: {} };
  const b = S.bolge[id] || { mulk: {}, yapi: {}, gon: {}, yedi: {}, hed: {} };
  Object.assign(S, b);
  Object.assign(S, {
    bol: id,
    emin: null,
    izci: null,
    yd: 0,
    tay: 0,
    onc: '',
    kon: 0,
    d: 1,
    zar: [],
    yapt: [],
    hv: null,
    hvd: S.adim,
    tef: Math.floor(S.tef / 2),
    tefn: 0,
    isy: 0,
    isyn: 0,
    ilk: null,
    ruyad: 0,
    ruya: null,
    sira: [],
    nef: 0,
    bekle: null,
    yil: S.yil + 1,
    gecAd: S.adim,
    r: Y('seferB') ? S.r : Math.max(1, S.r - 2),
    ...(ilk ? ilkVaris(B) : {}),
  });
  if (MIRAS.cileVar(S, 'gurbet') && ilk) {
    S.nf = Math.min(NFM(), (S.nf || 0) + 1);
    S.r = Math.min(10, S.r + 1);
  }
  if (MIRAS.cileVar(S, 'teftis')) S.nf = Math.min(NFM(), (S.nf || 0) + 1);
  if (S.pir) S.pir.d = 0;
  delete S.iz.kadi;
  if (ilk) S.gez = [...S.gez, id];
  bolgeKur(id);
  mezat(ilk ? B.bey : kural('dersim') ? 1 : 2);
  S.gun.unshift(`${S.yil}: ${eskiAd} geride kaldı, ${B.ad} diyarına vardın`);
  // 3.0.0: Diyar sonu kısa Menakıbname özeti + diyarlar arası siyasi yankı
  const ozet = `Menakıbname (${eskiAd}): ${
    eskiSofra
      ? 'Büyük sofra kuruldu, namın komşu diyara ulaştı.'
      : eskiOrt >= 3
        ? `${eskiOrt} ortak yer ve ${eskiYapi} yapı bıraktın.`
        : eskiBey >= 5
          ? `Ardında ${eskiBey} bey karesi kaldı; yolda kaçaklar seni sordu.`
          : 'Yolun izi rüzgâra karıştı, adımın sürdü.'
  }`;
  let yanki = '';
  if (ilk && eskiSofra) {
    S.tef = Math.min(TEFM(), (S.tef || 0) + 2);
    S.h = Math.min(10, S.h + 1);
    yanki = ' Önceki diyarın sofrası buraya haber saldı: Hâl +1, Teftiş +2.';
  } else if (ilk && eskiBey >= 6) {
    S.o = (S.o || 0) + 1;
    yanki = ' Beyden kaçanlar adını duydu: Ortaklık +1.';
  }
  S.not = (
    ozet +
    yanki +
    (ilk
      ? MIRAS.cileVar(S, 'gurbet')
        ? ' Gurbet hafifliği: Nefes +1, Rızık +1.'
        : ''
      : ` Geri döndün, ${Y('seferB') ? 'azığın yetti' : 'yol 2 Rızık götürdü'}. Kurdukların yerinde, beyler de boş durmamış.`) +
    SARAY.haber(S) +
    (S.zrl !== 0 && S.zrl !== 2 && S.yil === HATIRA.KACISSIZ && !S.znd
      ? ' Adın artık defterde: bundan sonra yakalanırsan kaleden çıkış yok.'
      : '')
  ).trim();
  if (ilk && HEPSI[id + '_var']) {
    S.kart = id + '_var';
    S.f = 'kart';
    gordum(S.kart);
  } else {
    S.kart = '';
    S.f = 'zar';
  }
  anadoluKapa();
  eski = null;
  kayit();
  gecis(() => {
    ciz(1);
    ses('nefir');
  });
}
