#!/bin/bash
# G33/G34 bekçisi: dalların durum.md'sinde yeni "Faz X: TAMAM" ya da "BİTTİ" çıkınca ya da süre dolunca çıkar.
SURE=${1:-6900}
D=/home/user/nothistorygame
bas=$(date +%s)
onceki=""
ilk=1
while [ $(( $(date +%s) - bas )) -lt "$SURE" ]; do
  simdi=""
  for d in agiz33:_kanit_agiz33 ayak34:_kanit_ayak34; do
    dal=${d%%:*}; dz=${d##*:}
    s=""
    if git -C $D fetch -q origin "wip/$dal" 2>/dev/null; then
      s=$(git -C $D show FETCH_HEAD:docs/$dz/durum.md 2>/dev/null | grep -E '^## Faz .*TAMAM|BİTTİ' | tr '\n' ';')
    fi
    simdi="$simdi[$dal]$s"
  done
  if [ $ilk = 1 ]; then onceki="$simdi"; ilk=0; echo "BASLANGIC $simdi"; fi
  if [ "$simdi" != "$onceki" ]; then echo "DEGISTI $simdi"; exit 0; fi
  sleep 300
done
echo "SURE DOLDU $simdi"
