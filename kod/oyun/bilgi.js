// BILGI: durak ve diyar bilgi kutuları
function orada(i, f) {
  const k = S.kon;
  S.kon = i;
  try {
    return f();
  } finally {
    S.kon = k;
  }
}
const bSat = (t, ad, y, ik = '') =>
    `<li class="b-${t}">${ik ? `<i>${ik}</i>` : '<i class="nk"></i>'}<span><b>${ad}</b>${y ? ' ' + y : ''}</span></li>`,
  mini = (ic, v = 48) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${ic}</svg>`;
function durakBilgi(i) {
  if (sisli(i))
    return `<header><i style="--r:#cfd8de">${HAVA.simge('sis')}</i><div><h3>Sisin içi</h3><small>${i ? Math.abs(i - S.kon) + ' durak ' + (i > S.kon ? 'ileride' : 'geride') : 'Yolun ucu'}</small></div></header><p>Ne olduğu buradan seçilmiyor. Varınca görürsün.</p>`;
  const q = KARELER[i],
    oz = q[2],
    m = S.mulk[i],
    L = [],
    G = (t, a, y, ik) => L.push(bSat(t, a, y, ik)),
    yp = YAPI[S.yapi[i]],
    D = DIYAR(),
    st = SATILIR.includes(i),
    bos = st && !m;
  // görevler
  for (const g of verenler())
    if (g.yer === i)
      G(
        'al',
        'Yeni görev: ' + g.ad + '.',
        `${g.odul ? odulYaz(g.id) + '.' : 'Seni bekleyen biri var.'}${yanGorev() >= 3 ? ' Önce elindeki işlerden birini bitirmelisin.' : ''}`,
        '!',
      );
  if (!i && acildi('gorev') && !S.gv.al[D.ana] && !S.gv.bit.includes(D.ana))
    G('al', 'Ana görev: ' + GOREV[D.ana].ad + '.', `${D.ad} diyarının asıl işi, öbür diyarların yolunu bu açar.`, '!');
  for (const id of buGorev()) {
    const g = GOREV[id],
      z = S.gv.al[id];
    if (g.ana && z.a < 3) {
      g.adim.slice(0, 3).forEach((a, n) => {
        if (!z.g?.[n] && gvYer(a, i)) G('git', g.ad + '.', a[0] + '. Ana görev, uğraman yeter.', '◆');
      });
      continue;
    }
    const a = g.adim[z.a];
    if (a[1].say || !gvYer(a, i)) continue;
    const is = a[1].iste;
    G(
      'git',
      g.ad + '.',
      `${a[0]}.${
        is
          ? ' İstenen: ' +
            Object.entries(is)
              .map(([x, v]) => `${MAL[x][0]} ${S.mz[x]}/${v}`)
              .join(', ') +
            '.'
          : ''
      }`,
      '◆',
    );
  }
  // seni bekleyen karşılaşma
  if (i && oz && (!S.gor?.[oz] || oz === 'kadi' || (oz === 'magara' && S.d === 3))) {
    const k = HEPSI[oz === 'magara' && S.d === 3 ? 'magara3' : oz];
    if (oz === 'kadi')
      G(
        'dik',
        'Kadının kapısı.',
        S.iz.kadi ? 'Seni tanıyor. Her uğrayışta huzuruna çıkarsın.' : 'Buraya düşen kadının huzuruna çıkar.',
        mini(IK.kadi),
      );
    else if (k) G('ozel', k.b + '.', 'Yalnız burada yaşanan bir karşılaşma.', mini(SG.yer(q)));
  }
  // devlet
  if (S.emin?.k === i) G('dik', 'Tahrir emini burada.', 'Yanına düşersen Şüphe +1.', mini(SG.OLCU.s));
  if (S.emin?.h.includes(i) && S.emin.k !== i)
    G(
      'dik',
      'Emin buraya geliyor.',
      `Teftiş dolunca (${S.tef}/${TEFM()}) burayı beye verir.${yp ? '' : ' Önce bir yapı kurarsan vazgeçer.'}`,
      mini(SG.OLCU.s),
    );
  if (S.izci?.k === i)
    G(
      'dik',
      'Hafiye burada.',
      `${S.izci.n} yürüyüş sonra sana yetişir. Ortak bir yere uğrarsan izini kaybeder.`,
      mini(SG.OLCU.s),
    );
  // toprak
  if (m === 'bey')
    G(
      'dik',
      'Beyin malı.',
      bacNe(i) ? `Uğrarsan adamı bac ister: Rızık −${bacNe(i)}.` : 'Senden bac istemezler.',
      SG.BEY,
    );
  else if (m === 'ortak')
    G(
      'iyi',
      'Ortak yer.',
      rut('o', 2) || S.yedi[i] !== S.d
        ? `Uğrarsan sofrada yerin hazır: Rızık +${ortakV()}.`
        : 'Bu devirde seni doyurdu.',
      SG.ORTAK,
    );
  if (sofrada() && st) G('iyi', 'Büyük sofra kuruldu.', 'Emin de bey de buraya dokunamaz.', mini(SG.OLCU.r));
  else if (bos && acildi('mulk'))
    G('', 'Kimsenin değil.', yp ? 'Ortaklaştırabilirsin.' : 'Ortaklaştırabilir ya da bir şey kurabilirsin.');
  if (yp) {
    const e = etkiYaz(rut('t', 2) ? { ...yp.ugra, r: (yp.ugra.r || 0) + 1 } : yp.ugra);
    G('iyi', yp.ad + ' ayakta.', e ? `Her uğrayışta ${e}.` : '', yapiCiz(S.yapi[i]));
  }
  if (S.gon[i])
    G(
      'iyi',
      `Gönül ${S.gon[i]}/5.`,
      S.gon[i] >= 3 ? 'Seni seviyorlar, her devirde bir adak bırakırlar.' : '3 olunca kapıda adak bırakırlar.',
      '♥',
    );
  // burada yapılabilecekler
  const t = i && acildi('mal') && orada(i, toplaNe);
  if (t)
    G('', t[0] + '.', etkiYaz(t[1]) + '.', mini(SG.MAL[Object.keys(t[1]).find(a => SG.MAL[a] && t[1][a])] || SG.MAL.A));
  if (q[1] === 'pazar' && acildi('mal')) {
    const z = orada(i, tezgah);
    if (z.length)
      G(
        '',
        'Tezgâhta:',
        S.alis === devirK() + S.bol ? 'bu devirde alacağını aldın.' : z.join(', ') + '.',
        mini(IK.pazar),
      );
  }
  if ((S.yara || []).length && orada(i, sifaVar)) G('iyi', 'Yaranı burada sarabilirsin.', '', '✚');
  // mevsim
  if (karda(i)) G('dik', 'Kar altında.', 'Yol buraya uğramaz, taş üstünden atlar.', SG.KAR);
  else if (yayla(i) && S.yayl?.[i] !== S.yil) G('iyi', 'Yayla açık.', 'İlk uğrayışta Rızık +1, Hâl +1.', SG.YAYLA);
  if (asi(i)) G('iyi', 'Ters akan su.', 'Durursan Asi yazılanı geri götürür, Şüphe −1.', mini(SG.OLCU.s));
  if (kurak(i)) G('dik', 'Kurak ova.', 'Durursan Rızık −1.', mini(SG.OLCU.r));
  if (gocer(i)) G('iyi', 'Göç yolu.', 'Durursan bir oba doyurur, Rızık +1.', mini(SG.OLCU.r));
  if (sitma(i)) G('dik', 'Sıtma var.', 'Uğrarsan Rızık −1.', mini(SG.OLCU.r));
  const ac = acikDiyar();
  if ((i === D.gecit || !i) && ac.length)
    G(
      'gec',
      i ? 'Geçit.' : 'Yol buradan da çıkar.',
      'Gidebileceğin diyarlar: ' + ac.map(a => BOLGE[a].ad).join(', ') + '.',
      '»',
    );
  const n = i - S.kon,
    yl = S.f === 'yol' && yollar().find(y => y[1] % 24 === i),
    uz = !n
      ? 'Buradasın.'
      : yl
        ? 'Zarın buraya yetiyor, basarsan yürürsün.'
        : !i
          ? `${24 - S.kon} durak ileride, varınca devir biter.`
          : n > 0
            ? `${n} durak ileride.`
            : `${-n} durak geride.`;
  return `<header><i style="--r:${RENK[q[1]]}">${mini(SG.yer(q))}</i><div><h3>${adi(i)}</h3><small>${oz === 'kadi' ? 'Kadı' : TURAD[q[1]][0]}. ${uz}</small></div></header><p>${oz === 'kadi' ? 'Mahkeme burada kurulur.' : TURAD[q[1]][1]}</p>${L.length ? `<ul>${L.join('')}</ul>` : ''}`;
}
function diyarBilgi(id) {
  const B = BOLGE[id],
    ac = diyarAcik(id),
    bu = id === S.bol,
    bit = S.gv.bit.includes(B.ana),
    L = [],
    G = (t, a, y, ik) => L.push(bSat(t, a, y, ik)),
    v = bu ? S : S.bolge?.[id],
    P = PIR.find(k => k.bol === id) || HEPSI.p_savi,
    z = S.gv.al[B.ana];
  G(
    bit ? 'iyi' : 'al',
    'Ana görev: ' + GOREV[B.ana].ad + '.',
    bit
      ? 'Bitti.'
      : z
        ? `${
            GOREV[B.ana].adim
              .slice(0, 3)
              .filter((_, i) => !z.g?.[i])
              .map(a => a[0])
              .join('. ') ||
            GOREV[B.ana].adim[3]?.[0] ||
            ''
          }.`
        : 'Daha almadın.',
    bit ? '✓' : '!',
  );
  {
    const n = Object.keys(S.gv.al).filter(i => GOREV[i]?.bol === id && !GOREV[i].ana);
    if (n.length) G('git', 'Orada yarım işin var:', n.map(i => GOREV[i].ad).join(', ') + '.', '◆');
  }
  G('', 'Kuralı.', B.kural);
  G(zorN(B) ? 'dik' : '', 'Zorluk.', zorN(B) ? `Zarlar ${zorN(B)} zor.` : 'Zarlar olağan.');
  G(
    '',
    'Topluluklar.',
    B.top.map(t => `${TOPLULUK[t][0]} (${S.top?.[t] || 0}/${elE()}): ${TOPLULUK[t][1]}`).join('. ') + '.',
  );
  G('ozel', 'Pir.', P.pir[0] + '.');
  if (v && (bu || S.gez.includes(id))) {
    const s = t => Object.values(v.mulk || {}).filter(x => x === t).length;
    G('', 'Bıraktığın gibi:', `beyin ${s('bey')}, ortak ${s('ortak')} yer, ${Object.keys(v.yapi || {}).length} yapı.`);
  }
  if (S.sofra?.[id])
    G('iyi', 'Büyük sofra kuruldu.', 'Bütün toprağı ortak, mezat yok, emin eli boş döner.', mini(SG.OLCU.r));
  if (!ac)
    G(
      'dik',
      'Yolu kapalı.',
      'Önce ' +
        Object.values(BOLGE)
          .filter(b => b.kom.includes(id))
          .map(b => b.ad + ' ana görevini')
          .join(' ya da ') +
        ' bitir.',
    );
  else if (!bu)
    G(
      'gec',
      'Yolu açık.',
      S.gez.includes(id) ? (Y('seferB') ? 'Azığın yeter, Rızık gitmez.' : 'Dönüş 2 Rızık götürür.') : varisYaz(B),
      '»',
    );
  return `<header><i style="--r:#f3dfb0">${mini({ tokat: IK.tekke, sivas: IK.ziyaret, kirsehir: IK.yol, ankara: IK.kasaba, seyitgazi: IK.tekke, dersim: IK.dag, elmali: IK.koy, maras: IK.yol, antakya: IK.su, konya: IK.ziyaret }[id])}</i><div><h3>${B.ad}</h3><small>${bu ? 'Şimdi buradasın.' : S.gez.includes(id) ? 'Daha önce geldin.' : 'Hiç gitmedin.'}</small></div></header><p>${B.tan}</p><ul>${L.join('')}</ul>`;
}
document.body.insertAdjacentHTML('beforeend', '<aside id="bilgi" role="tooltip" hidden></aside>');
let bilSaat = 0,
  bilYer = null;
function bilgiSil() {
  clearTimeout(bilSaat);
  bilYer = null;
  $('bilgi').hidden = true;
}
function bilgiAc(e) {
  if (yuruyor || S.f === 'yeni' || !e.isConnected) return bilgiSil();
  const an = e.dataset.an;
  if (!an && S.ruya) return;
  const o = $('bilgi'),
    i = an ? 0 : [...document.querySelectorAll('.kare')].indexOf(e);
  if (i < 0) return;
  o.innerHTML = an ? diyarBilgi(an) : durakBilgi(i);
  o.hidden = false;
  o.style.left = o.style.top = '0px';
  const r = e.getBoundingClientRect(),
    w = o.offsetWidth,
    h = o.offsetHeight,
    P = 10,
    M = 16;
  let x = r.right + M,
    y = r.top + r.height / 2 - h / 2;
  if (x + w > innerWidth - P) x = r.left - M - w;
  if (x < P) {
    x = r.left + r.width / 2 - w / 2;
    y = r.top - M - h;
    if (y < P) y = r.bottom + M + 12;
  }
  o.style.left = Math.max(P, Math.min(innerWidth - w - P, x)) + 'px';
  o.style.top = Math.max(P, Math.min(innerHeight - h - P, y)) + 'px';
  o.classList.remove('gel');
  void o.offsetWidth;
  o.classList.add('gel');
}
const bilNe = t => {
  const y = t.closest?.('.ytas');
  if (y) return document.querySelectorAll('.kare')[+y.dataset.k];
  return t.closest?.('.kare,.anyer');
};
for (const id of ['tahta', 'an-har']) {
  $(id).addEventListener('pointerover', ev => {
    if (ev.pointerType === 'touch') return;
    const e = bilNe(ev.target);
    if (e === bilYer) return;
    bilgiSil();
    if (!e) return;
    bilYer = e;
    bilSaat = setTimeout(() => bilgiAc(e), 140);
  });
  $(id).addEventListener('pointerleave', bilgiSil);
}
// dokunmatik ekranda: durağa bir kez dokun. Zarın yettiği durakta dokunmak yürütür, bilgi için basılı tut
let bilDok = 0;
$('tahta').addEventListener('pointerdown', ev => {
  if (ev.pointerType !== 'touch') return;
  const e = bilNe(ev.target);
  clearTimeout(bilDok);
  if (e?.classList.contains('hedef'))
    bilDok = setTimeout(() => {
      bilYer = e;
      bilgiAc(e);
      bilDok = -1;
    }, 420);
});
$('tahta').addEventListener('pointerup', () => {
  if (bilDok > 0) clearTimeout(bilDok);
});
$('tahta').addEventListener('pointercancel', () => {
  if (bilDok > 0) clearTimeout(bilDok);
});
$('tahta').addEventListener('contextmenu', ev => {
  if (bilNe(ev.target) && matchMedia('(pointer:coarse)').matches) ev.preventDefault();
});
$('tahta').addEventListener(
  'click',
  ev => {
    if (bilDok === -1) {
      bilDok = 0;
      ev.stopImmediatePropagation();
      return;
    }
    if (!matchMedia('(hover:none)').matches) return;
    const e = bilNe(ev.target);
    if (!e || e.classList.contains('hedef')) return;
    const ayni = bilYer === e;
    bilgiSil();
    if (!ayni) {
      bilYer = e;
      bilgiAc(e);
    }
  },
  true,
);
addEventListener(
  'pointerdown',
  ev => {
    if (!$('bilgi').hidden && !bilNe(ev.target)) bilgiSil();
  },
  true,
);
addEventListener('scroll', bilgiSil, { passive: true });
addEventListener('keydown', ev => {
  if (ev.key === 'Escape') bilgiSil();
});
const PANSEC = '[data-mal],[data-o],[data-r],.h,[data-bl],[data-yr],.esbtn,.mkb,.tp,.toprak',
  PANDOK = '[data-mal],.h,.tp,.toprak';
function panNe(e) {
  const D = e.dataset;
  if (e.title) {
    D.t = e.title;
    e.removeAttribute('title');
  }
  const t = D.t || '';
  if (D.mal) return [malCiz(D.mal), MAL[D.mal][0], MALNE[D.mal]];
  if (D.o)
    return OLCU[D.o]
      ? [`<svg viewBox="0 0 48 48" aria-hidden="true">${SG.OLCU[D.o]}</svg>`, AD[D.o], OLCU[D.o][2]]
      : ['', SAAT[D.o][0], SAAT[D.o][3]];
  if (D.r) {
    const q = RUTBE[D.r],
      n = S.rut[D.r],
      u = q.esik[n];
    return [
      '',
      q.ad + ' yolu',
      (n ? `Rütben: ${ROMA[n]}. ${q.b[n - 1][0]}. ` : '') +
        (u ? `${u} olunca ${ROMA[n + 1]}. rütbe gelir: ${q.b[n][0]}. ` : '') +
        'Ayrıntısı için bas.',
    ];
  }
  if (D.bl === 'hayvan') return ['', e.querySelector('b').textContent, t + '.'];
  if (D.bl) return [yuzCiz(D.bl), DOST_[D.bl].ad, t + '.'];
  if (D.yr) return [yaraCiz(D.yr), YARA[D.yr][0], `<b>Güç</b> ${YARA[D.yr][1]}. <b>Yük</b> ${YARA[D.yr][2]}.`];
  if (e.matches('.h')) return ['', e.querySelector('b').textContent, t + '.'];
  if (e.matches('.esbtn')) return ['', 'Eşyaların', t + '. Tak, çıkar diye bas.'];
  if (e.matches('.mkb')) return ['', S.mk + '. makam', t + '.'];
  return [
    '',
    'Toprak kimin?',
    `Beyde ${say('bey')} yer, ortakta ${say('ortak')} yer. ${bacNe(-1) ? `Bey toprağından geçerken ${bacNe(-1)} Rızık bac verirsin. ` : ''}${say('bey') >= 6 ? 'Bey tekel kurdu, bac 1 arttı.' : 'Bey 6 yere varırsa bac 1 artar.'}`,
  ];
}
function panAc(e) {
  if (S.f === 'yeni' || !e.isConnected || e.ariaPressed === 'true' || e.ariaExpanded === 'true') return;
  const o = $('bilgi'),
    [ik, ad, ne] = panNe(e);
  o.innerHTML = `<header>${ik ? `<i style="--r:#f3dfb0">${ik}</i>` : ''}<div><h3>${ad}</h3></div></header><p>${ne}</p>`;
  o.hidden = false;
  o.style.left = o.style.top = '0px';
  const r = e.getBoundingClientRect(),
    w = o.offsetWidth,
    h = o.offsetHeight,
    y = r.bottom + 14;
  o.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + 'px';
  o.style.top = (y + h > innerHeight - 10 ? Math.max(10, r.top - h - 14) : y) + 'px';
  o.classList.remove('gel');
  void o.offsetWidth;
  o.classList.add('gel');
}
$('panel').addEventListener('pointerover', ev => {
  if (ev.pointerType === 'touch') return;
  const e = ev.target.closest(PANSEC);
  if (e === bilYer) return;
  bilgiSil();
  if (!e) return;
  bilYer = e;
  panNe(e);
  bilSaat = setTimeout(() => panAc(e), 140);
});
$('panel').addEventListener('pointerleave', bilgiSil);
$('panel').addEventListener('click', ev => {
  const e = ev.target.closest(PANDOK);
  if (e && matchMedia('(hover:none)').matches) {
    bilgiSil();
    bilYer = e;
    panAc(e);
  } else bilgiSil();
});
const parla = ev => {
  const h = ev.target.closest?.('[data-h]')?.dataset.h;
  document.querySelectorAll('.kare.parla').forEach(k => k.classList.remove('parla'));
  if (h) document.querySelectorAll('.kare')[h].classList.add('parla');
};
$('olay').addEventListener('pointerover', parla);
$('olay').addEventListener('focusin', parla);
$('tahta').addEventListener('click', ev => {
  const k = ev.target.closest('.kare.hedef');
  if (k && !yuruyor && S.f === 'yol') yuru(+k.dataset.n);
});
