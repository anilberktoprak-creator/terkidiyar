// Kurulum dosyasını gerçek Windows'ta dener: kurar, açar, tam ekran yapar, kaydeder, kapatıp sürdürür, kaldırır.
// Yalnız GitHub'daki "Windows denetimi" için. Kullanımı: node windows/dene.js <kurulum.exe> <resim klasörü>
const { chromium } = require('playwright-core'),
  { spawn, spawnSync } = require('child_process'),
  { createHash } = require('crypto'),
  assert = require('assert'),
  fs = require('fs'),
  path = require('path');
const kurulum = path.resolve(process.argv[2]),
  resim = path.resolve(process.argv[3]),
  yer = path.join(process.env.LOCALAPPDATA, 'Programs', 'Celalname'),
  exe = path.join(yer, 'Celalname.exe'),
  bekle = n => new Promise(r => setTimeout(r, n));
const sor = k => spawnSync('powershell', ['-NoProfile', '-Command', k], { encoding: 'utf8' }).stdout.trim();
const kisayol = () => [
  path.join(sor("[Environment]::GetFolderPath('Desktop')"), 'Celâlname.lnk'),
  path.join(sor("[Environment]::GetFolderPath('Programs')"), 'Celâlname.lnk'),
];
async function ac() {
  const s = spawn(exe, ['--remote-debugging-port=9333'], { stdio: 'inherit' }),
    bitti = new Promise(r => s.on('exit', r));
  for (let i = 0; i < 60; i++) {
    await bekle(1000);
    const b = await chromium.connectOverCDP('http://127.0.0.1:9333').catch(() => null),
      p = b?.contexts()[0].pages()[0];
    if (!p) continue;
    await p.waitForFunction(() => document.readyState === 'complete' && window.OYUN && window.MENAKIB);
    await bekle(2500);
    return { p, bitti };
  }
  throw Error('Oyun açılmadı');
}
const bas = (p, s) => p.evaluate(s => document.querySelector(s).click(), s).then(() => bekle(700));
async function kapat(o) {
  if (!(await o.p.$('[data-m=cikis]'))) await bas(o.p, '[data-m=ana]');
  await bas(o.p, '[data-m=cikis]');
  await o.p.screenshot({ path: path.join(resim, 'cikis.png') });
  await o.p.evaluate(() => document.querySelector('[data-kabuk]').click()).catch(() => {});
  assert.equal(await Promise.race([o.bitti, bekle(15000).then(() => 'kapanmadı')]), 0);
}
(async () => {
  fs.mkdirSync(resim, { recursive: true });
  const t = Date.now();
  assert.equal(spawnSync(kurulum, ['/S']).status, 0);
  console.log('kurulum sn', (Date.now() - t) / 1000);
  for (const f of kisayol()) assert(fs.existsSync(f), f);
  for (const f of ['Celalname.exe', 'resources/app.asar'])
    console.log(
      f,
      createHash('sha256')
        .update(fs.readFileSync(path.join(yer, f)))
        .digest('hex'),
    );

  let o = await ac();
  const hata = [];
  o.p.on('pageerror', e => hata.push(String(e)));
  o.p.on('console', m => m.type() === 'error' && hata.push(m.text()));
  // İlk açılışta önce tema seçimi, sonra hikâye gelir
  await o.p.screenshot({ path: path.join(resim, 'tema.png') });
  await bas(o.p, '[data-m=ilkdevam]');
  await o.p.screenshot({ path: path.join(resim, 'hikaye.png') });
  if (await o.p.evaluate(() => !document.getElementById('intro').hidden)) await bas(o.p, '#i-atla');
  await bekle(1500);
  await o.p.screenshot({ path: path.join(resim, 'menu.png') });
  // Yeni sürüm haberi: kurulu oyun sitedeki numarayı okuyabilmeli
  const cek = u => o.p.evaluate(u => fetch(u, { mode: 'cors' }).then(r => r.json()).then(j => j.ad, () => 'okunmadı'), u).catch(() => 'yok');
  assert.match(await cek('https://zebercet60.github.io/celalname/windows/surum.json'), /^\d+\.\d+\.\d+$/);
  await o.p.click('#g-tam');
  await bekle(1500);
  assert(await o.p.evaluate(() => !!document.fullscreenElement && innerHeight === screen.height), 'tam ekran');
  await o.p.click('#g-tam');
  await bekle(1000);
  await bas(o.p, '[data-m=yeni]');
  await o.p.waitForTimeout(2500);
  await o.p.screenshot({ path: path.join(resim, 'yeni.png') });
  // Bir kayıt, tarayıcıdan indirilen dosyayla aynı yoldan içeri alınır
  const f = path.join(resim, 'kayit.json');
  fs.copyFileSync(path.join(__dirname, 'ornek-kayit.json'), f);
  await bas(o.p, '#menu');
  await bekle(1000);
  await bas(o.p, '[data-m=yukle]');
  await o.p.setInputFiles('#a-dosya', f);
  await bekle(1000);
  await bas(o.p, '[data-m=dosyaac]');
  await bekle(3000);
  await o.p.screenshot({ path: path.join(resim, 'oyun.png') });
  const once = await o.p.evaluate(() => [OYUN.durum().ad, OYUN.durum().f, OYUN.durum().d]);
  console.log('açılan kayıt', once);
  assert.equal(once[1], 'yol');
  await bas(o.p, '#menu');
  await bekle(1200);
  await kapat(o);
  assert.deepEqual(hata, []);

  // Üstüne yeniden kurmak kaydı silmez
  assert.equal(spawnSync(kurulum, ['/S']).status, 0);
  o = await ac();
  assert.deepEqual(await o.p.evaluate(() => [OYUN.durum().ad, OYUN.durum().f, OYUN.durum().d]), once);
  await kapat(o);

  spawnSync(path.join(yer, 'Kaldir.exe'), ['/S']);
  for (let i = 0; i < 30 && fs.existsSync(yer); i++) await bekle(1000);
  assert(!fs.existsSync(yer), 'kaldırma');
  for (const f of kisayol()) assert(!fs.existsSync(f), f);
  assert(fs.existsSync(path.join(process.env.APPDATA, 'Celalname', 'Local Storage')), 'kayıtlar silinmiş');
  console.log('HEPSİ TAMAM');
  process.exit(0);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
