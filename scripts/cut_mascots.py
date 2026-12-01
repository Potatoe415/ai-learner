"""Cut the mascot sheets (green background, one sheet per mood) into transparent WebP images.

Same method as Petit Path (petitpath/scripts/cut_mascots.py).
Usage: python -I scripts/cut_mascots.py RAW_content/generated-mascotts public/mascots
Input:  <sheets-dir>/*-<mood>.jpg, one 5 x 5 sheet per mood, same characters in the same order.
Output: <out-dir>/<character>-<mood>.webp (512x512, transparent, centered).
Needs Pillow, numpy and scipy (local tool, not an app dependency).
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

MOODS = ["normal", "happy", "sad"]
ROWS = [5, 5, 5, 5, 5]
CHARACTERS = [
    "helper-bot", "owl", "cloud", "book-bot", "cat-bot",
    "lantern", "mechanic-bot", "fox", "satellite", "watering-can",
    "jellyfish", "beetle", "server", "paper-plane", "turtle",
    "brain-bot", "whale", "mushroom", "key", "magnifier",
    "penguin", "screen-bot", "hummingbird", "cable-dragon", "lighthouse",
]
SIZE = 512
PADDING = 0.06
HARD = 40.0  # colour distance below which a border-connected pixel is background
SOFT = 80.0  # distance at which an edge pixel becomes fully opaque
ENCLOSED = 28.0  # distance below which any pixel is background, even if enclosed
GLOW_FROM, GLOW_TO = 60.0, 90.0  # green excess (G - max(R, B)) where a pixel starts / ends fading out


def background_mask(rgb: np.ndarray, bg: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))
    candidate = dist < HARD
    labels, _ = ndimage.label(candidate)
    border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    background = np.isin(labels, border[border > 0])
    # Holes enclosed by a drawing (key bow, watering-can handle) have the exact key colour.
    background |= dist < ENCLOSED
    return background, dist


def alpha_channel(rgb: np.ndarray, background: np.ndarray, dist: np.ndarray) -> np.ndarray:
    alpha = np.where(background, 0.0, 1.0)
    edge = ndimage.binary_dilation(background, iterations=2) & ~background
    ramp = np.clip((dist - HARD) / (SOFT - HARD), 0.0, 1.0)
    alpha[edge] = np.minimum(alpha[edge], ramp[edge])
    # Glows (lantern, jellyfish) blend into the key colour: very green pixels fade out.
    # Real character greens (hummingbird, turtle) stay under GLOW_FROM.
    excess = rgb[..., 1] - np.maximum(rgb[..., 0], rgb[..., 2])
    alpha = np.minimum(alpha, np.clip((GLOW_TO - excess) / (GLOW_TO - GLOW_FROM), 0.0, 1.0))
    return alpha


def despill(rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    out = rgb.copy()
    semi = alpha < 1.0
    limit = np.maximum(out[..., 0], out[..., 2]) + 20
    out[..., 1] = np.where(semi, np.minimum(out[..., 1], limit), out[..., 1])
    return out


def cell_centers(foreground: np.ndarray, rows: list[int]) -> np.ndarray:
    """Estimate the character centres: grid guess (rows[i] characters on row i), then k-means."""
    h, w = foreground.shape
    centers = np.array([[w * (c + 0.5) / n, h * (r + 0.5) / len(rows)] for r, n in enumerate(rows) for c in range(n)])
    points = np.argwhere(foreground)[:, ::-1].astype(float)
    for _ in range(10):  # k-means refinement from the grid guess
        nearest = ((points[:, None, :] - centers[None]) ** 2).sum(axis=2).argmin(axis=1)
        centers = np.array([points[nearest == k].mean(axis=0) for k in range(len(centers))])
    return centers


def cut_sheet(path: Path, rows: list[int]) -> list[Image.Image]:
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(float)
    h, w, _ = rgb.shape
    corners = np.concatenate([rgb[:20, :20], rgb[:20, -20:], rgb[-20:, :20], rgb[-20:, -20:]]).reshape(-1, 3)
    bg = np.median(corners, axis=0)
    background, dist = background_mask(rgb, bg)
    alpha = alpha_channel(rgb, background, dist)
    rgb = despill(rgb, alpha)

    foreground = alpha > 0.5
    centers = cell_centers(foreground[::8, ::8], rows) * 8
    labels, _ = ndimage.label(ndimage.binary_dilation(foreground, iterations=3))
    owner = np.full(h * w, -1).reshape(h, w)
    for index, box in enumerate(ndimage.find_objects(labels), start=1):
        component = labels[box] == index
        ys, xs = np.nonzero(component)
        cy, cx = ys.mean() + box[0].start, xs.mean() + box[1].start
        k = int(((centers - [cx, cy]) ** 2).sum(axis=1).argmin())
        owner[box][component] = k

    rgba = np.dstack([rgb, alpha * 255]).clip(0, 255).astype(np.uint8)
    images = []
    for k in range(len(centers)):
        mask = (owner == k) & (alpha > 0)
        ys, xs = np.nonzero(mask)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        crop = rgba[y0:y1, x0:x1].copy()
        crop[..., 3] = np.where(mask[y0:y1, x0:x1], crop[..., 3], 0)
        side = int(max(y1 - y0, x1 - x0) * (1 + 2 * PADDING))
        canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        canvas.paste(Image.fromarray(crop), ((side - (x1 - x0)) // 2, (side - (y1 - y0)) // 2))
        images.append(canvas.resize((SIZE, SIZE), Image.LANCZOS))
    return images


def main() -> None:
    sheets, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    assert sum(ROWS) == len(CHARACTERS)
    for mood in MOODS:
        [sheet] = sheets.glob(f"*-{mood}.jpg")  # exactly one sheet per mood
        for character, image in zip(CHARACTERS, cut_sheet(sheet, ROWS)):
            image.save(out / f"{character}-{mood}.webp", "WEBP", quality=88, method=6)
        print(f"{sheet.name}: {len(CHARACTERS)} images")


if __name__ == "__main__":
    main()
