"""Regenerate src/data/images.json from src/static/img/*-<width>.webp files.
Run from repo root: python3 src/tools/manifest.py"""
import os, re, json
from PIL import Image
D = 'src/static/img'
groups = {}
for f in os.listdir(D):
    m = re.match(r'(.+)-(\d+)\.webp$', f)
    if m and m.group(1) != 'logo':
        groups.setdefault(m.group(1), []).append((int(m.group(2)), f))
man = {}
for k, v in sorted(groups.items()):
    man[k] = []
    for _, f in sorted(v):
        w, h = Image.open(os.path.join(D, f)).size
        man[k].append({'f': f, 'w': w, 'h': h})
json.dump(man, open('src/data/images.json', 'w'), separators=(',', ':'))
print(len(man), 'images')
