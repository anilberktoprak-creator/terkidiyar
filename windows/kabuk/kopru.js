// Çıkış ekranındaki "Sekmeyi kapatabilirsin" sözünün yerine oyunu kapatan düğmeyi koyar
const { ipcRenderer } = require('electron');
addEventListener('DOMContentLoaded', () => {
  const L = document.getElementById('liste');
  if (!L) return;
  new MutationObserver(() => {
    const don = L.querySelector('[data-m=don]');
    if (!don || L.querySelector('[data-kabuk]')) return;
    const alt = L.querySelector('p.alt');
    if (alt) alt.textContent = 'Oyunun olduğu yerde duruyor.';
    const b = document.createElement('button');
    b.className = 'bas';
    b.dataset.kabuk = '1';
    b.textContent = 'Oyunu kapat';
    b.addEventListener('click', e => {
      e.stopPropagation();
      ipcRenderer.send('kapat');
    });
    don.before(b);
  }).observe(L, { childList: true });
});
