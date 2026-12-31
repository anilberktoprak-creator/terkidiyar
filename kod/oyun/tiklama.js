// TIKLAMA: olay kutusundaki düğmeler
// kart açılırken sahneye ya da haritaya basmak da yazıyı tamamlar
$('orta').addEventListener('click', ev => {
  if (!ev.target.closest('button,a,summary,#olay')) $('olay').classList.add('hepsi');
});
$('olay').addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (!b) {
    if (!ev.target.closest('summary,label,input')) $('olay').classList.add('hepsi');
    return;
  }
  if (b.dataset.s) return SOZLUK_.ac(b.dataset.s);
  if (b.dataset.men) return MENAKIB.oku();
  if (b.dataset.sonIzle) return sonIzle();
  if (b.disabled || yuruyor) return;
  const d = b.dataset;
  if (d.i) basla_sec(+d.i, b);
  else if (d.e) eylem(d.e);
  else if (d.sm) d.sm === 'don' ? semahDon() : d.sm === 'ritim' ? semahRitim() : semahDur();
  else if (d.siz) izSal(d.siz);
  else if (d.byr) bayrakSor(d.byr);
  else if (d.k) insa(d.k);
  else if (d.isles) {
    S.isles = d.isles;
    ses('tik');
    ciz();
  } else if (d.yama) isleUygula(S.isles, d.yama);
  else if (d.emsec) {
    if (S.emBirak) return;
    const esya = d.emsec;
    if (
      MIRAS.emanetBirak({
        esya,
        yama: S.yama?.[esya] || '',
        ad: S.ad,
        tip: S.tip,
        yil: S.yil,
        sonad: SONLAR[S.son]?.[0] || '',
      })
    ) {
      S.emBirak = esya;
      kayit();
      ses('tuttu');
      ciz();
    }
  } else if (d.al) tezgahAl(d.al);
  else if (d.gb) gorevAc(d.gb, d.g);
  else if (d.har) anadoluAc(acikDiyar().find(i => !S.gez.includes(i)) || acikDiyar()[0]);
  else if (d.a === 'basla') {
    S.ad = $('ad').value.trim() || 'Üryan Abdal';
    S.gun = ['Çehar darb oldun, zaviyeden çıktın.'];
    yolaCik();
    gecis(() => {
      ciz(1);
      ses('kart');
    });
  } else if (d.a === 'yuru') at();
  else if (d.a === 'insayok') {
    S.f = 'zar';
    kayit();
    gecis(() => ciz(1));
  } else if (d.y) yuru(+d.y);
  else if (d.a === 'nef' || d.a === 'nefyok') {
    S.nef = d.a === 'nef' ? 1 : 0;
    ciz(1);
  } else if (d.a === 'tay' || d.a === 'tayyok') {
    S.tay = d.a === 'tay' ? 1 : 0;
    ciz(1);
  } else if (d.a === 'geri') geriSar();
  else if (d.agac) agacAc();
  else if (d.a === 'don') donDeg(d.t);
  else if (d.kap) kapiSec(d.kap);
  else if (d.a === 'devam' && vedaVar()) vedaAc();
  else if (d.a === 'devam') {
    const es = KARTLAR.esrar.some(k => k.id === S.kart);
    S.f = 'zar';
    if (HATIRA.zindan() || SARAY.ilerle(S));
    else if (bitti()) {
      S.ruya = null;
    } else if (S.ruya) {
      dusDevam();
      gecis(() => {
        ciz(1);
        ses('pir');
      });
      return;
    } else if (es && uykuVar()) return uyu();
    else if (S.sira.length) {
      let id;
      while ((id = S.sira.shift()) && (!HEPSI[id] || (HEPSI[id].dost && !dostum(HEPSI[id].dost))));
      if (id) {
        S.kart = id;
        S.f = 'kart';
        gordum(id);
      }
    } else if (!asil && acildi('mulk') && HATIRA.niyetVakti()) {
      S.kart = 'niyet';
      S.f = 'kart';
      gordum('niyet');
    }
    ozDus();
    FASIL.dus();
    gecis(() => {
      ciz(1);
      ses(S.f !== 'kart' ? 'kart' : S.ruya ? 'dus' : /^isyan/.test(S.kart) ? 'nefir' : 'kart');
    });
  } else if (d.a === 'yeni') gecis(sifir);
});
