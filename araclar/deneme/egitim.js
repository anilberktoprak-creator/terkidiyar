// EĞİTİM DENEMESİ: yedi bölümü baştan sona oynar, gösterilen yere basar. Takılan, taşan, hata veren adımı söyler
// npm run dene:egitim -- [pc | tel | yat] [bölümler, örnek 1,4]
const { ac } = require('./sunucu'),
  path = require('path');
let pw;
try {
  pw = require('playwright');
} catch (e) {
  pw = require('playwright-core');
}
const [NE = 'pc', B = '1,2,3,4,5,6,7'] = process.argv.slice(2),
  EKRAN = {
    pc: { viewport: { width: 1366, height: 768 } },
    tel: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    yat: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
  }[NE];
let kotu = 0;
const hata = (...a) => (kotu++, console.log('HATA', NE, ...a));

async function oyna(b, u, no) {
  const c = await b.newContext(EKRAN),
    p = await c.newPage();
  let son = '',
    kez = 0;
  p.on('pageerror', e => hata(son, e.message));
  await p.route(/\.mp3/, r => r.abort());
  await p.addInitScript(() => {
    localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
    localStorage.terkidiyar_yatay = '1';
  });
  await p.goto(u);
  await p.waitForFunction(() => window.GIRIS && window.EGITIM);
  await p.waitForTimeout(1000);
  await p.evaluate(() => document.querySelector('[data-m=egitim]').click());
  await p.waitForTimeout(1000);
  await p.evaluate(i => document.querySelector(`.eg-bol [data-b="${i}"]`).click(), no - 1);
  const bas = Date.now();
  while (Date.now() - bas < 120000) {
    await p.waitForTimeout(150);
    const r = await p.evaluate(() => {
      const k = document.getElementById('egitim').classList;
      return {
        a: EGITIM.adimda(),
        bekle: k.contains('bekle') || RITIM.acikMi(),
        sahne: !!window.SONSAHNE?.acikMi(),
        kayit: localStorage.terkidiyar1,
      };
    });
    if (r.a === 'liste') break;
    if (r.kayit) return hata(r.a, 'eğitim oyuncunun kaydına yazdı');
    if (r.sahne) await p.mouse.click(200, 200);
    if (r.sahne || r.bekle) continue;
    if (r.a !== son) {
      son = r.a;
      kez = 0;
    }
    // ışık yerine kayarken ölçülmez
    if (kez === 4) {
      const g = await p.evaluate(() => {
        const u = document.querySelector('.eg-isik').getBoundingClientRect(),
          q = document.querySelector('.eg-kutu').getBoundingClientRect();
        return q.bottom > innerHeight + 1 || q.top < -1
          ? 'kutu ekrandan taşıyor'
          : !u.width && document.querySelector('#egitim.yap')
            ? 'gösterilecek yer yok'
            : '';
      });
      if (g) hata(son, g);
    }
    if (++kez < 6) continue;
    if (kez > 45)
      return hata(son, 'takıldı', await p.evaluate(() => document.getElementById('olay').innerText.slice(0, 300)));
    await p.evaluate(() => {
      const k = document.getElementById('egitim'),
        ileri = k.querySelector('.eg-ileri'),
        gor = q => [...document.querySelectorAll(q)].filter(e => !e.disabled && e.getClientRects().length);
      if (!ileri.hidden && !k.classList.contains('cekil')) return ileri.click();
      const D = gor('#deyis button');
      if (D.length) {
        const s = D.find(x => /^Söyle/.test(x.textContent.trim()));
        return (
          s ||
          D.find(x => x.getAttribute('aria-pressed') === 'false') ||
          D[(Math.random() * D.length) | 0]
        ).click();
      }
      const t = gor('#defterim [data-tak]')[0];
      if (t && EGITIM.adimda() === '4.8') return t.click();
      const u = document.querySelector('.eg-isik').getBoundingClientRect();
      gor('button,.kare.hedef')
        .filter(e => !e.closest('#egitim'))
        .find(e => {
          const r = e.getBoundingClientRect(),
            x = r.left + r.width / 2,
            y = r.top + r.height / 2,
            ust = document.elementsFromPoint(x, y).find(o => !o.closest('#egitim'));
          return x >= u.left && x <= u.right && y >= u.top && y <= u.bottom && e.contains(ust);
        })
        ?.click();
    });
  }
  const bitti = await p.evaluate(() => localStorage.terkidiyar_egitim_bolum || '');
  if (bitti !== `[${no - 1}]`) hata(no + '. bölüm bitmedi, son adım', son);
  else console.log(NE, no + '. bölüm bitti', ((Date.now() - bas) / 1000) | 0, 'sn');
  await c.close();
}
(async () => {
  const b = await pw.chromium.launch(process.env.KANAL ? { channel: process.env.KANAL } : {}),
    s = await ac(path.join(__dirname, '../..')),
    L = B.split(',').map(Number);
  await Promise.all(
    [0, 1, 2, 3].map(async () => {
      while (L.length) await oyna(b, s.u, L.shift());
    }),
  );
  process.exit(kotu ? 1 : 0);
})();
