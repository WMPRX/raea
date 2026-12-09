// Kamera dili: referansta kamera hiç durmaz. Her çekimde ya yavaş bir itme (push-in), ya bir kaydırma,
// ya da vurgu anında ani bir "punch-in" + sarsıntı vardır. Bunlar kareden hesaplanır.
import { Easing, interpolate } from "raea";
import { Transform } from "raea/transform";
import { HAREKET } from "./stil";

type Vec3 = [number, number, number];

const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const tohum = (i: number) => {
  const x = Math.sin(i * 91.7 + 17.3) * 43758.5453;
  return x - Math.floor(x);
};

// Yavaş itme / kaydırma: kamera çekim boyunca A'dan B'ye, hedefe bakarak, yumuşak (in-out) gider.
export function kay(f: number, sure: number, a: Vec3, b: Vec3, hedef: Vec3, hedefB?: Vec3) {
  const u = interpolate(f, [0, sure], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; // in-out cubic
  return { konum: lerp3(a, b, t), hedef: hedefB ? lerp3(hedef, hedefB, t) : hedef };
}

// Punch-in: vurgu karesinde kamera hedefe doğru hızla (4 kare) yaklaşır, sonra yavaşça yerleşir.
// oran: mesafenin ne kadarı kapanır (0.08-0.2)
export function vurgu(konum: Vec3, hedef: Vec3, f: number, an: number, oran = 0.12): Vec3 {
  const t = f - an;
  if (t < 0) return konum;
  const k =
    t < HAREKET.vurgu
      ? interpolate(t, [0, HAREKET.vurgu], [0, 1], { easing: Easing.out(Easing.cubic) })
      : 1 + 0.15 * Math.exp(-(t - HAREKET.vurgu) / 6) * Math.sin((t - HAREKET.vurgu) * 0.6);
  return lerp3(konum, hedef, oran * k);
}

// Sarsıntı: darbe anında birkaç kare süren, sönümlenen titreme (metre cinsinden genlik).
export function sars(konum: Vec3, f: number, an: number, genlik = 0.06): Vec3 {
  const t = f - an;
  if (t < 0 || t > HAREKET.sarsinti * 2) return konum;
  const s = genlik * Math.exp(-t / HAREKET.sarsinti);
  return [konum[0] + (tohum(t) - 0.5) * 2 * s, konum[1] + (tohum(t + 50) - 0.5) * 2 * s, konum[2]];
}

// Hafif el kamerası nefesi: "kilitli" görünmesin diye çok küçük, yavaş salınım.
export function nefes(konum: Vec3, f: number, genlik = 0.015): Vec3 {
  return [konum[0] + Math.sin(f * 0.07) * genlik, konum[1] + Math.sin(f * 0.05 + 1) * genlik, konum[2]];
}

export const kameraDonusumu = (konum: Vec3, hedef: Vec3) => Transform.fromXyz(...konum).lookingAt(hedef);
