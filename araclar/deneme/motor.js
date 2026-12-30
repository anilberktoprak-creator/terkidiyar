// Oyunu tarayıcısız çalıştırır: oyunun kendi dosyalarını yükler, ekran işlerini sahte nesnelerle susturur.
// Kural kopyalanmaz; kart, zar, rütbe, ağaç ne varsa oyunun kendi kodundan gelir.
const fs = require('fs'),
  path = require('path'),
  vm = require('vm');
function tohum(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function yukle(kok, { degistir } = {}) {
  const dinle = {};
  let sahte;
  const bos = () =>
    new Proxy(function () {}, {
      get: (t, p) =>
        p === Symbol.toPrimitive
          ? () => ''
          : p === Symbol.iterator
            ? function* () {}
            : p === 'length'
              ? 0
              : p === 'then'
                ? undefined
                : p === 'toString'
                  ? () => ''
                  : p === 'map' || p === 'filter' || p === 'slice'
                    ? () => []
                    : p === 'forEach'
                      ? () => {}
                      : p === 'indexOf'
                        ? () => -1
                        : p === 'isConnected' || p === 'firstChild' || p === 'nextSibling' || p === 'parentNode'
                          ? null
                          : sahte,
      set: () => true,
      apply: () => sahte,
      construct: () => sahte,
      has: () => true,
    });
  sahte = bos();
  const el = id =>
    new Proxy(function () {}, {
      get: (t, p) =>
        p === 'addEventListener'
          ? (ad, f) => {
              (dinle[id + ':' + ad] ??= []).push(f);
            }
          : p === 'hidden'
            ? true
            : sahte[p],
      set: () => true,
    });
  const els = {},
    depo = {};
  const G = {
    console,
    JSON,
    Math: Object.create(Object.getOwnPropertyDescriptors ? Math : Math),
    performance: { now: () => 0 },
    setTimeout: f => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    localStorage: { getItem: k => depo[k] ?? null, setItem() {}, removeItem() {} },
    navigator: sahte,
    location: { hash: '', search: '', href: '' },
    innerWidth: 1280,
    innerHeight: 800,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: true, addEventListener() {}, addListener() {} }),
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle: () => sahte,
    Image: function () {
      return sahte;
    },
    Audio: function () {
      return sahte;
    },
    Path2D: function () {
      return sahte;
    },
    DOMParser: function () {
      return sahte;
    },
    MutationObserver: function () {
      return sahte;
    },
    ResizeObserver: function () {
      return sahte;
    },
    IntersectionObserver: function () {
      return sahte;
    },
    AudioContext: function () {
      return sahte;
    },
    fetch: () => new Promise(() => {}),
    URL,
  };
  const M = {};
  for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k];
  G.Math = M;
  G.document = new Proxy(
    {},
    {
      get: (t, p) =>
        p === 'getElementById'
          ? id => (els[id] ??= el(id))
          : p === 'querySelectorAll'
            ? () => []
            : p === 'hidden'
              ? false
              : p === 'fonts'
                ? { ready: { then() {} }, load: () => ({ then() {}, catch() {} }) }
                : p === 'addEventListener'
                  ? () => {}
                  : sahte[p],
      set: () => true,
    },
  );
  G.window = G.self = G.globalThis = G;
  vm.createContext(G);
  const PK = path.join(kok, 'araclar/paketle.js'),
    uyari = [];
  // Dosya sırası: yeni düzende araclar/paketle.js listesinden, eski düzende (hepsi kökte) index.html'den
  const P = fs.existsSync(PK) ? require(path.resolve(PK)) : null;
  // oyun.js, kod/oyun/ içindeki parçalardan birleşir: paketle.js'in oku'su birleşmiş hâlini verir
  const oku = P?.oku || (f => fs.readFileSync(path.join(kok, f), 'utf8'));
  const L = P
    ? P.KOD.map(f => 'kod/' + f + '.js')
    : [...fs.readFileSync(path.join(kok, 'index.html'), 'utf8').matchAll(/<script[^>]*\bsrc="([^"]+\.js)"/g)].map(
        m => m[1],
      );
  // Yama yeri boşluklara ve satır sonlarına bakmadan aranır
  const yer = t =>
    new RegExp(
      (t.match(/[\w$\u00c0-\u024f]+|\s+|[^\w\s]/g) || [])
        .filter(x => x.trim())
        .map(x => (x === ';' ? ';?' : x === '}' ? ';?\\s*}' : x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
        .join('\\s*'),
    );
  for (const f of L) {
    let k = oku(f);
    if (/(^|\/)oyun\.js$/.test(f)) {
      const koy = (a, b) => {
        if (!yer(a).test(k)) throw Error('oyun.js değişmiş, yama yeri yok: ' + a);
        k = k.replace(yer(a), () => b);
      };
      koy('const kayit=()=>{', 'const kayit=()=>{if(S.gun.length>4)S.gun.length=4;return;');
      // Ekran çizimi kesilir ama çizimin içindeki kural kısmı (kapıların açılması, bölgenin kurulması) kalır
      koy("kayit();const yeni=S.f==='yeni';", "kayit();S.acq=[];return;const yeni=S.f==='yeni';");
      koy(
        'const hot=window.claude',
        "window.SIM={gorSil(){GOR={}},get S(){return S},set S(v){S=v},TIP,BOS,isler,yollar,sonKart,gorevler,olasilik,sans,hedef,PAY,guc,acikMi,dalAc,dalAcik,dalBedel,bolGec,acikDiyar,diyarAcik,yilDon,gecitte,say,YAPIUY:id=>karsila(YAPI[id])&&!dolu(id),tezgah,tezBedel,DEYISET:L=>DEYIS.etki(L,KARELER[S.kon][2]==='kadi'?'kadi':KARELER[S.kon][1]),dene,uygula,HAK,supTaban,semHedef,semDolu,semahDon,semahRitim,semahDur,donDeg,yolaCik,ciz,un,mkD,zorN,uyum,sizOran:typeof sizKim==='undefined'?()=>0:y=>{const w=S.siz,n=y==='geri'?-1:1;return w==='emin'&&!sizYer(n).length?0:sans('dil',sizZor(w,n)-PAY())},basla_sec,zrl,adTaban,KARELER,DIYAR,sofrada,TEFM,takVarsa,ESYALAR,YERLER,HEPSI,verenler,isSonu,kacis:()=>yuruyor=0};\nconst hot=window.claude",
      );
      // Hız: denemede yalnız değişebilecek alanlar kopyalanır. Ağır ve denemede değişmeyen alanlar paylaşılır
      koy(
        'function dene(f){const g=S;S=JSON.parse(JSON.stringify(g));',
        "const KL_=v=>{if(v===null||typeof v!=='object')return v;if(Array.isArray(v))return v.map(KL_);const o={};for(const k in v)o[k]=KL_(v[k]);return o},PY_=new Set(['gk','bolge','gor','dusg','sonuc','gun','onc','yt','seyir']);function dene(f){const g=S;S={};for(const k in g)S[k]=PY_.has(k)?g[k]:KL_(g[k]);S.gun=[];",
      );
      koy("try{localStorage.setItem('terkidiyar_gorulen',JSON.stringify(GOR))}catch(e){}", '');
      if (degistir) k = degistir(k, koy);
    }
    try {
      vm.runInContext(k, G, { filename: f });
    } catch (e) {
      uyari.push(f + ': ' + e.message);
      if (/(^|\/)oyun\.js$/.test(f)) throw e;
    }
    G.AZ = true;
    // Oyun mantığına geri dönen ekran işleri: vuruş oyunu, deyiş penceresi, son sahne
    if (/(^|\/)final\.js$/.test(f)) break;
  }
  G.AZ = true;
  const ist = (ad, o) => {
    vm.runInContext(`window.${ad}=undefined`, G);
    G[ad] = o;
  };
  G.RITIM_ = G.RITIM;
  ist('FINAL', { ac: (d, cb) => cb('terk', {}), ozet: () => '', not: '' });
  // Âşık meydanı ve gölge perdesi: pencere açılmaz, puan rastgele gelir
  if (G.FASIL)
    G.FASIL.oyna = (ad, cb) => {
      const m = G.Math.random;
      if (ad === 'atis') {
        const p = Math.floor(m() * 7);
        G.MENAKIB.yaz(p >= 5 ? 'atis:1' : p >= 3 ? 'atis:2' : 'atis:0');
        cb(...G.FASIL.atisSonuc(p));
      } else cb(...G.FASIL.hayalSonuc(Math.floor(m() * 3), Math.floor(m() * 3), Math.floor(m() * 3)));
    };
  const tikla = d => {
    for (const k in d) d[k] = String(d[k]);
    const b = { dataset: d, disabled: false, closest: s => (s === 'button' ? b : null) };
    for (const f of dinle['olay:click'] || []) f({ target: b, clientX: 0, clientY: 0 });
  };
  // KAPALI=zindan,aclik,... : yenilikleri tek tek kapatıp payını ölçmek için
  const KP = (process.env.KAPALI || '').split(',').filter(Boolean),
    V = ad => vm.runInContext(ad, G);
  if (KP.length) {
    const T = {
      zindan() {
        G.HATIRA.yakala = () => 0;
      },
      aclik() {
        G.FASIL.yigil = () => 0;
      },
      niyet() {
        G.HATIRA.niyetVakti = () => 0;
      },
      donen() {
        G.HATIRA.koy = () => {};
      },
      catisma() {
        V('KARTLAR').catisma.length = 0;
      },
      atisma() {
        V('KARTLAR').asik.length = 0;
      },
      menkibe() {
        V('KARTLAR').duyum.length = 0;
      },
      perde() {
        V('KARTLAR').hayal.length = 0;
      },
    };
    for (const k of KP) {
      if (!T[k]) throw Error('bilinmeyen yenilik ' + k);
      T[k]();
    }
  }
  return {
    G,
    SIM: G.SIM,
    tikla,
    uyari,
    tohumla: n => {
      M.random = tohum(n);
    },
    veri: ad => vm.runInContext(ad, G),
  };
}
module.exports = { yukle, tohum };
