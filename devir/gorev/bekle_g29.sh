#!/bin/bash
# G29 fazlarını bekler: wip/ev29 docs/_kanit_ev29/durum.md'de yeni "Faz X: TAMAM" ya da "BİTTİ"; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_ev29/durum.md"
say() { git show origin/wip/ev29:$f 2>/dev/null | grep -cE 'Faz [0A-D]: TAMAM|BİTTİ'; }
git fetch -q origin wip/ev29:refs/remotes/origin/wip/ev29 2>/dev/null
ilk=$(say); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/ev29:refs/remotes/origin/wip/ev29 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G29 YENI $(date -u +%H:%M)"; git show origin/wip/ev29:$f | grep -E 'Faz [0A-D]: TAMAM|BİTTİ'; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git log -1 --format='%h %s' origin/wip/ev29 2>/dev/null
