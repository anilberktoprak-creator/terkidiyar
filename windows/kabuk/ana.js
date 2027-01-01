// WINDOWS KABUĞU: oyunu internetsiz, kendi penceresinde açar. Oyunun kodu değişmez, tarayıcıdakinin aynısıdır.
// ASLA DEĞİŞTİRME: ADRES ve kayıt klasörünün adı. Oyuncuların kayıtları ikisine bağlıdır
const { app, BrowserWindow, Menu, dialog, ipcMain, protocol, shell } = require('electron'),
  fs = require('fs'),
  path = require('path');
const ADRES = 'celalname://oyun/',
  OYUN = path.join(__dirname, 'oyun'),
  TUR = {
    html: 'text/html; charset=utf-8',
    js: 'text/javascript; charset=utf-8',
    css: 'text/css; charset=utf-8',
    json: 'application/json; charset=utf-8',
    webmanifest: 'application/manifest+json',
    webp: 'image/webp',
    png: 'image/png',
    svg: 'image/svg+xml',
    mp3: 'audio/mpeg',
    woff2: 'font/woff2',
  };
app.setPath('userData', path.join(app.getPath('appData'), 'Celalname'));
protocol.registerSchemesAsPrivileged([
  { scheme: 'celalname', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } },
]);
// Oyun yalnız "yeni sürüm var mı" diye kendi sitesine bakar (kod/giris.js). Chromium'un kendi arka plan istekleri çıkmasın
app.commandLine.appendSwitch('no-proxy-server');
app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND , EXCLUDE zebercet60.github.io');
let pencere = null;

async function ver(istek) {
  try {
    const u = new URL(istek.url),
      pn = !u.pathname || u.pathname === '/' ? '/index.html' : decodeURIComponent(u.pathname),
      yol = path.join(OYUN, pn);
    if (u.host !== 'oyun' || !yol.startsWith(OYUN + path.sep)) return new Response(null, { status: 403 });
    return new Response(await fs.promises.readFile(yol), {
      headers: { 'content-type': TUR[path.extname(yol).slice(1)] || 'application/octet-stream' },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
const disari = url => {
  if (/^https?:\/\//.test(url)) shell.openExternal(url);
};

function ac() {
  pencere = new BrowserWindow({
    width: 1366,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    show: false,
    title: 'Celâlname',
    backgroundColor: '#0b1a33',
    webPreferences: { preload: path.join(__dirname, 'kopru.js'), spellcheck: false },
  });
  const w = pencere.webContents;
  pencere.once('ready-to-show', () => {
    pencere.maximize();
    pencere.show();
  });
  // Kaynak bağlantıları oyunun yerine değil, bilgisayarın tarayıcısında açılır
  w.setWindowOpenHandler(({ url }) => {
    disari(url);
    return { action: 'deny' };
  });
  w.on('will-navigate', e => {
    if (e.url.startsWith(ADRES)) return;
    e.preventDefault();
    disari(e.url);
  });
  // F11 ve Alt+Enter, oyunun kendi Tam ekran düğmesine basar; düğmenin yazısı da doğru kalır
  w.on('before-input-event', (e, t) => {
    if (t.type !== 'keyDown' || t.isAutoRepeat || !(t.key === 'F11' || (t.alt && t.key === 'Enter'))) return;
    e.preventDefault();
    w.executeJavaScript("document.getElementById('tamdugme')?.click()", true).catch(() => {});
  });
  w.session.setPermissionRequestHandler((_, izin, cevap) =>
    cevap(izin === 'fullscreen' || izin === 'clipboard-sanitized-write'),
  );
  w.on('render-process-gone', (_, d) => {
    if (d.reason === 'clean-exit') return;
    dialog.showErrorBox('Celâlname', 'Oyun beklenmedik biçimde durdu, yeniden açılıyor. Kaydın duruyor.');
    w.reload();
  });
  pencere.on('close', () => w.session.flushStorageData());
  pencere.on('closed', () => (pencere = null));
  pencere.loadURL(ADRES + 'index.html#masaustu');
}

// İkinci kez açılırsa yeni pencere değil, açık olan öne gelir: iki pencere birbirinin kaydını ezmesin
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (!pencere) return;
    if (pencere.isMinimized()) pencere.restore();
    pencere.focus();
  });
  Menu.setApplicationMenu(null);
  ipcMain.on('kapat', () => pencere?.close());
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(() => {
    protocol.handle('celalname', ver);
    ac();
  });
}
