# kullanim: coz.py dosya sira(1'den) secim
# secim: "hedef" | "alan" | "taban" | "@yol" (yol dosyasindaki metin)
import sys
yol, sira, secim = sys.argv[1], int(sys.argv[2]), sys.argv[3]
sat = open(yol, encoding="utf-8").read().split("\n")
bloklar = []
i = 0
while i < len(sat):
    if sat[i].startswith("<<<<<<< "):
        b = i; t = e = None
        j = i + 1
        while not sat[j].startswith(">>>>>>> "):
            if sat[j].startswith("||||||| ") and t is None: t = j
            elif sat[j] == "=======" and e is None: e = j
            j += 1
        bloklar.append((b, t, e, j)); i = j + 1
    else:
        i += 1
b, t, e, s = bloklar[sira - 1]
if secim == "hedef": yeni = sat[b + 1:(t if t is not None else e)]
elif secim == "taban": yeni = sat[t + 1:e]
elif secim == "alan": yeni = sat[e + 1:s]
else: yeni = open(secim[1:], encoding="utf-8").read().rstrip("\n").split("\n")
sat[b:s + 1] = yeni
open(yol, "w", encoding="utf-8").write("\n".join(sat))
print("kalan blok:", len(bloklar) - 1)
