"""Make the web versions of the photos.

Put the original in photos-original/, then run:  python scripts/photos.py
Each photo is saved at two widths in public/images/photos/, with its color profile kept.
Needs Pillow:  pip install Pillow
"""
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/photos"
USED = ["students-robot", "students-workshop", "students-tablets", "volunteer-explaining", "hero-teaching", "founder-lab"]
WIDTHS = [640, 1024]

OUT.mkdir(parents=True, exist_ok=True)
for name in USED:
    original = Image.open(ROOT / f"photos-original/{name}.jpg")
    profile = original.info.get("icc_profile")
    photo = ImageOps.exif_transpose(original).convert("RGB")
    for width in WIDTHS:
        height = round(photo.height * width / photo.width)
        file = OUT / f"{name}-{width}.webp"
        photo.resize((width, height), Image.LANCZOS).save(file, quality=82, method=6, icc_profile=profile)
        print(file.name, file.stat().st_size // 1024, "KB")
