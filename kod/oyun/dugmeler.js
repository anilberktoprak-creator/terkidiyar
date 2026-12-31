// DUGMELER: öteki düğmeler ve klavye
$('olay').addEventListener('input', ev => {
  if (ev.target.id === 'ad') S.ad = ev.target.value;
  if (ev.target.id === 'hepac') S.hep = +ev.target.checked;
  if (ev.target.name === 'zrl') {
    S.zrl = +ev.target.value;
    ev.target.closest('.kapisec').nextElementSibling.innerHTML = zorNe();
    ev.target
      .closest('.kapisec')
      .nextElementSibling.scrollIntoView({ block: 'nearest', behavior: AZ ? 'auto' : 'smooth' });
    ses('kart');
  }
  if (ev.target.name === 'tip') {
    S.tip = ev.target.value;
    $('tipne').innerHTML = tipNe();
    kilikGiy(S.tip);
    ses('kart');
  }
  const cileOzet = el => {
    const s = el.closest('.cile-kutu')?.querySelector('summary small');
    if (s)
      s.textContent =
        (S.cile?.length ? `${S.cile.length} çile seçili` : 'İsteğe bağlı ustalık mühürleri') +
        (S.emanet ? ` · Emanet: ${S.emanet.esya}` : '');
  };
  if (ev.target.name === 'cile') {
    const id = ev.target.value;
    S.cile = (S.cile || []).filter(x => x !== id);
    if (ev.target.checked) S.cile.push(id);
    cileOzet(ev.target);
    ses('tik');
  }
  if (ev.target.name === 'emanet') {
    const id = ev.target.value;
    S.emanet = id ? MIRAS.emanetler().find(x => x.id === id) || null : null;
    cileOzet(ev.target);
    ses('tik');
  }
  kayit();
});
$('defterim').addEventListener('click', defterTik);
$('mevsim').addEventListener('click', mevsimAc);
$('hava').addEventListener('click', mevsimAc);
$('mevbil').addEventListener('click', mevsimAc);
$('agdugme').addEventListener('click', () => agacAc());
const ODAK_SEC =
  'button:not([disabled]):not([hidden]),a[href],input:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
function odakTuzak(kok, ev) {
  const L = [...kok.querySelectorAll(ODAK_SEC)].filter(e => e.offsetParent !== null);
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
}
$('agac').addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (ev.target.id === 'agac' || b?.dataset.kapa) return agacKapa();
  if (b?.dataset.agsek) return agSekme(b.dataset.agsek);
  if (b?.dataset.kokdeg) return kokDeg();
  if (b?.dataset.dalac) return dalAc(b.dataset.dalac);
  if (b?.dataset.dal) {
    agSec = b.dataset.dal;
    ses('tik');
    agacCiz();
  }
});
addEventListener(
  'keydown',
  ev => {
    if ($('agac').hidden) return;
    if (ev.key === 'Tab') return odakTuzak($('agac'), ev);
    if (ev.key === 'Escape') {
      ev.stopImmediatePropagation();
      agacKapa();
    }
  },
  true,
);
$('andugme').addEventListener('click', () => {
  if (!yuruyor) anadoluAc();
});
$('anadolu').addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (ev.target.id === 'anadolu' || b?.dataset.kapa) return anadoluKapa();
  if (b?.dataset.git) return bolGec(b.dataset.git);
  if (b?.dataset.an) {
    anSec = b.dataset.an;
    ses('tik');
    anadoluCiz();
    $('anadolu').querySelector('.anyer.secili')?.focus();
  }
});
addEventListener(
  'keydown',
  ev => {
    if ($('anadolu').hidden) return;
    if (ev.key === 'Tab') return odakTuzak($('anadolu'), ev);
    if (ev.key === 'Escape') {
      ev.stopImmediatePropagation();
      anadoluKapa();
    }
  },
  true,
);
$('gvdugme').addEventListener('click', () => {
  if (S.f !== 'yeni') defterAc(dAcik ? '' : 'gorev');
});
$('gorevs').addEventListener('click', () => defterAc('gorev'));
$('topdugme').addEventListener('click', () => {
  if (S.f !== 'yeni') defterAc(dAcik === 'top' ? '' : 'top');
});
addEventListener(
  'keydown',
  ev => {
    if (!dAcik) return;
    if (ev.key === 'Tab') return odakTuzak($('defterim'), ev);
    if (ev.key === 'Escape') {
      ev.stopImmediatePropagation();
      if (!HEYBE.vazgec()) defterAc('');
    }
  },
  true,
);
$('dus3').addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (b) kapiSec(b.dataset.kap);
});
$('olcu').addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  acik = acik === b.dataset.o ? '' : b.dataset.o;
  olcuCiz(false);
  $('olcu').querySelector(`[data-o=${b.dataset.o}]`).focus();
});
// Geniş ekranda künye sağda üçüncü sütun, dar panelde tahtanın altında
$('panel').addEventListener('click', ev => {
  if (ev.target.closest('[data-o]')) {
    if (rutAcik || yaraAcik || bolukAcik) {
      rutAcik = yaraAcik = bolukAcik = '';
      kunyeCiz(false);
    }
  } else if (acik && ev.target.closest('[data-bl],[data-yr],[data-r]')) {
    acik = '';
    olcuCiz(false);
  }
  const a = ev.target.closest('[data-pac]');
  if (a) {
    panelAcik = !panelAcik;
    $('panel').classList.toggle('acik', panelAcik);
    a.setAttribute('aria-expanded', panelAcik);
  }
  const b = ev.target.closest('[data-bl]')?.dataset.bl;
  if (b) {
    bolukAcik = bolukAcik === b ? '' : b;
    kunyeCiz(false);
    $('kunye').querySelector(`[data-bl="${b}"]`)?.focus({ preventScroll: true });
  }
});
// açılan bilgi, dışarı basınca kapanır
addEventListener('pointerdown', ev => {
  if (ev.target.closest('#panel,#bilgi,#egitim') || (!acik && !rutAcik && !yaraAcik && !bolukAcik) || S.f === 'yeni')
    return;
  acik = rutAcik = yaraAcik = bolukAcik = '';
  document.querySelectorAll('#panel .pop').forEach(e => e.remove());
  document.querySelectorAll('#panel [aria-pressed=true]').forEach(e => (e.ariaPressed = 'false'));
  document.querySelectorAll('#kunye [aria-expanded=true]').forEach(e => {
    if (!e.dataset.pac) e.ariaExpanded = 'false';
  });
});
