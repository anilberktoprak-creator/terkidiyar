// Otomatik oyuncular. Her biri gerçek düğmelere basar, seçeneğin yazdığı etkilere ve yüzdesine bakarak karar verir.
// hata: kaçta kaç kez rastgele seçer. tehlike: Şüphe ve açlıktan ne kadar çekinir. w: neyi sever
const TARZ = {
  rastgele: { hata: 1, tehlike: 0, w: {} },
  acemi: { hata: 0.35, tehlike: 0.6, w: { h: 0.4, g: 0.2, t: 0.2, o: 0.2 } },
  dengeli: { hata: 0.08, tehlike: 1, w: { h: 0.4, g: 0.25, t: 0.25, o: 0.25 } },
  usta: { hata: 0, tehlike: 1.5, w: { h: 0.4, g: 0.2, t: 0.3, o: 0.3 }, ileri: 1 },
  kilic: { hata: 0.08, tehlike: 1, w: { g: 1.1, h: 0.3, is: 0.2 } },
  tekke: { hata: 0.08, tehlike: 1, w: { t: 1.1, h: 0.5 } },
  ortaklik: { hata: 0.08, tehlike: 1, w: { o: 1.1, G: 0.3, m: 1.5, h: 0.2 } },
  semahci: { hata: 0.08, tehlike: 1, w: { h: 1.1, t: 0.4 }, semah: 1 },
  kurucu: { hata: 0.08, tehlike: 1, w: { mal: 0.6, o: 0.4, t: 0.3, G: 0.4 }, kur: 1 },
  atak: { hata: 0.08, tehlike: 0.35, w: { h: 0.6, g: 0.6, t: 0.3, o: 0.4 } },
};
const DALYOL = {
  kilic: ['sath1', 'sath2', 'sathA', 'sefer1', 'sefer2', 'seferA', 'sefer3', 'sefer4', 'kok'],
  tekke: ['sema1', 'sema2', 'semaA', 'sema3', 'sefer1', 'sema4', 'sema5', 'kok'],
  ortaklik: ['sofra1', 'sofra2', 'sofraA', 'sofra3', 'sofra4', 'kok', 'sofra5', 'sefer1'],
  semahci: ['sema1', 'sema2', 'semaB', 'sema3', 'kok', 'sema4', 'sema5', 'sath1'],
  kurucu: ['sofra1', 'sofra2', 'sofraB', 'sofra3', 'sofra4', 'sofra5', 'kok'],
};
const PV = ['h', 'k', 's', 'r', 'y', 'tef', 'isy', 'dar', 'nf', 'g', 't', 'o'];
function oyna(
  M,
  {
    tarz = 'dengeli',
    tip = 'gazi',
    zor = 1,
    don = 0,
    mod = 'uzun',
    tohum = 1,
    EN = 320,
    yasak = [],
    oncelik = null,
    ritimSapma = 0.064,
    iz = null,
    hediye = [],
    esya = [],
    basla = null,
  } = {},
) {
  const { SIM, tikla, G } = M,
    T = TARZ[tarz],
    R = () => G.Math.random(),
    GOREV = (M.veriG ??= M.veri('GOREV')),
    YAPI = (M.veriY ??= M.veri('YAPI')),
    HEPSI = SIM.HEPSI,
    DEYIS = G.DEYIS;
  M.tohumla(tohum);
  const s0 = JSON.parse(JSON.stringify(SIM.BOS));
  s0.tip = tip;
  s0.zrl = zor;
  s0.ad = 'Üryan';
  SIM.S = s0;
  SIM.gorSil();
  SIM.kacis();
  SIM.yolaCik();
  SIM.S.yt = [...hediye];
  for (const n of esya) SIM.uygula({ e: n });
  if (basla) SIM.S = { ...JSON.parse(JSON.stringify(SIM.BOS)), ...basla };
  SIM.ciz();
  const K = {
      tarz,
      tip,
      zor,
      mod,
      tohum,
      sec: {},
      dal: [],
      olay: {},
      is: {},
      ritim: {},
      yurur: 0,
      bolge: {},
      zarN: 0,
      zarOk: 0,
      zarYarim: 0,
      sans: 0,
      yara: 0,
      iyi: {},
      risk: {},
      esya: {},
      deyis: 0,
      semTur: [0, 0, 0, 0, 0],
      semDus: 0,
      mk: {},
    },
    ek = (o, a, n = 1) => (o[a] = (o[a] || 0) + n);
  // Ritim: basışın vuruştan sapması (sn), varsayımdır, gerçek oyuncudan ölçülmedi. Ritim penceresi oyundan gelir, vuruş sayısı ve bağışlanan kaçış da
  const gauss = () => Math.sqrt(-2 * Math.log(R() || 1e-9)) * Math.cos(6.2832 * R());
  G.RITIM = {
    acikMi: () => false,
    oyna: ({ tur, pay = 0, af = 1, bit }) => {
      const t = (G.RITIM_?.TUR || {})[tur] || { v: 6, hiz: 90, pay: 0.17 },
        ara = 60 / t.hiz,
        P = Math.min(0.27, t.pay + pay, ara * 0.46);
      let v = 0;
      for (let i = 0; i < t.v; i++) if (Math.abs(gauss() * ritimSapma) <= P && R() > 0.015) v++;
      const ok = t.v - v <= af;
      (K.ritim[tur] ??= [0, 0])[0]++;
      if (ok) K.ritim[tur][1]++;
      bit(ok, t.v, v);
    },
  };
  // Durumun değeri: eğriler, az kalan kıymetlidir
  const de = (D, S) => {
    const s = S.s + D[2],
      r = S.r + D[3],
      h = Math.min(10, S.h + D[0]),
      k = S.k + D[1],
      th = T.tehlike;
    let v = 0;
    const cS = x => (x >= 10 ? 60 : x * x * 0.075 * (x >= 7 ? 1.7 : 1)),
      cR = x => (x <= 0 ? 40 : x <= 1 ? 16 : x <= 2 ? 8 : 11 / (x + 0.6));
    v -= (cS(s) - cS(S.s)) * th;
    v -= (cR(r) - cR(S.r)) * th;
    v +=
      (T.w.h || 0.15) * D[0] * (S.h >= 9 ? 0.3 : 1) -
      0.08 * D[1] * (S.k >= 6 ? 2 : 0.6) +
      0.35 * D[4] * (S.y >= 6 ? -0.3 : 1) -
      0.14 * D[5] -
      0.05 * D[6] * (T.w.g ? -1 : 1) -
      0.3 * D[7] * (S.dar >= 3 ? 1.6 : 1) +
      0.45 * D[8];
    v += (T.w.g || 0) * D[9] + (T.w.t || 0) * D[10] + (T.w.o || 0) * D[11];
    return v;
  };
  const fazla = e => {
    let v = 0;
    if (!e) return 0;
    const m = T.w.mal || 0.22;
    for (const a of ['A', 'K', 'T', 'D']) if (e[a]) v += e[a] * m * (SIM.S.mz[a] >= 5 ? 0.3 : 1);
    if (e.G) v += e.G * (T.w.G || 0.2);
    if (e.e) v += 2;
    if (e.C) v += 0.5;
    if (e.m || e.ort) v += T.w.m || 0.7;
    if (e.p) v += 1;
    if (e.dost?.[1] === 'gel') v += 1.2;
    if (e.tp) v += 0.6;
    if (e.gv?.[0] === 'al') v += 1;
    if (e.rut) v += 1.5;
    if (e.fz) v += e.fz * 0.15;
    // Saraya gitmek ve imzalamak yolu bitirebilir: arada bir meraktan gider, imzayı ancak yanlışla atar
    if (e.sr === 'yol') v += R() < 0.3 ? 3 : -3;
    if (e.sr === 'imza') v -= 50;
    return v;
  };
  const enIyi = (L, f) => {
    if (!L.length) return null;
    if (R() < T.hata) return L[Math.floor(R() * L.length)];
    let en = null,
      ev = -1e9;
    for (const q of L) {
      const v = f(q) + R() * 0.02;
      if (v > ev) {
        ev = v;
        en = q;
      }
    }
    return en;
  };
  const dallar = () => {
    const S = SIM.S;
    let g = 0;
    while (S.hm > 0 && g++ < 20) {
      const ag = (G.AGAC_ ??= M.veri('AGAC'));
      const oz = (G.OZ_ ??= M.veri('typeof OZAGAC==="undefined"?[]:[...OZAGAC.hepsi]'));
      let L = [...Object.keys(ag), ...oz.filter(i => i.startsWith(SIM.S.tip + '_') || i.startsWith(SIM.S.tip))].filter(
        i => !yasak.includes(i) && SIM.dalAcik(i) && SIM.dalBedel(i) <= SIM.S.hm,
      );
      if (!L.length) break;
      const P = oncelik || DALYOL[tarz],
        kendi = L.filter(i => oz.includes(i));
      if (!oncelik && kendi.length && R() < 0.5) L = kendi;
      let q = P?.find(i => L.includes(i));
      if (!q) {
        if (P?.some(i => !yasak.includes(i) && !SIM.S.yt.includes(i) && SIM.dalAcik(i))) break;
        q = L[Math.floor(R() * L.length)];
      }
      const n = SIM.S.yt.length;
      SIM.dalAc(q);
      SIM.kacis();
      if (SIM.S.yt.length === n) break;
      K.dal.push([q, SIM.S.adim]);
    }
  };
  // Haritada nereye: ana iş, dönüş, tehlike, ortak yer
  const cekim = h => {
    const S = SIM.S,
      B = SIM.DIYAR(),
      i = h % 24;
    const geri = h < S.kon,
      arka =
        geri &&
        mod === 'uzun' &&
        S.gv.al[B.ana]?.a < 3 &&
        GOREV[B.ana].adim.slice(0, 3).some((q, j) => !S.gv.al[B.ana].g?.[j] && q[1].yer <= h);
    let v = geri ? -(arka ? 0.2 : 1.4) - Math.max(0, (S.yd || 0) - 8) * (arka ? 0.12 : 0.5) : 0;
    const z = S.gv.al[B.ana],
      G0 = GOREV[B.ana],
      ac = !!(S.hep || S.ac?.gorev);
    if (mod === 'uzun') {
      if (z && z.a < 3)
        G0.adim.slice(0, 3).forEach((q, j) => {
          if (z.g?.[j]) return;
          const y = q[1].yer,
            d = Math.abs(y - h);
          if (y === i) v += 4;
          else v += Math.max(0, 1.6 - d * 0.12);
        });
      else if (z && h === 24) v += 3.5;
      else if (z) v += h * 0.06;
      if (
        !z &&
        S.gv.bit.includes(B.ana) &&
        SIM.acikDiyar().some(x => !S.gez.includes(x) || !S.gv.bit.includes(SIM_BOL[x].ana))
      ) {
        if (i === B.gecit || h === 24) v += 4;
        else v += h < B.gecit ? h * 0.08 : h * 0.05;
      }
    }
    if (ac && SIM.verenler().some(g => g.yer === i)) v += 0.6;
    if (SIM.KARELER[i][2] === 'kadi') v -= S.s * 0.18 * T.tehlike;
    if (S.mulk[i] === 'bey') v -= 0.5;
    if (S.mulk[i] === 'ortak' && S.izci) v += 1.5;
    if (S.emin?.h.includes(i) && S.mulk[i] !== 'bey' && T.kur) v += 0.5;
    if ((S.yara || []).length && ['ziyaret', 'tekke'].includes(SIM.KARELER[i][1])) v += 0.5;
    return v;
  };
  const SIM_BOL = (M.veriB ??= M.veri('BOLGE'));
  const byr = y => {
    const S = SIM.S,
      q = G.HESAPGUNU.BAYRAK.yol[y];
    if ((y === 'o' && S.r < 2) || (y === 't' && S.bacs?.includes(S.bol + ':' + S.kon))) return -99;
    const p = SIM.sans(q.huy, q.zor) / 100,
      [a, b] = SIM.olasilik({ dataset: { byr: y } });
    return p * (de(a, S) + (y === 'o' ? 1.2 : y === 'g' ? 0.6 : 0.3)) + (1 - p) * (de(b, S) - (y === 'g' ? 0.8 : 0));
  };
  const isYap = () => {
    const S = SIM.S;
    let g = 0;
    while (SIM.S.f === 'zar' && g++ < 12) {
      const S = SIM.S,
        L0 = SIM.gorevler(S.kon).filter(q => !q[4] && (mod === 'uzun' || q[1] !== ''));
      if (L0.length && !(mod === 'kisa' && R() < 0.3)) {
        const q = L0[0];
        ek(K.is, 'gorev_' + q[0]);
        tikla({ gb: q[0], g: q[1] });
        if (q[0] !== 'ver') return 1;
        continue;
      }
      const L = SIM.isler().filter(q => !q[3]);
      if (!L.length) return 0;
      const puan = q => {
        const a = q[0];
        if (a === 'tezgah') {
          return SIM.tezgah().some(n => Object.entries(SIM.tezBedel(n)).every(([m, v]) => S.mz[m] >= v)) ? 2.2 : -1;
        }
        if (a === 'insa') {
          return Object.keys(YAPI).some(SIM.YAPIUY) ? (T.kur ? 3 : 1.3) : -1;
        }
        if (a === 'esrar')
          return 0.5 + (T.w.h || 0) - (['pazar', 'kasaba'].includes(SIM.KARELER[S.kon][1]) ? 0.5 * T.tehlike : 0);
        if (a === 'uyu') return 2;
        if (a === 'deyis') return 1.2;
        if (a === 'bayrak') return G.HESAPGUNU ? Math.max(...['g', 'o', 't'].map(byr)) + 0.3 : -1;
        if (a === 'siz') return S.izci ? (T.hata === 1 ? 1 : 0.9) : 0.6;
        const P = SIM.olasilik({ dataset: { e: a } });
        let v = (P.length ? P.reduce((t, d) => t + de(d, S), 0) / P.length : 0) + fazla(q[2]);
        if (a === 'sema') v += T.semah ? 1.2 : 0.25;
        if (a === 'topla') v += 0.1;
        if (a === 'karis') v += 0.1;
        if (a === 'siskar') v += 1;
        if (a.startsWith('sar_')) v += 0.6;
        return v;
      };
      const q = enIyi(L, puan);
      if (!q || (T.hata < 1 && puan(q) < 0.12)) return 0;
      const a = q[0];
      ek(K.is, a);
      const once = S.r;
      if (a === 'deyis') {
        const E = S.diz;
        let en = null,
          ev = -99;
        for (let i = 0; i < E.length; i++)
          for (let j = 0; j < E.length; j++)
            for (let k = 0; k < E.length; k++)
              if (i < j && j < k) {
                const L = [E[i], E[j], E[k]],
                  e = SIM.DEYISET(L),
                  v =
                    de(
                      SIM.dene(() => SIM.uygula(e)),
                      S,
                    ) + fazla(e);
                if (v > ev) {
                  ev = v;
                  en = L;
                }
              }
        K.deyis++;
        const kap = DEYIS.ac,
          say = DEYIS.soyle;
        DEYIS.ac = O => O.soyle(en, ['a', 'b', 'c', 'd']);
        DEYIS.soyle = (d, L, son) => son();
        try {
          tikla({ e: 'deyis' });
        } finally {
          DEYIS.ac = kap;
          DEYIS.soyle = say;
        }
        SIM.kacis();
        if (!SIM.S.yapt.includes('deyis')) return 0;
        continue;
      }
      tikla({ e: a });
      SIM.kacis();
      if (SIM.S.f === 'tezgah') {
        const L = SIM.tezgah().filter(n => Object.entries(SIM.tezBedel(n)).every(([m, v]) => SIM.S.mz[m] >= v));
        if (L.length) {
          const n = L[Math.floor(R() * L.length)];
          ek(K.esya, n);
          tikla({ al: n });
        } else tikla({ a: 'insayok' });
        SIM.S.f === 'tezgah' && (SIM.S.f = 'zar');
        continue;
      }
      if (SIM.S.f === 'insa') {
        const L = Object.keys(YAPI).filter(SIM.YAPIUY);
        if (L.length) {
          const n = enIyi(
            L,
            n =>
              de(SIM.olasilik({ dataset: { k: n } })[0] || PV.map(() => 0), SIM.S) +
              (YAPI[n].ugra.s ? 1 : 0) +
              (YAPI[n].ugra.r ? 0.8 : 0),
          );
          ek(K.is, 'kur_' + n);
          tikla({ k: n });
        } else {
          tikla({ a: 'insayok' });
          return 0;
        }
        SIM.kacis();
        continue;
      }
      if (SIM.S.f === 'bayrak') {
        const n = ['g', 'o', 't'].map(y => [y, byr(y)]).sort((a, b) => b[1] - a[1])[0][0];
        ek(K.is, 'byr_' + n);
        const u = (SIM.S.men || []).length;
        tikla({ byr: n });
        SIM.kacis();
        if (/tutmadı|sorulamadı/.test(SIM.S.gun[0] || '')) ek(K.is, 'byr_tutmadi');
        if (SIM.S.f === 'bayrak') tikla({ a: 'insayok' });
        continue;
      }
      if (SIM.S.f === 'soylenti') {
        const L = ['geri', 'ileri']
          .map(y => [y, SIM.sizOran(y)])
          .filter(q => q[1] > 0)
          .sort((a, b) => b[1] - a[1]);
        let n = L[0] && (L[0][1] > 55 || SIM.S.mz.A < 1) ? L[0][0] : SIM.S.mz.A > 0 ? 'adak' : '';
        if (!n) {
          tikla({ a: 'insayok' });
          return 0;
        }
        ek(K.is, 'siz_' + SIM.S.siz + '_' + n);
        const o = SIM.S.s;
        tikla({ siz: n });
        SIM.kacis();
        if (SIM.S.s >= o + 2) ek(K.is, 'siz_tutmadi');
        continue;
      }
      if (SIM.S.f === 'semah') {
        let d = 0;
        while (SIM.S.f === 'semah' && d++ < 8) {
          const S = SIM.S,
            m = S.sem;
          if (m.n >= 4 || SIM.semDolu()) {
            tikla({ sm: 'dur' });
            break;
          }
          const p = SIM.sans('cezbe', SIM.semHedef()) / 100,
            [iy] = SIM.olasilik({ dataset: { sm: 'don' } }),
            ko = SIM.olasilik({ dataset: { sm: 'don' } })[1],
            v = p * de(iy, S) + (1 - p) * de(ko, S),
            dur = de(SIM.olasilik({ dataset: { sm: 'dur' } })[0], S);
          const ritim = ritimSapma > 0 && tohum % 2 === 0;
          if (R() < T.hata ? R() < 0.5 : ritim ? S.sem.n < 3 && v + 0.25 > dur : v > dur)
            tikla({ sm: ritim ? 'ritim' : 'don' });
          else tikla({ sm: 'dur' });
          SIM.kacis();
        }
        K.semTur[SIM.S.sem?.n || 1]++;
        if (/(?:düştün|Düştün)/.test(SIM.S.not)) K.semDus++;
        continue;
      }
      if (SIM.S.f !== 'zar') return 1;
    }
    return 0;
  };
  let don_ = 0,
    adimSay = 0,
    sonBol = '';
  for (let t = 0; t < EN * 14; t++) {
    SIM.kacis();
    const S = SIM.S;
    if (S.f === 'son') {
      (K.donlar ??= []).push([S.son, S.adim]);
      if (don_ < don) {
        don_++;
        SIM.donDeg(['baci', 'sair', 'gazi', 'meczup'][don_ % 4]);
        SIM.kacis();
        continue;
      }
      break;
    }
    if (S.adim >= EN) break;
    if (iz) iz(S);
    if (S.bol !== sonBol) {
      sonBol = S.bol;
      K.bolge[S.bol] ??= [S.adim, S.s, S.r, S.mk];
    }
    if (S.adim !== adimSay) {
      adimSay = S.adim;
      if (S.adim % 10 === 0)
        (K.seyir ??= []).push([
          S.adim,
          S.h,
          S.k,
          S.s,
          S.r,
          S.y,
          S.mk,
          S.hm,
          S.mz.A + S.mz.K + S.mz.T + S.mz.D,
          SIM.un(),
          SIM.guc('cezbe'),
          SIM.guc('cesaret'),
          SIM.guc('dil'),
          S.nf,
        ]);
    }
    if (S.f === 'zar' || S.f === 'sonuc') dallar();
    if (S.f === 'zar') {
      if (mod === 'uzun' && SIM.gecitte() && SIM.acikDiyar().length && S.gv.bit.includes(SIM.DIYAR().ana)) {
        const yeni = SIM.acikDiyar().filter(x => !S.gez.includes(x) || !S.gv.bit.includes(SIM_BOL[x].ana)),
          L = yeni.length ? yeni : 0;
        let h = L && L[Math.floor(R() * L.length)];
        if (!h && S.gez.length < 7) {
          // kapalı diyara giden komşuya dön
          h = SIM.acikDiyar().find(x => SIM_BOL[x].kom.some(b => !S.gez.includes(b)));
        }
        if (h) {
          SIM.bolGec(h);
          SIM.kacis();
          continue;
        }
      }
      if (isYap()) continue;
      if (SIM.S.f !== 'zar') continue;
      tikla({ a: 'yuru' });
      K.yurur++;
      continue;
    }
    if (S.f === 'yol') {
      let L = SIM.yollar();
      if (!L.length) {
        SIM.S.f = 'zar';
        continue;
      }
      const pv = ([n, h]) => {
        const D = SIM.olasilik({ dataset: { y: String(n), h: String(h) } })[0];
        return (D ? de(D, S) : 0) + cekim(h);
      };
      let q = enIyi(L, pv);
      if (T.hata < 1 && S.nf > 1 && !S.nef && pv(q) < 1.4 && mod === 'uzun' && (S.hep || S.ac?.nf)) {
        tikla({ a: 'nef' });
        const L2 = SIM.yollar(),
          q2 = enIyi(L2, pv);
        if (pv(q2) > pv(q) + 1.5) q = q2;
        else tikla({ a: 'nefyok' });
      }
      tikla({ y: q[0] });
      continue;
    }
    if (S.f === 'kap') {
      const L = S.ruya.kap;
      tikla({ kap: L[Math.floor(R() * L.length)] });
      continue;
    }
    if (S.f === 'kart') {
      ek(K.olay, S.kart);
      if (S.kart === 'son') {
        const L = SIM.sonKart()
          .map((q, i) => [...q, i])
          .filter(q => q[2]);
        const ist = L.find(q => q[1] === 'istanbul'),
          har = L.find(q => q[1] === 'harita'),
          yil = L.find(q => q[1] === 'yil');
        K.sonKart = (K.sonKart || 0) + 1;
        if (mod === 'kisa') {
          const E = L.filter(q => !['harita', 'yil'].includes(q[1]));
          K.sonlar = E.map(q => q[1]);
          const q = E[0];
          tikla({ i: q.at(-1) });
          continue;
        }
        if (ist) {
          tikla({ i: ist.at(-1) });
          continue;
        }
        const ana = S.gv.bit.includes(SIM.DIYAR().ana),
          aday = SIM.acikDiyar().filter(x => !S.gez.includes(x) || !S.gv.bit.includes(SIM_BOL[x].ana));
        if (ana && har) {
          const h =
            aday[Math.floor(R() * aday.length)] ||
            SIM.acikDiyar().find(x => SIM_BOL[x].kom.some(b => !S.gez.includes(b))) ||
            SIM.acikDiyar()[0];
          SIM.bolGec(h);
          SIM.kacis();
          if (SIM.S.bol !== h) {
            K.takildi = h;
            break;
          }
          continue;
        }
        if (yil) {
          tikla({ i: yil.at(-1) });
          continue;
        }
        K.takildi = 'son';
        break;
      }
      const k = HEPSI[S.kart],
        L = k.c.map((c, i) => [c, i]).filter(q => SIM.acikMi(q[0]));
      const pn = ([c, i]) => {
        const P = SIM.olasilik({ dataset: { i: String(i) } });
        if (c.ara) {
          const p = 0.6;
          return p * de(P[0], S) + (1 - p) * de(P[1], S) + 1.2 * p - 0.3;
        }
        if (Array.isArray(c[1])) {
          const p = SIM.sans(c[1][0], SIM.hedef(c) - SIM.PAY()) / 100,
            tam = SIM.sans(c[1][0], SIM.hedef(c)) / 100;
          return p * (de(P[0], S) + fazla(c[2])) + (1 - p) * (de(P[1], S) + fazla(c[4]) - 0.8) - (p - tam) * 0.9 + 0.15;
        }
        return de(P[0], S) + fazla(c[1]);
      };
      const q = enIyi(L, pn),
        zarli = Array.isArray(q[0][1]);
      (K.sec[S.kart] ??= {})[q[1]] = (K.sec[S.kart][q[1]] || 0) + 1;
      if (zarli) {
        K.zarN++;
        K.sans += SIM.sans(q[0][1][0], SIM.hedef(q[0]) - SIM.PAY());
      }
      if (q[0].yara) ek(K.is, 'yara_kapi');
      if (q[0].ara) {
        ek(K.is, 'ara');
        const kap = DEYIS.ac,
          say = DEYIS.soyle;
        DEYIS.ac = O => {
          const E = S.diz;
          let en = null,
            ev = 99;
          for (let i = 0; i < E.length; i++)
            for (let j = i + 1; j < E.length; j++)
              for (let k = j + 1; k < E.length; k++) {
                const z = G.IZLER.araZor([E[i], E[j], E[k]]);
                if (z < ev) {
                  ev = z;
                  en = [E[i], E[j], E[k]];
                }
              }
          O.ne(en);
          O.soyle(en, ['a', 'b', 'c', 'd']);
        };
        DEYIS.soyle = (d, L, son) => son();
        try {
          tikla({ i: q[1] });
        } finally {
          DEYIS.ac = kap;
          DEYIS.soyle = say;
        }
        SIM.kacis();
        if (SIM.S.f === 'sonuc') ek(K.is, 'ara_tuttu');
        continue;
      }
      tikla({ i: q[1] });
      if (zarli) {
        if (SIM.S.sonuc?.ok) K.zarOk++;
        if (SIM.S.sonuc?.y) K.zarYarim++;
        if (SIM.S.sonuc?.yara) K.yara++;
      }
      continue;
    }
    if (S.f === 'bedel') {
      const q = enIyi(
        S.sonuc.b.map((b, i) => i),
        i => de(SIM.olasilik({ dataset: { i: String(i) } })[0], S),
      );
      tikla({ i: q });
      continue;
    }
    if (S.f === 'sonuc') {
      tikla({ a: 'devam' });
      continue;
    }
    if (S.f === 'semah') {
      tikla({ sm: 'dur' });
      continue;
    }
    if (S.f === 'isle') {
      const y = Object.values(G.MIRAS.YAMALAR).find(q => Object.entries(q.bedel).every(([a, v]) => S.mz[a] >= v));
      if (y && S.isles && R() < 0.5) tikla({ yama: y.id });
      else tikla({ a: 'insayok' });
      continue;
    }
    K.takildi = S.f;
    break;
  }
  const S = SIM.S;
  K.men = S.men;
  K.nyb = S.nyb;
  K.znd = S.znd;
  K.nasip = S.nasip;
  K.gkf = Object.keys(S.gk).filter(i => /^(ac_|as_|dy_|dm_|hz_)/.test(i));
  K.hatg = S.hatg;
  K.son = S.f === 'son' ? S.son : K.takildi ? 'takildi' : 'sure';
  K.kazandi = S.f === 'son' && !['zindan', 'aclik', 'molla'].includes(S.son);
  K.adim = S.adim;
  K.gez = S.gez.length;
  K.ana = S.gv.bit.filter(i => GOREV[i]?.ana).length;
  K.bol = S.bol;
  K.makam = S.mk;
  K.hm = S.hm;
  K.rut = S.rut;
  K.d = S.d;
  K.kart = S.kart;
  K.hgun = S.hgun?.n;
  K.bacs = (S.bacs || []).length;
  K.yol = [S.g, S.t, S.o];
  K.mal = S.mz;
  K.gunSon = S.gun.slice(0, 3);
  return K;
}
module.exports = { oyna, TARZ };
