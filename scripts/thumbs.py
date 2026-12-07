"""Turns the screenshots from shoot.py into the dashboard thumbnails.
Usage: python3 scripts/thumbs.py SHOT_DIR   (needs Pillow)"""
import pathlib, sys
from PIL import Image
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path('public/thumbs'); dst.mkdir(parents=True, exist_ok=True)
for f in sorted(src.glob('*.png')):
    if f.stem.endswith(('-cover', '-open')):
        Image.open(f).convert('RGB').resize((390, 760), Image.LANCZOS).save(dst / f'{f.stem}.jpg', quality=78, optimize=True, progressive=True)
print(len(list(dst.glob('*.jpg'))), 'thumbnails')
