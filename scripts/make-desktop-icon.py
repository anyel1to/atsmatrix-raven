#!/usr/bin/env python3
"""ATS MATRIX RAVEN Windows icon (multi-size ICO + PNG)."""
from io import BytesIO
from pathlib import Path
import struct

from PIL import Image, ImageDraw

OUT = Path("/workspace/desktop/build")
OUT.mkdir(parents=True, exist_ok=True)

BG = (9, 11, 14, 255)
FG = (232, 237, 242, 255)
TEAL = (94, 224, 200, 255)


def paint(size: int) -> Image.Image:
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = max(2, size // 7)
    d.rounded_rectangle((0, 0, size - 1, size - 1), radius=r, fill=BG)
    s = size / 32.0
    bird = [(7, 11), (12, 6.5), (17, 7.5), (20, 11), (27, 14), (19, 17), (15, 14.5), (11, 16), (7, 15)]
    tail = [(8, 18), (16, 20.5), (24, 18), (16, 26)]
    eye = [(15, 10.5), (17.5, 12.2), (15, 13.8), (13.5, 12.2)]
    d.polygon([(x * s, y * s) for x, y in bird], fill=FG)
    d.polygon([(x * s, y * s) for x, y in tail], fill=FG)
    d.polygon([(x * s, y * s) for x, y in eye], fill=BG)
    pip = max(2, size // 16)
    d.ellipse((size - pip * 3, size - pip * 3, size - pip, size - pip), fill=TEAL)
    return im


def png_bytes(im: Image.Image) -> bytes:
    buf = BytesIO()
    im.save(buf, format="PNG")
    return buf.getvalue()


def write_ico(path: Path, images: list[Image.Image]) -> None:
    encoded = [png_bytes(im) for im in images]
    count = len(images)
    offset = 6 + 16 * count
    header = struct.pack("<HHH", 0, 1, count)
    entries = b""
    blobs = b""
    for im, data in zip(images, encoded):
        w = 0 if im.width >= 256 else im.width
        h = 0 if im.height >= 256 else im.height
        entries += struct.pack("<BBBBHHII", w, h, 0, 0, 1, 32, len(data), offset)
        blobs += data
        offset += len(data)
    path.write_bytes(header + entries + blobs)


sizes = [16, 24, 32, 48, 64, 128, 256, 512]
painted = {s: paint(s) for s in sizes}
painted[256].save(OUT / "icon.png")
painted[512].save(OUT / "icon-512.png")
write_ico(OUT / "icon.ico", [painted[s] for s in (16, 24, 32, 48, 64, 128, 256)])
print("wrote", OUT / "icon.ico", (OUT / "icon.ico").stat().st_size, "bytes")
