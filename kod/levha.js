// LEVHA: Yol Külliyatı'nda keşfedilmiş bir ögeye basılınca açılan tam ekran canlı ve etkileşimli vitrin.
// Her sekmenin kendi sahnesi vardır: Pirler (canlı kukla + nur + tarih notu), Eşyalar (vitrin + derviş üstünde dene + kültür notu),
// Sonlar (tam metin + devletin defteri + SONSAHNE tekrar izleme), Düşler (gece/kum sahnesi + mühür), Hatıralar (canlı manzara + yaprak),
// Çileler (yanan mühür) ve Tekke Emaneti (emaneti bırakan eski dervişin canlı kuklası).
{
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    ses = a => window.SES?.efekt?.(a),
    TUS_SEC = 'button:not([disabled]):not([hidden]),a[href],[tabindex="0"]';

  // Gerçek tarihî/kültürel karşılığı olan eşyalar için kaynaklı kısa notlar (kurmaca hikâye eşyalarında çıkmaz)
  const ESYA_TARIH = {
    Teber:
      'Kalenderî ve Bektaşi dervişlerinin taşıdığı tek ya da çift ağızlı uzun saplı balta. Yolda yabani hayvana karşı korunma aracı, tasavvufta ise nefsi ve dünyevi bağları kesmenin simgesiydi (Ahmet Yaşar Ocak, Kalenderîler).',
    Çerağ:
      'Tekke ve cemevlerinde “uyandırılan” (yakılan, üflenerek söndürülmeyen) kandil ya da mum. Alevi-Bektaşi geleneğinde çerağ hizmeti on iki hizmetten biridir; ışık ilmi ve ocağın canlılığını temsil eder.',
    Mecmua:
      'XVI. yüzyıldan itibaren dervişlerin ve âşıkların nefesleri, deyişleri, duaları ve şifa reçetelerini yan yana kaydettiği elyazması defterler. Bugüne ulaşan pek çok abdal şiiri bu mecmualar sayesinde bilinir.',
    'Kırık kılıç':
      '23 Ağustos 1514 Çaldıran Savaşı sonrası Anadolu’da hem sipahi hem de Türkmen gaziler arasında büyük sarsıntılar yaşandı; 1519’da Tokat’ta başlayan Şah Celâl ayaklanması bu dönemin hemen ardından geldi.',
    'Tavk-ı Haydarî':
      'Haydarî ve Kalenderî dervişlerinin boyunlarına taktığı ağır demir halka. Vâhidî’nin Menâkıb-ı Hâce-i Cihân’ı (1522) ve gezgin Menavino bu halkaların çile ve nefis terbiyesi nişanesi olarak taşındığını yazar.',
    'Teslim taşı':
      'Hacıbektaş çevresindeki bal rengi taştan yontulan on iki köşeli Bektaşi nişanı. On iki köşesi On İki İmam’a, boyna asılması ise Hakk’a ve mürşide teslimiyete işaret eder.',
    'Elifî taç':
      'Kalenderî, Bektaşi ve Haydarî dervişlerinin giydiği, tepesi “elif” harfi gibi sivri ve yalın keçe başlık. Başlıktaki biçim ve dilim sayısı dervişin bağlı olduğu zümreyi ele verirdi.',
    'Boynuzlu külah':
      'XIV. yüzyılın meşhur Tokatlı abdalı Barak Baba ve izleyicilerinin keçe külahlarına öküz boynuzu taktığı İbn Battûta seyahatnamesinde ve dönem vekayinamelerinde kaydedilir.',
    'Kanaat taşı':
      'Kimi dervişlerin açlığa dayanmak için kuşaklarının altına bağlayıp karınlarına bastırdığı yassı taş (hacerbend). Menkıbelerde uzun yolculuk ve riyazet dönemlerinde anılır.',
    'İşlemeli keşkül':
      'Genellikle hindistan cevizi kabuğundan, abanozdan ya da bakırdan yapılan, zincirle kola asılan derviş çanağı (keşkül-i fukarâ). Kalenderîler bununla “selmana çıkarak” nefsin kibrini kırmayı amaçlardı.',
    Müttekâ:
      'Dervişlerin uzun zikir ya da halvet sırasında çenelerini veya koltuk altlarını dayadıkları kısa, T başlı ahşap dayanak. Uykuyu hafif tutup tefekkürü sürdürmek için kullanılırdı.',
    'Ayı postu':
      'Kalenderîlerin omuzlarına koyun, kurt ya da ayı postu attığı Vâhidî (1522) ve dönemin seyyah kayıtlarında sıkça geçer; dünyalık kumaştan yüz çevirmenin göstergesidir.',
    'Geyik postu':
      'Anadolu abdalları arasında geyik kutsal bir yol arkadaşı sayılır; Geyikli Baba ve Abdal Musa menkıbelerinde dağın ve dergâhın simgesidir. Posta oturmak makam ve yetki işaretidir.',
    'Çoban kepeneği':
      'Anadolu Yörük ve Türkmen çobanlarının dikişsiz, kalın dövme keçeden yağmur ve soğuğa karşı giydiği geniş üstlük. Yolda hem giysi hem yatak işlevi görürdü.',
    'Usta çekici':
      'Anadolu’da XIII. yüzyıldan itibaren zanaatkârları örgütleyen Ahilik geleneğinde alet, ustanın elinden şed kuşanarak devralınan bir emanet sayılır; iş ahlakı ve dayanışmanın simgesidir.',
    'Sahte berat':
      'Osmanlı’da vergi muafiyeti, tekke vakfı veya görev yetkisi padişah tuğralı “berat” ile verilirdi. XVI. yüzyıl mühimme kayıtlarında izinsiz dolaşan dervişler ve sahte belgeler için sıkı teftiş emirleri görülür.',
    'Yol icazeti':
      'Tekkelerde bir dervişin seyahat etmesi ya da başka bir dergâhta hizmet görmesi için şeyhinden aldığı izin belgesi (icazetname). Özellikle resmî tarikatlarda kontrol aracıydı.',
    'Kırık kopuz':
      'Eski Türk ozanlarının ve Anadolu abdallarının çaldığı, bağlamanın atası sayılan uzun saplı telli saz. Alevi-Bektaşi geleneğinde saz, deyişlerin ve sözlü hafızanın taşıyıcısıdır.',
    'Eski mühür':
      'Osmanlı idaresinde kadı, sancakbeyi ve eminlerin yazışmaları kazınmış yüzük ya da el mühürleriyle onaylanırdı; mühür, belgenin hükmünü belirlerdi.',
    'Sırlı çan':
      'Haydarî ve Câmî dervişlerinin yürüdükçe ses çıkarsın diye kuşaklarına ya da ayak bileklerine küçük ziller ve çanlar taktığı XVI. yüzyıl kaynaklarında aktarılır.',
    'Harâbî’nin kâğıdı':
      'Edib Harâbî (1853–1916/17), Bektaşi edebiyatının en ünlü şairlerindendir; 1519’da henüz doğmamış olması oyundaki küçük zaman ters köşesidir.',
    'Yol lokması':
      'Alevi-Bektaşi geleneğinde paylaşılan her yiyeceğe “lokma” denir; tek bir lokmanın bile toplulukla bölüşülmesi rıza ve eşitlik ilkesinin temelidir.',
    'Kızıl taç':
      'On iki dilimli kızıl başlık (Tâc-ı Haydarî), Safevî ve Anadolu Kızılbaş-Türkmen topluluklarının 16. yüzyıl başındaki en tanınan simgesiydi.',
    'Ahi şeddi':
      'Ahilik geleneğinde çıraktan ustalığa geçen zanaatkârın beline törenle bağlanan kuşak; dürüst iş, helal kazanç ve esnaf dayanışmasının yeminiydi.',
    'Teber davulu':
      'Abdal ve mehter geleneğinde yürüyüşe ve meydan çağrısına ritim veren derili davul; topluluğu tek adımda birleştirirdi.',
    'Sof hırka':
      'Ankara’nın tiftik keçisi yününden dokunan ince ve parlak sof kumaşı, 16. yüzyılda Anadolu’nun en değerli dokumaları arasındaydı.',
    Kudüm:
      'Mevlevî semasının ve tekke musikisinin temel ritim sazı olan çift küçük davul; bir yüzü bakır gövdeli, zahme denilen ince çubuklarla çalınır.',
    Ney: 'Kamıştan oyulan, özellikle Mevlevî ve Anadolu tasavvuf geleneğinde ayrılık ve hasretin sesi sayılan üflemeli saz.',
    'Tahtacı baltası':
      'Toros ve Akdeniz ormanlarında geçimini ağaç işçiliğiyle sağlayan Alevi-Türkmen Tahtacı obalarının hem ekmek teknesi hem kimlik nişanı.',
  };

  const TIP_SIRASI = ['meczup', 'gazi', 'hurufi', 'sair', 'nefirci', 'baci', 'ayici'],
    TIP_AD = {
      meczup: 'Meczup',
      gazi: 'Gazi',
      hurufi: 'Hurufi',
      sair: 'Işık şairi',
      nefirci: 'Nefirci',
      baci: 'Rum bacısı',
      ayici: 'Ayı oynatan',
    },
    PIR_JEST = ['kalp', 'soyle', 'ac2', 'gul', 'yukari'],
    DERVIS_JEST = ['goster', 'kalp', 'ac2', 'gul'],
    PIR_FISIL = [
      'Gönül gözü açık olana yol görünür.',
      'Hoş geldin can, izini burada bıraktın.',
      'Söz uçtu, nefes bu yaprakta kaldı.',
      'Mavi ışık yalnız sorana açılır.',
    ],
    SAHNE_HARITA = {
      zindan: 'sahne_zindan',
      tekke: 'sahne_tekke',
      pazar: 'sahne_pazar',
      kasaba: 'sahne_kasaba',
      koy: 'sahne_koy',
      yol: 'sahne_yol',
      dag: 'sahne_dag',
      su: 'sahne_su',
      ziyaret: 'sahne_ziyaret',
      magara: 'sahne_magara',
      kadi: 'sahne_kadi',
      saray: 'sahne_saray',
      oba: 'sahne_oba',
      ocak: 'sahne_ocak',
    },
    SON_RESIM = {
      fena: 'sahne_ruya',
      kilic: 'sahne_kale',
      zaviye: 'sahne_tekke',
      sir: 'sahne_ocak',
      bektasi: 'sahne_tekke',
      zindan: 'sahne_zindan',
      aclik: 'sahne_kar',
      riza: 'sahne_dag',
      beka: 'sahne_koy',
      huruc: 'sahne_ova',
      asitane: 'sahne_kubbe',
      bizim: 'sahne_oba',
      molla: 'sahne_kadi',
      yedi: 'sahne_dag',
      terk: 'sahne_saray',
      taht: 'sahne_saray_oda',
    },
    SON_RENK = {
      fena: '#6a4b9e',
      kilic: '#b5352a',
      zaviye: '#1f5a52',
      sir: '#e0a92e',
      bektasi: '#3a7a78',
      zindan: '#5c4d58',
      aclik: '#7a6855',
      riza: '#1f7a45',
      beka: '#2b93a0',
      huruc: '#c22f25',
      asitane: '#c9932e',
      bizim: '#4f9a6a',
      molla: '#6b3b2a',
      yedi: '#d0442b',
      terk: '#1f4e8c',
      taht: '#e0a92e',
    };

  let kok = null,
    acik = 0,
    liste = [],
    sira = 0,
    tur = '',
    odak = null,
    esyaMod = 'vitrin', // 'vitrin' | 'giy'
    secTip = 'meczup',
    kukla = null,
    raf = 0,
    tane = [],
    sonT = 0,
    jestNo = 0,
    fisilSaat = 0;

  const yerel = t =>
    String(t ?? '')
      .replace(/\{yer\}/g, 'Tokat')
      .replace(/\{bol\}/g, 'Anadolu')
      .replace(/<[^>]+>/g, '');

  function dusResim(k) {
    if (!k) return 'sahne_ruya';
    const id = String(k.id || '');
    if (/agac|orman/.test(id)) return 'sahne_r_agac';
    if (/ates|ocak|kor/.test(id)) return 'sahne_r_ates';
    if (/av|geyik|kurt|ayi/.test(id)) return 'sahne_r_av';
    if (/kopru|su|irmak|deniz/.test(id)) return 'sahne_r_kopru';
    if (/kulhan|hamam/.test(id)) return 'sahne_r_kulhan';
    if (/sehir|istanbul|kale/.test(id)) return 'sahne_r_sehir';
    return 'sahne_ruya';
  }

  function hatResim(k) {
    if (k.zn || /^zn_/.test(k.id)) return 'sahne_zindan';
    if (k.yr && SAHNE_HARITA[k.yr]) return SAHNE_HARITA[k.yr];
    const t = (k.b + ' ' + k.x).toLocaleLowerCase('tr');
    if (/zindan|kale|mahpus|gardiyan/.test(t)) return 'sahne_zindan';
    if (/kadı|mahkeme|defter|sorgu|emin/.test(t)) return 'sahne_kadi';
    if (/pazar|çarşı|tüccar|dükkân/.test(t)) return 'sahne_pazar';
    if (/tekke|zaviye|dergâh|çerağ/.test(t)) return 'sahne_tekke';
    if (/dağ|yayla|geçit|mağara/.test(t)) return 'sahne_dag';
    if (/ırmak|su|köprü|dere|çeşme/.test(t)) return 'sahne_su';
    if (/köy|tarla|harman|oba/.test(t)) return 'sahne_koy';
    return 'sahne_yol';
  }

  function kuklaTemiz() {
    if (kukla) {
      kukla.sil?.();
      window.KUKLA?.cikar?.(kukla);
      kukla = null;
    }
  }
  function parDur() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  // ——— HAFİF PARÇACIK TUVALİ (yalnız levha açıkken, AZ ve HAFIF kapalıyken döner) ———
  function parBasla(renk, tip) {
    parDur();
    if (window.AZ || window.HAFIF || !kok) return;
    const cv = kok.querySelector('.lv-par');
    if (!cv) return;
    const g = cv.getContext('2d');
    if (!g) return;
    const olc = () => {
      const r = cv.parentElement?.getBoundingClientRect();
      if (!r || r.width < 10 || r.height < 10) return false;
      const w = Math.round(r.width),
        h = Math.round(r.height);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      return true;
    };
    const N = window.HAFIF ? 14 : 26;
    let hazir = 0;
    const doldur = () => {
      hazir = 1;
      tane = Array.from({ length: N }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        vx: (Math.random() - 0.5) * (tip === 'dus' ? 18 : 10),
        vy: -(tip === 'cile' ? 24 + Math.random() * 28 : 8 + Math.random() * 16),
        r: 1.5 + Math.random() * 2.6,
        a: 0.25 + Math.random() * 0.65,
        f: Math.random() * 6.28,
      }));
    };
    if (olc()) doldur();
    sonT = 0;
    const don = t => {
      if (!acik || !cv.isConnected) return parDur();
      raf = requestAnimationFrame(don);
      if (document.hidden || t - sonT < (window.HAFIF ? 66 : 33)) return;
      const d = sonT ? Math.min(0.08, (t - sonT) / 1000) : 0.03;
      sonT = t;
      if (!olc()) return;
      if (!hazir) doldur();
      const W = cv.width,
        H = cv.height;
      g.clearRect(0, 0, W, H);
      for (const p of tane) {
        p.x += (p.vx + Math.sin(t / 900 + p.f) * 9) * d;
        p.y += p.vy * d;
        if (p.pat) {
          p.a -= d * 0.9;
          if (p.a <= 0) {
            p.pat = 0;
            p.y = H + 8;
            p.x = Math.random() * W;
            p.a = 0.35 + Math.random() * 0.5;
            p.vx = (Math.random() - 0.5) * 12;
            p.vy = -(10 + Math.random() * 16);
          }
        } else {
          if (p.y < -10) {
            p.y = H + 8;
            p.x = Math.random() * W;
          }
          if (p.x < -10) p.x = W + 8;
          if (p.x > W + 10) p.x = -8;
        }
        g.globalAlpha = Math.max(0, Math.min(1, p.a * (0.65 + 0.35 * Math.sin(t / 420 + p.f))));
        g.fillStyle = p.c || renk;
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, 6.283);
        g.fill();
      }
      g.globalAlpha = 1;
    };
    raf = requestAnimationFrame(don);
  }

  function patlat(renk) {
    const cv = kok?.querySelector('.lv-par');
    if (!cv || window.AZ) return;
    const cx = (cv.width || 400) / 2,
      cy = (cv.height || 400) / 2;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283 + Math.random() * 0.2,
        v = 55 + Math.random() * 75;
      tane.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 18,
        r: 2.2 + Math.random() * 2.5,
        a: 1,
        f: i,
        pat: 1,
        c: renk || '#ffe89a',
      });
    }
    if (tane.length > 64) tane.splice(0, tane.length - 64);
  }

  function fisilda(soz) {
    const e = kok?.querySelector('.lv-fisil');
    if (!e) return;
    clearTimeout(fisilSaat);
    e.textContent = soz;
    e.classList.remove('ac');
    void e.offsetWidth;
    e.classList.add('ac');
    fisilSaat = setTimeout(() => e.classList.remove('ac'), 2600);
  }

  function sozlukBag(metin) {
    const L = window.SOZLUK_?.bul?.(metin || '') || [];
    if (!L.length) return '';
    return `<div class="lv-soz"><span>Sözlükte gör:</span>${L.map(s => `<button type="button" data-lvsoz="${esc(s[0])}">${esc(s[1])}</button>`).join('')}</div>`;
  }

  function tarihBlok(not, baslik = 'Tarih ve kültür notu') {
    if (!not) return '';
    if (window.TARIHNOT?.tarihi && !window.TARIHNOT.tarihi(not)) return '';
    return `<section class="lv-tarih"><h4>${esc(baslik)}</h4><p>${esc(not)}</p></section>`;
  }

  function kokKur() {
    if (kok || typeof document === 'undefined' || !document.createElement) return;
    kok = document.createElement('div');
    kok.id = 'levha';
    kok.hidden = true;
    kok.setAttribute('role', 'dialog');
    kok.setAttribute('aria-modal', 'true');
    kok.setAttribute('aria-label', 'Külliyat levhası');
    document.body?.append?.(kok);

    kok.addEventListener('click', ev => {
      if (ev.target === kok) return kapat();
      const b = ev.target.closest('button,[data-lvtepki]');
      if (!b) return;
      const d = b.dataset;
      if (d.lv === 'kapat') return kapat();
      if (d.lv === 'on') return gec(-1);
      if (d.lv === 'son') return gec(1);
      if (d.lvsoz) {
        ses('tik');
        window.SOZLUK_?.ac?.(d.lvsoz);
        return;
      }
      if (d.lvmod) {
        esyaMod = d.lvmod;
        ses('kart');
        ciz();
        return;
      }
      if (d.lvtip) {
        secTip = d.lvtip;
        ses('tik');
        ciz();
        return;
      }
      if (d.lvson) {
        const id = d.lvson,
          sn = typeof SONLAR !== 'undefined' && SONLAR[id];
        if (!sn || !window.SONSAHNE?.var?.(id)) return;
        ses('pir');
        window.MUZIKYER?.sonCal?.(id);
        const eskiO = document.activeElement;
        window.SONSAHNE.ac(
          id,
          { tip: secTip, tk: [], ad: TIP_AD[secTip] || 'Derviş', baslik: sn[0], yazi: yerel(sn[1]) },
          () => {
            window.MUZIKYER?.sonBitir?.();
            eskiO?.isConnected && eskiO.focus({ preventScroll: true });
          },
        );
        return;
      }
      if (d.lvtepki) tepkiVer(d.lvtepki);
    });

    addEventListener(
      'keydown',
      ev => {
        if (!acik) return;
        if (window.SONSAHNE?.acikMi?.() || window.SOZLUK_?.acikMi?.()) return;
        if (ev.key === 'Tab') {
          const L = [...kok.querySelectorAll(TUS_SEC)].filter(e => e.offsetParent !== null);
          if (!L.length) return;
          const ilk = L[0],
            son = L[L.length - 1];
          if (
            ev.shiftKey
              ? document.activeElement === ilk || !kok.contains(document.activeElement)
              : document.activeElement === son || !kok.contains(document.activeElement)
          ) {
            ev.preventDefault();
            (ev.shiftKey ? son : ilk).focus({ preventScroll: true });
          }
          return;
        }
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          kapat();
        } else if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          gec(-1);
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault();
          gec(1);
        }
      },
      true,
    );
  }

  function tepkiVer(ne) {
    const sah = kok?.querySelector('.lv-sah');
    if (sah) {
      sah.classList.remove('canlan');
      void sah.offsetWidth;
      sah.classList.add('canlan');
    }
    if (ne === 'pir') {
      ses('pir');
      patlat('#9be2ff');
      kukla?.oyna?.(PIR_JEST[jestNo++ % PIR_JEST.length]);
      fisilda(PIR_FISIL[jestNo % PIR_FISIL.length]);
    } else if (ne === 'dervis') {
      ses('kart');
      patlat('#ffe394');
      kukla?.oyna?.(DERVIS_JEST[jestNo++ % DERVIS_JEST.length]);
      fisilda(`${TIP_AD[secTip]} üstünde böyle durur.`);
    } else if (ne === 'esya') {
      const oge = liste[sira];
      window.SES?.esyaSesi ? window.SES.esyaSesi(oge?.ad) : ses('akce');
      patlat('#ffe08a');
    } else if (ne === 'dus') {
      ses('dus');
      patlat('#c4b5ff');
      fisilda('Düşün yankısı kumda dalgalandı.');
    } else if (ne === 'cile') {
      ses('dolu');
      patlat('#ff9b52');
      fisilda('Yemin mührü korlaştı.');
    } else if (ne === 'hat') {
      ses('kart');
      patlat('#ffd88a');
      fisilda('Eski kararın izi tazelendi.');
    }
  }

  function gec(yon) {
    if (liste.length < 2) return;
    sira = (sira + yon + liste.length) % liste.length;
    ses('tik');
    ciz();
  }

  function ciz() {
    kokKur();
    kuklaTemiz();
    parDur();
    const oge = liste[sira];
    if (!oge) return kapat();

    let katAd = '',
      sahneHtml = '',
      bilgiHtml = '',
      parRenk = '#f3cf6a',
      parTip = 'altin',
      vurgu = '#f3cf6a',
      pirVeri = null,
      dervisVeri = null;

    if (tur === 'pir') {
      katAd = 'Pirler';
      const bol = oge.bol && typeof BOLGE !== 'undefined' ? BOLGE[oge.bol]?.ad : 'Anadolu yolları';
      vurgu = '#7fd4ff';
      parRenk = '#a9e6ff';
      sahneHtml = `<div class="lv-pir-nur" aria-hidden="true"></div><button type="button" class="lv-fig-btn" data-lvtepki="pir" aria-label="${esc(oge.pir[0])} ile selamlaş"><svg class="lv-fig" viewBox="-20 -95 340 725" aria-hidden="true"><g class="lv-kukla">${typeof pirSvg !== 'undefined' ? pirSvg(oge.pir[1]) : ''}</g></svg><span class="lv-ipucu">Selamlaşmak için dokun</span></button>`;
      bilgiHtml = `<span class="lv-etiket">${esc(bol)} · Mavi Işıkta Pir</span><h3>${esc(oge.pir[0])}</h3><p class="lv-altbas">${esc(oge.b)}</p><blockquote class="lv-sozblok">${esc(oge.x)}</blockquote>${tarihBlok(oge.n, 'Tarih notu')}${sozlukBag(oge.pir[0] + ' ' + oge.x + ' ' + (oge.n || ''))}`;
      pirVeri = oge.pir[1];
    } else if (tur === 'esya') {
      katAd = 'Eşyalar';
      const [ad, e] = oge,
        sr = window.MIRAS?.SIR_ESYA?.[ad],
        giyilebilir = !!e[0],
        yer = typeof YERLER !== 'undefined' && e[0] ? YERLER[e[0]][0] : 'Heybede';
      const kaynak = sr
        ? `Kırk Makam Sır Eşyası · ${sr.cerag} çerağ`
        : typeof TEZGAH !== 'undefined' && TEZGAH[ad]
          ? 'Pazar Tezgâhı'
          : 'Görev ve Yol Karşılaşması';
      if (!giyilebilir) esyaMod = 'vitrin';
      const modBar = giyilebilir
        ? `<div class="lv-modbar" role="group" aria-label="Görünüm"><button type="button" data-lvmod="vitrin" class="${esyaMod === 'vitrin' ? 'sec' : ''}">Eşya vitrini</button><button type="button" data-lvmod="giy" class="${esyaMod === 'giy' ? 'sec' : ''}">Derviş üstünde gör</button></div>`
        : '';
      if (esyaMod === 'giy' && giyilebilir) {
        sahneHtml = `${modBar}<button type="button" class="lv-fig-btn" data-lvtepki="dervis" aria-label="Derviş üstünde ${esc(ad)}"><svg class="lv-fig" viewBox="-26 -84 346 716" aria-hidden="true"><g class="lv-kukla">${typeof dervisSvg !== 'undefined' ? dervisSvg(secTip, { tk: [ad], kolsuz: 1 }) : ''}</g></svg><span class="lv-ipucu">Hareket için dervişe dokun</span></button><div class="lv-tipbar">${TIP_SIRASI.map(t => `<button type="button" data-lvtip="${t}" class="${secTip === t ? 'sec' : ''}">${TIP_AD[t]}</button>`).join('')}</div>`;
        dervisVeri = { tip: secTip, tk: [ad] };
      } else {
        sahneHtml = `${modBar}<button type="button" class="lv-esya-btn" data-lvtepki="esya" aria-label="${esc(ad)} parlat"><div class="lv-halka" aria-hidden="true"></div><svg class="lv-buyuk-ik" viewBox="0 0 48 48" aria-hidden="true">${e[3] || ''}</svg><span class="lv-ipucu">Parlatmak için dokun</span></button>`;
      }
      const tNot = ESYA_TARIH[ad] || '';
      bilgiHtml = `<span class="lv-etiket">${esc(yer)} · ${esc(kaynak)}</span><h3>${esc(ad)}</h3><p class="lv-kural">${esc(e[1])}</p><p class="lv-metin">${esc(e[2])}</p>${tarihBlok(tNot, 'Kültür ve tarih notu')}${sozlukBag(ad + ' ' + e[2] + ' ' + tNot)}`;
    } else if (tur === 'son') {
      katAd = 'Sonlar';
      const [id, s] = oge,
        sahneVar = !!window.SONSAHNE?.var?.(id),
        defter = typeof DEFTER !== 'undefined' ? DEFTER[id] : '',
        ipucu = window.MIRAS?.SON_IPUCU?.[id] || '',
        res = SON_RESIM[id] || 'sahne_yol';
      vurgu = SON_RENK[id] || '#f3cf6a';
      parRenk = vurgu;
      sahneHtml = `<div class="lv-manzara" style="background-image:url(${RESIM(res)})"></div><div class="lv-son-orta"><span class="lv-son-rozet">Açılan Son</span><strong>${esc(s[0])}</strong>${sahneVar ? `<button type="button" class="lv-izle-btn" data-lvson="${esc(id)}">▶ Büyük sahneyi yeniden izle</button><div class="lv-tipbar">${TIP_SIRASI.map(t => `<button type="button" data-lvtip="${t}" class="${secTip === t ? 'sec' : ''}">${TIP_AD[t]}</button>`).join('')}</div>` : ''}</div>`;
      bilgiHtml = `<span class="lv-etiket">Yolun Sonu</span><h3>${esc(s[0])}</h3><p class="lv-metin">${esc(yerel(s[1]))}</p>${defter ? `<section class="lv-defter"><h4>Devletin defteri</h4><p>${esc(yerel(defter))}</p></section>` : ''}${ipucu ? `<p class="lv-ipnot"><b>Nasıl açılır:</b> ${esc(ipucu)}</p>` : ''}${sozlukBag(s[0] + ' ' + s[1])}`;
    } else if (tur === 'dus') {
      katAd = 'Düşler';
      const res = dusResim(oge),
        ik = (typeof DUS_IK !== 'undefined' && DUS_IK[oge.id]) || '',
        kaynak = oge.tip ? `${TIP_AD[oge.tip] || 'Özel derviş'} özel düşü` : 'Heyhat Sahrası · Kapı düşü';
      vurgu = '#b9a3ff';
      parRenk = '#d8ccff';
      parTip = 'dus';
      const secenekler = (oge.c || [])
        .map(x => (Array.isArray(x) ? x[0] : ''))
        .filter(Boolean)
        .slice(0, 4);
      sahneHtml = `<div class="lv-manzara lv-dus-fon" style="background-image:url(${RESIM(res)})"></div><button type="button" class="lv-esya-btn lv-dus-btn" data-lvtepki="dus" aria-label="Düş mührüne dokun"><div class="lv-halka" aria-hidden="true"></div><svg class="lv-buyuk-ik" viewBox="0 0 64 64" aria-hidden="true">${ik}</svg><span class="lv-ipucu">Kumda yankı için dokun</span></button>`;
      bilgiHtml = `<span class="lv-etiket">${esc(kaynak)}</span><h3>${esc(oge.kapi || oge.b)}</h3>${oge.kapi && oge.kapi !== oge.b ? `<p class="lv-altbas">${esc(oge.b)}</p>` : ''}<p class="lv-metin">${esc(oge.x)}</p>${secenekler.length ? `<section class="lv-yollar"><h4>Düşte önünde açılan yollar</h4><ul>${secenekler.map(q => `<li>${esc(q)}</li>`).join('')}</ul></section>` : ''}${tarihBlok(oge.n, 'Tarih notu')}${sozlukBag(oge.b + ' ' + oge.x)}`;
    } else if (tur === 'hat') {
      katAd = 'Hatıralar';
      const res = hatResim(oge),
        etiket = oge.zn || /^zn_/.test(oge.id) ? 'Zindan Hatırası' : 'Yolun Geri Dönen Yankısı';
      vurgu = '#f0bd3a';
      parRenk = '#ffe299';
      sahneHtml = `<div class="lv-manzara" style="background-image:url(${RESIM(res)})"></div><button type="button" class="lv-hat-muhur" data-lvtepki="hat" aria-label="Hatırayı tazele"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#8e1d16" stroke="#f3cf6a" stroke-width="2.5"/><path d="M16 24h16M24 16v16" stroke="#f3cf6a" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="24" r="13" fill="none" stroke="#f3cf6a" stroke-width="1.4" stroke-dasharray="3 3"/></svg><span class="lv-ipucu">Yankıyı tazele</span></button>`;
      bilgiHtml = `<span class="lv-etiket">${esc(etiket)}</span><h3>${esc(oge.b)}</h3><p class="lv-metin">${esc(oge.x)}</p>${tarihBlok(oge.n, 'Tarih notu')}${sozlukBag(oge.b + ' ' + oge.x + ' ' + (oge.n || ''))}`;
    } else if (tur === 'cile') {
      katAd = 'Çileler';
      const ok = !!oge._acik;
      vurgu = oge.r || '#b5352a';
      parRenk = vurgu;
      parTip = 'cile';
      sahneHtml = `<button type="button" class="lv-esya-btn lv-cile-btn" data-lvtepki="cile" aria-label="${esc(oge.ad)} mührüne dokun"><div class="lv-halka" aria-hidden="true"></div><svg class="lv-buyuk-ik" viewBox="0 0 48 48" aria-hidden="true">${oge.ik || ''}</svg><span class="lv-ipucu">${ok ? 'Yanan mühre dokun' : 'Çile yemini'}</span></button>`;
      bilgiHtml = `<span class="lv-etiket">${ok ? 'Mühürlenmiş Çile' : 'İsteğe Bağlı Ustalık Çilesi'}</span><h3>${esc(oge.ad)}</h3><blockquote class="lv-sozblok">“${esc(oge.soz)}”</blockquote><p class="lv-kural"><b>Yükü:</b> ${esc(oge.yuk)}</p><p class="lv-metin"><b>Ustalığın tadı:</b> ${esc(oge.tat)}</p><p class="lv-ipnot">${ok ? `Bu çileyle yolu düşmeden tamamladın; <b>${esc(oge.muhur)}</b> artık seninle.` : 'Yeni oyuna başlarken Çile ve Emanet kutusundan seçip yolu düşmeden bitirirsen mührü yanar.'}</p>`;
    } else if (tur === 'emanet') {
      katAd = 'Tekke Emaneti';
      const e = typeof ESYALAR !== 'undefined' ? ESYALAR[oge.esya] : null,
        y = window.MIRAS?.YAMALAR?.[oge.yama],
        tip = oge.tip || 'meczup';
      secTip = tip;
      vurgu = y?.r || '#c9932e';
      parRenk = '#ffe08a';
      sahneHtml = `<button type="button" class="lv-fig-btn" data-lvtepki="dervis" aria-label="${esc(oge.ad)} emaneti"><svg class="lv-fig" viewBox="-26 -84 346 716" aria-hidden="true"><g class="lv-kukla">${typeof dervisSvg !== 'undefined' ? dervisSvg(tip, { tk: [oge.esya], kolsuz: 1 }) : ''}</g></svg><span class="lv-ipucu">${esc(oge.ad)} · Selam için dokun</span></button>`;
      const tNot = ESYA_TARIH[oge.esya] || '';
      bilgiHtml = `<span class="lv-etiket">${esc(TIP_AD[tip] || 'Derviş')} · ${oge.yil}${oge.sonad ? ' · ' + esc(oge.sonad) : ''}</span><h3>${esc(oge.esya)}${y ? ` <small>(${esc(y.ad)})</small>` : ''}</h3><p class="lv-altbas">${esc(oge.ad)} tarafından tekke rafına bırakıldı.</p>${e ? `<p class="lv-kural">${esc(e[1])}${y ? ` · ${esc(y.arti)}, ${esc(y.yuk)}` : ''}</p><p class="lv-metin">${esc(e[2])}</p>` : ''}${y ? `<p class="lv-ipnot"><b>${esc(y.ad)}:</b> “${esc(y.soz)}”</p>` : ''}${tarihBlok(tNot, 'Kültür ve tarih notu')}`;
    }

    const cok = liste.length > 1,
      zatenAcik = !!kok.querySelector('.lv-kutu');
    kok.innerHTML = `<div class="lv-kutu lv-${tur}${zatenAcik ? ' lv-gecis' : ''}" style="--lv:${vurgu}">
<div class="lv-ust">
  <span class="lv-sayac">${esc(katAd)} <b>${sira + 1}/${liste.length}</b></span>
  <div class="lv-gec">${cok ? '<button type="button" data-lv="on" aria-label="Önceki">‹ Önceki</button><button type="button" data-lv="son" aria-label="Sonraki">Sonraki ›</button>' : ''}<button type="button" class="lv-kapa" data-lv="kapat">Kapat</button></div>
</div>
<div class="lv-gov">
  <div class="lv-sah"><canvas class="lv-par" aria-hidden="true"></canvas>${sahneHtml}<p class="lv-fisil" role="status" aria-live="polite"></p></div>
  <article class="lv-bilgi" tabindex="0">${bilgiHtml}</article>
</div>
</div>`;

    // Canlı kukla bağla (Pir ya da Derviş varsa)
    const kg = kok.querySelector('.lv-kukla');
    if (kg && window.KUKLA) {
      if (pirVeri) {
        const k = new KUKLA.Kukla(kg, {
          ten: pirVeri.deri || '#e3b48c',
          kol: pirVeri.cubbe || pirVeri.deri || '#e3b48c',
          acik: () => acik && !kok.hidden,
        });
        KUKLA.ekle(k);
        kukla = k;
        if (!window.AZ) setTimeout(() => kukla === k && k.oyna('kalp'), 260);
      } else if (dervisVeri) {
        kukla = KUKLA.dervis(kg, dervisVeri.tip, {
          tk: dervisVeri.tk,
          kol:
            window.GIYIM?.kol?.(dervisVeri.tip, dervisVeri.tk) ||
            KILIK?.[dervisVeri.tip]?.kolRenk ||
            KILIK?.[dervisVeri.tip]?.ten,
          acik: () => acik && !kok.hidden,
        });
      }
    }

    parBasla(parRenk, parTip);
  }

  function ac(t, L, idx = 0) {
    if (!L || !L.length) return;
    kokKur();
    odak = document.activeElement;
    tur = t;
    liste = L;
    sira = Math.max(0, Math.min(L.length - 1, idx));
    esyaMod = 'vitrin';
    acik = 1;
    ciz();
    kok.hidden = false;
    kok.querySelector('.lv-kapa')?.focus?.({ preventScroll: true });
    ses(t === 'pir' ? 'pir' : t === 'dus' ? 'dus' : 'kart');
  }

  function kapat() {
    if (!acik || !kok) return;
    acik = 0;
    ses('tik');
    kuklaTemiz();
    parDur();
    clearTimeout(fisilSaat);
    kok.hidden = true;
    kok.innerHTML = '';
    odak?.isConnected && odak.focus({ preventScroll: true });
    odak = null;
  }

  window.LEVHA = { ac, kapat, acikMi: () => !!acik, ESYA_TARIH };
}
