#!/bin/bash
# 0.99.136 hızlı denetim (GDERI=0, eşya modelleri varsayılan açık): G28 bölümleri, 21o, yük altı koruması
cd /home/user/nothistorygame || exit 1
G=/tmp/claude-0/-home-user-mstrbought/30127caa-76dd-5459-81fb-4bbd5156d7e0/scratchpad/godot/godot
D=/root/is/kv/hizli136
mkdir -p "$D"
kos() { timeout 900 $G --headless --max-fps 20 --path . -- --chapter=$1 --autotest$2 > "$D/c_$1$2.txt" 2>&1; }
kos 21o "" & kos 20 "" & kos 20o "" & kos 28o "" & kos 17o "" & kos 22o "" & kos 6 =c & kos 16 =leb &
wait
kos 29 "" & kos 32o "" & kos 33o "" & kos 34o "" & kos 18b "" & kos 3 "" & kos 6 =byzmistake & kos 9 "" &
wait
timeout 600 $G --headless --path . -s tests/zfight_check.gd -- res://scenes/chapter21o.tscn > "$D/zf21o.txt" 2>&1
for f in "$D"/c_*.txt; do
  echo "$(basename $f) $(grep -m1 -oE 'AUTOTEST (PASS|FAIL|TIMEOUT)' "$f" || echo YOK) err=$(grep -c 'SCRIPT ERROR' "$f") den=$(grep -cE '^VISAUDIT |^HELDAUDIT|^ESYAAUDIT (dusme|havada|gomuk)|^ALETAUDIT |^ZFIGHT' "$f")"
done
echo "zf21o $(grep -c '^ZFIGHT' $D/zf21o.txt) $(tail -1 $D/zf21o.txt | cut -c1-80)"
echo HIZLI BITTI
