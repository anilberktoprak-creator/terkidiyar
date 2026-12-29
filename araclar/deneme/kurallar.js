// KURAL DENEMESİ: oyunu ekransız, kendi koduyla baştan sona oynatır. Takılan, hata veren, sayıları bozulan oyun arar.
// npm run dene:kural [kapı x derviş x tarz başına oyun sayısı, 2]
const { fork } = require('child_process'),
  os = require('os'),
  path = require('path');
const KOK = path.join(__dirname, '../..'),
  P = Math.min(4, os.cpus().length);

if (process.argv[2] === 'isci') {
  const [, , , p, n] = process.argv,
    M = require('./motor').yukle(KOK),
    { oyna, TARZ } = require('./oyuncu'),
    HATA = {},
    ozet = [];
  let i = 0;
  const dene = (ad, f) => {
    if (i++ % P !== +p) return;
    try {
      const r = f();
      if (r.takildi) throw Error('takıldı: ' + r.takildi);
      const S = M.SIM.S;
      for (const a of ['h', 'k', 's', 'r', 'y', 'kon', 'd'])
        if (!Number.isFinite(S[a])) throw Error('sayı bozuldu: ' + a);
      return r;
    } catch (e) {
      (HATA[(e.stack || e.message).split('\n').slice(0, 3).join(' | ').slice(0, 400)] ??= []).push(ad);
    }
  };
  for (const zor of [0, 1, 2])
    for (const tip of Object.keys(M.SIM.TIP))
      for (const tarz of Object.keys(TARZ))
        for (let k = 0; k < +n; k++) {
          const r = dene(`${zor} ${tip} ${tarz} ${k}`, () =>
            oyna(M, { tarz, tip, zor, tohum: 1000 * k + (i % 997) + 1 }),
          );
          if (r) ozet.push([zor, tarz, r.kazandi ? 1 : 0]);
        }
  require('./eski_kayitlar.json').forEach((k, n) =>
    dene('eski kayıt ' + n, () => oyna(M, { tohum: n + 1, basla: JSON.parse(k) })),
  );
  process.send({ HATA, ozet, uyari: M.uyari }, () => process.exit());
} else {
  const n = process.argv[2] || '2',
    HATA = {},
    ozet = [];
  let b = 0;
  for (let p = 0; p < P; p++) {
    let geldi = 0;
    fork(__filename, ['isci', p, n])
      .on('message', m => {
        geldi = 1;
        for (const k in m.HATA) (HATA[k] ??= []).push(...m.HATA[k]);
        ozet.push(...m.ozet);
      })
      .on('exit', () => {
        if (!geldi) HATA['işçi yarıda kapandı'] = [p];
        if (++b < P) return;
        for (const z of [0, 1, 2]) {
          const L = ozet.filter(o => o[0] === z && !['rastgele', 'acemi', 'atak', 'semahci'].includes(o[1]));
          if (L.length)
            console.log(
              ['Tarikat', 'Marifet', 'Hakikat'][z],
              `%${Math.round((100 * L.filter(o => o[2]).length) / L.length)} kazanç, ${L.length} oyun`,
            );
        }
        for (const k in HATA) console.log('HATA', HATA[k].length, 'kez:', k, '\n   ', HATA[k].slice(0, 5).join(', '));
        console.log(ozet.length, 'oyun bitti,', Object.keys(HATA).length, 'ayrı hata');
        process.exit(Object.keys(HATA).length ? 1 : 0);
      });
  }
}
