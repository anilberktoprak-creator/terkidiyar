// İNCE AYAR: kartların sayıları burada son hâlini alır. Kartın üstünde yazan da budur
{
  // Büyük Hâl ve Ortaklık kazançları bir basamak iner. Pir, düş ve bast ayrı tutulur
  for (const t in KARTLAR)
    if (!['ruya', 'ruya2', 'vahdet', 'bast', 'egitim'].includes(t))
      for (const k of KARTLAR[t]) {
        if (k.dus || k.pir) continue;
        for (const c of k.c)
          for (const e of Array.isArray(c[1]) ? [c[2], c[4], c[6]?.[0]] : [c[1]]) {
            if (!e) continue;
            if (e.h >= 3) e.h--;
            if (e.o >= 3) e.o--;
          }
      }
  // Binlerce denemede kimsenin seçmediği yollar: her birine kendi gerekçesi. [kart, seçim, etki]
  const AYAR = [
    ['gel_durmus', 1, { r: -1, h: 2, G: 2 }],
    ['gel_mirza', 1, { h: 2, n: 1 }],
    ['gel_ayici', 1, { h: 2, k: 1, G: 2 }],
    ['p_hallac', 0, { h: 6, s: 2, k: 2 }],
    ['degirmen_s', 1, { h: 3, n: 1, G: 1 }],
    ['davul_s', 2, { A: 4, r: 2, o: 1, k: 1 }],
    ['sv_ana_s', 1, { h: 4, n: 1, s: -1 }],
    ['dr_ana_s', 2, { h: 3, y: 2, s: -2 }],
    ['d_col', 0, { h: 3, k: 1, n: 1, t: 1, s: -1 }],
    ['d_col', 1, { y: 2, h: 2, n: 1, o: 1 }],
    ['d_pazar', 1, { h: 4, A: -1, y: 1, o: 1 }],
    ['an_ayas', 2, { g: 2, s: 1, y: 1, o: 1 }],
    ['an_ana_s', 0, { h: 3, n: 2, G: 2 }],
    ['d_hesap', 2, { h: 2, tf: -4 }],
    ['sg_midas', 2, { da: -2, h: 2, s: 1, n: 1 }],
    ['d_torba', 2, { h: 3, n: 2 }],
    ['m_mera', 0, { bac: 1, G: 2, h: 1 }],
    ['kurak', 2, { h: 3, r: -1, G: 2 }],
    ['sg_uryan', 1, { n: 2, s: -2 }],
    ['munazara', 2, { k: 2, h: 2, s: 1, y: 1 }],
    ['bast_gazi', 0, { g: 4, h: 2, s: 2 }],
    ['m_dilsizkoy', 2, { bac: 1, h: 2, s: -1 }],
    ['m_kira', 2, { bac: 1, h: -1, s: -2 }],
    ['p_otman', 1, { h: 3, y: 1 }],
    ['defter_s', 0, { g: 2, o: 2, s: 1, G: 2, h: 1 }],
    ['elif', 2, { k: 1, y: -1, h: 2 }],
    ['m_kopru', 0, { bac: 1, r: 1, h: 1 }],
    ['m_ambar', 0, { bac: 1, h: -1, s: -2 }],
    ['mg_osur', 2, { g: 2, o: 2, s: 1, r: 1 }],
    ['cuma', 0, { h: 2, k: 2, s: 1, g: 1 }],
    ['y_ova', 2, { k: 2, s: 0, h: 2, r: 1 }],
    ['sg_cini_s', 0, { h: 3, k: 1, s: -1 }],
    ['aslan', 0, { h: 3, k: 1, s: 1, n: 1 }],
    ['bast_sair', 0, { h: 4, s: 1 }],
    ['bast_ayici', 0, { h: 5, G: 2 }],
    ['bast_ayici', 2, { h: 2, r: 2, G: 2 }],
    ['bast_nefirci', 0, { h: 4, g: 2, s: 1 }],
    ['hf_kagit', 2, { h: 3, n: 1, s: 1 }],
    ['s_hur2', 2, { h: 4, s: 1 }],
    ['d_hesap', 0, { h: 3, s: -2 }],
    ['hf_kilik', 2, { h: 3, y: 1, s: 1 }],
    ['bast_hurufi', 0, { h: 4, s: 1, o: 2 }],
    ['bast_meczup', 0, { h: 5, s: 1 }],
    ['y_kaplica', 0, { h: 2, k: 3, s: 0, G: 2 }],
    ['kv_go', 2, { s: 1, da: 1, r: 2, G: 2, h: 1 }],
    ['kv_gt', 2, { s: 1, da: 1, h: 2, D: 2, n: 1 }],
    ['d_behlul', 1, { k: 2, h: 1, s: -2 }],
    ['an_ana_s', 2, { g: 3, y: 1 }],
    ['elmali_var', 0, { h: 2, G: 2, s: -1 }],
    ['el_yanar', 1, { h: 4, k: 1, g: 2 }],
    ['kv_to', 2, { r: -1, da: 1, h: 2, G: 2, y: 1 }],
    // Yazılı sayılara göre başka bir seçeneğin her bakımdan gerisinde kalanlar
    ['dogum', 1, { h: 3 }],
    ['niksari', 2, { h: 3, t: 1 }],
    ['huruf', 0, { h: 3, n: 1 }],
    ['dilek_mirza', 0, { h: 3, n: 1 }],
    ['sv_pasa', 2, { h: 3, o: 1 }],
    ['dr_cem', 2, { h: 2, n: 1 }],
    ['el_tahtaci', 2, { G: 2 }],
    ['s_hur3', 1, { h: 3, n: 1 }],
    ['ayi_s', 1, { h: 2, A: 2 }],
    ['kr_sed_s', 1, { o: 2 }],
    ['hk_sair22', 2, { n: 1 }],
    ['hk_ayici22', 0, { y: 1 }],
    ['r_hurufi2', 0, { n: 1 }],
    ['r_ayici3', 0, { y: 1 }],
    ['el_kaya', 0, { s: -1 }],
    ['p_savi', 0, { n: 1 }],
    ['p_kureys', 2, { h: 4, G: 1 }],
    ['catal', 0, { n: 1, h: 2 }],
    ['catal', 2, { g: 2, D: 2 }],
    ['hubyar', 2, { h: 3 }],
    ['bast_sair', 0, { n: 1, A: 1 }],
    // 2.1.1 denge: 630 oyunda hemen hiç seçilmeyen zayıf seçenekler
    ['hamam', 1, { k: 3, G: 2, o: 1, s: 0, fz: 3 }],
    ['el_gemi', 0, { o: 2, g: 2, tf: -1, s: 0 }],
    ['an_sof', 1, { o: 3, G: 1, tp: 'ahi', is: 1, A: 1 }],
    ['s_sai3', 2, { A: 4, r: 1, h: -1 }],
  ];
  const bul = {};
  Object.values(KARTLAR)
    .flat()
    .concat(Object.values(OZEL), PIR)
    .forEach(k => (bul[k.id] = k));
  for (const [id, i, e] of AYAR) {
    const c = bul[id]?.c[i];
    if (!c) continue;
    const q = Array.isArray(c[1]) ? c[2] : c[1];
    Object.assign(q, e);
    for (const a in q) if (q[a] === 0) delete q[a];
  }
}
