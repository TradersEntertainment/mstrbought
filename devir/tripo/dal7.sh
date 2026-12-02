#!/bin/bash
# paketle_mekan2.py çıktısını (agac/) wip/gmekan-paket dalına koyar; taban origin/wip/mekan26 (dal varsa dalın ucu). Çalışma ağacına dokunmaz.
cd /home/user/nothistorygame || exit 1
export GIT_INDEX_FILE=/root/is/mekan_paket/idx7
git fetch -q origin wip/mekan26:refs/remotes/origin/wip/mekan26
if git ls-remote --exit-code -q origin wip/gmekan-paket >/dev/null; then git fetch -q origin wip/gmekan-paket:refs/remotes/origin/wip/gmekan-paket; TABAN=$(git rev-parse origin/wip/gmekan-paket); else TABAN=$(git rev-parse origin/wip/mekan26); fi
git read-tree "$TABAN"
n=0
cd /root/is/mekan_paket/agac7 || exit 1
for f in $(find assets -type f); do
  h=$(git -C /home/user/nothistorygame hash-object -w "/root/is/mekan_paket/agac7/$f") && git -C /home/user/nothistorygame update-index --add --cacheinfo 100644 "$h" "$f" && n=$((n+1))
done
cd /home/user/nothistorygame || exit 1
T=$(git write-tree)
[ "$T" = "$(git rev-parse "$TABAN^{tree}")" ] && { echo "MEKANDAL degisiklik yok"; exit 0; }
C=$(printf '%s\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LHZpAsiBw1hjtaJxmhj2KM\n' "$1" | git commit-tree "$T" -p "$TABAN")
git push -q origin "$C:refs/heads/wip/gmekan-paket" && echo "MEKANDAL $C dosya=$n"
