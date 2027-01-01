// Ekran genişliği: telefon yan çevrilse de telefon düzeninde kalır, bu yüzden genişlik soruları 390 üzerinden cevaplanır
const EN = () => (window.TEL ? 390 : innerWidth);
// 3.0.0: Merkezî ve koşullu kaydırma yardımcısı (mobilde ve klavye açıkken zıplamayı önler)
window.GORUN = (e, o = {}) => {
  if (!e || !e.isConnected) return;
  const r = e.getBoundingClientRect(),
    pay = o.pay ?? 56,
    icinde = r.top >= pay && r.bottom <= innerHeight - pay && r.left >= 0 && r.right <= innerWidth;
  if (icinde && !o.zorla) return;
  const yumusak = o.smooth && !window.AZ && !window.TEL && EN() >= 620;
  try {
    e.scrollIntoView({
      block: o.block || 'nearest',
      inline: o.inline || 'nearest',
      behavior: yumusak ? 'smooth' : 'auto',
    });
  } catch (err) {}
};
// Stil dosyalarındaki genişlik koşulları da telefonda 390 üzerinden bir kez çözülür; yön, yükseklik ve ötekiler olduğu gibi kalır
if (window.TEL) {
  const coz = m => {
    const q = m
      .split(',')
      .map(p => {
        let ol = true;
        const k = p
          .trim()
          .split(/\s+and\s+/)
          .filter(c => {
            const g = c.match(/^\((min|max)-width:\s*([\d.]+)px\)$/);
            if (!g) return true;
            if (g[1] === 'min' ? 390 < +g[2] : 390 > +g[2]) ol = false;
            return false;
          });
        return ol ? k.join(' and ') || 'all' : '';
      })
      .filter(Boolean);
    return q.length ? q.join(', ') : 'not all';
  };
  const gez = L => {
    for (const r of L) {
      if (r instanceof CSSMediaRule && /-width/.test(r.media.mediaText)) r.media.mediaText = coz(r.media.mediaText);
      if (r.cssRules?.length) gez(r.cssRules);
    }
  };
  for (const s of document.styleSheets)
    if (!/mobil\.css/.test(s.href))
      try {
        gez(s.cssRules);
      } catch (e) {}
}
