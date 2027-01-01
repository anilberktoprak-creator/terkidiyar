// IPUCU YAZI: ipuçları, muhatabın sözü, etkilerin yazıya dökülmesi
// İPUCU: her kural ilk kez karşına çıkınca bir kere anlatılır
const IPUCU = [
  [
    'bey',
    () => S.f === 'kart' && S.mulk[S.kon] === 'bey' && HEPSI[S.kart].id.startsWith('m_'),
    'Bu toprak beyin olmuş, can. Devlet burayı mezatta ona sattı, geçen bac öder. Köylüyle birlik olursan burayı geri alabilir, ortak yer yapabilirsin.',
  ],
  [
    'kim',
    () => S.f === 'kart' && S.iz[HEPSI[S.kart].kim],
    'Bu kişi seni tanıyor. Geçen sefer ne yaptıysan ona göre davranır. Dostun olan işini kolaylaştırır, aynı numarayı ise ikinci kez yutmaz. Eline, beline, diline sahip ol.',
  ],
  [
    'konak',
    () => S.f === 'zar' && S.kon,
    'Her konakta iki iş yapabilirsin. Dilenirsen Rızık gelir, semah dönersen Hâl. Halka karışırsan buranın gönlünü kazanırsın, işin kolaylaşır. Emeğin zayi olmaya.',
  ],
  [
    'rutbe',
    () => S.f === 'kart' && HEPSI[S.kart].esik,
    'Bir yolda epey yürüdün, rütbe kapıda. Pirin himmeti üstüne ola. Alırsan yeni bir güç ve onunla gelen bir yük senin olur. Geri çevirmek de bir yoldur, melamet bunu sever.',
  ],
  [
    'mezat',
    () => S.f === 'sonuc' && S.sonuc.c?.some(c => /^Mezatta/.test(c[0])),
    'Her devirde devlet iki yeri daha mezata çıkarır, bey alır. Tahtada kırmızı bayrak dikilir. Bey altı yere varırsa bac ikiye çıkar.',
  ],
  [
    'emin',
    () => S.f === 'zar' && !!S.emin,
    'Atlı emin yola çıktı, şerri defola. Haritada kırmızı halkalı yere gidiyor, varınca orayı beye verecek. Ondan önce oraya bir yapı kurarsan yön değiştirir. Emin’le aynı durağa düşme, Şüphe çeker.',
  ],
  [
    'izci',
    () => S.f === 'zar' && !!S.izci,
    'Tutmayan işin iz bıraktı, fenerli hafiye peşinde. Üzülme, Hızır darda kalanın yoldaşıdır. Birkaç yürüyüş sonra yetişir. Ortak bir yerde konaklarsan köylü izini süpürür.',
  ],
  [
    'soylenti',
    () => S.f === 'soylenti',
    'Yalan günahtır yavrum, ama zalimi yanlış köye yollamak sevaptan sayılır. Söylenti nereye giderse sen öbür yana yürü. Tutmazsa sesin sahibini bulurlar.',
  ],
  [
    'esya',
    () => S.f === 'zar' && S.e.length > S.tk.length,
    'Heybende takmadığın bir eşya var. Künyedeki eşya şeridine basarsan üstünü başını değiştirirsin. Yalnız taktığın işe yarar.',
  ],
  [
    'icazet',
    () => S.f === 'zar' && S.gez.length === 1 && acikDiyar().length > 0,
    'Yol açıldı, Hızır kılavuzun ola. Haritanın köşesindeki Anadolu düğmesine bas, yeni diyarı seç. Yola yalnız geçitten ya da zaviyeden çıkılır. Eşyan, yoldaşın, rütben seninle gelir.',
  ],
  [
    'gorev',
    () => S.f === 'zar' && S.kon && gorevler(S.kon).some(q => q[0] === 'al'),
    'Haritada ünlem olan durakta birinin derdi vardır. Dinle can, dinlemek hakkından yemez. Elinde en çok üç iş taşırsın.',
  ],
  [
    'himmet',
    () => S.hm > 0 && (S.f === 'zar' || S.f === 'sonuc'),
    'Aşk ola! Makamın yükseldi, bir Himmet kazandın. Künyendeki küçük ağaca bas, Yol ağacından bir dal aç. Dört dal var, tacında tayy-i zaman ile tayy-i mekân durur.',
  ],
  [
    'yara',
    () => S.f === 'zar' && !!S.yara?.length,
    'Bir yara aldın. Gücü de var, yükü de, künyende yazar. Zaviyede, ziyarette, kurduğun bir yapıda, bir pirden ya da düşten sonra sarabilirsin. İstersen sarma, onunla yürü. Dert de derman da aynı kapıdandır.',
  ],
  [
    'semah',
    () => S.f === 'semah' && S.sem.n === 1,
    'İlk dönüş herkesindir. Sonrası senin cesaretin: ister bendirin vuruşuna denk basarak dön, ister zarına güven. Her dönüş Hâl verir, her dönüş biraz daha zordur. Cezben yüksekse ikisi de kolaylaşır. Semahın kabul ola.',
  ],
  [
    'dize',
    () => S.f === 'sonuc' && S.sonuc.dz !== undefined,
    'Kulağına bir dize takıldı can. Üç dizen olunca konakta “Deyiş söyle” de, birleştir. Kavga dizesi halkı coşturur, sır dizesi Şüpheyi dağıtır, taşlama güldürür ama devlet de duyar.',
  ],
  [
    'hava',
    () => S.f === 'zar' && !!havaT(),
    'Gök kapandı. Hava bir şey alır, bir şey verir: yağmur azığını, sis gözünü, fırtına adımını keser, ama peşindekini de yorar. Geçer, her şey gibi.',
  ],
  [
    'hal',
    () => S.f === 'zar' && S.h >= 7 && S.adim > 1,
    'Hâlin yükseldi, aşk ola. Ama Hâl misafirdir, yürüdükçe solar. Kalıcı olan makamdır: makamın arttıkça Hâlin daha yukarıda durur. Dolu tutmak istersen semah dön.',
  ],
  [
    'sofra',
    () => S.f === 'zar' && S.y >= 7,
    'Bölüğün kalabalıklaştı, sofran da büyüdü. 7 yoldaş olunca yol daha çok Rızık ister. Devir dönünce fazlası evine dağılır.',
  ],
  [
    'uyku',
    () => S.f === 'zar' && S.kon && uykuVar(),
    'Uyku kapısı açıldı. Konakta “Uykuya yat” dersen Heyhat Sahrası’na geçersin. Zar atılmaz, üç durak seçersin, kazandığın uyanınca da sende kalır.',
  ],
  [
    'kis',
    () => S.f === 'zar' && S.d === 1 && S.kon,
    'Kış geldi, ocağın sönmeye. Kar tanesi olan duraklara uğranmaz, bahara açılırlar. Haritanın üstündeki mevsim yazısına basarsan her mevsimin ne getirdiğini görürsün.',
  ],
  [
    'kabz',
    () => S.f === 'zar' && S.dar >= 3,
    'İçin daralıyor yavrum. Huyuna ters davrandıkça Kabz dolar. Huyuna uygun bir şey yaparsan boşalır.',
  ],
  [
    'isle',
    () =>
      S.f === 'zar' &&
      acildi('esya') &&
      (S.kon === 0 || KARELER[S.kon][1] === 'ziyaret' || ['ocak', 'zaviye'].includes(S.yapi[S.kon])) &&
      S.tk.some(n => !S.yama?.[n]),
    'Ocak ya da ziyaret başındasın. “Eşya işle” deyip üstündeki bir eşyaya kalıcı yama ya da mühür vurabilirsin; her yamanın bir gücü, bir de bedeli vardır.',
  ],
];
let IPG = [];
try {
  IPG = JSON.parse(localStorage.getItem('terkidiyar_ipucu2') || '[]');
} catch (e) {}
const kapiYaz = k => `<b class="kapiad">${ACILIS[k][0]}</b> ${ACILIS[k][1]}`;
function ipucu() {
  if (asil) return '';
  const an = S.f + S.kart + S.adim;
  if (['zar', 'kart', 'sonuc', 'kap'].includes(S.f)) {
    if (S.acs?.[1] === an) return kapiYaz(S.acs[0]);
    if (S.acq?.length) {
      S.acs = [S.acq[0], an];
      S.acq = S.acq.slice(1);
      kayit();
      return kapiYaz(S.acs[0]);
    }
  }
  if (S.ip && S.ip[1] === an) return IPUCU.find(q => q[0] === S.ip[0])[2];
  const q = IPUCU.find(q => !IPG.includes(q[0]) && q[1]());
  if (!q) return '';
  S.ip = [q[0], an];
  IPG.push(q[0]);
  try {
    localStorage.setItem('terkidiyar_ipucu2', JSON.stringify(IPG));
  } catch (e) {}
  return q[2];
}
// Muhatabın ilk sözü: önce karakterine, sonra geçen sefere göre
function hatir(k) {
  const n = HATIR[k.kim];
  if (!n) return '';
  const z = S.iz[k.kim],
    ust = ['g', 't', 'o'].filter(y => rut(y, 2) && NAM[k.kim]?.[y]).sort((a, b) => S.rut[b] - S.rut[a])[0],
    na = ust && (S.nam[k.kim] === undefined || S.nam[k.kim] === ust + S.rut[ust] + S.adim) ? NAM[k.kim][ust] : '';
  if (na) S.nam[k.kim] = ust + S.rut[ust] + S.adim;
  const s = na || (z ? n[z.ton] : SINIF_SOZ[k.kim]?.[S.tip]);
  if (!s) return '';
  const f =
    z &&
    (z.ton === 'dost'
      ? 'Seni tanıyor, işin 1 kolay.'
      : z.ton === 'dusman'
        ? 'Seni tanıyor, işin 1 zor.'
        : 'Seni tanıyor.');
  return `<div class="hatir">${yuzCiz(k.kim)}<span><b>${n.ad}</b> ${s}${z ? `<small>${f} Aklında kalan: “${z.ne.replace(/[“”]/g, '')}”</small>` : ''}</span></div>`;
}
const mal = (a, v) => (v ? MAL[a][0] + ' ' + isaret(v) : '');
const ETKI = {
  e: v => (S.e.includes(v) ? v + ' (sende var, yerine Adak +1)' : v),
  // Şüphe'yi savan güçler ne kadarını siliyorsa yazı da onu söyler
  s: v => {
    const n = v > 0 ? supSon(supOn(v).v) : v;
    return n ? AD.s + ' ' + isaret(n) : 'Şüphe gelmez';
  },
  zk: () => 'duvarın öbür yanıyla tanışırsın',
  eg: () => 'Eğe +1',
  nyt: v => HATIRA.niyetYaz(v),
  hg: () => '',
  sr: v => (v === 'kac' ? 'Teftiş sıfırlanır' : ''),
  izk: () => (S.izci ? '' : 'hafiye peşine düşer'),
  kus: () => {
    const d = S.dost.find(d => DOST_[d.id].sev?.g > 1);
    return d ? DOST_[d.id].kisa + ' küsebilir' : '';
  },
  ns: v => FASIL.NASIP[v][1],
  izs: () => (S.izci ? 'hafiye izini yitirir' : ''),
  yra: v => 'Yara: ' + YARA[v][0],
  tp: v => ((S.top?.[v] || 0) < elE() ? TOPLULUK[v][0] + ' ile yakınlaşırsın' : ''),
  gv: ([ne, id]) => (ne === 'al' ? `Görevi alırsın${GOREV[id].odul ? '. ' + odulYaz(id) : ''}` : ''),
  torba: () => 'Fitne torbasını kaparsın',
  iz: v => HATIR[v].ad + ' yumuşar',
  bac: () => (bacNe() ? 'Rızık −' + bacNe() : 'senden bac istemezler'),
  rut: v => `${RUTBE[v].ad} ${ROMA[S.rut[v] + 1]} olursun`,
  ret: v => `rütbeyi almazsın, ${RUTBE[v].ad} yolu ${RUTBE[v].esik[S.rut[v]] - 3} olur, uzun süre bir daha sorulmaz`,
  bos: () => 'burası beyden kurtulur',
  ort: v => v + ' yer ortak olur',
  m: () => 'burası ortak olur',
  tf: v => 'Teftiş ' + isaret(v),
  is: v => 'İsyan +' + v,
  n: v => 'Nefes +' + v,
  fz: v => 'Feyz +' + v,
  feda: () => 'bir yoldaş gider',
  yak: () => 'beyin bütün kareleri boşalır',
  ac: () => '2 kare ortak olur',
  bast: () => 'Kabz boşalır',
  da: v => (v > 0 ? 'Kabz +' + v : 'Kabz azalır'),
  A: v => mal('A', v),
  K: v => mal('K', v),
  T: v => mal('T', v),
  D: v => mal('D', v),
  C: v => mal('C', v),
  G: v => (v ? 'Gönül ' + isaret(v) : ''),
  at: v => v + ' gider',
  dost: ([id, ne]) =>
    ({
      gel: DOST_[id].kisa + ' katılır. ' + DOST_[id].iyi,
      kal: DOST_[id].kisa + ' kalır',
      git: DOST_[id].kisa + ' gider',
      helal: DOST_[id].kisa + ' ayrılır',
      feda: DOST_[id].kisa + ' ayrılır',
    })[ne],
};
// Görevin vaat ettiği eşya her son seçimde gelmiyorsa bunu baştan söyler
function odulYaz(id) {
  const o = GOREV[id].odul;
  if (!o) return '';
  const L = (HEPSI[id + '_s']?.c || []).flatMap(c => (Array.isArray(c[1]) ? [c[2], c[4]] : [c[1]])),
    bazen = o in ESYALAR && L.some(e => e?.e !== o);
  return (bazen ? 'Son seçimine göre: ' : 'Karşılığı: ') + o + (S.e.includes(o) ? ' (sende var)' : '');
}
function etkiYaz(e) {
  return Object.entries(e)
    .filter(
      ([a]) => S.hep || !ACKEY[a] || acildi(ACKEY[a]) || (!SESSIZ.includes(a) && !['n', 'g', 't', 'o'].includes(a)),
    )
    .map(([a, v]) => (ETKI[a] ? ETKI[a](v) : a === 'p' ? v : AD[a] + ' ' + (v > 0 ? '+' : '−') + Math.abs(v)))
    .filter(Boolean)
    .join(', ');
}
