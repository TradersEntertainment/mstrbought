#!/bin/bash
# G31: wip/yuz31'de yeni "Faz X: TAMAM", "BİTTİ" ya da model_iste.md değişimi; en çok $1 sn.
cd /home/user/nothistorygame || exit 1
f="docs/_kanit_yuz31/durum.md"; m="docs/_kanit_yuz31/model_iste.md"
say() { git show origin/wip/yuz31:$f 2>/dev/null | grep -cE 'Faz [0A-D]: TAMAM|BİTTİ'; }
mi() { git show origin/wip/yuz31:$m 2>/dev/null | md5sum | cut -c1-8; }
git fetch -q origin wip/yuz31:refs/remotes/origin/wip/yuz31 2>/dev/null
ilk=$(say); ilkm=$(mi); t=0
while [ $t -lt "$1" ]; do
  sleep 300; t=$((t+300))
  git fetch -q origin wip/yuz31:refs/remotes/origin/wip/yuz31 2>/dev/null || continue
  [ "$(say)" != "$ilk" ] && { echo "G31 YENI $(date -u +%H:%M)"; git show origin/wip/yuz31:$f | grep -E 'Faz [0A-D]: TAMAM|BİTTİ'; exit 0; }
  [ "$(mi)" != "$ilkm" ] && { echo "G31 MODEL_ISTE $(date -u +%H:%M)"; git show origin/wip/yuz31:$m | tail -20; exit 0; }
done
echo "SURE_DOLDU $(date -u +%H:%M)"; git log -1 --format='%h %s' origin/wip/yuz31 2>/dev/null
