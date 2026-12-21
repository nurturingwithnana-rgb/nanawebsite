"""Paint a background-removed family photo as a faceless watercolor portrait
(loose washes, pooled edges, paper showing through, no facial features).

Usage:
  python3 scripts/faceless_watercolor.py <cutout.png> <output.webp> [faces.json] [width]

<cutout.png> is a transparent PNG from scripts/cutout.py.
faces.json (optional) lists face boxes in the cutout's pixel coordinates:
  [[x, y, w, h], ...]. Without it, faces are found automatically (OpenCV 4).
Needs: pip install "opencv-python-headless<5" numpy
"""
import json
import sys

import cv2
import numpy as np

rng = np.random.default_rng(11)


def noise(h, w, scale, blur):
    n = rng.random((max(2, h // scale), max(2, w // scale))).astype(np.float32)
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_LINEAR)
    n = cv2.GaussianBlur(n, (0, 0), blur)
    return (n - n.min()) / (n.max() - n.min() + 1e-6)


def detect_faces(rgb):
    g = cv2.equalizeHist(cv2.cvtColor(rgb, cv2.COLOR_BGR2GRAY))
    c = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_alt2.xml')
    return [list(map(int, f)) for f in c.detectMultiScale(g, 1.05, 5, minSize=(40, 40))]


def main(src, dst, faces_path=None, width=1400):
    raw = cv2.imread(src, cv2.IMREAD_UNCHANGED)
    faces = json.load(open(faces_path)) if faces_path else detect_faces(raw[..., :3])

    # Crop to the people
    ys, xs = np.where(raw[..., 3] > 40)
    pad = 10
    y0, y1 = max(0, ys.min() - pad), min(raw.shape[0], ys.max() + pad)
    x0, x1 = max(0, xs.min() - pad), min(raw.shape[1], xs.max() + pad)
    raw = raw[y0:y1, x0:x1]
    s = width / raw.shape[1]
    raw = cv2.resize(raw, (width, int(raw.shape[0] * s)), interpolation=cv2.INTER_AREA)
    faces = [[(x - x0) * s, (y - y0) * s, w * s, h * s] for x, y, w, h in faces]
    h, w = raw.shape[:2]

    alpha = raw[..., 3].astype(np.float32) / 255
    white = np.full_like(raw[..., :3], 255)
    rgb = (raw[..., :3] * alpha[..., None] + white * (1 - alpha[..., None])).astype(np.uint8)

    # 1. Flatten into simple painted shapes
    flat = rgb.copy()
    for _ in range(4):
        flat = cv2.bilateralFilter(flat, 9, 35, 9)
    flat = cv2.pyrMeanShiftFiltering(flat, 14, 30)

    # 2. Faceless: replace each face with one soft skin-tone shape
    for fx, fy, fw, fh in faces:
        cx, cy = int(fx + fw / 2), int(fy + fh * 0.56)
        patch = rgb[int(fy + fh * .45):int(fy + fh * .75), int(fx + fw * .18):int(fx + fw * .82)]
        skin = np.median(patch.reshape(-1, 3), axis=0)
        skin = np.clip(skin * 0.88 + 30, 0, 255)  # lighter, like a thin wash
        m = np.zeros((h, w), np.float32)
        cv2.ellipse(m, (cx, cy), (int(fw * .43), int(fh * .56)), 0, 0, 360, 1, -1)
        m = cv2.GaussianBlur(m, (0, 0), max(1.5, fw * .03))
        flat = (flat * (1 - m[..., None]) + skin * m[..., None]).astype(np.uint8)

    # 3. Merge into broad, slightly blotchy washes
    flat = cv2.pyrMeanShiftFiltering(flat, 18, 26)
    flat = cv2.medianBlur(flat, 7)

    # 4. Hand-drawn wobble on every shape edge
    amp = 3.0
    dx = (noise(h, w, 25, 6) - .5) * 2 * amp
    dy = (noise(h, w, 25, 6) - .5) * 2 * amp
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    flat = cv2.remap(flat, gx + dx, gy + dy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    alpha = cv2.remap(alpha, gx + dx, gy + dy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)

    # 5. Paint: transparent pigment (absorbance), pooled edges, granulation
    hsv = cv2.cvtColor(flat, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] *= 0.8  # softer, more muted colors
    col = cv2.cvtColor(hsv.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
    A = (1 - col) * 0.74  # pigment amount per pixel (lower = lighter wash)

    gray = cv2.cvtColor(flat, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 18, 45)
    dist = cv2.distanceTransform(255 - edges, cv2.DIST_L2, 3)
    pool = np.exp(-dist / 2.2)
    A *= (1 + 0.35 * pool)[..., None]                      # darker rim where paint dried
    A *= (0.78 + 0.36 * noise(h, w, 35, 12))[..., None]    # uneven wash
    A *= (0.88 + 0.22 * noise(h, w, 2, 0.8))[..., None]    # granulation

    paint = (1 - A).clip(0, 1)

    # 6. Edge of the painting: ragged around people, dissolving toward the feet
    a = cv2.GaussianBlur(alpha, (0, 0), 1.2)
    rag = (noise(h, w, 8, 2) - .5) * 0.6
    a = np.clip((a - 0.5 + rag * (a * (1 - a) * 4)) * 2 + 0.5, 0, 1)
    fade_start, fade_end = 0.72, 0.97
    yy = np.linspace(0, 1, h, dtype=np.float32)[:, None]
    fade = np.clip((fade_end - yy) / (fade_end - fade_start), 0, 1)
    fade = np.clip(fade + (noise(h, w, 30, 8) - .5) * 0.5 * (fade < 1), 0, 1)
    a *= fade

    out = np.dstack([(paint * 255).astype(np.uint8), (a * 255).astype(np.uint8)])
    cv2.imwrite(dst, out, [cv2.IMWRITE_WEBP_QUALITY, 90])
    print(f'Saved {dst} ({w}x{h}), {len(faces)} faces painted')


if __name__ == '__main__':
    a = sys.argv[1:]
    main(a[0], a[1], a[2] if len(a) > 2 and a[2].endswith('.json') else None,
         int(a[-1]) if len(a) > 2 and a[-1].isdigit() else 1400)
