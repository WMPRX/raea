// 2D efekt katmanları: 3D sahnenin ÜSTÜNE çizilir (raea'da 3D sayfanın altında, 2D parçalar üstündedir).
// Referansta büyü, kıvılcım ve hız çizgileri el çizimi 2D'dir; 3D dünyanın üstüne "anime FX" gibi biner.
// Hepsi kareden hesaplanır (rastgelelik sabit tohumlu): aynı kare her render'da aynı çizilir.
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "raea";
import { PALET } from "./stil";

const tohum = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Kıvılcımlar: küçük parlak noktalar ve dört köşeli yıldızlar, merkezden saçılır ve söner.
export function Kivilcim({
  merkez = [0.5, 0.5],
  adet = 40,
  renk = PALET.alev,
  baslangic = 0,
  sure = 24,
}: {
  merkez?: [number, number];
  adet?: number;
  renk?: string;
  baslangic?: number;
  sure?: number;
}) {
  const f = useCurrentFrame() - baslangic;
  const { width, height } = useVideoConfig();
  if (f < 0 || f > sure) return null;
  const u = f / sure;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height}>
        {Array.from({ length: adet }, (_, i) => {
          const a = tohum(i) * Math.PI * 2;
          const hiz = 0.15 + tohum(i + 99) * 0.35;
          const r = hiz * Math.sqrt(u) * width * 0.6;
          const x = merkez[0] * width + Math.cos(a) * r;
          const y = merkez[1] * height + Math.sin(a) * r - u * u * 40;
          const s = (2 + tohum(i + 7) * 6) * (1 - u);
          const yildiz = i % 4 === 0;
          return yildiz ? (
            <path
              key={i}
              d={`M${x},${y - s * 2} L${x + s * 0.4},${y} L${x},${y + s * 2} L${x - s * 0.4},${y} Z M${x - s * 2},${y} L${x},${y + s * 0.4} L${x + s * 2},${y} L${x},${y - s * 0.4} Z`}
              fill={renk}
              opacity={1 - u * 0.6}
            />
          ) : (
            <circle key={i} cx={x} cy={y} r={s} fill={renk} opacity={1 - u} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}

// Hız / güç çizgileri: bir noktadan dışa fırlayan kalın, krem renkli şeritler (kristal belirmesi, büyü patlaması).
export function GucCizgileri({
  merkez = [0.5, 0.6],
  adet = 14,
  renk = "#fff1c9",
  baslangic = 0,
  sure = 16,
}: {
  merkez?: [number, number];
  adet?: number;
  renk?: string;
  baslangic?: number;
  sure?: number;
}) {
  const f = useCurrentFrame() - baslangic;
  const { width, height } = useVideoConfig();
  if (f < 0 || f > sure) return null;
  const u = f / sure;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <svg width={width} height={height}>
        {Array.from({ length: adet }, (_, i) => {
          const a = (i / adet) * Math.PI * 2 + tohum(i) * 0.4;
          const ic = (0.08 + u * 0.5) * width;
          const boy = (0.06 + tohum(i + 3) * 0.12) * width * (1 - u * 0.7);
          const cx = merkez[0] * width;
          const cy = merkez[1] * height;
          const kal = (6 + tohum(i + 5) * 10) * (1 - u);
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * ic}
              y1={cy + Math.sin(a) * ic}
              x2={cx + Math.cos(a) * (ic + boy)}
              y2={cy + Math.sin(a) * (ic + boy)}
              stroke={renk}
              strokeWidth={kal}
              strokeLinecap="square"
              opacity={1 - u}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}

// Renk yıkaması: tüm kareyi bir renge boğar (öfke anında kırmızı). Hızlı girer (3-4 kare), yavaş çıkar.
export function RenkYikama({
  renk = PALET.ofke,
  giris,
  cikis,
  guc = 0.55,
}: {
  renk?: string;
  giris: number;
  cikis: number;
  guc?: number;
}) {
  const f = useCurrentFrame();
  const o = interpolate(f, [giris, giris + 4, cikis - 10, cikis], [0, guc, guc, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: renk, opacity: o, mixBlendMode: "multiply", pointerEvents: "none" }} />;
}

// Toz / sihir parçacıkları: havada yavaşça süzülen küçük ışık noktaları (her iç mekân çekiminde arka planda).
export function HavaTozu({ adet = 30, renk = "#ffd9a0" }: { adet?: number; renk?: string }) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height}>
        {Array.from({ length: adet }, (_, i) => {
          const x = ((tohum(i) + f * 0.0008 * (0.5 + tohum(i + 1))) % 1) * width;
          const y = ((tohum(i + 2) - f * 0.0015 * (0.5 + tohum(i + 3)) + 10) % 1) * height;
          const titre = 0.5 + 0.5 * Math.sin(f * 0.2 + i);
          return <circle key={i} cx={x} cy={y} r={1.5 + tohum(i + 4) * 2.5} fill={renk} opacity={0.25 + titre * 0.5} />;
        })}
      </svg>
    </AbsoluteFill>
  );
}
