// brief.ts: projenin kökü. raea bunu çalıştırır; yazdığın her dosya buradan ulaşılabilir olmalı (raea check söyler).
// Köşeli parantezleri doldur; "look" satırı Büyülü Toon'un dünyasıdır, kişi başka bir şey demedikçe koru.
import { brief } from "raea/brief";

export default brief({
  title: "[FİLMİN ADI]",
  logline: "[tek cümle: kim, ne ister, ne ters gider]",
  audience: "[kim izler, nerede: YouTube 16:9 / Reels-TikTok 9:16]",
  believe: "[izleyici sonunda ne düşünsün]",
  mode: ["story"],
  look:
    "Büyülü Toon: cel-shaded (2 bant) chibi 3D karakterler, kalın morumsu-siyah mürekkep çizgisi, boş yuvarlak " +
    "kafalarda 2D çizgi yüz ifadeleri; sıcak mum ışıklı ahşap atölye + soğuk gece penceresi; mor/magenta sihir ışığı; " +
    "2D anime efektler (kıvılcım, güç çizgileri, renk yıkaması); kamera hiç durmaz (itme, punch-in, sarsıntı); " +
    "çekim başı 1-3.6 sn, tek uzun doruk çekimi; kapanış gün batımında geniş dış mekân.",
  notDoing: [
    "fotogerçekçi ışık ya da malzeme",
    "gri, düz, boş oda (her set dolu ve yaşanmış görünür)",
    "3D modellenmiş ağız/göz (yüzler her zaman 2D çizgi)",
    "başka bir oyunun ya da animasyonun karakterleri, logoları",
  ],
  deliver: [{ name: "film", specs: ["16:9", "1920x1080", "30 fps", "15-30 s"] }],
});
