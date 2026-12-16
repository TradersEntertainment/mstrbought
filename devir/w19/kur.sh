#!/bin/bash
# cur dizinini hedef agactan kurar (butun alanlarin dosyalari)
R=/home/user/nothistorygame; B=/root/is/bdene; HEDEF=$1; shift
rm -rf /root/is/bdene/cur /root/is/bdene/base /root/is/bdene/alan
mkdir -p $B/cur $B/base $B/alan
for a in "$@"; do
  grep '^+++ b/proj/' /root/is/w19/$a/yama.diff | sed 's#^+++ b/proj/##'
  grep '^--- a/a/' /root/is/w19/$a/yama.diff | sed 's#^--- a/a/##'
done | sort -u > $B/dosyalar.txt
while read f; do
  mkdir -p "$B/cur/$(dirname "$f")" "$B/base/$(dirname "$f")"
  git -C $R show "$HEDEF:$f" > "$B/cur/$f" 2>/dev/null || rm -f "$B/cur/$f"
  git -C $R show "ff6dec27c:$f" > "$B/base/$f" 2>/dev/null || rm -f "$B/base/$f"
done < $B/dosyalar.txt
wc -l < $B/dosyalar.txt
