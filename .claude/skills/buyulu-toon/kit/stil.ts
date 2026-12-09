// Büyülü Toon: stilin sayıları tek yerde. Referans videodan ölçülüp gözle düzeltildi (STIL.md).
// Renkleri buradan oku; sahnelere hex yazma. Kişinin taste.ts'i ya da brand.json'u varsa önce o gelir.

export const FPS = 30; // referans 30 fps, 1280x720; 1920x1080 ya da 1080x1920 de olur
export const SN = (s: number) => Math.round(s * FPS);

// Mürekkep ve ten
export const MUREKKEP = "#14101c"; // çizgi rengi: saf siyah değil, morumsu-koyu
export const TEN = "#f6e6ea"; // yuvarlak, boş kafalar: hafif pembe-beyaz
export const TEN_GOLGE = "#c9a3c4"; // tenin gölge bandı: gri değil, morumsu

// Dünya paleti
export const PALET = {
  duvarSicak: "#8a4a2c", // mum ışığında ahşap/sıva duvar
  duvarGolge: "#41221e",
  zeminAhsap: "#5b251b",
  pencereGece: "#3b3aa8", // pencereden görünen yıldızlı gece
  pencereParlak: "#5f48c0",
  tasGece: "#1c1830", // soğuk taş duvar (gece sahnesi)
  sihirMor: "#8b3fd9", // ana vurgu: şapkalar, kristal, büyü ışığı
  sapkaMor: "#71178a",
  spotMagenta: "#c65fb5",
  mum: "#f2c35a",
  alev: "#ffe28a",
  iksirPembe: "#ff4f8b",
  iksirTurkuaz: "#25c6b8",
  seytanKirmizi: "#ae1b1d",
  lav: "#ff5a1f",
  ucurum: "#1a0820",
  gokMagenta: "#42082d",
  ofke: "#c8102e",
  gunBatimiUst: "#f4c27a",
  gunBatimiAlt: "#c98a8a",
  tugla: "#7c525d",
  cimen: "#6f8f4e",
  yaprak: "#3e6b3a",
} as const;

// Ruh hâlleri: her çekim bunlardan birini seçer. Işık, sis ve renk düzeltmesi buradan gelir (kit/isik.tsx).
export type RuhHali = "sicak-atolye" | "sihir" | "gece-tas" | "tehdit" | "ofke" | "gun-batimi";

export const RUH: Record<
  RuhHali,
  {
    ortam: string; // AmbientLight rengi
    ortamGuc: number; // 80-160: düşük = sert gölge bandı
    sis: string; // Fog rengi = arka plan rengi, uzak şeyler içinde erir
    sisYakin: number;
    sisUzak: number;
    sicaklik: number; // Grade temperature: + sıcak, - soğuk
    vinyet: number;
    parlama: number; // Bloom intensity
    zemin: string; // AbsoluteFill arka planı (kameranın temizleme rengi)
  }
> = {
  "sicak-atolye": { ortam: "#ffb27a", ortamGuc: 110, sis: "#2a1410", sisYakin: 8, sisUzak: 26, sicaklik: 3, vinyet: 0.3, parlama: 0.5, zemin: "#2a1410" },
  sihir: { ortam: "#d9a0ff", ortamGuc: 100, sis: "#2a1030", sisYakin: 8, sisUzak: 24, sicaklik: 1, vinyet: 0.3, parlama: 0.9, zemin: "#2a1030" },
  "gece-tas": { ortam: "#8a86d9", ortamGuc: 90, sis: "#0d0b18", sisYakin: 6, sisUzak: 20, sicaklik: -2, vinyet: 0.35, parlama: 0.6, zemin: "#0d0b18" },
  tehdit: { ortam: "#8a2a7a", ortamGuc: 80, sis: "#42082d", sisYakin: 10, sisUzak: 40, sicaklik: 0, vinyet: 0.4, parlama: 0.8, zemin: "#42082d" },
  ofke: { ortam: "#ff6a5a", ortamGuc: 120, sis: "#3c1424", sisYakin: 6, sisUzak: 22, sicaklik: 5, vinyet: 0.45, parlama: 0.7, zemin: "#3c1424" },
  "gun-batimi": { ortam: "#ffd6b0", ortamGuc: 150, sis: "#e8b48a", sisYakin: 20, sisUzak: 70, sicaklik: 2, vinyet: 0.2, parlama: 0.5, zemin: "#f4c27a" },
};

// Zamanlama (referansta ölçüldü: 9 çekim / 17.5 sn, çekim başı 1.1-3.6 sn, ortalama ~1.9 sn)
export const CEKIM = {
  enKisa: SN(1.0), // tepki / göz kırpma çekimi
  tipik: SN(1.8),
  doruk: SN(3.6), // tek uzun çekim: duygu tırmanışı (yakınlaşma + ifade değişimi)
  kapanis: SN(2.3), // geniş dış mekân, yavaş kaydırma
};

// Hareket (kare sayısı 30 fps'te)
export const HAREKET = {
  ifadeDegisimi: 2, // yüz ifadesi bir anda değişir (2D çizim gibi), arada geçiş yok
  zipla: 8, // hazırlık (squash) 3 kare + havalanma 5 kare
  vurgu: 4, // "punch-in": kamera 4 karede %8-15 yaklaşır, sonra yavaşça yerleşir
  sarsinti: 6, // darbe anında kamera titremesi
  yakinlasma: SN(3), // doruk çekiminde yavaş, sürekli itme
};
