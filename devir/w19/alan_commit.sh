#!/bin/bash
# El-kol alanlarının yamalarını ff6dec27c üstünde ayrı kayıtlara çevirir (ağaca dokunmadan; geçici worktree).
# hud.gd: deneme projesindeki şerit kancası (a/ ile proj/ ortak) yamaya girmez; alanın hud.gd değişikliği
# a/hud.gd → proj/hud.gd farkı olarak temiz hud.gd'ye uygulanır.
# Kullanım: alan_commit.sh <alan>...   Çıktı: /root/is/w19/birles/kayit_<alan> (kayıt kimliği)
set -e
O=/home/user/nothistorygame
TABAN=ff6dec27c
B=/root/is/w19/birles
for A in "$@"; do
  Y=/root/is/w19/$A/yama.diff
  W=$B/wt_$A
  [ -f "$Y" ] || { echo "$A: yama yok"; continue; }
  [ -e "$W" ] && git -C "$O" worktree remove --force "$W"
  git -C "$O" worktree add -q --detach "$W" "$TABAN"
  ( cd "$W"
    if grep -q '^diff --git .*scripts/ui/hud.gd' "$Y"; then
      git apply -p2 --exclude='scripts/ui/hud.gd' "$Y"
      diff -u /root/is/w19/$A/a/scripts/ui/hud.gd /root/is/w19/$A/proj/scripts/ui/hud.gd > "$B/hud_$A.diff" || true
      patch -s scripts/ui/hud.gd < "$B/hud_$A.diff"
    else
      git apply -p2 "$Y"
    fi
    git add -A scripts tests tools
    git commit -q -m "W19 el-kol alan $A (ff6dec27c üstünde, birleştirme denemesi)"
    git rev-parse HEAD > "$B/kayit_$A"
  )
  echo "$A: $(cat $B/kayit_$A) $(git -C "$W" show --stat --format= HEAD | tail -1)"
  git -C "$O" worktree remove --force "$W"
done
