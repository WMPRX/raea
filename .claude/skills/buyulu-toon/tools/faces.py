"""Büyülü Toon yüz ifadeleri: boş, yuvarlak 3D kafaların önüne konan 2D çizgi yüzler.

Her ifade şeffaf zeminli bir PNG'dir (512x512). raea'da kafanın önüne bir ImagePlane olarak konur
(kit/chibi.tsx). Çizgiler kalın, siyah-mürekkep; ağız içi kırmızı, yanaklar pembe allık.

Kullanım:  python3 tools/faces.py [ÇIKTI_KLASÖRÜ]   (varsayılan: media/faces)
Yeni bir ifade eklemek için EXPR sözlüğüne bir fonksiyon ekle.
"""
import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

S = 512          # çıktı boyutu
SS = 2           # süper-örnekleme (yumuşak kenar için 2x çiz, küçült)
W = S * SS
INK = (20, 16, 28, 255)
MOUTH = (150, 28, 40, 255)
TONGUE = (232, 98, 110, 255)
WHITE = (255, 255, 255, 255)
BLUSH = (255, 120, 140, 110)
GLOW = (255, 40, 40, 255)
SWEAT = (140, 200, 255, 255)
LW = 14 * SS     # ana çizgi kalınlığı


def P(x, y):
    """0..1 koordinatı piksele çevirir."""
    return (x * W, y * W)


def box(cx, cy, rx, ry):
    return [cx * W - rx * W, cy * W - ry * W, cx * W + rx * W, cy * W + ry * W]


def blush(d):
    for cx in (0.24, 0.76):
        d.ellipse(box(cx, 0.66, 0.08, 0.04), fill=BLUSH)


def dot_eyes(d, y=0.5, r=0.045, shine=True):
    for cx in (0.34, 0.66):
        d.ellipse(box(cx, y, r, r * 1.25), fill=INK)
        if shine:
            d.ellipse(box(cx - r * 0.3, y - r * 0.45, r * 0.32, r * 0.32), fill=WHITE)


def brows(d, angle, y=0.36, spread=0.17, length=0.11):
    """angle > 0: içe doğru çatık (kızgın); angle < 0: dışa düşük (endişeli)."""
    for side in (-1, 1):
        cx = 0.5 + side * spread
        dx = length / 2
        # iç uç aşağıda (angle > 0) ya da yukarıda (angle < 0)
        inner = (cx - side * dx, y + angle * dx)
        outer = (cx + side * dx, y - angle * dx)
        d.line([P(*inner), P(*outer)], fill=INK, width=LW)


def open_mouth(d, cx=0.5, cy=0.68, w=0.09, h=0.07, tongue=True):
    d.chord(box(cx, cy - h * 0.5, w, h * 1.5), 0, 180, fill=MOUTH, outline=INK, width=LW // 2)
    if tongue:
        d.chord(box(cx, cy + h * 0.55, w * 0.55, h * 0.45), 180, 360, fill=TONGUE)


def neutral(d):
    dot_eyes(d)
    d.line([P(0.46, 0.66), P(0.54, 0.66)], fill=INK, width=LW // 2)


def soke(d):
    # halka gözler (kocaman, gözbebeği nokta), ter damlası, O ağız, gözaltı çizgileri
    for cx in (0.33, 0.67):
        d.ellipse(box(cx, 0.48, 0.09, 0.1), fill=WHITE, outline=INK, width=LW)
        d.ellipse(box(cx, 0.48, 0.022, 0.022), fill=INK)
        for k in range(3):
            y = 0.6 + k * 0.025
            d.line([P(cx - 0.05, y), P(cx + 0.05, y)], fill=INK, width=SS * 4)
    d.ellipse(box(0.5, 0.72, 0.045, 0.06), fill=MOUTH, outline=INK, width=LW // 2)
    d.polygon([P(0.84, 0.3), P(0.8, 0.4), P(0.88, 0.4)], fill=SWEAT)
    d.ellipse(box(0.84, 0.41, 0.04, 0.04), fill=SWEAT)


def kendini_begenmis(d):
    # yarı kapalı gözler, tek kaş kalkık, yana kayık sırıtış
    for cx in (0.34, 0.66):
        d.chord(box(cx, 0.5, 0.06, 0.05), 0, 180, fill=INK)
    brows(d, 0.35)
    d.arc(box(0.55, 0.62, 0.09, 0.06), 10, 160, fill=INK, width=LW)
    blush(d)


def kizgin(d):
    for cx in (0.34, 0.66):
        d.ellipse(box(cx, 0.52, 0.04, 0.045), fill=INK)
    brows(d, 0.7, y=0.42)
    # sıkılmış dişler: dikdörtgen ağız + dikey çizgiler
    d.rounded_rectangle(box(0.5, 0.7, 0.08, 0.03), radius=6 * SS, fill=WHITE, outline=INK, width=LW // 2)
    for k in (-0.04, 0, 0.04):
        d.line([P(0.5 + k, 0.672), P(0.5 + k, 0.728)], fill=INK, width=SS * 4)


def goz_kirpma(d):
    d.ellipse(box(0.34, 0.5, 0.045, 0.056), fill=INK)
    d.ellipse(box(0.34 - 0.013, 0.48, 0.014, 0.014), fill=WHITE)
    # kırpılan göz: > şekli
    d.line([P(0.62, 0.45), P(0.7, 0.5), P(0.62, 0.55)], fill=INK, width=LW, joint="curve")
    open_mouth(d, w=0.07, h=0.05)
    blush(d)


def mutlu(d):
    # ^ ^ kapalı gözler, kocaman açık gülüş
    for cx in (0.34, 0.66):
        d.arc(box(cx, 0.52, 0.06, 0.05), 200, 340, fill=INK, width=LW)
    open_mouth(d, w=0.1, h=0.08)
    blush(d)


def seytani(d):
    # parlayan kırmızı, çapraz kesilmiş gözler + kocaman sırıtış (öfke patlaması anı)
    glow = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    for side, cx in ((-1, 0.33), (1, 0.67)):
        pts = [P(cx - 0.07 * side, 0.44), P(cx + 0.06 * side, 0.5), P(cx - 0.05 * side, 0.53)]
        g.polygon(pts, fill=GLOW)
    halo = glow.filter(ImageFilter.GaussianBlur(10 * SS))
    d._image.alpha_composite(halo)
    d._image.alpha_composite(glow)
    d.chord(box(0.5, 0.62, 0.13, 0.1), 0, 180, fill=MOUTH, outline=INK, width=LW // 2)
    d.chord(box(0.5, 0.71, 0.07, 0.03), 180, 360, fill=TONGUE)
    # sivri dişler
    for k in (-0.08, 0.08):
        d.polygon([P(0.5 + k - 0.02, 0.62), P(0.5 + k + 0.02, 0.62), P(0.5 + k, 0.66)], fill=WHITE)


def endiseli(d):
    dot_eyes(d, r=0.04)
    brows(d, -0.5, y=0.38)
    d.line([P(0.43, 0.7), P(0.47, 0.68), P(0.53, 0.7), P(0.57, 0.68)], fill=INK, width=LW // 2, joint="curve")
    d.polygon([P(0.16, 0.3), P(0.12, 0.4), P(0.2, 0.4)], fill=SWEAT)
    d.ellipse(box(0.16, 0.41, 0.04, 0.04), fill=SWEAT)


EXPR = {
    "notr": neutral,
    "soke": soke,
    "kendini-begenmis": kendini_begenmis,
    "kizgin": kizgin,
    "goz-kirpma": goz_kirpma,
    "mutlu": mutlu,
    "seytani": seytani,
    "endiseli": endiseli,
}


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "media/faces")
    out.mkdir(parents=True, exist_ok=True)
    for name, fn in EXPR.items():
        img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
        fn(ImageDraw.Draw(img))
        img.resize((S, S), Image.LANCZOS).save(out / f"{name}.png")
        print(out / f"{name}.png")


if __name__ == "__main__":
    main()
