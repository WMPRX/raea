// Büyülü Toon'un "görünüşü": ışık, sis, parlama ve renk düzeltmesi tek bileşende, ruh hâline göre.
// Her çekimin <Sequence>'i içine bir <ToonIsik ruh="..."/> koy: efektler karenin kendisine aittir,
// bu yüzden her çekim kendi ruh hâlini taşır ve film tek seferde render edilir.
import { AmbientLight, PointLight, SpotLight, DirectionalLight } from "raea/light";
import { Bloom, Fog, Grade, ToneMapping } from "raea/3d";
import { Transform } from "raea/transform";
import { PALET, RUH, type RuhHali } from "./stil";

type Vec3 = [number, number, number];

export function ToonIsik({
  ruh,
  mumlar = [],
  sihirSpotu,
  gunes,
}: {
  ruh: RuhHali;
  mumlar?: Vec3[]; // her mum küçük, sıcak bir nokta ışığı (en çok 4-5 tane: gölge haritası pahalı)
  sihirSpotu?: { konum: Vec3; hedef: Vec3; guc?: number }; // tepeden düşen mor/magenta sihir ışığı
  gunes?: { konum: Vec3; renk?: string }; // dış mekân: alçak, sıcak gün batımı güneşi
}) {
  const r = RUH[ruh];
  return (
    <>
      <ToneMapping mode="agx" />
      <AmbientLight brightness={r.ortamGuc} color={r.ortam} />
      {mumlar.map((m, i) => (
        <PointLight key={i} transform={Transform.fromXyz(...m)} intensity={60000} range={4} color={PALET.mum} shadow_maps_enabled={i === 0} />
      ))}
      {sihirSpotu && (
        <SpotLight
          transform={Transform.fromXyz(...sihirSpotu.konum).lookingAt(sihirSpotu.hedef)}
          intensity={sihirSpotu.guc ?? 2400000}
          color={PALET.spotMagenta}
          outer_angle={0.35}
          inner_angle={0.2}
          shadow_maps_enabled
        />
      )}
      {gunes && (
        <DirectionalLight
          transform={Transform.fromXyz(...gunes.konum).lookingAt([0, 0, 0])}
          illuminance={9000}
          color={gunes.renk ?? "#ffcf9a"}
          shadow_maps_enabled
        />
      )}
      <Fog color={r.sis} near={r.sisYakin} far={r.sisUzak} />
      <Bloom intensity={r.parlama} threshold={0.85} />
      <Grade temperature={r.sicaklik * 0.03} vignette={r.vinyet} />
    </>
  );
}
