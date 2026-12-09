#!/bin/bash
# Dosyada $2 dizesi çıkana dek bekler (en çok $3 sn). Kullanım: bekle.sh <dosya> <dize> <sn>
t=0
while [ $t -lt "$3" ]; do
  if grep -q -- "$2" "$1" 2>/dev/null; then echo "TAMAM t=$t"; tail -40 "$1"; exit 0; fi
  sleep 30; t=$((t+30))
done
echo "SURE DOLDU t=$t"; tail -20 "$1"
