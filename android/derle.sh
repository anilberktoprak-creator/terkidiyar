#!/usr/bin/env bash
# Celâlname'nin Android uygulamasını (apk) üretir. Kullanımı: android/derle.sh <imza klasörü> <çıktı.apk>
# İmza klasöründe celalname.jks ve parola.txt durur. ASLA depoya konmaz; kaybolursa yeni sürüm eskisinin üstüne kurulamaz.
# Her yeni dosyada android/surum.json içindeki "kod" büyütülür (yoksa eskisinin üstüne kurulmaz). "ad" oyuncunun gördüğü addır; exe ile aynıdır, yalnız Android'e yama çıkınca ileride olabilir.
# Gerekenler (Ubuntu): apt-get install aapt apksigner zipalign dalvik-exchange openjdk-21-jdk-headless
set -euo pipefail
IMZA=$(realpath "$1"); CIKTI=$(realpath -m "$2"); mkdir -p "$(dirname "$CIKTI")"
KOK=$(cd "$(dirname "$0")/.." && pwd); A=$KOK/android; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
CERCEVE=${CERCEVE:-$HOME/.cache/celalname/android34.jar}
V=14-robolectric-10818077
if [ ! -f "$CERCEVE" ]; then
  mkdir -p "$(dirname "$CERCEVE")"
  curl -fsSL -o "$CERCEVE.t" "https://maven-central.storage-download.googleapis.com/maven2/org/robolectric/android-all/$V/android-all-$V.jar"
  mv "$CERCEVE.t" "$CERCEVE"
fi
(cd "$KOK" && node araclar/paketle.js --denetle)
AD=$(node -p "require('$A/surum.json').ad"); KODU=$(node -p "require('$A/surum.json').kod")

# Oyuncunun indirdiği dosyalar; kod/ ve stiller/ paketin içindedir
mkdir -p "$T/assets/oyun" "$T/res" "$T/sinif" "$T/dex"
cp -r "$KOK"/{index.html,ikon180.png,ikon192.png,ikon512.png,site.webmanifest,paket,gorseller,sesler,yazilar} "$T/assets/oyun/"

aapt2 compile --dir "$A/res" -o "$T/res.zip"
aapt2 link -o "$T/a.apk" -I "$CERCEVE" --manifest "$A/AndroidManifest.xml" -A "$T/assets" \
  --version-code "$KODU" --version-name "$AD" -0 webp -0 mp3 -0 png -0 woff2 "$T/res.zip"
javac -nowarn --release 8 -cp "$CERCEVE" -encoding UTF-8 -d "$T/sinif" $(find "$A/java" -name '*.java') 2>&1 | sed '/^Picked up/d'
dalvik-exchange --dex --min-sdk-version=26 --output="$T/dex/classes.dex" "$T/sinif" 2>&1 | sed '/^Picked up/d'
[ -s "$T/dex/classes.dex" ]
(cd "$T/dex" && zip -q "$T/a.apk" classes.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$IMZA/celalname.jks" --ks-key-alias celalname --ks-pass "file:$IMZA/parola.txt" \
  --out "$CIKTI" "$T/b.apk"
rm -f "$CIKTI.idsig"
apksigner verify --print-certs "$CIKTI" 2>/dev/null | head -3
ls -la "$CIKTI"
