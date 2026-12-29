// YARALAR: çok kötü kaçan zar bir iz bırakır. Her yaranın bir gücü, bir yükü var. En çok iki yara taşınır
// [ad, güç, yük, alınca okunan söz, huy ekleri, simge]
const YARA = {
  cunun: [
    'Cünun',
    'Cezbe +2',
    'Dil −2',
    'İçinde bir kapı açıldı, kapanmadı. Şimdi herkesin sustuğu yerde sen gülüyorsun.',
    { cezbe: 2, dil: -2 },
    '<path d="M16 4q11 2 10 12-1 9-10 9-7 0-7-7 0-5 6-6 4 0 4 4 0 3-3 3" fill="none" stroke="#d8481f" stroke-width="3.200"/>',
  ],
  ses: [
    'Dinmeyen ses',
    'Semahta her zarın 2 kolaylaşır',
    'Cesaret −1',
    'Kulağında bir hû kaldı. Gece de var, suyun altında da.',
    { cesaret: -1 },
    '<path d="M12 26q-6-5-4-13Q10 5 17 6q8 2 6 10-2 4-5 6-1 5-6 4z" fill="#e3b48c"/><path d="M13 15q0-5 4-5 4 2 1 6" fill="none"/><path d="M26 8q4 7 0 15" fill="none" stroke="#1f4e8c" stroke-width="2.600"/>',
  ],
  ofke: [
    'Soğumayan öfke',
    'Cesaret +2',
    'Dil −1',
    'Yumruğunu açtın, avucunda hâlâ yumruk vardı.',
    { cesaret: 2, dil: -1 },
    '<path d="M16 29q-13-3-9-15 2 3 4 3-1-8 6-13 0 6 4 9 2-1 2-4 8 13-7 20z" fill="#c22f25"/><path d="M16 27q-5-2-3-7 3 1 3-2 5 5 0 9z" fill="#ffd24a"/>',
  ],
  ayak: [
    'Aksayan ayak',
    'Dilenince Rızık 1 fazla',
    'İki yürüyüşte bir 1 Rızık fazla ister',
    'Bir ayağın öbürüne küstü. Yol şimdi iki ayrı yol.',
    {},
    '<path d="M12 4h8l-1 14q8 2 9 9H12z" fill="#e3b48c"/><path d="M11 12l10 4M11 17l9 3" stroke="#fdf6e8" stroke-width="4"/><path d="M5 5v23" stroke="#7a4526" stroke-width="3"/>',
  ],
  lal: [
    'Tutulan dil',
    'Birden büyük Şüphe artışları 1 azalır',
    'Dil −3',
    'Söz ağzına kadar geldi, eşikte oturdu, kalkmadı.',
    { dil: -3 },
    '<path d="M5 14q11-10 22 0-3 11-11 11T5 14z" fill="#c22f25"/><path d="M5 14q11 5 22 0" fill="none"/><path d="M10 11v9M16 11v10M22 11v9" stroke="#fdf6e8" stroke-width="2.600"/>',
  ],
  kov: [
    'Kovulmuş',
    'Her devirde Hâl +2',
    'Halka karışınca gönül yerine Kınanma gelir',
    'Kapıyı yüzüne kapadılar. Kapı da bir yüzmüş, baktın.',
    {},
    '<path d="M8 28V9q8-9 16 0v19z" fill="#8a5a34"/><path d="M16 5v23M8 17h16" fill="none"/><path d="M4 6l24 22" stroke="#c22f25" stroke-width="4"/>',
  ],
  damga: [
    'Zindan damgası',
    'Halka karışınca gönül 1 fazla, Şüphe 1 az',
    'Kadı, emin, subaşı, bekçi ve kâhya karşısında zarın 1 zorlaşır',
    'Demiri bastılar, sayfaya değil, sana. Halk o izi okumayı bilir.',
    {},
    '<circle cx="16" cy="16" r="12" fill="#e3b48c"/><path d="M10 11h12v10H10z" fill="none" stroke="#8e1d16" stroke-width="3"/><path d="M13 21l6-10" stroke="#8e1d16" stroke-width="3"/>',
  ],
};
const YARA_HUY = { cezbe: ['cunun', 'ses'], cesaret: ['ofke', 'ayak'], dil: ['lal', 'kov'] },
  DEVLETLI = ['kadi', 'emin', 'subasi', 'bekci', 'kahya'];
const yaraCiz = id =>
  `<svg class="yrs" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#2a1a18" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round" fill="none">${YARA[id][5]}</g></svg>`;
const yaraKutu = id =>
  `<div class="esik yarak" style="--m:#ff8a6a"><b>Yara</b><span>${YARA[id][0]}</span><p class="ys">${YARA[id][3]}</p><p><em class="ar">Güç</em> ${YARA[id][1]}</p><p><em class="ek">Yük</em> ${YARA[id][2]}</p><p class="ys">Sarmazsan yolda bazı gözler bu izi tanır.</p></div>`;
