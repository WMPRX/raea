// Setler: referansın üç dünyası, ilkel şekillerle. Her biri "oyuncak diorama" gibi: kalın, yuvarlak hatlı,
// az poligonlu, düz renkli parçalar + mürekkep çizgisi. Detay (raflar, şişeler, kurutulmuş otlar, posterler)
// dünyayı "yaşanmış" gösterir: boş oda bu stilde en sık yapılan hatadır.
import { Mesh3d, Cuboid, Cylinder, Cone, Sphere, Plane3d } from "raea/mesh";
import { ToonMaterial, StandardMaterial } from "raea/pbr";
import { LinearRgba, Srgba } from "raea/color";
import { Quat, Transform } from "raea/transform";
import { MUREKKEP, PALET } from "./stil";

type Vec3 = [number, number, number];

const toon = (renk: string, cizgi = 2.5) => <ToonMaterial base_color={renk} steps={2} outline={{ width: cizgi, color: MUREKKEP }} />;
const isik = (renk: string, kat = 4) => <StandardMaterial base_color={renk} emissive={LinearRgba.from(Srgba.hex(renk)).mul(kat)} unlit />;

const Kutu = ({ k, b, renk, don = 0 }: { k: Vec3; b: Vec3; renk: string; don?: number }) => (
  <Mesh3d transform={Transform.fromXyz(...k).withRotation(Quat.fromEuler("XYZ", 0, don, 0))}>
    <Cuboid half_size={[b[0] / 2, b[1] / 2, b[2] / 2]} />
    {toon(renk)}
  </Mesh3d>
);

// Mum: krem gövde + parlayan alev (Bloom ile hale yapar). Mumun ışığı kit/isik.tsx'te ayrıca verilir.
export function Mum({ k, boy = 0.35, f = 0 }: { k: Vec3; boy?: number; f?: number }) {
  const titre = 1 + 0.08 * Math.sin(f * 0.9 + k[0] * 7);
  return (
    <>
      <Mesh3d transform={Transform.fromXyz(k[0], k[1] + boy / 2, k[2])}>
        <Cylinder radius={0.07} half_height={boy / 2} />
        {toon("#f3e3c3")}
      </Mesh3d>
      <Mesh3d transform={Transform.fromXyz(k[0], k[1] + boy + 0.07, k[2]).withScale([1, titre * 1.6, 1])}>
        <Sphere radius={0.045} />
        {isik(PALET.alev, 6)}
      </Mesh3d>
    </>
  );
}

// İksir şişesi: yuvarlak gövde + boyun, renkli ve hafif parlak.
export function Sise({ k, renk, boy = 0.18 }: { k: Vec3; renk: string; boy?: number }) {
  return (
    <>
      <Mesh3d transform={Transform.fromXyz(k[0], k[1] + boy * 0.5, k[2])}>
        <Sphere radius={boy * 0.5} />
        <ToonMaterial base_color={renk} steps={2} emissive={LinearRgba.from(Srgba.hex(renk)).mul(0.6)} outline={{ width: 2, color: MUREKKEP }} />
      </Mesh3d>
      <Mesh3d transform={Transform.fromXyz(k[0], k[1] + boy * 1.05, k[2])}>
        <Cylinder radius={boy * 0.16} half_height={boy * 0.18} />
        {toon("#e8dcc8", 2)}
      </Mesh3d>
    </>
  );
}

// Büyücü atölyesi: sıcak ahşap oda, raflarda şişeler, iple asılı kurutulmuş otlar, gece penceresi, yerde
// tebeşir büyü çemberi ve mumlar. Referansın ana mekânı (çekim 2, 5, 6, 7, 8).
export function Atolye({ f = 0 }: { f?: number }) {
  const siseler = [PALET.iksirPembe, PALET.iksirTurkuaz, "#ffd166", PALET.sihirMor, "#9be564", "#ff8c42"];
  return (
    <>
      {/* zemin ve duvarlar (kamera odanın içinde, arka ve sol duvar görünür) */}
      <Mesh3d transform={Transform.fromXyz(0, 0, 0)}>
        <Plane3d normal={[0, 1, 0]} half_size={[8, 8]} />
        {toon(PALET.zeminAhsap)}
      </Mesh3d>
      <Kutu k={[0, 3, -4]} b={[16, 6, 0.2]} renk={PALET.duvarSicak} />
      <Kutu k={[-5, 3, 0]} b={[0.2, 6, 10]} renk={PALET.duvarSicak} />
      {/* pencere: gece mavisi, içten parlak; çerçeve koyu ahşap */}
      <Mesh3d transform={Transform.fromXyz(2.6, 2.6, -3.88)}>
        <Cuboid half_size={[1.2, 0.9, 0.02]} />
        {isik(PALET.pencereGece, 1.4)}
      </Mesh3d>
      <Kutu k={[2.6, 2.6, -3.85]} b={[0.08, 1.9, 0.06]} renk={PALET.duvarGolge} />
      <Kutu k={[2.6, 2.6, -3.85]} b={[2.5, 0.08, 0.06]} renk={PALET.duvarGolge} />
      {/* raflar ve şişeler */}
      {[1.3, 2.1].flatMap((y, r) => [
        <Kutu key={`raf${r}`} k={[-0.6, y, -3.7]} b={[2.4, 0.08, 0.45]} renk={PALET.duvarGolge} />,
        ...siseler.map((_, i) => (
          <Sise key={`s${r}${i}`} k={[-1.6 + i * 0.4, y + 0.04, -3.65]} renk={siseler[(i + r * 2) % siseler.length]} boy={0.16 + ((i * 7 + r) % 3) * 0.04} />
        )),
      ])}
      {/* iple asılı kurutulmuş ot demetleri */}
      {Array.from({ length: 9 }, (_, i) => (
        <Mesh3d key={`ot${i}`} transform={Transform.fromXyz(-3 + i * 0.6, 4.1 - Math.sin((i / 8) * Math.PI) * 0.25, -3.8).withRotation(Quat.fromEuler("XYZ", Math.PI, 0, 0.1 * Math.sin(f * 0.05 + i)))}>
          <Cone radius={0.1} height={0.4} />
          {toon(i % 2 ? PALET.yaprak : "#8a7a3a", 2)}
        </Mesh3d>
      ))}
      {/* masa */}
      <Kutu k={[-3.6, 0.8, -2.6]} b={[1.8, 0.1, 1.0]} renk={PALET.duvarGolge} />
      {/* tebeşir büyü çemberi: ince, açık renkli halkalar (ToonMaterial değil: çizgisiz, düz, hafif parlak) */}
      {[1.6, 1.35].map((r, i) => (
        <Mesh3d key={`cember${i}`} transform={Transform.fromXyz(0.4, 0.005 + i * 0.006, 0.4)}>
          <Cylinder radius={r} half_height={0.002} />
          <StandardMaterial base_color={i ? PALET.zeminAhsap : "#f4ead6"} emissive={i ? undefined : LinearRgba.from(Srgba.hex("#f4ead6")).mul(0.4)} unlit />
        </Mesh3d>
      ))}
      {/* mumlar çemberin çevresinde */}
      {[0, 1.25, 2.5, 3.75, 5].map((a, i) => (
        <Mum key={`mum${i}`} k={[0.4 + Math.cos(a) * 1.7, 0, 0.4 + Math.sin(a) * 1.7]} boy={0.25 + (i % 3) * 0.1} f={f} />
      ))}
    </>
  );
}

// Uçurum: koyu mor/magenta gök, yüzen kayalar, zeminde turuncu lav çatlakları. Tehdit çekimi (çekim 4).
export function Ucurum({ f = 0 }: { f?: number }) {
  return (
    <>
      <Mesh3d>
        <Plane3d normal={[0, 1, 0]} half_size={[30, 30]} />
        {toon(PALET.ucurum)}
      </Mesh3d>
      {/* lav çatlakları: zemine yatık, parlak ince şeritler */}
      {Array.from({ length: 14 }, (_, i) => (
        <Mesh3d key={`lav${i}`} transform={Transform.fromXyz(-6 + ((i * 37) % 13), 0.01, -2 - ((i * 53) % 11)).withRotation(Quat.fromEuler("XYZ", 0, i * 1.3, 0))}>
          <Cuboid half_size={[0.6 + (i % 3) * 0.3, 0.005, 0.03]} />
          {isik(PALET.lav, 3)}
        </Mesh3d>
      ))}
      {/* sivri kayalar ve yüzen kaya parçaları */}
      {Array.from({ length: 10 }, (_, i) => (
        <Mesh3d key={`kaya${i}`} transform={Transform.fromXyz(-8 + i * 1.8, i % 2 ? 0.8 : 3 + Math.sin(f * 0.04 + i) * 0.3, -8 - (i % 4) * 2)}>
          <Cone radius={0.5 + (i % 3) * 0.3} height={1.2 + (i % 4) * 0.6} />
          {toon("#2b1438")}
        </Mesh3d>
      ))}
    </>
  );
}

// Teras: gün batımında yüzen adalar, taş kuleler (mor konik çatı, sarı parlayan pencereler), renkli ampul
// dizisi. Kapanış çekimi (çekim 9): sıcak, pastel, sakin.
export function Teras({ f = 0 }: { f?: number }) {
  const ampul = ["#ffd166", "#ff8fab", "#9be564", "#8ecae6", "#ffb703"];
  return (
    <>
      <Mesh3d>
        <Plane3d normal={[0, 1, 0]} half_size={[6, 3]} />
        {toon(PALET.gunBatimiAlt)}
      </Mesh3d>
      {[-3.5, 0.5, 4].flatMap((x, i) => [
          <Mesh3d key={`kule${i}`} transform={Transform.fromXyz(x, 1.6 + i * 0.4, -6 - i * 2)}>
            <Cylinder radius={0.7} half_height={1.6 + i * 0.4} />
            {toon(PALET.tugla)}
          </Mesh3d>,
          <Mesh3d key={`cati${i}`} transform={Transform.fromXyz(x, 3.2 + i * 0.8 + 0.7, -6 - i * 2)}>
            <Cone radius={0.95} height={1.4} />
            {toon(PALET.sapkaMor)}
          </Mesh3d>,
          <Mesh3d key={`pen${i}`} transform={Transform.fromXyz(x, 2 + i * 0.4, -5.28 - i * 2)}>
            <Sphere radius={0.14} />
            {isik("#ffe066", 3)}
          </Mesh3d>,
      ])}
      {/* ampul dizisi: iki direk arasında sarkan ip boyunca */}
      {Array.from({ length: 16 }, (_, i) => {
        const u = i / 15;
        return (
          <Mesh3d key={`amp${i}`} transform={Transform.fromXyz(-4 + u * 8, 2.4 - Math.sin(u * Math.PI) * 0.6, -1.2)}>
            <Sphere radius={0.07} />
            {isik(ampul[i % ampul.length], 2.5 + 0.5 * Math.sin(f * 0.15 + i))}
          </Mesh3d>
        );
      })}
      {/* korkuluk */}
      <Kutu k={[0, 0.3, -1.4]} b={[10, 0.6, 0.25]} renk={PALET.tugla} />
    </>
  );
}
