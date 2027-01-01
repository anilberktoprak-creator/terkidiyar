// SEMAH: semah, zarlı ve ritimli
// SEMAH: ilk dönüş güvenli, sonrakiler Cezbe zarı ister. Durunca kazanç senin; düşersen kazanç gider, Kınanma ve Şüphe gelir
const SEMSOZ = [
    '',
    'Bir döndün. Yer hâlâ yerinde, sen de.',
    'İki döndün. Ağaçlar da dönmeye başladı.',
    'Üç döndün. Dönen sen misin, dünya mı, karıştı.',
    'Dört döndün. Dönen kalmadı, yalnız dönüş var.',
  ],
  SEMDUS = [
    'Ayağın yere, yer ayağına küstü. Düştün.',
    'Gök aşağı geldi, sen yukarı gittin, ortada buluşamadınız. Düştün.',
    'Bir an çok hafiftin. Sonra bütün ağırlığın birden geri geldi. Düştün.',
  ],
  SEMSON = 4,
  semHedef = () =>
    4 +
    3 * S.sem.n -
    (yarali('ses') ? 2 : 0) -
    Y('sema1') +
    (MIRAS.yamaVar(S, 'tuz') ? 1 : 0) -
    (kok2('ayici') && S.p ? 1 : 0),
  semDolu = () => S.h + S.sem.h >= 10,
  semYari = () => Y('semaA') || kural('konya'),
  // Düşünce ne olur: hem olan hem ekranda yazan hem önizleme buradan okur
  semDusus = () => (semYari() ? { k: 1, h: Math.ceil(S.sem.h / 2) } : { k: 1, s: 1 });
function dondur(n) {
  if (AZ) return;
  BUYUK.ac({ sure: (0.56 - 0.1 * n) * (3 + 2 * n) * 1000 + 350, ad: 'Semah, ' + n + '. dönüş' });
  const o = $('orta');
  o.classList.remove('don', 'dustu', 'hayvanca');
  void o.offsetWidth;
  o.style.setProperty('--dn', 0.56 - 0.1 * n + 's');
  o.style.setProperty('--dk', 3 + 2 * n);
  o.classList.add('don');
  KUKLA.is('sema', (0.56 - 0.1 * n) * (3 + 2 * n));
}
// RİTİM: zar yerine bendire uyulur. Cezbe, dinmeyen ses ve ağacın semah dalı payı genişletir, vecd bir vuruş daha bağışlar
function semahRitim() {
  if (S.f !== 'semah' || S.sem.n >= SEMSON || semDolu() || RITIM.acikMi()) return;
  const vecd = Y('sema5') && kez('vecd', 2),
    an = S.adim + S.kon;
  RITIM.oyna({
    tur: S.sem.n + 1,
    pay: Math.max(
      -0.02,
      guc('cezbe') * 0.009 +
        (yarali('ses') ? 0.03 : 0) +
        (Y('sema1') ? 0.015 : 0) -
        (MIRAS.yamaVar(S, 'tuz') ? 0.015 : 0) +
        (kok2('ayici') && S.p ? 0.015 : 0),
    ),
    af: vecd ? 2 : 1,
    bit(ok, v, t) {
      if (S.f !== 'semah' || S.adim + S.kon !== an) return BUYUK.kapat();
      const z = !ok
        ? `${t ? t + ' vuruş tuttun, sonra' : 'Daha ilk vuruşlarda'} ayağın dolandı.`
        : `${v} vuruşun ${t === v ? 'hepsini' : t + ' tanesini'} tuttun.`;
      if (vecd && v - t > 1) kezSay('vecd');
      if (ok) {
        const m = S.sem;
        m.z = z;
        m.n++;
        m.h++;
        kayit();
        ses('sema');
        ciz();
        dondur(m.n);
      } else semahDus(z);
    },
  });
}
function semahDon() {
  if (S.f !== 'semah' || S.sem.n >= SEMSON || semDolu()) return;
  const m = S.sem,
    g = guc('cezbe'),
    dd = semHedef();
  let a = zar(),
    b = zar(),
    v = '';
  if (zd(a) + zd(b) + g < dd && !cift(a, b) && Y('sema5') && kez('vecd', 2)) {
    kezSay('vecd');
    v = `Vecd geldi, ${a} ve ${b} silindi. `;
    a = zar();
    b = zar();
  }
  m.z = `${v}Zarlar ${a} ve ${b}, Cezbe ${g}. Toplam ${zd(a) + zd(b) + g}, gereken ${dd}.${harfNot(a, b)}`;
  if (zd(a) + zd(b) + g >= dd || cift(a, b)) {
    m.n++;
    m.h++;
    kayit();
    ses('sema');
    ciz();
    dondur(m.n);
    return;
  }
  semahDus(m.z);
}
function semahDus(z) {
  const m = S.sem;
  S.f = 'zar';
  const yari = semYari(),
    c = uygula(semDusus()),
    kala = ['pazar', 'kasaba', 'koy'].includes(KARELER[S.kon][1]);
  S.not =
    `${rast(SEMDUS)} ${kala ? 'Çarşıdan biri “esrik bu” dedi, öteki gidip anlattı.' : 'Yoldan geçen biri gördü, gördüğünü de büyüttü.'} ${z} ${yari ? (Y('semaA') ? 'Çark seni yarı yolda tuttu, Hâl kazancının yarısı kaldı' : 'Bu şehir düşeni de dönmüş sayar, Hâl kazancının yarısı kaldı') : 'Hâl kazancın gitti'}. ${sonucYaz(c)}`.trim();
  S.gun.unshift(adi(S.kon) + ': semahta düştün');
  ses('olmadi');
  isSonu();
  if (S.f === 'zar' && !AZ) {
    const o = $('orta');
    o.className = '';
    void o.offsetWidth;
    o.className = 'dustu';
    KUKLA.is('dustu');
    setTimeout(() => ses('dustu'), 320);
  }
}
// Semah yola bağlanır: üç dönüş yarayı yıkar, dört dönüş kalabalık yerde devirde bir yoldaş getirir
const semYol = () => S.y < 7 && ['pazar', 'kasaba', 'koy', 'tekke'].includes(KARELER[S.kon][1]) && kez('semy', 1);
function semahDur() {
  if (S.f !== 'semah') return;
  const m = S.sem;
  S.f = 'zar';
  const c = uygula({ h: m.h });
  S.not = `${['', 'Bir dönüp', 'İki dönüp', 'Üç dönüp', 'Dört dönüp'][m.n]} ayakta durdun. ${c.map(x => x[0]).join(', ') || 'Hâlin zaten doluydu'}.`;
  if (m.n > 2) {
    S.gun.unshift(`${adi(S.kon)}: ${m.n} dönüş semah`);
    S.sifa = S.adim;
    if (S.yara?.length) S.not += ' Üç dönüşten sonra yaran sızlamıyor: burada bedelsiz sarabilirsin.';
  }
  if (m.n > 3 && semYol()) {
    kezSay('semy');
    const y = uygula({ y: 1 });
    if (y.length) S.not += ` Seyredenlerden biri ardına düştü: ${y.map(x => x[0]).join(', ')}.`;
  }
  ses('tuttu');
  HATIRA.say('sema');
  isSonu();
}
