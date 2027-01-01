// KART CEK: hangi kartın çıkacağı, pirler, dokununca bekletmeme, ekran geçişi
let GOR = {};
try {
  GOR = JSON.parse(localStorage.getItem('terkidiyar_gorulen') || '{}');
} catch (e) {}
const TOKATLI = ['tahrir', 'caesar', 'yanik', 'ulak', 'eskiya', 'gecit', 'niksari'];
function cek(tur) {
  const tip = KARTLAR[tur] ? tur : 'yol',
    uy = k =>
      (k.yer || !k.bol || k.bol === S.bol) &&
      (!k.l || k.l.includes(S.d)) &&
      (!k.tip || k.tip === S.tip) &&
      (!k.sir || MIRAS.cerag() >= k.sir) &&
      (!k.yol || (rut(...k.yol) && !S.gk[k.id]));
  const L = (
    tur === 'sinif' || tur === 'rutbe' || tur === 'esrar' || tur === 'mulk'
      ? []
      : KARTLAR.yer.filter(k => k.yer.includes(S.kon) && (k.bol || 'tokat') === S.bol)
  )
    .concat(KARTLAR[tip].filter(k => S.bol === 'tokat' || !TOKATLI.includes(k.id)))
    .filter(uy);
  const ara = Object.keys(AGAC)
    .filter(id => !Y(id) && AGAC[id][7] && AGAC[id][6].every(Y))
    .map(id => AGAC[id][7][0]);
  const p = k =>
    (ara.includes(k.id) && !S.gk[k.id] ? -500 : 0) +
    (S.gk[k.id] || 0) * 100 +
    Math.min(6, GOR[k.id] || 0) * 1.1 +
    Math.random() * 1.6 -
    (k.yer || k.bol ? 1.2 : 0) -
    (k.sir && !S.gk[k.id] ? 3.5 : 0) -
    (!S.gk[k.id] && k.c.some(c => c.yara && acikMi(c)) ? 2 : 0); // yaranın açtığı kapı biraz öne gelir
  const kp = k => {
    if (S.hep) return 0;
    const n = kartKapi(k, 1),
      y = kartKapi(k);
    return (
      (n.has('mulk') ? 60 : 0) +
      (n.has('tef') ? 6 : 0) +
      Math.max(0, y.size - 1) * 25 +
      (y.size && S.adim - (S.acad ?? -9) < 3 ? 40 : 0)
    );
  };
  return L.map(k => [p(k) + kp(k), k.id]).sort((a, b) => a[0] - b[0])[0][1];
}
// DİYARA ÖZEL KART: diyarın kendi olayı önce gelir. Görüldüyse, içlerinden en az görülen çıkar
const enAz = L => L.reduce((a, b) => ((S.gk[b] || 0) < (S.gk[a] || 0) ? b : a)),
  diyarKarti = (...L) => enAz([L[0] + '_' + S.bol, ...L].filter(i => HEPSI[i])),
  devirMi = id => /^devir[12]/.test(id),
  uyanisMi = id => /^d_uyan/.test(id);
function gordum(id) {
  S.gk[id] = (S.gk[id] || 0) + 1;
  if (asil) return;
  GOR[id] = (GOR[id] || 0) + 1;
  try {
    localStorage.setItem('terkidiyar_gorulen', JSON.stringify(GOR));
  } catch (e) {}
}
// Her devirde en az bir, en çok iki pir ışıkta görünür; özel karelerin kartını bozmaz
function pirGel() {
  const p = (S.pir ??= { g: [], d: 0, n: 0 });
  if (p.d !== S.d) {
    p.d = S.d;
    p.n = 0;
  }
  if (S.kon === 0 || KARELER[S.kon][2] || p.n > 1) return;
  const sans = p.n ? (S.h >= 6 ? 0.18 : 0.08) : S.kon >= 15 ? 1 : 0.3;
  if (Math.random() > sans) return;
  let a = PIR.filter(k => !p.g.includes(k.id) && (!k.bol || k.bol === S.bol));
  if (a.some(k => k.bol)) a = a.filter(k => k.bol);
  if (!a.length) return;
  const k = a[Math.floor(Math.random() * a.length)];
  p.g.push(k.id);
  p.n++;
  S.kart = k.id;
  S.nf = Math.min(NFM(), S.nf + 1 + tak('Teslim taşı'));
  if (tak('Teslim taşı') && S.s > supTaban()) S.s--;
}
let yuruyor = 0,
  tur = 0;
// BEKLETME: zar dönerken, taş yürürken ekrana dokunan beklemez. Yanlış basmasın diye ilk ve son an sayılmaz
let atla = null,
  atlaT = 0,
  atlaKilit = 0;
// Geçmeyi bir kez kullanana kadar küçük bir hatırlatma çıkar
const gecNot = () => {
  let g = 0;
  try {
    g = localStorage.getItem('terkidiyar_gecti');
  } catch (e) {}
  let e = document.getElementById('gecnot');
  if (g) return e?.remove();
  if (!e) {
    e = document.createElement('p');
    e.id = 'gecnot';
    e.textContent = 'Beklemeden geçmek için dokun';
    document.body.append(e);
  }
  e.className = '';
  void e.offsetWidth;
  e.className = 'var';
};
const beklet = (sn, f) => {
    const n = tur;
    atla = () => {
      if (n === tur) f();
    };
    atlaT = performance.now();
    if (sn) setTimeout(atla, sn);
    document.body.classList.add('gecilir');
    if (sn !== 620) gecNot();
  },
  atlaSil = () => {
    atla = null;
    document.body.classList.remove('gecilir');
  };
const atlaBas = ev => {
  const z = performance.now();
  if (z < atlaKilit) {
    ev.preventDefault();
    ev.stopImmediatePropagation();
    return;
  }
  if (!atla || !yuruyor || ev.target.closest?.('header,#giris,#calar,[role=dialog]')) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  if (z - atlaT < 250) return;
  const f = atla;
  atlaSil();
  atlaKilit = z + 350;
  f();
  try {
    localStorage.setItem('terkidiyar_gecti', '1');
  } catch (e) {}
};
document.addEventListener('click', atlaBas, true);
document.addEventListener(
  'keydown',
  ev => {
    if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat && !ev.target.closest?.('header,#giris')) atlaBas(ev);
  },
  true,
);
// Haritadaki durakların yeri (1600 x 1000)
const NOKTALAR = [],
  TOKAT_NOK = [
    [960, 868],
    [782, 838],
    [612, 790],
    [452, 850],
    [285, 862],
    [142, 760],
    [238, 632],
    [132, 508],
    [262, 398],
    [140, 272],
    [300, 172],
    [478, 232],
    [626, 134],
    [790, 196],
    [946, 126],
    [1100, 212],
    [1262, 138],
    [1428, 212],
    [1486, 352],
    [1338, 436],
    [1476, 560],
    [1330, 668],
    [1462, 790],
    [1202, 820],
  ];
// Eski kart masadan kalkar, sonra yenisi gelir
function gecis(f) {
  if (AZ) return f();
  yuruyor = 1;
  const n = ++tur;
  $('olay').classList.remove('gel', 'cevir', 'sars');
  $('olay').classList.add('git');
  setTimeout(() => {
    if (n === tur) f();
  }, 330);
}
