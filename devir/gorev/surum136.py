#!/usr/bin/env python3
"""0.99.136 sürüm notunu site deposundaki data/changelog.json'un başına ekler (varsa günceller)."""
import json, sys
from collections import OrderedDict

P = "/home/user/nothistorygamedemo/data/changelog.json"
TR = ("Mekânlar gerçek modellere geçti: ordugâh (otağ, sancak ve tuğ, asker çadırları, toplar, Urban'ın döküm ocağı, "
      "kağnılar ve tezgâhlar), otağın içi, arşiv, Zaman Bürosu, 1977 ve 2026 sokakları ve İstanbul'un anıtları (Ayasofya, "
      "Aya İrini, Polyeuktos, Bukoleon ve kiliseler). Tolga'nın çantasındaki ve cebindeki eşyalar, telsiz-kumanda, Büro "
      "makinesi, top doldurma parçaları ve gösterdiği eşyalar artık gerçekçi modeller. Lağım tünelinin girişindeki zemin "
      "titremesi ve yoğun yükte iki bölümde görülen nadir bir hata giderildi.")
EN = ("Places now use real models: the Ottoman camp (the sultan's tent, banners and horsetail standards, soldiers' tents, "
      "cannons, Urban's casting furnace, ox carts and stalls), the inside of the tent, the archive, the Time Bureau, the 1977 "
      "and 2026 streets and Constantinople's monuments (Hagia Sophia, Hagia Irene, Polyeuktos, Boukoleon and the churches). "
      "Tolga's bag and pocket items, the radio-remote, the Bureau machine, the cannon-loading pieces and the things he shows "
      "people are realistic models now. Fixed the flickering floor at the mine tunnel entrance and a rare error in two "
      "chapters under heavy load.")


def main():
    d = json.load(open(P, encoding="utf-8"), object_pairs_hook=OrderedDict)
    yeni = OrderedDict([("0.99.136", OrderedDict([("tr", TR), ("en", EN)]))])
    for k, v in d.items():
        if k != "0.99.136":
            yeni[k] = v
    raw = open(P, encoding="utf-8").read()
    girinti = 1 if "\n \"" in raw[:40] else (2 if "\n  \"" in raw[:40] else None)
    with open(P, "w", encoding="utf-8") as f:
        json.dump(yeni, f, ensure_ascii=False, indent=girinti)
        if raw.endswith("\n"):
            f.write("\n")
    print("yazıldı:", list(yeni.keys())[:3], "TR", len(TR), "EN", len(EN))


if __name__ == "__main__":
    if "--yaz" in sys.argv:
        main()
    else:
        print("TR", len(TR), "EN", len(EN), "(yazmak için --yaz)")
