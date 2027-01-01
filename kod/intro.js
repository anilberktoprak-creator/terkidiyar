// GİRİŞ HİKÂYESİ: Muharrem Dede anlatır, Anıl dinler. Tıkladıkça ilerler
{
  const $ = i => document.getElementById(i);
  // Sahne: [resim, sözler, ses, ışık yeri]. Söz: ['d' dede | 'a' Anıl | 'A' şaşkın Anıl, metin]
  const SAHNELER = [
    [
      'ev',
      [
        ['a', 'Dede, uyuyamadım. Bir hikâye anlatsana.'],
        ['d', 'Gel Anıl, sobanın yanına gel, üşüme.'],
        [
          'd',
          'Sana bin beş yüz on dokuz yılını anlatayım. Yer yine burası, Tokat. Kale aynı kale, akan ses aynı Yeşilırmak.',
        ],
        ['a', 'İçinde padişah var mı?'],
        ['d', 'Var, ama uzakta. Yakında olan başkaları.'],
      ],
      'cerag',
      [82, 56],
    ],
    [
      'oba',
      [
        ['d', 'Eskiler anlatırdı: bir zaman tek kazan vardı, tek sürü, tek yol.'],
        ['d', 'Kazandan önce çocuk yerdi. Sonra hasta, sonra çalışan. Bey en son.'],
        ['A', 'Bey en son mu yermiş?'],
        ['d', 'En son. Toprağın sahibini de kimse sormazdı. Yağmurun mu, sabanın mı, kim bilecek?'],
      ],
      'kart',
      [54, 74],
    ],
    [
      'defter',
      [
        ['d', 'Sonra defter geldi. Kaç baş, kaç ocak, kaç dönüm. Köy yazıldı, sonra satıldı.'],
        ['a', 'İnsan kendi köyünde nasıl kiracı olur dede?'],
        ['d', 'Defterle olur yavrum. Bezirgân tarttı, kadı mühürledi, kâtip kuruttu. Hepsi çok düzgün bir yazıydı.'],
      ],
      'tik',
    ],
    [
      'caldiran',
      [
        ['d', 'Beş yıl önce Çaldıran’da iki hükümdar karşılaşmıştı. Biri kazandı.'],
        ['a', 'Kaybeden kimdi?'],
        ['d', 'Kaybedenler iki taraftaydı.'],
        ['d', 'Dönenlere “sen kimdensin” diye soruldu. Yanlış cevap veren yazıldı, sürüldü, bir daha sayılmadı.'],
      ],
      'nefir',
    ],
    [
      'sam',
      [
        [
          'd',
          'Ondan üç yüz yıl kadar önce, Şam’da bir adam bir mezarın üstüne oturdu. Adı Cemaleddin’di, Sâve’den gelmişti.',
        ],
        ['d', 'Saçını kazıdı. Sakalını, bıyığını kazıdı. En son kaşlarını.'],
        ['A', 'Kaşlarını da mı?'],
        ['d', 'Kaşlarını da. “Yüzüm kalmadı,” dedi sanki. “Şimdi bana kim bakarsa kendini görür.”'],
      ],
      'pir',
    ],
    [
      'kafile',
      [
        [
          'd',
          'Ona uyanlar çoğaldı. Kalender dediler, abdal dediler, ışık dediler, torlak dediler. Hiçbirini tarif edemediler.',
        ],
        ['a', 'Ayı gerçek ayı mı dede?'],
        ['d', 'Gerçek. Kim kimi gezdiriyordu, orası belli değildi.'],
        ['d', 'Mülkleri yoktu. Boyunlarında demir, sırtlarında post. Keşkül boşalınca üfler, dolunca bölüşürlerdi.'],
      ],
      'nefir',
    ],
    [
      'yuz',
      [
        ['d', '“Var olan ne ise Hak’tır,” derlerdi. Taş da, köpek de, geyik de.'],
        ['A', 'Ben de mi?'],
        ['d', 'Sen de.'],
        ['d', 'Kimi yüzde harf okurdu, kimi rüzgârda isim. Bu sözler bir köyde türkü olurdu, bir mahkemede suç.'],
      ],
      'pir',
    ],
    [
      'magara',
      [
        ['d', 'İşte o yıl, Turhal yakınında bir mağarada Celâl adında biri oturdu. “Beklenen geldi,” dediler.'],
        ['d', 'Topraksızlar geldi yanına, dirliği alınmışlar, oğlu dönmemişler. Her gece dağda bir ateş daha yandı.'],
        ['a', 'Sonra ne oldu?'],
        ['d', 'Acele etme. Bazısı deftere bile geçti, bazısını bir tek biz biliriz.'],
      ],
      'cerag',
      [50, 72],
    ],
    [
      'ustura',
      [
        ['d', 'O gece Işıklar zaviyesinde biri diz çöktü. Eski adını kapının dışında bırakmıştı.'],
        ['d', 'Pir usturayı biledi. “Bir kaş kaldı,” dedi. “Onu da alınca geri dönemezsin.”'],
        ['a', 'O kimdi dede?'],
        ['d', 'Kim dinliyorsa oydu.'],
      ],
      'tik',
      [50, 38],
    ],
    [
      'yol',
      [
        ['d', 'Şafak söktü. Arkasında zaviye, önünde yirmi dört konak, elinde boş bir keşkül.'],
        ['a', 'Kiminle yürüdü, nereye gitti?'],
        [
          'd',
          'Onu sen söyleyeceksin. Neyi yakıp neyi kuracağını, kimin önünde eğilip kimin önünde havlayacağını sen seçeceksin.',
        ],
        ['d', 'Ne dersin artık Anıl, macera başlıyor mu?'],
      ],
      'kart',
    ],
  ];
  const SON = [
    ['Başlasın dede!', null],
    [
      'Dede, sen bunları nereden biliyorsun?',
      'Bana da benim dedem anlattı. Ona da onunki. En baştaki kimdi, sorma. Hadi, soba sönmeden.',
    ],
    ['Biraz korkuyorum', 'Ben de korkmuştum. Korkan da yürüyen de aynı ayaktır. Hadi, elini ver.'],
  ];
  // --- akış
  let oyna = null;
  let n = 0,
    m = 0,
    bitince = null,
    acik = false,
    yaziyor = 0,
    kilit = 0;
  const kok = $('intro'),
    yazi = $('i-yazi'),
    sahne = $('i-sahne'),
    secim = $('i-secim');
  const ses = a => window.SES?.efekt(a);
  function yaz(soz) {
    const [kim, t] = typeof soz === 'string' ? ['d', soz] : soz,
      dede = kim === 'd';
    kok.dataset.kim = dede ? 'd' : 'a';
    $('i-ad').textContent = dede ? 'Muharrem Dede' : 'Anıl';
    $('i-anil').innerHTML = portreAnil(kim === 'A');
    oyna?.konus(kim, t);
    secim.innerHTML = '';
    clearTimeout(yaziyor);
    yazi.innerHTML = t
      .split(' ')
      .map((w, i) => `<span class="kel" style="animation-delay:${i * 45}ms">${w}</span>`)
      .join(' ');
    kok.classList.remove('hazir', 'hepsi');
    const bit = () => {
      yaziyor = 0;
      kok.classList.add('hazir');
    };
    if (AZ) bit();
    else yaziyor = setTimeout(bit, t.split(' ').length * 45 + 380);
  }
  function goster(yon) {
    const [r, L, s, isik] = SAHNELER[n],
      eski = sahne.querySelector('.is:last-child'),
      d = document.createElement('div');
    d.className = 'is' + (eski && !AZ ? (yon < 0 ? ' geri' : ' yeni') : '');
    d.innerHTML = `<div class="itab"><img src="${RESIM('arka_' + r)}" alt="" class="im_${r}">${isik ? `<i class="iisik" style="left:${isik[0]}%;top:${isik[1]}%"></i>` : ''}</div>`;
    sahne.append(d);
    oyna = window.HIKAYEOYNA?.tak(d.firstChild, r);
    kilit = 1;
    setTimeout(
      () => {
        eski?.remove();
        kilit = 0;
      },
      AZ || !eski ? 0 : 850,
    );
    const sn = SAHNELER[n + 1];
    if (sn) {
      window.HIKAYEOYNA?.hazirla(sn[0]);
    }
    $('i-nokta').innerHTML = SAHNELER.map((_, i) => `<i class="${i < n ? 'gecti' : i === n ? 'simdi' : ''}"></i>`).join(
      '',
    );
    yaz(L[m]);
    if (eski) ses(s);
  }
  function ileri() {
    if (!acik || kilit) return;
    if (yaziyor) {
      clearTimeout(yaziyor);
      yaziyor = 0;
      kok.classList.add('hepsi', 'hazir');
      return sor();
    }
    const L = SAHNELER[n][1];
    if (m < L.length - 1) {
      m++;
      yaz(L[m]);
      ses('tik');
      sor();
    } else if (n < SAHNELER.length - 1) {
      n++;
      m = 0;
      goster(1);
    }
  }
  function geri() {
    if (!acik || kilit) return;
    if (m > 0) {
      m--;
      yaz(SAHNELER[n][1][m]);
    } else if (n > 0) {
      n--;
      m = SAHNELER[n][1].length - 1;
      goster(-1);
    }
  }
  // Son sözde ok yerine cevaplar çıkar
  function sor() {
    if (n !== SAHNELER.length - 1 || m !== SAHNELER[n][1].length - 1 || secim.childElementCount) return;
    secim.innerHTML = SON.map(
      (s, i) =>
        `<button data-c="${i}" style="animation-delay:${AZ ? 0 : kok.classList.contains('hepsi') ? i * 0.09 : 1.1 + i * 0.12}s">${s[0]}</button>`,
    ).join('');
    kok.classList.add('soru');
  }
  function gorulmus() {
    try {
      return localStorage.getItem('terkidiyar_intro') === '2';
    } catch (e) {
      return false;
    }
  }
  function kapat() {
    if (!acik) return;
    acik = false;
    clearTimeout(yaziyor);
    yaziyor = 0;
    try {
      localStorage.setItem('terkidiyar_intro', '2');
    } catch (e) {}
    const f = () => {
      kok.hidden = true;
      kok.classList.remove('cik', 'soru');
      sahne.innerHTML = '';
    };
    bitince?.();
    if (AZ) f();
    else {
      kok.classList.add('cik');
      setTimeout(f, 1100);
    }
  }
  kok.addEventListener('click', ev => {
    window.SES?.bas();
    const b = ev.target.closest('button');
    if (!b) return !ev.target.closest('.i-kutu,.i-cubuk') && oyna?.oksa?.(ev.clientX, ev.clientY) ? 0 : ileri();
    if (b.id === 'i-atla') return kapat();
    if (b.id === 'i-geri') {
      kok.classList.remove('soru');
      return geri();
    }
    if (b.dataset.c) {
      const c = SON[b.dataset.c];
      if (!c[1]) {
        ses('nefir');
        return kapat();
      }
      yaz(c[1]);
      ses('cerag');
      secim.innerHTML = '<button data-c="0">Başlasın dede!</button>';
    }
  });
  addEventListener(
    'keydown',
    ev => {
      if (!acik || window.SOZLUK_?.acikMi()) return;
      if (ev.key === 'Escape') {
        ev.stopImmediatePropagation();
        if (gorulmus() || !$('i-atla').hidden) kapat();
      } else if (ev.key === 'ArrowLeft') {
        kok.classList.remove('soru');
        geri();
      } else if ((ev.key === ' ' || ev.key === 'Enter' || ev.key === 'ArrowRight') && !ev.target.closest?.('button')) {
        ev.preventDefault();
        window.SES?.bas();
        ileri();
      }
    },
    true,
  );
  // fareyle hafif derinlik
  kok.addEventListener('pointermove', ev => {
    if (AZ || ev.pointerType === 'touch') return;
    const x = ev.clientX / innerWidth - 0.5,
      y = ev.clientY / innerHeight - 0.5;
    kok.style.setProperty('--fx', (-x * 26).toFixed(1));
    kok.style.setProperty('--fy', (-y * 12).toFixed(1));
  });
  window.INTRO = {
    ac(f) {
      $('i-dede').innerHTML = portreDede();
      $('i-anil').innerHTML = portreAnil();
      bitince = f;
      acik = true;
      n = m = 0;
      kok.hidden = false;
      kok.classList.remove('cik', 'soru');
      // İlk kez gören de 2 saniye sonra isterse hikâyeyi geçebilir
      const atla = $('i-atla');
      atla.textContent = gorulmus() ? 'Atla' : 'Hikâyeyi geç';
      atla.hidden = !gorulmus();
      if (!gorulmus()) {
        setTimeout(() => {
          if (acik) atla.hidden = false;
        }, 2000);
      }
      sahne.innerHTML = '';
      goster(1);
      kok.focus({ preventScroll: true });
    },
    gorulmus,
    acikMi: () => acik,
  };
}
