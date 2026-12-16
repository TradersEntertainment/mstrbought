#!/bin/bash
# tek alani cur'a 3 yollu birlestirir; once yedek alir
B=/root/is/bdene; a=$1
rm -rf "/root/is/bdene/alan/$a"; mkdir -p $B/alan/$a $B/yedek
(cd $B/cur && tar cf - .) > $B/yedek/once_$a.tar
(cd $B/base && tar cf - .) | (cd $B/alan/$a && tar xf -)
(cd $B/alan/$a && git apply -p2 /root/is/w19/$a/yama.diff) || { echo "$a: tabana uygulanamadi"; exit 1; }
files=$(grep '^+++ b/proj/' /root/is/w19/$a/yama.diff | sed 's#^+++ b/proj/##' | sort -u)
c=0
for f in $files; do
  if [ ! -f "$B/base/$f" ]; then
    if [ -f "$B/cur/$f" ]; then echo "  yeni dosya zaten var: $f"; c=$((c+1)); else mkdir -p "$B/cur/$(dirname "$f")"; cp "$B/alan/$a/$f" "$B/cur/$f"; fi
    continue
  fi
  [ -f "$B/cur/$f" ] || { echo "  hedefte yok: $f"; c=$((c+1)); continue; }
  git merge-file --diff3 -L hedef -L taban -L $a "$B/cur/$f" "$B/base/$f" "$B/alan/$a/$f"; n=$?
  [ $n -ne 0 ] && { echo "  $f cakisma=$n"; c=$((c+n)); }
done
echo "$a toplam_cakisma=$c"
