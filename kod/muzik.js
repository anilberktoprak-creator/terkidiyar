// MÜZİK YERİNİ BİLİR: olay neyse çalan odur. Oyuncu çalardan parça seçerse üç dakika karışmaz
{
  const KIM_ = ['kadi', 'emin', 'subasi', 'bekci', 'kahya'];
  let simdi = '',
    bas = 0,
    bos = 0,
    sonG = -1e9,
    eski = -1;
  const G = document.getElementById('giris');
  // dönen: hangi parça, ne kadar öncelikli
  function gerekli(S) {
    if (S.ruya) return 'Heyhat';
    if (S.f === 'semah') return 'Halka zikri';
    const k = S.f === 'kart' ? OYUN.bilgi(S.kart) : null;
    if (!k || k.dost || k.dus) return '';
    return /^(teftis|hf_)/.test(S.kart) || KIM_.includes(k.kim) || (S.s >= 8 && !k.pir) ? 'Kapıda biri var' : '';
  }
  window.MUZIKYER = {
    gerekli,
    hal: () => simdi,
    // karışık çalarken mevsime ve diyara uyan parça öne geçer
    oner() {
      const S = window.OYUN?.durum?.();
      if (!S || !G.hidden) return '';
      if (S.d === 1 && Math.random() < 0.45) return 'Kar geçidi';
      if (S.bol !== 'tokat' && Math.random() < 0.5) return 'Munzur';
      return '';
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
      document.hidden
    ) {
      simdi = '';
      return;
    }
    const h = SES.hal(),
      t = performance.now(),
      bul = a => SES.parcalar.findIndex(p => p.ad === a);
    if (h.dur || SES.durum() !== 'running') return;
    if (simdi && h.parca !== bul(simdi)) simdi = '';
    const g = gerekli(OYUN.durum()),
      hafif = g === 'Kapıda biri var';
    if (g && g !== simdi && (!hafif || (!simdi && t - sonG > 45000)) && t - SES.elle() > 180000) {
      if (!simdi) eski = h.parca;
      simdi = g;
      bas = t;
      bos = 0;
      if (h.parca !== bul(g)) SES.gir(bul(g));
    } else if (simdi) {
      if (g === simdi) bos = 0;
      else bos ||= t;
      const sure = simdi === 'Kapıda biri var' ? 22000 : 9000;
      if (bos && t - bos > 4000 && t - bas > sure) {
        if (simdi === 'Kapıda biri var') sonG = t;
        const ayni = eski === bul(simdi);
        simdi = '';
        SES.don(ayni ? 0 : eski);
      }
    }
  }, 700);
}
