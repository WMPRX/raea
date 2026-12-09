---
name: buyulu-toon
description: "Büyülü Toon stilinde kısa 3D animasyon filmi yapar (raea ile, kod olarak): cel-shaded chibi karakterler, kalın mürekkep çizgisi, boş yuvarlak kafalarda 2D çizgi yüz ifadeleri, mum ışıklı büyücü atölyesi, mor/magenta sihir ışığı, 2D anime efektler (kıvılcım, güç çizgileri, kırmızı öfke yıkaması), hiç durmayan kamera ve 9 çekimlik hızlı kurgu. Kullanıcı 'büyülü toon', 'cadı/büyücü animasyonu', 'o videodaki stil', 'chibi toon', 'cel-shaded kısa film', 'animasyon.mp4 gibi' dediğinde ya da bu stilde fragman, tanıtım, hikâye, Reels/TikTok/Shorts videosu istediğinde kullan."
metadata:
  raea-tested-against: 0.1.7
  raea-verbs: render check show guide gen media workspace project
  kaynak: "kullanıcının animasyon.mp4 referansı, raea-skills deposundaki raea + video-decompiler skill'leriyle çözümlendi"
---

# Büyülü Toon

Kullanıcının referans videosunun (`animasyon.mp4`) stilinde kısa animasyon filmleri yapar. Motor **raea**'dır:
film, kareyi çizen bir React/TypeScript bileşenidir ve `raea render` ile GPU'da render edilir. Bu skill raea'nın
kendi skill'inin (`raea`) **üstüne** oturur: kurulum, çalışma alanı, proje, render ve kontrol kuralları onundur;
burası yalnızca stili, kiti ve bu stile özgü iş akışını verir.

**Önce oku:** `STIL.md` (stil kılavuzu: ölçümler, omurga, renk senaryosu, hareket kuralları, ne alınır / ne
onlarda kalır). Görsel referans: `referans/kontak-2fps.jpg` ve `referans/kareler.jpg`. Bir kare yazmadan önce
ikisine de bak.

## Stilin özü (tek paragraf)

Dünya 3D, duygu 2D. Chibi karakterler (kafa ≈ gövde), 2 bantlı cel-shading, morumsu-siyah kalın mürekkep çizgisi.
Kafalar boş ve yuvarlak; yüz 2D çizgi bir ifade (halka gözler + ter damlası, ^^ gözler, çatık kaş, şeytani sırıtış)
ve ifade **anında** değişir. Setler dolu birer oyuncak diorama: raflarda iksir şişeleri, ipte otlar, tebeşir büyü
çemberi, mumlar, gece penceresi. Işık pratik: sıcak mumlar + soğuk pencere + tepeden magenta sihir spotu. Efektler
ekrana çizilmiş 2D: kıvılcım, krem güç çizgileri, yaprak fırtınası, tam ekran kırmızı yıkama. Kamera hiç durmaz:
itme, kaydırma, vurguda punch-in + sarsıntı. Çekimler 1-3.6 sn; en uzun çekim duygu doruğu; kapanış en geniş ve
en sakin çekim. Mor her çekimde var.

## Kit (bu klasörde)

| Dosya | Ne verir |
|---|---|
| `kit/stil.ts` | palet (`PALET`, `MUREKKEP`, `TEN`), 6 ruh hâli (`RUH`: sicak-atolye, sihir, gece-tas, tehdit, ofke, gun-batimi), çekim süreleri (`CEKIM`), hareket kare sayıları (`HAREKET`), `SN()` saniye→kare |
| `kit/isik.tsx` | `<ToonIsik ruh mumlar sihirSpotu gunes/>`: ruh hâline göre ortam ışığı, mum noktaları, sihir spotu, güneş, sis, parlama (Bloom), renk düzeltmesi (Grade), ton eşleme |
| `kit/chibi.tsx` | `<Chibi>`: ilkel şekillerden chibi (kafa, saç, cüppe, kollar, cadı/fötr/kukuleta şapka), squash-stretch, kafa eğimi, kol kaldırma; `<Yuz ifade>`: 2D yüz kartı; `zipla()` zıplama eğrisi |
| `kit/setler.tsx` | `<Atolye>`, `<Ucurum>`, `<Teras>` setleri; `<Mum>`, `<Sise>` dekor parçaları |
| `kit/efekt.tsx` | 2D katmanlar: `<Kivilcim>`, `<GucCizgileri>`, `<RenkYikama>`, `<HavaTozu>` |
| `kit/kamera.ts` | `kay()` yavaş itme/kaydırma, `vurgu()` punch-in, `sars()` sarsıntı, `nefes()` el kamerası, `kameraDonusumu()` |
| `starter/film.tsx` | referansın 9 çekimlik iskeleti, özgün örnek hikâyeyle ("Kayıp İksir"); tek saat (`CEKIMLER` tablosu) |
| `starter/brief.ts` | projenin kök brief'i, stilin `look` satırı ve `notDoing` listesiyle |
| `media/faces/*.png` | 8 ifade: notr, soke, kendini-begenmis, kizgin, goz-kirpma, mutlu, seytani, endiseli |
| `tools/faces.py` | yüz PNG'lerini yeniden üretir; yeni ifade eklemek için (Pillow) |

## Adımlar

Her adımın nerede çalıştığı raea skill'indeki gibi: **HEADLESS** (yalnız `raea` CLI), **PERSON** (yalnız kişi).

0. **raea hazır mı — HEADLESS.** `raea --version`. Yoksa raea skill'inin "Install" bölümü (kurulumu kişiye
   sor, kendi başına kurma). Sonra raea skill'inin 0. bölümü: `raea workspace --json`, doğru projeyi seç ya da
   `raea project new AD --client MÜŞTERİ`; "Working in WORKSPACE / PROJECT" de, proje klasörüne geç.

1. **Kiti projeye kopyala — HEADLESS.** Bu skill'in klasörü `SKILL_DIR` ise:
   ```sh
   mkdir -p compositions kit media/faces
   cp SKILL_DIR/kit/* kit/
   cp SKILL_DIR/starter/film.tsx compositions/film.tsx
   cp SKILL_DIR/media/faces/*.png media/faces/
   [ -f brief.ts ] || cp SKILL_DIR/starter/brief.ts brief.ts
   ```
   `film.tsx` kiti `../kit/` diye içe aktarır (proje kökündeki `kit/`). Brief zaten varsa üzerine yazma:
   `look` ve `notDoing` satırlarını ona ekle. Dosya, brief'ten ulaşılamıyor diye `raea check` uyarırsa
   onun söylediği düzeltmeyi uygula.

2. **Hikâye: 9 vuruşluk tahta — kişiyle.** Kişi hikâye/karakter vermediyse sor (tek soru, örnek önererek).
   Omurgayı STIL.md'deki zaman cetvelinden al, vuruşları kendi hikâyenle doldur:
   şok/kanca → sihir (genişte) → karakter tanıtımı + ifade dönüşü → tehdit → nefes (komik) → güç → sevinç →
   **doruk (en uzun, en yakın, en doygun)** → geniş, sakin kapanış. Her vuruş için: kadraj (yakın/orta/geniş/omuz
   üstü), ruh hâli (`RUH`), ifade(ler) ve değiştiği kare, kamera hareketi, 2D efekt. Daha uzun film için omurgayı
   tekrarlama: vuruşları böl (kanca → … → doruk → kapanış sırası kalsın) ve çekim sürelerini 1-3.6 sn aralığında tut.
   Dikey (9:16) için `Composition` boyutu 1080×1920, kadrajları daralt: yüzler ekranın üst üçte ikisinde.
   *Bitti: her çekimin satırı `CEKIMLER` tablosunda, toplam süre hesaplı.*

3. **Karakterler — üç yol, birini seç.**
   - **Hızlı (kit):** `<Chibi>` ilkel şekillerle. Storyboard ve kısa sosyal video için yeter.
   - **Üretilmiş model:** `raea gen mesh "chibi witch, big hat, toy-like, low poly, hand-painted"`. Para tutar:
     önce `raea gen plan` ile fiyatı kişiye söyle; her modeli `raea gen check` ile kontrol et. Sahnede:
     `<Model src={staticFile("models/cadi.glb")}><ToonMaterial steps={2} outline={{ width: 3, color: MUREKKEP }} /></Model>`.
   - **Blender:** raea-skills'teki `blender` skill'i (`pack/blender-stylized-npr`, `blender-character-rigging`).
     .glb dışa aktar, yukarıdaki gibi `<Model>` + `<ToonMaterial>`.
   Hangi yol olursa olsun **yüz 3D modellenmez**: kafanın önüne `<Yuz ifade="..." />` (ImagePlane) konur.
   Model kafası düzse yüzün `z`/`boy` değerini bir still'den ayarla. Yeni ifade: `tools/faces.py`'a fonksiyon
   ekle, `python3 tools/faces.py media/faces` çalıştır.
   Karakterler özgün olmalı: referanstaki karakterleri (tasarımlarını, kostümlerini, maskeli devi) kopyalama;
   yalnızca oranlar, şapka-siluet fikri ve 2D yüz yöntemi alınır.

4. **En zor çekim önce — HEADLESS.** Neredeyse her zaman doruk çekimi (8: kırmızı yıkama + ekstrem yakına itme
   + ifade zinciri). Yalnız onu yap ve birkaç anını çiz:
   `raea render compositions/film.tsx -o out/stills --at 360,402,444` (`--at` kare numarası alır, saniye değil: sn × 30)
   Still'leri `referans/kareler.jpg` ile yan yana koy ve "Kontrol listesi"ni uygula.
   *Bitti: bu kareleri yayınlardın.*

5. **Bütün film — HEADLESS.** Çekimleri tahtadan sırayla kur; her değişiklikten sonra birkaç anı
   `--at` ile çiz (kare numarasıyla; her çekimden bir kare: başlangıçları `BAS[]`'tan hesapla). Sonra:
   `raea render compositions/film.tsx -o out/film.mp4`
   Render kendi sonunda `raea check`'i çalıştırır ve `out/film.check.json` yazar; her ERROR'u düzelt.
   `raea media sheet out/film.mp4` ile filmin kontak sayfasını çıkar ve `referans/kontak-2fps.jpg` ile karşılaştır.

6. **Ses — HEADLESS.** Referans sessiz, ama film sessiz teslim edilmez (kişi açıkça istemedikçe). raea'nın
   `sound.md` rehberini oku (`raea guide` ile de açılır). Olaylar görüntünün saatine bağlanır (`BAS[]` + kare):
   zıplamada "whoosh", kıvılcımda çıngırak, tehditte alçak bir vuruş, punch-in'de bas darbe, kristalde parlak
   akor, doruğun ifade dönüşünde kısa sessizlik + vuruş, kapanışta sıcak, yavaşlayan bir müzik. Müzik/SFX:
   `raea gen music|sfx "..."` (önce `raea gen plan` ile fiyat) ya da `raea make sounds`. Ses yüksekliği
   teslim platformunun hedefinde olsun (`delivery.md`); `raea check` ölçer.

7. **Kişiye göster — PERSON.** `raea show out/film.mp4 --title "..." --ask "Sesle tek başına izle: ne kalsın,
   ne değişsin?"`. Kişi yargıçtır: söylediğini düzelt, beğendiğine dokunma.

## Kontrol listesi (her still turunda)

Taban kurallar (iki iyi animatör bunda anlaşır):
- Yüz okunuyor mu? İfade taşıyan her çekimde yüz kadrajın en az ~%8'i; ifadenin değiştiği an 2 karede.
- Mürekkep çizgisi her karakterde ve ön plan nesnesinde var mı; kalınlık 1080p'de 2-4 px aralığında mı?
- Her çekimde kamera hareket ediyor mu (kilitli kare yok)? Tutma varsa içinde bir şey canlı mı (mum, toz, nefes)?
- Her çekimde bir baskın + bir karşıt renk ve en az bir mor öğe var mı?
- Gölge bandı gri değil mi (morumsu/sıcak)? Arka plan düz, boş bir alan değil mi?
- Doruk çekimi filmin en uzun, en yakın ve en doygun çekimi mi? Kapanış en geniş ve en sakin mi?
- 2D efekt hızlı girip yavaş sönüyor mu; yüzü örtmüyor mu?
- Kırmızı yıkama, parlama ya da sarsıntı saniyede 3'ten fazla yanıp sönme yapıyor mu? (Işığa duyarlı
  epilepsi tabanı: `raea check` yanıp sönmeyi ölçer; yapmamalı.)
- Dikey teslimde yüzler ve efektler platform arayüzünün altında kalmıyor mu (`reference/platforms.md`)?

## Kişiye bırakılan seçimler

Bunlar tat meselesi: kişinin brief'i, `taste.ts`'i ya da cevabı belirler, bu skill değil.
- **Uzunluk ve tempo:** referans 17.5 sn / 9 çekim. Daha uzun hikâye daha çok çekim demek; daha uzun çekim
  daha sakin his.
- **Palet sıcaklığı:** referans sıcak-mor; marka renkleri varsa (`raea brand`) `PALET`'i onlarla değiştir,
  ama baskın/karşıt yapısını ve imza rengini koru.
- **Doruğun duygusu:** referansta komik-şeytani öfke; korku, sevinç ya da hüzün de olur. Yıkama rengi
  duyguya göre değişir (öfke kırmızı, hüzün lacivert, sevinç altın).
- **Karakter yolu:** ilkel kit / üretilmiş model / Blender: hız, para ve kalite arasında seçim.
- **Ses dünyası:** müzik türü, seslendirme olup olmadığı. Seslendirme gerekirse kişinin ses tercihini sor.
- **Kadraj oranı:** 16:9 (YouTube) ya da 9:16 (Reels/TikTok/Shorts).

## Tuzaklar

- **Çift çizgi:** `<ToonMaterial outline>` ile birlikte kare çapında `<Outline>` ya da `<Look mode="cartoon">`
  koyarsan çizgiler iki kat olur. Kit malzeme çizgisi kullanır; birini seç.
- **Ton eşleme renkleri soldurur:** doygun mor/magenta gri-mor görünürse `<ToneMapping mode="none" />` dene
  (raea `3d/materials.md`); ama o zaman Bloom'un parlaması sertleşir, still'le karar ver.
- **Gölge bandı yıkanıyor:** ortam ışığı (`ortamGuc`) 160'ın üstündeyse bantlar düzleşir; cel-shading kaybolur.
- **Yüz kartı:** ImagePlane +z'ye bakar ve ışıktan etkilenmez (unlit). Karakter döndüğünde kart da döner
  (Entity içinde). Arkadan çekimde yüz görünmemeli: kafa küresi kartı örter, ama kart kafadan çok öndeyse
  (`z` > yarıçap + 0.05) arkadan "yüzen yüz" görünür. Şeffaf PNG kenarında koyu hale görülürse PNG'yi
  premultiplied değil düz alfa ile yeniden kaydet.
- **Squash-stretch hacmi:** `ezilme` yalnız y'yi ölçeklerse karakter şişer/incelir; kit hacmi korur (x/z ters
  orantılı). Kendi modelinde de aynısını yap.
- **Mum ışığı sayısı:** her gölgeli nokta ışığı 6 gölge haritası öder. Kit yalnız ilk mumda gölgeyi açar;
  çekim başı 3-4 mumdan fazlası render'ı yavaşlatır.
- **Efekt saati:** 2D efektler film saatindedir (`BAS[i] + kare`); bir çekimin süresini değiştirince efekt
  `Sequence`'lerinin `from`'u `BAS[]`'tan hesaplandığı için kayar, elle yazdıysan kaymaz: hep `BAS[]` kullan.
- **Kesme anında atlama:** ardışık iki çekimde aynı karakter ekranın aynı yerindeyse "jump cut" gibi okunur;
  kadraj boyunu ya da tarafı değiştir.
- **Uydurma API:** raea'da emin olmadığın bir prop'u yazmadan önce `raea guide bevy/materials` (ya da ilgili
  rehber) ile kontrol et; render hatası geçerli adları listeler.

## Durum

Kit raea'nın belgelenmiş API'leriyle yazıldı ve raea 0.1.0 (kaynaktan derlenmiş, Linux, Mesa llvmpipe yazılımsal
Vulkan) ile 30 saniyelik bir filmde render edilerek doğrulandı. O turda bulunan ve kite işlenen düzeltmeler:

- `Grade temperature` raea'da CIE x kaymasıdır (yaklaşık -0.3..0.3). `RUH` tablosundaki `sicaklik` değerleri
  (-2..5) `kit/isik.tsx`'te 0.03 ile çarpılır; çarpmadan verilirse bütün kare yeşile ya da kırmızıya kayar.
- Saç kabuğu kafanın daha arkasında (`z = -0.17`): önceki konumda yüzün üstünde çapraz bir bant çiziyordu.
- Kenar ışığı (`rim`) 0.12'ye indi: referansta beyaz kenar parlaması yok denecek kadar az.
- Büyü çemberinin iki halkası farklı yükseklikte: aynı düzlemde titreşiyordu (z-fighting).
- Kırmızı yıkama (`RenkYikama`) doruğun karanlık atölyesinde `guc={0.35}` ile daha iyi; 0.55 kareyi çamurlaştırır.

Çalıştırma notları:
- Proje klasörü bir git deposu olmalı (`git init`): raea, `../kit/` gibi klasör dışı içe aktarmaları yalnız
  raea'nın evinden ya da projenin git kökünden kabul eder.
- raea kaynaktan derlendiyse 3D için `sdk/react/js` ve `sdk/react/tw` içinde `bun install --frozen-lockfile`
  çalıştırılmış olmalı; yoksa render "bevy_react is not defined" der.
- raea değişmemiş bir dosyayı önceki hatayla yeniden reddeder: düzelttikten sonra dosyayı kaydet.
- `raea render`'ın `clips` hataları (saç küresi kafanın içinde, kollar gövdede) ilkel chibi için bilinçlidir.
