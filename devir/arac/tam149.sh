#!/bin/bash
# 0.99.144 tam test: içe aktar, v2 önbelleği ısıt, 4 parça (MAXFPS=20), sonra quick144 (QUICK=1, sınırsız kare = CI)
S=/tmp/claude-0/s/980617975886/scratchpad
G=$S/godot/godot
O=/root/is/tam149
mkdir -p $O
OZET=$O/ozet.txt
cd /home/user/nothistorygame || exit 1
: > "$OZET"
echo "DAL $(git rev-parse --abbrev-ref HEAD) $(git rev-parse --short HEAD) basla $(date -u +%H:%M)" >> "$OZET"
git checkout -q -- i18n/strings.en.translation i18n/strings.tr.translation 2>/dev/null
timeout 1800 "$G" --headless --path . --import > "$O/import.log" 2>&1
echo "IMPORT script_error=$(grep -c 'SCRIPT ERROR' "$O/import.log")" >> "$OZET"
for c in 24 23 8y 31o 7 11 43o; do timeout 600 "$G" --headless --max-fps 20 --path . -- --chapter=$c --autotest > /dev/null 2>&1; done
echo "ISINDI $(date -u +%H:%M)" >> "$OZET"
for k in 0 1 2 3; do
  ( SHARD=$k SHARDS=4 MAXFPS=20 GODOT=$G bash tests/run_tests.sh > "$O/p$k.txt" 2>&1; echo "PARCA $k CIKIS $?" >> "$O/p$k.txt" ) &
done
wait
for k in 0 1 2 3; do echo "parca $k: $(grep -c '^AUTOTEST PASS' $O/p$k.txt) pass | $(tail -1 $O/p$k.txt)" >> "$OZET"; done
echo "FAIL_TIMEOUT_SCRIPTERR=$(cat $O/p[0-3].txt | grep -cE 'AUTOTEST FAIL|AUTOTEST TIMEOUT|SCRIPT ERROR')" >> "$OZET"
echo "DENETIM=$(cat $O/p[0-3].txt | grep -cE '^VISAUDIT |^WALKTHRU|^HELDAUDIT|^ARMAUDIT|WARN_FX_STUCK|^WARN_FLY_ITEM|WARN_VOID_TELEPORT|^ZFIGHT|^JOURNEY_MISS|^JOURNEY_OVERLAP|^ESYAAUDIT (dusme|havada|gomuk|tikama|sinir)|^HAREKETAUDIT|ESYATEST FAIL|^GORUNMEZZEMIN |^ALETAUDIT |^DONUKAUDIT |GUNCELLEMECHECK FAIL|^YUKLEMEAUDIT_KESIN |^KAVRAMAAUDIT ')" >> "$OZET"
echo "ADAY=$(cat $O/p[0-3].txt | grep -cE '_ADAY')" >> "$OZET"
echo "MENURETURN_PASS=$(grep -c 'MENURETURN PASS' $O/p0.txt)" >> "$OZET"
echo "TAM BITTI $(date -u +%H:%M)" >> "$OZET"
# quick144: CI'ın aynısı (QUICK=1, kare sınırı yok), 4 parça
for k in 0 1 2 3; do
  ( SHARD=$k SHARDS=4 QUICK=1 GODOT=$G bash tests/run_tests.sh > "$O/q$k.txt" 2>&1; echo "PARCA $k CIKIS $?" >> "$O/q$k.txt" ) &
done
wait
for k in 0 1 2 3; do echo "quick $k: $(grep -c '^AUTOTEST PASS' $O/q$k.txt) pass | $(tail -1 $O/q$k.txt)" >> "$OZET"; done
echo "Q_FAIL=$(cat $O/q[0-3].txt | grep -cE 'AUTOTEST FAIL|AUTOTEST TIMEOUT|SCRIPT ERROR')" >> "$OZET"
echo "Q_DENETIM=$(cat $O/q[0-3].txt | grep -cE '^VISAUDIT |^WALKTHRU|^HELDAUDIT|^ARMAUDIT|WARN_FX_STUCK|^WARN_FLY_ITEM|WARN_VOID_TELEPORT|^ZFIGHT|^JOURNEY_|^ESYAAUDIT (dusme|havada|gomuk|tikama|sinir)|^HAREKETAUDIT|ESYATEST FAIL|^GORUNMEZZEMIN |^ALETAUDIT |^DONUKAUDIT |GUNCELLEMECHECK FAIL|^YUKLEMEAUDIT_KESIN |^KAVRAMAAUDIT ')" >> "$OZET"
echo "BITTI $(date -u +%H:%M)" >> "$OZET"
cat "$OZET"
