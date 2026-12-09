// Büyülü Toon başlangıç filmi: referansın 9 çekimlik iskeleti, özgün karakterlerle.
// Hikâye (örnek): "Kayıp İksir". Bir büyücü çırağı kazanı patlatır; dedektif ipucu bulur; uçurumdaki dev
// tehdit görünür; korkuluk-büyücü göz kırpar; kristal çağrılır; çırak iksiri bulur, sonra kontrolden çıkar;
// kapanışta gün batımında yüzen kasaba.
//
// Bunu kopyala, hikâyeni CEKIMLER tablosuna yaz, her çekim bileşenini kendi sahnenle değiştir.
// Süreler kit/stil.ts'teki CEKIM'den; ruh hâlleri RUH'tan; kamera kit/kamera.ts'ten.
import { AbsoluteFill, Composition, Sequence, registerRoot, useCurrentFrame } from "raea";
import { Camera3d } from "raea/camera";
import { Mesh3d, Cone } from "raea/mesh";
import { ToonMaterial } from "raea/pbr";
import { LinearRgba, Srgba } from "raea/color";
import { Quat, Transform } from "raea/transform";
import { FPS, SN, PALET, MUREKKEP, RUH, type RuhHali } from "../kit/stil";
import { ToonIsik } from "../kit/isik";
import { Chibi, zipla } from "../kit/chibi";
import { Atolye, Ucurum, Teras, Mum } from "../kit/setler";
import { Kivilcim, GucCizgileri, RenkYikama, HavaTozu } from "../kit/efekt";
import { kay, vurgu, sars, nefes, kameraDonusumu } from "../kit/kamera";

const FOV = (deg: number) => ({ Perspective: { fov: (deg * Math.PI) / 180 } });

// Çekim tablosu: tek saat. Her satır: ad, süre, ruh hâli. Başlangıçlar toplanarak çıkar.
const CEKIMLER: { ad: string; sure: number; ruh: RuhHali }[] = [
  { ad: "1-soke-yakin", sure: SN(1.4), ruh: "gece-tas" },
  { ad: "2-sihir-genis", sure: SN(1.7), ruh: "sihir" },
  { ad: "3-dedektif", sure: SN(1.8), ruh: "gece-tas" },
  { ad: "4-tehdit", sure: SN(1.4), ruh: "tehdit" },
  { ad: "5-goz-kirpma", sure: SN(1.1), ruh: "sicak-atolye" },
  { ad: "6-kristal", sure: SN(2.1), ruh: "sihir" },
  { ad: "7-kazan", sure: SN(2.1), ruh: "sicak-atolye" },
  { ad: "8-ofke-doruk", sure: SN(3.6), ruh: "ofke" },
  { ad: "9-kapanis", sure: SN(2.3), ruh: "gun-batimi" },
];
let t = 0;
const BAS = CEKIMLER.map((c) => ((t += c.sure), t - c.sure));
const TOPLAM = t;

// ---- 1. Şok (yakın): karanlık taş oda, mumlar; büyücü kameraya dönük, gözler halka, ter damlası.
function Soke() {
  const f = useCurrentFrame();
  const { konum, hedef } = kay(f, CEKIMLER[0].sure, [0, 1.5, 2.6], [0, 1.45, 2.1], [0, 1.3, 0]);
  return (
    <>
      <Camera3d transform={kameraDonusumu(nefes(konum, f), hedef)} projection={FOV(38)} />
      <ToonIsik ruh="gece-tas" mumlar={[[-1.1, 1.9, -0.6]]} />
      <Mum k={[-1.1, 1.4, -0.6]} f={f} />
      <Mum k={[-0.8, 1.5, -0.7]} f={f} />
      <Chibi konum={[0, 0, 0]} ifade="soke" cuppe={PALET.sapkaMor} sapka={{ renk: PALET.sihirMor, tip: "cadi" }} kolKalkik={0.4} kafaEgim={Math.sin(f * 0.6) * 0.03} />
    </>
  );
}

// ---- 2. Sihir (geniş): atölye, tepeden magenta spot; cadı zıplar, havada kalır, kıvılcımlar saçılır.
function Sihir() {
  const f = useCurrentFrame();
  const z = zipla(f, 4, 0.7);
  return (
    <>
      <Camera3d transform={kameraDonusumu(nefes([0.6, 2.2, 6.5], f), [0.3, 1.2, 0])} projection={FOV(45)} />
      <ToonIsik ruh="sihir" mumlar={[[1.9, 0.5, 0.4], [-1, 0.5, 1.6]]} sihirSpotu={{ konum: [0.8, 5.5, 0.5], hedef: [0.8, 0, 0.3] }} />
      <Atolye f={f} />
      <Chibi konum={[-1.3, 0, 0.2]} yon={0.4} ifade="soke" cuppe="#c9a25a" sapka={{ renk: "#d8b46a", tip: "kukuleta" }} />
      <Chibi konum={[0.8, z.y, 0.3]} ifade="kizgin" cuppe="#3d3f8f" sapka={{ renk: PALET.sihirMor, tip: "cadi" }} ezilme={z.ezilme} kolKalkik={0.8} />
    </>
  );
}

// ---- 3. Dedektif (yakın): kendini beğenmiş → ifade bir anda kızgına döner (çekimin ortasında).
function Dedektif() {
  const f = useCurrentFrame();
  const an = SN(0.9);
  const { konum, hedef } = kay(f, CEKIMLER[2].sure, [0.5, 1.4, 2.4], [0.35, 1.4, 2.2], [0, 1.3, 0]);
  return (
    <>
      <Camera3d transform={kameraDonusumu(vurgu(konum, hedef, f, an, 0.1), hedef)} projection={FOV(40)} />
      <ToonIsik ruh="gece-tas" mumlar={[[1.2, 1.8, 0.4]]} />
      <Chibi konum={[0, 0, 0]} yon={-0.2} ifade={f < an ? "kendini-begenmis" : "kizgin"} cuppe="#7a5236" sapka={{ renk: "#8a5a3c", tip: "fotr" }} sac="#1a1a24" kafaEgim={f < an ? 0.08 : -0.04} />
    </>
  );
}

// ---- 4. Tehdit (omuz üstü): kahramanlar arkadan, önde; uçurumda dev, kırmızı yüzlü bir figür.
function Tehdit() {
  const f = useCurrentFrame();
  const kalk = Math.min(1, f / 20);
  return (
    <>
      <Camera3d transform={kameraDonusumu(sars([0, 1.2, 3.2], f, 10, 0.05), [0, 2.4, -6])} projection={FOV(50)} />
      <ToonIsik ruh="tehdit" />
      <Ucurum f={f} />
      <Chibi konum={[0, -1.6 + kalk * 1.6, -7]} olcek={3.2} ifade="seytani" cuppe="#e9dcdc" sac="#2a2a50" kolKalkik={0.6 + 0.2 * Math.sin(f * 0.3)} />
      <Chibi konum={[-0.7, 0, 1.4]} yon={Math.PI} ifade="notr" cuppe="#c9a25a" sapka={{ renk: "#d8b46a", tip: "kukuleta" }} />
      <Chibi konum={[0.6, 0, 1.6]} yon={Math.PI} ifade="notr" cuppe="#3d3f8f" sapka={{ renk: PALET.sihirMor, tip: "cadi" }} />
    </>
  );
}

// ---- 5. Göz kırpma (orta): korkuluk-büyücü, fenerli asa; son 10 karede göz kırpar.
function GozKirpma() {
  const f = useCurrentFrame();
  const kirp = f > CEKIMLER[4].sure - 14;
  return (
    <>
      <Camera3d transform={kameraDonusumu(nefes([0.2, 1.4, 3.0], f), [0, 1.2, 0])} projection={FOV(42)} />
      <ToonIsik ruh="sicak-atolye" mumlar={[[-1.2, 1.6, 0.6]]} />
      <Atolye f={f} />
      <Chibi konum={[0, 0, 0]} ifade={kirp ? "goz-kirpma" : "mutlu"} cuppe="#c9a25a" sapka={{ renk: "#d8b46a", tip: "kukuleta" }} kafaEgim={kirp ? 0.12 : 0} />
    </>
  );
}

// ---- 6. Kristal (geniş, alçak açı): büyü çemberinden mor kristal yükselir; güç çizgileri + punch-in + sarsıntı.
function Kristal() {
  const f = useCurrentFrame();
  const an = 6;
  const cik = Math.min(1, Math.max(0, (f - an) / 8));
  const hedef: [number, number, number] = [0.4, 0.8, 0.4];
  const kam = sars(vurgu([1.8, 0.7, 4.2], hedef, f, an, 0.15), f, an, 0.05);
  return (
    <>
      <Camera3d transform={kameraDonusumu(kam, hedef)} projection={FOV(48)} />
      <ToonIsik ruh="sihir" mumlar={[[1.9, 0.5, 0.4], [-1, 0.5, 1.6], [0.4, 1.0, 0.4]]} />
      <Atolye f={f} />
      <Chibi konum={[-2, 0, -0.6]} yon={0.5} ifade="soke" cuppe="#c9a25a" sapka={{ renk: "#d8b46a", tip: "kukuleta" }} kolKalkik={0.7} />
      <Mesh3d transform={Transform.fromXyz(0.4, -0.6 + cik * 0.6, 0.4).withRotation(Quat.fromEuler("XYZ", 0, f * 0.02, 0)).withScale([1, 0.2 + cik * 0.8, 1])}>
        <Cone radius={0.35} height={1.4} />
        <ToonMaterial base_color={PALET.sihirMor} steps={2} emissive={LinearRgba.from(Srgba.hex(PALET.sihirMor)).mul(1.5 * cik)} outline={{ width: 3, color: MUREKKEP }} />
      </Mesh3d>
    </>
  );
}

// ---- 7. Kazan (orta): cadı mutlu, kazandan yaprak/duman saçılır (2D kıvılcım burada yeşil).
function Kazan() {
  const f = useCurrentFrame();
  const { konum, hedef } = kay(f, CEKIMLER[6].sure, [0.3, 1.6, 4.2], [0.2, 1.5, 3.6], [0, 1.0, 0]);
  return (
    <>
      <Camera3d transform={kameraDonusumu(konum, hedef)} projection={FOV(42)} />
      <ToonIsik ruh="sicak-atolye" mumlar={[[1.2, 0.5, 1.2], [-1.3, 0.5, 1.0]]} />
      <Atolye f={f} />
      <Chibi konum={[0, 0, 0]} ifade="mutlu" cuppe="#3d3f8f" sapka={{ renk: PALET.sihirMor, tip: "cadi" }} kolKalkik={0.3 + 0.1 * Math.sin(f * 0.4)} kafaEgim={Math.sin(f * 0.25) * 0.06} />
    </>
  );
}

// ---- 8. Öfke doruğu (tek uzun çekim): kırmızı yıkama girer, kamera yavaşça ekstrem yakına iter,
// ifade mutlu → kızgın → şeytani sırıtış. Filmin en pahalı ve en önemli çekimi: önce bunu yap.
function OfkeDoruk() {
  const f = useCurrentFrame();
  const S = CEKIMLER[7].sure;
  const { konum } = kay(f, S, [0, 1.3, 4.0], [0, 1.35, 1.25], [0, 1.25, 0]);
  const ifade = f < SN(0.6) ? "mutlu" : f < SN(1.8) ? "kizgin" : "seytani";
  return (
    <>
      <Camera3d transform={kameraDonusumu(sars(konum, f, SN(1.8), 0.03), [0, 1.25, 0])} projection={FOV(40)} />
      <ToonIsik ruh="ofke" mumlar={[[1.2, 0.5, 1.2]]} />
      <Atolye f={f} />
      <Chibi konum={[0, 0, 0]} ifade={ifade} cuppe="#3d3f8f" sapka={{ renk: PALET.sihirMor, tip: "cadi" }} kolKalkik={f > SN(1.8) ? 0.6 : 0.1} kafaEgim={f > SN(1.8) ? -0.1 : 0} />
    </>
  );
}

// ---- 9. Kapanış (geniş, dış): gün batımı terası; cadı arkası dönük, kamera yavaşça yana kayar.
function Kapanis() {
  const f = useCurrentFrame();
  const { konum, hedef } = kay(f, CEKIMLER[8].sure, [-1.5, 1.8, 5.5], [0.5, 1.8, 5.5], [0, 1.6, -4], [0.8, 1.6, -4]);
  return (
    <>
      <Camera3d transform={kameraDonusumu(konum, hedef)} projection={FOV(45)} />
      <ToonIsik ruh="gun-batimi" gunes={{ konum: [-6, 3, -8] }} />
      <Teras f={f} />
      <Chibi konum={[0.8, 0, 0]} yon={Math.PI} ifade="notr" cuppe="#5a2d8a" sapka={{ renk: PALET.sihirMor, tip: "cadi" }} />
    </>
  );
}

const SAHNELER = [Soke, Sihir, Dedektif, Tehdit, GozKirpma, Kristal, Kazan, OfkeDoruk, Kapanis];

function Film() {
  return (
    <AbsoluteFill>
      {CEKIMLER.map((c, i) => {
        const Sahne = SAHNELER[i];
        return (
          <Sequence key={c.ad} name={c.ad} from={BAS[i]} durationInFrames={c.sure}>
            <AbsoluteFill style={{ background: RUH[c.ruh].zemin }}>
              <Sahne />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {/* 2D efekt katmanı: filmin saatiyle (BAS[] + kare) */}
      <Sequence name="fx-2-kivilcim" from={BAS[1] + 8} durationInFrames={30}>
        <Kivilcim merkez={[0.55, 0.4]} adet={50} />
      </Sequence>
      <Sequence name="fx-6-guc" from={BAS[5] + 6} durationInFrames={20}>
        <GucCizgileri merkez={[0.5, 0.62]} />
        <Kivilcim merkez={[0.5, 0.62]} adet={30} />
      </Sequence>
      <Sequence name="fx-7-yaprak" from={BAS[6] + 10} durationInFrames={36}>
        <Kivilcim merkez={[0.5, 0.75]} adet={40} renk={PALET.yaprak} sure={36} />
      </Sequence>
      <RenkYikama giris={BAS[7]} cikis={BAS[7] + CEKIMLER[7].sure} />
      {[1, 4, 5, 6, 7].map((i) => (
        <Sequence key={`toz${i}`} name={`fx-toz-${i}`} from={BAS[i]} durationInFrames={CEKIMLER[i].sure}>
          <HavaTozu />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="buyulu-toon" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={TOPLAM} />);
