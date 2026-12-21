"""Turn a photo into a soft watercolor painting on cream paper.

Usage: python3 scripts/watercolor.py <input> <output.webp> [width]

If <input> is a PNG with transparency (e.g. a background-removed cutout from
scripts/cutout.py), the painting keeps that shape and the output is transparent
around it. Otherwise the painting fades into cream paper at the edges.

Needs: pip install opencv-python-headless numpy
"""
import sys

import cv2
import numpy as np

PAPER = np.array([248, 250, 255], np.float32) / 255  # BGR of #fffaf8 (cream)
rng = np.random.default_rng(7)


def noise(h, w, scale, blur):
    """Smooth random field in [0, 1]."""
    n = rng.random((max(2, h // scale), max(2, w // scale))).astype(np.float32)
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_LINEAR)
    n = cv2.GaussianBlur(n, (0, 0), blur)
    return (n - n.min()) / (n.max() - n.min() + 1e-6)


def main(src, dst, width=1600):
    raw = cv2.imread(src, cv2.IMREAD_UNCHANGED)
    alpha = None
    if raw.ndim == 3 and raw.shape[2] == 4:
        # Crop to the subject, then lay it on cream so edges don't pick up dark fringes
        # Drop stray specks the cutout left behind (keep only large shapes)
        a = raw[..., 3].copy()
        n, labels, stats, _ = cv2.connectedComponentsWithStats((a > 40).astype(np.uint8), 8)
        keep = np.zeros(n, bool)
        keep[1:] = stats[1:, cv2.CC_STAT_AREA] > 0.01 * stats[1:, cv2.CC_STAT_AREA].max()
        a[~keep[labels]] = 0
        raw = raw.copy()
        raw[..., 3] = a
        ys, xs = np.where(a > 10)
        pad = 12
        y0, y1 = max(0, ys.min() - pad), min(raw.shape[0], ys.max() + pad)
        x0, x1 = max(0, xs.min() - pad), min(raw.shape[1], xs.max() + pad)
        raw = raw[y0:y1, x0:x1]
        alpha = raw[..., 3].astype(np.float32) / 255
        rgb = raw[..., :3].astype(np.float32) / 255
        img = ((rgb * alpha[..., None] + PAPER * (1 - alpha[..., None])) * 255).astype(np.uint8)
    else:
        img = raw[..., :3]
    h, w = img.shape[:2]
    img = cv2.resize(img, (width, int(h * width / w)), interpolation=cv2.INTER_AREA)
    if alpha is not None:
        alpha = cv2.resize(alpha, (width, int(h * width / w)), interpolation=cv2.INTER_AREA)
    h, w = img.shape[:2]

    # 1. Soft color washes: smooth flat areas but keep faces and outlines
    wash = img.copy()
    for _ in range(5):
        wash = cv2.bilateralFilter(wash, 9, 28, 7)
    f = wash.astype(np.float32) / 255

    # 2. Airy pastel palette: a little less saturation, lifted shadows
    hsv = cv2.cvtColor(wash, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] *= 0.85
    f = cv2.cvtColor(hsv.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
    f = 1 - (1 - f) * 0.85

    # 3. Wet edges: pigment collects slightly where colors meet
    lum = cv2.cvtColor(wash, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    dog = np.abs(cv2.GaussianBlur(lum, (0, 0), 1.5) - cv2.GaussianBlur(lum, (0, 0), 4))
    dog = np.clip(dog * 6, 0, 1)
    f *= (1 - 0.18 * dog)[..., None]

    # 4. Light pencil under-drawing keeps faces readable
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    sketch = cv2.divide(g, 255 - cv2.GaussianBlur(255 - g, (0, 0), 4), scale=256)
    sketch = cv2.GaussianBlur(sketch, (0, 0), 0.6).astype(np.float32) / 255
    f *= (0.78 + 0.22 * sketch)[..., None]

    # 5. Pigment blooms, granulation and paper grain
    f *= (0.95 + 0.07 * noise(h, w, 30, 14))[..., None]
    f *= (0.97 + 0.04 * noise(h, w, 2, 0.7))[..., None]
    grain = noise(h, w, 3, 1.0)
    f *= (0.97 + 0.04 * grain)[..., None]

    if alpha is not None:
        # Soft, slightly uneven painted edge around the people
        wob = (noise(h, w, 6, 1.5) - 0.5) * 0.5
        a = cv2.GaussianBlur(alpha, (0, 0), 1.4)
        a = np.clip((a - 0.5 + wob * (a * (1 - a) * 4)) * 1.6 + 0.5, 0, 1)
        out8 = (f.clip(0, 1) * 255).astype(np.uint8)
        rgba = np.dstack([out8, (a * 255).astype(np.uint8)])
        cv2.imwrite(dst, rgba, [cv2.IMWRITE_WEBP_QUALITY, 90])
        print(f'Saved {dst} ({w}x{h}, transparent background)')
        return

    # 6. Ragged painted border that fades cleanly into the paper
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    edge = np.minimum(
        np.minimum(xx, w - 1 - xx) / (w * 0.08),
        np.minimum(yy, h - 1 - yy) / (h * 0.10),
    )  # 0 at the border, 1 once inside the margin
    wobble = (noise(h, w, 50, 18) - 0.5) * 0.9 + (noise(h, w, 10, 3) - 0.5) * 0.25
    mask = np.clip(edge * 1.25 - 0.15 + wobble * np.clip(edge, 0, 1), 0, 1)
    mask = cv2.GaussianBlur(mask, (0, 0), 2) * np.clip(edge * 4, 0, 1)
    mask = mask ** 1.4

    paper = PAPER * (0.985 + 0.02 * grain)[..., None]
    out = f * mask[..., None] + paper * (1 - mask[..., None])

    out8 = (out.clip(0, 1) * 255).astype(np.uint8)
    params = [cv2.IMWRITE_WEBP_QUALITY, 88] if dst.endswith('.webp') else [cv2.IMWRITE_JPEG_QUALITY, 88]
    cv2.imwrite(dst, out8, params)
    print(f'Saved {dst} ({w}x{h}); corner pixel {out8[3, 3]}')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1600)
