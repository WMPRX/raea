// İlkel şekillerden bir chibi karakter: kocaman yuvarlak kafa (boş), önünde 2D çizgi yüz,
// küçük gövde/cüppe, iri şapka. Hepsi cel-shaded + mürekkep çizgili (ToonMaterial).
//
// Bu, hızlı başlangıç ve "storyboard" kalitesidir. Kahraman karakterler için gerçek model kullan
// (raea gen mesh ya da Blender'da modellenmiş .glb) ve <Model> içine <ToonMaterial outline/> koy;
// yüzü yine bu dosyadaki <Yuz> ile ekle. SKILL.md "Karakterler" bölümü.
import { staticFile } from "raea";
import { Entity, ImagePlane } from "raea/3d";
import { Mesh3d, Sphere, Cone, Cylinder, Capsule3d } from "raea/mesh";
import { ToonMaterial } from "raea/pbr";
import { Quat, Transform } from "raea/transform";
import { MUREKKEP, TEN, TEN_GOLGE } from "./stil";

export type Ifade =
  | "notr"
  | "soke"
  | "kendini-begenmis"
  | "kizgin"
  | "goz-kirpma"
  | "mutlu"
  | "seytani"
  | "endiseli";

// Yüz PNG'leri tools/faces.py ile üretilir ve projenin media/faces/ klasörüne kopyalanır.
export function Yuz({ ifade, boy = 0.9, z = 0.52, y = 0 }: { ifade: Ifade; boy?: number; z?: number; y?: number }) {
  return <ImagePlane src={staticFile(`faces/${ifade}.png`)} width={boy} height={boy} position={[0, y, z]} />;
}

const toon = (renk: string, golge?: string, cizgi = 3) => (
  <ToonMaterial base_color={renk} shadow_color={golge} steps={2} rim={{ intensity: 0.12, width: 0.15 }} outline={{ width: cizgi, color: MUREKKEP }} />
);

export type ChibiProps = {
  konum: [number, number, number];
  yon?: number; // y ekseninde dönüş (radyan); 0 = kameraya (+z) bakar
  ifade: Ifade;
  cuppe: string; // cüppe/elbise rengi
  sapka?: { renk: string; tip: "cadi" | "fotr" | "kukuleta" };
  sac?: string;
  // canlılık: kafa eğimi, nefes, zıplama ezilmesi (0 = duruş, + = esneme, - = ezilme)
  kafaEgim?: number;
  ezilme?: number;
  kolKalkik?: number; // 0..1: kollar yanda → havada (şaşkınlık / büyü yapma)
  olcek?: number;
};

export function Chibi({
  konum,
  yon = 0,
  ifade,
  cuppe,
  sapka,
  sac = "#3a4a7a",
  kafaEgim = 0,
  ezilme = 0,
  kolKalkik = 0,
  olcek = 1,
}: ChibiProps) {
  // squash & stretch: hacmi koru (y uzarsa x/z incelir)
  const sy = 1 + ezilme;
  const sxz = 1 / Math.sqrt(sy);
  const kol = -0.3 - kolKalkik * 1.9;
  return (
    <Entity
      transform={Transform.fromXyz(...konum)
        .withRotation(Quat.fromEuler("XYZ", 0, yon, 0))
        .withScale([sxz * olcek, sy * olcek, sxz * olcek])}
    >
      {/* gövde: koni cüppe (oran: kafa gövdenin ~1.2 katı, chibi) */}
      <Mesh3d transform={Transform.fromXyz(0, 0.42, 0)}>
        <Cone radius={0.36} height={0.84} />
        {toon(cuppe)}
      </Mesh3d>
      {/* kollar */}
      {[-1, 1].map((s) => (
        <Mesh3d key={s} transform={Transform.fromXyz(s * 0.26, 0.62, 0.02).withRotation(Quat.fromEuler("XYZ", 0, 0, s * kol))}>
          <Capsule3d radius={0.07} half_length={0.16} />
          {toon(cuppe)}
        </Mesh3d>
      ))}
      {/* kafa ve yüz birlikte eğilir */}
      <Entity transform={Transform.fromXyz(0, 1.25, 0).withRotation(Quat.fromEuler("XYZ", 0, 0, kafaEgim))}>
        <Mesh3d>
          <Sphere radius={0.5} />
          {toon(TEN, TEN_GOLGE)}
        </Mesh3d>
        {/* saç: kafanın arka-üstünü saran biraz büyük bir küre kabuğu */}
        <Mesh3d transform={Transform.fromXyz(0, 0.12, -0.17).withScale([1.05, 0.97, 0.94])}>
          <Sphere radius={0.5} />
          {toon(sac)}
        </Mesh3d>
        <Yuz ifade={ifade} />
        {sapka?.tip === "cadi" && (
          <>
            <Mesh3d transform={Transform.fromXyz(0, 0.36, 0).withRotation(Quat.fromEuler("XYZ", -0.12, 0, 0.08))}>
              <Cylinder radius={0.95} half_height={0.025} />
              {toon(sapka.renk)}
            </Mesh3d>
            <Mesh3d transform={Transform.fromXyz(0.05, 0.85, -0.06).withRotation(Quat.fromEuler("XYZ", -0.25, 0, 0.18))}>
              <Cone radius={0.45} height={1.0} />
              {toon(sapka.renk)}
            </Mesh3d>
          </>
        )}
        {sapka?.tip === "fotr" && (
          <>
            <Mesh3d transform={Transform.fromXyz(0, 0.38, 0)}>
              <Cylinder radius={0.7} half_height={0.025} />
              {toon(sapka.renk)}
            </Mesh3d>
            <Mesh3d transform={Transform.fromXyz(0, 0.55, 0)}>
              <Cylinder radius={0.42} half_height={0.17} />
              {toon(sapka.renk)}
            </Mesh3d>
          </>
        )}
        {sapka?.tip === "kukuleta" && (
          <Mesh3d transform={Transform.fromXyz(0, 0.05, -0.12).withScale([1.15, 1.12, 1.1])}>
            <Sphere radius={0.5} />
            {toon(sapka.renk)}
          </Mesh3d>
        )}
      </Entity>
    </Entity>
  );
}

// Zıplama eğrisi: hazırlık ezilmesi → havalanma → iniş ezilmesi. f: çekimin karesi, bas: zıplamanın başladığı kare.
export function zipla(f: number, bas: number, yukseklik = 0.6) {
  const t = f - bas;
  if (t < 0) return { y: 0, ezilme: 0 };
  if (t < 3) return { y: 0, ezilme: -0.18 * (t / 3) }; // hazırlık
  const hava = 14; // havada kalma kareleri
  if (t < 3 + hava) {
    const u = (t - 3) / hava;
    return { y: yukseklik * 4 * u * (1 - u), ezilme: 0.15 * (1 - u) };
  }
  const k = t - 3 - hava;
  return { y: 0, ezilme: k < 4 ? -0.15 * (1 - k / 4) : 0 }; // iniş
}
