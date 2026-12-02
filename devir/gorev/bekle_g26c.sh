#!/bin/bash
# G26c fazlarını bekler: wip/sur26c docs/_kanit_sur26c/durum.md'de yeni "Faz X: TAMAM" ya da "BİTTİ"; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_sur26c/durum.md"
say() { git show origin/wip/sur26c:$f 2>/dev/null | grep -cE 'Faz [0A-D]: TAMAM|BİTTİ'; }
git fetch -q origin wip/sur26c:refs/remotes/origin/wip/sur26c 2>/dev/null
ilk=$(say); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/sur26c:refs/remotes/origin/wip/sur26c 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G26C YENI $(date -u +%H:%M)"; git show origin/wip/sur26c:$f | grep -E 'Faz [0A-D]: TAMAM|BİTTİ'; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git log -1 --format='%h %s' origin/wip/sur26c 2>/dev/null
