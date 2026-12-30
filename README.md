# Celâlname

Tokat, 1519. Kaşını, saçını, adını bıraktın. Geriye yol kaldı.

Celâlname, bir Kalenderi dervişinin yolculuğunu anlatan bir masa ve rol yapma oyunudur. Zar atar, yolunu seçer, karşına çıkan olaylarda karar verirsin. Yol Tokat’ta başlar, Anadolu’dan geçip İstanbul’a uzanır.

**[Oyunu oyna](https://zebercet60.github.io/celalname/)**

Tarayıcıda açılır, kurulum istemez. Telefonda kendiliğinden telefon sürümü gelir.

## Oyunda neler var

- Yedi derviş, her birinin kendi gücü
- On diyar: Tokat, Sivas, Dersim, Kırşehir, Ankara, Seyitgazi, Elmalı, Maraş, Antakya, Konya
- Üç yüzden fazla olay, on altı ayrı son
- Yedi dervişin her birine özel hikâyeler, düşler ve kendi yetenek ağacı
- Üç zorluk: Tarikat, Marifet, Hakikat
- Açtıkça yeşeren bir hayat ağacı
- Dört kapı, kırk makam: kırk başarım
- Yol üstünde pirler, uykunun ardında düşler
- Bilmediğin sözleri anlatan bir Kalenderi sözlüğü

## Nasıl başlarım

İlk kez oynuyorsan açılış ekranından eğitime gir, Muharrem Dede yolu gösterir. Oyun, ilerlemeni kendi tarayıcında saklar.

## Kaynaklar

Olaylar ve konuşmalar kurmacadır. Tarihî kişiler, topluluklar ve kavramlar için yararlanılan kaynaklar oyunun içinde, “Dayandığı kaynaklar” bölümünde yazar.

## Himmeti üstümüzde olanlar

Ezel Akay, Emin Alper, Emre Kayış, Ömer Lütfi Barkan, Ahmet Yaşar Ocak, Cemal Söyleyen, Ali Can Meydan, Bartu Bölükbaşı.

## Klasörler

- `kod/` oyunun kodu, `stiller/` görünüşü, `gorseller/` resimler, `sesler/` müzik ve sesler, `yazilar/` yazı tipleri
- `kod/oyun/` oyunun kuralları, konularına göre 26 parça. Pakette tek dosya olarak birleşir, sırası `araclar/paketle.js` içinde yazar
- `paket/` oyuncunun indirdiği birleşik dosyalar. Elle değiştirilmez, `kod/` ve `stiller/` klasöründen üretilir
- `araclar/paketle.js` paketi üretir, dosyaların sırası da orada yazar
- `windows/` Windows uygulamasının kabuğu, `windows/derle.sh` kurulum dosyasını (exe) üretir
- `android/` Android uygulamasının kabuğu, `android/derle.sh` apk dosyasını üretir
- Yeni sürümde `windows/surum.json` ile `android/surum.json` içindeki `ad` (ve apk için `kod`) büyütülür. Yalnız Android'e yama çıkacaksa yalnız `android/surum.json` büyütülür. main'e girince `.github/workflows/itch.yml` iki dosyayı yapıp itch.io sayfasına yükler

Bir şey değiştirince: `npm install` (ilk seferde), `npm run bicim`, `npm run paket`. Sonra `paket/` ve `index.html` de birlikte gönderilir. `npm run denetle` paketin güncel olup olmadığını söyler.

## Yapım

Oyun, yapay zekâ yardımıyla yapıldı: kod ve çizimler Claude ile, müzikler ve sesler ElevenLabs ile.

Bir Zebercet oyunu.
