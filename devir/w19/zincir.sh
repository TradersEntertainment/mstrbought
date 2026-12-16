#!/bin/bash
# Zincirleme 3 yollu birlestirme denemesi (ana agaca dokunmaz).
# kullanim: zincir.sh <hedef_agac> alan1 alan2 ...
R=/home/user/nothistorygame
B=/root/is/bdene
HEDEF=$1; shift
rm -rf /root/is/bdene/cur /root/is/bdene/base /root/is/bdene/alan
mkdir -p $B/cur $B/base $B/alan
TABAN=ff6dec27c
for a in "$@"; do
  grep '^+++ b/proj/' /root/is/w19/$a/yama.diff | sed 's#^+++ b/proj/##'
  grep '^--- a/a/' /root/is/w19/$a/yama.diff | sed 's#^--- a/a/##'
done | sort -u > $B/dosyalar.txt
while read f; do
  mkdir -p "$B/cur/$(dirname "$f")" "$B/base/$(dirname "$f")"
  git -C $R show "$HEDEF:$f" > "$B/cur/$f" 2>/dev/null || rm -f "$B/cur/$f"
  git -C $R show "$TABAN:$f" > "$B/base/$f" 2>/dev/null || rm -f "$B/base/$f"
done < $B/dosyalar.txt
for a in "$@"; do
  mkdir -p $B/alan/$a
  (cd $B/base && tar cf - .) | (cd $B/alan/$a && tar xf -)
  (cd $B/alan/$a && git apply -p2 /root/is/w19/$a/yama.diff) || { echo "$a: tabana uygulanamadi"; continue; }
  files=$( { grep '^+++ b/proj/' /root/is/w19/$a/yama.diff | sed 's#^+++ b/proj/##'; } | sort -u)
  c=0
  for f in $files; do
    if [ ! -f "$B/base/$f" ]; then
      if [ -f "$B/cur/$f" ]; then echo "  $a: yeni dosya zaten var: $f"; c=$((c+1)); else mkdir -p "$B/cur/$(dirname "$f")"; cp "$B/alan/$a/$f" "$B/cur/$f"; fi
      continue
    fi
    if [ ! -f "$B/cur/$f" ]; then echo "  $a: hedefte yok: $f"; c=$((c+1)); continue; fi
    git merge-file -L hedef -L taban -L $a "$B/cur/$f" "$B/base/$f" "$B/alan/$a/$f"
    n=$?
    if [ $n -ne 0 ]; then echo "  $a: $f cakisma=$n"; c=$((c+n)); fi
  done
  echo "$a toplam_cakisma=$c"
done
