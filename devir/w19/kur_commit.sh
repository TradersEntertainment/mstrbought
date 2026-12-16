#!/bin/bash
# G34d tabanı: C1 = ayak34c + agiz33d tabanı birleşimi; C2 = el-kol (W19 birleşik ön çözüm) + Theodoros yen modeli
set -e
R=/home/user/nothistorygame
P=/root/is/w19/birlesik/proj
M=/root/is/w19/t/model
cd $R
T1=$(git merge-tree --write-tree d1ea78c76 dd549464)
C1=$(printf '%s\n\n%s\n\n%s\n%s\n' "G34c ayak (wip/ayak34c) + G33c ağız (wip/agiz33d tabanı) birleşti" "Çakışmasız birleşme (merge-tree). G33d bu tabanın ağız dalından sürüyor." "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" "Claude-Session: https://claude.ai/code/session_01LHZpAsiBw1hjtaJxmhj2KM" | git commit-tree $T1 -p d1ea78c76 -p dd549464)
echo "C1 $C1"
export GIT_INDEX_FILE=/root/is/birles19/index
rm -f /root/is/birles19/index
git read-tree $C1
while read f; do
  h=$(git hash-object -w "$P/$f")
  m=100644; [ -x "$P/$f" ] && m=100755
  git update-index --add --cacheinfo $m,$h,"$f"
done < /root/is/birles19/liste.txt
for f in assets/models/g/kadro/theodoros.glb assets/models/g/kadro/theodoros_Color_f263a8be-b26f-4ced-9d7d-4df7d488107c.jpg assets/models/g/kadro/theodoros_Color_f263a8be-b26f-4ced-9d7d-4df7d488107c.jpg.import; do
  h=$(git hash-object -w "$M/$f")
  git update-index --add --cacheinfo 100644,$h,"$f"
done
T2=$(git write-tree)
git diff --cached --stat $C1 | tail -3
N=$(git diff $C1 $T2 | grep -c 'sk_[a-f0-9A-Z]\{30,\}' || true); echo "anahtar=$N"
[ "$N" = "0" ]
C2=$(printf '%s\n\n%s\n%s\n%s\n%s\n\n%s\n%s\n' "El-kol (W19): yürüyüş/boşta klipleri, katman geçişi, el/sarkık kol, emote devri, konuşma jesti, Theodoros yeni, yük" \
"Alanlar y, k1, e, m, k2, t, yük; G34c/G33c üstüne çakışmalar elle çözüldü (devir/w19/birlesik_notlar.md)." \
"Ek: el yönelimi jest ağırlığı zamanla sınırlı (_jw_yumusat, GDERI_JWYUM0): emote/dönüş sonunda elin tek karede" \
"20-33 derece dönmesi (k2 çürütücüsü) giderildi. Theodoros GLB: yen içi astar dokusu (tools/model/yen_ici.py)." \
"Denetim: parse 400, ELESYA 0, AYAKKAYMA 0, KLIPDONGU 0 (deneme projesi)." \
"Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" "Claude-Session: https://claude.ai/code/session_01LHZpAsiBw1hjtaJxmhj2KM" | git commit-tree $T2 -p $C1)
echo "C2 $C2"
