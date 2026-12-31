#!/usr/bin/env bash
# Celâlname'nin Windows kurulum dosyasını (exe) üretir. Kullanımı: windows/derle.sh <çıktı.exe>
# Yeni sürümde önce windows/surum.json içindeki ad büyütülür.
# Gerekenler (Ubuntu): apt-get install nsis imagemagick unzip ; ayrıca node
# HIZLI=1: az sıkıştırır, dosya büyür ama bir dakikada biter (GitHub denemesi için)
# CALISMA verilirse hazırlanan klasör orada kalır (deneme için)
set -euo pipefail
CIKTI=$(realpath -m "$1"); mkdir -p "$(dirname "$CIKTI")"
KOK=$(cd "$(dirname "$0")/.." && pwd); W=$KOK/windows
T=${CALISMA:-}; if [ -z "$T" ]; then T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; else mkdir -p "$T"; fi
oku() { node -p "require('$W/surum.json').$1"; }
AD=$(oku ad); E=$(oku electron); ONB=$HOME/.cache/celalname; Z=$ONB/electron-$E-win32-x64.zip
mkdir -p "$ONB/arac"
if [ ! -f "$Z" ]; then
  curl -fsSL -o "$Z.t" "https://github.com/electron/electron/releases/download/v$E/electron-v$E-win32-x64.zip"
  mv "$Z.t" "$Z"
fi
echo "$(oku sha256)  $Z" | sha256sum -c -
npm install --silent --no-audit --no-fund --prefix "$ONB/arac" @electron/asar@4.3.4 @electron/fuses@2.1.3 resedit@3.1.1
(cd "$KOK" && node araclar/paketle.js --denetle)

rm -rf "$T/win" "$T/app"; mkdir -p "$T/win" "$T/app/oyun"
unzip -q "$Z" -d "$T/win"
mv "$T/win/electron.exe" "$T/win/Celalname.exe"
rm -f "$T/win/resources/default_app.asar"
find "$T/win/locales" -name '*.pak' ! -name 'tr.pak' ! -name 'en-US.pak' -delete
cp "$W"/kabuk/*.js "$T/app/"
echo "{\"name\":\"celalname\",\"productName\":\"Celâlname\",\"version\":\"$AD\",\"main\":\"ana.js\"}" > "$T/app/package.json"
cp -r "$KOK"/{index.html,ikon180.png,ikon192.png,ikon512.png,site.webmanifest,paket,gorseller,sesler,yazilar} "$T/app/oyun/"
rm -f "$T/app/oyun/paket/"*mobil*.css
"$ONB/arac/node_modules/.bin/asar" pack "$T/app" "$T/win/resources/app.asar"
convert "$KOK/ikon512.png" -define icon:auto-resize=256,128,64,48,32,24,16 "$T/ikon.ico"
cp "$W/hazirla.js" "$ONB/arac/hazirla.js"
node "$ONB/arac/hazirla.js" "$T/win/Celalname.exe" "$T/ikon.ico" "$AD"
makensis -V2 ${HIZLI:+-DHIZLI} -INPUTCHARSET UTF8 "-DSURUM=$AD" "-DKAYNAK=$T/win" "-DIKON=$T/ikon.ico" "-DCIKTI=$CIKTI" "$W/kur.nsi"
ls -la "$CIKTI"
