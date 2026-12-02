#!/usr/bin/env python3
"""Şehir ev kiti (G29): /root/is/tripo/ev2 → assets/models/g/ev2/<ad>.glb (doku 1024), katalog kategori "ev2".
Ölçü: istemdeki taban (en × derin) m; ref "uzun" (taban uzun kenarı). Boy kat sayısından tahmini."""
import json, os, subprocess, struct
GT = "/root/is/gt/node_modules/.bin/gltf-transform"
KOK = "/root/is/mekan_paket/agac7"
HED = KOK + "/assets/models/g/ev2"
os.makedirs(HED, exist_ok=True)
D = "/root/is/tripo/ev2"
G = lambda boy, en, derin: {"boy": boy, "uzun": max(en, derin), "kisa": min(en, derin)}
# ad: (gercek, kat, tur)
TABLO = {
 "ev2_dar_tastugla": (G(7.2, 4, 8), 2, "sira"), "ev2_dar_badana": (G(7.2, 4.5, 9), 2, "sira"),
 "ev2_orta_siva": (G(7.2, 6, 9), 2, "sira"), "ev2_orta_ahsap": (G(7.2, 6, 10), 2, "sira"),
 "ev2_orta_moloz": (G(7.2, 6, 9), 2, "sira"), "ev2_genis_tastugla": (G(7.5, 8, 11), 2, "sira"),
 "ev2_genis_balkon": (G(7.5, 7, 10), 2, "sira"), "ev2_teras": (G(6.7, 6, 9), 2, "dam"),
 "ev2_kisa": (G(7.0, 5, 6), 2, "sira"), "ev2_kisa_ahsap": (G(7.0, 6, 7), 2, "sira"), "ev2_kose": (G(7.4, 7, 8), 2, "kose"),
 "ev1_dar_moloz": (G(4.3, 4, 8), 1, "sira"), "ev1_orta_badana": (G(4.3, 6, 9), 1, "sira"),
 "ev1_genis_tastugla": (G(4.5, 8, 10), 1, "sira"), "ev1_kerpic_dam": (G(3.6, 5, 6), 1, "dam"), "ev1_orta_dam": (G(4.0, 7, 7), 1, "dam"),
 "dukkan_ev_1": (G(7.2, 6, 9), 2, "dukkan"), "dukkan_ev_2": (G(7.2, 5, 10), 2, "dukkan"),
 "latin_evi_1": (G(9.8, 6, 11), 3, "latin"), "latin_evi_2": (G(9.8, 7, 12), 3, "latin"), "kule_ev": (G(9.8, 5, 10), 3, "kule"),
 "kulube_1": (G(3.4, 4, 5), 1, "kulube"), "kulube_2": (G(3.4, 5, 6), 1, "kulube"), "kulube_3": (G(3.2, 6, 6), 1, "kulube"),
 "konak": (G(7.5, 12, 12), 2, "konak"), "han": (G(7.8, 10, 12), 2, "han"),
 "firin": (G(4.5, 6, 8), 1, "zanaat"), "demirci_ev": (G(4.5, 6, 8), 1, "zanaat"), "ambar_ev": (G(4.8, 8, 10), 1, "zanaat"),
 "harap_1": (G(7.0, 6, 9), 2, "harap"), "harap_2": (G(3.5, 6, 8), 1, "harap"), "yanik_ev": (G(6.5, 6, 9), 2, "harap"),
}
SUPHE = {"kulube_1": "kiremitler iri görünür; uzakta ya da kalabalık arkasında kullan",
         "kulube_2": "kulübeden çok kuleye benzer (sivri çatı, yüksek); uzakta kullan"}
def oku(p):
    try: return json.load(open(p))
    except Exception: return {}
kat = json.loads(subprocess.run(["git", "-C", "/home/user/nothistorygame", "show", "origin/wip/gmekan-paket:assets/models/g/katalog.json"],
                                capture_output=True, text=True).stdout)
istemler = {j["ad"]: j["istem"] for j in oku(D + "/liste.json").get("isler", [])}
eklendi, yok = [], []
for ad, (gercek, katn, tur) in TABLO.items():
    m = oku("%s/m_%s.json" % (D, ad))
    if m.get("status") != "success":
        yok.append(ad); continue
    kad = ad if ad.startswith(("ev1_", "ev2_")) else "ev2k_" + ad   # katalogdaki eski seri/konak, seri/han ile çakışmasın
    out = "%s/%s.glb" % (HED, kad)
    r = subprocess.run([GT, "resize", m["model_file"], out, "--width", "1024", "--height", "1024"], capture_output=True, text=True)
    if r.returncode != 0:
        yok.append(ad + "(hata)"); continue
    b = open(out, "rb").read(); L = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + L])
    tri = sum(j["accessors"][p["indices"]]["count"] // 3 for me in j["meshes"] for p in me["primitives"])
    a = j["accessors"][j["meshes"][0]["primitives"][0]["attributes"]["POSITION"]]
    ist = istemler.get(ad, "")
    kat[kad] = {"dosya": "res://assets/models/g/ev2/%s.glb" % kad, "kategori": "ev2", "ucgen": tri,
                "kutu_min": a.get("min"), "kutu_max": a.get("max"), "bayt": len(b),
                "istem": ist[ist.find("with one stone step.") + 20:].strip()[:400] if "with one stone step." in ist else ist[-400:],
                "durum": SUPHE.get(ad, "onayli"), "gercek": gercek, "ref": "uzun", "doygunluk": 1.0,
                "kat": katn, "tur": tur}
    eklendi.append(kad)
os.makedirs(KOK + "/assets/models/g", exist_ok=True)
json.dump(dict(sorted(kat.items())), open(KOK + "/assets/models/g/katalog.json", "w"), ensure_ascii=False, indent=1)
print("EV2 eklendi=%d yok=%s toplam_bayt=%d" % (len(eklendi), yok, sum(os.path.getsize(HED + "/" + f) for f in os.listdir(HED))))
