// PAKETLEYİCİ: kod/ ve stiller/ içindeki dosyaları sırayla birleştirip paket/ klasörüne yazar.
// Oyuncunun tarayıcısı yalnız paket/ klasörünü indirir. kod/ ya da stiller/ değişince: npm run paket
// npm run denetle: paket güncel mi, adı yazılan dosyalar yerinde mi diye bakar, hiçbir şey yazmaz
const fs = require('fs'),
  path = require('path'),
  crypto = require('crypto'),
  vm = require('vm');
const KOK = path.join(__dirname, '..');

// SIRA ÖNEMLİ: her dosya kendinden öncekilerin adlarını kullanabilir. Yeni dosyayı buraya ekle
const KOD = `tema hata telefon uygulama
  kartlar kartlar2 yoldas olaylar rutbe ruya gorev siir_mevsim agac ozel_agac ozel_kart hatira menakib fasil yara izler hesap saray
  egitim bolge bnok bolge_kart diyar_kart yeni_dus yeni_gorev miras
  sahne kilik kukla kadro insan kabak hayvan yapibuyuk giyim ses canli resimcan sozluk tarihnot ayar simge yer_canli tema_yer buyuk ritim deyis hava hareket
  sahne_canli sahneoyna heybe
  oyun_veri oyun
  hikaye_parca oyuncu hikaye_oyna intro final himmet basarim mobil yatay tamekran calar giris avlu sonsahne levha anlar muzik hiz`.split(
  /\s+/,
);
// OYUNUN KURALLARI: kod/oyun/ içindeki parçalar bu sırayla tek bir { } içinde birleşir, 'oyun' adıyla pakete girer.
// Hepsi aynı durumu (S) paylaşır, bu yüzden bir parçadaki ad ötekilerde de görünür. Yeni parçayı buraya ekle
const OYUN =
  `temel guc etki kart_cek bolge yoldas yara_emin zar_saat diyar_gec agac hikaye yuru secim deyis_zar gorev_pazar
  ruya_don konak semah ipucu_yazi masa cizim tiklama onizleme bilgi dugmeler baglanti`.split(/\s+/);
// Sonra gelen öncekinin üstüne yazar. mobil.css yalnız telefonda iner, bu yüzden ayrı durur
const STIL = 'yazi temel gorunum menakib final basarim hareket heybe yenilik fasil calar hata miras levha'.split(' ');

// TEMALAR: her biri yalnız seçilince iner. Renkleri araclar/tema.js çevirir, elle yazılanlar stiller/<ad>.css içinde
const TEMA = ['tasbaski', 'kokboyasi', 'kilim', 'murakka'];

const oku = y =>
  y === 'kod/oyun.js'
    ? `{\n${OYUN.map(f => oku(`kod/oyun/${f}.js`)).join('')}}\n`
    : fs.readFileSync(path.join(KOK, y), 'utf8');
const imza = t => crypto.createHash('sha256').update(t).digest('hex').slice(0, 10);

function kur() {
  const esbuild = require('esbuild');
  const hata = [];
  const sikistir = (t, loader) =>
    esbuild.transformSync(t, { loader, minifyWhitespace: true, charset: 'utf8', legalComments: 'none' }).code;
  // Listede olmayan dosya unutulmuş demektir
  for (const [kl, L, ek] of [
    ['kod', KOD, '.js'],
    ['kod/oyun', OYUN, '.js'],
    ['stiller', [...STIL, 'mobil', ...TEMA], '.css'],
  ])
    for (const f of fs.readdirSync(path.join(KOK, kl)))
      if (f.endsWith(ek) && !L.includes(f.replace(ek, '')))
        hata.push(`${kl}/${f} paket listesinde yok (araclar/paketle.js)`);
  // Tam adıyla yazılan resim, ses ve yazı dosyaları yerinde mi. Adı kodda parça parça kurulanlar burada görünmez
  for (const [kl, L, ek] of [
    ['kod', KOD, '.js'],
    ['stiller', [...STIL, 'mobil'], '.css'],
  ])
    for (const f of L)
      for (const [, y] of oku(`${kl}/${f}${ek}`).matchAll(/((?:gorseller|sesler|yazilar)\/\w+\.\w+)/g))
        if (!fs.existsSync(path.join(KOK, y))) hata.push(`${kl}/${f}${ek}: ${y} bulunamadı`);
  // Aynı adı iki dosya birden kullanırsa birleştirme burada hata verir, oyuncuya gitmez
  // Oyunda yazan sürüm: site ve exe windows/surum.json'dan, apk android/surum.json'dan. Yalnız Android'e yama çıkınca apk
  // ileride olabilir; geride olması unutulmuş demektir
  const [surum, apk] = ['windows', 'android'].map(k => JSON.parse(oku(k + '/surum.json')).ad);
  if (surum.localeCompare(apk, 'en', { numeric: true }) > 0)
    hata.push(`Android sürümü geride: windows ${surum}, android ${apk}`);
  const js = [
    `window.AZ=false;window.SURUM='${surum}';window.SURUMAPK='${apk}';\n`,
    ...KOD.map(f => `/* ${f}.js */\n` + sikistir(oku(`kod/${f}.js`), 'js')),
  ].join(';');
  new vm.Script(js, { filename: 'paket/oyun.js' });
  const css = sikistir(STIL.map(f => oku(`stiller/${f}.css`)).join('\n'), 'css');
  const mobil = sikistir(oku('stiller/mobil.css'), 'css');
  const temalar = {};
  for (const t of TEMA) {
    const cevir = require('./tema.js')[t],
      c = L => sikistir(L.map(f => cevir(oku(`stiller/${f}.css`))).join('\n') + oku(`stiller/${t}.css`), 'css');
    temalar[`paket/${t}.css`] = c(STIL);
    // telefonda mobil.css de çevrilir; elle yazılanlar en sonda kalsın diye bir daha gelir
    temalar[`paket/${t}_mobil.css`] = c(['mobil']);
    for (const q of [`paket/${t}.css`, `paket/${t}_mobil.css`])
      for (const [, y] of temalar[q].matchAll(/((?:gorseller)\/\w+\.\w+)/g))
        if (!fs.existsSync(path.join(KOK, y))) hata.push(`${q}: ${y} bulunamadı`);
  }
  const tsurum = imza(Object.values(temalar).join(''));
  // Adın sonundaki imza dosya değişince değişir: tarayıcı eski parçayla yeni parçayı karıştırmaz
  const html = oku('index.html')
    .replace(/paket\/oyun\.js\?v=\w*/g, 'paket/oyun.js?v=' + imza(js))
    .replace(/paket\/oyun\.css\?v=\w*/g, 'paket/oyun.css?v=' + imza(css))
    .replace(/paket\/mobil\.css\?v=\w*/g, 'paket/mobil.css?v=' + imza(mobil))
    .replace(/TEMAV='\w*'/, `TEMAV='${tsurum}'`);
  return [
    { 'paket/oyun.js': js, 'paket/oyun.css': css, 'paket/mobil.css': mobil, ...temalar, 'index.html': html },
    hata,
  ];
}

if (require.main === module) {
  const [D, hata] = kur(),
    denetle = process.argv.includes('--denetle');
  fs.mkdirSync(path.join(KOK, 'paket'), { recursive: true });
  for (const y in D) {
    const eski = fs.existsSync(path.join(KOK, y)) ? oku(y) : '';
    if (eski === D[y]) continue;
    if (denetle) hata.push(`${y} güncel değil: npm run paket çalıştır`);
    else fs.writeFileSync(path.join(KOK, y), D[y]);
  }
  for (const h of hata) console.log('HATA', h);
  if (hata.length) process.exit(1);
  console.log(denetle ? 'Paket güncel' : 'Paket hazır');
}
module.exports = { KOD, STIL, OYUN, oku };
