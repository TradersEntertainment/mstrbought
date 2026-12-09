#!/bin/bash
# İçe aktarma sürecini izler: bitince ya da öldürülünce son satırlar; arada en yüksek bellek
P=$(pgrep -f "godot --headless --import" | head -1)
en=0
while kill -0 "$P" 2>/dev/null; do
  r=$(ps -o rss= -p "$P" 2>/dev/null | tr -d ' ')
  [ -n "$r" ] && [ "$r" -gt "$en" ] && en=$r
  sleep 10
done
echo "IMPORT SURECI BITTI en_rss_mb=$((en/1024))"
tail -5 /root/is/import2.log
grep -c "SCRIPT ERROR" /root/is/import2.log
