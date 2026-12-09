#!/bin/bash
# Sahne içi kare çekimi. Kullanım: cek.sh <cikti_kok> <bolum[:cesit]>...
# Ortam: ONCE=1 → GDERI_BURULMA0=1 (eski davranış, "önce" kareleri). Kareler: <kok>/<bolum>/d (replik), y (yakın).
G=/tmp/claude-0/s/980617975886/scratchpad/godot/godot
K="$1"; shift
mkdir -p "$K"
cd /home/user/nothistorygame || exit 1
for b in "$@"; do
  c=${b%%:*}; v=""; [ "$b" != "$c" ] && v="=${b#*:}"
  ad=$(echo "$b" | tr ':' '_')
  D="$K/$ad"; mkdir -p "$D/d" "$D/y"
  if [ -n "$ONCE" ]; then export GDERI_BURULMA0=1; else unset GDERI_BURULMA0; fi
  PACE=1 DSHOT_GECIKME=1.6 YAKINKARE="$D/y" BURIZ=1 GOSTIZ=1 timeout 900 xvfb-run -a -s "-screen 0 1600x900x24" \
    "$G" --path . --rendering-driver opengl3 --resolution 1600x900 -- --chapter=$c --autotest$v \
    --dialogshots="$D/d" --shotevery=1 --tamboy > "$D/log.txt" 2>&1
  /root/is/venv/bin/python3 -I /root/is/arac/jpg.py "$D"/y/*.png 2>/dev/null
  echo "$b pass=$(grep -c 'AUTOTEST PASS' "$D/log.txt") err=$(grep -c 'SCRIPT ERROR' "$D/log.txt") burulma=$(grep -c 'VISAUDIT_ADAY burulma' "$D/log.txt") kv=$(grep -c '^KAVRAMAAUDIT' "$D/log.txt") yakin=$(ls "$D/y" | wc -l)"
done
echo "CEK BITTI $(date -u +%H:%M)"
