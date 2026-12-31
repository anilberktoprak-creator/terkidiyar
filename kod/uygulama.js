// UYGULAMA: oyun Android uygulamasının içinde açıldıysa telefonla konuşan köprü. Tarayıcıda hiçbir şey yapmaz.
// Karşı tarafı: android/java/com/zebercet/celalname/OyunActivity.java
if (window.CELAL_APP) {
  window.SURUM = window.SURUMAPK; // apk'nın numarası exe'den ileride olabilir
  let bekleyen = null;
  window.UYGULAMA = {
    yanMi: () => !!screen.orientation?.type?.startsWith('landscape'),
    yon: y => CELAL_APP.yon(y),
    kapat: () => CELAL_APP.kapat(),
    // 'tamam', 'vazgec' ya da 'hata' döner
    kaydet: (ad, yazi) => {
      if (bekleyen) return Promise.resolve('vazgec');
      return new Promise(r => {
        bekleyen = r;
        CELAL_APP.kaydet(ad, yazi);
      });
    },
    kaydetSonuc: s => {
      bekleyen?.(s);
      bekleyen = null;
    },
    // geri: telefonun geri tuşu. giris.js doldurur, oyunda yapacak bir şey kalmadıysa false döner
  };
}
