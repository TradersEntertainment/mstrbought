#!/bin/bash
# G25 fazlarını bekler: wip/karakter25 docs/_kanit_karakter25/durum.md'de yeni "Faz X: TAMAM" ya da "BİTTİ"; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_karakter25/durum.md"
say() { git show origin/wip/karakter25:$f 2>/dev/null | grep -cE 'Faz [A-C]: TAMAM|BİTTİ'; }
git fetch -q origin wip/karakter25:refs/remotes/origin/wip/karakter25 2>/dev/null
ilk=$(say); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/karakter25:refs/remotes/origin/wip/karakter25 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G25 YENI $(date -u +%H:%M)"; git show origin/wip/karakter25:$f | head -12; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git show origin/wip/karakter25:$f 2>/dev/null | head -6
