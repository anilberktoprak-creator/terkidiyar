// EKRAN DENEMESİ: oyunu gerçek tarayıcıda açar.
// 1) her kartı açar, her seçeneğe basar  2) eski kayıtlardan rastgele oynar  3) bilerek hata çıkarır, hata penceresi geliyor mu bakar; geri tuşunu dener
// TEMA=tasbaski ile aynı denemeler o temada yapılır
// npm run dene:ekran -- [hepsi | kart 1/3 | rastgele 40 | hata]. Parçalar ayrı ayrı çalışabilir. Tarayıcı: playwright ya da playwright-core kurulu olmalı
const path = require('path'),
  KOK = path.join(__dirname, '../..'),
  ESKI = require('./eski_kayitlar.json');
let pw;
try {
  pw = require('playwright');
} catch (e) {
  pw = require('playwright-core');
}
const [NE = 'hepsi', EK = ''] = process.argv.slice(2),
  [PAY, KAC] = NE === 'kart' && EK ? EK.split('/').map(Number) : [1, 1],
  SN = +(NE === 'rastgele' && EK) || 40,
  P = 4,
  TEMA = process.env.TEMA || '',
  HATA = {},
  T = { kart: 0, secim: 0, oyun: 0, adim: 0 };
const hata = (m, y) => (HATA[m.slice(0, 260)] ??= []).push(y);

async function sayfa(c, ilk, yer) {
  const p = await c.newPage();
  await p.route(/\.mp3/, r => r.abort());
  p.on('pageerror', e => hata(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '), yer()));
  await p.addInitScript(ilk[0], ilk[1]);
  return p;
}
// Sayfa hazır olunca örtüler kaldırılır, kartlar doğrudan açılır
const hazir = p =>
  p
    .waitForFunction(() => window.GIRIS && window.OYUN)
    .then(() =>
      p.evaluate(() => {
        for (const e of document.querySelectorAll('#giris,#intro')) e.hidden = true;
        for (const e of document.querySelectorAll('header,main,#alt')) e.inert = false;
      }),
    );
const TIPLER = ['meczup', 'gazi', 'hurufi', 'sair', 'nefirci', 'baci', 'ayici'];

async function kartlar(c, u, w) {
  let su = '';
  const p = await sayfa(
    c,
    [
      tema => {
        localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
        localStorage.terkidiyar_ayar = JSON.stringify({ canli: false, tema });
      },
      TEMA,
    ],
    () => su,
  );
  await p.goto(u);
  await hazir(p);
  const ids = await p.evaluate(() => {
    const o = new Set();
    for (const L of Object.values(KARTLAR)) if (Array.isArray(L)) for (const k of L) if (k?.id) o.add(k.id);
    return [...o].filter(i => OYUN.bilgi(i) && i !== 'son');
  });
  for (let q = w * KAC + PAY - 1; q < ids.length; q += P * KAC) {
    const id = (su = ids[q]);
    T.kart++;
    const r = await p.evaluate(
      ([id, tip]) => {
        const kr = OYUN.bilgi(id),
          bol = Object.keys(BOLGE).find(b => kr.bol === b || id.includes(b)) || 'tokat',
          st = {
            f: 'kart',
            kart: id,
            ad: 'Üryan',
            tip: kr.tip || tip,
            h: 5,
            k: 4,
            s: 3,
            r: 6,
            y: 5,
            g: 12,
            t: 12,
            o: 14,
            d: 2,
            kon: 9,
            adim: 60,
            hep: 1,
            bol,
            gez: ['tokat', 'sivas'],
            yil: 1520,
            dost: [
              { id: 'durmus', b: 5 },
              { id: 'gulbahar', b: 4 },
              { id: 'mirza', b: 4 },
            ],
            yd: 1,
            mz: { A: 6, K: 6, T: 6, D: 6, C: 1 },
            diz: [0, 3, 9, 17, 22, 33],
            gv: { al: {}, bit: [], dus: 0 },
            zn: kr.zn ? { kom: 1, eg: 1 } : null,
            sry: kr.sry ? { b: 0 } : null,
            ruya: kr.dus ? { n: 0, kap: [] } : null,
            zrl: 1,
          },
          O = document.getElementById('olay'),
          out = [];
        OYUN.yukle(structuredClone(st));
        const m = O.innerText.match(/.{0,40}(undefined|NaN|\[object|\{\w+\}).{0,40}/);
        if (m) out.push('metin bozuk: ' + m[0]);
        if (document.documentElement.scrollWidth > innerWidth + 2) out.push('ekran yana taşıyor');
        const D = [...O.querySelectorAll('[data-i]')];
        if (!D.length) out.push('kartın seçeneği yok');
        else if (D.every(b => b.disabled)) out.push('bütün seçenekler kapalı');
        return { out, st, sec: D.filter(b => !b.disabled).map(b => b.dataset.i) };
      },
      [id, TIPLER[q % 7]],
    );
    for (const o of r.out) hata(o, id);
    for (const i of r.sec) {
      T.secim++;
      const s = await p.evaluate(
        async ([st, i]) => {
          for (const w of document.querySelectorAll('.fspen')) w.remove();
          OYUN.yukle(st);
          window.AZ = true;
          document.querySelector(`#olay [data-i="${i}"]`)?.click();
          for (let t = 0; t < 60; t++) {
            if ([...document.querySelectorAll('.fspen,#deyis')].some(e => e.getClientRects().length)) return 'pencere';
            if (OYUN.durum().f !== 'kart') break;
            await new Promise(r => setTimeout(r, 5));
          }
          const S = OYUN.durum();
          if (S.f === 'kart') return 'sonuç gelmedi';
          if (S.f !== 'sonuc') return '';
          const O = document.getElementById('olay'),
            m = O.innerText.match(/.{0,40}(undefined|NaN|\[object|\{\w+\}).{0,40}/);
          if (m) return 'sonucun metni bozuk: ' + m[0];
          const d = O.querySelector('[data-a=devam]');
          if (!d) return 'devam düğmesi yok';
          d.click();
          return ['h', 'k', 's', 'r', 'y'].some(a => !Number.isFinite(OYUN.durum()[a])) ? 'sayı bozuldu' : '';
        },
        [r.st, i],
      );
      if (s === 'pencere') {
        await p.reload();
        await hazir(p);
      } else if (s) hata(s, id + ':' + i);
    }
  }
  await p.close();
}

async function rastgele(c, u, w) {
  const bitis = Date.now() + SN * 1000;
  for (let g = 0; Date.now() < bitis; g++) {
    T.oyun++;
    let su = 'rastgele';
    const p = await sayfa(
      c,
      [
        ([k, canli, tema]) => {
          localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
          localStorage.terkidiyar1 ??= k;
          localStorage.terkidiyar_ayar = JSON.stringify({ canli, tema });
        },
        // yarısı hareketler kapalı oynar, daha çok adım atar
        [ESKI[(w * 9 + g * 5) % ESKI.length], w % 2 === 0, TEMA],
      ],
      () => su,
    );
    await p.goto(u);
    await p.waitForFunction(() => window.GIRIS);
    await p.waitForTimeout(500);
    await p.evaluate(() => document.querySelector('[data-m=devam]')?.click());
    let bos = 0;
    while (Date.now() < bitis) {
      const r = await p.evaluate(() => {
        const S = OYUN.durum(),
          v = q => [...document.querySelectorAll(q)].filter(b => !b.disabled && b.getClientRects().length),
          rs = L => L[(Math.random() * L.length) | 0],
          su = S.f + ' ' + S.kart + ' ' + S.bol;
        if (window.HATA.acikMi()) return { su, hata: 1 };
        if (S.f === 'son') return { su, son: 1 };
        // Deneme erken bitmesin diye karnı tok, izi kapalı tutulur
        if (S.r < 4) S.r = 6;
        if (S.s > 6) S.s = 3;
        if (document.body.classList.contains('gecilir')) return (document.querySelector('main').click(), { su });
        for (const q of ['[role=dialog]', '.fspen', '#an', '#ritim', '#deyis']) {
          const L = v(q + ' button');
          if (!L.length) continue;
          const b = rs(L),
            tema = b.dataset.tema !== undefined && b.dataset.tema !== (window.TEMA || '');
          // Tema seçilince sayfa baştan açılır: eski sayfa işaretlenir, yenisi beklenir
          if (tema) window.eskiSayfa = 1;
          b.click();
          return { su, tema };
        }
        const L = v('#olay button');
        if (!L.length || OYUN.egit.mesgul()) return { su, bos: 1 };
        const b = rs(L);
        // çift basış: iki kez sayılmamalı
        b.click();
        b.click();
        return { su, oldu: 1 };
      });
      su = r.su;
      if (r.tema) await p.waitForFunction(() => !window.eskiSayfa && window.GIRIS && window.OYUN);
      if (r.hata) hata('oyun sırasında hata penceresi açıldı', su);
      if (process.env.IZ && (r.son || r.hata)) console.log(w, g, su);
      if (r.son || r.hata) break;
      if (r.oldu) T.adim++;
      if (!r.bos) bos = 0;
      else if (++bos > 100) {
        hata('oyun takıldı', su);
        break;
      }
      await p.waitForTimeout(60 + Math.random() * 200);
    }
    await p.close();
  }
}

// Bilerek hata: pencere gelmeli, "sürdür" oyunu kaldığı yerden açmalı
async function bozuk(b, u) {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 } }),
    p = await c.newPage();
  await p.route(/\.mp3/, r => r.abort());
  await p.addInitScript(k => {
    localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
    localStorage.terkidiyar1 ??= k;
  }, ESKI[7]);
  await p.goto(u);
  await p.waitForFunction(() => window.GIRIS);
  await p.evaluate(() => document.querySelector('[data-m=devam]').click());
  await p.waitForTimeout(1200);
  const once = await p.evaluate(() => OYUN.durum().adim);
  await p.evaluate(() =>
    Object.defineProperty(OYUN.durum(), 'gun', {
      get() {
        throw Error('deneme hatası');
      },
    }),
  );
  for (let i = 0; i < 12 && !(await p.$('#hata')); i++) {
    await p.evaluate(() => {
      const L = [...document.querySelectorAll('#olay button')].filter(b => !b.disabled);
      L[0]?.click();
    });
    await p.waitForTimeout(600);
  }
  if (!(await p.$('#hata'))) return hata('hata penceresi açılmadı', 'bozuk');
  if (process.env.RESIM) await p.screenshot({ path: process.env.RESIM });
  await Promise.all([p.waitForNavigation(), p.click('#hata [data-h=devam]')]);
  await p.waitForFunction(() => window.GIRIS);
  await p.waitForTimeout(1500);
  const s = await p.evaluate(() => [
    OYUN.durum().adim,
    document.getElementById('giris').hidden,
    !!document.querySelector('#hata'),
    [...document.querySelectorAll('#olay button')].some(b => !b.disabled),
  ]);
  if (Math.abs(s[0] - once) > 1 || !s[1] || s[2] || !s[3])
    hata('hatadan sonra oyun sürmedi ' + JSON.stringify([once, s]), 'bozuk');
  await c.close();
}

// Android geri tuşu: açık pencereyi kapatmalı, ana menüde false dönmeli (uygulama arkaya geçer)
async function geri(b, u) {
  const c = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true }),
    p = await c.newPage();
  await p.route(/\.mp3/, r => r.abort());
  await p.addInitScript(() => {
    localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
    window.CELAL_APP = { yon() {}, kapat() {}, kaydet() {} };
  });
  await p.goto(u);
  await p.waitForFunction(() => window.GIRIS);
  await p.waitForTimeout(800);
  const L = await p.evaluate(async () => {
    const out = [],
      bas = () => {
        try {
          return UYGULAMA.geri();
        } catch (e) {
          return e.message;
        }
      };
    if (bas() !== false) out.push('ana menüde false dönmedi');
    for (const [ad, ac, acik] of [
      ['müzik', () => CALAR.ac(), () => CALAR.acikMi()],
      ['sözlük', () => SOZLUK_.ac(), () => SOZLUK_.acikMi()],
      ['ayarlar', () => document.querySelector('[data-m=ayar]').click(), () => !!document.getElementById('a-muzik')],
    ]) {
      ac();
      const r = bas();
      await new Promise(r => setTimeout(r, 600));
      if (r !== true || acik()) out.push(ad + ' kapanmadı: ' + r);
    }
    return out;
  });
  for (const m of L) hata('geri tuşu: ' + m, 'geri');
  await c.close();
}

// Kayıt yazılamıyor: oyun sürmeli, uyarı bir kez gelmeli, dosya içinden inmeli ve süren oyunu taşımalı
async function kayitsiz(b, u) {
  const c = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true }),
    p = await c.newPage();
  await p.route(/\.mp3/, r => r.abort());
  await p.addInitScript(k => {
    localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2';
    localStorage.terkidiyar1 ??= k;
    const asil = Storage.prototype.setItem;
    Storage.prototype.setItem = function (...a) {
      if (window.DOLU) throw new DOMException('dolu', 'QuotaExceededError');
      return asil.apply(this, a);
    };
  }, ESKI[7]);
  await p.goto(u);
  await p.waitForFunction(() => window.GIRIS);
  await p.evaluate(() => document.querySelector('[data-m=devam]').click());
  await p.waitForTimeout(1200);
  const kaydet = async dolu => {
    await p.evaluate(d => ((window.DOLU = d), OYUN.kaydet()), dolu);
    await p.waitForTimeout(1300);
    return !!(await p.$('#hata'));
  };
  if (await kaydet(false)) hata('kayıt yazılırken uyarı çıktı', 'kayitsiz');
  if (!(await kaydet(true))) hata('kayıt yazılamadı, uyarı gelmedi', 'kayitsiz');
  else {
    if (process.env.RESIM) await p.screenshot({ path: process.env.RESIM + '.kayitsiz.png' });
    const [d] = await Promise.all([
        p.waitForEvent('download', { timeout: 5000 }).catch(() => null),
        p.click('#hata [data-h=indir]'),
      ]),
      q = d && JSON.parse(require('fs').readFileSync(await d.path(), 'utf8'));
    if (!q || q.oyun?.adim !== (await p.evaluate(() => OYUN.durum().adim)))
      hata('uyarıdaki dosya süren oyunu taşımıyor', 'kayitsiz');
    await p.keyboard.press('Escape');
    if (await p.$('#hata')) hata('uyarı kapanmadı', 'kayitsiz');
    if (await kaydet(true)) hata('uyarı ikinci kez geldi', 'kayitsiz');
    if ((await kaydet(false)) || !(await kaydet(true))) hata('kayıt düzelip bozulunca uyarı gelmedi', 'kayitsiz');
  }
  await c.close();
}

// Okunmayan kayıt: uyarı gelmeli, son sağlam adım açılmalı. O da yoksa ana menü açılmalı. Sağlam kayıtta ve ilk gelişte uyarı çıkmamalı
async function okunmayan(b, u, ne) {
  const c = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true }),
    p = await c.newPage(),
    kotu = m => hata(m, 'okunmayan ' + ne),
    ac = async () => {
      await p.waitForFunction(() => window.GIRIS && document.readyState === 'complete');
      await p.waitForTimeout(1200);
      return !!(await p.$('#hata'));
    };
  await p.route(/\.mp3/, r => r.abort());
  await p.addInitScript(() => (localStorage.terkidiyar_intro = localStorage.terkidiyar_temasoruldu = '2'));
  await p.goto(u);
  if (await ac()) kotu('ilk gelişte uyarı çıktı');
  await p.evaluate(k => (localStorage.terkidiyar1 = k), ESKI[7]);
  await p.reload();
  if (await ac()) kotu('sağlam kayıtta uyarı çıktı');
  const adim = await p.evaluate(ne => {
    const a = OYUN.durum().adim;
    localStorage.terkidiyar1 = localStorage.terkidiyar1.slice(0, 700);
    if (ne === 'yok') localStorage.removeItem('terkidiyar_saglam');
    return a;
  }, ne);
  await p.reload();
  if (!(await ac())) kotu('kayıt bozuk, uyarı gelmedi');
  else {
    if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}.okunmayan.${ne}.png` });
    if (ne === 'var') {
      await Promise.all([p.waitForNavigation(), p.click('#hata [data-h=sagdon]')]);
      const uy = await ac(),
        s = await p.evaluate(() => [OYUN.durum().adim, document.getElementById('giris').hidden]);
      if (uy || s[0] !== adim || !s[1]) kotu('son sağlam adım açılmadı ' + JSON.stringify([uy, adim, s]));
    } else {
      if (await p.$('#hata [data-h=sagdon]')) kotu('olmayan adım önerildi');
      await p.click('#hata [data-h=kapat]');
      const s = await p.evaluate(() => [!!document.querySelector('#hata'), document.getElementById('giris').hidden]);
      if (s[0] || s[1]) kotu('ana menüye geçilmedi');
    }
    if ((await p.evaluate(() => localStorage.terkidiyar_okunmayan?.length)) !== 700) kotu('bozuk metin saklanmadı');
  }
  await c.close();
}

// Oyunu ilk açan önce temaları görür: seçince ekran o görünüşle gelir ve hikâye doğrudan başlar, bir daha sorulmaz
async function ilkAcilis(b, u) {
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }),
    p = await c.newPage(),
    kotu = m => hata(m, 'ilk açılış');
  await p.route(/\.mp3/, r => r.abort());
  await p.goto(u);
  await p.waitForFunction(() => window.GIRIS);
  if (!(await p.$('.ilktema'))) kotu('tema seçimi gelmedi');
  else {
    await Promise.all([p.waitForNavigation(), p.click('[data-tema=kilim]')]);
    await p.waitForFunction(() => window.GIRIS);
    if ((await p.evaluate(() => window.TEMA)) !== 'kilim') kotu('seçilen tema açılmadı');
    if (await p.$('.ilktema')) kotu('tema seçimi kapanmadı');
    if (!(await p.evaluate(() => INTRO.acikMi()))) kotu('hikâye başlamadı');
    await p.reload();
    await p.waitForFunction(() => window.GIRIS);
    if ((await p.$('.ilktema')) || !(await p.evaluate(() => INTRO.acikMi()))) kotu('tema ikinci kez soruldu');
  }
  await c.close();
}

// Eski oyuncu: süren oyunu ve kaydı var, tema hiç sorulmamış. Bir kez görür, seçince hikâye başlamaz, oyunu yerinde durur
async function eskiOyuncu(b, u) {
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }),
    p = await c.newPage(),
    kotu = m => hata(m, 'eski oyuncu'),
    hal = () => p.evaluate(() => JSON.stringify([OYUN.durum().ad, OYUN.durum().adim, OYUN.durum().d]));
  await p.route(/\.mp3/, r => r.abort());
  await p.goto(u);
  await p.evaluate(k => {
    localStorage.clear();
    localStorage.terkidiyar_intro = '2';
    localStorage.terkidiyar1 = localStorage.terkidiyar_kayit1 = k;
  }, ESKI[7]);
  await p.reload();
  await p.waitForFunction(() => window.GIRIS);
  const once = await hal();
  if (!(await p.$('.ilktema'))) kotu('tema seçimi gelmedi');
  else {
    await Promise.all([p.waitForNavigation(), p.click('[data-tema=murakka]')]);
    await p.waitForFunction(() => window.GIRIS);
    if ((await p.evaluate(() => window.TEMA)) !== 'murakka') kotu('seçilen tema açılmadı');
    if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}.eski.png` });
    if (await p.$('.ilktema')) kotu('tema seçimi kapanmadı');
    if (await p.evaluate(() => INTRO.acikMi())) kotu('hikâye baştan başladı');
    if (!(await p.$('[data-m=devam]'))) kotu('süren oyun görünmüyor');
    if ((await hal()) !== once) kotu('süren oyun değişti');
    if (!(await p.evaluate(() => localStorage.terkidiyar_kayit1))) kotu('kayıt silindi');
    await p.reload();
    await p.waitForFunction(() => window.GIRIS);
    if (await p.$('.ilktema')) kotu('tema ikinci kez soruldu');
    await p.click('[data-m=devam]');
    await p.waitForTimeout(1500);
    if (!(await p.evaluate(() => document.getElementById('giris').hidden))) kotu('oyun sürmedi');
  }
  await c.close();
}

(async () => {
  const s = await require('./sunucu').ac(KOK),
    b = await pw.chromium.launch(process.env.KANAL ? { channel: process.env.KANAL } : {}),
    yeni = () => b.newContext({ viewport: { width: 1366, height: 768 } });
  const is = ad => NE === 'hepsi' || NE === ad;
  if (is('hata')) {
    await Promise.all([bozuk(b, s.u), geri(b, s.u), kayitsiz(b, s.u), ilkAcilis(b, s.u), eskiOyuncu(b, s.u)]);
    await Promise.all(['var', 'yok'].map(ne => okunmayan(b, s.u, ne)));
  }
  if (is('kart')) await Promise.all([...Array(P)].map(async (_, w) => kartlar(await yeni(), s.u, w)));
  if (is('rastgele')) await Promise.all([...Array(P)].map(async (_, w) => rastgele(await yeni(), s.u, w)));
  for (const y of s.eksik) hata('dosya bulunamadı: ' + y, '');
  console.log(`${T.kart} kart, ${T.secim} seçim, ${T.oyun} rastgele oyun, ${T.adim} adım`);
  for (const k in HATA) console.log('HATA', HATA[k].length, 'kez:', k, '\n   ', HATA[k].slice(0, 6).join(', '));
  console.log(Object.keys(HATA).length, 'ayrı hata');
  await b.close();
  process.exit(Object.keys(HATA).length ? 1 : 0);
})();
