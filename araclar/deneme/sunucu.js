// Oyunun klasörünü boş bir kapıdan sunar, bulunamayan dosyaları aklında tutar
const http = require('http'),
  fs = require('fs'),
  path = require('path');
const TUR = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};
exports.ac = kok =>
  new Promise(b => {
    const eksik = new Set(),
      s = http
        .createServer((q, r) => {
          const y = path.join(kok, path.normalize(decodeURIComponent(q.url.split('?')[0])));
          fs.readFile(y, (e, d) => {
            if (e) {
              if (!/favicon/.test(q.url)) eksik.add(q.url);
              r.writeHead(404);
              return r.end();
            }
            r.writeHead(200, { 'content-type': TUR[path.extname(y)] || 'application/octet-stream' });
            r.end(d);
          });
        })
        .listen(0, '127.0.0.1', () => b({ u: `http://127.0.0.1:${s.address().port}/index.html`, eksik }));
  });
