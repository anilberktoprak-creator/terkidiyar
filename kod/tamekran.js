// TAM EKRAN: bilgisayarda üstteki ve ana menüdeki düğme. Telefonun kendi düğmesi yatay.js'tedir.
// Tarayıcı izin vermiyorsa (oyun başka bir sayfanın içindeyse) düğme hiç görünmez
{
  const L = ['tamdugme', 'g-tam'].map(i => document.getElementById(i)).filter(Boolean),
    kok = document.documentElement,
    olur = !window.TEL && !window.UYGULAMA && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled),
    acik = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const yaz = () => {
    for (const b of L) {
      b.hidden = !olur;
      b.textContent = acik() ? 'Tam ekrandan çık' : 'Tam ekran';
    }
  };
  const bas = async () => {
    try {
      if (acik()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (kok.requestFullscreen || kok.webkitRequestFullscreen).call(kok, { navigationUI: 'hide' });
    } catch {
      // izin çıkmadıysa oyun olduğu gibi sürer
    }
    yaz();
  };
  for (const b of L) b.addEventListener('click', bas);
  for (const e of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(e, yaz);
  yaz();
}
