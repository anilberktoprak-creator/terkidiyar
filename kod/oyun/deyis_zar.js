// DEYIS ZAR: deyiş, yoldaş kavgasında ara bulma, zarlı seçimin sahnesi
// DEYİŞ: tutan bir karşılaşma kulağında bir dize bırakabilir. Uzun süre dize gelmezse kendiliğinden gelir
function dizeKal(k, e) {
  delete S.sonuc.dz;
  S.diz ??= [];
  if (
    prova ||
    asil ||
    k.dus ||
    k.esik ||
    S.kart === 'son' ||
    S.sonuc.ok === false ||
    S.adim < 3 ||
    S.diz.length >= DEYIS.EN
  )
    return;
  if (
    !k.pir &&
    S.adim - (S.dizad || 0) < 5 &&
    Math.random() > 0.36 &&
    !(OZ('sair', 1) && S.sonuc.ok && S.sonuc.h === 'dil')
  )
    return;
  const i = DEYIS.sec(S.diz, k, e, S.sonuc.ton);
  if (i < 0) return;
  S.diz.push(i);
  S.dizad = S.adim;
  S.sonuc.dz = i;
}
// DEYİŞLE ARA BULMAK: iki yoldaşın kavgasında, üç dizeyle. Tutmazsa kavga masada kalır, yine birini seçersin
const araHuy = () => (guc('cezbe') > guc('dil') ? 'cezbe' : 'dil');
function araBul(i) {
  const k = HEPSI[S.kart],
    an = S.adim + S.kart;
  DEYIS.ac({
    ad: S.ad,
    elde: [...S.diz],
    b: 'Aralarına bir deyiş koy',
    x: `${k.cat.map(d => DOST_[d].kisa).join(' ile ')} seni dinleyecek.`,
    yuz: k.cat.map(d => yuzCiz(d)),
    ne: L => `${HUY[araHuy()]} zarı, gereken ${IZLER.araZor(L)}. Tutma şansı %${sans(araHuy(), IZLER.araZor(L))}`,
    dugme: L => `Söyle, şans %${sans(araHuy(), IZLER.araZor(L))}`,
    soyle(L, d) {
      if (S.f !== 'kart' || S.adim + S.kart !== an || !acikMi(k.c[i]) || !L.every(j => S.diz.includes(j))) return;
      yuruyor = 1;
      ++tur;
      // zar sahneden önce atılır: sahne sonunu bilsin diye. Oyuncu zarı sahnenin içinde görür
      const z = [zar(), zar()],
        son = gor => {
          yuruyor = 0;
          if (S.f === 'kart' && S.adim + S.kart === an) araSon(k, i, L, d, z, gor);
        };
      if (AZ) return DEYIS.soyle(d, L, () => son(0));
      const R = araHesap(L, z);
      SES.kis?.(0.2);
      SES.deyis?.();
      ANLAR.ara(
        {
          tip: S.tip,
          tk: S.tk,
          iki: k.cat.map(d => (d === 'ayici' ? 'ayici_' : d)),
          dize: d,
          ton: L.map(DEYIS.ton),
          uyak: DEYIS.uyak(L),
          zar: z,
          ad: HUY[araHuy()] + ' zarı',
          oldu: R.ok || R.yarim,
          soz: R.ok
            ? 'İkisi de başını salladı.'
            : R.yarim
              ? 'İkisi de sustu. Sözleri senin göğsüne oturdu.'
              : 'Meclis dağıldı. Biri haklı çıkacak.',
        },
        () => {
          SES.kis?.(1);
          son(1);
        },
      );
    },
  });
}
function araHesap(L, [a, b]) {
  const h = araHuy(),
    dd = IZLER.araZor(L),
    g = guc(h),
    top = zd(a) + zd(b) + g,
    ok = top >= dd || cift(a, b);
  return { h, dd, g, top, ok, yarim: !ok && top >= dd - PAY() };
}
function araSon(k, i, L, d, [a, b], gor) {
  if (Y('zaman') && S.zmn !== devirK()) {
    const { onc, ...e } = S;
    S.onc = JSON.stringify(e);
  }
  const { h, dd, g, top, ok, yarim } = araHesap(L, [a, b]),
    ad = t => t.replace('{a}', DOST_[k.cat[0]].kisa).replace('{b}', DOST_[k.cat[1]].kisa),
    z = `Zarlar ${a} ve ${b}, ${HUY[h]} ${g}. Toplam ${top}, gereken ${dd}.${top < dd && ok ? ' Ama zarlar çift, ebced tuttu.' : ''}`;
  kezSay('ara');
  S.r--;
  S.diz = S.diz.filter(j => !L.includes(j));
  S.dey = [d.join(' / '), ...(S.dey || [])].slice(0, 12);
  S.zar = [a, b];
  if (ok || yarim) {
    S.sonuc = { ok: true, y: yarim, h, z };
    zarGordu = gor;
    return sonuclan(
      k,
      k.c[i],
      yarim ? { h: -1 } : k.c[i][1],
      ad(yarim ? IZLER.ARA.kil : rast(IZLER.ARA.tuttu)),
      null,
      true,
    );
  }
  S.not = ad(IZLER.ARA.olmadi) + ' ' + z;
  kayit();
  zarGoster(gor ? null : HUY[h] + ' zarı', () => {
    ses('olmadi');
    ciz(1);
  });
}
function deyisAc() {
  DEYIS.ac({
    ad: S.ad,
    elde: [...S.diz],
    yer: KARELER[S.kon][2] === 'kadi' ? 'kadi' : KARELER[S.kon][1],
    yaz: ({ fz, ...e }) => etkiYaz(e) + (fz ? `, Feyz +${fz}` : ''),
    soyle(L, d) {
      if (S.f !== 'zar' || S.yapt.length >= HAK() || S.yapt.includes('deyis') || !L.every(i => S.diz.includes(i)))
        return;
      S.yapt.push('deyis');
      const yer = KARELER[S.kon][2] === 'kadi' ? 'kadi' : KARELER[S.kon][1],
        c = uygula(DEYIS.etki(L, yer));
      if (OZ('sair', 2)) c.push(...uygula({ fz: 3, r: 1 }));
      if (tak('Kırık kopuz')) c.push(...uygula({ h: 1 }).map(x => ['Kırık kopuz: ' + x[0], 0]));
      if (kok2('sair')) {
        c.push(...uygula({ h: 1 }).map(x => ['Yanık tel: ' + x[0], 0]));
        if (!kez('yaniktel', 1)) c.push(...uygula({ r: -1 }).map(x => ['Yanık tel: ' + x[0], 1]));
        kezSay('yaniktel');
      }
      const harc = kok2('sair') ? L.slice(0, 2) : L;
      S.diz = S.diz.filter(i => !harc.includes(i));
      S.dey = [d.join(' / '), ...(S.dey || [])].slice(0, 12);
      S.gun.unshift(`${adi(S.kon)}: “${d[0]}…” deyişini söyledin`);
      S.not = `${DEYIS.uyak(L) ? 'Uyak tuttu, dinleyen bir daha istedi.' : rast(['Söyledin, sustular, sonra biri mırıldanmaya başladı.', 'Sen bitirdin, onlar bitirmedi. Dize artık onların.', 'Bir çocuk ezberledi bile, yanlış ama güzel.'])} ${c.map(x => x[0]).join(', ') || 'Kimseye bir şey olmadı, olsun'}.`;
      saatler();
      bitti();
      kayit();
      const an = S.adim;
      yuruyor = 1;
      DEYIS.soyle(d, L, () => {
        yuruyor = 0;
        if (S.adim !== an) return;
        if (S.f === 'son')
          return gecis(() => {
            ciz(1);
            ses('nefir');
          });
        if (S.f === 'zar') isSonu();
      });
    },
  });
}
let zarGordu = 0; // zar kısa sahnede görüldüyse masada bir daha atılmaz
function goster(yazi, zarli) {
  kayit();
  const z = zarli && S.sonuc.z,
    n = ++tur;
  const bit = () => {
    if (n !== tur) return;
    ciz(1);
    const o = $('orta'),
      s = SOZ.find(q => q[0].test(yazi));
    o.className = '';
    void o.offsetWidth;
    if (s) CANLI.soz(s[1]);
    if (s && /Hav|Homm|Hırr/.test(s[1])) o.className = 'hayvanca';
    else if (z) KUKLA.sonuc(S.sonuc.ok, S.sonuc.h, S.sonuc.y);
    if (S.sonuc.pa) setTimeout(() => ses('akce'), z ? 600 : 250);
    if (z) {
      ses(S.sonuc.ok ? (S.sonuc.y ? 'kart' : 'tuttu') : 'olmadi');
      if (!S.sonuc.ok) {
        $('olay').classList.add('sars');
      } else {
        const [x, y] = CANLI.orta($('olay'));
        CANLI.kivilcim(x, y - 60, 34, 330);
      }
    }
  };
  const gordu = zarGordu;
  zarGordu = 0;
  if (!z || CANLI.az || gordu) return bit();
  ses('zar');
  const zk = CANLI.zarAt($('olay'), S.zar, HUY[S.sonuc.h] + ' zarı');
  yuruyor = 1;
  beklet(2100, () => {
    zk?.remove?.();
    bit();
  });
}
function basla_sec(i, b) {
  if (yuruyor) return;
  if (S.kart === 'son' && S.f === 'kart' && sonKart()[i][1] === 'harita') return anadoluAc();
  if (S.kart === 'son' && S.f === 'kart' && sonKart()[i][1] === 'yil') return yilDon();
  const kap = S.kart === 'son' && !sonKart()[i][2];
  if (kap) return;
  if (S.kart === 'son' && sonKart()[i][1] === 'istanbul')
    return FINAL.ac(
      {
        ad: S.ad,
        tip: S.tip,
        tk: S.tk,
        dost: S.dost.map(d => DOST_[d.id].kisa),
        yara: S.yara?.length,
        bey: say('bey'),
        ortak: say('ortak'),
        gun: HESAPGUNU.soru(S.hgun),
        mektup: SARAY.soru(S.mek),
      },
      (k, f) => sec(i, [k, f]),
    );
  {
    const c = S.f === 'kart' && S.kart !== 'son' && HEPSI[S.kart].c[i];
    if (c?.oyn) return oynat(c);
    if (c?.ara) return araBul(i);
    if (c?.yara && !CANLI.az) {
      yuruyor = 1;
      ++tur;
      const an = S.adim + S.kart,
        k = HEPSI[S.kart];
      return ANLAR.yara(
        {
          tip: S.tip,
          tk: S.tk,
          yara: c.yara,
          yer: ANLAR.yerli(),
          kim: KADRO.kimler(k).map(q => q.slice(1)),
          soz: c[0],
        },
        () => {
          yuruyor = 0;
          if (S.f === 'kart' && S.adim + S.kart === an) sec(i);
        },
      );
    }
  }
  if (CANLI.az) return sec(i);
  yuruyor = 1;
  ++tur;
  for (const q of $('olay').querySelectorAll('.sec button')) {
    q.disabled = true;
    q.classList.add(q === b ? 'secildi' : 'soldu');
  }
  ses('cerag');
  const [x, y] = CANLI.orta(b.querySelector('.cerag') || b);
  CANLI.kivilcim(x, y - 10, 16, 170);
  beklet(620, () => sec(i));
}
const tipNe = () => {
  const t = TIP[S.tip],
    k2 = window.MIRAS?.acikKok2?.() ? window.MIRAS.kok2(S.tip) : null;
  return `<b>${t[0]}.</b> ${t[1]}<br>Cezbe ${t[2].cezbe}, Cesaret ${t[2].cesaret}, Dil ${t[2].dil}. ${t[4]}.${k2 ? `<br><small><b>İkinci kök (8 çerağ):</b> ${k2[0]} — ${k2[1]}.</small>` : ''}`;
};
const HAK = () => (Y('sofra4') ? 3 : 2) + (kok('nefirci') && S.yapt.includes('nefir') ? 1 : 0),
  ortakV = () =>
    (dostum('gulbahar') ? 2 : 1) + (S.d === 3 ? 1 : 0) + Y('sofraA') + OZ('baci', 1) + (S.nasip === 'sofra' ? 1 : 0);
const toplaNe = () => {
  const t = (S.bol === 'tokat' ? TOPLA_YER : DIYAR().tas)[S.kon] || TOPLA[KARELER[S.kon][1]];
  if (!t) return t;
  const m = { ...t[1] };
  if (el('tahtaci')) m.K = (m.K || 0) + 1;
  if (Y('sofra1')) {
    const a = Object.keys(m).find(x => MAL[x] && m[x] > 0);
    if (a) m[a]++;
  }
  return [t[0], m];
};
