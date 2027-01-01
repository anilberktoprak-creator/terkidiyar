// MÜZİK YERİNİ BİLİR: olay neyse çalan odur. Oyuncu çalardan parça seçerse üç dakika karışmaz (büyük geçişler hariç)
{
  const KIM_ = ['kadi', 'emin', 'subasi', 'bekci', 'kahya'];
  const AGIR_SON = ['zindan', 'aclik', 'fena', 'molla'];
  let simdi = '',
    bas = 0,
    bos = 0,
    sonG = -1e9,
    eski = -1,
    yurt = null,
    sonEski = -1;
  const G = document.getElementById('giris');
  const diyarin = b => SES.parcalar.find(p => p.bol === b && (!SES.uygun || SES.uygun(p.ad)))?.ad || '';
  const bul = a => SES.parcalar.findIndex(p => p.ad === a);
  // dönen: hangi parça, ne kadar öncelikli
  function gerekli(S) {
    if (S.f === 'son') return AGIR_SON.includes(S.son) ? 'Yol burada bitti' : S.son ? 'Menzil' : '';
    if (S.ruya) return 'Heyhat';
    if (S.f === 'semah') return 'Halka zikri';
    if (S.zn || window.FASIL?.yigil?.()) return 'Taş oda';
    if (S.sry) return 'Divan önünde';
    if (S.kart === 'dugun' && (S.f === 'kart' || S.f === 'sonuc')) return 'Teber düğünü';
    const k = S.f === 'kart' ? OYUN.bilgi(S.kart) : null;
    if (!k || k.dost || k.dus) return '';
    return /^(teftis|hf_)/.test(S.kart) || KIM_.includes(k.kim) || (S.s >= 8 && !k.pir) ? 'Kapıda biri var' : '';
  }
  window.MUZIKYER = {
    gerekli,
    hal: () => simdi,
    // Yol Külliyatı'nda büyük son sahnesi yeniden izlenirken uygun müziği geçici çalar, kapanınca eski parçaya döner
    sonCal(id) {
      const ad = AGIR_SON.includes(id) ? 'Yol burada bitti' : 'Menzil',
        i = bul(ad);
      if (i < 0 || SES.hal().dur) return;
      sonEski = SES.hal().parca;
      if (sonEski !== i) SES.sec(i, 1);
    },
    sonBitir() {
      if (sonEski >= 0) {
        const hedef = sonEski;
        sonEski = -1;
        if (!SES.hal().dur && SES.hal().parca !== hedef) SES.sec(hedef, 1);
      }
    },
    // karışık çalarken mevsime ve diyara uyan parça öne geçer
    oner() {
      const S = window.OYUN?.durum?.();
      if (!S || !G.hidden) return '';
      const oz = diyarin(S.bol);
      if (oz && Math.random() < 0.55) return oz;
      return S.d === 1 && Math.random() < 0.45 ? 'Kar geçidi' : '';
    },
  };
  // KAPI TOKMAĞI: devletin adamı karşına çıkınca ya da Şüphe 8'i geçince bir kez vurur
  let kapK = null,
    kapS = 0,
    kapT = -1e9;
  setInterval(() => {
    const S = window.OYUN?.durum?.();
    if (!S || !G.hidden || document.hidden) {
      kapK = null;
      return;
    }
    const a = S.f === 'kart' ? S.kart : '',
      k = a ? OYUN.bilgi(a) : null,
      t = performance.now(),
      vur =
        kapK !== null &&
        !S.ruya &&
        ((a !== kapK && k && (/^(teftis|hf_)/.test(a) || KIM_.includes(k.kim))) || (S.s >= 8 && kapS < 8));
    kapK = a;
    kapS = S.s;
    if (vur && t - kapT > 15000) {
      kapT = t;
      SES.egil?.(0.38, 1800);
      SES.efekt('kapi');
    }
  }, 250);
  setInterval(() => {
    if (
      !G.hidden ||
      window.HIMMET?.acikMi() ||
      window.INTRO?.acikMi() ||
      window.FINAL?.acikMi() ||
      window.EGITIM?.acikMi() ||
      window.LEVHA?.acikMi?.() ||
      document.hidden
    ) {
      simdi = '';
      SES.gerilim?.(0, false);
      SES.yanki?.(0);
      return;
    }
    const S = OYUN.durum(),
      h = SES.hal(),
      t = performance.now();
    if (h.dur || SES.durum() !== 'running') return;
    const k = S.f === 'kart' ? OYUN.bilgi(S.kart) : null,
      yakin = !!(k && (/^(teftis|hf_)/.test(S.kart) || KIM_.includes(k.kim)));
    SES.gerilim?.(S.s || 0, yakin);
    SES.yanki?.(S.ruya || k?.pir ? 0.3 : (S.h || 0) >= 7 ? ((S.h || 0) - 6) * 0.06 : 0);
    if (simdi && h.parca !== bul(simdi)) simdi = '';
    const g = gerekli(S),
      hafif = g === 'Kapıda biri var',
      buyuk = !!g && !hafif && g !== 'Teber düğünü';
    if (g && g !== simdi && (!hafif || (!simdi && t - sonG > 45000)) && (buyuk || t - SES.elle() > 180000)) {
      if (!simdi) eski = h.parca;
      simdi = g;
      bas = t;
      bos = 0;
      const gi = bul(g);
      if (gi >= 0 && h.parca !== gi) {
        if (g === 'Taş oda' || g === 'Yol burada bitti') {
          SES.egil?.(0.08, 1100);
          setTimeout(() => {
            if (simdi === g && !SES.hal().dur) SES.gir(gi);
          }, 950);
        } else SES.gir(gi);
      }
    } else if (simdi) {
      if (g === simdi) bos = 0;
      else bos ||= t;
      const sure = { 'Kapıda biri var': 22000, 'Teber düğünü': 25000 }[simdi] || 9000;
      if (bos && t - bos > 4000 && t - bas > sure) {
        if (simdi === 'Kapıda biri var') sonG = t;
        const ayni = eski === bul(simdi);
        simdi = '';
        SES.don(ayni ? 0 : eski);
      }
    } else {
      // yeni bir diyara varınca oranın müziği girer (karışık kapalıyken de elle yakın zamanda değiştirilmediyse)
      const b = S.bol,
        i = bul(diyarin(b));
      if (b !== yurt) {
        yurt = b;
        if (i >= 0 && i !== h.parca && t - SES.elle() > 180000) SES.gir(i);
      }
    }
  }, 700);
}
