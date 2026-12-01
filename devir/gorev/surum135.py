#!/usr/bin/env python3
"""0.99.135 sürüm notunu site deposundaki data/changelog.json'un başına ekler (varsa günceller)."""
import json, sys
from collections import OrderedDict

P = "/home/user/nothistorygamedemo/data/changelog.json"
TR = ("Yeni karakter modellerini deneyebilirsin: Ayarlar → \"Yeni karakter modelleri (deneme)\". Açınca kişiler gerçekçi 3B "
      "modellerle görünür. Modeller artık eski karakterlerin boyunda ve dolgunluğunda; askerler kılıcı, mızrağı, kalkanı, "
      "baltayı ve meşaleyi parmaklarıyla kavrıyor. Dururken ve yürürken kılıç ucu öne-aşağı, mızrak dik ve dibi yerde, "
      "meşale yüzden uzakta duruyor. Galata halkı, Latin kaptanlar, Bizans sarayı ve Büro memurları da yeni modellerine "
      "kavuştu. Bütün kadro bitince bu görünüm varsayılan olacak.")
EN = ("You can try the new character models: Settings → \"New character models (preview)\". Turn it on and people appear "
      "as realistic 3D models. The models now match the old characters' height and build, and soldiers grip swords, spears, "
      "shields, axes and torches with their fingers. Standing and walking, the sword points forward and down, the spear "
      "stands upright on the ground and the torch is held away from the face. Galata's townsfolk, the Latin captains, the "
      "Byzantine court and the Bureau staff have new models too. This look becomes the default once the whole cast is done.")


def main():
    d = json.load(open(P, encoding="utf-8"), object_pairs_hook=OrderedDict)
    yeni = OrderedDict([("0.99.135", OrderedDict([("tr", TR), ("en", EN)]))])
    for k, v in d.items():
        if k != "0.99.135":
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
