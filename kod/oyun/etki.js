// ETKI: Şüphe, uygula (bir seçimin bütün sonuçlarını işler), oyunun bitişi
// DEVLETİN GÖZÜ: her diyarın bir Şüphe tabanı var, zorluğu kadar
const supTaban = (B = DIYAR()) =>
  Math.max(rut('g', 3) ? 2 : 0, Math.min(3, zorN(B))) + adTaban() + (MIRAS.cileVar(S, 'teftis') ? 1 : 0);
const kirp = (a, v, m) => {
    const o = S[a];
    S[a] = Math.max(0, Math.min(m, o + v));
    return S[a] - o;
  },
  isaret = f => (f > 0 ? '+' : '−') + Math.abs(f),
  // Olan bitenin cümlesi; hiçbir şey değişmediyse boş döner, ortada yalnız nokta kalmasın
  sonucYaz = c => (c.length ? c.map(x => x[0]).join(', ') + '.' : '');
// Gelecek Şüphe'yi savan güçler. Hem uygula hem yazılar buradan okur; hiçbir şeyi değiştirmez
function supOn(v) {
  const not = [];
  let kalkan = 0;
  if (kok('meczup') && ['dag', 'su', 'yol'].includes(KARELER[S.kon][1]) && !--v) not.push('Dağlar seni sakladı');
  if (v && kok('gazi') && kez('kalkan', 1)) {
    kalkan = 1;
    v = Math.max(0, v - 2);
    not.push('Kalkanın Şüpheyi savdı');
  }
  if (v && kok2('gazi') && S.dost.length >= 2 && kez('kalkan', 1)) {
    kalkan = 1;
    v = Math.max(0, v - 1);
    not.push('Sancak gölgesi Şüpheyi hafifletti');
  }
  if (v && OZ('meczup', 'b') && S.k >= 6 && !--v) not.push('Deliye kimse bakmadı');
  return { v, not, kalkan };
}
function supSon(v, say) {
  if (v < 2) return v;
  const is = v >= 3 && !tak('Çoban kepeneği') && MIRAS.yamaVar(S, 'golge') && kez('golge', 1);
  if (is && say) kezSay('golge');
  const az =
    (rut('t', 3) ? 1 : 0) +
    (yarali('lal') ? 1 : 0) +
    (S.tip === 'gazi' ? 1 : 0) +
    (tak('Çoban kepeneği') ? 1 : 0) +
    (is ? 1 : 0);
  v = Math.max(1, v - az);
  if (tak('Sırlı çan') && KARELER[S.kon]?.[1] === 'kasaba') v++;
  return v + (v > 1 && agirS() ? 1 : 0);
}
function uygula(e) {
  const c = [];
  for (const a of Object.keys(e)) {
    let v = e[a];
    if (a === 'fz') {
      if (!prova) feyz(v, c);
      continue;
    }
    if (a === 'zk' || a === 'eg') {
      if (S.zn) {
        S.zn[a === 'zk' ? 'kom' : 'eg'] = 1;
        c.push([a === 'zk' ? 'Duvarın öbür yanında biri var' : 'Eğe sende', 0]);
      }
      continue;
    }
    // Kanuni’nin mektubu (saray.js): verilen cevap ve sarayda olanlar
    if (a === 'sr') {
      S.mek = { n: v === 'biat' ? 'yol' : v === 'imza' ? 'molla' : v, b: S.bol };
      if (v === 'yol') S.sry = { b: 0 };
      if (v === 'biat') {
        const s = Math.min(S.s, supTaban()) - S.s,
          r = kirp('r', Math.max(0, 8 - S.r), 10);
        S.s += s;
        c.push(['Affedildin', 0]);
        if (s) c.push(['Şüphe ' + isaret(s), 0]);
        if (r) c.push(['Rızık ' + isaret(r), 0]);
      }
      if ((v === 'imza' || v === 'kac') && S.sry) S.sry.son = v;
      if (v === 'kac') {
        const f = kirp('tef', -S.tef, TEFM());
        S.emin = null;
        if (f) c.push(['Defter gitti, Teftiş ' + isaret(f), 0]);
      }
      continue;
    }
    if (a === 'nyt') {
      c.push(...HATIRA.niyetTut(v));
      continue;
    }
    if (a === 'izs') {
      if (S.izci) {
        S.izci = null;
        c.push(['Hafiye kalabalıkta izini yitirdi', 0]);
      }
      continue;
    }
    if (a === 'hg') {
      S.hgun = { n: v, b: S.bol };
      continue;
    }
    if (a === 'izk') {
      if (!prova && !S.izci && S.kon && acildi('mulk')) izKoy('Ambarın kilidi', c);
      continue;
    }
    if (a === 'kus') {
      // kavgadan yana olan yoldaş geri çekilmeye küser
      const d = S.dost.find(d => DOST_[d.id].sev?.g > 1);
      if (d && !(S.sonuc?.m || []).some(m => m[0] === d.id)) {
        d.b = Math.max(0, d.b - 1);
        c.push([DOST_[d.id].kisa + ' küstü', 1]);
      }
      continue;
    }
    if (a === 'ns') {
      c.push(...FASIL.nasip(v));
      continue;
    }
    if (a === 'yra') {
      c.push(...FASIL.yara(v));
      continue;
    }
    if (a === 's' && v > 0) {
      const q = supOn(v);
      if (q.kalkan) kezSay('kalkan');
      for (const n of q.not) c.push([n, 0]);
      v = q.v;
      e = { ...e, s: v };
      if (!v) continue;
    }
    if (!S.hep) {
      const q = ACKEY[a];
      if (q && !acildi(q)) {
        if (SESSIZ.includes(a)) continue;
        if (a === 'n') {
          kirp('nf', v, NFM());
          continue;
        }
        if (!['g', 't', 'o'].includes(a)) acKapi(q);
      }
    }
    if (a === 'e') {
      if (!S.e.includes(v)) {
        S.e.push(v);
        const t = takVarsa(v);
        c.push([v + ' aldın' + (t ? '' : ESYALAR[v]?.[0] ? ', heybende' : ''), 0]);
      } else c.push([v + ' zaten sende', 0], ...uygula({ A: 1 }));
    } else if (a === 'gv') {
      const [ne, id] = v;
      if (ne === 'al') {
        S.gv.al[id] = { a: 0 };
        c.push(['Görev: ' + GOREV[id].ad, 0]);
      } else if (ne === 'bit') {
        delete S.gv.al[id];
        if (!S.gv.bit.includes(id)) S.gv.bit.push(id);
        c.push(['Görev bitti: ' + GOREV[id].ad, 0]);
      }
    } else if (a === 'bac') {
      const f = kirp('r', -bacNe(), 10);
      c.push(f ? ['Bac ödedin, Rızık ' + isaret(f), 1] : ['Senden bac istemediler', 0]);
    } else if (a === 'm') {
      const i =
        SATILIR.includes(S.kon) && S.mulk[S.kon] !== 'ortak'
          ? S.kon
          : [...SATILIR]
              .filter(i => S.mulk[i] !== 'ortak')
              .sort((x, y) => Math.abs(x - S.kon) - Math.abs(y - S.kon))[0];
      if (i !== undefined) {
        S.mulk[i] = 'ortak';
        if (acildi('is')) kirp('isy', 1, ISYM());
        c.push([adi(i) + ' artık ortak', 0]);
      }
    } else if (a === 'tf') {
      const f = kirp('tef', v, TEFM());
      if (f) c.push(['Teftiş ' + isaret(f), f > 0]);
    } else if (a === 'is') {
      const f = kirp('isy', v, ISYM());
      if (f) c.push(['İsyan ' + isaret(f), 0]);
    } else if (a === 'n') {
      const f = kirp('nf', v, NFM());
      if (f) c.push(['Nefes ' + isaret(f), 0]);
    } else if (MAL[a]) {
      const o = S.mz[a];
      S.mz[a] = Math.max(0, Math.min(Math.max(o, MALM()), o + v));
      const f = S.mz[a] - o;
      if (f) c.push([MAL[a][0] + ' ' + isaret(f), f < 0]);
    } else if (a === 'G') {
      if (S.kon) {
        const o = gonul();
        S.gon[S.kon] = Math.max(0, Math.min(5, o + v));
        const f = gonul() - o;
        if (f) c.push(['Buranın gönlü ' + isaret(f), f < 0]);
      }
    } else if (a === 'da') S.dar = Math.max(0, Math.min(5, S.dar + v));
    else if (a === 'bast') S.dar = 0;
    else if (a === 'torba') {
      if (!S.e.includes('Fitne torbası')) {
        S.e.push('Fitne torbası');
        c.push(['Fitne torbası elinde', 0]);
      }
    } else if (a === 'iz') {
      S.iz[v] = { ton: 'dost', huy: '', ne: 'düşte yanıma oturdun', n: Math.max(1, S.iz[v]?.n || 0) };
      c.push([HATIR[v].ad + ' yumuşadı', 0]);
    } else if (a === 'at') {
      S.e = S.e.filter(q => q !== v);
      S.tk = S.tk.filter(q => q !== v);
      if (S.yama) delete S.yama[v];
      takDuz();
      c.push([v + ' gitti', 1]);
    } else if (a === 'yak') {
      const n = say('bey');
      for (const i of SATILIR) if (S.mulk[i] === 'bey') delete S.mulk[i];
      c.push([`Beyin ${n} yeri sahipsiz kaldı`, 0]);
    } else if (a === 'ac') {
      const b = SATILIR.filter(i => S.mulk[i] === 'bey')
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      if (b.length < 2) b.push(...SATILIR.filter(i => !S.mulk[i]).slice(0, 2 - b.length));
      for (const i of b) S.mulk[i] = 'ortak';
      c.push(['Ortak oldu: ' + b.map(adi).join(', '), 0]);
    } else if (a === 'feda') {
      const d = [...S.dost].sort((x, y) => x.b - y.b)[0];
      if (d) c.push(...dostAyril(d.id, 'feda'));
      else c.push(...uygula({ y: -1 }));
    } else if (a === 'dost') {
      const [id, ne] = v;
      if (ne === 'gel') {
        if (!dostum(id)) {
          S.dost.push({ id, b: 3 });
          S.y = Math.min(10, S.y + 1);
          c.push([DOST_[id].kisa + ' bölüğe katıldı', 0], ['Yoldaş +1', 0]);
        }
      } else if (ne === 'kal') {
        const d = dostum(id);
        if (d) {
          d.b = 3;
          c.push([DOST_[id].kisa + ' kaldı', 0]);
        }
      } else c.push(...dostAyril(id, ne));
    } else if (a === 'tp') {
      S.top ??= {};
      const o = S.top[v] || 0;
      if (o < elE()) {
        S.top[v] = o + 1;
        c.push([`${TOPLULUK[v][0]} ile yakınlık ${Math.min(o + 1, elE())}/${elE()}`, 0]);
        if (o + 1 === elE()) c.push(['El aldın: ' + TOPLULUK[v][1], 0]);
      }
    } else if (a === 'p') {
      if (S.p !== v) c.push([v[0].toUpperCase() + v.slice(1) + ' yoldaşın oldu', 0]);
      S.p = v;
    } else if (a === 'rut') {
      S.rut[v]++;
      const q = RUTBE[v];
      c.push([`${q.ad} ${ROMA[S.rut[v]]}: ${q.b[S.rut[v] - 1][0]}`, 0]);
      if (v === 't' && rut('t', 2)) S.nf = Math.min(S.nf, NFM());
      if (v === 'o') for (const m in S.mz) S.mz[m] = Math.min(S.mz[m], MALM());
    } else if (a === 'ret') {
      const y = v,
        q = RUTBE[y],
        f = Math.min(S[y], q.esik[S.rut[y]] - 3) - S[y];
      S[y] += f;
      S.retz = { ...S.retz, [y]: { t: S.adim, n: (S.retz?.[y]?.n || 0) + 1 } };
      if (f) c.push([q.ad + ' yolu ' + isaret(f), 0]);
    } else if (a === 'bos') {
      delete S.mulk[S.kon];
      c.push([adi(S.kon) + ' beyden kurtuldu', 0]);
    } else if (a === 'ort') {
      const L = SATILIR.filter(i => S.mulk[i] !== 'ortak')
        .sort((x, y) => (S.mulk[y] === 'bey') - (S.mulk[x] === 'bey'))
        .slice(0, v);
      for (const i of L) S.mulk[i] = 'ortak';
      if (L.length) c.push(['Ortak oldu: ' + L.map(adi).join(', '), 0]);
    } else if (a in AD) {
      if (a === 'g' && v > 0 && rut('t', 4)) continue;
      const o = S[a];
      S[a] =
        a === 's'
          ? Math.max(Math.min(o, supTaban()), Math.min(HEPSI[S.kart]?.sr ? 9 : 10, o + supSon(v, !prova))) // saraydan gelen tek başına zindana atmaz
          : Math.max(0, Math.min(a === 'g' || a === 't' || a === 'o' ? 199 : 10, o + v));
      const f = S[a] - o;
      if (a === 'k' && f > 0 && Y('sathB') && S.h < 10 && kez('melamet', 3)) {
        kezSay('melamet');
        c.push(...uygula({ h: 1 }).map(x => ['Hırkandan: ' + x[0], 0]));
      }
      if (acildi('is') && !/^(isyan|teftis)/.test(S.kart)) {
        if (a === 'g' && f > 0) kirp('isy', Math.min(2, f), ISYM());
        if (a === 'o' && v > 1) kirp('isy', 1, ISYM());
      }
      if (f && (acildi('yol') || !'gto'.includes(a)))
        c.push([AD[a] + ' ' + (f > 0 ? '+' : '−') + Math.abs(f), a === 's' ? f > 0 : f < 0 && a !== 'k']);
    }
  }
  while (S.y < S.dost.length) c.push(...dostAyril([...S.dost].sort((x, y) => x.b - y.b)[0].id, 'feda'));
  return c;
}
function bitti() {
  if (S.zn || S.sry) return 0;
  if (S.r <= 0 && S.f === 'kart' && (devirMi(S.kart) || S.kart === 'son')) {
    S.r = 1;
    S.not = ((S.not || '') + ' Eşiğe aç vardın, ocak seni geri çevirmedi: Rızık 1.').trim();
  }
  if (S.r <= 0 && rut('o', 4) && say('ortak') >= 3) {
    S.r = 1;
    S.not = ((S.not || '') + ' Heyben boştu, ortak sofra seni aç bırakmadı: Rızık 1.').trim();
  }
  if (S.s >= 10 && rut('g', 3) && !S.kac && S.y >= 2) {
    S.kac = 1;
    S.s = 6;
    S.y = Math.max(S.dost.length, S.y - 2);
    S.not = ((S.not || '') + ' Seni kaleye götürürlerken bölüğün yolu kesti: Şüphe 6. Bu bir kere olur.').trim();
    S.gun.unshift('Bölüğün seni kaleden kaçırdı');
  }
  if (S.r <= 0 && OZ('baci', 't') && kez('kazan', 1)) {
    kezSay('kazan');
    S.r = 4;
    S.not = ((S.not || '') + ' Heyben boştu, Hatun Ana’nın kazanı kaynadı: Rızık 4.').trim();
  }
  if ((S.s >= 10 || S.r <= 0) && OZ('gazi', 't') && !S.gazk) {
    S.gazk = 1;
    const z = S.s >= 10;
    if (z) S.s = 5;
    if (S.r <= 0) S.r = 3;
    S.not = (
      (S.not || '') +
      (z
        ? ' Zindanın kapısına kadar götürdüler. Çaldıran’dan dönen buradan da döndü: Şüphe 5.'
        : ' Düştün, kalktın. Çaldıran’dan dönen açlıktan da döner: Rızık 3.') +
      ' Bu yolculukta bir kez olur.'
    ).trim();
    S.gun.unshift('Ölümden döndün');
  }
  if (S.s >= 10) {
    if (!asil && !prova && !MIRAS.cileVar(S, 'tekdon') && HATIRA.yakala()) return 2;
    S.f = 'son';
    S.son = 'zindan';
    return 1;
  }
  if (S.r <= 0) {
    if (S.post && !asil && !prova && FASIL.yigil()) return 2;
    if (S.post) {
      S.post = 0;
      S.r = 3;
      S.not =
        'Açlıktan yığıldın. Yoldaşların postuna sarıp seni ateşin yanına taşıdı. Bu yalnız bir kez olur. Rızık 3 oldu.';
      return 0;
    }
    S.f = 'son';
    S.son = 'aclik';
    return 1;
  }
  return 0;
}
