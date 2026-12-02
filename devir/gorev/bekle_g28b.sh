#!/bin/bash
# G28b fazlarını bekler: wip/kol28b docs/_kanit_kol28b/durum.md'de yeni "Faz X: TAMAM" ya da "BİTTİ"; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_kol28b/durum.md"
say() { git show origin/wip/kol28b:$f 2>/dev/null | grep -cE 'Faz [0A-D]: TAMAM|BİTTİ'; }
git fetch -q origin wip/kol28b:refs/remotes/origin/wip/kol28b 2>/dev/null
ilk=$(say); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/kol28b:refs/remotes/origin/wip/kol28b 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G28B YENI $(date -u +%H:%M)"; git show origin/wip/kol28b:$f | grep -E 'Faz [0A-D]: TAMAM|BİTTİ'; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git log -1 --format='%h %s' origin/wip/kol28b 2>/dev/null
