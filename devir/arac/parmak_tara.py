import sys, glob, json
sys.path.insert(0, '/root/is/tur8/tutus3')
import numpy as np
from glb import Model
kat = json.load(open('assets/models/g/kadro/kadro_katalog.json'))
sonuc = []
for ad, e in kat.items():
    if not isinstance(e, dict) or not e.get("parmak", {}).get("nakil"):
        continue
    yol = e["dosya"].replace("res://", "")
    try:
        M = Model(yol)
    except Exception as ex:
        print(ad, "HATA", ex); continue
    V = np.vstack([a["v"] for a in M.ag]); J = np.vstack([a["j"] for a in M.ag]); W = np.vstack([a["w"] for a in M.ag])
    satir = []
    for y in ["R_", "L_"]:
        el = np.linalg.inv(M.ibm[M.bul(y + "Hand")])[:3, 3]
        for p in ["Index", "Middle", "Thumb"]:
            bi = [M.bul(y + p + str(k)) for k in (1, 2, 3, 4)]
            if min(bi) < 0:
                continue
            bp = [np.linalg.inv(M.ibm[b])[:3, 3] for b in bi]
            ag = np.zeros(len(V))
            for b in bi[:3]:
                ag += (W * (J == b)).sum(1)
            if ag.sum() < 1:
                satir.append((y + p, None)); continue
            cen = (V * ag[:, None]).sum(0) / ag.sum()
            mid = (bp[0] + bp[3]) / 2
            # zincirin orta noktasına en yakın parmak köşesi uzaklığı
            s = ag > 0.3
            dmin = np.linalg.norm(V[s] - mid, axis=1).min() if s.any() else -1
            satir.append((y + p, round(float(np.linalg.norm(cen - mid)), 3), round(float(dmin), 3), round(float(np.linalg.norm(bp[0] - el)), 3)))
    mx = max([s[1] for s in satir if s[1] is not None] + [0])
    sonuc.append((mx, ad, satir))
sonuc.sort(reverse=True)
for mx, ad, satir in sonuc:
    print("%.3f %-22s %s" % (mx, ad, " ".join("%s:%s/%s/%s" % (s[0], s[1], s[2] if len(s) > 2 else "", s[3] if len(s) > 3 else "") for s in satir)))
