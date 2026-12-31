// ANLAR: oyunun ortasındaki kısa sahneler. Her biri birkaç saniye sürer, bir dokunuşla geçilir.
// Sahne araçları sonsahne.js'ten gelir (SONSAHNE.kisa). Hareket kapalıysa ya da sahne açılamazsa oyun hiç beklemeden sürer.
{
  const S = Math.sin,
    TAU = Math.PI * 2,
    n1 = x => x.toFixed(1),
    kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    yum = u => u * u * (3 - 2 * u),
    kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const ac = (o, kur, f) => {
    if (document.hidden || !window.SONSAHNE.kisa(o, kur, f)) f?.();
  };
  // görünür zar: sahnenin üstüne düşer
  const zarlar = (A, ge, z, ad) =>
    A.sonra(ge, () => {
      A.ses('zar');
      const d = CANLI.zarAt(document.getElementById('sonsahne'), z, ad);
      A.sonra(1.95, () => d?.remove?.());
    });
  const yazi = (x, y, s, ek = '') =>
    `<text x="${x}" y="${y}" text-anchor="middle" class="an-dize" ${ek}>${kac(s)}</text>`;
  // yaranın mührü: ışıklı bir gül içinde, sahnenin tepesinde
  const muhur = (id, x, y, b) =>
    `<g transform="translate(${x} ${y}) scale(${b})"><g class="an-muhur"><circle r="104" fill="#ffb45a" opacity=".22"/><g class="an-don">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0-60Q-19-82 0-100 19-82 0-60z" fill="${i % 2 ? '#e0a92e' : '#c22f25'}" ${cz(2.4)}/>`).join('')}</g><circle r="62" fill="#fdf0cc" ${cz(4)}/><circle r="54" fill="none" stroke="#c22f25" stroke-width="2.600"/><g transform="scale(2.700) translate(-16 -16)" stroke="#2a1a18" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round" fill="none">${YARA[id][5]}</g></g></g>`;

  // ——— DEYİŞLE ARA BULMAK ——— o: {tip, tk, iki: [tip, tip], dize: [4 dize], zar, ad, oldu, yarim, soz}
  function ara(o, f) {
    ac(
      { baslik: 'Aralarına bir deyiş', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('yeni_meclis');
        const d = A.P('dervis', 800, 676, 0.56, { yon: -1 }),
          a = A.P(o.iki[0], 560, 770, 0.68, { yon: -1 }),
          b = A.P(o.iki[1], 1040, 770, 0.68, { yon: 1 });
        const otur = { yere: 1, bak: 0.9, on: [214, 316, -1, 0], ar: [78, 316, 1, 0], kas: -0.8 };
        a.k.durus(otur);
        b.k.durus(otur);
        d.k.durus({ yere: 0.6, bos: 1 });
        A.atesYak(800, 778, 1.05);
        const c = A.koy(
            `<g class="an-cur"><path d="M-24 0h48q-4 24-24 24T-24 0z" fill="#c98a4a" ${cz(3)}/><ellipse rx="24" ry="6" fill="#8e1d16" ${cz(2.4)}/></g>`,
            1,
          ),
          yer = { d: [800, 560], a: [632, 640], b: [968, 640] },
          yol = [
            [0.6, 1.5, 'd', 'a'],
            [2.1, 3.1, 'a', 'b'],
            [3.7, 4.5, 'b', 'd'],
          ];
        A.her(() => {
          const t = A.zaman();
          let [x, y] = yer.d;
          for (const [t0, t1, p, q] of yol)
            if (t >= t0) {
              const u = yum(kis((t - t0) / (t1 - t0)));
              x = yer[p][0] + (yer[q][0] - yer[p][0]) * u;
              y = yer[p][1] + (yer[q][1] - yer[p][1]) * u - S(u * Math.PI) * 96;
            }
          c.setAttribute('transform', `translate(${n1(x)} ${n1(y)})`);
        });
        d.soz(0.5, 4.2);
        A.sonra(0.7, A.basliksiz);
        // her dize ateşi kendi rengine boyar: sofra ve aşk altına, kavga ve taşlama kızıla
        const boya = n => {
          const q = A.ates()[0],
            c = n < 0 ? ['#f2a51e', '#ffd24a', '#fffbe0'] : ['#a80f12', '#e8321c', '#ffb04a'];
          if (!q || !n) return;
          q.r = n < 0 ? ['#ffd76a88', '#ffc02a00'] : ['#ff3a1c88', '#d0100000'];
          q.s = n < 0 ? 1.25 : 1.1;
          q.e.forEach((e, i) => {
            e.style.transition = 'fill .6s';
            e.style.fill = window.TEMASVG ? TEMASVG.renk(c[i]) : c[i];
          });
          A.sac(n < 0 ? 16 : 34, () => ({
            ...A.KIV(800, 730),
            r: n < 0 ? '#ffe08a' : '#ff5a2a',
            vx: A.ar(-1, 1) * (n < 0 ? 70 : 260),
            vy: A.ar(-300, -110),
          }));
          for (const k of [a, b])
            k.k.durus(n < 0 ? { ...otur, kas: 0.6, gul: 0.3, bas: 6 } : { ...otur, kas: -1.3, eg: 7, bas: -3 });
        };
        // çok yayvan ekranda sahnenin üstü kırpılır, dizeler o kadar aşağı iner
        const kirp = 900 - (1600 * innerHeight) / innerWidth,
          tepe = kirp > 60 ? `transform="translate(240 ${kirp - 10}) scale(.7)"` : '';
        o.dize.forEach((s, i) =>
          A.sonra(0.7 + i * 1.02, () => {
            boya(o.ton?.[i]);
            A.koy(`<g ${tepe}>${yazi(800, 92 + i * 74, s, `style="fill:${i > 2 ? '#ffd76a' : '#fff3d6'}"`)}</g>`, 1);
            if (o.uyak && i === 2)
              A.belir(
                A.koy(
                  `<g ${tepe}><g class="an-dize"><path d="M1086 80q34 74 0 148M1103 154h18" fill="none" stroke="#ffd76a" stroke-width="5" stroke-linecap="round"/></g></g>`,
                  1,
                ),
                0.8,
              );
            A.sac(9, () => ({ ...A.DUMAN(800, 700, 1.3), vy: A.ar(-190, -110), o: A.ar(2, 3.4) }));
          }),
        );
        a.j('dusun', 1.6);
        b.j('dusun', 3.2);
        zarlar(A, 4.9, o.zar, o.ad);
        A.sonra(6.9, () => {
          for (const e of A.ON.querySelectorAll('.an-dize')) e.classList.add('git');
          if (o.oldu) {
            boya(-1);
            A.ses('tuttu');
            for (const k of [a, b]) k.k.durus({ yere: 1, bak: 0.9, gul: 0.7, kas: 0.5, on: [176, 262, -1, 1], bas: 8 });
            for (const [k, ge] of [
              [a, 0],
              [b, 0.25],
            ])
              for (const s of [0, 0.6])
                A.sonra(ge + s, () =>
                  k.k.oyna([
                    [0, { ...k.k.temel, bas: 17 }],
                    [0.3, k.k.temel],
                  ]),
                );
            A.sac(46, () => ({ ...A.KIV(800, 740), vx: A.ar(-240, 240), vy: A.ar(-420, -120), o: A.ar(0.9, 2) }));
          } else {
            A.ses('olmadi');
            b.k.durus({ kas: -1, bas: 5 });
            A.sonra(0.5, () => b.yuru(1420, 210));
            a.k.durus({ ...otur, bas: 12, kas: 0.8 });
            for (const q of A.ates()) q.s = 0.55;
          }
          d.j(o.oldu ? 'kalp' : 'utan');
          A.yaz(o.soz);
        });
        A.bitir(9.6);
      },
      f,
    );
  }

  // ——— SAHTE İZ ——— o: {tip, tk, kim: izci|emin, yon: 1|-1, adak, tuttu, zar, ad, soz}
  function iz(o, f) {
    const yon = o.yon;
    ac(
      { baslik: o.kim === 'emin' ? 'Olmayan köy' : 'Yanlış iz', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('yeni_fisilti');
        const d = A.P('dervis', 700, 724, 0.74, { yon: 1 }),
          c = A.P(o.adak ? 'coban' : 'koylu', 960, 724, 0.74, { yon: 1 });
        d.j('fisil', 0.3).soz(0.4, 2);
        c.k.durus({ bak: 1, kas: 0.8 });
        c.j('sor', 0.9).j('goster', 2.1);
        // fısıltı: seçilen yöne kıvrılan gümüş duman
        const y0 = 430;
        let ak = 0;
        A.her(dt => {
          const t = A.zaman();
          if (ak || t < 0.7) return;
          for (let i = 0; i < 2; i++) {
            const u = kis((t - 0.7) / 1.9),
              x = 820 + yon * u * 700;
            A.sac(1, () => ({
              ...A.DUMAN(x, y0 - S(u * 9) * 46 - u * 60, 0.95),
              r: i ? '#dfe6ff' : '#f6e8ff',
              vx: yon * A.ar(20, 70),
              vy: A.ar(-26, 6),
              o: A.ar(1.6, 2.6),
            }));
          }
        });
        let ge = 2.7;
        if (o.zar) {
          zarlar(A, ge, o.zar, o.ad);
          ge += 1.9;
        }
        A.sonra(ge, () => {
          ak = 1;
          A.temizle();
          A.zemin('yeni_catal', 0.7);
          const at = o.kim === 'emin';
          // izini süren, seçilen yönün tersinden gelir; kanarsa o yana gider
          const bas = -yon,
            k = A.P(at ? 'emin' : 'hafiye', 800 + bas * 640, at ? 716 : 760, at ? 0.62 : 0.8, { hiz: 330 });
          let e = null,
            bin = null,
            r = '255,196,90',
            kizgin = 0,
            tit = 0;
          if (at) {
            // at arkada, eminin öne bakan bacağı ve dizgini önde
            e = A.koy(YAPIBUYUK.AT);
            k.g.querySelectorAll('.bacak,.ayak').forEach(q => (q.style.display = 'none'));
            bin = A.koy(YAPIBUYUK.BINICI, 1);
            k.k.durus({ on: [226, 300, 1, 0], ar: [96, 300, 1, 0], bas: 2 });
          }
          k.yuru(800 + bas * 170);
          A.her(() => {
            const t = A.zaman(),
              x = k.x,
              s = k.yon;
            if (e) {
              const hz = k.hz,
                f = k.f * 1.3,
                sek = Math.abs(S(f)) * 13 * hz,
                m = `translate(${n1(x)} ${n1(800 - sek)}) rotate(${n1((k.sah || 0) * -s)}) scale(${s * 1.25} 1.25)`;
              e.setAttribute('transform', m);
              bin.setAttribute('transform', m);
              k.zp = sek;
              YAPIBUYUK.atYuru(e, f, hz, t);
            }
            // fenerin ışığı; eminin feneri yok, yalnız kızınca kızarır
            if (at && !kizgin) return;
            const X = at ? x + s * 60 : x + s * 30 * k.b * 1.6,
              Y = at ? 420 : k.y - 604 * k.b + 330 * k.b,
              R = (at ? 200 : 250) * (0.94 + 0.06 * S(t * 9)),
              G = A.g.createRadialGradient(X, Y, 0, X, Y, R),
              o1 = tit > t ? (S(t * 47) > 0 ? 0.62 : 0.1) : 0.62;
            G.addColorStop(0, `rgba(${r},${o1})`);
            G.addColorStop(1, `rgba(${r},0)`);
            A.g.globalCompositeOperation = 'lighter';
            A.g.fillStyle = G;
            A.g.fillRect(X - R, Y - R, 2 * R, 2 * R);
            A.g.globalCompositeOperation = 'source-over';
          });
          A.sonra(1.75, () => {
            k.j('dusun');
            tit = A.zaman() + 0.8;
          });
          A.sonra(2.6, () => {
            A.yaz(o.soz);
            if (o.tuttu) {
              A.ses('tuttu');
              k.yuru(800 + yon * 1100, at ? 430 : 330);
              if (at) {
                k.sah = 14;
                A.sonra(0.45, () => (k.sah = 0));
              }
            } else {
              A.ses('olmadi');
              A.titre();
              r = '255,50,24';
              kizgin = 1;
              // fener kızarır, izci sana doğru büyür
              k.bak(-yon).k.durus({ bak: 0, kas: -1, bas: 4 });
              const b0 = k.b,
                y1 = k.y,
                x0 = k.x,
                t0 = A.zaman();
              if (!at)
                k.oyun = () => {
                  const u = yum(kis((A.zaman() - t0) / 2));
                  k.b = b0 * (1 + 0.5 * u);
                  k.y = y1 + 150 * u;
                  k.x = k.h = x0 + (800 - x0) * u;
                  k.f += 0.22;
                  KUKLA.adimla(k.g, k.f, 1 - u);
                  k.k.adim(k.f, 1 - u);
                };
              else k.yuru(800 + bas * 420, 300);
            }
          });
          A.bitir(5.2);
        });
      },
      f,
    );
  }

  // ——— ESKİ DERVİŞİN GÖLGESİ ——— o: {tip, tk, eski: tip, ad, kirik: zindan|aclik}
  function golge(o, f) {
    ac(
      { baslik: 'Eski dervişin gölgesi', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('yeni_golge');
        const d = A.P('dervis', 610, 736, 0.76, { yon: 1 }),
          e = A.P('dervis', 1000, 724, 0.8, { yon: -1, tip: o.eski, solgun: 0 });
        e.gece(0.55, [120, 196, 194]);
        d.k.durus({ bak: 1 });
        // yolu yarıda biten ömür başı önde gelir: elinde zincir ya da boş çanak
        if (o.kirik) {
          e.k.durus({ bas: 14, omz: 6, kas: 1 });
          const h = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          h.innerHTML =
            o.kirik === 'zindan'
              ? [0, 1, 2, 3, 4]
                  .map(
                    i =>
                      `<ellipse cx="${108 + i * 22}" cy="${318 + Math.abs(2 - i) * -9}" rx="14" ry="8" fill="none" stroke="#dff2ee" stroke-width="6"/>`,
                  )
                  .join('')
              : '<path d="M112 306h76q-6 36-38 36t-38-36z" fill="#bfe0da" stroke="#2a5a5a" stroke-width="4"/><ellipse cx="150" cy="306" rx="38" ry="9" fill="#17343a"/>';
          e.g.append(h);
        }
        const sis = (n, sn, hz) =>
          A.sac(n, () => {
            const p = A.DUMAN(1000 + A.ar(-70, 70), 736 - A.ar(0, 440), 1.5);
            return { ...p, r: '#d6efe6', vx: A.ar(-hz, hz), vy: A.ar(-hz * 0.8, hz * 0.3), o: A.ar(1.2, 2.6) * sn };
          });
        for (let i = 0; i < 9; i++) A.sonra(0.25 + i * 0.13, () => sis(6, 1, 16));
        A.sonra(0.7, () => {
          A.ses('pir');
          e.sol(0.8, 1.5);
        });
        d.j('sor', 1.3);
        // gölge senin yaptığını yapar
        for (const [j, ge] of [
          ['selam', 2.2],
          ['kalp', 3.9],
        ]) {
          d.j(j, ge);
          e.j(j, ge + 0.22);
        }
        A.sonra(1.6, () =>
          A.yaz(
            o.kirik
              ? `${o.ad || 'Eski ömrün'} ${o.kirik === 'zindan' ? 'zincirini hâlâ taşıyordu' : 'çanağını uzattı, boştu'}. Bir şey istemedi.`
              : o.ad
                ? `${o.ad} bir an karşında durdu. Duman ondandı, bakış senden.`
                : 'Bir ömür önceki kendin, bir an karşında durdu.',
          ),
        );
        A.sonra(5.2, () => {
          for (let i = 0; i < 8; i++)
            A.sonra(i * 0.1, () => {
              sis(7, 1, 60);
              A.sac(10, () => ({ ...A.KUMT(1000, 736), r: '#d6efe6', o: A.ar(0.9, 2) }));
            });
          e.sol(0, 1.1);
        });
        A.bitir(6.6);
      },
      f,
    );
  }

  // ——— YARALI KAPILAR ——— o: {tip, tk, yara, yer, kim: [[tip, çizim]], soz}
  const DEVLET = new Set(
    'subasi,emin,hafiye,kahya,bey,asker,sipahi,molla,molla_,kadi_,tahsildar,yeniceri,bekci,cellat,odulcu,tuccar,bezirgan,kervan'.split(
      ',',
    ),
  );
  // her yaranın kendi hareketi: [dervişin jesti, etki(A, d, L)]
  const ETKI = {
    damga(A, d) {
      d.k.durus({ on: [288, 196, 0.5, 1], eg: 6, bas: 4, bak: 1 });
      A.sonra(0.5, () => {
        const e = A.koy(
          `<g transform="translate(${d.x + 108} ${d.y - 330})"><circle r="46" fill="#ff6a2a" opacity=".4" class="an-nabiz"/><path d="M-13-13h26v26h-26zM-8 13L8-13" fill="none" stroke="#fff0b0" stroke-width="6" class="an-kor"/></g>`,
          1,
        );
        A.belir(e, 0.6);
        A.sac(16, () => ({ ...A.KIV(d.x + 108, d.y - 300), o: A.ar(0.7, 1.6) }));
      });
    },
    cunun(A, d) {
      d.k.durus({ gul: 1, bas: -5, kas: 1, bak: 0.5, on: [262, 110, 1, 1] });
      A.belir(
        A.koy(
          `<g transform="translate(${d.x} ${d.y - 440})"><g class="an-sar">${['#d8481f', '#e0a92e', '#2f8f9a'].map((c, i) => `<path transform="rotate(${i * 120})" d="M0 0q70-40 118 16 26 60-34 84" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`).join('')}</g></g>`,
        ),
        0.8,
      );
      for (let i = 0; i < 5; i++) d.j([[0, { gul: 1, zip: 1, bas: -7 }], [0.3]], 0.5 + i * 0.45);
    },
    ses(A, d) {
      d.k.durus({ on: [222, 136, -1, 1], kas: 1, agz: 0.6, bas: -4, bak: 1 });
      for (let i = 0; i < 5; i++)
        A.sonra(0.4 + i * 0.42, () =>
          A.koy(
            `<circle cx="${d.x + 30}" cy="${d.y - 372}" r="60" fill="none" stroke="${i % 2 ? '#7fd0e0' : '#ffe08a'}" stroke-width="7" class="an-dalga"/>`,
            1,
          ),
        );
    },
    ofke(A, d) {
      d.k.durus({ on: [276, 190, 0.8, 0], kas: -1.4, bas: 6, eg: 4, bak: 1 });
      A.sonra(0.7, () => {
        A.titre();
        A.ses('olmadi');
      });
      for (let i = 0; i < 12; i++)
        A.sonra(0.3 + i * 0.2, () =>
          A.sac(5, () => ({
            ...A.KIV(d.x + 92, d.y - 310),
            r: A.ar(0, 1) < 0.5 ? '#ff5a2a' : '#ffc46a',
            b: A.ar(2, 5),
          })),
        );
    },
    ayak(A, d) {
      d.x -= 130;
      d.yuru(d.x + 130, 70);
      let sn = 0;
      const izle = () => {
        d.rot = S(d.f) * 7 * d.hz;
        if (d.hz && Math.floor(d.f / Math.PI) !== sn) {
          sn = Math.floor(d.f / Math.PI);
          A.sac(4, () => ({
            ...A.KUMT(d.x, d.y + 4),
            y: d.y + A.ar(-6, 6),
            vx: A.ar(-50, 30),
            vy: A.ar(-34, -8),
            o: A.ar(0.5, 1),
          }));
        }
      };
      A.her(izle);
    },
    lal(A, d) {
      d.k.durus({ on: [232, 186, 1, 1], kas: 1.2, bak: 1, bas: -2 });
      for (const ge of [0.4, 1.3]) d.j([[0, { agz: 0.9, on: [232, 176, 1, 1], kas: 1.4 }], [0.5]], ge);
      A.sonra(0.5, () => {
        const e = A.koy(
          `<g transform="translate(${d.x + 150} ${d.y - 500})"><path d="M-92-52q92-34 184 0 26 52 0 96-70 28-132 16l-52 44 10-56q-36-42-10-100z" fill="#fdf0cc" ${cz(4)}/>${['s', 'ö', 'z'].map((h, i) => `<text x="${-44 + i * 44}" y="18" text-anchor="middle" class="an-harf" style="animation-delay:${0.55 + i * 0.28}s">${h}</text>`).join('')}</g>`,
          1,
        );
        A.belir(e, 0.4);
      });
    },
    kov(A, d) {
      d.k.durus({ bak: 1, bas: 3, kas: 0.8, ar: [24, 226, -0.5, 1] });
      [0, 1, 2].forEach(i =>
        A.sonra(0.25 + i * 0.4, () => {
          const e = A.koy(
            `<g transform="translate(${d.x - 250 + i * 250} ${d.y - 156}) scale(1.500)" opacity=".8"><path d="M-62 90V-110Q0-210 62-110V90z" fill="#2a1730" ${cz(5)}/><g class="an-kapi"><path d="M-54 88V-106Q0-190 54-106V88z" fill="${['#8a5a34', '#5a6a8a', '#7a3a34'][i]}" ${cz(4)}/><path d="M0-150V88M-54-30H54" ${cz(3)}/><circle cx="14" r="6" fill="#e0a92e" ${cz(2)}/></g></g>`,
          );
          A.ORTA.insertBefore(e, A.ORTA.firstChild);
          A.sonra(0.34, () => A.ses('tik'));
          A.sonra(1.4, () => {
            e.style.transition = 'opacity .8s';
            e.style.opacity = 0;
          });
        }),
      );
    },
  };
  function yara(o, f) {
    ac(
      { baslik: YARA[o.yara][0], tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_' + o.yer);
        const d = A.P('dervis', o.kim.length ? 660 : 800, 730, 0.78, { yon: 1 });
        const L = o.kim.slice(0, 2).map(([t, c], i) => {
          const k = A.P(HAY[t] ? t : c || t, 980 + i * 190, 730 - i * 22, 0.74 - i * 0.05, { yon: HAY[t] ? -1 : 1 });
          k.dv = DEVLET.has(t);
          k.kr = HAY[t] ? 'ilgi' : '';
          return k;
        });
        A.yaz(o.soz);
        A.sonra(0.15, () => {
          A.ses('cerag');
          A.koy(muhur(o.yara, o.kim.length ? 850 : 1020, 214, 0.82), 1);
        });
        A.sonra(0.5, () => ETKI[o.yara](A, d, L));
        L.forEach((k, i) =>
          A.sonra(1.6 + i * 0.3, () => {
            if (k.kr) return k.j(k.kr);
            if (k.dv) {
              // görevli bir adım geri çekilir, başını çevirir
              k.sabit = -1;
              k.yuru(k.x + 80, 120);
              k.k.durus({ bak: -0.9, bas: 6, omz: -6, bdy: 5, kas: 0.9 });
              k.j('kork');
            } else {
              k.sabit = -1;
              k.yuru(k.x - 26, 80);
              k.k.durus({ bak: 1, bas: 6, kas: 0.9 });
              k.j('kalp', 0.4);
            }
          }),
        );
        A.bitir(4.3);
      },
      f,
    );
  }

  // ——— ZİNDAN ——— demir parmaklık öne iner, sahnedekiler arkasında kalır
  const KAFES = `<g class="an-kafes"><path d="M250-60H1350V-6H250z" fill="#4a4a58" ${cz(5)}/>${Array.from({ length: 9 }, (_, i) => `<path d="M${300 + i * 125} 0V760" stroke="#2a1a18" stroke-width="30"/><path d="M${300 + i * 125} 0V760" stroke="#6a6a7c" stroke-width="20"/><path d="M${295 + i * 125} 0V760" stroke="#9a9aac" stroke-width="4"/>`).join('')}<path d="M250 200H1350M250 520H1350" stroke="#2a1a18" stroke-width="30"/><path d="M250 200H1350M250 520H1350" stroke="#6a6a7c" stroke-width="20"/><path d="M1121 330h108v110h-108z" fill="#b98a3a" ${cz(5)}/><path d="M1175 366v40" stroke="#2a1a18" stroke-width="13" stroke-linecap="round"/><circle cx="1175" cy="368" r="13" fill="#2a1a18"/></g>`,
    ZEMZ = '<rect width="1600" height="900" fill="#0a0820" opacity=".3"/>',
    MUM = (x, y) =>
      `<g transform="translate(${x} ${y}) scale(1.700)"><path d="M-8 0v-28H8V0z" fill="#fff3d0" ${cz(2.4)}/><path d="M-17 0h34v6h-34z" fill="#b98a3a" ${cz(2.2)}/></g>`;
  function zindan(o, f) {
    ac(
      { baslik: 'Kale zindanı', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('sahne_zindan', 1, ZEMZ);
        const d = A.P('dervis', 560, 726, 0.76, { yon: 1, hiz: 260 }),
          b = A.P('bekci', 400, 736, 0.76, { yon: 1, hiz: 150 });
        d.k.durus({ bas: 9, kas: 1 });
        d.yuru(737);
        b.k.durus({ bak: 1, kas: -1 });
        A.koy(MUM(1040, 716));
        A.ates().push({ x: 1040, y: 676, s: 0.42, e: [], f: 1 });
        A.sonra(0.5, () => b.j('kiz'));
        A.sonra(1.1, () => b.yuru(120, 260));
        A.sonra(1.5, () => {
          const k = A.koy(KAFES, 1);
          k.firstChild.classList.add('in');
          A.sonra(0.42, () => {
            A.titre();
            A.ses('olmadi');
            A.sac(30, () => ({
              ...A.KUMT(A.ar(300, 1300), 770),
              y: 770,
              r: '#b9a98a',
              vy: A.ar(-90, -10),
              vx: A.ar(-90, 90),
              o: A.ar(0.5, 1.2),
            }));
          });
        });
        A.sonra(2.1, () => {
          A.yaz('Demir kapı arkandan indi. Yanında bir mum kaldı.');
          d.bak(-1).k.durus({ bak: 0 });
          d.j('gokbak', 0.3);
          d.k.durus({ yere: 0.9, bos: 1, bas: 8 });
        });
        A.bitir(5.4);
      },
      f,
    );
  }
  function cikis(o, f) {
    ac(
      { baslik: 'Kapı açıldı', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('sahne_zindan', 1, ZEMZ);
        const d = A.P('dervis', 737, 726, 0.76, { yon: 1, hiz: 200 });
        d.k.durus({ yere: 0.9, bos: 1, bas: 10 });
        const k = A.koy(KAFES, 1),
          z = A.koy(
            `<g transform="translate(737 706)">${[0, 1, 2, 3, 4].map(i => `<ellipse class="an-zincir" style="animation-delay:${0.5 + i * 0.06}s" cx="${-64 + i * 32}" cy="${-150 + Math.abs(i - 2) * -16}" rx="21" ry="12" fill="none" stroke="#2a1a18" stroke-width="13"/><ellipse class="an-zincir" style="animation-delay:${0.5 + i * 0.06}s" cx="${-64 + i * 32}" cy="${-150 + Math.abs(i - 2) * -16}" rx="21" ry="12" fill="none" stroke="#9a9aac" stroke-width="7"/>`).join('')}</g>`,
          ),
          I = A.koy('<path class="an-isik" d="M1600 120L560 700 620 900H1600z" fill="#ffe9a8"/>', 1);
        A.sonra(0.9, () => A.ses('tik'));
        A.sonra(1.1, () => k.firstChild.classList.add('kalk'));
        A.sonra(1.3, () => {
          I.firstChild.classList.add('ac');
          d.k.durus({ bak: 1 });
          d.j('gokbak');
        });
        A.sonra(2.1, () => {
          z.remove();
          d.yuru(1290, 230);
          A.yaz('Zincir yerde kaldı. Kapıdan içeri önce ışık girdi, sonra yol.');
        });
        A.sonra(3.7, () => {
          A.temizle();
          A.zemin('canli_kale', 0.8);
          A.ses('tuttu');
          const q = A.P('dervis', 420, 736, 0.74, { yon: 1, hiz: 210 });
          q.yuru(790);
          A.sonra(1.9, () => q.bak(-1).j('ac2'));
        });
        A.bitir(7.2);
      },
      f,
    );
  }

  // ——— YOLDAŞ ——— gelen ateşin başına oturur, küsen heybesini alıp karanlığa yürür
  const OTUR = { yere: 1, on: [214, 316, -1, 0], ar: [78, 316, 1, 0] };
  // Sofradakiler: yeni gelene de gidene de herkes kendi huyunca davranır
  const HUY = {
    durmus: { hos: k => k.k.durus({ ...OTUR, bak: -0.9, kas: -1.2, eg: 4 }), gel: 'yigit', git: 'omuz' },
    gulbahar: { hos: k => k.k.durus({ ...OTUR, bak: -0.9, gul: 0.6, kas: 0.5 }), gel: 'ac2', git: 'kalp' },
    mirza: { hos: k => k.k.durus({ ...OTUR, bak: -0.9, eg: 6, kas: 0.7 }), gel: 'dusun', git: 'yukari' },
    saban: { hos: k => k.k.durus({ ...OTUR, bak: -0.9, kas: 1.4, omz: 5 }), gel: 'kork', git: 'utan' },
    ayici_: { hos: k => k.k.durus({ ...OTUR, bak: -0.9, gul: 1, bas: 4 }), gel: 'cosku', git: 'gokbak' },
  };
  const oturt = (k, a, ge = 0) => k.k.oyna(a, ge, { yere: 1 });
  // o: {tip, tk, kim, ad, geldi, dost: [sofrada zaten oturanlar], soz: {dost: 'yeni gelene söylediği'}}
  function yoldas(o, f) {
    ac(
      { baslik: o.geldi ? o.ad + ' bölükte' : o.ad + ' gidiyor', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('yeni_meclis');
        const eski = (o.dost || []).filter(q => HUY[q]);
        // arkada kalanlar önce çizilir: ateşin arkası, sonra dervişin sağı
        const E = eski.map((q, i) => {
          const k = i ? A.P(q, 1262, 762, 0.66, { yon: -1 }) : A.P(q, 806, 690, 0.58, { yon: -1 });
          k.k.durus({ ...OTUR, bak: i ? 0.8 : 0.2, gul: q === 'ayici_' ? 0.6 : 0.2 });
          k.ne = q;
          return k;
        });
        const d = A.P('dervis', 1040, 770, 0.68, { yon: -1 });
        A.atesYak(800, 778, o.geldi ? 1.05 : 0.75);
        d.k.durus({ ...OTUR, bos: 1, bak: 0.8 });
        if (o.geldi) {
          const k = A.P(o.kim, 180, 770, 0.68, { yon: 1, hiz: 230 });
          k.yuru(560);
          d.j('selam', 1.1);
          E.forEach((q, i) => A.sonra(0.9 + i * 0.3, () => HUY[q.ne].hos(q)));
          A.sonra(2, () => k.j('kalp'));
          A.sonra(3.1, () => {
            k.k.durus({ ...OTUR, bak: 0.8, gul: 0.6 });
            d.k.durus({ ...OTUR, bos: 1, bak: 0.8, gul: 0.6 });
            A.ses('tuttu');
            A.sac(34, () => ({ ...A.KIV(800, 740), vx: A.ar(-200, 200), vy: A.ar(-380, -120), o: A.ar(0.8, 1.9) }));
            A.yaz(o.ad + ' ateşin başına oturdu. Sofra bir kişi büyüdü.');
          });
          // sofradakiler sırayla söz alır
          E.forEach((q, i) =>
            A.sonra(5 + i * 3, () => {
              const s = o.soz?.[q.ne];
              oturt(q, HUY[q.ne].gel);
              if (!s) return;
              q.soz(0.1, 2);
              A.yaz(s);
              oturt(k, HUY[q.ne].gel === 'kork' ? 'gul' : 'bak', 1.1);
            }),
          );
          A.bitir(E.length ? 5.2 + E.length * 3 : 5.8);
        } else {
          const k = A.P(o.kim, 560, 770, 0.68, { yon: 1, hiz: 150 });
          k.k.durus({ ...OTUR, bak: 0.8, kas: -0.8 });
          A.sonra(0.8, () => {
            k.k.durus({ kas: 0.6, bas: 5 });
            k.j('omuz', 0.5);
          });
          A.sonra(2.2, () => {
            const h = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            h.innerHTML = `<path d="M84 196L214 330" stroke="#5a3420" stroke-width="9"/><path d="M34 210q-26 66 14 92 48 12 66-26 4-48-28-76z" fill="#b5532f" ${cz(4)}/><path d="M40 236q34 14 66 2M36 262q34 16 74 2" fill="none" stroke="#ffd76a" stroke-width="6"/>`;
            k.g.append(h);
            k.yuru(140);
            k.sol(0.12, 2.6);
            for (const q of A.ates()) q.s *= 0.7;
            oturt(d, 'tasa', 0.5);
            E.forEach((q, i) => {
              q.k.durus({ ...OTUR, bak: -0.9, bas: 8, kas: 0.8 });
              oturt(q, HUY[q.ne].git, 0.3 + i * 0.5);
            });
            A.yaz(o.ad + ' heybesini aldı, karanlığa yürüdü. Ateş bir parmak alçaldı.');
          });
          A.sonra(3.6, () => d.k.durus({ ...OTUR, bos: 1, bas: 14, kas: 1 }));
          A.bitir(5.9);
        }
      },
      f,
    );
  }

  // ——— YENİDEN DOĞMAK ——— o: {tip, tk, eski, soz}
  function dogus(o, f) {
    ac(
      { baslik: 'Başka donda', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_ruya');
        const e = A.P('dervis', 800, 726, 0.78, { yon: -1, tip: o.eski });
        e.j('kalp', 0.3);
        A.sonra(1.3, () => {
          for (let i = 0; i < 9; i++) A.sonra(i * 0.12, () => A.sac(22, () => A.KUMT(800, 726)));
          e.sol(0, 1.3);
          A.ses('cerag');
        });
        // toz döner, ortada toplanır
        A.sonra(2.4, () => {
          const t0 = A.zaman(),
            T = Array.from({ length: 90 }, () => [A.ar(0, TAU), A.ar(180, 640), A.ar(0, 430), A.ar(2, 5)]);
          A.her(() => {
            const u = kis((A.zaman() - t0) / 1.7);
            if (u >= 1) return A.her(null);
            for (const [a, r, y, b] of T) {
              const q = a + u * 5,
                R = r * (1 - yum(u)) + 24;
              A.g.globalAlpha = 0.9 * Math.min(1, u * 4);
              A.g.fillStyle = b > 3.5 ? '#ffd9a0' : '#e8a860';
              A.g.beginPath();
              A.g.arc(800 + Math.cos(q) * R, 700 - y * (0.4 + 0.6 * u) + S(q) * R * 0.2, b, 0, 7);
              A.g.fill();
            }
            A.g.globalAlpha = 1;
          });
        });
        A.sonra(3.5, () => {
          e.sil();
          const d = A.P('dervis', 800, 726, 0.78, { yon: -1, solgun: 0 });
          d.k.durus({ yere: 1, bos: 1, bas: 12 });
          d.sol(1, 0.9);
          A.sonra(1.1, () => {
            d.k.durus({});
            d.j('gokbak', 0.2);
            d.j('ac2', 1.6);
            A.ses('pir');
            A.sac(40, () => ({ ...A.KIV(800, 640), vx: A.ar(-300, 300), vy: A.ar(-420, -60), o: A.ar(0.8, 2) }));
          });
        });
        A.sonra(4.4, () => A.yaz(o.soz));
        A.bitir(7.8);
      },
      f,
    );
  }

  // ——— YENİ MAKAM ——— o: {tip, tk, yol, ad, soz, dost: [tip]}
  const NISAN = {
    g: `<path d="M-3 20V-20h6v40z" fill="#f3e2bd" ${cz(2)}/><path d="M3-17q20-6 15 14-7-6-15-4z" fill="#dfe7ec" ${cz(2)}/>`,
    t: `<path d="M-17 6h34q-3 12-17 12T-17 6z" fill="#f3e2bd" ${cz(2)}/><path d="M0-20q12 14 0 24-12-10 0-24z" fill="#ffb24a" ${cz(2)}/>`,
    o: `<path d="M-19-2h38q-2 19-19 19T-19-2z" fill="#f3e2bd" ${cz(2)}/><path d="M-8-8q-4-6 0-11M2-8q-4-6 0-11M12-8q-4-6 0-11" fill="none" stroke="#fff3d6" stroke-width="3"/>`,
  };
  function makam(o, f) {
    ac(
      { baslik: o.ad, tip: o.tip, tk: o.tk },
      A => {
        A.zemin('arka_cem');
        o.dost.slice(0, 4).forEach((t, i) => {
          const k = A.P(t, [470, 1130, 330, 1270][i], 690, 0.6, { yon: i % 2 ? 1 : -1 });
          k.j('kalp', 2.7 + i * 0.12);
        });
        const p = A.P('seyh', 560, 740, 0.78, { yon: -1, hiz: 130 }),
          d = A.P('dervis', 880, 740, 0.78, { yon: 1 });
        p.sabit = -1;
        d.k.durus({ bak: 0, bas: 12, bdy: 9, on: [176, 236, -1, 1] });
        p.yuru(690);
        const n = A.koy(
          `<g><g class="an-nisan"><circle r="66" fill="#ffd76a" opacity=".35"/>${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 36})" d="M0-30Q-13-44 0-58 13-44 0-30z" fill="#e0a92e" ${cz(2.4)}/>`).join('')}<circle r="31" fill="${{ g: '#b5352a', t: '#1f7a45', o: '#1f6a86' }[o.yol]}" ${cz(4)}/>${NISAN[o.yol]}</g></g>`,
          1,
        );
        A.her(() => {
          const t = A.zaman(),
            u = yum(kis((t - 1.3) / 1.1));
          n.setAttribute(
            'transform',
            `translate(${n1(p.x + 100 + (d.x - 6 - p.x - 100) * u)} ${n1(500 - S(u * Math.PI) * 70 - 24 * u)}) scale(${(1 - 0.3 * u).toFixed(2)})`,
          );
        });
        p.j([[0, { on: [282, 214, 0.6, 1], bas: 5 }], [1.6]], 0.9);
        A.sonra(2.4, () => {
          A.ses('tuttu');
          A.sac(70, () => ({
            ...A.KIV(d.x, 540),
            vx: A.ar(-420, 420),
            vy: A.ar(-420, 120),
            o: A.ar(0.7, 1.8),
            r: A.ar(0, 1) < 0.5 ? '#ffd76a' : '#fff3c4',
          }));
          d.k.durus({ bak: 0 });
          d.j('ac2', 0.3);
          p.j('kalp', 0.3);
          A.yaz(o.soz);
        });
        A.bitir(5.6);
      },
      f,
    );
  }

  // ——— YARA ALMAK ——— mühür yukarıdan iner, derviş sendeler
  function yaraAl(o, f) {
    ac(
      { baslik: YARA[o.yara][0], tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_' + o.yer);
        const d = A.P('dervis', 800, 736, 0.8, { yon: -1 });
        A.sonra(0.3, () => {
          const m = A.koy(muhur(o.yara, 800, 226, 1.05), 1);
          m.querySelector('.an-muhur').classList.add('vur');
        });
        A.sonra(0.68, () => {
          A.titre();
          A.ses('olmadi');
          d.j('dustu');
          A.sac(40, () => ({
            ...A.KIV(800, 340),
            vx: A.ar(-420, 420),
            vy: A.ar(-200, 260),
            r: A.ar(0, 1) < 0.5 ? '#ff5a2a' : '#ffc46a',
            o: A.ar(0.5, 1.3),
          }));
        });
        A.sonra(1.3, () => A.yaz(o.soz));
        A.bitir(5.4);
      },
      f,
    );
  }

  // ——— YAPI KURMAK ——— o: {tip, tk, yapi, ad, yer, soz}
  function yapi(o, f) {
    ac(
      { baslik: o.ad, tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_' + o.yer);
        const X = 480,
          G = 640,
          Y = 742,
          h0 = 550,
          e = A.koy(
            `<defs><clipPath id="ankirp"><rect x="${X - 60}" width="${G + 120}" height="700"/></clipPath></defs><g clip-path="url(#ankirp)"><g transform="translate(800 ${Y})">${YAPIBUYUK.YAPI[o.yapi]}</g></g>`,
          ),
          r = e.querySelector('rect'),
          // bacanın ağzı ve ocağın içi, yapının ortasına göre
          baca = { ocak: [150, -500], asevi: [-124, -486] }[o.yapi];
        const L = [
          ['koylu', 250, 424],
          ['kadin', 1420, 1166],
          ['usta', 90, 290],
        ].map(([t, x, h], i) => {
          const k = A.P(t, x, 756 + i * 12, 0.66, { yon: x < 800 ? 1 : -1, hiz: 190 });
          const s = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          s.innerHTML = `<g transform="translate(150 292)"><path d="M-44 20q-14-46 26-50 52-4 60 26 4 32-24 34z" fill="${['#b9b3c6', '#c98a5e', '#a79a90'][i]}" ${cz(4)}/></g>`;
          k.g.append(s);
          k.k.durus({ on: [186, 300, -1, 0], ar: [112, 300, 1, 0], bak: 0.8 });
          k.yuru(h);
          k.tas = s;
          return k;
        });
        const d = A.P('dervis', 1310, 782, 0.7, { yon: -1 });
        d.k.durus({ bak: 0.8 });
        d.j('goster', 0.4);
        L.forEach((k, i) =>
          A.sonra(1.3 + i * 0.35, () => {
            k.tas.remove();
            k.k.durus({ bak: 0.8 });
            k.j('topla');
          }),
        );
        let v = 0;
        A.her(dt => {
          const t = A.zaman(),
            // üç kattan üç kerede yükselir
            u = [1.4, 2, 2.6].reduce((a, z) => a + yum(kis((t - z) / 0.4)) / 3, 0);
          r.setAttribute('y', n1(Y + 14 - h0 * u));
          if (t > 1.4 && t < 3 && Math.random() < dt * 26)
            A.sac(3, () => ({
              ...A.DUMAN(A.ar(X, X + G), Y, 1.1),
              r: '#e8d2a8',
              vy: A.ar(-50, -14),
              vx: A.ar(-50, 50),
              o: A.ar(0.7, 1.5),
            }));
          if (t > 3.2 && baca && (v += dt) > 0.1) {
            v = 0;
            A.sac(1, () => A.DUMAN(800 + baca[0], Y + baca[1], 1.2));
          }
        });
        for (const z of [1.45, 2.05, 2.65]) A.sonra(z, () => A.ses('adim'));
        A.sonra(3.1, () => {
          A.ses('tuttu');
          // örs başında ilk kıvılcım
          if (o.yapi === 'ocak')
            for (const z of [0, 0.7, 1.4])
              A.sonra(z, () =>
                A.sac(18, () => ({ ...A.KIV(866, Y - 92), vx: A.ar(-190, 190), vy: A.ar(-300, -60), o: A.ar(0.4, 1) })),
              );
          for (const k of L) k.j('cosku', A.ar(0, 0.3));
          d.j('kalp', 0.2);
          A.yaz(o.soz);
        });
        A.bitir(5.8);
      },
      f,
    );
  }

  // ——— GÖZCÜ ——— oyun her çizildiğinde bir öncekiyle karşılaştırılır; önemli bir şey olduysa sahnesi açılır.
  // Kayıt yüklenince yalnız not alınır, eski olaylar yeniden oynamaz
  let once = null;
  const cek = s => ({
    s,
    don: s.don || 0,
    zn: s.zn && !s.zn.ac ? 1 : 0,
    rut: { ...s.rut },
    dost: s.dost.map(d => d.id),
    yara: [...(s.yara || [])],
    yapi: new Set(Object.values(s.yapi || {})),
    bol: s.bol,
    kart: s.f === 'kart' ? s.kart : '',
    adim: s.adim,
    sg: s.sg || 0,
    dam: (s.kez?.dam || []).join(),
  });
  function bak(s, B) {
    const e = once,
      y = (once = cek(s));
    if (!e || s.f === 'yeni' || window.AZ || !document.getElementById('giris').hidden) return;
    if (window.OYUN?.egit.var() || window.SONSAHNE.acikMi()) return;
    const k = { tip: s.tip, tk: s.tk };
    // yeniden doğuş oyunun durumunu baştan kurar, öteki değişimler aynı durumun içinde olur
    if (y.don === e.don + 1 && !s.adim) return dogus({ ...k, eski: s.onk?.tip || s.tip, soz: B.don() });
    if (e.s !== s) return;
    if (!e.zn && y.zn) return zindan(k);
    if (e.zn && !y.zn && s.f === 'zar') return cikis(k);
    for (const v of ['g', 't', 'o'])
      if (y.rut[v] > e.rut[v]) return makam({ ...k, yol: v, ...B.rut(v), dost: y.dost.map(kim) });
    const g = y.dost.find(d => !e.dost.includes(d)),
      c = e.dost.find(d => !y.dost.includes(d));
    if (g || c)
      return yoldas({
        ...k,
        geldi: !!g,
        kim: kim(g || c),
        ad: B.ad(g || c),
        dost: y.dost.filter(d => d !== g).map(kim),
        soz: Object.fromEntries(y.dost.map(d => [kim(d), KARSILA[d]?.[g]])),
      });
    const w = y.yara.find(q => !e.yara.includes(q));
    if (w) return yaraAl({ ...k, yara: w, yer: yerli(), soz: YARA[w][3] });
    // aynı yapının ilki: bütün ömürde bir kez
    if (e.bol === y.bol)
      for (const q of y.yapi)
        if (!e.yapi.has(q) && !(s.yapg ??= []).includes(q)) {
          s.yapg.push(q);
          return yapi({ ...k, yapi: q, yer: yerli(), ad: YAPI[q].ad, soz: YAPI[q].t });
        }
    if (y.kart.startsWith('gl_') && (e.kart !== y.kart || e.adim !== y.adim)) {
      const g = B.eski();
      return golge({ ...k, ...g, kirik: window.OYUN.bilgi(y.kart).son?.includes(g.son) ? g.son : '' });
    }
    if (y.sg && y.sg !== e.sg) return sisGec(k);
    if (y.dam && y.dam !== e.dam && s.hv) return dam({ ...k, kis: s.d === 1, yagmur: s.hv.t === 'yagmur' });
  }
  const kim = d => (d === 'ayici' ? 'ayici_' : d),
    yerli = () => {
      const y = document.getElementById('zem').dataset.y;
      return y && !['zindan', 'ocak', 'saray', 'saray_oda'].includes(y) ? y : 'yol';
    };

  // ——— KIRMIZI BAYRAK ——— o: {tip, tk, yol: g|o|t, tuttu, zar, ad, yer, soz}. Direk, bez ve sonuç: yanar, sofraya serilir ya da gölgede kalır
  function bayrak(o, f) {
    ac(
      { baslik: 'Kırmızı bayrak', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_' + o.yer);
        const X = 850,
          Y = 752,
          BOY = 440,
          k = A.P(o.yol === 'g' ? 'asker' : 'kahya', 1090, 728, 0.7, { yon: 1 }),
          e = A.koy(
            `<ellipse cx="${X}" cy="${Y}" rx="46" ry="11" fill="#5b4128" opacity=".5"/><g class="direk"><path d="M${X} ${Y}V${Y - BOY}" stroke="#2a1a18" stroke-width="19" stroke-linecap="round"/><path d="M${X} ${Y - 4}V${Y - BOY + 4}" stroke="#8f5530" stroke-width="10" stroke-linecap="round"/><g class="bez"><path fill="#c9302a" ${cz(4)}/><g fill="#ffd76a"><circle cx="70" cy="58" r="9"/><circle cx="96" cy="58" r="9"/><circle cx="83" cy="38" r="9"/></g></g><path d="M${X - 15} ${Y - BOY}q15-26 30 0-15 13-30 0z" fill="#e0a92e" ${cz(3)}/></g>`,
          ),
          d = A.P('dervis', o.yol === 't' ? 740 : 480, 740, 0.78, { yon: 1 }),
          direk = e.querySelector('.direk'),
          bez = e.querySelector('.bez'),
          kumas = bez.querySelector('path');
        let egim = 0, // direğin yatması, derece
          in_ = 0, // bezin direkten aşağı kayması, 0-1
          ruz = 1, // rüzgâr
          tt = 9e9;
        A.her(() => {
          const t = A.zaman(),
            w = t * 4.2,
            s = (x, q = 1) => S(w - x / 34) * (6 + x / 11) * ruz * q,
            sark = (1 - ruz) * 70;
          kumas.setAttribute(
            'd',
            `M0 0Q50 ${n1(s(50) + sark * 0.2)} 100 ${n1(s(100) + sark * 0.6)}T190 ${n1(s(190) + sark)}L${n1(166 - sark * 0.3)} ${n1(52 + s(170) + sark)} ${n1(190 - sark * 0.4)} ${n1(104 + s(190) + sark)}Q140 ${n1(104 + s(140) + sark * 0.8)} 95 ${n1(104 + s(95) + sark * 0.6)}T0 104z`,
          );
          const u = kis(t - tt, 0, 9);
          if (o.yol === 'g')
            egim = o.tuttu ? u && Math.min(84, 84 * kis(u / 0.9) ** 2) : t > 0.7 && t < tt + 0.5 ? S(t * 9) * 2.4 : 0;
          if (o.yol === 'o' && o.tuttu) in_ = yum(kis(u / 1.1));
          if (o.yol === 't' && o.tuttu) ruz = 1 - 0.92 * yum(kis(u / 1.4));
          direk.setAttribute('transform', `rotate(${n1(egim)} ${X} ${Y})`);
          bez.setAttribute('transform', `translate(${X + 6} ${n1(Y - BOY + 16 + in_ * (BOY - 150))})`);
          bez.setAttribute('opacity', n1(o.tuttu && o.yol !== 't' ? 1 - kis((u - 0.9) / 0.35) : 1));
        });
        const Z = 2.7;
        if (o.yol === 'g') {
          d.yuru(X - 92, 330);
          d.j('yigit', 1.2);
        } else if (o.yol === 'o') {
          d.yuru(690, 200);
          const a = A.P('kadin', 330, 742, 0.72, { yon: 1 }),
            b = A.P('koylu', 210, 748, 0.72, { yon: 1 });
          a.yuru(565, 200);
          b.yuru(450, 200);
          d.j('fisil', 1.2);
        } else d.k.durus({ yere: 1, on: [176, 250, -1, 1], bas: 6 });
        zarlar(A, 0.6, o.zar, o.ad);
        A.sonra(Z, () => {
          tt = Z;
          A.ses(o.tuttu ? 'tuttu' : 'olmadi');
          if (o.yol === 'g' && o.tuttu) {
            d.j('cosku', 0.2);
            k.j('kork', 0.2);
            A.sonra(0.9, () => {
              // bez yerde buruşuk bir yığın olur, ateş onun üstünde yanar
              A.belir(
                A.koy(
                  `<g transform="translate(${X + 290} ${Y})"><path d="M-92 6q16-44 52-34 14-26 44-8 34-20 50 12 30 0 34 32-90 18-180-2z" fill="#c9302a" ${cz(4)}/><path d="M-46-24q8 16 0 26M8-34q-8 18 4 34" fill="none" ${cz(3)}/><circle cx="-18" cy="-10" r="7" fill="#ffd76a"/></g>`,
                ),
                0.3,
              );
              A.titre();
              A.sac(16, () => ({ ...A.DUMAN(X + 260, Y - 20, 1.2), vx: A.ar(-120, 120) }));
            });
            A.sonra(1.1, () => {
              A.atesYak(X + 290, Y - 6, 1.15);
              A.ses('cerag');
              A.sac(50, () => ({ ...A.KIV(X + 290, Y - 40), vx: A.ar(-190, 190), vy: A.ar(-420, -120) }));
            });
            A.sonra(1.3, () => k.yuru(1760, 330));
          } else if (o.yol === 'g') {
            k.yuru(1000, 330);
            A.P('asker', 1700, 736, 0.72, { yon: -1 }).yuru(1140, 420);
            d.j('dustu', 0.5);
          } else if (o.yol === 'o' && o.tuttu) {
            // bez sofra olur: ortada tek çanak
            A.sonra(1.05, () => {
              A.belir(
                A.koy(
                  `<ellipse cx="700" cy="744" rx="235" ry="36" fill="#c9302a" ${cz(4)}/><ellipse cx="700" cy="741" rx="208" ry="28" fill="none" stroke="#ffd76a" stroke-width="4" stroke-dasharray="14 10"/><g transform="translate(700 704)"><path d="M-58 0h116q-6 46-58 46T-58 0z" fill="#b8763a" ${cz(4)}/><ellipse rx="58" ry="13" fill="#f3dfae" ${cz(3)}/></g>`,
                  1,
                ),
                0.5,
              );
              A.ses('dolu');
              d.j('ac2');
            });
            for (let i = 0; i < 14; i++)
              A.sonra(1.2 + i * 0.14, () => A.sac(1, () => ({ ...A.DUMAN(700, 690, 0.9), vy: A.ar(-90, -50) })));
            k.yuru(1010, 120);
            k.j('utan', 1.4);
          } else if (o.yol === 'o') {
            const q = A.koy(
              `<path d="M-30-20h60v40h-60z" fill="#8e1d16" ${cz(3.4)}/><path d="M-24-14h48M-24-6h48" stroke="#ffd76a" stroke-width="3"/>`,
              1,
            );
            k.yuru(930, 260);
            A.sonra(1.2, () => k.yuru(1700, 230));
            const t0 = A.zaman(),
              tik = () => {
                const t = A.zaman() - t0;
                q.setAttribute('transform', `translate(${n1(t < 1.2 ? 850 : k.x + 40 * k.yon)} 560) rotate(-8)`);
                if (t < 4) A.sonra(0.03, tik);
              };
            tik();
            d.j('utan', 1);
          } else if (o.tuttu) {
            // dervişin gölgesi büyür, bayrağın üstüne düşer
            const g = A.koy(
              `<path d="M-150 0q-14-46 58-62-14-86 44-112 22-8 28-22-44-20-42-74 4-54 62-54t62 54q2 54-42 74 6 14 28 22 58 26 44 112 72 16 58 62z" fill="#140c24"/><g fill="none" stroke="#140c24"><circle cx="-66" cy="-246" r="11" stroke-width="5"/><circle cx="66" cy="-246" r="11" stroke-width="5"/><path d="M-118 0V-330" stroke-width="9"/></g>`,
              1,
            );
            A.belir(g, 1.2);
            g.style.opacity = 0.55;
            const t0 = A.zaman(),
              tik = () => {
                const u = yum(kis((A.zaman() - t0) / 1.6));
                g.setAttribute(
                  'transform',
                  `translate(${n1(790 + 130 * u)} ${n1(752 - 20 * u)}) scale(${(0.5 + 1.15 * u).toFixed(3)})`,
                );
                if (u < 1) A.sonra(0.03, tik);
              };
            tik();
            k.j('utan', 0.5);
            A.sonra(1.4, () => k.yuru(1780, 210));
          } else {
            k.bak(-1);
            k.j('gul', 0.3);
            d.k.durus({ yere: 1, on: [176, 250, -1, 1], bas: 18, eg: 8, kas: 1.2 });
          }
          A.yaz(o.soz);
        });
        A.bitir(Z + 4);
      },
      f,
    );
  }

  // ——— SİSE KARIŞMAK ——— bey toprağında bac isteyen, burnunun dibinden geçeni görmez
  const sisPerde = (A, n) => {
    for (let i = 0; i < n; i++)
      A.sac(1, () => ({
        ...A.DUMAN(A.ar(-300, 1500), A.ar(420, 860), 2.6),
        r: '#e6edf0',
        vx: A.ar(40, 110),
        vy: A.ar(-8, 8),
        o: A.ar(2.4, 4),
      }));
  };
  function sisGec(o, f) {
    ac(
      { baslik: 'Sise karıştın', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_yol', 1, '<rect width="1600" height="900" fill="#dfe6ea" opacity=".45"/>');
        A.koy(
          `<g transform="translate(1120 742)"><path d="M0 0V-330" stroke="#2a1a18" stroke-width="16" stroke-linecap="round"/><path d="M0 0V-330" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><path d="M4-326q60-26 110 0t90-6l-18 50 20 46q-50 22-100 0T4-228z" fill="#c22f25" ${cz(4)}/></g>`,
        );
        const b = A.P('kahya', 1010, 742, 0.76, { yon: 1, hiz: 70 }),
          d = A.P('dervis', 260, 770, 0.8, { yon: 1, hiz: 235, solgun: 0.5 });
        b.k.durus({ bak: 1, kas: 0.6 });
        b.j('gokbak', 0.4).j('sor', 2);
        d.k.durus({ eg: 6, bas: 6 });
        d.yuru(1420);
        for (let i = 0; i < 14; i++) A.sonra(i * 0.3, () => sisPerde(A, 9));
        A.sonra(1.6, () => A.yaz('Beyin adamı sise baktı, sis ona baktı. Bac isteyecek kimse bulamadı.'));
        A.sonra(2.5, () => b.bak(-1).j('dusun'));
        A.bitir(5.2);
      },
      f,
    );
  }
  // ——— DAM ONARMAK ——— fırtınada bir evin çatısı ya da ocağı
  function dam(o, f) {
    ac(
      { baslik: o.kis ? 'Sönmüş ocak' : 'Akan dam', tip: o.tip, tk: o.tk },
      A => {
        A.zemin('canli_koy', 1, '<rect width="1600" height="900" fill="#1a2440" opacity=".42"/>');
        const yag = () =>
          A.sac(5, () => ({
            x: A.ar(-300, 1600),
            y: A.ar(-60, 300),
            vx: 260,
            vy: A.ar(180, 300),
            r: '#ffffff',
            b: A.ar(3, 6),
            o: 3,
            w: 0,
          }));
        if (!o.kis)
          A.koy(
            `<g class="an-yag" stroke="#dbeaf5" stroke-width="3" stroke-linecap="round" opacity=".6">${Array.from(
              { length: 150 },
              (_, i) => {
                const x = (i * 397) % 1800,
                  y = ((i * 211) % 900) - 900;
                return `<path d="M${x} ${y}l-12 58M${x} ${y + 900}l-12 58"/>`;
              },
            ).join('')}</g>`,
            1,
          );
        if (o.kis) A.her(yag);
        // yarım ev: içi görünür, ocak ortada
        const ev = A.koy(
          `<g transform="translate(860 772)"><path d="M-250 0V-250H250V0z" fill="#e8d2a6" ${cz(5)}/><path d="M-210 0V-214H210V0z" fill="#5a3a2a"/><path d="M-300-240L0-420 300-240z" fill="#a8452c" ${cz(5)}/><path d="M-236-262h470M-176-298h350M-110-338h220" stroke="#6e2415" stroke-width="5"/><path class="an-delik" d="M50-352l66 6 34 50-56 14-60-18z" fill="#14203c" ${cz(4)}/></g>`,
        );
        const n = A.P('nine', 760, 768, 0.56, { yon: -1 }),
          c = A.P('cocuk', 950, 768, 0.5, { yon: 1 }),
          d = A.P('dervis', 430, 786, 0.74, { yon: 1, hiz: 240 });
        n.k.durus({ kas: 1, bas: 6 });
        c.j('kork', 0.2);
        const dl = ev.querySelector('.an-delik');
        let ak = 1;
        const q = o.kis
          ? null
          : A.koy(
              '<path d="M944 470L934 760" stroke="#cfe2f2" stroke-width="7" stroke-dasharray="26 18" class="an-damla"/>',
            );
        if (o.kis) dl.style.display = 'none';
        d.yuru(o.kis ? 610 : 560);
        d.j('topla', 1.5);
        A.sonra(2.1, () => {
          ak = 0;
          if (o.kis) A.atesYak(860, 762, 0.8);
          else {
            const t = A.koy(
              `<g transform="translate(962 455) rotate(24)"><g class="an-tahta"><path d="M-74-26H74V26H-74z" fill="#c98f5a" ${cz(5)}/><path d="M-62-6H60M-56 10H64" stroke="#8a5a34" stroke-width="4"/><circle cx="-60" r="6" fill="#2a1a18"/><circle cx="60" r="6" fill="#2a1a18"/></g></g>`,
              1,
            );
            A.sonra(0.3, () => {
              A.titre();
              q.remove();
              A.sac(16, () => ({ ...A.KIV(962, 455), r: '#ffe0a0', o: A.ar(0.4, 0.9) }));
            });
          }
          A.ses('tuttu');
        });
        A.sonra(2.7, () => {
          n.j('kalp');
          c.j('alkis');
          d.j('kalp', 0.3);
          A.yaz(
            o.kis
              ? 'Tipi bacadan içeri baktı, ateşi gördü, vazgeçti.'
              : 'Yağmur bir süre deliği aradı, bulamadı, komşuya gitti.',
          );
        });
        A.bitir(5.6);
      },
      f,
    );
  }

  // ——— SEMAH MEYDANI ——— ritim oynanırken derviş mumlu meydanda döner, her doğru vuruş bir mum yakar
  function meydan(n) {
    const o = document.getElementById('orta'),
      e = document.createElement('div');
    e.className = 'meydan';
    e.setAttribute('aria-hidden', 'true');
    const M = Array.from({ length: n }, (_, i) => {
      const a = Math.PI * (1.04 - (1.08 * i) / (n - 1)) * -1;
      return `<g class="mum" transform="translate(${n1(500 + Math.cos(a) * 415)} ${n1(352 + S(a) * 58)}) scale(1.150)"><circle class="hl" cy="-38" r="44"/><path d="M-7 0v-26h14V0z" fill="#fff3d0" ${cz(2.4)}/><path d="M-15 0h30v5h-30z" fill="#b98a3a" ${cz(2.2)}/><path class="al" d="M0-52q11 15 0 24-11-9 0-24z" fill="#ff9a2e" ${cz(1.6)}/></g>`;
    }).join('');
    e.innerHTML = `${RESIMCAN.svg('yeni_meydan', 'xMidYMax slice')}<svg viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice">${M}</svg>`;
    document.getElementById('zem').after(e);
    o.classList.add('meydanda');
    const L = e.querySelectorAll('.mum');
    return {
      yak: i => L[i]?.classList.add('yan'),
      son: i => L[i]?.classList.add('tut'),
      bosalt: () => L.forEach(q => q.classList.remove('yan', 'tut')),
      sil() {
        o.classList.remove('meydanda');
        e.classList.add('git');
        setTimeout(() => e.remove(), 500);
      },
    };
  }
  window.ANLAR = {
    ara,
    iz,
    golge,
    yara,
    meydan,
    bak,
    yerli,
    zindan,
    cikis,
    yoldas,
    dogus,
    makam,
    yaraAl,
    yapi,
    bayrak,
    sisGec,
    dam,
  };
}
