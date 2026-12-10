import sys, json
sys.path.insert(0, '/tmp/claude-0/s/980617975886/scratchpad/elon')
sys.path.insert(0, '/root/is/tur8/tutus3')
import numpy as np
from glb import Model
kat = json.load(open('assets/models/g/kadro/kadro_katalog.json'))
out = []
for ad, e in kat.items():
    if not isinstance(e, dict) or "dosya" not in e:
        continue
    yol = e["dosya"].replace("res://", "")
    try:
        M = Model(yol)
    except Exception as ex:
        continue
    V = np.vstack([a["v"] for a in M.ag]); J = np.vstack([a["j"] for a in M.ag]); W = np.vstack([a["w"] for a in M.ag])
    dom = J[np.arange(len(J)), W.argmax(1)]
    sat = []
    kotu = 0
    for y in ["R_", "L_"]:
        if M.bul(y + "Hand") < 0 or M.bul(y + "Forearm") < 0:
            continue
        b = np.linalg.inv(M.ibm[M.bul(y + "Hand")])[:3, 3]; f = np.linalg.inv(M.ibm[M.bul(y + "Forearm")])[:3, 3]
        L = np.linalg.norm(b - f); ax = (b - f) / L
        pr = (V - b) @ ax; rad = np.linalg.norm((V - b) - np.outer(pr, ax), axis=1)
        s = (pr > 0.3 * L) & (pr < 1.2 * L) & (rad < 0.5 * L)
        if s.sum() < 10:
            sat.append("%s:az%d" % (y, s.sum())); continue
        nm = [M.isim[k] for k in dom[s]]
        kol = sum(1 for n in nm if "Forearm" in n or "Upperarm" in n)
        oran = kol / len(nm)
        kotu = max(kotu, oran)
        sat.append("%s:n%d kol%%%d" % (y, len(nm), round(100 * oran)))
    out.append((kotu, ad, " ".join(sat)))
out.sort(reverse=True)
for k, ad, s in out[:25]:
    print("%.2f %-22s %s" % (k, ad, s))
print("toplam", len(out))
