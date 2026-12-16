#!/bin/bash
# stu.sh <p|t> <ad> <sahne> <fps> [arg..] (ENV önden). p = yamalı proj, t = HEAD taban. Çıktı /root/is/w19/k1v3/st/<ad>/
case "$1" in p) P=/root/is/w19/birlesik/proj;; t) P=/root/is/w19/birlesik/a;; *) echo "p|t"; exit 2;; esac
D=/root/is/w19/birlesik/st/$2; SAHNE="$3"; F="$4"; shift 4; mkdir -p "$D"
cd "$P" || exit 1
SECONDS=0
timeout 900 xvfb-run -a -s "-screen 0 1280x720x24" /root/is/godot/godot --path "$P" --audio-driver Dummy \
  --rendering-driver opengl3 --resolution 960x540 --fixed-fps "$F" "$SAHNE" -- csv="$D/kol.csv" fps="$F" "$@" > "$D/log.txt" 2>&1
echo "$(basename "$D") rc=$? err=$(grep -c 'SCRIPT ERROR' "$D/log.txt") satir=$(wc -l < "$D/kol.csv" 2>/dev/null) ${SECONDS}s"
