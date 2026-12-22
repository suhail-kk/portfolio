"""Generate responsive delivery copies; never alter original photographs.
Run: python3 scripts/optimize-images.py (requires Pillow).
"""
from pathlib import Path
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
photos = ROOT / "public/assets/images/photos"
for name in re.findall(r'file: "([^"]+)"', (ROOT / "src/constants/photography.js").read_text()):
    with Image.open(photos / f"{name}.jpg") as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        for size in (480, 960, 1600):
            resized = image.copy()
            resized.thumbnail((size, 10000))
            resized.save(photos / "gallery" / f"{name}-{size}.webp", quality=80 if size < 1600 else 86, method=6)
for name, source, sizes in (
    ("portrait", "me/me.png", (480, 960)),
    ("workspace", "photos/ws.jpeg", (480, 960)),
):
    with Image.open(ROOT / "public/assets/images" / source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        for size in sizes:
            resized = image.copy()
            resized.thumbnail((size, 10000))
            resized.save(ROOT / "public/assets/images/optimized" / f"{name}-{size}.webp", quality=85, method=6)
print("Responsive WebP images generated; originals preserved.")
