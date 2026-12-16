#!/bin/bash
# Kuru birlestirme denemesi: gecici index, ana agac degismez.
cd /home/user/nothistorygame || exit 1
IX=/root/is/bdene/index
rm -f /root/is/bdene/index
GIT_INDEX_FILE=$IX git read-tree "$1" || exit 1
shift
for a in "$@"; do
  p=/root/is/w19/$a/yama.diff
  if GIT_INDEX_FILE=$IX git apply --cached -p2 --3way "$p" > /root/is/bdene/$a.log 2>&1; then
    echo "$a TEMIZ"
  else
    echo "$a SORUN"; grep -iE 'conflict|error|fail' /root/is/bdene/$a.log | head -8
  fi
done
GIT_INDEX_FILE=$IX git write-tree
