#!/bin/bash
# KUM D1 teslimini bekler: wip/kum_d1 docs/_kanit_kum_d1/durum.md İLK satırı "# KUM D1 durum: BİTTİ"; en çok $1 sn.
# Yerel dalı değiştirmez (refs/remotes).
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_kum_d1/durum.md"
t=0
d=""
while [ $t -lt "$1" ]; do
  if git fetch -q origin wip/kum_d1:refs/remotes/origin/wip/kum_d1 2>/dev/null; then
    d=$(git show origin/wip/kum_d1:$f 2>/dev/null | head -1)
    echo "$d" | grep -q "BİTTİ" && { echo "BITTI $d $(date -u +%H:%M)"; exit 0; }
  fi
  sleep 300; t=$((t+300))
done
echo "SURE_DOLDU $(date -u +%H:%M) son: $d"
