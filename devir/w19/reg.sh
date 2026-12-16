#!/bin/bash
# birleşik proj gerileme üçlüsü
cd /root/is/w19/birlesik/proj
G=/root/is/godot/godot
timeout 600 $G --headless --fixed-fps 60 --path . res://tests/_karakter/el_esya.tscn -- --gderi=1 2>&1 | grep -E "ELESYA SONUC|SCRIPT ERROR" | head -3
for i in 1 2 3; do timeout 600 $G --headless --fixed-fps 60 --path . res://tests/_karakter/ayak_kayma.tscn -- --gderi=1 2>&1 | grep -E "AYAKKAYMA SONUC|SCRIPT ERROR" | head -2; done
timeout 900 $G --headless --fixed-fps 60 --path . res://tests/_karakter/klip_dongu.tscn -- --gderi=1 2>&1 | grep -E "KLIPDONGU SONUC|SCRIPT ERROR" | head -3
echo REG BITTI
