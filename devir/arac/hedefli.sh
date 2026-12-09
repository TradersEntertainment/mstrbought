#!/bin/bash
# Hedefli regresyon: bölümler 4 paralel, kare sınırı yok (CI gibi). Kullanım: hedefli.sh <cikti_dizin> [bolum[:cesit]...]
G=/tmp/claude-0/s/980617975886/scratchpad/godot/godot
O="$1"; shift
mkdir -p "$O"
L=("$@")
[ ${#L[@]} -eq 0 ] && L=(3 4 9 10a 10z 12:nihat 12 14 15 16 17:edirne_legend 17 20 26 10h 10l)
cd /home/user/nothistorygame || exit 1
kos() {
  b="$1"; c=${b%%:*}; v=""; [ "$b" != "$c" ] && v="=${b#*:}"
  ad=$(echo "$b" | tr ':' '_')
  timeout 600 "$G" --headless --path . -- --chapter=$c --autotest$v > "$O/$ad.txt" 2>&1
  echo "$b pass=$(grep -c 'AUTOTEST PASS' "$O/$ad.txt") err=$(grep -c 'SCRIPT ERROR' "$O/$ad.txt") vis=$(grep -c '^VISAUDIT ' "$O/$ad.txt") kv=$(grep -c '^KAVRAMAAUDIT' "$O/$ad.txt") burulma=$(grep -c 'VISAUDIT_ADAY burulma' "$O/$ad.txt")" >> "$O/ozet.txt"
}
: > "$O/ozet.txt"
n=0
for b in "${L[@]}"; do
  kos "$b" &
  n=$((n+1))
  [ $((n % 4)) -eq 0 ] && wait
done
wait
echo "HEDEFLI BITTI $(date -u +%H:%M)" >> "$O/ozet.txt"
cat "$O/ozet.txt"
