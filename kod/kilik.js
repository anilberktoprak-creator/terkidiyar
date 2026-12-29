// Karakterlerin kılığı, yapıların çizimi, yeni sahneler
const YAPI_SVG = {
  asevi:
    '<path d="M4 38V20L22 8l18 12v18z" fill="#fdf1f3"/><path d="M1 21L22 5l21 16-3 3L22 11 4 24z" fill="#8e1d16"/><path d="M12 38V27h20v11z" fill="#2b1526"/><path d="M14 30h16q0 8-8 8t-8-8z" fill="#c98a5e"/><path d="M19 27q-2-3 0-6M25 27q-2-3 0-6" stroke="#f0bd3a" stroke-width="2" fill="none"/>',
  cesme:
    '<path d="M8 40V14Q22 2 36 14v26z" fill="#e9dfcf"/><path d="M13 34V19q9-9 18 0v15z" fill="#0e4b52"/><path d="M22 22v10" stroke="#8fd0d8" stroke-width="3"/><path d="M4 40v-7h36v7z" fill="#c9c2cf"/><path d="M8 34h28" stroke="#8fd0d8" stroke-width="3"/><circle cx="22" cy="11" r="2.500" fill="#c22f25"/>',
  zaviye:
    '<path d="M3 40V24Q22-6 41 24v16z" fill="#2b93a0"/><path d="M16 40V28q6-9 12 0v12z" fill="#f0bd3a"/><path d="M22 6V0" stroke="#f0bd3a" stroke-width="3"/><path d="M7 28h7M30 28h7" stroke="#fdf1f3" stroke-width="3"/>',
  ocak: '<path d="M4 40V18h36v22z" fill="#6b3b2a"/><path d="M1 19L10 8h24l9 11z" fill="#2b1526"/><path d="M30 8V0h6v10z" fill="#2b1526"/><path d="M10 40V28h14v12z" fill="#2b1526"/><path d="M13 40q-2-7 4-11 5 5 4 11z" fill="#f0bd3a"/><path d="M28 34h11l-2-4h-9z" fill="#c9c2cf"/>',
  sakli:
    '<path d="M2 40Q6 14 22 12t20 28z" fill="#5da06b"/><path d="M8 40q2-18 14-20t14 20z" fill="#8f5530"/><path d="M17 40V30h10v10z" fill="#2b1526"/><circle cx="25" cy="35" r="1.300" fill="#f0bd3a"/><path d="M6 24q6-6 10-4M30 19q6 0 8 6" stroke="#1f5a45" stroke-width="3" fill="none"/>',
};
const yapiCiz = id => `<svg class="yapi" viewBox="0 0 44 42" aria-hidden="true">${YAPI_SVG[id]}</svg>`;
const malCiz = a => `<svg class="mal" viewBox="0 0 48 48" aria-hidden="true">${SIMGE.MAL[a]}</svg>`;
// Yerlerin kendi sahneleri
{
  const kisi = (x, y, o, c, b = '#f4ead8', don = 1) =>
    `<g transform="translate(${x} ${y}) scale(${o * don} ${o})"><g class="nefes"><path d="M-22 0q-2-62 10-78h24q12 16 10 78z" fill="${c}"/><circle cy="-92" r="16" fill="#d59a6c"/><circle cx="4" cy="-94" r="2.300"/><circle cx="12" cy="-94" r="2.300"/><path d="M-19-98q2-22 19-22t19 22q-19 8-38 0z" fill="${b}"/></g></g>`;
  const cam = (x, y, o) =>
    `<g transform="translate(${x} ${y}) scale(${o})"><path d="M-5 0h10v-24H-5z" fill="#6b3b2a"/><path class="sal" d="M-34-18L0-66 34-18zM-27-46L0-92 27-46zM-19-74L0-114 19-74z" fill="#1f5a45"/></g>`;
  Object.assign(window.SAHNE, {
    kale: `<path d="M318 500V300h22v-18h20v18h20v-18h20v18h20v-18h20v18h20v-18h20v18h20v200z" fill="#c9a7a0"/><path d="M318 300h22v-18h20v18h20v-18h20v18h20v-18h20v18h20v-18h20v18h20v14H318z" fill="#a97f7c"/><path d="M376 500v-92q32-50 64 0v92z" fill="#2b1526"/><g stroke="#8b98a3" stroke-width="5"><path d="M392 500v-108M408 500V382M424 500v-108M376 430h64M376 462h64"/></g><g stroke="#a97f7c" stroke-width="3" fill="none"><path d="M330 350h26M344 374h22M454 344h30M462 378h26M332 430h28M456 440h26"/></g><path class="dalga" d="M470 282v-54l28 12-28 12" fill="#c22f25" stroke="#2b1526" stroke-width="3"/>${kisi(350, 484, 0.8, '#c22f25', '#fdf1f3')}<path d="M366 484V380" stroke="#6b3b2a" stroke-width="5"/><path d="M366 372l-7 16h14z" fill="#dfe6ea"/>`,
    harabe: `<g fill="#e9dfcf"><path d="M346 470V330h26v140zM336 470h46v14h-46zM338 316h42v14h-42z"/><path d="M432 470V372l26-14v112zM422 470h46v14h-46z"/><path d="M382 478l44-14 6 16-44 14z"/></g><g stroke="#b9a68c" stroke-width="3"><path d="M354 334v132M364 334v132M440 372v94M450 366v100"/></g><g transform="translate(406 440)"><path d="M-22 30q-6-56 8-70h26q14 14 10 70z" fill="#f4ead8"/><path d="M-12-28q12 14 24 0M-14-6q14 10 30 0" stroke="#b9a68c" stroke-width="3" fill="none"/><path d="M-20 14l-14 10M22 12l12 12" stroke="#c22f25" stroke-width="5"/></g><g fill="#5da06b"><path class="sal" d="M340 484q-8-20 2-36 8 18-2 36zM476 486q-8-20 2-36 8 18-2 36z"/></g>`,
    orman: `${cam(330, 430, 1)}${cam(376, 416, 1.25)}${cam(430, 430, 1.35)}${cam(478, 424, 1.15)}${cam(20, 430, 1.05)}<g transform="translate(396 478)"><path d="M-62 0h104v-20H-62z" fill="#8f5530"/><circle cx="42" cy="-10" r="10" fill="#c98a5e"/><circle cx="42" cy="-10" r="5" fill="none" stroke="#8f5530" stroke-width="2"/><path d="M-50-20h84v-17h-84z" fill="#7a4526"/><circle cx="34" cy="-28" r="8.500" fill="#c98a5e"/></g>${kisi(476, 488, 0.8, '#c22f25', '#7a4526', -1)}`,
    ova: `<path d="M300 500q60-60 200-64v64z" fill="#f0bd3a"/><path d="M0 500v-46q90 0 150 46z" fill="#f0bd3a"/><g stroke="#c98a3a" stroke-width="4" stroke-linecap="round">${Array.from({ length: 17 }, (_, i) => `<path class="sal ${'bc '[i % 3]}" d="M${322 + i * 11} ${(500 - i * 1.5) | 0}l${i % 2 ? 4 : -3} -${44 + (i % 4) * 7}"/>`).join('')}</g>${kisi(384, 470, 0.72, '#fdf1f3', '#c22f25')}${kisi(446, 462, 0.72, '#2b93a0', '#fdf1f3', -1)}<path d="M404 420q22-10 26 14" stroke="#8b98a3" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    gecit: `<path d="M300 500L402 250l44 70 54-60v240z" fill="#8d9fb8"/><path d="M402 250l44 70 54-60v50l-50 44-44-46-34 40z" fill="#fff"/><path d="M0 500V330l48 60 40 110z" fill="#8d9fb8"/><path d="M0 330l48 60-20 10-28-28z" fill="#fff"/>${cam(346, 486, 0.85)}${cam(474, 480, 1)}<g transform="translate(412 482)"><path d="M-34 0v-40h68V0z" fill="#6b3b2a"/><path d="M-44-38L0-72l44 34z" fill="#fff"/><path d="M-9 0v-24H9V0z" fill="#f0bd3a"/></g>`,
    kaplica: `<path d="M312 440q90-36 188-6v52q-90 26-188 0z" fill="#8a7f92"/><path d="M328 446q80-26 158-4v34q-78 20-158 0z" fill="#8fd0d8"/>${kisi(374, 470, 0.6, '#8fd0d8', '#fdf1f3')}${kisi(446, 472, 0.62, '#8fd0d8', '#c22f25', -1)}<path d="M340 462q70 18 140 0v18q-70 16-140 0z" fill="#8fd0d8"/><g class="duman2" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M352 400q-14-16 0-32t0-30M412 388q-14-16 0-32t0-30M466 398q-14-16 0-32t0-30"/></g>`,
  });
}

// Rütbe nişanları: sancak, kandil, kazan. Dervişin çevresinde büyür
// KÜNYE PORTRESİ: suret makamla çözülür, altı basamakta. Hâl 3'ün altına düşerse bir basamak geri döner.
const PORTRE = [
  ['Dünya yüzüne dönüyor', 'Kıl yeniden bitiyor. Hâlin yükselirse dökülür.'],
  ['Dört vuruş tamam', 'Yüzünde perde kalmadı.'],
  ['Halka ısınıyor', 'Tavk kızardı, yüzün hâlâ senin.'],
  ['Harfler belirdi', 'Yüzünde yazı var, okuyan kendini okur.'],
  ['Gözün içe döndü', 'Kapalı gözle bakıyorsun, daha çok görüyorsun.'],
  ['Yüzün çözülüyor', 'Bakan seni tam seçemiyor.'],
  ['Bir ışık kaldı', 'Halka boş, içinde ışık var.'],
];
const SURET = [0, 0, 3, 6, 9, 12, 16],
  suretUst = mk => SURET.findLastIndex(m => mk >= m),
  suretKademe = (mk, h) => suretUst(mk) - (h < 3 ? 1 : 0);
const portreKademe = h => (h >= 9 ? 4 : h >= 7 ? 3 : h >= 5 ? 2 : h >= 3 ? 1 : 0);
