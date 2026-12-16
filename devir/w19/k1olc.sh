#!/bin/bash
# birleşik ağaçta K1 satır başı/sonu ve yürü-konuş ölçüsü (k1v3 kalıbı)
cd /root/is/w19/birlesik
S=res://tests/_w19k1/gecis.tscn
./stu.sh p b_konus $S 15 senaryo=konus
./stu.sh p b_konus_j0 $S 15 senaryo=konus jest=0
./stu.sh p b_yuru_b3 $S 15 senaryo=yuru bosluk=0.3
for x in konus konus_j0; do echo "== $x"; /usr/bin/python3 -B /root/is/w19/k1v3/arac/olc3.py konus st/b_$x/kol.csv 15; done
echo "== yuru_b3"; /usr/bin/python3 -B /root/is/w19/k1v3/arac/olc3.py yuru st/b_yuru_b3/kol.csv 15
echo K1OLC BITTI
