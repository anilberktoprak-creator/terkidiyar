// HIZ: görünmeyen yerdeki hareketler durur, zorlanan bilgisayarda süsler kendiliğinden azalır
{
  const $ = i => document.getElementById(i),
    kok = document.documentElement;
  // Tam ekran bir sayfa oyunun üstünü örtünce alttaki küçük hareketler bekler (kural: gorunum.css, html.ortuk)
  const ortulu = () => {
    const g = $('giris');
    return (
      (!g.hidden && !g.classList.contains('kapan')) ||
      !!window.INTRO?.acikMi() ||
      !!window.FINAL?.acikMi() ||
      !!window.ORTULU?.()
    );
  };
  const bak = () => kok.classList.toggle('ortuk', ortulu());
  const goz = new MutationObserver(bak),
    izle = () => {
      for (const e of document.body.children)
        goz.observe(e, { attributes: true, attributeFilter: ['hidden', 'class'] });
      bak();
    };
  new MutationObserver(izle).observe(document.body, { childList: true });
  izle();
  setInterval(bak, 1000);
  // Düş haritasının resmi açılışta oyunun dosyalarıyla yarışmasın, onlar bitince insin
  const yuklu = () => setTimeout(() => kok.classList.add('yuklu'), 1500);
  if (document.readyState === 'complete') yuklu();
  else addEventListener('load', yuklu, { once: true });
  // Oyun sırasında kare aralığı ölçülür. Ortancası üst üste dört ölçümde 38 ms'yi geçerse (saniyede 26 karenin altı) sade görünüme geçilir
  const N = 45;
  let agir = 0;
  function olc() {
    if (window.HAFIF) return;
    let on = 0,
      L = [];
    const sonra = ms => setTimeout(olc, ms);
    requestAnimationFrame(function f(t) {
      if (document.hidden || window.AZ || ortulu()) return sonra(3000);
      if (on) L.push(t - on);
      on = t;
      if (L.length < N) return requestAnimationFrame(f);
      L.sort((a, b) => a - b);
      agir = L[N >> 1] > 38 ? agir + 1 : 0;
      if (agir >= 4) {
        window.HAFIF = true;
        kok.classList.add('hafif');
      } else sonra(agir ? 700 : 6000);
    });
  }
  window.HAFIF = false;
  setTimeout(olc, 4000);
}
