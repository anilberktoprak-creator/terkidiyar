// CIZIM: ekranı çizen büyük iş, diyarın kapanışı, yeni oyun
const AGACIK =
    '<path d="M16 30V16M16 22L7 14M16 20l9-8" stroke="#7a4a30" stroke-width="4" fill="none"/><g stroke="#2a1a18" stroke-width="1.500"><circle cx="7" cy="11" r="6" fill="#c9634a"/><circle cx="25" cy="10" r="6" fill="#5f9a5a"/><circle cx="16" cy="8" r="7" fill="#a98bcb"/></g>',
  devirK_ = t => {
    try {
      const e = JSON.parse(t);
      return e && e.yil !== undefined ? e.yil + '-' + e.d : '';
    } catch (e) {
      return '';
    }
  };
function ciz(odak) {
  cizim(odak);
  if (!asil) {
    perdeMuhur();
    window.ANLAR?.bak(S, AN);
    window.HATA?.saglam(S);
  }
}
function cizim(odak) {
  if (kurulu !== (BOLGE[S.bol] ? S.bol : 'tokat')) {
    if (!BOLGE[S.bol]) S.bol = 'tokat';
    bolgeKur(S.bol);
  }
  yuruyor = 0;
  tur++;
  atlaSil();
  bilgiSil();
  document.querySelectorAll('.zarlar').forEach(e => e.remove());
  const once = eski;
  if (S.f === 'kart' && !S.hep && HEPSI[S.kart] && S.kart !== 'son') for (const k of kartKapi(HEPSI[S.kart])) acKapi(k);
  kayit();
  const yeni = S.f === 'yeni';
  tasKoy(yeni ? -1 : S.kon);
  taslar(yeni);
  $('tahta').classList.toggle('sisteyim', !yeni && !!S.sk);
  {
    const g = S.f === 'kart' || S.f === 'sonuc' || S.f === 'bedel' ? HEPSI[S.kart]?.pir : null;
    $('mevsim').textContent = yeni ? '' : S.ruya ? 'Heyhat Sahrası' : g ? g[0] : `${S.d}. devir. ${DIYAR().mev[S.d]}`;
    $('mevbil').hidden = true;
    havaCiz(yeni);
    $('yerad').textContent = yeni
      ? 'Tokat, 1519. Bir kalenderi dervişinin masa oyunu.'
      : `${DIYAR().ad}, ${S.yil}. ${S.gez.length > 1 ? S.gez.length + ' diyar gördün.' : 'Bir kalenderi dervişinin masa oyunu.'}`;
    $('andugme').hidden = yeni || !!S.ruya || !acildi('gorev');
  }
  $('kar').style.display = S.d === 1 ? '' : 'none';
  $('cicek').style.display = S.d === 2 ? '' : 'none';
  $('ates').style.display = S.d >= 2 && !yeni ? '' : 'none';
  const kk = HEPSI[S.kart],
    kartta = S.f === 'kart' || S.f === 'sonuc' || S.f === 'bedel',
    dus = !!S.ruya;
  const yr = yeni
      ? 'tekke'
      : kartta && kk?.pir
        ? 'ruya'
        : dus
          ? kartta
            ? (uyanisMi(S.kart) && kk?.yr
                ? {}
                : {
                    d_agac: 'r_agac',
                    d_nemrud: 'r_ates',
                    d_sehir: 'r_sehir',
                    d_geyik: 'r_av',
                    d_behlul: 'r_kopru',
                    d_uyan: 'r_kulhan',
                    d_har1: 'ruya',
                    d_har2: 'r_ates',
                    d_har3: 'r_kopru',
                    d_dukkan: 'r_sehir',
                  })[S.kart] ||
              kk?.yr ||
              'ruya'
            : 'ruya'
          : kartta && kk?.yr && !dus
            ? kk.yr
            : kartta && S.kart === 'kadi_tovbe'
              ? 'kadi'
              : S.f === 'son' && (S.son === 'riza' || S.son === 'bizim')
                ? 'koy'
                : S.f === 'son' && S.son === 'fena'
                  ? 'ruya'
                  : KARELER[S.kon][2] === 'kadi'
                    ? 'kadi'
                    : KARELER[S.kon][2] === 'magara'
                      ? 'magara'
                      : DIYAR().sahne[S.kon] || KARELER[S.kon][1],
    yp = yeni || dus || (kartta && (kk?.zn || kk?.ack || kk?.sry)) ? '' : S.yapi[S.kon] || '',
    gor = kartta ? kk?.pir : null;
  {
    const z = $('zem');
    if (z.dataset.y !== yr) {
      if (z.dataset.y && !AZ) {
        const e = z.cloneNode();
        e.id = '';
        e.classList.add('eski');
        z.after(e);
        setTimeout(() => e.remove(), 950);
      }
      z.dataset.y = yr;
      z.style.backgroundImage = `url(${RESIM('sahne_' + yr)})`;
    }
    window.SAHNEOYNA?.vakit(vakit());
    window.SAHNEOYNA?.sec(yr, yeni || dus ? 0 : S.d);
    if (z.dataset.k !== String(S.kon) + S.f.startsWith('kart')) {
      z.dataset.k = String(S.kon) + S.f.startsWith('kart');
      KUKLA.yerDegisti();
    }
    document.documentElement.dataset.vakit = yeni || dus ? '' : vakit();
  }
  {
    const r = dus && kartta ? FASIL.resim(kk) : '';
    $('orta').classList.toggle('kusdonu', !!r && FASIL.kusMu(kk));
    if (r) $('sahne').innerHTML = r;
    else {
      $('sahne').innerHTML = yp && !gor ? `<g transform="translate(880 440) scale(.34)">${YAPIBUYUK.YAPI[yp]}</g>` : '';
      if (kartta && kk?.glg)
        $('sahne').insertAdjacentHTML(
          'beforeend',
          `<g class="glgyer" transform="translate(268 -4) scale(.76)"><g class="glgs">${dervisSvg(TIP[S.glg?.tip] ? S.glg.tip : 'meczup').replace(/ id="kol"/, '')}</g></g>`,
        );
    }
  }
  const rutbe = yeni ? { g: 0, t: 0, o: 0 } : S.rut;
  kilikGiy(S.tip, yeni ? [] : S.tk, rutbe, yeni ? null : S.tk);
  nisanTak(rutbe);
  $('hayvan').style.display = gor ? 'none' : '';
  KADRO.ciz({
    S,
    k: kk,
    ne: S.f,
    yeni,
    dus,
    pir: gor,
    kon: S.bol + S.kon,
    mc: S.f === 'kart' && S.kart !== 'son' && kk ? meclis(kk) : null,
  });
  document.documentElement.dataset.kor = yeni
    ? 1
    : S.f === 'kart' && HEPSI[S.kart]?.hesap
      ? 'm' // Hesap Günü: kenarlardan meşale ışığı vurur
      : dus
        ? 'r'
        : gor
          ? Math.max(3, portreKademe(S.h))
          : portreKademe(S.h);
  // Şüphe 8 ve üstünde ekranın köşeleri kararır, ağır ağır soluk alır (#supgol)
  document.documentElement.classList.toggle('supheli', !yeni && !dus && S.f !== 'son' && S.s >= 8);
  document.documentElement.classList.toggle('duste', dus);
  $('dus3').innerHTML =
    S.f === 'kap'
      ? S.ruya.kap
          .map(
            id =>
              `<button data-kap="${id}"><svg viewBox="0 0 64 64" aria-hidden="true">${DUS_IK[id] || ''}</svg>${HEPSI[id].kapi}</button>`,
          )
          .join('')
      : '';
  mulkCiz();
  mevsimCiz(yeni);
  gorevIsaret();
  zarCiz();
  olcuCiz(yeni);
  if (dAcik && !yeni) defterAc(dAcik);
  kunyeCiz(yeni);
  $('gunce').innerHTML = S.gun.length
    ? S.gun
        .slice(0, 9)
        .map(g => `<li>${esc(g)}</li>`)
        .join('')
    : '<li>Henüz yola çıkılmadı.</li>';
  const o = $('olay'),
    yer = S.ruya
      ? 'Heyhat Sahrası'
      : S.zn
        ? S.zn.ac
          ? 'Ocak başı'
          : 'Kale'
        : S.sry && kk?.sry
          ? 'Topkapı'
          : KARELER[S.kon][0].replace('- ', '');
  let H = '';
  const not = S.not ? `<p><b>${esc(S.not)}</b></p>` : '';
  if (yeni)
    H = `<h2>Dört vuruş</h2><p>Ustura önce sakala değdi: dünya sevgisi. Sonra bıyığa: benlik. Sonra saça: kibir. En son kaşa: perde. Pir aynayı uzattı. “Bu yüzü kimse tanımaz,” dedi. “Artık istediğin yere gidebilirsin.”</p><label for="ad"><b>Sana ne desinler?</b></label><input id="ad" maxlength="24" value="${esc(S.ad || 'Üryan Abdal')}"><p class="sor"><b>Yola kim çıkıyor?</b></p><div class="huylar" role="radiogroup" aria-label="Karakterin">${Object.entries(
      TIP,
    )
      .map(
        ([i, t]) =>
          `<label><input type="radio" name="tip" value="${i}" ${i === S.tip ? 'checked' : ''}>${kilikBas(i)}<span><b>${t[0]}</b></span></label>`,
      )
      .join(
        '',
      )}</div><div id="tipne">${tipNe()}</div><p class="sor"><b>Hangi kapıdan gireceksin?</b></p>${zorSec('zrl')}${(() => {
      const cAcik = MIRAS.cileAcik?.(),
        em = MIRAS.emanetler();
      if (!cAcik && !em.length) return '';
      return `<details class="cile-kutu"${!cAcik && em.length ? ' open' : ''}><summary>${cAcik ? 'Çileler ve Tekke Emaneti' : 'Tekke Emaneti'} <small>${
        (cAcik
          ? S.cile?.length
            ? `${S.cile.length} çile seçili`
            : 'İsteğe bağlı ustalık mühürleri'
          : 'Önceki dervişinden miras') + (S.emanet ? ` · Emanet: ${esc(S.emanet.esya)}` : '')
      }</small></summary>${
        cAcik
          ? `<div class="cile-liste">${MIRAS.CILELER.map(
              q =>
                `<label class="cile-sec"><input type="checkbox" name="cile" value="${q.id}" ${S.cile?.includes(q.id) ? 'checked' : ''}><svg viewBox="0 0 48 48" aria-hidden="true">${q.ik}</svg><span><b>${q.ad}</b>${q.yuk}<small>${q.tat}</small></span></label>`,
            ).join('')}</div>`
          : ''
      }${
        em.length
          ? `<div class="emanet-sec"><b>Tekke Emaneti (isteğe bağlı; nadir eşya Şüphe +2, diğerleri +1 ve Rızık −1)</b><div class="emanet-liste"><label><input type="radio" name="emanet" value="" ${!S.emanet ? 'checked' : ''}><span>Emanetsiz (saf yol)</span></label>${em
              .map(x => {
                const y = MIRAS.YAMALAR[x.yama],
                  bd = MIRAS.emanetBedel ? MIRAS.emanetBedel(x.esya) : { s: 1, r: -1 };
                return `<label><input type="radio" name="emanet" value="${esc(x.id)}" ${S.emanet?.id === x.id ? 'checked' : ''}><svg viewBox="0 0 48 48" aria-hidden="true">${ESYALAR[x.esya]?.[3] || ''}</svg><span><b>${esc(x.esya)}</b>${y ? ` (${y.ad})` : ''} · ${esc(x.ad)} <small>Şüphe +${bd.s}, Rızık ${bd.r}</small></span></label>`;
              })
              .join('')}</div></div>`
          : ''
      }</details>`;
    })()}<label class="hepac"><input type="checkbox" id="hepac" ${S.hep ? 'checked' : ''}><span><b>Bütün kapılar açık</b><small>Oyunu biliyorsan işaretle. Boş bırakırsan her şey sırası gelince açılır, Muharrem Dede anlatır.</small></span></label><button class="ana" data-a="basla">Yola çık</button>`;
  const ip = yeni ? '' : ipucu(),
    IP = ip ? `<p class="ipucu"><b>Muharrem Dede</b> ${ip}</p>` : '',
    gn = !yeni && S.kon && !S.ruya ? gonul() : 0,
    GN = gn ? ` <span class="gonul" title="Buranın gönlü ${gn}/5">${'♥'.repeat(gn)}</span>` : '';
  if (S.f === 'zar') {
    const L = isler(),
      kal = HAK() - S.yapt.length,
      ac = q =>
        q[0].startsWith('sar_')
          ? `${YARA[q[0].slice(4)][0]} geçer. ${q[2].r ? 'Rızık −1' : 'Bedelsiz'}`
          : q[0] === 'dilen'
            ? `${S.ny?.id === 'dilen' ? 'Niyetini bozar. ' : ''}Rızık +${1 + dilenEk() + ayiEk()}${rut('g', 1) ? '' : ' ya da +' + (2 + dilenEk() + ayiEk())}${S.h > 6 ? ', Hâl −1' : ''}`
            : q[0] === 'hayrat'
              ? `Her malzemeden 2 gider. Gönül +1, Feyz +${HAYRAT}`
              : q[0] === 'insa'
                ? 'Aşevi, çeşme, zaviye…'
                : q[0] === 'esrar'
                  ? `Bir meclis kurulur. Cür’a −1${kusYol() ? '. ' + DOST_[kusYol().id].kisa + ' yumuşar' : ''}`
                  : q[0] === 'siz'
                    ? 'Bir söylenti bırak. Devirde bir'
                    : q[0] === 'bayrak'
                      ? 'Üç yolu var, zar ister. Devirde bir'
                      : q[0] === 'siskar'
                        ? 'Sonraki yolda tek zar. Bey toprağında bac yok'
                        : q[0] === 'tezgah'
                          ? q[3]
                            ? 'Bu devirde alacağını aldın'
                            : 'Eşya al, hakkından yemez. Devirde bir'
                          : q[0] === 'isle'
                            ? 'Üstündeki bir eşyaya mühür ya da yama vur'
                            : q[0] === 'deyis'
                              ? S.diz.length < 3
                                ? `3 dize gerek, sende ${S.diz.length}`
                                : `${S.diz.length} dizen var, üçünü birleştir`
                              : q[0] === 'uyu'
                                ? 'Heyhat Sahrası, ' + (tak('Müttekâ') ? 'dört' : 'üç') + ' durak'
                                : q[0] === 'sema'
                                  ? etkiYaz(q[2]) +
                                    (S.yara?.length ? '. Üç dönüş yarayı uyuşturur' : '. Döndükçe artar')
                                  : etkiYaz(q[2]) || 'Bir avuç adak';
    H = `<p class="yer">${yer}${GN}</p><h2>${S.kon ? 'Konakta' : 'Yol seni bekliyor'}</h2>${IP}${not}${HATIRA.niyetSatir()}<p>${kal > 0 ? `Yola çıkmadan ${kal === 3 ? 'üç iş' : kal === 2 ? (S.yapt.length ? 'iki iş daha' : 'iki iş') : 'bir iş daha'} yapabilirsin.` : 'Bu konakta yapacağını yaptın.'} ${(n => {
      const y = yolRizik(S.adim + 1);
      return y
        ? `Bu yürüyüş ${y} Rızık götürür${sofraYuk(S.adim + 1) ? ', sofran kalabalık' : ''}.`
        : 'Bu yürüyüş Rızık götürmez.';
    })()}</p>${havaSatir()}${perdeSatir()}${yaraIpucu(L)}${gorevler(S.kon)
      .map(
        q =>
          `<button class="gvb ${q[0]}" data-gb="${q[0]}" data-g="${q[1]}" ${q[4] ? 'disabled' : ''}>${yuzYeni(GOREV[q[1]].yuz)}<span>${q[2]}<small>${q[3]}</small></span></button>`,
      )
      .join('')}${
      gecitte() && acikDiyar().length
        ? `<button class="gvb harb" data-har="1"><svg class="yuz" viewBox="-8 -8 48 48">${IK.yol}</svg><span>Anadolu haritasını aç<small>${acikDiyar()
            .map(i => BOLGE[i].ad)
            .join(', ')} yolu açık</small></span></button>`
        : ''
    }<div class="uc isler">${L.map(q => `<button data-e="${q[0]}" ${q[3] ? 'disabled' : ''}>${q[1]}<small>${ac(q)}</small></button>`).join('')}</div><button class="ana" data-a="yuru">Zar at</button>`;
  }
  if (S.f === 'isle') {
    const uygun = S.tk.filter(n => !S.yama?.[n]);
    if (!uygun.includes(S.isles)) S.isles = uygun[0] || '';
    H = `<p class="yer">${yer}${GN}</p><h2>Ocakta eşya işle</h2><p>Üstündeki bir eşyaya tek seferlik yama ya da mühür vurursun. Her işlemenin bir gücü, bir bedeli var. Heybende: ${Object.keys(
      MAL,
    )
      .slice(0, 4)
      .map(a => `${MAL[a][0]} ${S.mz[a]}`)
      .join(', ')}.</p>${
      uygun.length
        ? `<div class="isle-adim"><div class="isle-esya">${uygun
            .map(
              n =>
                `<button data-isles="${esc(n)}" class="${n === S.isles ? 'secili' : ''}">${esyaCiz(n)}<span>${esc(n)}</span></button>`,
            )
            .join('')}</div><div class="yapilar isle-yama">${Object.values(MIRAS.YAMALAR)
            .map(y => {
              const yet = Object.entries(y.bedel).every(([a, v]) => S.mz[a] >= v),
                varZaten = MIRAS.yamaVar(S, y.id),
                kep = y.id === 'golge' && S.isles === 'Çoban kepeneği',
                engel = varZaten ? 'Bu yama üstünde zaten var.' : kep ? 'Çoban kepeneğiyle çakışır.' : '';
              return `<button data-yama="${y.id}" ${yet && !engel ? '' : 'disabled'}><svg class="es" viewBox="0 0 48 48" aria-hidden="true">${y.ik || ''}</svg><span>${y.ad}</span><small><b>${y.arti}</b> · ${y.yuk}. ${engel || y.soz}</small><small class="bd">${Object.entries(
                y.bedel,
              )
                .map(([a, v]) => `<i class="${S.mz[a] < v ? 'yok' : ''}">${malCiz(a)}${v}</i>`)
                .join('')}</small></button>`;
            })
            .join('')}</div></div>`
        : '<p>Üstünde işlenecek eşya kalmadı.</p>'
    }<button class="yan" data-a="insayok">Vazgeç</button>`;
  }
  if (S.f === 'tezgah')
    H = `<p class="yer">${yer}</p><h2>Tezgâh</h2><p>“Her şeyin karşılığı var,” diyor tezgâhtar, “akçeden başka.”</p><div class="yapilar tez">${tezgah()
      .map(
        n =>
          `<button data-al="${n}" ${Object.entries(tezBedel(n)).every(([a, v]) => S.mz[a] >= v) ? '' : 'disabled'}>${esyaCiz(n)}<span>${n}</span><small>${ESYALAR[n][1]}. ${YERLER[ESYALAR[n][0]][0]} taşınır.</small><small class="bd">${Object.entries(
            tezBedel(n),
          )
            .map(([a, v]) => `<i class="${S.mz[a] < v ? 'yok' : ''}">${malCiz(a)}${v}</i>`)
            .join('')}</small></button>`,
      )
      .join('')}</div><button class="yan" data-a="insayok">Vazgeç</button>`;
  if (S.f === 'semah') {
    const m = S.sem,
      son = m.n >= SEMSON,
      dl = semDolu();
    H = `<p class="yer">${yer}${GN}</p><h2>Semah</h2><div class="semd" role="img" aria-label="${m.n}. dönüş, en çok ${SEMSON}">${[1, 2, 3, 4].map(i => `<i class="${i <= m.n ? 'v' : ''}"></i>`).join('')}</div><p><b>${SEMSOZ[m.n]}</b></p>${m.z ? `<p class="zr">${m.z}</p>` : ''}<p>Durursan <b>Hâl +${m.h}</b> senin. ${son ? 'Bundan ötesi yok.' : dl ? 'Hâlin dolmak üzere, fazlası taşar.' : 'Bir daha dönersen Hâl 1 artar. Düşersen ' + (semYari() ? 'kazancın yarıya iner, <b>Kınanma +1</b>.' : 'kazancın gider, <b>Kınanma +1, Şüphe +1</b>.')}${m.n < 3 && S.yara?.length ? ' Üçüncü dönüşten sonra yaranı bedelsiz sararsın. Sarmazsan yolda bazı gözler bu izi tanır.' : ''}${m.n < 4 && semYol() ? ' Dördüncüde seyredenlerden biri ardına düşer.' : ''}</p><div class="uc isler semb"><button data-sm="dur">Dur<small>Hâl +${m.h}</small></button>${asil && !egIzin.includes('ritim') ? '' : `<button data-sm="ritim" class="ritb" ${son || dl ? 'disabled' : ''}>Ritimle dön<small>${son || dl ? 'Yeter' : 'Bendire uy, vuruşta bas'}</small></button>`}<button data-sm="don" ${son || dl ? 'disabled' : ''}>${asil ? 'Bir daha dön' : 'Zarla dön'}<small>${son || dl ? 'Yeter' : `Ayakta kalma %${sans('cezbe', semHedef())}, Cezbe zarı`}</small></button></div>`;
  }
  if (S.f === 'soylenti') {
    const w = S.siz || sizKim(),
      T = IZLER.IZ[w],
      p = y => `Dil zarı, tutma şansı %${sans('dil', sizZor(w, y))}`,
      n = w === 'izci' ? 'Hafiye 2 yürüyüş geri kalır' : 'Emin yön değiştirir, Teftiş −2',
      kp = y => w === 'emin' && !sizYer(y).length;
    H = `<p class="yer">${yer}${GN}</p><h2>${T.b}</h2>${IP}<p>${T.x} Tutmazsa Şüphe +2.</p><div class="sec">${[
      [
        'geri',
        'Geri yola yolla',
        kp(-1) ? 'Geride gidecek yeri yok' : `${p(-1)}. ${n}`,
        kp(-1),
        w === 'izci' ? 'Geri yürürsen yalan çözülür.' : '',
      ],
      [
        'ileri',
        'İleri yola yolla',
        kp(1) ? 'İleride gidecek yeri yok' : `${p(1)}. ${n}`,
        kp(1),
        w === 'izci' ? 'İleri yürürsen yalan çözülür.' : '',
      ],
      [
        'adak',
        'Bir çobana adak ver, o konuşsun',
        `Zar yok. Adak −1, ${w === 'izci' ? 'hafiye 1 yürüyüş geri kalır' : 'Teftiş −1'}`,
        S.mz.A < 1,
        '',
      ],
    ]
      .map(
        (q, i) =>
          `<button data-siz="${q[0]}" ${q[3] ? 'disabled' : ''} style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${q[1]}</span><small>${q[2]}. ${q[3] ? '' : q[4]}</small></button>`,
      )
      .join(
        '',
      )}<button data-a="insayok" style="animation-delay:.5s">${CERAG}<span>Vazgeç</span><small>Bugün yalan yok.</small></button></div>`;
  }
  if (S.f === 'bayrak') {
    const Q = HESAPGUNU.BAYRAK;
    H = `<p class="yer">${yer}${GN}</p><h2>${Q.b}</h2>${IP}<p>${Q.x}</p><div class="sec">${Object.entries(Q.yol)
      .map(([y, q], i) => {
        const kp = bayrakKapali(y),
          p = sans(q.huy, bayrakZor(q));
        return `<button data-byr="${y}" ${kp ? 'disabled' : ''} style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${q.ad}</span><small>${kp || `${HUY[q.huy]} zarı. ${q.pay ? 'Rızık −1. ' : ''}Tutarsa ${etkiYaz(q.e)}${q.ek ? ', ' + q.ek : ''}. Tutmazsa ${q.kot}.`}</small>${kp ? '' : `<span class="o ${p < 40 ? 'az' : p < 67 ? 'orta' : ''}">%${p}<span>şans</span></span>`}</button>`;
      })
      .join(
        '',
      )}<button data-a="insayok" style="animation-delay:.5s">${CERAG}<span>Vazgeç</span><small>Bez biraz daha sallansın.</small></button></div>`;
  }
  if (S.f === 'insa')
    H = `<p class="yer">${yer}${GN}</p><h2>Ne kuralım?</h2><p>Heybende: ${Object.keys(MAL)
      .slice(0, 4)
      .map(a => `${MAL[a][0]} ${S.mz[a]}`)
      .join(', ')}.</p><div class="yapilar">${Object.entries(YAPI)
      .map(
        ([id, y]) =>
          `<button data-k="${id}" ${karsila(y) && !dolu(id) ? '' : 'disabled'}>${yapiCiz(id)}<span>${y.ad}</span><small>${dolu(id) ? 'Bundan daha fazlasına gerek yok' : y.ne}</small><small class="bd">${Object.entries(
            bedeli(y),
          )
            .map(([a, v]) => `<i class="${S.mz[a] < v ? 'yok' : ''}">${malCiz(a)}${v}</i>`)
            .join('')}</small></button>`,
      )
      .join('')}</div><button class="yan" data-a="insayok">Vazgeç</button>`;
  if (S.f === 'yol') {
    const y = yollar();
    H = `<p class="yer">${yer}</p><h2>${S.tay ? 'Tayy-i mekân' : S.nef ? 'Nefesin seni nereye götürsün?' : 'Hangi yoldan?'}</h2><p>${S.nef ? 'Zarı dinlemiyorsun. İstediğin kadar ileri.' : S.tay ? 'Haritada parlayan duraklardan birine bas. Yol kalmadı, yalnız varmak var.' : S.zar.length === 1 ? `Siste tek zar yuvarlandı: ${S.zar[0]}. Bey toprağından bac ödemeden geçersin.` : new Set(S.zar).size === 1 ? `Zarların hepsi ${S.zar[0]}.` : `Zarlar ${S.zar.slice(0, -1).join(', ')} ve ${S.zar.at(-1)}. Birini seç.`}${!S.tay && S.d === 1 && !Y('sefer2') && (DIYAR().kar || []).length ? ' Kar altındaki duraklar atlanır.' : ''}${kural('dersim') && !S.nef && Math.max(...S.zar) > 4 ? ' Yol sarp, bir çırpıda en çok 4 durak.' : ''}${havaT() === 'firtina' && !S.nef && !S.tay && Math.max(...S.zar) > 3 ? ' ' + havaAd() + ' var, bir çırpıda en çok 3 durak.' : ''}${havaT() === 'sis' && !S.tay ? ' Sis çökmüş, iki durak ötesi seçilmiyor.' : ''} ${S.tay ? '' : 'Tahtada parlayan kareye de basabilirsin.'}</p><div class="yollar">${(S.tay
      ? []
      : y
    )
      .map(([n, h], i) => {
        const q = KARELER[h % 24],
          m = S.mulk[h];
        if (h < 24 && sisli(h))
          return `<button data-y="${n}" data-h="${h}" class="sisy" style="animation-delay:${0.1 + i * 0.07}s;--r:#cfd8de">${HAVA.simge('sis')}<span>Sisin içi</span><small>${n < 0 ? -n + ' geri' : h - S.kon + ' ileri'}</small></button>`;
        return `<button data-y="${n}" data-h="${h % 24}" style="animation-delay:${0.1 + i * 0.07}s;--r:${RENK[q[1]]}"><svg viewBox="0 0 48 48" aria-hidden="true">${SG.yer(q)}</svg><span>${h === 24 ? adi(0) : q[0].replace('- ', '')}</span><small>${n < 0 ? -n + ' geri' : h - S.kon + ' ileri'}${h === 24 ? '. Devir biter' : m === 'bey' ? `. <b class="kt">Beyin malı</b>${S.sk ? ', siste geçersin' : ''}` : m === 'ortak' ? '. <b class="iy">Ortak</b>' : ''}</small></button>`;
      })
      .join(
        '',
      )}</div>${S.tay ? '<button class="yan" data-a="tayyok">Vazgeç, zarı dinle</button>' : Y('mekan') && S.nf >= 2 && !S.nef ? '<button class="yan tayb" data-a="tay">Tayy-i mekân, dilediğin durağa var <b>2 Nefes</b></button>' : ''}${S.tay ? '' : S.nef ? '<button class="yan" data-a="nefyok">Vazgeç, zarı dinle</button>' : S.nf && acildi('nf') ? `<button class="yan" data-a="nef">Nefes harca, yolu kendin seç <b>${S.nf} nefesin var</b></button>` : ''}`;
  }
  if (S.f === 'kap')
    H = `<p class="yer">Heyhat Sahrası</p><h2>${['Uykuya vardın', 'Çöl sürüyor', 'Bir durak daha', 'Son durak'][S.ruya.n >= 2 + tak('Müttekâ') ? 3 : S.ruya.n]}</h2>${IP}<p>${[`${DIYAR().ad} yok, yol yok, zar yok. Kumun üstünde üç şey görünüyor. Hangisine yürürsen o yaklaşacak.`, 'Arkana baktın, geldiğin yer silinmiş. Yine üç şey görünüyor.', 'Müttekâna yaslandın, uyku seni bırakmadı. Üç şey daha görünüyor.', 'Ufuk ağarıyor. Uyanmadan bir yere daha varabilirsin.'][S.ruya.n >= 2 + tak('Müttekâ') ? 3 : S.ruya.n].replace(/([üÜ])ç şey/, (m, u) => (S.ruya.kap.length > 3 ? (u === 'ü' ? 'dört' : 'Dört') + ' şey' : m))}</p><div class="kapilar">${S.ruya.kap.map((id, i) => `<button data-kap="${id}" style="animation-delay:${0.15 + i * 0.12}s"><svg viewBox="0 0 64 64" aria-hidden="true">${DUS_IK[id] || ''}</svg><span>${HEPSI[id].kapi}</span></button>`).join('')}</div>`;
  if (S.f === 'bedel') {
    const k = HEPSI[S.kart];
    H = `<p class="yer">${yer}</p><h2>Oldu, ama bedeli var</h2><p>${S.sonuc.z} Kıl payı kaldı. İstediğini alırsın, karşılığında bir şey bırakırsın.</p><div class="sec">${S.sonuc.b.map((b, i) => `<button data-i="${i}" style="animation-delay:${0.2 + i * 0.1}s">${CERAG}<span>${b.y}</span><small>${b.n}</small></button>`).join('')}</div>`;
  }
  if (S.f === 'kart') {
    const k = HEPSI[S.kart],
      son = S.kart === 'son';
    const oz = c =>
        c.yol
          ? ` <em class="oz" style="color:${MADEN[c.yol[1]]}">${RUTBE[c.yol[0]].ad} ${ROMA[c.yol[1]]}</em>`
          : c.tip
            ? ` <em class="oz">${TIP[c.tip][0]}</em>`
            : c.dost
              ? ` ${yuzCiz(c.dost)}<em class="oz">${DOST_[c.dost].kisa}</em>`
              : c.yara
                ? ` <em class="yrk">${yaraCiz(c.yara)}${YARA[c.yara][0]}</em>`
                : c.ara
                  ? ' <em class="oz">Deyiş</em>'
                  : '',
      mc = son ? [] : meclis(k),
      yz = i =>
        mc
          .filter(m => m.en === i)
          .map(m => yuzCiz(m.id))
          .join(''),
      tr = c =>
        k.id.startsWith('bast') || ozelK(k)
          ? ''
          : acildi('dar') && uyum(c) > 0
            ? ' <b class="ters">Huyuna ters.</b>'
            : '',
      ny = c => (HATIRA.bozar(c) ? ' <b class="ters">Niyetini bozar.</b>' : ''),
      ct = i => (k.cat ? `<b>${HATIRA.tarafYaz(k, i)}</b>` : '');
    H = `<p class="yer">${yer}${GN}</p>${k.cat ? k.cat.map(d => yuzCiz(d, 'iri')).join('') : k.dost ? yuzCiz(k.dost, 'iri') : k.gorev ? yuzYeni(k.yuz, 'iri') : ''}${ozEtiket(k)}<h2>${k.b}</h2>${IP}${not}<p>${CANLI.belirt(
      ozMetin(
        ozGiris(k) +
          (k.esik && S.retz?.[k.esik[0]]
            ? 'Geçen sefer istememiştin, kimse de ısrar etmedi. Aradan zaman geçti, aynı söz yeniden açıldı. '
            : '') +
          yerel(k.x2 && (k.id === 'teftis' ? S.gk.teftis > 1 : S.deli) ? k.x2 : k.x)
            .replace('{iz}', S.izne?.[0] || 'Bir iş')
            .replace('{yer}', S.izne?.[1] || 'yol')
            .replace('{deyis}', S.dey?.[0] || 'Yolun sözü yolda kalır')
            .replace('{em_esya}', S.emanet?.esya || 'emaneti')
            .replace('{em_ad}', S.emanet?.ad || 'eski bir derviş')
            .replace(
              '{em_soz}',
              S.emanet?.sonad
                ? `“${S.emanet.sonad}” diye anılır olmuş, adı hâlâ hanlarda gezer.`
                : 'Yolu buradan geçmiş, izi hâlâ tazedir.',
            ),
      ),
    )}</p>${k.esik ? esikCiz(k.esik) : ''}${k.cat && (S.diz?.length || 0) < 3 && kez('ara', 1) ? '<p class="zr">Kulağında üç dize olsaydı aralarına bir deyiş koyabilirdin.</p>' : ''}<div class="sozler">${hatir(k)}${meclisCiz(mc)}</div><div class="sec">${(son
      ? sonKart()
      : k.c
    )
      .map((c, i) => {
        if (!son && !acikMi(c)) return '';
        if (son)
          return `<button class="${c[1] === 'istanbul' && c[2] ? 'enbuyuk' : ''}" data-i="${i}" style="animation-delay:${0.25 + i * 0.09}s" ${c[2] ? '' : 'disabled'}>${CERAG}<span>${c[0]}</span><small>${c[3]}</small></button>`;
        if (!Array.isArray(c[1]))
          return `<button data-i="${i}" ${c.yara ? 'class="yarali" ' : ''}style="animation-delay:${0.35 + i * 0.1}s">${CERAG}<span>${c[0]}${oz(c)}${yz(i)}</span><small>${ct(i)}${c.ne || etkiYaz(c[1]) || (k.gorev ? 'Bir şey değişmez' : 'Belli etmez')}.${tr(c)}${ny(c)}</small></button>`;
        const by = sans(c[1][0], hedef(c) - PAY()) - sans(c[1][0], hedef(c)),
          y = sans(c[1][0], hedef(c)),
          kotu = kotuE(c, c[6] && S.deli ? c[6][0] : c[4]);
        return `<button data-i="${i}" style="animation-delay:${0.35 + i * 0.1}s">${CERAG}<span>${c[0]}${oz(c)}${yz(i)}</span><small>${ct(i)}${HUY[c[1][0]]} zarı.${zorluk(c) ? ` ${zorluk(c) > 0 ? 'Zorlaştı +' : 'Kolaylaştı −'}${Math.abs(zorluk(c))}.` : ''}${tr(c)}${ny(c)}${c[6] && S.deli ? ' Numaranı biliyorlar.' : ''}${c[2]?.e && !S.e.includes(c[2].e) ? ` Tutarsa ${c[2].e}.` : ''}${kotu.s > 0 && supOn(kotu.s).v ? ' Tutmazsa Şüphe artar.' : kotu.r < 0 ? ' Tutmazsa Rızık azalır.' : ''}</small><span class="o ${y < 40 ? 'az' : y < 67 ? 'orta' : ''}">%${y}<span>${by ? `+%${by} bedelli` : 'şans'}</span></span></button>`;
      })
      .join('')}</div>${TARIHNOT.ciz(k.n)}${sozBag(k)}`;
  }
  if (S.f === 'sonuc') {
    const k = HEPSI[S.kart];
    H = `<p class="yer">${yer}</p><h2>${k.b}</h2>${IP}${S.sonuc.z ? `<p><b>${S.sonuc.y ? 'Oldu, bedelini ödedin.' : S.sonuc.ok ? 'Tuttu.' : 'Tutmadı.'}</b> ${S.sonuc.z}</p>` : ''}<p>${CANLI.belirt(HEPSI[S.kart].bol ? S.sonuc.t : yerel(S.sonuc.t))}</p><ul class="cip">${S.sonuc.c.map(c => `<li class="${c[1] ? 'kotu' : ''}">${c[0]}</li>`).join('')}</ul>${S.sonuc.izBirakti ? '<p class="hat-iz">✦ Bu söz burada kalmadı.</p>' : ''}${S.sonuc.yara ? yaraKutu(S.sonuc.yara) : ''}${S.sonuc.dz !== undefined ? DEYIS.kutu(S.sonuc.dz) : ''}${S.sonuc.m?.length ? `<div class="tepki">${S.sonuc.m.map(([id, v]) => `<span class="${v < 0 ? 'kt' : 'iy'}">${yuzCiz(id)}${DOST_[id].kisa} ${v > 0 ? 'memnun' : 'küstü'}</span>`).join('')}</div>` : ''}${S.hm ? `<button class="gvb himb" data-agac="1"><svg class="yuz" viewBox="-6 -6 44 44">${AGACIK}</svg><span>${S.hm} Himmetin var<small>Yol ağacından bir dal aç</small></span></button>` : ''}${S.onc && Y('zaman') && S.zmn !== devirK_(S.onc) ? `<button class="yan tayb" data-a="geri">Tayy-i zaman, bu seçimi geri sar <b>devirde bir</b></button>` : ''}<button class="ana" data-a="devam">Devam et</button>${TARIHNOT.ciz(k.n)}${sozBag(k)}`;
  }
  if (S.f === 'son') {
    const s = SONLAR[S.son];
    H = `${{ terk: 1, taht: 1 }[S.son] ? `<div class="finres" data-film="${S.son === 'terk' ? 'tahtbos' : 'oturus'}"></div>` : ''}<h2>${s[0]}</h2>${window.SONSAHNE?.var(S.son) ? '<button class="yan sonizle" data-son-izle="1">Sahneyi yeniden izle</button>' : ''}<button class="yan menoku" data-men="1">Menakıbnameni oku</button><p>${CANLI.belirt(yerel(s[1]))}</p>${{ terk: 1, taht: 1 }[S.son] ? FINAL.ozet(S.fin) : ''}<p><b>Devletin defteri:</b> ${yerel(DEFTER[S.son])}</p><p>${S.ilk === 'isyan' ? 'Önce borular çalmıştı, emin sonra geldi.' : S.ilk === 'teftis' ? 'Önce emin gelmişti, borular geç kaldı.' : 'Ne emin yetişti ne borular.'} Geride beyin ${say('bey')} yeri, halkın ${say('ortak')} ortak yeri kaldı.${
      Object.keys(S.yapi).length
        ? ' Ayakta kalanlar: ' +
          Object.entries(S.yapi)
            .map(([i, y]) => adi(i) + ' ' + YAPI[y].ad.toLocaleLowerCase('tr'))
            .join(', ') +
          '.'
        : ''
    }${S.dost.length && S.son !== 'molla' ? ' Son güne kadar yanında: ' + S.dost.map(d => DOST_[d.id].kisa).join(', ') + '.' : ''}</p>${
      ['g', 't', 'o'].some(y => S.rut[y])
        ? `<p>Rütbelerin: ${['g', 't', 'o']
            .filter(y => S.rut[y])
            .map(y => `${RUTBE[y].ad} ${ROMA[S.rut[y]]}, ${RUTBE[y].b[S.rut[y] - 1][0]}`)
            .join('. ')}.</p>`
        : ''
    }<p><b>${esc(S.ad)}</b> yolu Hâl ${S.h}, Kınanma ${S.k} ve ${S.son === 'molla' ? 'yoldaşsız' : S.y + ' yoldaşla'} bitirdi.</p>${(() => {
      const iyiSon = !['zindan', 'aclik', 'molla'].includes(S.son),
        aday = iyiSon ? S.e.filter(n => ESYALAR[n]?.[0]) : [];
      if (!aday.length) return '';
      return `<div class="emanet-birak"><h3>Tekke emaneti bırak</h3><p>${
        S.emBirak
          ? `<b>${esc(S.emBirak)}</b> rafa ayrıldı. Sonraki yolculuğunda yeni dervişin bu emaneti bedeliyle (Şüphe +1, Rızık −1) yanında götürebilir.`
          : 'Bu yolculuktan tek bir eşyayı (varsa yamasıyla) sonraki dervişlerine emanet bırakabilirsin.'
      }</p><div class="em-butonlar">${aday
        .map(n => {
          const y = MIRAS.YAMALAR[S.yama?.[n]];
          return `<button data-emsec="${esc(n)}" class="${S.emBirak === n ? 'secili' : ''}" ${S.emBirak && S.emBirak !== n ? 'disabled' : ''}>${esyaCiz(n)}<span>${esc(n)}${y ? ` (${y.ad})` : ''}</span></button>`;
        })
        .join('')}</div></div>`;
    })()}${
      MIRAS.cileVar(S, 'tekdon')
        ? '<div class="devriye"><h3>Tek don</h3><p>Tek don yemini ettin; bu can bir kez yürüdü.</p></div>'
        : `<div class="devriye"><h3>Başka bir donda doğ</h3><p class="gah">“${GAH[(S.adim + S.kon) % GAH.length]}”<small>Kaygusuz Abdal, Budalanâme</small></p><p>${S.don ? `Bu ${S.don + 1}. donundu. ` : ''}Yapıların, ortak yerlerin, makamın ve ağacın kalır, gerisini bırakırsın. Yol bir derece sarplaşır.</p><div class="donlar">${donlar()
            .map(
              t =>
                `<button data-a="don" data-t="${t}">${kilikBas(t)}<b>${TIP[t][0]}</b><small>Gâh ${DON_SOZ[t]}</small></button>`,
            )
            .join('')}</div></div>`
    }${{ terk: 1, taht: 1 }[S.son] ? TARIHNOT.ciz(FINAL.not) : S.son === 'sir' ? TARIHNOT.ciz('Kalenderî ve Melâmî geleneğinde sırrını gizleyip halk içine karışma izleğinden esinlenmiştir. Bu son bir tarih iddiası değil, oyunun kendi anlatısıdır.') : ''}<button class="ana" data-a="yeni">Baştan başla</button>`;
  }
  if (kaldi) H = `<div class="kaldik" role="status"><i aria-hidden="true">${portreDede()}</i><p>${kaldi}</p></div>` + H;
  o.innerHTML = H;
  o.classList.remove('gel', 'cevir', 'git', 'sars', 'hepsi');
  o.classList.toggle('esikli', S.f === 'kart' && !!HEPSI[S.kart]?.esik);
  o.classList.toggle('pirli', S.f === 'kart' && !!HEPSI[S.kart]?.pir);
  if (odak && S.f === 'kart' && HEPSI[S.kart]?.pir) window.SES?.egil?.(0.38, 2200);
  if (odak && !CANLI.az) {
    void o.offsetWidth;
    o.classList.add(S.f === 'sonuc' ? 'cevir' : 'gel');
  }
  if (S.f === 'son') HIKAYEOYNA.kart(o, S.tip, S.tk);
  {
    // Ocak/matbah başında odun çıtırdar; açıkta gece, deniz, dere, çarşı ya da kır ortamı çalar
    const ic = ['kadi', 'pazar', 'magara', 'ruya', 'zindan', 'ocak', 'matbah', 'saray', 'saray_oda'].includes(yr),
      ocak = !yeni && !dus && ['tekke', 'ocak', 'matbah'].includes(yr),
      gece = !yeni && !dus && !ic && S.f !== 'son' && vakit() === 'gece',
      ozelOrt =
        !yeni && !dus && S.f !== 'son'
          ? yr === 'deniz'
            ? 'deniz'
            : yr === 'su'
              ? 'dere'
              : yr === 'pazar'
                ? 'carsi'
                : gece
                  ? 'gece'
                  : ''
          : '',
      kir =
        !yeni &&
        !dus &&
        !ic &&
        !ozelOrt &&
        S.f !== 'son' &&
        S.d !== 1 &&
        vakit() !== 'gece' &&
        !['deniz', 'makam', 'tunel', 'obruk'].includes(yr);
    HAVA.kur(yeni || dus ? '' : havaT(), S.d === 1, ic, ocak ? 'ocak' : ozelOrt || (kir ? 'acik' : ''));
  }
  HAREKET.sahne({
    odak,
    buyuk:
      S.f === 'kart' && /^(isyan|teftis)/.test(S.kart)
        ? { sure: 2600, ad: HEPSI[S.kart].b, ofke: true }
        : S.f === 'kart' && !dus && KABAK.tur(HEPSI[S.kart], S, S.f) === 'meclis'
          ? { sure: 8000, ad: HEPSI[S.kart].b } // kabak uyanır, dervişe geçer, derviş üfler
          : null,
    yeni,
    dus,
    bol: S.bol,
    mv: yeni || dus ? 0 : S.d,
    vakit: yeni || dus ? '' : vakit(),
    sofra: !yeni && !dus && sofrada() ? SATILIR.map(i => NOKTALAR[i]) : null,
    ilkSofra: S.f === 'kart' && S.kart === 'sofra',
    kor: document.documentElement.dataset.kor,
    ne: S.f,
    an: S.f + S.kart + S.adim + (S.ruya ? S.ruya.n : ''),
    kon: S.bol + S.kon,
    pir: S.f === 'kart' ? gor : null,
  });
  HAREKET.sigdir();
  if (S.f === 'son') window.MENAKIB?.kaldir(S);
  if (S.f === 'son' && odak && sonGor !== S.adim + S.son + (S.don || 0)) {
    sonGor = S.adim + S.son + (S.don || 0);
    sonIzle();
  }
  if (once && !yeni) {
    const f = Object.keys(OLCU)
      .map(a => [a, S[a] - once[a]])
      .filter(q => q[1]);
    if (f.length) CANLI.ucur(f);
  }
  if (odak) {
    o.focus({ preventScroll: true });
    if (EN() < 620) window.GORUN?.(S.f === 'zar' ? $('olcu') : o, { block: 'start' });
  }
}
let sonGor = '';
const sonIzle = () =>
  window.SONSAHNE?.ac(S.son, {
    tip: S.tip,
    tk: S.tk,
    ad: S.ad,
    dost: S.dost.map(d => d.id),
    baslik: SONLAR[S.son][0],
    yazi: yerel(SONLAR[S.son][1]).replace(/<[^>]+>/g, ''),
  });
// DİYARIN KAPANIŞI: ana iş bitince o diyarın küçük sahnesi bir kez oynar, yol sonra sürer
const vedaVar = () =>
  S.f === 'sonuc' &&
  !S.ruya &&
  S.kart === DIYAR().ana + '_s' &&
  S.gv.bit.includes(DIYAR().ana) &&
  !S.veda?.[S.bol] &&
  !!window.SONSAHNE?.veda(S.bol);
function vedaAc() {
  const b = S.bol,
    an = S.adim,
    ort = say('ortak');
  S.veda = { ...S.veda, [b]: 1 };
  kayit();
  const git = () => {
    if (S.bol === b && S.adim === an && S.f === 'sonuc') $('olay').querySelector('[data-a="devam"]')?.click();
  };
  if (
    !SONSAHNE.vedaAc(
      b,
      {
        tip: S.tip,
        tk: S.tk,
        ad: S.ad,
        ek:
          ort > 1
            ? `Arkanda ${ort} ortak yer kaldı.`
            : S.dost.length
              ? `Yanında ${S.dost.map(d => DOST_[d.id].kisa).join(', ')} vardı.`
              : '',
      },
      git,
    )
  )
    git();
}
const sifir = () => {
  const a = S.ad,
    t = S.tip,
    z = S.zrl;
  S = JSON.parse(JSON.stringify(BOS));
  S.ad = a;
  S.tip = t;
  S.zrl = z ?? 1;
  ciz(1);
};
