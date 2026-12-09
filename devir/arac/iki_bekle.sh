#!/bin/bash
# İki dosyada da "CEK BITTI" çıkana dek bekler (en çok $3 sn)
t=0
while [ $t -lt "$3" ]; do
  if grep -q "CEK BITTI" "$1" 2>/dev/null && grep -q "CEK BITTI" "$2" 2>/dev/null; then echo "TAMAM t=$t"; cat "$1" "$2"; exit 0; fi
  sleep 20; t=$((t+20))
done
echo "SURE DOLDU"; cat "$1" "$2"
