# Büyülü Toon: stil kılavuzu (referans dosyası)

Kaynak: kullanıcının yüklediği `animasyon.mp4`. Bu dosya, raea'nın video-decompiler skill'indeki "filmi parçalarına
ayır" yöntemiyle yazıldı (TAKE-APART.md): önce karelerde görülen, sonra ölçülen, en son yorum. Videonun kendisi
değil, **biçimi** alınır: karakterleri, yüzleri, logoları ve müziği onundur, bizim değil.

> **İddia:** 17 saniyede 9 çekim, her biri tek bir duyguyu tek bir yüz ifadesiyle satar; 3D dünya oyuncak gibi
> sıcak ve dolu, duygular ise 2D çizgiyle (yüzler, kıvılcımlar, renk yıkaması) verilir.

Görsel referans: `referans/kontak-2fps.jpg` (bütün film, saniyede 2 kare) ve `referans/kareler.jpg` (4 tam kare).

## Ölçülen

| | |
|---|---|
| Süre / boyut | 17.53 sn, 1280×720, 30 fps, H.264 |
| Ses | Ses kanalı var ama **sessiz** (-70 LUFS). Müzik/ses efekti bu videodan alınamadı. |
| Çekim sayısı | 9 (sahne-değişimi eşiği 0.2 ile ölçüldü) |
| Kesme anları (sn) | 1.43 · 3.13 · 4.93 · 6.30 · 7.40 · 9.53 · 11.60 · 15.20 |
| Çekim süreleri (sn) | 1.4 · 1.7 · 1.8 · 1.4 · 1.1 · 2.1 · 2.1 · **3.6** · 2.3 (ortalama ~1.95) |
| Animasyon | "Birler" üzerinde (her kare yeni); 526 karede yalnız 2 tekrar kare. Kamera hiç durmuyor. |
| Geçişler | Hepsi düz kesme. Geçişi; ruh hâli/renk değişimi taşır (mor → kahve → magenta → turuncu → kırmızı → altın). |

## Omurga (zaman cetveli)

```
0.0 ─1.4  [1 ŞOK]  yakın · gece-taş · mavi-mor   büyücü, halka gözler, ter damlası; yavaş itme
1.4 ─3.1  [2 SİHİR] geniş · atölye + magenta spot  cadı zıplar/havada, kıvılcımlar, yanda şaşkın arkadaş
3.1 ─4.9  [3 DEDEKTİF] yakın · koyu raflar        fötr+büyüteç; ifade ortada değişir (sırıtış → kızgın)
4.9 ─6.3  [4 TEHDİT] omuz üstü · uçurum magenta   dev kırmızı-maskeli figür, lav çatlakları, yüzen kayalar
6.3 ─7.4  [5 GÖZ KIRPMA] orta · sıcak atölye      korkuluk-büyücü fenerli asa, göz kırpar (en kısa çekim)
7.4 ─9.5  [6 KRİSTAL] geniş-alçak · atölye        kristal büyü çemberinden çıkar, krem güç çizgileri, sarsıntı
9.5 ─11.6 [7 KAZAN] orta · sıcak atölye           cadı mutlu, kazandan yeşil yapraklar
11.6─15.2 [8 ÖFKE DORUĞU] orta → ekstrem yakın    kırmızı yıkama; yapraklar fırtına; ifade: kızgın → şeytani sırıtış
15.2─17.5 [9 KAPANIŞ] geniş dış · gün batımı      yüzen adalar, kuleler, ampul dizisi; arkası dönük büyücü; yavaş kaydırma
```

Bağlar: **mor şapka** her çekimde var (açılış, sihir, tehdit, kristal, doruk, kapanış). Film mor şapkalı bir
büyücüyle açılıp mor şapkalı bir büyücüyle kapanır. **Atölye** dört kez döner: ev. Tehdit tek "dışarı" ve
tek soğuk-karanlık yer.

## Dünya: her şey neyden yapılmış

- **Malzeme:** cel-shaded (2 bant: aydınlık + tek gölge), gölge bandı gri değil **morumsu/sıcak**. Yüzeyler
  hafif fırça dokulu (el boyaması diffuse), yansıma yok.
- **Çizgi:** kalın mürekkep (1080p'de ~3-4 px), siluet + kıvrımlar; renk saf siyah değil, morumsu-koyu
  (`#14101c`). Uzak nesnelerde çizgi incelir ya da kaybolur.
- **Karakterler:** chibi (kafa ≈ gövde boyu), boş yuvarlak beyaz/pembe kafa; **yüz 2D çizgi** (anime/manga
  işaretleri: halka gözler, ter damlası, ^^ gözler, çatık kaş, sivri diş, kızarıklık). İri şapkalar (cadı,
  fötr, kukuleta, kedi kulaklı cadı) karakterin siluetidir. Kostümde yamalar, dikiş çizgileri, iksir şişeleri.
- **Setler:** "oyuncak diorama". Az poligonlu, köşeli ama dolu: raflar dolusu renkli şişe, ipte kurutulmuş
  otlar, posterler, kitap yığınları, saksı bitkileri, tebeşir büyü çemberi ve mumlar. Boş yüzey neredeyse yok.
- **Işık:** pratik ışıklar hikâyeyi taşır: mumlar (sıcak, titrek, parlamalı), gece penceresi (soğuk mavi-mor
  dolgu), tepeden sihir spotu (magenta koni). Sıcak/soğuk karşıtlığı her iç mekânda var.
- **Efekt (2D, üstte):** kıvılcım ve dört köşeli yıldızlar, krem/sarı güç çizgileri, yeşil yaprak fırtınası,
  tam ekran kırmızı yıkama, havada toz. Hepsi düz renk, el çizimi; 3D'nin üstüne biner.
- **Asla görülmeyen:** fotogerçekçi doku, gri boş oda, 3D modellenmiş ağız, yazı/altyazı, beyaz zemin.

## Renk senaryosu

| Çekim | Baskın | Karşıt |
|---|---|---|
| 1 Şok | taş lacivert-mor `#1c1830` | mum sarısı `#f2c35a` |
| 2 Sihir | ahşap kahve `#8a4a2c` | magenta spot `#c65fb5`, gece penceresi `#3b3aa8` |
| 3 Dedektif | koyu raf lacivert | kahve palto/fötr, yeşil şişe ışığı |
| 4 Tehdit | magenta gök `#42082d`, siyah-mor kaya | şeytan kırmızısı `#ae1b1d`, lav `#ff5a1f` |
| 5-7 Atölye | sıcak turuncu-kahve | mor kristal `#8b3fd9`, gece mavisi |
| 8 Öfke | kırmızı yıkama `#c8102e` | mor şapka, parlayan kırmızı gözler |
| 9 Kapanış | gün batımı altın `#f4c27a` → gül `#c98a8a` | mor çatılar `#71178a`, renkli ampuller |

Kural: her çekim **bir baskın + bir karşıt** renk. Mor, filmin imza rengi; her çekimde en az bir mor öğe.

## Biçimsel fikir

**Duygu 2D'dir, dünya 3D'dir.** Kamera ve ışık 3D sahnede gerçekçi davranır (itme, paralaks, gölge), ama her
duygusal vuruş 2D bir işaretle gelir: ifade değişimi (2 karede, ara kare yok), kıvılcım, renk yıkaması.
İzleyici duyguyu yüzden okur; bu yüzden yüz her çekimde okunur boyda.

## Hareket

- **Kamera:** her çekimde hareket: yavaş itme (1, 3, 7), yan kaydırma (9), vurgu anında punch-in (4 karede
  %10-15 yaklaşma) + 4-6 karelik sarsıntı (6, 8). Kilitli kamera yok; en sakin çekimde bile hafif "nefes".
- **Karakter:** sürekli ikincil hareket (kafa eğimi, kol, nefes). Zıplamada belirgin hazırlık-ezilme →
  esneme → iniş-ezilme. Büyük poz değişimleri hızlı (6-10 kare), aradaki tutmalar canlı.
- **İfade değişimi:** anlık (çizgi yüz değişir), genelde çekimin ortasında, kamera vurgusuyla aynı karede.
- **Efekt:** hızlı girer (2-4 kare), yavaş söner (15-30 kare).

## Dinamik (tırmanış)

Sakin-komik açılış (1-3) → tehdit (4) → kısa nefes (5, göz kırpma) → güç (6) → sevinç (7) → **doruk** (8: en
uzun çekim, en yakın kadraj, en doygun renk) → sakin kapanış (9: en geniş kadraj, en yumuşak renk). Doruğun
hemen ardından en geniş ve en sakin çekim gelir: karşıtlık kapanışı taşır.

## Zayıf notlar (alma)

- 4.9-6.3: tehdit çekiminde ön plandaki karakterler arkadan ve karanlık; kim olduklarını okumak zor.
- 15.2-17.5: kapanış güzel ama hikâyeyi bağlamıyor; önceki 8 çekimle ilişkisi yalnızca mor şapka.
- Ses yok: ritim tamamen görsel. Kendi filmimizde ses tasarımı olmalı (SKILL.md, "Ses").

## Hediyeler (al)

- 3.1-4.9: büyütecin camında yansıyan sahne, ifadenin cümle ortasında dönmesi.
- 7.4-9.5: güç çizgilerinin 3D dünyaya değil ekrana çizilmesi (perspektif yok): anime hissi.
- 11.6-15.2: kırmızı yıkama altında mor şapkanın tek soğuk renk olarak kalması.

## Ne alıyoruz, ne onlarda kalıyor

**Alınan (biçim):** 9 çekimlik omurga ve süreleri, ruh hâli → renk eşlemesi, "duygu 2D / dünya 3D" fikri,
chibi oranları, boş kafa + 2D yüz yöntemi, cel-shading + mürekkep çizgisi, sıcak/soğuk pratik ışık, 2D efekt
dili, kamera dili, tek uzun doruk + geniş sakin kapanış.

**Onlarda kalan:** karakterlerin kendisi (tasarımları, kostümleri, maskeli dev), mekânların birebir düzeni,
yüz çizimleri, isimler, logolar, müzik. Bu skill ile yapılan her film kendi karakterlerini ve hikâyesini kurar.

## Bilinmeyen

Videonun yapımcısı, kullanılan motor/araç, müziği (dosyada ses sessiz). Bunlar dosyadan çıkarılamadı.
