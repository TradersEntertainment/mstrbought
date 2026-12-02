#!/bin/bash
# G29b: wip/ev29b'de yeni "Faz X: TAMAM", "BİTTİ" ya da model_iste.md değişimi; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_ev29b/durum.md"; m="docs/_kanit_ev29b/model_iste.md"
say() { git show origin/wip/ev29b:$f 2>/dev/null | grep -cE 'Faz [0A-D]: TAMAM|BİTTİ'; }
mi() { git show origin/wip/ev29b:$m 2>/dev/null | md5sum | cut -c1-8; }
git fetch -q origin wip/ev29b:refs/remotes/origin/wip/ev29b 2>/dev/null
ilk=$(say); ilkm=$(mi); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/ev29b:refs/remotes/origin/wip/ev29b 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G29B YENI $(date -u +%H:%M)"; git show origin/wip/ev29b:$f | grep -E 'Faz [0A-D]: TAMAM|BİTTİ'; exit 0; }
  [ "$(mi)" != "$ilkm" ] && { echo "G29B MODEL_ISTE $(date -u +%H:%M)"; git show origin/wip/ev29b:$m | tail -20; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git log -1 --format='%h %s' origin/wip/ev29b 2>/dev/null
