# Celâlname: devir teslim rehberi

Sürüm **2.0.0** kod tabanına göre yazıldı (31 Aralık 2026). Kod ile bu dosya çelişirse kod doğrudur.

## 0. Önce bunlar

- `paket/` elle değiştirilmez, `kod/` ve `stiller/` klasöründen üretilir. Oyuncu yalnız `paket/` dosyalarını indirir.
- Her kod ya da stil değişikliğinden sonra: `npm run bicim`, `npm run paket`. Sonra `paket/` ve `index.html` de aynı commit'e girer.
- `main` dalına giren her şey birkaç dakika içinde oyunculara yayınlanır. Dalda çalış, PR aç, yayın için proje sahibinin onayını al.
- Oyuncuya görünen her metin Türkçedir. Koddaki adlar ve açıklamalar da Türkçedir. Dosyaların çoğu ne yaptığını en üstte anlatır, önce orayı oku.

## 1. Genel özet ve mimari

1519'da Tokat'tan yola çıkan bir Kalenderî dervişinin tarayıcıda oynanan masa ve rol yapma oyunu. 7 derviş, 10 diyar, 3 zorluk (Tarikat, Marifet, Hakikat).

- **Teknoloji:** düz JavaScript, CSS, SVG ve Canvas. Çatı (framework), sunucu, veritabanı, ES modülü yok. Dosyalar tek genel alanda sırayla çalışır, birbirine `window.X` ile bağlanır.
- **Geliştirme araçları:** Node 22, esbuild (yalnız boşluk sıkıştırır), postcss (tema çevirisi), prettier.
- **Giriş:** `index.html` → `paket/oyun.css` + `paket/oyun.js`. Telefonda ayrıca `paket/mobil.css`, tema seçiliyse `paket/<tema>.css`. `mobil.html` yalnız yönlendirir, `yatay.html` telefonda yan ekran kabıdır.
- **Dosya sırası:** `araclar/paketle.js` içindeki `KOD`, `OYUN`, `STIL`, `TEMA` listeleri. Sıra önemlidir. Yeni dosya listeye eklenmezse paketleme hata verir.
- **Oyun durumu:** tek nesne `S`. `kod/oyun/` içindeki 26 parça tek bir `{ }` içinde birleşir ve `S`'yi paylaşır. Dışarıdan `OYUN.durum()` ile okunur. Varsayılan alanlar `BOS` (`kod/oyun_veri.js`).
- **Uygulamalar:** `windows/` Electron kabuğu, `android/` WebView kabuğu. İkisi de aynı oyun dosyalarını içinde taşır, internetsiz çalışır.

## 2. Dosya haritası

| Konu | Dosyalar |
| --- | --- |
| Kurallar | `kod/oyun/`: `yuru` (yürüme), `kart_cek` (kart seçimi), `secim` (seçim ve sonuç), `etki` (etkiler, Şüphe, bitiş), `guc` (zar hedefi, zorluk), `cizim` (ekranı çizer) |
| Harita | `kod/bolge.js` (diyarlar, duraklar, harita resmi), `kod/bnok.js` (durak koordinatları), `kod/hareket.js` (harita canlılığı, piyon, mevsim haritası), `kod/yer_canli.js` ve `kod/tema_yer.js` (akan su, duman yerleri), `kod/oyun/bolge.js`, `kod/oyun/diyar_gec.js` |
| Olay kartları, ortak | `kod/kartlar.js` (etki harflerinin açıklaması en üstte), `kartlar2.js`, `olaylar.js`, `yoldas.js`, `rutbe.js`, `siir_mevsim.js`, `ruya.js`, `yeni_dus.js` |
| Olay kartları, özel | `bolge_kart.js` ve `diyar_kart.js` (diyar), `ozel_kart.js` (derviş), `hatira.js` (zindan, geri dönen kararlar), `fasil.js`, `hesap.js`, `saray.js`, `izler.js` |
| Kart sayılarının son hâli | `kod/ayar.js`. Kartta yazan sayı burada değişebilir |
| Görev, eşya, ağaç | `gorev.js`, `yeni_gorev.js`, `heybe.js`, `agac.js`, `ozel_agac.js`, `basarim.js` |
| Tema | `index.html` (ilk yükleme), `kod/tema.js`, `araclar/tema.js`, `stiller/<tema>.css`, seçim ekranı `kod/giris.js` |
| Karakter çizimi | `insan.js` (insanlar, ayakkabı), `kilik.js`, `giyim.js` (takılan eşya), `hayvan.js`, `kabak.js` (nargile), `simge.js` |
| Karakter animasyonu | `kukla.js` (eklemler, jestler), `kadro.js` (sahnede kim, nerede), `oyuncu.js` + `hikaye_oyna.js` (hikâye filmi) |
| Sahneler | `sahneoyna.js`, `sahne.js`, `sahne_canli.js`, `anlar.js` (kısa sahneler), `sonsahne.js` (sonlar), `intro.js`, `final.js` |
| Ses, müzik | `ses.js` (`PARCALAR` müzik, `EFK` efekt, `ORTAM` ortam sesi), `muzik.js` (hangi olayda ne çalar), `calar.js` (çalar penceresi), dosyalar `sesler/` |
| Kayıt | `kod/oyun/temel.js` (`kayit`), `kod/oyun/baglanti.js` (`basla`, `yukle`, `uygunMu`), `kod/giris.js` (3 göz, kayıt dosyası), `kod/hata.js` (bozuk kayıt, son sağlam adım) |
| Bilgisayar düzeni | `stiller/temel.css`, `gorunum.css`, `yenilik.css`, sığdırma: `hareket.js` içinde `sigdir` ve `olc` |
| Telefon düzeni | `telefon.js`, `mobil.js`, `yatay.js`, `stiller/mobil.css` |
| Metin ve kaynak | `sozluk.js`, `tarihnot.js`, `menakib.js`, `egitim.js` |
| Tanıtım sayfası | `indir/` (oyundan ayrı, elle güncellenir) |

**Kayıt anahtarları (`localStorage`):** süren oyun `terkidiyar1`, gözler `terkidiyar_kayit1`-`3`, ayarlar `terkidiyar_ayar`, ötekiler `terkidiyar_*`. Oyunun eski adıdır, bilerek duruyor. Bunları ve kayıt dosyasındaki `terki-diyar-kayit` imzasını **değiştirme**, kayıtlar kaybolur.

## 3. Tema sistemi

| Tema | Kimlik | Resim ön adı |
| --- | --- | --- |
| Nakış (varsayılan) | boş metin | yok |
| Taşbaskı | `tasbaski` | `tb_` |
| Kökboyası Perde | `kokboyasi` | `kp_` |
| Kilim ve Keçe | `kilim` | `kl_` |
| Murakka | `murakka` | `mr_` |

**Nasıl çalışır**

1. Seçim `terkidiyar_ayar` içindeki `tema` alanında durur. Tema değişince oyun kaydedilir ve sayfa yenilenir. İlk açılıştaki tema sorusu `terkidiyar_temasoruldu` ile bir kez gelir.
2. `index.html` seçimi sayfa çizilmeden okur, `<html>` etiketine `tema t-<kimlik>` sınıflarını takar, yalnız o temanın stilini indirir.
3. `araclar/tema.js`, `npm run paket` sırasında **bütün stillerin** renk, köşe ve gölgelerini temanın paletine çevirir. `stiller/<tema>.css` içindeki el düzeltmeleri bunun üstüne biner. CSS değişkenleri iki yerdedir: ortaklar (`--murekkep`, `--kagit`, `--altin` gibi) `stiller/`, temaya özel olanlar `html.t-<kimlik>` altında.
4. `kod/tema.js` çalışırken SVG ve Canvas renklerini değiştirir, SVG şekillerinin üstüne doku katmanı koyar (`#tbtara` kumaş ya da tarama, `#tbten` ten). Zemin dokuları `gorseller/<ön ad>duvar.webp` gibi resimlerdir.

**Düzenlerken**

- Normal stili `stiller/` içinde bir kez yaz, temalara kendiliğinden geçer. Tema dosyasına yalnız çeviri yetmezse yaz, seçici `html.t-<kimlik>` ile başlasın.
- Resim yolunu elle yazma, `RESIM('ad')` kullan. Yeni resmin beş hâli gerekir: `ad.webp`, `tb_ad.webp`, `kp_ad.webp`, `kl_ad.webp`, `mr_ad.webp`. Boyut ve içindeki yerler aynı kalmalı, hareketli parçaların koordinatları ortaktır.
- SVG renklerini `#rrggbb` yaz. Boyacı `rgb()` ve renk adlarını görmez. Boyanmaması gereken kutuya `data-ham` koy.
- Taşbaskı ve Murakka `text-shadow` ile `box-shadow` değerlerinin çoğunu siler. Parlama gerekiyorsa tema dosyasında geri ver.
- Kökboyası'nda insanların, hayvanların ve güneşin üstüne beyaz nokta koyma. Proje sahibi istemedi.
- Yeni tema için: `index.html` içindeki izin listesi, `kod/tema.js` (`ON`, `TEMALAR`), `araclar/tema.js`, `araclar/paketle.js` (`TEMA`), `stiller/<ad>.css`, resim takımı.
- Her görünüm değişikliğine beş temada, bilgisayar ve telefonda bak.

## 4. Test, derleme, yayın

```bash
npm ci                      # ilk kurulum
npm run bicim               # biçim
npm run paket               # paket/ ve index.html üretir
npm run denetle             # paket güncel mi
npm run dene:kural 1        # ekransız tam oyunlar, yaklaşık 1 dakika

# Tarayıcı denemeleri için bir kez:
npm install --no-save --no-package-lock playwright-core@1.56.1
KANAL=chrome npm run dene:ekran -- "kart 1/3"     # 2/3, 3/3, "rastgele 60", hata
KANAL=chrome npm run dene:egitim -- pc            # tel, yat
TEMA=kilim KANAL=chrome npm run dene:ekran -- hata   # aynı deneme bir temada
```

`KANAL=chrome` bilgisayarda kurulu Chrome'u kullanır. Elle bakmak için: `python3 -m http.server 8123`, sonra `http://localhost:8123/`. Telefon görünümü `#telefon`, bilgisayar görünümü `#masaustu`.

**Yeni sürüm**

1. `windows/surum.json` ve `android/surum.json` içindeki `ad` büyür. `android/surum.json` içindeki `kod` da **her yeni apk'da** bir artar (şu an 8), yoksa eskisinin üstüne kurulmaz.
2. Yalnız Android yaması ise yalnız `android/surum.json` büyür. Android numarası Windows'tan geride kalamaz, paketleme hata verir.
3. `npm run paket`, denemeler, PR, onay, `main`.
4. `indir/index.html` içindeki "Son güncellemede" bölümü, dosya boyları ve görüntüler elle yenilenir.

**`main` dalına girince**

| İş | Ne yapar |
| --- | --- |
| GitHub Pages | Siteyi yayınlar: https://zebercet60.github.io/celalname/ . Tarayıcı eski sayfayı bir süre tutabilir, Ctrl+F5 |
| `paket.yml` | Paket güncel mi (PR'da da) |
| `deneme.yml` | Kural, ekran, eğitim denemeleri (PR'da da) |
| `windows.yml` | Yalnız `windows/` değişince, her dalda: exe yapar, gerçek Windows'ta kurar, dener, kaldırır |
| `itch.yml` | Yalnız `surum.json` dosyalarından biri değişince: exe ve apk yapar, itch.io'ya ve GitHub Releases'a yükler. Elle de çalışır |

Pages denemelerin bitmesini beklemez, bu yüzden denemeler PR'da yeşil olmadan birleştirme. Gizli değerler (`BUTLER_API_KEY`, `ANDROID_IMZA`, `ANDROID_PAROLA`) GitHub Secrets içindedir. Android imza dosyası ve parolası depoda yoktur, **asla eklenmez**. Aynı imza olmadan yeni apk eskisinin üstüne kurulmaz.

## 5. Bozulmaması gereken kurallar

**Yazı**
- Yalnız iki yazı tipi: başlık, kişi adı ve şiirde **Rakkas**, geri kalan her yerde **Alegreya**.
- `yazilar/` içindeki dosyalar özeldir: Rakkas'a İ harfi eklendi, Alegreya'nın rakamları değişti. Google Fonts sürümüyle değiştirme.
- Ana boylar 15, 17, 21, 28, 34 px.

**Ekran**
- Bilgisayarda tam ekranda her şey kaydırmadan görünür. `sigdir` sırayla resmi, boşlukları ve yazıyı küçültür, kaydırma son çaredir. Uzun metin ya da yeni kutu ekleyince 1366x768 ve 1920x1080'de bak.
- Telefon dik ve yatay çalışır. Kodda genişlik için `innerWidth` yerine `EN()`, telefon sorusu için `window.TEL` kullan.
- Yavaş bilgisayarda `html.hafif` ve `window.HAFIF` süsleri azaltır (`hiz.js`), oyuncu hareketi kapatınca `html.az` ve `window.AZ` gelir. Yeni animasyon ikisine de uymalı. Tam ekranı kaplayan sürekli saydamlık animasyonu ekleme, kare hızını yarıya yakın düşürdü.

**Görsel ve tarih**
- Yıl 1519, yer Anadolu. İnsanlar, hayvanlar, eşyalar aynı elden çıkmış görünür. Ölçü `insan.js`: kutu 300x620, ayak tabanı y=604. Yeni kişi mevcut çizimlere benzesin.
- Kalenderîler: saç, sakal, kaş kazınmış, omuzda post, belde kısa etek, keşkül, nefir, halkalar, dağlama izleri.
- Yalnız Kalenderî dervişler yalınayak olabilir. Oynanan yedi dervişten Hurufi ile Bacı ayakkabı giyer. Öteki herkes ayakkabılı ve tam giyimlidir (`insan.js`, `ay` alanı).
- Kart metnine gerçek tarih bilgisi yazılıyorsa kaynağı olmalı. `n` alanı "Tarih notu" olur, yalnız "kurmacadır" diyen not kendiliğinden gizlenir (`tarihnot.js`).
- Eski olaylar ve düşler silinmez, üstüne eklenir. Yeni ölçü ya da sayaç ekleme.

## 6. Kırılgan noktalar ve kalan işler

**Dikkat**
- Kart, durak, eşya kimliklerini ve kart seçeneklerinin sırasını değiştirme. Kayıtlar, `hatira.js` ve `menakib.js` bunlara bağlıdır.
- `S`'ye yeni alan eklerken `BOS`'a varsayılanını yaz. Bozuk ya da eski bir kayıt oyunun açılmasını hiçbir zaman engellememeli.
- `kod/oyun/cizim.js`, `etki.js` (`uygula`) ve `yuru.js` büyük ve iç içedir. Küçük adımla değiştir, ardından `dene:kural` çalıştır.
- Aynı seçici birden çok CSS dosyasında olabilir, sonra yüklenen kazanır. Değiştirmeden önce bütün `stiller/` içinde ara.
- `hikaye_parca.js`, `sahne_canli.js`, `yer_canli.js`, `bnok.js` yalnız koordinattır, elle düzenleme.
- Resim adları kodda parça parça kurulur (`'canli_' + yer`). Aramada çıkmayan resim kullanılmıyor demek değildir.
- `paket/` ya da `?v=` satırlarında birleştirme çakışması çıkarsa elle çözme, `npm run paket` çalıştır.
- Windows'ta `celalname://oyun/` adresi ve `%APPDATA%\Celalname` klasörü değişirse kayıtlar kaybolur.
- Yüklü uygulamalar yeni sürümü sitedeki `windows/surum.json` ve `android/surum.json` dosyalarından öğrenir. Yerlerini ve `ad` alanını koru.

**Bilinen ufak hatalar**
- `kod/oyun/guc.js`, Marifet açıklaması "İlk iki yılda yakalanırsan" diyor. Doğrusu **ilk dört yıl** (1519-1522, `hatira.js` içinde `KACISSIZ: 1523`). Yalnız yazı yanlış, kural doğru.
- Taşbaskı temasında `dene:ekran` bazen yarıda kapanıyor. Test tarayıcısı kapanıyor, nedeni bulunamadı.
- Oyun bitiş ekranı bazı boylarda hâlâ kaydırma isteyebilir.

**Kalanlar**
- Tokat'ın kendine ait müziği ve isyan olaylarının özel müziği yok. Köpek, kurt, ayı sesleri ile gece, dere, deniz, çarşı ortam sesleri de eksik.
- Kabak nargile sesleri kulakla kontrol edilmedi. iPhone Safari'de deneme yapılmadı, 2.0.0'ın gerçek Android telefonda denendiğine dair kayıt yok.
- `gorseller/intro_*.webp` (18 dosya) kodda kullanılmıyor.
