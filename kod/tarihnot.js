// TARİH NOTU: kartın altındaki kaynak notu. Tarihî karşılığı olmayan kartta hiç çıkmaz, hiç açılmamış not parlar.
// Kart yazarken `n` yine yazılabilir: yalnız "bu sahne kurmacadır" diyen not kendiliğinden gizlenir
window.TARIHNOT = (() => {
  const K = 'terkidiyar_notlar',
    // Tek başına tarih bilgisi vermeyen cümleler. Notta bunlardan başka cümle yoksa not gösterilmez
    BOS = [
      /^[^,;]{0,60}(kurmacadır|kurmaca kişilerdir|oyunun kurgusudur|oyunun kendi (sözüdür|hayalidir))\.$/,
      /^Kaynağı yoktur\.$/,
      /^Bu olay yalnız eğitimde çıkar\.$/,
      /^Bu iz, senin bir önceki yolculuğundan kaldı\.$/,
      /^Kimle yürüdüysen, /,
      /^Küsen yoldaş, |^Şaban her zaman /,
      /^Bir efsaneyi baştan yaşayıp /,
      /^Diş kolyesi (oyuna|bu oyunda) |^Bir abdal anlatısı olarak okuyun\.$/,
    ],
    // Kısaltmadaki nokta (“13. yy”) cümleyi bölmesin diye yalnız büyük harften önce bölünür
    tarihi = n => !!n && !n.split(/(?<=\.) (?=\p{Lu})/u).every(c => BOS.some(b => b.test(c))),
    // Not metninden kısa imza: iki kartta aynı not varsa biri açılınca ikisi de okunmuş sayılır
    imza = n => {
      let h = 5381;
      for (let i = 0; i < n.length; i++) h = (h * 33 + n.charCodeAt(i)) >>> 0;
      return h.toString(36);
    };
  let okunan = new Set();
  const ekle = L => {
    if (Array.isArray(L)) for (const k of L) if (/^[0-9a-z]{1,7}$/.test(k)) okunan.add(k);
  };
  try {
    ekle(JSON.parse(localStorage.getItem(K) || '[]'));
  } catch (e) {}
  const yaz = () => {
    try {
      localStorage.setItem(K, JSON.stringify([...okunan]));
    } catch (e) {}
  };
  // toggle olayı yukarı çıkmaz, bu yüzden inerken yakalanır
  document.getElementById('olay').addEventListener(
    'toggle',
    ev => {
      const d = ev.target;
      if (!d.open || !d.dataset.not) return;
      d.classList.remove('yeninot');
      if (okunan.has(d.dataset.not)) return;
      okunan.add(d.dataset.not);
      yaz();
    },
    true,
  );
  return {
    tarihi,
    ciz(n) {
      if (!tarihi(n)) return '';
      const k = imza(n);
      return `<details data-not="${k}"${okunan.has(k) ? '' : ' class="yeninot"'}><summary>Tarih notu</summary>${n}</details>`;
    },
    okunan: () => [...okunan],
    // Kayıt dosyasından gelen okunmuş notlar buradakilere eklenir
    birles(L) {
      ekle(L);
      yaz();
    },
  };
})();
