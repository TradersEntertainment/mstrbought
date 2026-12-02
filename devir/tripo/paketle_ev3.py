#!/usr/bin/env python3
"""ev3 paketi: biten Tripo ev modellerini temsilci prosedürel evin AABB'sine oturtur (Blender, yaw −90: Tripo kapı cephesini
+x'e koyuyor, oyunda +z), doku 1024, katalog `ev3` (sinif, uyeler, kaynak, aabb, oran). Çıktı agac8/."""
import json, os, re, subprocess, struct, sys
GT = "/root/is/gt/node_modules/.bin/gltf-transform"
BL = "/root/is/blender/blender-4.2.5-linux-x64/blender"
E = "/root/is/ev3"
KOK = "/root/is/mekan_paket/agac8"
HED = KOK + "/assets/models/g/ev3"
os.makedirs(HED, exist_ok=True)
os.makedirs(E + "/oturmus", exist_ok=True)
YAW = {}   # ad -> yaw (yön kontrolünde ters çıkanlar için elle)
if os.path.exists(E + "/yaw.json"):
    YAW = json.load(open(E + "/yaw.json"))
RET = set(json.load(open(E + "/ret.json"))) if os.path.exists(E + "/ret.json") else set()
ab = {}
for l in open(E + "/evkare.txt"):
    m = re.search(r"v=(\d+) tip=(\S+) .*aabb=\[P: \(([^)]*)\), S: \(([^)]*)\)\]", l)
    if m:
        ab[(int(m.group(1)), m.group(2))] = ([float(x) for x in m.group(3).split(",")], [float(x) for x in m.group(4).split(",")])
sin = json.load(open(E + "/siniflar.json"))
subprocess.run(["git", "-C", "/home/user/nothistorygame", "fetch", "-q", "origin", "wip/gmekan-paket:refs/remotes/origin/wip/gmekan-paket"])
# Taban katalog paket dalının SON hâli (başka işlerin kayıtları — kol, sur — düşmesin)
kat = json.loads(subprocess.run(["git", "-C", "/home/user/nothistorygame", "show", "origin/wip/gmekan-paket:assets/models/g/katalog.json"],
                                capture_output=True, text=True).stdout)
def oku(p):
    try: return json.load(open(p))
    except Exception: return {}
eklendi, yok = [], []
for s in sin:
    ad = s["ad"]
    if ad in RET:
        yok.append(ad + "(ret)"); continue
    m = oku("%s/m_%s.json" % (E, ad))
    if m.get("status") != "success":
        yok.append(ad); continue
    P, S = ab[(s["v"], s["tip"])]
    ara = "%s/oturmus/%s.glb" % (E, ad)
    yaw = float(YAW.get(ad, -90))
    if not os.path.exists(ara) or os.path.getmtime(ara) < os.path.getmtime("%s/m_%s.json" % (E, ad)) or ad in YAW:
        r = subprocess.run([BL, "-b", "-P", E + "/oturt.py", "--", m["model_file"], ara, str(yaw)] + [str(x) for x in P + S],
                           capture_output=True, text=True)
        if "OTURT BITTI" not in r.stdout:
            yok.append(ad + "(oturt)"); continue
        oran = re.search(r"oran_x=([\d.]+) oran_y=[\d.]+ oran_z=([\d.]+)", r.stdout)
        open(ara + ".oran", "w").write("%s %s" % (oran.group(1), oran.group(2)))
    ox, oz = [float(x) for x in open(ara + ".oran").read().split()]
    out = "%s/%s.glb" % (HED, ad)
    r = subprocess.run([GT, "resize", ara, out, "--width", "1024", "--height", "1024"], capture_output=True, text=True)
    if r.returncode != 0:
        yok.append(ad + "(boyut)"); continue
    b = open(out, "rb").read(); L = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + L])
    tri = sum(j["accessors"][p["indices"]]["count"] // 3 for me in j["meshes"] for p in me["primitives"])
    kat[ad] = {"dosya": "res://assets/models/g/ev3/%s.glb" % ad, "kategori": "ev3", "ucgen": tri, "bayt": len(b),
               "sinif": s["sinif"], "uyeler": s["uyeler"], "kaynak_v": s["v"], "kaynak_tip": s["tip"],
               "aabb": {"konum": P, "boyut": S}, "oran": {"x_y": round(ox, 3), "z_y": round(oz, 3)}, "yaw": yaw,
               "oturtulmus": True, "durum": "onayli",
               "not": "oyun ev yereli: taban ortası, cephe +z; evin xf'iyle ölçek 1, dönüş 0 konur"}
    eklendi.append(ad)
os.makedirs(KOK + "/assets/models/g", exist_ok=True)
json.dump(dict(sorted(kat.items())), open(KOK + "/assets/models/g/katalog.json", "w"), ensure_ascii=False, indent=1)
open(E + "/eklendi.txt", "w").write("\n".join(eklendi))
print("EV3 eklendi=%d yok=%d bayt=%d" % (len(eklendi), len(yok), sum(os.path.getsize(HED + "/" + f) for f in os.listdir(HED))))
