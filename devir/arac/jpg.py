# PNG'yi aynı adla JPG'ye çevirir (kalite 88) ve PNG'yi siler. Kullanım: jpg.py <dosya.png>...
import os, sys
from PIL import Image
for p in sys.argv[1:]:
    if not p.endswith(".png") or not os.path.isfile(p):
        continue
    Image.open(p).convert("RGB").save(p[:-4] + ".jpg", quality=88)
    os.remove(p)
